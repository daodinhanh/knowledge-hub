window.S2 = (window.S2 || []).concat([
/* =========================== C. SUPPORTING MODELS =========================== */
{
id: 'support', sec: 2, group: 'C. Supporting models', part: 'Part 2',
title: 'Hierarchy scope, spatial definition and operations events',
lead: 'Supporting models give every object context: where in the enterprise it applies, where in space it is, and what happened to it when.',
blocks: [
{t: 'explore', title: 'The supporting models', items: [
 {k: 'Hierarchy Scope', sub: 'Where in the enterprise', d: `<h3>Hierarchy Scope</h3><p>Identifies the part of the equipment hierarchy an object belongs to or applies to: an equipment ID and its equipment level. Almost every Part 2 and Part 4 object can carry one.</p><ul><li>A material definition valid enterprise-wide: scope <code>Riverbend</code> (Enterprise).</li><li>An operations definition valid only at Plant 1: scope <code>Plant1</code> (Site).</li><li>A personnel class used only in the bottling hall: scope <code>Plant1.BH</code> (Area).</li></ul><p>Hierarchy scope is how one canonical model supports global templates with local variants.</p>`},
 {k: 'Spatial Definition', sub: 'Where in space', d: `<h3>Spatial Definition</h3><p>Added in recent editions: describes location and geometry of resources using standard formats (for example well-known text for points, lines and polygons, with a spatial reference system).</p><p>Riverbend: the outline of Rack Aisle A, the GPS position of a tanker in the yard, the position of a mobile robot. Useful for warehouse layout, indoor positioning and digital twins.</p>`},
 {k: 'Operations Event', sub: 'What happened', d: `<h3>Operations Event and Operations Event Definition</h3><p>Added in the 2018-era edition of Part 2 to support event-driven integration. An <b>Operations Event Definition</b> describes a type of event (for example "Lot status changed", "Segment started", "Equipment state changed") and which objects it refers to. An <b>Operations Event</b> records one occurrence: what, when, where (hierarchy scope) and the related objects.</p><p>This is the natural model for event streams on MQTT or Kafka, and for UNS event topics.</p>`},
 {k: 'Properties and tests', sub: 'Characteristics everywhere', d: `<h3>Properties, test specifications and test results</h3><p>Every resource model has class properties, instance properties, test specifications and test results (module "Shared resource pattern"). Properties can be nested and carry values with units; test results carry dates and expiry. Together they are the general extension mechanism of Part 2: add properties instead of inventing new attributes.</p>`}
]},
{t: 'code', ct: 'Simplified operations event as JSON (illustration)', src: `{
  "eventDefinitionID": "LotStatusChanged",
  "id": "EV-20261210-000871",
  "effectiveTime": "2026-12-10T05:41:12Z",
  "hierarchyScope": { "equipmentID": "Plant1.SR", "equipmentLevel": "Area" },
  "objects": [ { "type": "MaterialLot", "id": "S-4471" } ],
  "properties": { "previousStatus": "Quarantine", "newStatus": "Released", "releasedBy": "QC-ANALYST" }
}`}
],
lens: [
 'Put hierarchy scope on master data from day one. It is far harder to add later, and it is what lets a global template coexist with plant-specific definitions.',
 'Use operations events for state changes that others must react to (lot status, equipment state, order state) and full objects for documents (schedules, responses). Mixing the two styles deliberately gives you both fast reaction and complete records.',
 'Extend through properties, not custom attributes. It keeps you compatible with B2MML and OPC UA tooling.'
],
quiz: [
 {q: 'A definition valid only at Plant 1 is expressed with…', a: ['Hierarchy Scope', 'Spatial Definition', 'Equipment Asset Mapping', 'Material Sublot'], c: 0, x: 'Hierarchy scope ties an object to a part of the equipment hierarchy.'},
 {q: 'Which supporting model best fits "lot S-4471 changed to Released at 05:41"?', a: ['Operations Event', 'Operations Capability', 'Process Segment', 'Work Master'], c: 0, x: 'Operations events record occurrences of defined event types.'},
 {q: 'What is the recommended way to add a site-specific characteristic to equipment?', a: ['Add a custom XML attribute', 'Add a property', 'Create a new Part', 'Use Level 2 tags'], c: 1, x: 'Properties are the built-in extension mechanism.'}
]
},

/* =========================== D. PART 4 WORK MODELS =========================== */
{
id: 'workdef', sec: 2, group: 'D. MOM work models', part: 'Part 4',
title: 'Work definition: work masters and workflows',
lead: 'Part 4 goes inside Level 3. A work master is the detailed template for doing a piece of work; a work directive is its copy for one job; a workflow specification orders the steps.',
blocks: [
{t: 'uml', title: 'Work definition model', cols: 3,
 classes: [
  {id: 'oseg', n: 'Operations Segment (Part 2)', r: 1, c: 1, k: 'x', a: ['OS-FILL-CAP-COLA'], d: '<p>The business-level step from the operations definition. Level 3 details it into one or more work masters.</p>'},
  {id: 'wm', n: 'Work Master', r: 1, c: 2, a: ['ID: WM-L1-FILL-500', 'Version, work type', 'Duration, hierarchy scope'], d: '<p>A <b>template</b> for a job: everything needed to perform a unit of work on specific equipment, such as the Line 1 filling procedure for 500 ml bottles. Includes resource specifications, parameters and a workflow. Comparable to an ISA-88 master recipe or a detailed MES routing.</p>'},
  {id: 'wfs', n: 'Workflow Specification', r: 1, c: 3, a: ['ID: WF-FILL', 'Nodes, connections'], d: '<p>The ordered steps of the work as a graph: <b>nodes</b> (steps, decisions, sub-workflows) and <b>connections</b> (sequence, parallel branches, conditions). Like a flowchart or BPMN-style procedure.</p>'},
  {id: 'specs', n: 'Resource specifications', r: 2, c: 1, a: ['Personnel, equipment,', 'physical asset, material', 'Parameter specifications'], d: '<p>Detailed resource needs of the work master, for example "Line 1 Filler", "format parts 500 ml", "1 FILLER-OP".</p>'},
  {id: 'node', n: 'Workflow Specification Node', r: 2, c: 3, a: ['Line clearance', 'Format change', 'Start-up check', 'Run'], d: '<p>A step in the workflow, which can reference another work master.</p>'},
  {id: 'jo', n: 'Job Order', r: 3, c: 1, k: 'x', a: ['JO-8812'], d: '<p>The job being executed (module "Work schedule"). It references a work master and receives its own work directive.</p>'},
  {id: 'wd', n: 'Work Directive', r: 3, c: 2, a: ['ID: WD-8812', 'From WM-L1-FILL-500 v7', 'Actual parameters'], d: '<p>A <b>copy of a work master for one job order</b>, with values resolved for that job: quantities, lots, parameters. Changes to the master after release do not affect the directive. Comparable to an ISA-88 control recipe.</p>'},
  {id: 'conn', n: 'Workflow Specification Connection', r: 3, c: 3, a: ['From node, to node', 'Type, condition'], d: '<p>A link between nodes, with type and condition.</p>'}
 ],
 links: [['oseg', 'wm', 'detailed by'], ['wm', 'wfs', 'uses'], ['wm', 'specs', 'needs'], ['wfs', 'node', 'contains'], ['node', 'conn', 'linked by'], ['wm', 'wd', 'copied into'], ['jo', 'wd', 'executes']]},
{t: 'table', title: 'Part 2 versus Part 4 at a glance', stack: true, head: ['Question', 'Part 2 (Level 3/4)', 'Part 4 (within Level 3)'], rows: [
 ['How to do it', 'Operations Definition, Operations Segment', 'Work Master, Workflow Specification, Work Directive'],
 ['What can be done', 'Operations Capability', 'Work Capability, Work Master Capability'],
 ['What to do', 'Operations Schedule, Request, Segment Requirement', 'Work Schedule, Work Request, Job Order, Job List'],
 ['What was done', 'Operations Performance, Response, Segment Response', 'Work Performance, Work Response, Job Response'],
 ['Granularity', 'Business steps (routing operations)', 'Shop-floor jobs and steps on specific equipment']
]}
],
lens: [
 'One operations segment usually becomes several work masters: the business sees "fill and cap", the line runs line clearance, format change, start-up, run and close-out.',
 'Work directives give you an immutable execution record. In regulated industries this is the electronic batch record\'s backbone.',
 'Keep work masters in Level 3 and mastered there. ERP should not need to know about format changes and start-up checks.'
],
quiz: [
 {q: 'What is a work directive?', a: ['A Level 4 order', 'A copy of a work master, resolved for one job order', 'A type of equipment', 'A KPI'], c: 1, x: 'Work directives are job-specific copies of work masters, comparable to ISA-88 control recipes.'},
 {q: 'Which object orders the steps of a work master as nodes and connections?', a: ['Workflow Specification', 'Material Bill', 'Hierarchy Scope', 'Job List'], c: 0, x: 'Workflow specifications describe procedures as a graph of nodes and connections.'},
 {q: 'How does an operations segment relate to work masters?', a: ['They are unrelated', 'An operations segment is detailed into one or more work masters in Level 3', 'Work masters are Level 4', 'Work masters replace material definitions'], c: 1, x: 'Part 4 details Part 2 business steps into executable shop-floor work.'}
]
},
{
id: 'worksched', sec: 2, group: 'D. MOM work models', part: 'Part 4',
title: 'Work schedule and dispatching',
lead: 'The work schedule turns operations requests into job orders for specific equipment and people, and the job list is what the line actually sees.',
blocks: [
{t: 'uml', title: 'Work schedule model', cols: 3,
 classes: [
  {id: 'orq', n: 'Operations Request (Part 2)', r: 1, c: 1, k: 'x', a: ['1000552'], d: '<p>The business request from Level 4.</p>'},
  {id: 'ws', n: 'Work Schedule', r: 1, c: 2, a: ['ID: WS-L1-THU', 'Start, end, state'], d: '<p>A collection of work requests for a period and scope, produced by detailed scheduling.</p>'},
  {id: 'wr', n: 'Work Request', r: 2, c: 2, a: ['ID: WR-1000552', 'Start, end, priority'], d: '<p>A request for work within Level 3, typically derived from an operations request. Contains one or more job orders.</p>'},
  {id: 'wm', n: 'Work Master', r: 2, c: 3, k: 'x', a: ['WM-L1-FILL-500'], d: '<p>The template a job order is executed with.</p>'},
  {id: 'jo', n: 'Job Order', r: 3, c: 2, a: ['ID: JO-8812', 'Equipment: Line 1', 'Start, end, priority', 'Command, dispatch status'], d: '<p>A unit of work dispatched to specific equipment and people, referencing a work master. Carries resource requirements, parameters, a <b>command</b> (start, stop, hold…) and a <b>dispatch status</b>.</p>'},
  {id: 'jl', n: 'Job List', r: 3, c: 1, a: ['Line 1 Thursday', 'JO-8810, JO-8812…'], d: '<p>A list of job orders for a resource or area, ordered for dispatching. This is the "dispatch list" on the operator terminal.</p>'}
 ],
 links: [['orq', 'wr', 'derived into'], ['ws', 'wr', 'contains'], ['wr', 'jo', 'contains'], ['jo', 'wm', 'uses'], ['jl', 'jo', 'lists']]},
{t: 'steps', title: 'From one ERP order to jobs on the line', items: [
 {k: 'Request', h: 'Operations request arrives', d: '<p>ERP sends request 1000552 (Part 2): 120,000 bottles of cola 500 ml, Thursday, equipment class BOTTLING-LINE.</p>'},
 {k: 'Schedule', h: 'Detailed scheduling creates the work schedule', d: '<p>The scheduler picks Line 1, sequences after a CIP clean, and creates Work Request WR-1000552 with three job orders: JO-8811 format change (WM-L1-FORMAT), JO-8812 fill and cap (WM-L1-FILL-500), JO-8813 close-out (WM-L1-CLOSE).</p>'},
 {k: 'Dispatch', h: 'Dispatching publishes the job list', d: '<p>The Line 1 job list now shows JO-8810 (CIP), JO-8811, JO-8812, JO-8813. Dispatch status moves from Pending to Ready when materials are staged.</p>'},
 {k: 'Execute', h: 'Execution management runs the job', d: '<p>The operator starts JO-8812; a work directive WD-8812 is created from WM-L1-FILL-500 v7 and parameters download to the filler (via OPC UA job control or the MES-to-SCADA interface).</p>'}
]},
{t: 'table', title: 'Typical job order states', stack: true, head: ['State', 'Meaning'], rows: [
 ['Pending / not ready', 'Created, waiting for prerequisites such as materials or approvals'],
 ['Ready (allowed to start)', 'All prerequisites met; can be started'],
 ['Running', 'Executing'],
 ['Held / interrupted', 'Paused by operator or system, can resume'],
 ['Completed', 'Ended normally'],
 ['Aborted / cancelled', 'Ended abnormally or withdrawn'],
 ['Closed', 'Reported and archived; no further changes']
], note: 'State names vary by product and by OPC 10031-4 job control; these are typical.'}
],
lens: [
 'Keep ERP out of job orders. ERP should see one request and one response; Level 3 can split it into as many jobs as it needs.',
 'Define job order states and commands once for all lines and vendors, and map product-specific states onto them. OPC 10031-4 is a good reference state machine.',
 'Expose the job list as an API or topic. Operator terminals, andon boards and analytics all need it.'
],
quiz: [
 {q: 'What does an operator terminal usually display?', a: ['The operations schedule', 'The job list', 'The operations capability', 'The material class'], c: 1, x: 'The job list is the ordered list of job orders for a resource.'},
 {q: 'One ERP order becomes three jobs (format change, fill, close-out). Where is that split modelled?', a: ['In the ERP order', 'In a Work Request containing three Job Orders', 'In Hierarchy Scope', 'In the Material Bill'], c: 1, x: 'Level 3 derives a work request with as many job orders as needed.'},
 {q: 'Which object carries start, hold and stop commands?', a: ['Job Order', 'Operations Definition', 'Material Lot', 'Equipment Class'], c: 0, x: 'Job orders carry commands and dispatch status.'}
]
},
{
id: 'workperf', sec: 2, group: 'D. MOM work models', part: 'Part 4',
title: 'Work performance, capability, alerts and resource networks',
lead: 'The rest of Part 4 closes the loop inside Level 3: job responses, work capability, alerts that need attention, and how resources are physically connected.',
blocks: [
{t: 'uml', title: 'Work performance and related models', cols: 3,
 classes: [
  {id: 'wp', n: 'Work Performance', r: 1, c: 1, a: ['ID, work schedule ID', 'State'], d: '<p>A collection of work responses, answering a work schedule.</p>'},
  {id: 'wrs', n: 'Work Response', r: 2, c: 1, a: ['Work request ID', 'State'], d: '<p>The response to a work request, containing job responses. Tracking rolls these up into the Part 2 operations response for ERP.</p>'},
  {id: 'jr', n: 'Job Response', r: 3, c: 1, a: ['Job order ID', 'Start, end, state', 'Resource actuals, data'], d: '<p>What happened in one job: times, state, personnel, equipment, physical asset and material actuals, and job response data.</p>'},
  {id: 'wc', n: 'Work Capability', r: 1, c: 2, a: ['Capacity type', 'Start, end'], d: '<p>Capability of resources for work within Level 3, like operations capability but at job level.</p>'},
  {id: 'wmc', n: 'Work Master Capability', r: 2, c: 2, a: ['WM-L1-FILL-500', 'Available 10 h'], d: '<p>Capability to execute a specific work master, for example on Line 1.</p>'},
  {id: 'wad', n: 'Work Alert Definition', r: 1, c: 3, a: ['ID: FILL-LEVEL-DRIFT', 'Priority, category'], d: '<p>A type of alert that requires attention: drift, missing material, exceeded hold time.</p>'},
  {id: 'wa', n: 'Work Alert', r: 2, c: 3, a: ['ID, time', 'Priority', 'Related objects'], d: '<p>An occurrence of an alert, linked to equipment, jobs or lots. Example: "Fill level drifting high on Line 1 Filler during JO-8812".</p>'},
  {id: 'rrn', n: 'Resource Relationship Network', r: 3, c: 2, span: 2, a: ['Resource network connections', 'from resource → to resource, type'], d: '<p>Describes how resources are related or physically connected: pipes from syrup tanks to fillers, conveyors between cells, which tanks can feed which lines. Used for routing material, scheduling and genealogy across shared equipment.</p>'}
 ],
 links: [['wp', 'wrs', 'contains'], ['wrs', 'jr', 'contains'], ['wc', 'wmc', 'contains'], ['wad', 'wa', 'defines']]},
{t: 'explore', title: 'Riverbend examples', items: [
 {k: 'Job response', sub: 'JO-8812', d: '<p>Started 06:12, completed 20:47; 119,400 bottles produced into lot FG-20261210-01; syrup lot S-4471 consumed 3,982 kg; operators P-10442 and P-10581; 37 minutes of micro-stops recorded as job response data.</p>'},
 {k: 'Roll-up to Part 2', sub: 'Tracking', d: '<p>Tracking combines JO-8811, JO-8812 and JO-8813 responses into one Operations Response for ERP request 1000552, with summed actuals per routing operation. ERP never sees the format change job.</p>'},
 {k: 'Work alert', sub: 'Fill-level drift', d: '<p>SPC detects fill level trending to the upper limit; a Work Alert of definition FILL-LEVEL-DRIFT, priority high, is raised against Line 1 Filler and JO-8812 and routed to the line lead and QA.</p>'},
 {k: 'Resource network', sub: 'Syrup routing', d: '<p>The network says Mixing Tank 1 and 2 both connect to Line 1 and Line 2 via the valve matrix. Scheduling uses it to pick a tank; genealogy uses it to know which tank fed which line.</p>'}
]}
],
lens: [
 'Inside Level 3, keep job responses detailed and keep Part 2 responses summarised. The roll-up rule (which jobs sum into which segment response) is a design artefact worth writing down.',
 'Work alerts are a good candidate for event streaming: they are small, time-critical and consumed by many (andon, mobile apps, analytics).',
 'Process industries benefit most from the resource relationship network. Without it, genealogy across shared tanks and pipes is guesswork.'
],
quiz: [
 {q: 'Which object records what happened in one job order?', a: ['Job Response', 'Work Master', 'Operations Capability', 'Work Alert Definition'], c: 0, x: 'Job responses hold times, state and resource actuals for one job.'},
 {q: 'Which model describes which tanks are piped to which fillers?', a: ['Resource Relationship Network', 'Hierarchy Scope', 'Material Class', 'Equipment Asset Mapping'], c: 0, x: 'The resource relationship network describes connections between resources.'},
 {q: 'How should job responses reach ERP?', a: ['Each job response goes to ERP directly', 'Tracking rolls them up into Part 2 operations responses', 'They never leave Level 3', 'Through Level 2'], c: 1, x: 'ERP receives summarised operations responses; job-level detail stays in Level 3.'}
]
},

/* =========================== E. INTEGRATION IN PRACTICE =========================== */
{
id: 'e2e', sec: 2, group: 'E. Integration in practice', part: 'Parts 2, 4, 5',
title: 'One order, end to end',
lead: 'Follow ERP order 1000552 from release to confirmation, and see which model and message is used at each step.',
blocks: [
{t: 'steps', title: 'Step through the flow', items: [
 {k: 'Master data', h: '1. Master data is in place', d: '<p>Before any order: ERP has synchronised material definitions (<code>Sync MaterialDefinition</code>) and the operations definition OD-COLA-500 v4; MES holds the equipment hierarchy, work masters and personnel qualifications. Models: Part 2 resources and operations definition, Part 4 work masters.</p>'},
 {k: 'Release', h: '2. ERP releases the order', d: '<p>ERP publishes the order as an Operations Schedule with one Operations Request. Model: Part 2 operations schedule. Transaction: Part 5 push.</p>', code: `<ProcessOperationsSchedule>
  <DataArea><Process/>
    <OperationsSchedule><ID>SCH-P1-20261210</ID>
      <OperationsRequest><ID>1000552</ID>
        <OperationsDefinitionID>OD-COLA-500</OperationsDefinitionID>
        <!-- segment requirements as in the schedule module -->
      </OperationsRequest>
    </OperationsSchedule>
  </DataArea>
</ProcessOperationsSchedule>`, ct: 'ERP → integration layer → MES'},
 {k: 'Acknowledge', h: '3. MES acknowledges', d: '<p>MES validates the request (material definitions known? definition version valid?) and acknowledges. Errors are returned in the acknowledgement rather than silently dropped.</p>', code: `<AcknowledgeOperationsSchedule>
  <DataArea>
    <Acknowledge><OriginalApplicationArea>…</OriginalApplicationArea></Acknowledge>
    <OperationsSchedule><ID>SCH-P1-20261210</ID></OperationsSchedule>
  </DataArea>
</AcknowledgeOperationsSchedule>`, ct: 'MES → ERP'},
 {k: 'Schedule', h: '4. Detailed scheduling and dispatching', d: '<p>MES creates Work Request WR-1000552 with job orders JO-8811 to JO-8813 on Line 1 and publishes the job list. Model: Part 4 work schedule. Integration: inside Level 3, often APIs or events.</p>'},
 {k: 'Stage', h: '5. Materials are staged', d: '<p>MES sends a transfer request to WMS (an operations request with type Inventory). WMS confirms 12 pallets of caps delivered; lot status of syrup S-4471 is confirmed as Released by LIMS via an operations event.</p>', code: `{ "eventDefinitionID": "LotStatusChanged", "objects": [{"type":"MaterialLot","id":"S-4471"}],
  "properties": { "newStatus": "Released" } }`, ct: 'LIMS → event broker → MES and WMS'},
 {k: 'Execute', h: '6. Execution and data collection', d: '<p>The operator starts JO-8812; a work directive is created; parameters go to Level 2 (for example via OPC UA job control); counts and states flow back via OPC UA or MQTT into data collection. Models: Part 4 work directive, job order commands.</p>'},
 {k: 'Track', h: '7. Tracking builds the response', d: '<p>On completion, tracking rolls up job responses into an Operations Response with Segment Responses and material, equipment and personnel actuals.</p>'},
 {k: 'Confirm', h: '8. MES reports performance to ERP', d: '<p>ERP receives the performance, posts goods movements (consumption and receipt of FG-20261210-01), records activity times for costing and closes the order operation. Model: Part 2 operations performance.</p>', code: `<ProcessOperationsPerformance>
  <DataArea><Process/>
    <OperationsPerformance><ID>PERF-1000552</ID>
      <OperationsResponse><OperationsRequestID>1000552</OperationsRequestID>
        <ResponseState>Completed</ResponseState>
        <!-- segment responses with material actuals, as in the performance module -->
      </OperationsResponse>
    </OperationsPerformance>
  </DataArea>
</ProcessOperationsPerformance>`, ct: 'MES → integration layer → ERP'},
 {k: 'Analyse', h: '9. Analysis', d: '<p>Job responses, events and segment data land in the data platform keyed on equipment IDs and order IDs; OEE and yield are calculated per ISO 22400; findings feed back into definitions and resource management.</p>'}
]},
{t: 'chain', title: 'The objects involved, in order', items: [
 {h: 'Operations Request', p: 'Part 2, from ERP'},
 {h: 'Work Request and Job Orders', p: 'Part 4, in MES'},
 {h: 'Work Directive', p: 'Part 4, per job'},
 {h: 'Job Responses', p: 'Part 4, from execution'},
 {h: 'Operations Response', p: 'Part 2, to ERP'}]}
],
lens: [
 'Draw this sequence for your own landscape early. It reveals every interface, every ID that must be carried end to end, and every place an acknowledgement or error path is needed.',
 'Carry the ERP order ID and operation number through every object (as ID or alias). Matching confirmations by fuzzy logic is a classic source of month-end pain.',
 'Plan for ERP being unavailable: MES must accept no new orders gracefully and queue confirmations, and the integration layer must guarantee delivery and ordering.'
],
quiz: [
 {q: 'Which object does ERP send to release order 1000552?', a: ['Job Order', 'Operations Request inside an Operations Schedule', 'Work Directive', 'Material Lot'], c: 1, x: 'ERP sends Part 2 schedule objects; job orders are created inside Level 3.'},
 {q: 'Which step creates job orders?', a: ['ERP release', 'Detailed scheduling and dispatching in Level 3', 'Data collection', 'Analysis'], c: 1, x: 'Level 3 derives work requests and job orders from operations requests.'},
 {q: 'What should ERP receive at the end?', a: ['All job responses', 'An Operations Response with segment responses and actuals', 'PLC tags', 'The work directive'], c: 1, x: 'Tracking rolls up job-level detail into a Part 2 performance message.'}
]
},
{
id: 'b2mml', sec: 2, group: 'E. Integration in practice', part: 'Parts 5–8',
title: 'Part 5 transactions and B2MML',
lead: 'Part 5 defines how ISA-95 objects travel: a verb applied to a noun, in one of three interaction patterns. B2MML is the XML that implements it.',
blocks: [
{t: 'explore', title: 'The three patterns', items: [
 {k: 'Pull', sub: 'GET → SHOW', d: `<h3>Pull: GET and SHOW</h3><p>The receiver asks for information and the owner answers. <code>GetMaterialLot</code> (ID S-4471) → <code>ShowMaterialLot</code>.</p><p><b>Use for:</b> on-demand lookups, such as MES checking a lot status or ERP querying capability.</p>`},
 {k: 'Push', sub: 'PROCESS → ACKNOWLEDGE · CHANGE → RESPOND · CANCEL', d: `<h3>Push: PROCESS, CHANGE, CANCEL</h3><p>The sender asks the receiver to act on information.</p><ul><li><code>ProcessOperationsSchedule</code> → <code>AcknowledgeOperationsSchedule</code>: please execute this schedule.</li><li><code>ChangeOperationsSchedule</code> → <code>RespondOperationsSchedule</code>: please change it (the response may accept, modify or reject).</li><li><code>CancelOperationsSchedule</code>: please withdraw it (no response).</li></ul><p><b>Use for:</b> orders, work orders, confirmations that must be processed.</p>`},
 {k: 'Publish', sub: 'SYNC → CONFIRM', d: `<h3>Publish: SYNC and CONFIRM</h3><p>The owner of information publishes changes to anyone interested: <code>SyncMaterialDefinition</code> with action ADD, CHANGE or DELETE (older releases used REPLACE as well). Receivers may <code>ConfirmBOD</code> if requested.</p><p><b>Use for:</b> master data replication and state changes, where the publisher is the system of record.</p>`}
]},
{t: 'table', title: 'Typical choices for the Riverbend interfaces', stack: true, head: ['Interface', 'Noun', 'Pattern', 'Why'], rows: [
 ['ERP → MES material master', 'MaterialDefinition', 'SYNC', 'ERP owns it; MES and WMS subscribe'],
 ['ERP → MES orders', 'OperationsSchedule', 'PROCESS / ACKNOWLEDGE', 'MES must act and confirm acceptance'],
 ['ERP → MES order change', 'OperationsSchedule', 'CHANGE / RESPOND', 'MES may reject if already running'],
 ['MES → ERP confirmations', 'OperationsPerformance', 'PROCESS / ACKNOWLEDGE', 'ERP must post and confirm, errors must come back'],
 ['MES → ERP capability', 'OperationsCapability', 'SYNC', 'MES owns availability, ERP subscribes'],
 ['MES ↔ WMS lot status', 'MaterialLot', 'SYNC (or events)', 'The system of record publishes changes'],
 ['MES lookup of a lot', 'MaterialLot', 'GET / SHOW', 'On demand']
]},
{t: 'html', title: 'Anatomy of a B2MML message', h: `<p>B2MML follows the OAGIS Business Object Document (BOD) structure. Every message has an <b>ApplicationArea</b> (sender, creation time, BOD ID for correlation) and a <b>DataArea</b> with the verb element followed by one or more nouns. The verb element can carry action criteria (for example SYNC actions) and expressions that select what to return.</p>`},
{t: 'code', ct: 'SyncMaterialDefinition (simplified illustration)', src: `<SyncMaterialDefinition releaseID="7.0">
  <ApplicationArea>
    <Sender><LogicalID>S4-PRD</LogicalID><ConfirmationCode>OnError</ConfirmationCode></Sender>
    <CreationDateTime>2026-12-01T08:00:00Z</CreationDateTime>
    <BODID>6f1c2a90-…</BODID>
  </ApplicationArea>
  <DataArea>
    <Sync><ActionCriteria><ActionExpression actionCode="Change"/></ActionCriteria></Sync>
    <MaterialDefinition>
      <ID>SYR-COLA-01</ID>
      <Description>Cola syrup recipe 7</Description>
      <MaterialClassID>SYRUP</MaterialClassID>
      <MaterialDefinitionProperty><ID>ShelfLife</ID><Value><ValueString>48</ValueString><UnitOfMeasure>h</UnitOfMeasure></Value></MaterialDefinitionProperty>
    </MaterialDefinition>
  </DataArea>
</SyncMaterialDefinition>`},
{t: 'cards', title: 'Parts 6, 7 and 8 around the transactions', items: [
 {tag: 'Part 6', h: 'Messaging service model', p: 'What the transport must do: deliver, request/response, publish/subscribe, independent of product. Use it to specify your broker or iPaaS requirements.'},
 {tag: 'Part 7', h: 'Alias service', p: 'Map identifiers across systems: ERP order 1000552 ↔ MES WR-1000552, ERP material 100234 ↔ SYR-COLA-01. Centralise it instead of hard-coding in mappings.'},
 {tag: 'Part 8', h: 'Information exchange profiles', p: 'For each interface, state which nouns, attributes and code lists are required. Turns "we use B2MML" into a testable contract.'}]}
],
lens: [
 'B2MML is a good canonical vocabulary even if you transport JSON. Many teams keep B2MML element names in a JSON or Avro canonical model and publish on Kafka or MQTT.',
 'Insist on acknowledgements for PROCESS transactions and on BOD IDs for correlation. Most production incidents in ERP–MES integration are lost or duplicated messages, not mapping errors.',
 'Pin the B2MML release (for example v7.x) and write a Part 8-style profile per interface. "Supports B2MML" from a vendor means little without both.',
 'Use SYNC only from the system of record. If two systems SYNC the same noun, you have two masters.'
],
quiz: [
 {q: 'ERP replicates material masters to MES and WMS. Which pattern fits best?', a: ['GET / SHOW', 'SYNC (publish)', 'CANCEL', 'CHANGE / RESPOND'], c: 1, x: 'The system of record publishes changes with SYNC.'},
 {q: 'Which response pairs with PROCESS?', a: ['SHOW', 'ACKNOWLEDGE', 'CONFIRM', 'RESPOND'], c: 1, x: 'PROCESS is answered by ACKNOWLEDGE; CHANGE by RESPOND; GET by SHOW.'},
 {q: 'ERP wants to change an order that MES may already have started. Which verb is designed for that?', a: ['CHANGE, answered by RESPOND', 'SYNC DELETE then SYNC ADD', 'GET', 'SHOW'], c: 0, x: 'CHANGE lets the receiver accept, modify or reject the change in its RESPOND.'},
 {q: 'Which part helps you specify exactly which attributes an interface must carry?', a: ['Part 6', 'Part 7', 'Part 8', 'Part 3'], c: 2, x: 'Part 8 information exchange profiles define the subset used by an exchange.'}
]
},
{
id: 'modern', sec: 2, group: 'E. Integration in practice', part: 'Related standards',
title: 'Modern implementations: OPC UA, UNS and events',
lead: 'ISA-95 does not prescribe technology, which is why it has aged well. Today its models show up in OPC UA information models, Unified Namespace topic trees and event streams.',
blocks: [
{t: 'explore', title: 'Three ways ISA-95 is implemented today', items: [
 {k: 'OPC UA for ISA-95', sub: 'OPC 10030 and 10031-4', d: `<h3>OPC UA for ISA-95</h3><p><b>OPC 10030 (ISA-95 Common Object Model)</b> defines OPC UA types for the Part 2 resource models: equipment, personnel, physical assets and material, with classes, properties and test specifications. A server can expose its equipment hierarchy as ISA-95 typed nodes.</p><p><b>OPC 10031-4 (ISA-95 Job Control)</b> defines a job order receiver with methods such as Store, StoreAndStart, Start, Update, Stop, Cancel, Pause, Resume, Abort and Clear, plus a job response provider. It standardises the Level 3 to Level 2 hand-off of job orders and responses.</p><p><b>Use for:</b> MES to machine or line controller integration, especially with OEM equipment.</p>`},
 {k: 'Unified Namespace', sub: 'MQTT topic tree on the equipment hierarchy', d: `<h3>Unified Namespace (UNS)</h3><p>An architecture pattern: a central MQTT broker (often with Sparkplug B) where every system publishes its current state into one topic tree, structured by the ISA-95 equipment hierarchy. Consumers subscribe instead of building point-to-point interfaces.</p><p>ISA-95 contributes the <b>structure</b> (enterprise/site/area/line/cell) and the <b>semantics</b> (what an order, lot or job is). Without it, a UNS becomes an unstructured tag dump.</p>`},
 {k: 'Event streaming', sub: 'Kafka and events in the integration layer', d: `<h3>Event-driven integration</h3><p>Part 2 operations events, plus documents like operations responses, published on Kafka or a cloud event bus. Topics per noun and site, payloads in a canonical model derived from B2MML. Good for scale, replay and feeding data platforms.</p><p>Keep Part 5 thinking: who is the system of record (who may publish), and which interactions still need request/acknowledge semantics.</p>`}
]},
{t: 'tree', title: 'A UNS topic tree built on ISA-95', intro: 'Riverbend\'s design: the equipment hierarchy forms the path; a functional namespace at each node separates kinds of data.', root:
 {l: 'Enterprise', n: 'riverbend', kids: [
  {l: 'Site', n: 'riverbend/plant1', kids: [
   {l: 'Area', n: 'riverbend/plant1/bottling-hall', kids: [
    {l: 'Line', n: 'riverbend/plant1/bottling-hall/line1', kids: [
     {l: 'Namespace', n: '…/line1/mes/job-list', e: 'Part 4 job orders, retained'},
     {l: 'Namespace', n: '…/line1/mes/current-job', e: 'JO-8812 state and counts'},
     {l: 'Namespace', n: '…/line1/kpi/oee', e: 'ISO 22400 KPIs'},
     {l: 'Cell', n: '…/line1/filler', kids: [
      {l: 'Namespace', n: '…/filler/edge/state', e: 'Running, starved, faulted'},
      {l: 'Namespace', n: '…/filler/edge/counts', e: 'Good, reject'},
      {l: 'Namespace', n: '…/filler/events/alerts', e: 'Part 4 work alerts'}]}]}]},
   {l: 'Area', n: 'riverbend/plant1/syrup-room', e: 'same pattern'},
   {l: 'Namespace', n: 'riverbend/plant1/erp/orders', e: 'Part 2 operations requests'}]}]}},
{t: 'code', ct: 'Payload on riverbend/plant1/bottling-hall/line1/mes/current-job (illustration)', src: `{
  "timestamp": "2026-12-10T10:15:00Z",
  "jobOrderID": "JO-8812",
  "workMasterID": "WM-L1-FILL-500",
  "operationsRequestID": "1000552",
  "state": "Running",
  "producedQuantity": { "value": 48210, "uom": "EA" },
  "materialLotsConsumed": ["S-4471"],
  "equipmentID": "Plant1.BH.Line1"
}`},
{t: 'table', title: 'Which technology for which boundary', stack: true, head: ['Boundary', 'Good fit', 'ISA-95 content'], rows: [
 ['Level 4 ↔ 3', 'Integration platform with B2MML or JSON canonical, REST APIs, Kafka', 'Part 2 objects, Part 5 patterns'],
 ['Level 3 ↔ 3', 'APIs, events, UNS', 'Part 4 objects, operations events'],
 ['Level 3 ↔ 2', 'OPC UA (10030, 10031-4), MQTT/Sparkplug, UNS', 'Equipment model, job orders and responses'],
 ['Everything → analytics', 'UNS, Kafka, data platform', 'Equipment hierarchy as context, events, responses']
]}
],
lens: [
 'Derive UNS topic paths from the governed equipment hierarchy, never from PLC names. Then topic design is a by-product of master data, not a separate negotiation.',
 'A UNS shows current state well but is weak at transactions. Keep request/acknowledge flows (orders, confirmations) on an integration layer with guaranteed delivery, and publish copies to the UNS for visibility.',
 'Ask OEMs for OPC UA servers with ISA-95 job control. It turns each new machine integration into configuration rather than a project.',
 'Whatever the transport, the payload semantics should still be ISA-95: the same IDs, nouns and attributes everywhere.'
],
quiz: [
 {q: 'Which OPC UA companion specification standardises sending job orders to a machine?', a: ['OPC 10030 Common Object Model', 'OPC 10031-4 Job Control', 'Sparkplug B', 'OPC UA PubSub'], c: 1, x: 'OPC 10031-4 defines job order receiver and job response provider objects and methods.'},
 {q: 'What should drive the topic path of a UNS?', a: ['PLC tag names', 'The ISA-95 equipment hierarchy', 'Vendor product names', 'IP addresses'], c: 1, x: 'The equipment hierarchy gives a stable, meaningful structure.'},
 {q: 'Why keep ERP order confirmations on an integration layer rather than only in a UNS?', a: ['MQTT cannot carry XML', 'Transactions need guaranteed delivery, acknowledgement and error handling', 'UNS is Level 1 only', 'ERP cannot read JSON'], c: 1, x: 'Request/acknowledge semantics and guaranteed processing matter for transactions.'}
]
},
{
id: 'capstone', sec: 2, group: 'E. Integration in practice', part: 'All parts',
title: 'Capstone: design the integration for a multi-site bottler',
lead: 'Riverbend is acquiring a second plant and standardising on SAP S/4HANA, one MES product, a CMMS, a LIMS and a historian. Apply every model from the course.',
blocks: [
{t: 'html', title: 'The brief', h: `<p>Riverbend Beverages runs Plant 1 (bottling, as used throughout the course) and has acquired Plant 2 (cans, with a continuous CO₂ recovery plant). The target landscape:</p><ul><li><b>SAP S/4HANA</b> for orders, materials, costing, procurement, and EAM planning (plant maintenance).</li><li><b>MES</b> at both plants for execution, tracking and genealogy.</li><li><b>LIMS</b> for lab testing and release.</li><li><b>CMMS mobile execution</b> for technicians.</li><li><b>Historian and data platform</b> for KPIs, plus a UNS broker per site.</li><li><b>SCADA and PLCs</b> on each line.</li></ul><p>Work through the five tasks. Each is scored; the model answer follows each one.</p>`},
{t: 'sort', title: 'Task 1: place systems and functions on the functional hierarchy', buckets: ['Level 4', 'Level 3', 'Level 2', 'Level 1'], items: [
 ['S/4HANA creating production orders from demand', 0, 'Business planning and logistics.'],
 ['MES sequencing orders on Can Line 2 for tomorrow', 1, 'Detailed scheduling is a Level 3 function.'],
 ['LIMS releasing a syrup lot', 1, 'Quality tracking in MOM.'],
 ['SCADA showing seamer alarms', 2, 'Monitoring and supervisory control.'],
 ['Seamer PLC controlling the seaming head', 3, 'Sensing and manipulating.'],
 ['S/4HANA calculating actual product cost', 0, 'Product cost accounting is a business function.'],
 ['Technician app guiding a lock-out procedure', 1, 'Maintenance execution management.']
]},
{t: 'sort', title: 'Task 2: assign Part 3 activities', buckets: ['Definition management', 'Resource management', 'Detailed scheduling', 'Dispatching', 'Execution management', 'Data collection', 'Tracking', 'Analysis'], items: [
 ['Keep the 330 ml can format parameters and versions', 0],
 ['Block operators with expired hygiene training from signing on', 1],
 ['Place a planned seamer overhaul in the Saturday stop', 2],
 ['Release job orders to the Can Line 2 terminal', 3],
 ['Enforce the line clearance checklist before start', 4],
 ['Capture reject counts from the can inspector every 5 seconds', 5],
 ['Report consumed and produced lots for order 2000117 to S/4HANA', 6],
 ['Compare OEE of Line 1 and Can Line 2 by loss category', 7]
]},
{t: 'sort', title: 'Task 3: model the data', buckets: ['Equipment', 'Physical Asset', 'Equipment Asset Mapping', 'Material Definition', 'Material Lot', 'Personnel Class', 'Process Segment', 'Operations Request'], items: [
 ['Plant2.Packaging.CanLine2.Seamer', 0, 'A role in the equipment hierarchy.'],
 ['Seamer serial number SM-2290-114', 1, 'A specific device.'],
 ['SM-2290-114 installed as CanLine2 Seamer from 2026-02-01', 2, 'Time-bound link between device and role.'],
 ['Can 330 ml, aluminium, ERP material 300450', 3, 'An item, mapped to the ERP material master.'],
 ['Can delivery batch AL-77812 from the supplier', 4, 'A traceable quantity.'],
 ['Seamer operator', 5, 'A role people are qualified for.'],
 ['"Fill and seam" as a reusable production step', 6, 'A reusable business-level step.'],
 ['ERP process order 2000117', 7, 'One request in an operations schedule.']
]},
{t: 'sort', title: 'Task 4: choose the Part 5 transaction', buckets: ['SyncMaterialDefinition', 'ProcessOperationsSchedule', 'ChangeOperationsSchedule', 'ProcessOperationsPerformance', 'SyncOperationsCapability', 'GetMaterialLot / ShowMaterialLot', 'SyncMaterialLot'], items: [
 ['S/4HANA publishes a new material master to MES and LIMS', 0],
 ['S/4HANA releases tomorrow\'s orders to MES Plant 2', 1],
 ['S/4HANA increases the quantity of an order MES may have started', 2],
 ['MES confirms order 2000117 with lots and times', 3],
 ['MES publishes available line hours per day for next week', 4],
 ['MES checks the current status of a can lot on demand', 5],
 ['LIMS publishes that lot AL-77812 is now Released', 6, 'LIMS is the system of record for quality status; an operations event is an alternative.']
]},
{t: 'explore', title: 'Task 5: design the UNS and integration (model answer)', intro: 'There is no single right design. Compare yours with this model answer.', items: [
 {k: 'Topic tree', sub: 'From the equipment hierarchy', d: '<p><code>riverbend/plant2/packaging/canline2/seamer/edge/state</code>, <code>…/canline2/mes/current-job</code>, <code>riverbend/plant2/co2-recovery/unit1/edge/flow</code>. Same pattern as Plant 1; the CO₂ plant is a Production Unit (continuous) with Units below it.</p>'},
 {k: 'Transactions', sub: 'Integration layer', d: '<p>Orders and confirmations travel through the integration platform with PROCESS/ACKNOWLEDGE semantics, guaranteed delivery and BOD-ID correlation. Copies are published to the UNS (<code>riverbend/plant2/erp/orders</code>) for visibility, not as the system of record.</p>'},
 {k: 'Master data', sub: 'Systems of record', d: '<p>S/4HANA: material definitions, operations definitions (BOM and routing), physical assets and functional locations. MES: equipment hierarchy below Area, work masters, lots and sublots. HR/LMS: persons and qualification results. LIMS: lot quality status.</p>'},
 {k: 'Global template', sub: 'Hierarchy scope', d: '<p>One canonical model and set of interface profiles for both plants. Site differences (cans versus bottles, the continuous CO₂ unit) are handled by hierarchy scope on definitions and by per-site profiles, not by different interfaces.</p>'},
 {k: 'Level 2 hand-off', sub: 'OPC UA job control', d: '<p>New can line equipment is specified with OPC UA servers exposing OPC 10030 equipment objects and OPC 10031-4 job control, so MES downloads job orders and receives job responses without custom drivers.</p>'}
]}
],
lens: [
 'A good capstone answer is mostly decisions with reasons: which system owns each function, which object and pattern each interface uses, and how the second site reuses the first site\'s design.',
 'Reuse is the payoff of ISA-95. If Plant 2 needs new interface types rather than new profiles and hierarchy scopes, revisit the canonical model.',
 'Return to the model map whenever you design a new interface. Every exchange should trace to a Part 1 flow, a Part 3 activity, a Part 2 or 4 object and a Part 5 pattern.'
],
quiz: [
 {q: 'Plant 2 has a continuous CO₂ recovery plant. Which work center type models it?', a: ['Production Line', 'Production Unit', 'Process Cell', 'Storage Zone'], c: 1, x: 'Continuous production is modelled as a Production Unit.'},
 {q: 'What is the best way to support both plants with one integration design?', a: ['Separate interfaces per plant', 'One canonical model and profiles, with hierarchy scope for site-specific definitions', 'Let each MES define its own schema', 'Integrate only through the UNS'], c: 1, x: 'Hierarchy scope and profiles let a global template carry local variants.'},
 {q: 'Which system should publish lot quality status changes?', a: ['Whichever system notices first', 'The system of record for quality status, here LIMS', 'SCADA', 'The UNS broker'], c: 1, x: 'Only the system of record should SYNC or publish an object\'s state.'},
 {q: 'A process order is changed after MES may have started it. Which transaction?', a: ['ChangeOperationsSchedule, answered by RespondOperationsSchedule', 'SyncMaterialDefinition', 'GetMaterialLot', 'CancelOperationsSchedule then a new Process'], c: 0, x: 'CHANGE/RESPOND lets MES accept, modify or reject based on progress.'}
]
}
]);
