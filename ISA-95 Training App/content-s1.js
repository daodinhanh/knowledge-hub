window.S1 = [
/* =========================== INTRO =========================== */
{
id: 'why', sec: 1, group: 'Introduction', part: 'Parts 1–8',
title: 'Why ISA-95, and how it is built',
lead: 'ISA-95 (IEC 62264) is the shared language for connecting business systems to manufacturing operations. For an architect it is three things at once: a scoping tool, a capability map and a canonical data model.',
blocks: [
{t: 'html', title: 'The problem it solves', h: `<p>Every plant has the same seam: ERP plans in days and money, the shop floor runs in seconds and units. Without a shared model, each integration is negotiated from scratch. ERP says "production order", MES says "work order", the line says "batch", and nobody agrees who owns the bill of materials, the lot number or the yield figure.</p>
<p>ISA-95 fixes this by standardising three things: <b>where the boundary is</b> between business and manufacturing systems, <b>what information crosses it</b>, and <b>how that information is structured</b>. It does not prescribe products, protocols or databases. It gives you the reference model you hold every design up against.</p>`},
{t: 'chain', title: 'How the parts build on each other', intro: 'Read the standard as a stack. Each part refines the one before it. This is the guiding idea of the whole course:', items: [
 {h: 'Part 1', p: 'What and where: levels, functions, the boundary, information categories'},
 {h: 'Part 3', p: 'How Level 3 work is organised: the activity models'},
 {h: 'Parts 2 and 4', p: 'Exactly what data is exchanged: objects and attributes'},
 {h: 'Part 5', p: 'How it is exchanged: transactions'}]},
{t: 'explore', title: 'The eight parts', intro: 'Select a part to see what it defines and when you reach for it.', items: [
 {k: 'Part 1', sub: 'Models and terminology', d: `<h3>Part 1: Models and terminology</h3><p>The foundation. Defines the <b>functional hierarchy</b> (Levels 0 to 4), the <b>role-based equipment hierarchy</b>, the <b>functional enterprise-control model</b> (12 functions and their data flows) and the <b>categories of information</b> exchanged across the Level 3/4 boundary.</p><p><b>Use it to:</b> scope an integration programme, agree vocabulary in workshops, and draw the system boundary.</p>`},
 {k: 'Part 2', sub: 'Objects and attributes (enterprise-control)', d: `<h3>Part 2: Objects and attributes for enterprise-control integration</h3><p>The canonical data model for what crosses the boundary: the four <b>resource models</b> (Personnel, Equipment, Physical Asset, Material), the <b>Process Segment</b>, and the four <b>operations models</b> (Definition, Capability, Schedule, Performance), plus supporting models such as Hierarchy Scope.</p><p><b>Use it to:</b> design integration payloads, master data and a canonical model for your integration layer.</p>`},
 {k: 'Part 3', sub: 'Activity models of MOM', d: `<h3>Part 3: Activity models of manufacturing operations management</h3><p>Describes what happens <i>inside</i> Level 3: eight generic activities (definition management, resource management, detailed scheduling, dispatching, execution management, data collection, tracking, analysis) applied to four categories of operations: <b>production, maintenance, quality and inventory</b>.</p><p><b>Use it to:</b> build a MOM capability map, assess vendor fit and split responsibilities between MES, LIMS, CMMS and WMS.</p>`},
 {k: 'Part 4', sub: 'Objects and attributes (MOM)', d: `<h3>Part 4: Objects and attributes for MOM integration</h3><p>The data model for exchanges <i>within</i> Level 3: Work Master, Work Directive, Workflow Specification, Work Schedule, Job Order, Job List, Work Response, Job Response, Work Capability, Work Alert and the Resource Relationship Network.</p><p><b>Use it to:</b> integrate MOM applications with each other, for example scheduler to MES or MES to LIMS.</p>`},
 {k: 'Part 5', sub: 'Business-to-manufacturing transactions', d: `<h3>Part 5: B2M transactions</h3><p>Defines messages as <b>verb + noun</b>, for example <code>Process OperationsSchedule</code> or <code>Sync MaterialLot</code>, and the interaction patterns: <b>pull</b> (GET/SHOW), <b>push</b> (PROCESS/ACKNOWLEDGE, CHANGE/RESPOND, CANCEL) and <b>publish</b> (SYNC/CONFIRM).</p><p><b>Use it to:</b> define interface contracts. B2MML is its XML implementation.</p>`},
 {k: 'Part 6', sub: 'Messaging service model', d: `<h3>Part 6: Messaging service model (MSM)</h3><p>A technology-neutral description of the messaging service that carries Part 5 transactions: how applications connect, send, receive, request and publish messages, independent of any middleware product.</p><p><b>Use it to:</b> specify what your integration platform (broker, iPaaS, ESB) must provide, without naming a product.</p>`},
 {k: 'Part 7', sub: 'Alias service model', d: `<h3>Part 7: Alias service model</h3><p>The same thing has different identifiers in different systems: material <code>100234</code> in ERP is <code>SYR-COLA-01</code> in MES. Part 7 models an alias service that maps identifiers across applications and hierarchy scopes.</p><p><b>Use it to:</b> design cross-reference tables or a master data service instead of hard-coding mappings in each interface.</p>`},
 {k: 'Part 8', sub: 'Information exchange profiles', d: `<h3>Part 8: Information exchange profiles</h3><p>Parts 2 and 4 are large; real exchanges use a subset. Part 8 defines how to specify <b>profiles</b>: which objects and attributes a given exchange must, may or must not carry, so that two conforming systems actually interoperate.</p><p><b>Use it to:</b> write precise interface specifications and test conformance.</p>`}
]},
{t: 'cards', title: 'Neighbouring standards you will meet', items: [
 {tag: 'Batch', h: 'ISA-88 (IEC 61512)', p: 'Batch control. Extends the equipment hierarchy below the Unit (Equipment Module, Control Module) and defines recipes. ISA-95 hands a batch to ISA-88 at the Process Cell.'},
 {tag: 'Continuous', h: 'ISA-106', p: 'Procedural automation for continuous processes: start-ups, shutdowns and transitions, at Levels 1 and 2.'},
 {tag: 'KPIs', h: 'ISO 22400', p: 'Key performance indicators for MOM, such as OEE, throughput and scrap ratio, calculated from ISA-95 performance data.'},
 {tag: 'Security', h: 'IEC 62443', p: 'Industrial cybersecurity. Its zones and conduits are commonly drawn on the same level model (often called the Purdue model).'},
 {tag: 'Information', h: 'OPC UA (IEC 62541)', p: 'Information modelling and transport. OPC 10030 maps the ISA-95 common object model into OPC UA; OPC 10031-4 covers job control.'},
 {tag: 'XML', h: 'B2MML', p: 'The XML schemas that implement ISA-95 Parts 2, 4 and 5, maintained by MESA International. The de facto payload standard.'}]}
],
lens: [
 'Use Part 1 in the first week of any programme. Drawing the levels and the functional model with stakeholders surfaces boundary disputes (who owns scheduling, inventory, quality) before they become interface defects.',
 'ISA-95 is a reference model, not a specification to implement in full. Aim to be <b>ISA-95 aligned</b>: use its terms, its boundary and its object patterns, then use Part 8-style profiles to pin down what each interface really carries.',
 'Editions matter. Older editions talk about "production"; the current editions generalise to "operations" so the same models cover maintenance, quality and inventory. Check which edition your vendors and B2MML version follow.',
 'Ask every MES vendor to map their product onto Part 3 activities and their APIs onto Part 2/4 objects. Vague answers are a risk signal.'
],
quiz: [
 {q: 'Which part of ISA-95 would you use to build a capability map of what MES, LIMS and CMMS must do inside the plant?', a: ['Part 1', 'Part 2', 'Part 3', 'Part 5'], c: 2, x: 'Part 3 defines the activity models of manufacturing operations management across production, maintenance, quality and inventory.'},
 {q: 'A message called "Process OperationsSchedule" is an example of which part\'s concepts?', a: ['Part 5 transactions: a verb plus a noun', 'Part 7 alias service', 'Part 1 functional hierarchy', 'Part 3 activity model'], c: 0, x: 'Part 5 defines B2M transactions as verbs (PROCESS) acting on nouns (OperationsSchedule, a Part 2 object).'},
 {q: 'ERP material 100234 is called SYR-COLA-01 in the MES. Which part models the service that maps these identifiers?', a: ['Part 2', 'Part 6', 'Part 7', 'Part 8'], c: 2, x: 'Part 7, the alias service model, covers mapping identifiers between applications.'},
 {q: 'What is the best summary of what Parts 2 and 4 provide?', a: ['Message verbs and acknowledgements', 'The objects and attributes of the data exchanged', 'The levels of the functional hierarchy', 'Middleware requirements'], c: 1, x: 'Part 2 covers enterprise-to-control exchanges and Part 4 covers exchanges within MOM, both as object models with attributes.'}
]
},

/* =========================== A. HIERARCHY & FUNCTIONAL =========================== */
{
id: 'levels', sec: 1, group: 'A. Hierarchy and functional models', part: 'Part 1',
title: 'The functional hierarchy: Levels 0 to 4',
lead: 'The functional hierarchy sorts manufacturing functions by time horizon and responsibility. ISA-95 owns Levels 3 and 4 and, above all, the interface between them.',
blocks: [
{t: 'pyramid', title: 'Explore the levels', intro: 'Select a level to see its functions, time frame, typical systems and what crosses its boundaries. The running example is Riverbend Beverages, a fictional bottler.', items: [
 {k: 'Level 4', sub: 'Business planning & logistics', d: `<h3>Level 4: Business planning and logistics</h3><p><b>Time frame:</b> months, weeks, days, shifts.</p><p><b>Functions:</b> establishing the basic plant schedule (what to make, where, when), material use, delivery and shipping, inventory levels, cost accounting, customer orders.</p><p><b>Typical systems:</b> ERP (SAP S/4HANA, Oracle, Dynamics), APS, PLM, SCM, CRM.</p><p><b>Riverbend:</b> S/4HANA creates a production order for 120,000 bottles of cola 500 ml for Thursday at Plant 1.</p>`},
 {k: 'Level 3', sub: 'Manufacturing operations management', d: `<h3>Level 3: Manufacturing operations management (MOM)</h3><p><b>Time frame:</b> days, shifts, hours, minutes, seconds.</p><p><b>Functions:</b> workflow and recipe control to produce the end products, detailed scheduling, dispatching, record keeping, quality, maintenance and inventory operations, optimising the production process.</p><p><b>Typical systems:</b> MES, LIMS/QMS, CMMS/EAM work execution, WMS, historians, detailed schedulers.</p><p><b>Riverbend:</b> MES sequences the order on Line 1 after a CIP clean, dispatches it, tracks lots and reports 119,400 good bottles back.</p>`},
 {k: 'Level 2', sub: 'Monitoring & supervisory control', d: `<h3>Level 2: Monitoring, supervisory and automated control</h3><p><b>Time frame:</b> hours, minutes, seconds, sub-seconds.</p><p><b>Functions:</b> monitoring and controlling the physical process, alarms, operator HMI, batch execution engines.</p><p><b>Typical systems:</b> SCADA, HMI, DCS, batch servers (ISA-88).</p><p><b>Riverbend:</b> SCADA shows filler speed, fill-level rejects and alarms on Line 1.</p>`},
 {k: 'Level 1', sub: 'Sensing & manipulating', d: `<h3>Level 1: Sensing and manipulating the process</h3><p><b>Time frame:</b> seconds, milliseconds, microseconds.</p><p><b>Functions:</b> reading sensors and driving actuators.</p><p><b>Typical systems:</b> PLCs, remote I/O, drives, smart sensors, safety controllers.</p><p><b>Riverbend:</b> the filler PLC opens each valve for exactly the time needed for 500 ml.</p>`},
 {k: 'Level 0', sub: 'The physical process', d: `<h3>Level 0: The physical production process</h3><p>The actual equipment, materials and energy: tanks, pumps, conveyors, bottles, syrup. Not an IT layer at all.</p><p><b>Riverbend:</b> the syrup flowing, the bottles moving, the caps being torqued.</p>`}
]},
{t: 'table', title: 'What crosses each boundary', stack: true, head: ['Boundary', 'Downward', 'Upward', 'Typical integration'], rows: [
 ['Level 4 ↔ 3', 'Product definitions, schedules (orders), master data', 'Performance (actuals, consumption, yield), capability, inventory', 'B2MML / REST / events via integration layer. <b>This is the ISA-95 interface.</b>'],
 ['Level 3 ↔ 2', 'Recipes, set-points, job start/stop, parameters', 'Process values, counts, states, alarms, batch events', 'OPC UA, MQTT, historian connectors, ISA-88 batch interfaces'],
 ['Level 2 ↔ 1', 'Control commands', 'I/O values', 'Fieldbus, industrial Ethernet (PROFINET, EtherNet/IP)']
]},
{t: 'html', title: 'Levels are functions, not boxes', h: `<p>A common mistake is to treat the levels as a network diagram or a rule about which server sits where. ISA-95 levels classify <b>functions</b>. One product can span levels: a modern MES may include supervisory screens (Level 2 functions), and a cloud ERP may do detailed scheduling (a Level 3 function). The model still tells you which <i>function</i> is which, and so which data model and response time applies.</p><p>The criterion that decides the level is the time frame and the responsibility. If a decision is about this shift, this line, these lots, it is Level 3 even when the software doing it is sold as part of an ERP suite.</p>`}
],
lens: [
 'Map current systems onto the levels by <b>function</b>, then mark where one product delivers functions at two levels. Those overlaps are where duplicated master data and conflicting ownership hide.',
 'Response-time requirements follow levels. A Level 4 integration can be batch or near-real-time; a Level 3 to 2 integration needs seconds; anything inside Level 1 must never depend on IT.',
 'Plants must keep producing when Level 4 is down. Design Level 3 to buffer: download schedules and master data ahead, store confirmations and forward them when ERP returns.',
 'Security zones (IEC 62443) are usually drawn along these levels, with a DMZ between Levels 3 and 4. Your integration pattern must work through that DMZ.'
],
quiz: [
 {q: 'A system resequences tomorrow\'s orders on Line 1 to minimise changeovers. Which level is that function?', a: ['Level 4', 'Level 3', 'Level 2', 'Level 1'], c: 1, x: 'Detailed scheduling of specific lines and shifts is a Level 3 MOM function, whichever product performs it.'},
 {q: 'Which boundary is the main subject of ISA-95?', a: ['Level 1 to Level 2', 'Level 2 to Level 3', 'Level 3 to Level 4', 'Level 0 to Level 1'], c: 2, x: 'ISA-95 focuses on the interface between business planning (Level 4) and manufacturing operations (Level 3), and the functions in Level 3.'},
 {q: 'What decides which level a function belongs to?', a: ['The server it runs on', 'The vendor that sells it', 'Its time frame and responsibility', 'The network segment'], c: 2, x: 'Levels classify functions by time horizon and responsibility, not by product, hardware or network.'},
 {q: 'What typically flows upward from Level 3 to Level 4?', a: ['Set-points and recipes', 'Production performance: quantities produced and consumed, yield', 'I/O values', 'Product definitions'], c: 1, x: 'Level 3 reports performance (actuals), capability and inventory to Level 4. Definitions and schedules flow down.'}
]
},
{
id: 'equip', sec: 1, group: 'A. Hierarchy and functional models', part: 'Part 1',
title: 'The role-based equipment hierarchy',
lead: 'The equipment hierarchy names the physical places where production happens, by role. It is the backbone for scoping data, organising master data and, today, designing a Unified Namespace.',
blocks: [
{t: 'tree', title: 'Riverbend Plant 1 as an equipment hierarchy', intro: 'The hierarchy runs Enterprise → Site → Area → Work Center → Work Unit. Work Centers and Work Units come in types that depend on the kind of production: batch, continuous, discrete or storage.', root:
 {l: 'Enterprise', n: 'Riverbend Beverages', kids: [
  {l: 'Site', n: 'Plant 1', e: 'a physical, geographical location', kids: [
   {l: 'Area', n: 'Syrup Room', kids: [
    {l: 'Process Cell', n: 'Syrup Batching', e: 'batch work center', kids: [{l: 'Unit', n: 'Mixing Tank 1'}, {l: 'Unit', n: 'Mixing Tank 2'}]}]},
   {l: 'Area', n: 'Water Treatment', kids: [
    {l: 'Production Unit', n: 'RO Water Plant', e: 'continuous work center', kids: [{l: 'Unit', n: 'RO Skid A'}]}]},
   {l: 'Area', n: 'Bottling Hall', kids: [
    {l: 'Production Line', n: 'Line 1', e: 'discrete work center', kids: [{l: 'Work Cell', n: 'Filler'}, {l: 'Work Cell', n: 'Capper'}, {l: 'Work Cell', n: 'Labeller'}, {l: 'Work Cell', n: 'Palletiser'}]}]},
   {l: 'Area', n: 'Warehouse', kids: [
    {l: 'Storage Zone', n: 'Finished Goods', e: 'storage work center', kids: [{l: 'Storage Unit', n: 'Rack Aisle A'}, {l: 'Storage Unit', n: 'Dispatch Bay'}]}]}
  ]}]}},
{t: 'explore', title: 'Each level and its rules', items: [
 {k: 'Enterprise', sub: 'The company', d: `<h3>Enterprise</h3><p>A collection of one or more sites. Responsible for deciding what products are made, at which sites, and how. Mostly a Level 4 concern.</p>`},
 {k: 'Site', sub: 'A physical location', d: `<h3>Site</h3><p>A physical, geographical or logical grouping determined by the enterprise, usually a plant. Site-level planning and scheduling decides which areas produce what.</p><p>Many ERP "plants" map 1:1 to ISA-95 sites, which is the first alignment point in master data.</p>`},
 {k: 'Area', sub: 'A grouping within a site', d: `<h3>Area</h3><p>A physical, geographical or logical grouping within a site, such as a building, department or production hall. Areas contain work centers. Area-level functions include local scheduling and balancing between lines.</p>`},
 {k: 'Work Center', sub: 'Process cell, production unit, line, storage zone', d: `<h3>Work Center</h3><p>The level where operations are scheduled and dispatched. Its type depends on the production style:</p><ul><li><b>Process Cell</b> for batch production (ISA-88 takes over below it).</li><li><b>Production Unit</b> for continuous production.</li><li><b>Production Line</b> for discrete or repetitive production.</li><li><b>Storage Zone</b> for storing and moving material.</li></ul>`},
 {k: 'Work Unit', sub: 'Unit, work cell, storage unit', d: `<h3>Work Unit</h3><p>The lowest level ISA-95 normally addresses. <b>Units</b> belong to process cells and production units, <b>Work Cells</b> to production lines, <b>Storage Units</b> to storage zones.</p><p>Below this, ISA-88 adds Equipment Modules and Control Modules, which are Level 2 and 1 concerns.</p>`},
 {k: 'Role-based', sub: 'Why "role" matters', d: `<h3>Why "role-based"?</h3><p>Equipment in this hierarchy is defined by the <b>role it plays</b> in production, not by the physical device. "Filler" on Line 1 is a role. The serial-numbered machine installed there today is a <b>physical asset</b>. When the machine is replaced, the role and all its history stay the same.</p><p>Part 2 models this split explicitly with the Equipment model and the Physical Asset model, linked by Equipment Asset Mapping. You will build both in Section 2.</p>`}
]},
{t: 'sort', title: 'Exercise: classify Riverbend\'s equipment', intro: 'Pick the equipment hierarchy level for each item.', buckets: ['Site', 'Area', 'Process Cell', 'Production Unit', 'Production Line', 'Storage Zone', 'Unit', 'Work Cell', 'Storage Unit'], items: [
 ['Can Line 2: depalletiser to palletiser, producing cans one at a time', 4, 'Discrete, repetitive production of items is a Production Line.'],
 ['Plant 2 in Leipzig', 0, 'A geographical location run as a plant is a Site.'],
 ['CO₂ recovery plant running 24/7', 3, 'Continuous production is a Production Unit.'],
 ['Sugar dissolving vessel, used for one batch at a time', 6, 'A vessel within a batch process cell is a Unit.'],
 ['The seamer on Can Line 2', 7, 'A station within a production line is a Work Cell.'],
 ['Raw-material warehouse for sugar, concentrates and caps', 5, 'A storage work center is a Storage Zone.'],
 ['The packaging building', 1, 'A building or department within a site is an Area.'],
 ['Pallet rack row R12', 8, 'A location inside a storage zone is a Storage Unit.'],
 ['Syrup batching: tanks, dosing and recipes executed as batches', 2, 'Batch production equipment is a Process Cell.']
]}
],
lens: [
 'Make the equipment hierarchy a governed master data object, owned by operations, with stable IDs. Every schedule, KPI, event and topic will hang off it.',
 'Align ERP organisational units early: ERP plant ↔ Site, storage location ↔ Storage Zone or Storage Unit, work center or resource ↔ Work Center or Work Unit. Write the mapping down; it is your first alias table.',
 'Do not model below Work Unit in the enterprise integration layer. Equipment modules, control modules and tags belong to the automation layer and change too often.',
 'Plants rarely fit one type. A food plant has batch (syrup), continuous (water) and discrete (packaging) areas. Model each area in its own style rather than forcing one.'
],
quiz: [
 {q: 'In batch production, what is the work center type called?', a: ['Production Line', 'Process Cell', 'Production Unit', 'Work Cell'], c: 1, x: 'Batch work centers are Process Cells. Their work units are Units, and ISA-88 extends the model below them.'},
 {q: 'A filler is replaced by an identical machine with a new serial number. In the role-based model, what changes?', a: ['The Equipment "Line 1 Filler" is deleted and recreated', 'Nothing in the role-based equipment; the physical asset installed in that role changes', 'The production line becomes a new work center', 'The site ID changes'], c: 1, x: 'Role-based equipment stays the same. Part 2 records the swap as a new Equipment Asset Mapping to a different Physical Asset.'},
 {q: 'At which level are operations typically scheduled and dispatched?', a: ['Enterprise', 'Site', 'Work Center', 'Control module'], c: 2, x: 'Work centers (process cells, production units, production lines, storage zones) are the usual targets of detailed schedules and dispatching.'},
 {q: 'Which work unit type belongs to a Production Line?', a: ['Unit', 'Work Cell', 'Storage Unit', 'Equipment Module'], c: 1, x: 'Production lines contain work cells.'}
]
},
{
id: 'fem', sec: 1, group: 'A. Hierarchy and functional models', part: 'Part 1',
title: 'The functional enterprise-control model',
lead: 'Part 1 describes twelve functions found in any manufacturing enterprise and the data flows between them. Drawing the enterprise/control boundary through this model is how you decide what ERP owns and what MOM owns.',
blocks: [
{t: 'fem', title: 'Functions, flows and the boundary', intro: 'Choose a boundary preset to see how different companies split the functions. Select a function to read what it does, or a flow to see what travels on it.', cols: 4,
 classes: [
  {id: 'f11', n: '11.0 Marketing & sales', r: 1, c: 1, d: 'Customer relations, sales forecasts, customer orders and product requirements. Always a business-side function.'},
  {id: 'f1', n: '1.0 Order processing', r: 1, c: 2, d: 'Customer order handling, acceptance and confirmation, sales forecasting input, waiver and reservation handling, determining what production orders are needed.'},
  {id: 'f8', n: '8.0 Product cost accounting', r: 1, c: 3, d: 'Calculating and reporting total product cost, setting cost objectives for production. Needs actual consumption and production times from operations.'},
  {id: 'f12', n: '12.0 Research, development & engineering', r: 1, c: 4, d: 'Product and process development, standards, technical know-how and engineering changes. Provides product and process definitions that later become Product Definitions.'},
  {id: 'f5', n: '5.0 Procurement', r: 2, c: 1, d: 'Placing purchase orders for raw materials, supplies, spare parts and services, based on material and energy requirements.'},
  {id: 'f2', n: '2.0 Production scheduling', r: 2, c: 2, d: 'Determining the production schedule: what to make, when and where, based on orders, capability and inventory. Long-term scheduling is Level 4; detailed scheduling is Level 3.'},
  {id: 'f9', n: '9.0 Product shipping admin', r: 2, c: 3, d: 'Organising transport, shipping documents and confirming shipments. Often partly in a WMS or TMS.'},
  {id: 'f10', n: '10.0 Maintenance management', r: 2, c: 4, d: 'Maintenance planning, preventive and predictive maintenance, responding to maintenance requests, tracking maintenance cost. Split between EAM (Level 4) and maintenance operations (Level 3).'},
  {id: 'f4', n: '4.0 Material & energy control', r: 3, c: 1, d: 'Managing inventory, transfers and quality of raw materials and energy; generating requirements for procurement; reporting receipt and use.'},
  {id: 'f3', n: '3.0 Production control', r: 3, c: 2, d: 'The core of manufacturing: controlling production to meet the schedule, process development, monitoring, local maintenance requests and reporting performance. Always inside the control domain.'},
  {id: 'f7', n: '7.0 Product inventory control', r: 3, c: 3, d: 'Managing finished-goods inventory: storage, reservation, pack-out and release for shipping.'},
  {id: 'f6', n: '6.0 Quality assurance', r: 3, c: 4, d: 'Testing and classifying materials and products, setting standards, certifying quality, managing deviations and releases.'}
 ],
 links: [
  ['f2', 'f3', 'Production schedule', 'What to make, when and where: the schedule passed into the control domain. In Part 2 this becomes the Operations Schedule.'],
  ['f3', 'f2', 'Production from plan', 'Progress and actual production against the schedule: quantities, start and end times. In Part 2 this becomes Operations Performance.'],
  ['f3', 'f2', 'Production capability', 'What the plant can make in a period: available, committed and unattainable capacity of personnel, equipment and material.'],
  ['f1', 'f2', 'Production order demand', 'Customer orders and forecasts translated into demand that production scheduling must meet.'],
  ['f2', 'f4', 'Material & energy requirements', 'Long- and short-term needs for raw materials and energy derived from the schedule.'],
  ['f4', 'f5', 'Purchase requirements', 'Requests to buy material and energy that is short.'],
  ['f4', 'f2', 'Material & energy inventory', 'Current stock levels that constrain what can be scheduled.'],
  ['f8', 'f3', 'Production cost objectives', 'Target costs that production is expected to meet.'],
  ['f3', 'f8', 'Production performance & costs', 'Actual consumption, labour and machine time for costing. This is why order confirmations must carry resource actuals.'],
  ['f12', 'f3', 'Product & process know-how', 'Recipes, routings, specifications and work instructions. In Part 2 this becomes the Operations Definition.'],
  ['f3', 'f6', 'Process data & in-process waivers', 'Measurements and deviation requests that quality assurance evaluates.'],
  ['f6', 'f3', 'Quality assurance results', 'Test results, approvals and releases that production needs before it can continue.'],
  ['f3', 'f10', 'Maintenance requests', 'Equipment problems and breakdowns reported by production.'],
  ['f10', 'f3', 'Maintenance responses', 'Work done, availability returned, planned downtime.'],
  ['f2', 'f7', 'Pack-out schedule', 'When and how finished products are to be packed and stored.'],
  ['f7', 'f9', 'Release to ship', 'Finished goods released for shipment once quality and inventory checks pass.']
 ],
 presets: [
  {k: 'Reference boundary', inside: ['f3'], part: ['f4', 'f6', 'f7', 'f10'], d: '<h3>The reference boundary</h3><p>As drawn in Part 1: production control sits fully in the control domain. Material and energy control, quality assurance, product inventory control and maintenance management straddle the boundary: their planning sides are business functions, their execution sides are MOM. Everything else is business.</p>'},
  {k: 'ERP-centric', inside: ['f3'], part: ['f10'], d: '<h3>ERP-centric company</h3><p>Typical of discrete manufacturers with a strong ERP and a thin MES. ERP owns inventory, quality inspection lots and most of maintenance. MES is little more than order execution and data collection. Simple to integrate, but shop-floor detail (lot genealogy, in-process quality) is often lost.</p>'},
  {k: 'MOM-heavy (regulated)', inside: ['f3', 'f4', 'f6', 'f7'], part: ['f2', 'f10'], d: '<h3>MOM-heavy, regulated company</h3><p>Typical of pharma or food with strict traceability. MES, LIMS and WMS own material control, quality and finished-goods inventory at execution level, and detailed scheduling moves into Level 3. ERP receives summarised results. Richer data and compliance, more integration surface.</p>'}
 ],
 note: 'Function names follow Part 1; flow names are simplified, and only a selection of the standard\'s flows is shown.'},
{t: 'html', title: 'Reading the model as an architect', h: `<p>The functional model is not a system diagram. It is a list of responsibilities that must be met somewhere. Its value is in two questions you ask in every programme:</p><ol><li><b>For each function, which system owns it?</b> Where a function straddles the boundary, which part sits where?</li><li><b>For each flow that crosses the boundary, which interface carries it?</b> Every crossing flow becomes an interface requirement, and Part 1's information categories (next group) tell you what kind of data it is.</li></ol>`}
],
lens: [
 'Run a "boundary workshop": print the twelve functions, and have business and operations stakeholders draw the line for <i>their</i> plant. Disagreement is the deliverable; it shows where ownership is unclear.',
 'The split functions (inventory, quality, maintenance, material control) cause most integration defects. Decide explicitly, per function, who is the system of record and at what granularity: ERP may hold stock per storage location while WMS holds it per pallet.',
 'Where the boundary sits can differ by site. A global template should define the default and the allowed variants, not force one line everywhere.',
 'Every crossing flow is a candidate interface. Count them per preset to estimate integration scope early.'
],
quiz: [
 {q: 'Which function lies fully inside the manufacturing operations and control domain in the reference model?', a: ['Order processing', 'Production control', 'Procurement', 'Product cost accounting'], c: 1, x: 'Production control (3.0) is entirely on the control side. Several others are split, and order processing, procurement and cost accounting are business functions.'},
 {q: 'Why is quality assurance drawn across the boundary?', a: ['Because it is always outsourced', 'Because quality planning and standards are business functions while testing and release on the shop floor are operations functions', 'Because ISA-95 does not cover quality', 'Because it belongs to Level 2'], c: 1, x: 'Like inventory, material control and maintenance, quality has both business and execution aspects.'},
 {q: 'The "production performance and costs" flow goes from production control to which function?', a: ['Product cost accounting', 'Marketing and sales', 'Research and development', 'Procurement'], c: 0, x: 'Cost accounting needs actual consumption and times, which is why order confirmations must carry resource actuals.'},
 {q: 'What is the most useful way to use the functional model in a project?', a: ['As the target network diagram', 'To assign each function and crossing flow to systems and interfaces', 'To choose a database', 'To size servers'], c: 1, x: 'The model is a responsibility map. Assigning functions to systems and crossing flows to interfaces scopes the integration.'}
]
},

/* =========================== B. INFORMATION MODELS =========================== */
{
id: 'info', sec: 1, group: 'B. Information models', part: 'Parts 1 and 2',
title: 'Categories of information exchanged',
lead: 'Everything that crosses the Level 3/4 boundary falls into four categories, each with resource information behind it. Learn these four and you can classify any interface in seconds.',
blocks: [
{t: 'chain', title: 'Four questions, four categories', items: [
 {h: 'Product definition', p: 'How do we make it?'},
 {h: 'Production capability', p: 'What can we make?'},
 {h: 'Production schedule', p: 'What should we make?'},
 {h: 'Production performance', p: 'What did we make?'}]},
{t: 'explore', title: 'Each category in detail', items: [
 {k: 'Product definition', sub: 'How to make a product', d: `<h3>Product definition information</h3><p>Shared between production and business: the bill of material, bill of resources and the production rules (routings, recipes, work instructions) for making a product.</p><p><b>Riverbend:</b> to make cola 500 ml: syrup batch recipe, then filling, capping, labelling and palletising on any bottling line; consumes syrup, treated water, CO₂, bottles, caps and labels; needs one certified filler operator.</p><p><b>Part 2 object:</b> Operations Definition (older editions: Product Definition), built from Process Segments.</p>`},
 {k: 'Production capability', sub: 'What resources are available', d: `<h3>Production capability information</h3><p>The capacity of personnel, equipment, physical assets and material over a period: what is <b>committed</b>, <b>available</b> and <b>unattainable</b> (for example under maintenance).</p><p><b>Riverbend:</b> Line 1 has 14 hours available on Thursday after the 2-hour CIP clean and an existing committed order.</p><p><b>Part 2 object:</b> Operations Capability, with Process Segment Capability.</p>`},
 {k: 'Production schedule', sub: 'What to make and when', d: `<h3>Production schedule information</h3><p>Requests for production: which products, quantities, by when, and with which resources. Business sends it down; MOM may refine it into a detailed schedule.</p><p><b>Riverbend:</b> produce 120,000 bottles of cola 500 ml, start no earlier than Thursday 06:00, finish by Thursday 22:00, at Plant 1 Bottling Hall.</p><p><b>Part 2 object:</b> Operations Schedule containing Operations Requests and Segment Requirements.</p>`},
 {k: 'Production performance', sub: 'What was actually made', d: `<h3>Production performance information</h3><p>The results of production: what was made, what was consumed, which equipment and people were used, for how long, and the state of the requests.</p><p><b>Riverbend:</b> 119,400 good bottles, 600 rejected; consumed syrup lot S-4471, 1,203 kg of caps, lot numbers of bottles; Line 1 ran from 06:12 to 20:47.</p><p><b>Part 2 object:</b> Operations Performance containing Operations Responses and Segment Responses with actuals.</p>`},
 {k: 'Resource information', sub: 'Behind all four', d: `<h3>Resource information</h3><p>All four categories refer to the same resources: <b>personnel</b>, <b>equipment</b>, <b>physical assets</b> and <b>material</b>. Part 1 also treats information about these resources as exchangeable in its own right: lists of qualified people, equipment classes, material definitions and lots.</p><p><b>Part 2 objects:</b> the four common resource models, plus the Process Segment that ties resources to production steps.</p>`}
]},
{t: 'table', title: 'What business sends down, what MOM sends up', stack: true, head: ['Category', 'Usually from Level 4', 'Usually from Level 3', 'Typical ERP artefact'], rows: [
 ['Product definition', 'Master recipe or routing, BOM, version', 'Engineering feedback, actual parameters', 'Material master, BOM, routing / master recipe'],
 ['Production capability', 'Planned shifts, calendars', 'Available, committed and unattainable capacity', 'Work center capacity, resource availability'],
 ['Production schedule', 'Orders: product, quantity, dates', 'Detailed sequence, if MOM schedules', 'Production / process order'],
 ['Production performance', 'Rarely', 'Actual produced and consumed, times, lots, states', 'Order confirmation, goods movements'],
 ['Resource information', 'Material definitions, people, equipment classes', 'Lots, sublots, status, equipment state', 'Material master, HR master, batches']
]},
{t: 'html', title: 'Production generalises to operations', h: `<p>Part 1 was first written around <i>production</i>. The current editions apply the same four categories to <b>maintenance, quality and inventory</b> as well, which is why the Part 2 objects are called Operations Definition, Operations Schedule and so on. A maintenance work order is an operations request with operations type <code>Maintenance</code>; a quality test plan is an operations definition of type <code>Quality</code>. You will see this pattern in detail in Section 2.</p>`}
],
lens: [
 'Classify every interface in your landscape by category. You will usually find four core interfaces with ERP: master data and definitions down, orders down, confirmations up, and inventory both ways.',
 'Capability is the most neglected category. Without it, ERP plans against theoretical capacity and the plant reschedules everything locally.',
 'Agree the granularity of performance reporting with finance. Per order, per shift or per lot changes message volume and the design of reconciliation.',
 'Ask "what did we make" questions early: traceability and costing requirements decide which actuals the performance message must carry.'
],
quiz: [
 {q: 'A message saying Line 1 has 14 hours free on Thursday is which category?', a: ['Product definition', 'Production capability', 'Production schedule', 'Production performance'], c: 1, x: 'Available, committed and unattainable capacity is production capability information.'},
 {q: 'An ERP order confirmation with yield, scrap and consumed lots is which category?', a: ['Production performance', 'Production schedule', 'Product definition', 'Resource information'], c: 0, x: 'What was actually made and consumed is production performance.'},
 {q: 'Which Part 2 object carries "how to make it"?', a: ['Operations Schedule', 'Operations Definition', 'Operations Performance', 'Operations Capability'], c: 1, x: 'Product definition information is modelled as the Operations Definition, built from process segments.'},
 {q: 'Why are the Part 2 objects called "operations" rather than "production"?', a: ['It is a translation difference', 'The same models apply to production, maintenance, quality and inventory operations', 'Production is a Level 2 term', 'Operations means only maintenance'], c: 1, x: 'Generalising to operations lets one model cover all four MOM categories, distinguished by an operations type.'}
]
},
{
id: 'objmap', sec: 1, group: 'B. Information models', part: 'Part 2 (overview)',
title: 'The object model map',
lead: 'Part 2 turns the four information categories into object models. Before going deep in Section 2, see how they connect: resources feed process segments, and process segments are reused by every operations model.',
blocks: [
{t: 'uml', title: 'How the Part 2 models relate', intro: 'Select a model to highlight its relationships and read its role. Dashed boxes are supporting models used by all the others.', cols: 4,
 classes: [
  {id: 'per', n: 'Personnel model', r: 1, c: 1, a: ['Personnel Class', 'Person'], d: '<p>Who can do the work: roles (Personnel Class) and individuals (Person), with properties and qualification tests.</p><p>Section 2 → Personnel model.</p>'},
  {id: 'eq', n: 'Equipment model', r: 1, c: 2, a: ['Equipment Class', 'Equipment'], d: '<p>Where and with what role the work is done: the role-based equipment hierarchy as objects, with classes, properties and capability tests.</p><p>Section 2 → Equipment model.</p>'},
  {id: 'pa', n: 'Physical asset model', r: 1, c: 3, a: ['Physical Asset Class', 'Physical Asset'], d: '<p>The actual serial-numbered devices, mapped over time to the equipment roles they fill.</p><p>Section 2 → Physical asset model.</p>'},
  {id: 'mat', n: 'Material model', r: 1, c: 4, a: ['Material Class', 'Material Definition', 'Material Lot / Sublot'], d: '<p>What is used and made: material classes, definitions, lots and sublots, with properties, assemblies and QA tests.</p><p>Section 2 → Material model.</p>'},
  {id: 'ps', n: 'Process segment', r: 2, c: 2, span: 2, a: ['resource specifications', 'parameters, dependencies'], d: '<p>The reusable building block: a logical step of production at the level the business cares about (for example "Fill and cap"), with the personnel, equipment, physical asset and material it needs.</p><p>Section 2 → Process segment model.</p>'},
  {id: 'def', n: 'Operations Definition', r: 3, c: 1, a: ['How to make it'], d: '<p>Product definition information: the operations segments, material bill and resource specifications for making a product (or performing a maintenance job, test or transfer).</p>'},
  {id: 'cap', n: 'Operations Capability', r: 3, c: 2, a: ['What can be made'], d: '<p>Production capability information: capacity of resources and process segments over time.</p>'},
  {id: 'sch', n: 'Operations Schedule', r: 3, c: 3, a: ['What to make'], d: '<p>Production schedule information: requests and segment requirements sent down for execution.</p>'},
  {id: 'perf', n: 'Operations Performance', r: 3, c: 4, a: ['What was made'], d: '<p>Production performance information: responses and segment responses with actual resources used and produced.</p>'},
  {id: 'hs', n: 'Hierarchy Scope', r: 4, c: 1, span: 2, k: 'x', a: ['where in the equipment hierarchy'], d: '<p>Supporting model: says which part of the equipment hierarchy an object applies to, for example a definition valid only at Plant 1.</p>'},
  {id: 'ev', n: 'Operations Event & Spatial Definition', r: 4, c: 3, span: 2, k: 'x', a: ['what happened, where in space'], d: '<p>Supporting models: event definitions and records for event-driven exchange, and spatial definitions for location and geometry.</p>'}
 ],
 links: [
  ['per', 'ps', 'specifies'], ['eq', 'ps', 'specifies'], ['pa', 'ps', 'specifies'], ['mat', 'ps', 'specifies'],
  ['ps', 'def', 'used by'], ['ps', 'cap', 'used by'], ['ps', 'sch', 'used by'], ['ps', 'perf', 'used by'],
  ['def', 'sch', 'referenced by'], ['sch', 'perf', 'answered by']
 ]},
{t: 'chain', title: 'The pattern that repeats everywhere', intro: 'Each of the four operations models has the same internal shape: an operations-level object, a segment-level object, and resource-level specifications, requirements or actuals for personnel, equipment, physical assets and material.', items: [
 {h: 'Operations object', p: 'Definition, Capability, Schedule, Performance'},
 {h: 'Segment object', p: 'Operations Segment, Process Segment Capability, Segment Requirement, Segment Response'},
 {h: 'Resource objects', p: 'Personnel, Equipment, Physical Asset and Material specification, capability, requirement or actual'}]},
{t: 'html', title: 'Class and instance, everywhere', h: `<p>Each resource model separates <b>classes</b> (a type: "Filler", "Certified operator", "PET bottle 500 ml") from <b>instances</b> (a thing: "Line 1 Filler", "Anna Novak", "bottle lot B-20261201-07"). Definitions and schedules usually refer to classes ("any certified operator"); performance refers to instances ("Anna Novak ran it"). Keep this distinction in mind; it drives master data design.</p>`}
],
lens: [
 'Use this map as the skeleton of your canonical data model. Even if you never send B2MML, naming your integration objects after Part 2 saves months of semantic debate.',
 'Resources are master data; operations objects are transactional. Manage them with different processes, owners and retention rules.',
 'Process segments are the hinge. Agree their granularity with business: too coarse and you cannot cost or trace; too fine and ERP is flooded with detail it cannot use.',
 'Requirements reference classes, actuals reference instances. Design your APIs so a schedule can say "any filler operator" while a response must say exactly who.'
],
quiz: [
 {q: 'Which object is reused by all four operations models?', a: ['Material Lot', 'Process Segment', 'Hierarchy Scope', 'Equipment Asset Mapping'], c: 1, x: 'Process segments are the shared building block referenced by definition, capability, schedule and performance.'},
 {q: 'Which are the four common resource models?', a: ['Personnel, Equipment, Physical Asset, Material', 'Order, Batch, Lot, Recipe', 'Site, Area, Work Center, Work Unit', 'Definition, Capability, Schedule, Performance'], c: 0, x: 'Part 2 defines four resource models. The last option lists the operations models.'},
 {q: 'A schedule asks for "any certified filler operator", and the response names "Anna Novak". What does this illustrate?', a: ['An error in the schedule', 'Requirements typically reference classes; actuals reference instances', 'Two different hierarchy scopes', 'A Part 7 alias'], c: 1, x: 'Schedules and definitions usually work at class level; performance records the actual instances used.'},
 {q: 'What three levels does each operations model have internally?', a: ['Site, area, line', 'Operations object, segment object, resource objects', 'Class, instance, property', 'Verb, noun, acknowledgement'], c: 1, x: 'For example Operations Schedule → Operations Request → Segment Requirement → material, equipment, personnel and physical asset requirements.'}
]
},

/* =========================== C. ACTIVITY MODELS =========================== */
{
id: 'activity', sec: 1, group: 'C. Activity models', part: 'Part 3',
title: 'The generic activity model',
lead: 'Part 3 describes what Level 3 actually does as eight activities connected by information flows. The same eight activities apply to production, maintenance, quality and inventory.',
blocks: [
{t: 'uml', title: 'The eight activities and their flows', intro: 'The top row is the Level 4 information from Part 1; the bottom box is Level 2. Select an activity to see its flows and responsibilities.', cols: 4,
 classes: [
  {id: 'l4d', n: 'Definitions (L4)', r: 1, c: 1, k: 'x', d: '<p>Product definition information from Level 4: what to make and how, as received from ERP or PLM.</p>'},
  {id: 'l4s', n: 'Schedule (L4)', r: 1, c: 2, k: 'x', d: '<p>Operations requests from Level 4: orders to fulfil.</p>'},
  {id: 'l4c', n: 'Capability (L4)', r: 1, c: 3, k: 'x', d: '<p>Capability information reported to Level 4.</p>'},
  {id: 'l4p', n: 'Performance (L4)', r: 1, c: 4, k: 'x', d: '<p>Operations responses reported to Level 4.</p>'},
  {id: 'dm', n: 'Definition management', r: 2, c: 1, d: '<p><b>Manages the definitions used to execute work:</b> local work masters, recipes, work instructions, parameters, versions and approvals, derived from Level 4 product definitions.</p><p>Riverbend: maintains the Line 1 filling work master and its speed and fill-volume parameters per bottle format.</p>'},
  {id: 'ds', n: 'Detailed scheduling', r: 2, c: 2, d: '<p><b>Turns Level 4 requests into a detailed schedule</b> for specific resources, considering sequence, changeovers, local constraints and actual availability.</p><p>Riverbend: sequences cola before lemonade to avoid an extra flush, and places the order after the CIP clean.</p>'},
  {id: 'rm', n: 'Resource management', r: 2, c: 3, d: '<p><b>Manages information about resources</b> and their availability: personnel qualifications and shifts, equipment states, material availability. Reports capability upward.</p><p>Riverbend: knows that Anna is certified on the filler until March, and that Line 2 is unavailable for maintenance on Thursday.</p>'},
  {id: 'tr', n: 'Tracking', r: 2, c: 4, d: '<p><b>Summarises and reports what happened</b>: order progress, resource usage, genealogy, and builds the operations responses for Level 4.</p><p>Riverbend: compiles the order confirmation with good and scrap counts and consumed lots.</p>'},
  {id: 'dp', n: 'Dispatching', r: 3, c: 2, d: '<p><b>Releases work to execution</b>: assigns jobs from the detailed schedule to equipment and people, handles unexpected events by re-dispatching within the schedule\'s limits.</p><p>Riverbend: releases job order JO-8812 to the Line 1 job list at 06:00.</p>'},
  {id: 'an', n: 'Analysis', r: 3, c: 3, d: '<p><b>Analyses performance</b> to improve operations: KPIs such as OEE and yield, root cause, trends, and feedback for definitions and resource management.</p><p>Riverbend: shows that filler micro-stops cost 4% OEE on Line 1 last week.</p>'},
  {id: 'dc', n: 'Data collection', r: 3, c: 4, d: '<p><b>Collects and stores data</b> from Level 2 and from people: counts, process values, events, manual entries, test results.</p><p>Riverbend: collects filler counts, rejects and states from SCADA every few seconds.</p>'},
  {id: 'ex', n: 'Execution management', r: 4, c: 2, d: '<p><b>Directs the work as it happens</b>: starts jobs, sends instructions and parameters to Level 2 and operators, enforces work instructions and checks, and confirms completion.</p><p>Riverbend: downloads the recipe to the filler, enforces the start-up checklist and line clearance.</p>'},
  {id: 'l2', n: 'Level 2: control systems and operators', r: 5, c: 2, span: 3, k: 'x', d: '<p>Level 2 control systems and people on the shop floor receive instructions and produce data.</p>'}
 ],
 links: [
  ['l4d', 'dm', 'definitions'], ['l4s', 'ds', 'requests'], ['rm', 'l4c', 'capability'], ['tr', 'l4p', 'responses'],
  ['rm', 'ds', 'availability'], ['ds', 'dp', 'detailed schedule'], ['dp', 'ex', 'job list'], ['dm', 'ex', 'work definitions'],
  ['ex', 'l2', 'instructions'], ['l2', 'dc', 'process data'], ['dc', 'tr', 'collected data'], ['tr', 'an', 'history'], ['an', 'rm', 'feedback']
 ], note: 'Simplified from the Part 3 activity model. Not every flow is shown.'},
{t: 'html', title: 'How to use it', h: `<p>Each activity is a responsibility, not a module. A single product often covers several activities (most MES products cover dispatching, execution management, data collection and tracking), and one activity may be split across products (detailed scheduling may live in an APS tool).</p><p>When you build a capability map for a plant, list the eight activities as columns for each operations category, and mark which system performs each one today and in the target state.</p>`}
],
lens: [
 'Gaps usually appear in analysis and resource management. Plants have good execution systems but no one owns qualifications or equipment availability, so capability never reaches ERP.',
 'Detailed scheduling is the most contested activity. Decide once whether it lives in ERP/APS or in Level 3, and design the schedule interface accordingly.',
 'Data collection is not tracking. Collecting counts is cheap; turning them into reconciled order responses with genealogy is the real work.',
 'Use the activity names in RFPs. Asking vendors "which Part 3 activities do you cover, for which categories?" produces comparable answers.'
],
quiz: [
 {q: 'Which activity releases jobs from the detailed schedule to equipment and people?', a: ['Execution management', 'Dispatching', 'Tracking', 'Resource management'], c: 1, x: 'Dispatching assigns and releases work. Execution management then directs the work as it happens.'},
 {q: 'Which activity builds the responses that are reported to Level 4?', a: ['Tracking', 'Data collection', 'Analysis', 'Definition management'], c: 0, x: 'Tracking summarises what happened into operations responses, resource usage and genealogy.'},
 {q: 'Which activity reports capability upward to Level 4?', a: ['Resource management', 'Dispatching', 'Execution management', 'Detailed scheduling'], c: 0, x: 'Resource management knows resource availability and reports capability.'},
 {q: 'How many generic activities does the Part 3 model define?', a: ['Four', 'Six', 'Eight', 'Twelve'], c: 2, x: 'Eight: definition management, resource management, detailed scheduling, dispatching, execution management, data collection, tracking and analysis.'}
]
},
{
id: 'mom', sec: 1, group: 'C. Activity models', part: 'Part 3',
title: 'The four MOM categories',
lead: 'Apply the eight generic activities to production, maintenance, quality and inventory and you get a 32-cell map of everything Level 3 must do. This grid is the most practical artefact in the standard.',
blocks: [
{t: 'grid', title: 'The MOM grid', intro: 'Select any cell to see what that activity means for that category at Riverbend, and which kind of system usually performs it.', cols: ['Production', 'Maintenance', 'Quality', 'Inventory'], rows: [
 {h: 'Definition management', cells: [
  ['Product definition mgmt', 'Manages work masters, master recipes and work instructions per product and line. Usually MES or a recipe management system. Riverbend: the cola filling instructions and parameters per bottle size.'],
  ['Maintenance definition mgmt', 'Manages maintenance procedures, task lists and preventive maintenance plans. Usually EAM/CMMS. Riverbend: the 500-hour filler valve overhaul procedure.'],
  ['Quality test definition mgmt', 'Manages test methods, specifications and sampling plans. Usually LIMS or QMS. Riverbend: Brix and CO₂ test methods with limits per product.'],
  ['Inventory definition mgmt', 'Manages rules for storage and movement: put-away rules, storage conditions, transfer routes. Usually WMS. Riverbend: syrup must be stored at 4–8 °C for at most 48 hours.']]},
 {h: 'Resource management', cells: [
  ['Production resource mgmt', 'Manages operators, equipment and material available for production. MES with HR/training. Riverbend: which operators are certified for Line 1 this shift.'],
  ['Maintenance resource mgmt', 'Manages technicians, tools and spare parts. CMMS. Riverbend: two technicians with electrical permits; spare valve kits in stock.'],
  ['Quality test resource mgmt', 'Manages lab analysts, instruments and calibration status. LIMS. Riverbend: the CO₂ analyser is due for calibration Friday.'],
  ['Inventory resource mgmt', 'Manages storage locations, forklifts and warehouse staff. WMS. Riverbend: Rack Aisle A has 140 free pallet positions.']]},
 {h: 'Detailed scheduling', cells: [
  ['Detailed production scheduling', 'Sequences orders on lines considering changeovers and constraints. APS or MES scheduler. Riverbend: cola before lemonade on Line 1.'],
  ['Detailed maintenance scheduling', 'Schedules maintenance work in production windows. CMMS with MES coordination. Riverbend: valve overhaul during Saturday\'s planned stop.'],
  ['Detailed quality test scheduling', 'Schedules samples and lab work. LIMS. Riverbend: CO₂ sample every 30 minutes during the cola run.'],
  ['Detailed inventory scheduling', 'Schedules transfers and picks. WMS. Riverbend: stage caps and labels at Line 1 by 05:30.']]},
 {h: 'Dispatching', cells: [
  ['Production dispatching', 'Releases job orders to lines and operators. MES. Riverbend: JO-8812 appears on the Line 1 terminal.'],
  ['Maintenance dispatching', 'Assigns work orders to technicians. CMMS mobile app. Riverbend: the overhaul assigned to technician Marco.'],
  ['Quality test dispatching', 'Assigns samples and tests to analysts or instruments. LIMS. Riverbend: sample S-1182 to the QC lab bench 2.'],
  ['Inventory dispatching', 'Releases transfer and pick tasks to forklifts. WMS. Riverbend: move 12 pallets of caps to Line 1.']]},
 {h: 'Execution management', cells: [
  ['Production execution mgmt', 'Directs production: downloads parameters, enforces steps and checks. MES and Level 2. Riverbend: line clearance check before start.'],
  ['Maintenance execution mgmt', 'Guides the technician through the procedure, permits and lock-out. CMMS. Riverbend: lock-out/tag-out confirmed before opening the filler.'],
  ['Quality test execution mgmt', 'Runs the test method, captures results from instruments. LIMS. Riverbend: Brix measured at 10.6, within limits.'],
  ['Inventory execution mgmt', 'Directs physical moves and confirms them. WMS with scanners. Riverbend: pallet scanned into Rack A-07.']]},
 {h: 'Data collection', cells: [
  ['Production data collection', 'Collects counts, states, process values. MES, historian, OPC UA/MQTT. Riverbend: filler counts every 5 seconds.'],
  ['Maintenance data collection', 'Collects run hours, condition data, failure codes. CMMS, condition monitoring. Riverbend: filler vibration and running hours.'],
  ['Quality test data collection', 'Collects test results and in-line measurements. LIMS, SPC. Riverbend: fill-level checker readings.'],
  ['Inventory data collection', 'Collects stock and movement data. WMS, RFID, scanners. Riverbend: every pallet movement with timestamp.']]},
 {h: 'Tracking', cells: [
  ['Production tracking', 'Summarises order progress, consumption and genealogy; reports to ERP. MES. Riverbend: confirmation of JO-8812 with lots consumed.'],
  ['Maintenance tracking', 'Records work done, downtime, parts and labour used. CMMS. Riverbend: 3.5 hours, one valve kit, filler back in service.'],
  ['Quality tracking', 'Records results against lots, releases and deviations. LIMS/QMS. Riverbend: lot FG-20261210-01 released.'],
  ['Inventory tracking', 'Tracks location and status of every lot and sublot. WMS. Riverbend: lot S-4471 fully consumed at Line 1.']]},
 {h: 'Analysis', cells: [
  ['Production performance analysis', 'OEE, yield, throughput, losses. MES analytics or a data platform. Riverbend: Line 1 OEE 71% last week.'],
  ['Maintenance analysis', 'MTBF, MTTR, maintenance cost, reliability. CMMS/EAM analytics. Riverbend: filler MTBF fell after the format change.'],
  ['Quality performance analysis', 'SPC, first-pass yield, deviation trends. QMS/LIMS. Riverbend: CO₂ drift traced to carbonator temperature.'],
  ['Inventory analysis', 'Stock accuracy, turns, ageing. WMS analytics. Riverbend: 2% of caps written off for age.']]}
 ]},
{t: 'cards', title: 'Supporting activities', intro: 'Beyond the grid, Level 3 needs supporting activities that cut across all four categories:', items: [
 {h: 'Management of security', p: 'Access control, segregation of duties, audit trails.'},
 {h: 'Document management', p: 'SOPs, work instructions and their versions.'},
 {h: 'Configuration management', p: 'Change control of recipes, master data and system configuration.'},
 {h: 'Regulatory compliance', p: 'Electronic records and signatures, validation (for example GMP, FDA 21 CFR Part 11).'},
 {h: 'Incident and deviation management', p: 'Recording, investigating and closing deviations and incidents (CAPA).'},
 {h: 'Information management', p: 'Retention, archiving and governance of MOM data.'}]},
{t: 'sort', title: 'Exercise: place these requirements on the grid', intro: 'Which MOM category does each requirement belong to? (In a real capability map you would also pick the activity.)', buckets: ['Production', 'Maintenance', 'Quality', 'Inventory'], items: [
 ['Record which syrup lot went into which bottle lot', 0, 'Production tracking: genealogy of production. Inventory tracking contributes lot status.'],
 ['Schedule the CO₂ analyser calibration', 2, 'Quality test resource management: instrument calibration.'],
 ['Move empty bottles from the warehouse to Line 1 before the shift', 3, 'Inventory dispatching and execution.'],
 ['Measure mean time between failures of the capper', 1, 'Maintenance analysis.'],
 ['Hold a lot until the micro test result is approved', 2, 'Quality tracking: release and hold status against lots.'],
 ['Show operators the changeover steps for 1.5 litre bottles', 0, 'Production execution management with definition management.']
]}
],
lens: [
 'Turn the grid into your capability heat map: colour each cell by current system, maturity and target. It is the single best slide for an MOM strategy.',
 'Do not assume one MES covers all 32 cells. Most products are strong in production and weaker in maintenance, quality and inventory, where CMMS, LIMS and WMS already exist.',
 'Integration needs follow the grid: cross-category flows (production ↔ quality holds, production ↔ maintenance requests, production ↔ inventory staging) are Level 3 to Level 3 interfaces, modelled with Part 4.',
 'Regulated industries should map supporting activities explicitly. Validation and electronic signatures often decide the product choice more than core features do.'
],
quiz: [
 {q: 'Assigning a work order to a technician\'s mobile app is which cell?', a: ['Maintenance dispatching', 'Production dispatching', 'Maintenance tracking', 'Inventory dispatching'], c: 0, x: 'Releasing maintenance work to people is maintenance dispatching.'},
 {q: 'How many cells does the full MOM grid have?', a: ['12', '24', '32', '48'], c: 2, x: 'Eight generic activities × four categories = 32.'},
 {q: 'Which is a supporting activity rather than a grid activity?', a: ['Detailed quality test scheduling', 'Regulatory compliance', 'Inventory tracking', 'Production data collection'], c: 1, x: 'Regulatory compliance cuts across all categories, alongside security, documents, configuration, incidents and information management.'},
 {q: 'Integration between MES and LIMS for lot holds is best modelled with which part?', a: ['Part 4, objects for MOM integration', 'Part 1 functional hierarchy', 'Part 7 alias service', 'ISO 22400'], c: 0, x: 'Exchanges between Level 3 applications are the scope of Part 4.'}
]
},

/* =========================== CLOSE =========================== */
{
id: 'playbook', sec: 1, group: 'Close', part: 'All parts',
title: 'The architect\'s playbook',
lead: 'Put the models to work. This module turns Section 1 into the steps, artefacts and checks you use on a real programme.',
blocks: [
{t: 'steps', title: 'An ISA-95 aligned architecture in six steps', items: [
 {k: 'Scope', h: 'Step 1: Draw the levels and the boundary', d: '<p>Place every current system on the functional hierarchy by function. Run the boundary workshop on the functional enterprise-control model and record, for each split function, who is the system of record.</p><p><b>Artefact:</b> level map and boundary decision record.</p>'},
 {k: 'Hierarchy', h: 'Step 2: Agree the equipment hierarchy', d: '<p>Define Enterprise → Site → Area → Work Center → Work Unit for each site, with naming rules and owners. Map ERP organisational units onto it.</p><p><b>Artefact:</b> equipment hierarchy standard and ERP mapping table.</p>'},
 {k: 'Capabilities', h: 'Step 3: Build the MOM capability map', d: '<p>Fill the 32-cell grid with current and target systems and maturity. Identify gaps and overlaps, and the cross-category flows.</p><p><b>Artefact:</b> capability heat map and target application landscape.</p>'},
 {k: 'Information', h: 'Step 4: Classify the interfaces', d: '<p>For every flow crossing the boundary, assign an information category and the Part 2 object that carries it. Add Level 3 to Level 3 flows with Part 4 objects.</p><p><b>Artefact:</b> interface catalogue with category, object, direction, frequency and system of record.</p>'},
 {k: 'Data model', h: 'Step 5: Define the canonical model and profiles', d: '<p>Base your canonical integration model on Part 2 and Part 4, then write a profile per interface: which attributes are mandatory, which identifiers, which code lists.</p><p><b>Artefact:</b> canonical model, interface profiles, alias (cross-reference) strategy.</p>'},
 {k: 'Transport', h: 'Step 6: Choose the transaction patterns and technology', d: '<p>Choose Part 5 patterns per interface (push, pull or publish), then the technology: B2MML over an integration platform, REST APIs, events over MQTT/Kafka, OPC UA at the Level 2/3 edge.</p><p><b>Artefact:</b> integration architecture and interface specifications.</p>'}
]},
{t: 'table', title: 'Anti-patterns to catch early', stack: true, head: ['Anti-pattern', 'Symptom', 'ISA-95 remedy'], rows: [
 ['ERP drives the line', 'ERP sends set-points or starts machines', 'Respect the levels: ERP sends schedules; Level 3 executes and talks to Level 2'],
 ['Two masters', 'Stock, BOM or lot status edited in both ERP and MES', 'Decide the system of record per split function and attribute'],
 ['Point-to-point sprawl', 'Each plant integrates differently with the same ERP', 'One canonical model on Part 2, with per-site profiles'],
 ['Tag soup', 'Data lake full of PLC tags with no context', 'Contextualise data with the equipment hierarchy and operations objects'],
 ['Confirmation without actuals', 'ERP gets only good quantity, so costing and traceability are poor', 'Send Segment Responses with material, equipment and personnel actuals'],
 ['Vendor vocabulary', 'Requirements written in one product\'s terms', 'Write requirements in Part 3 activities and Part 2 objects']
]}
],
lens: [
 'ISA-95 is most valuable before any technology is chosen. Use it to make decisions explicit and comparable.',
 'Keep a short "ISA-95 alignment" section in every solution design: level, activities covered, objects exchanged, patterns used.',
 'Treat deviations from the standard as design decisions with a recorded reason, not accidents.',
 'Section 2 now takes each Part 2 and Part 4 object in turn and shows it in practice.'
],
quiz: [
 {q: 'Which artefact best answers "which system performs detailed quality test scheduling?"', a: ['The level map', 'The MOM capability map', 'The equipment hierarchy', 'The B2MML schema'], c: 1, x: 'The 32-cell capability map assigns each activity in each category to a system.'},
 {q: 'Stock is edited in both ERP and WMS and the numbers disagree. Which remedy fits?', a: ['Add a nightly full reload', 'Decide the system of record for each split function and attribute', 'Move WMS to Level 2', 'Use OPC UA'], c: 1, x: 'Product inventory control is a split function. You need an explicit ownership decision, often by granularity.'},
 {q: 'When should you choose B2MML, REST or MQTT?', a: ['First, before anything else', 'After defining the information categories, canonical objects and transaction patterns', 'Never; ISA-95 forbids it', 'Only for Level 1'], c: 1, x: 'Technology choice comes last. The models decide what is exchanged and how; the technology carries it.'}
]
}
];
