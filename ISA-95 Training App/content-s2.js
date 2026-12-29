window.S2 = [
/* =========================== A. RESOURCE MODELS =========================== */
{
id: 'respat', sec: 2, group: 'A. Common resource models', part: 'Part 2',
title: 'The shared resource pattern',
lead: 'Personnel, equipment, physical assets and material are all modelled with the same pattern. Learn it once and every resource model reads the same way.',
blocks: [
{t: 'uml', title: 'One pattern, four resources', intro: 'Select each box. Replace "Resource" with Personnel, Equipment, Physical Asset or Material and you have the core of each model.', cols: 3,
 classes: [
  {id: 'rc', n: 'Resource Class', r: 1, c: 1, a: ['ID', 'Description', 'hierarchy scope'], d: '<p>A <b>type</b> of resource that shares characteristics: "Filler", "Certified filler operator", "PET bottle". Classes let definitions and schedules ask for <i>any</i> member of the class.</p><p>Classes can be nested or a resource can belong to several classes.</p>'},
  {id: 'rcp', n: 'Resource Class Property', r: 1, c: 2, a: ['ID', 'Value, unit of measure', 'Description'], d: '<p>A characteristic shared by members of the class, optionally with a default value: "nominal speed 24,000 bottles/h", "certification required: yes".</p><p>Properties can be nested.</p>'},
  {id: 'ts', n: 'Test Specification', r: 1, c: 3, a: ['ID, name, version', 'Description', 'hierarchy scope'], d: '<p>How to test that a resource has a property: a qualification exam for a person, a capability test for equipment, a QA test for material. Called Qualification Test Specification, Equipment Capability Test Specification and QA Test Specification in the individual models.</p>'},
  {id: 'ri', n: 'Resource (instance)', r: 2, c: 1, a: ['ID', 'Description', 'class membership', 'hierarchy scope'], d: '<p>A specific <b>thing</b>: "Line 1 Filler", "Anna Novak", "Material lot S-4471". For material the instance layer has two levels: Material Definition is the item, and Material Lot / Sublot is the quantity you can trace.</p>'},
  {id: 'rp', n: 'Resource Property', r: 2, c: 2, a: ['ID', 'Value, unit of measure', 'Description'], d: '<p>The instance\'s own value for a property, which may override the class default: "Line 1 Filler nominal speed 22,000 bottles/h".</p>'},
  {id: 'tr', n: 'Test Result', r: 2, c: 3, a: ['ID, date, result', 'Expiration'], d: '<p>The outcome of applying a test specification to a specific instance: "Anna passed the filler certification on 2026-03-04, valid until 2027-03-04".</p><p>Expiration dates make test results a driver of resource availability.</p>'}
 ],
 links: [['rc', 'rcp', 'has'], ['ri', 'rp', 'has'], ['ri', 'rc', 'member of'], ['rp', 'rcp', 'maps to'], ['rcp', 'ts', 'tested by'], ['ts', 'tr', 'produces'], ['rp', 'tr', 'evaluated by']]},
{t: 'table', title: 'The pattern across the four models', stack: true, head: ['Pattern', 'Personnel', 'Equipment', 'Physical asset', 'Material'], rows: [
 ['Class', 'Personnel Class', 'Equipment Class', 'Physical Asset Class', 'Material Class'],
 ['Instance', 'Person', 'Equipment', 'Physical Asset', 'Material Definition → Material Lot → Sublot'],
 ['Test specification', 'Qualification Test Spec.', 'Equipment Capability Test Spec.', 'Physical Asset Capability Test Spec.', 'QA Test Specification'],
 ['Test result', 'Qualification Test Result', 'Equipment Capability Test Result', 'Physical Asset Capability Test Result', 'QA Test Result'],
 ['Extras', 'Operational location', 'Equipment hierarchy (contains), equipment level', 'Equipment Asset Mapping, physical location', 'Assembly relationships, lot status, storage location']
]},
{t: 'html', title: 'Why the class/instance split matters', h: `<p>Requirements are written against classes; actuals are recorded against instances. A schedule can say "one Personnel Class <i>Filler operator</i>, Equipment Class <i>Filler</i>, 4,000 kg of Material Definition <i>Cola syrup</i>". The response records Person <i>Anna Novak</i>, Equipment <i>Line 1 Filler</i>, Material Lot <i>S-4471</i>. Without classes you cannot plan flexibly; without instances you cannot trace or cost.</p>`}
],
lens: [
 'Decide early which system masters each layer. Typically HR masters persons, a training system masters qualification results, ERP masters material definitions, MES or WMS masters lots and sublots.',
 'Use properties for variability instead of new classes. One class "PET bottle" with a "volume" property scales better than a class per bottle size.',
 'Test results with expiry dates are a capability source. Feed them into resource management so schedules never assign an operator whose certification lapsed yesterday.',
 'Model hierarchy scope on every resource so a class or property can be global, site-specific or line-specific.'
],
quiz: [
 {q: 'In the material model, which object is the traceable quantity?', a: ['Material Class', 'Material Definition', 'Material Lot', 'QA Test Specification'], c: 2, x: 'Material Lots (and Sublots) are uniquely identifiable amounts of material that you trace and track status for.'},
 {q: 'A person\'s certification expires. Where is the expiry recorded?', a: ['Personnel Class Property', 'Qualification Test Result', 'Person ID', 'Hierarchy Scope'], c: 1, x: 'Test results carry date, result and expiration for a specific instance.'},
 {q: 'Which statement is true of resource properties?', a: ['Only classes can have properties', 'Instance properties can carry their own values that override class defaults', 'Properties cannot have units', 'Properties replace test specifications'], c: 1, x: 'Instances map their properties to class properties and can hold their own values.'}
]
},
{
id: 'personnel', sec: 2, group: 'A. Common resource models', part: 'Part 2',
title: 'The personnel model',
lead: 'The personnel model says who can do the work: roles, people, their characteristics and their proven qualifications.',
blocks: [
{t: 'uml', title: 'Personnel model', cols: 3,
 classes: [
  {id: 'pc', n: 'Personnel Class', r: 1, c: 1, a: ['ID: FILLER-OP', 'Description', 'Hierarchy scope'], d: '<p>A grouping of people with similar characteristics for scheduling and qualification: <code>FILLER-OP</code> (filler operator), <code>QC-ANALYST</code>, <code>ELEC-TECH</code>.</p><p>Not an HR job title. One person may belong to several personnel classes.</p>'},
  {id: 'pcp', n: 'Personnel Class Property', r: 1, c: 2, a: ['ID: FillerCertification', 'Value, UoM'], d: '<p>A characteristic all members must have, for example "FillerCertification required", "HygieneTraining required", "MaxShiftHours 12 h".</p>'},
  {id: 'qts', n: 'Qualification Test Spec.', r: 1, c: 3, a: ['ID: QT-FILL-01', 'Version', 'Description'], d: '<p>The exam, assessment or training that proves a property: "Filler operation practical assessment v3".</p>'},
  {id: 'p', n: 'Person', r: 2, c: 1, a: ['ID: P-10442', 'Name: Anna Novak', 'Operational location'], d: '<p>A specific individual. Usually mastered in HR, replicated with only what operations needs. Data protection rules apply: carry an ID and the minimum attributes.</p>'},
  {id: 'pp', n: 'Person Property', r: 2, c: 2, a: ['FillerCertification = Passed', 'ShiftPattern = A'], d: '<p>The person\'s own value for a property.</p>'},
  {id: 'qtr', n: 'Qualification Test Result', r: 2, c: 3, a: ['Date 2026-03-04', 'Result Passed', 'Expiration 2027-03-04'], d: '<p>The outcome of the qualification test for this person, with expiration. Drives who MES lets sign on to the filler.</p>'}
 ],
 links: [['pc', 'pcp', 'has'], ['p', 'pp', 'has'], ['p', 'pc', 'member of'], ['pp', 'pcp', 'maps to'], ['pcp', 'qts', 'tested by'], ['qts', 'qtr', 'produces'], ['pp', 'qtr', 'evaluated by']]},
{t: 'code', ct: 'Simplified B2MML-style Person (illustration)', src: `<Person>
  <ID>P-10442</ID>
  <Name>Anna Novak</Name>
  <PersonnelClassID>FILLER-OP</PersonnelClassID>
  <PersonnelClassID>LINE-LEAD</PersonnelClassID>
  <PersonProperty>
    <ID>FillerCertification</ID>
    <Value><ValueString>Passed</ValueString></Value>
    <QualificationTestSpecificationID>QT-FILL-01</QualificationTestSpecificationID>
  </PersonProperty>
  <HierarchyScope><EquipmentID>Plant1.BottlingHall</EquipmentID></HierarchyScope>
</Person>`},
{t: 'explore', title: 'Where personnel data shows up', items: [
 {k: 'In definitions', sub: 'Personnel Specification', d: '<p>Process and operations segments specify personnel needs by class: "1 × FILLER-OP for the duration of the segment".</p>'},
 {k: 'In capability', sub: 'Personnel Capability', d: '<p>How many qualified people are available, committed or unattainable on a given shift.</p>'},
 {k: 'In schedules', sub: 'Personnel Requirement', d: '<p>Requests can name a class or a specific person. Usually class level from ERP; MES dispatching assigns persons.</p>'},
 {k: 'In performance', sub: 'Personnel Actual', d: '<p>Who actually worked, for how long: input to labour costing and to batch records in regulated industries.</p>'}
]}
],
lens: [
 'Keep personal data minimal in integration payloads. A pseudonymous person ID plus qualifications is usually enough; names live in HR and MES.',
 'Training systems (LMS) are often the true master of qualification results. Integrate them with MES so expired certifications block sign-on.',
 'Report labour as Personnel Actuals by class to ERP for costing, and by person only where traceability requires it.'
],
quiz: [
 {q: 'Which object would you use for "filler operator" as a role that schedules can ask for?', a: ['Person', 'Personnel Class', 'Qualification Test Result', 'Person Property'], c: 1, x: 'Personnel Class groups people with similar characteristics for scheduling.'},
 {q: 'Can one person belong to several personnel classes?', a: ['No, exactly one', 'Yes', 'Only in Part 4', 'Only with an alias'], c: 1, x: 'A person may be a member of several personnel classes, such as filler operator and line lead.'},
 {q: 'Which object should MES check to refuse a sign-on because a certification has lapsed?', a: ['Qualification Test Result (expiration)', 'Personnel Class description', 'Operations Schedule', 'Equipment Class'], c: 0, x: 'The test result for that person carries the expiration date.'}
]
},
{
id: 'equipment', sec: 2, group: 'A. Common resource models', part: 'Part 2',
title: 'The role-based equipment model',
lead: 'The equipment model turns the Part 1 equipment hierarchy into objects: equipment classes, equipment in a containment hierarchy, properties and capability tests.',
blocks: [
{t: 'uml', title: 'Equipment model', cols: 3,
 classes: [
  {id: 'ec', n: 'Equipment Class', r: 1, c: 1, a: ['ID: FILLER', 'Equipment level', 'Description'], d: '<p>A type of equipment role: <code>FILLER</code>, <code>CAPPER</code>, <code>MIXING-TANK</code>, <code>BOTTLING-LINE</code>. Definitions and schedules reference classes so any suitable equipment can be chosen.</p>'},
  {id: 'ecp', n: 'Equipment Class Property', r: 1, c: 2, a: ['NominalSpeed 24000 bph', 'BottleFormats'], d: '<p>Characteristics shared by members of the class, such as nominal speed or supported formats.</p>'},
  {id: 'ects', n: 'Equipment Capability Test Spec.', r: 1, c: 3, a: ['ID: CT-FILL-ACC', 'Version'], d: '<p>A test that proves capability, such as "fill accuracy test, ±2 ml at nominal speed".</p>'},
  {id: 'e', n: 'Equipment', r: 2, c: 1, a: ['ID: Plant1.BH.Line1.Filler', 'Equipment level: Work Cell', 'Class: FILLER'], d: '<p>A specific equipment role in the hierarchy, with an <b>equipment level</b> (Enterprise, Site, Area, Work Center types, Work Unit types). The ID often encodes the path, but should be stable.</p>'},
  {id: 'ep', n: 'Equipment Property', r: 2, c: 2, a: ['NominalSpeed 22000 bph', 'Formats 0.5 L, 1.5 L'], d: '<p>This equipment\'s own values, which may differ from the class defaults.</p>'},
  {id: 'ectr', n: 'Equipment Capability Test Result', r: 2, c: 3, a: ['Date, Result', 'Expiration'], d: '<p>Result of the capability test on this equipment, for example after a validation or calibration.</p>'},
  {id: 'ech', n: 'Equipment (child)', r: 3, c: 1, a: ['Line1 contains Filler, Capper…'], d: '<p>Equipment <b>contains</b> equipment. This recursive relationship is the role-based hierarchy: Site contains Areas, an Area contains Work Centers, a Production Line contains Work Cells.</p>'}
 ],
 links: [['ec', 'ecp', 'has'], ['e', 'ep', 'has'], ['e', 'ec', 'member of'], ['ep', 'ecp', 'maps to'], ['ecp', 'ects', 'tested by'], ['ects', 'ectr', 'produces'], ['e', 'ech', 'contains']]},
{t: 'tree', title: 'Exercise solution: Line 1 as equipment objects', intro: 'Each node is an Equipment object with its equipment level and class.', root:
 {l: 'Area', n: 'Plant1.BH (Bottling Hall)', e: 'class BOTTLING-AREA', kids: [
  {l: 'Production Line', n: 'Plant1.BH.Line1', e: 'class BOTTLING-LINE · NominalSpeed 22,000 bph', kids: [
   {l: 'Work Cell', n: 'Plant1.BH.Line1.Filler', e: 'class FILLER'},
   {l: 'Work Cell', n: 'Plant1.BH.Line1.Capper', e: 'class CAPPER'},
   {l: 'Work Cell', n: 'Plant1.BH.Line1.Labeller', e: 'class LABELLER'},
   {l: 'Work Cell', n: 'Plant1.BH.Line1.Palletiser', e: 'class PALLETISER'}]}]}},
{t: 'code', ct: 'Simplified B2MML-style Equipment (illustration)', src: `<Equipment>
  <ID>Plant1.BH.Line1.Filler</ID>
  <Description>Line 1 rotary filler</Description>
  <EquipmentLevel>WorkCell</EquipmentLevel>
  <EquipmentClassID>FILLER</EquipmentClassID>
  <EquipmentProperty>
    <ID>NominalSpeed</ID>
    <Value><ValueString>22000</ValueString><UnitOfMeasure>bottles/h</UnitOfMeasure></Value>
  </EquipmentProperty>
  <HierarchyScope><EquipmentID>Plant1.BH.Line1</EquipmentID></HierarchyScope>
</Equipment>`}
],
lens: [
 'Treat the equipment model as the spine of your integration and data platform. OEE, events, schedules and UNS topics all key on Equipment IDs.',
 'Never let PLC tag names become equipment IDs. Map tags to equipment in the edge layer so a PLC change does not ripple into ERP and analytics.',
 'Use classes for scheduling flexibility: ERP routings referencing <code>BOTTLING-LINE</code> rather than <code>Line1</code> let MES choose the line.',
 'Keep the equipment level attribute accurate; analytics and topic design rely on knowing whether a node is a line or a cell.'
],
quiz: [
 {q: 'How is the equipment hierarchy represented in the equipment model?', a: ['As separate objects per level with no relationship', 'By Equipment containing Equipment, with an equipment level attribute', 'Only through hierarchy scope', 'Through the material model'], c: 1, x: 'Equipment has a recursive "contains" relationship and an equipment level such as Area or Work Cell.'},
 {q: 'An ERP routing should usually reference…', a: ['A PLC tag', 'An equipment class or work center', 'A physical asset serial number', 'A material lot'], c: 1, x: 'Referencing classes or work centers keeps scheduling flexible; MES picks the specific equipment.'},
 {q: 'Where would "fill accuracy ±2 ml validated on 2026-11-02" be recorded?', a: ['Equipment Capability Test Result', 'Equipment Class description', 'Material Lot', 'Process Segment'], c: 0, x: 'Capability test results record tests on specific equipment, with dates and expiry.'}
]
},
{
id: 'asset', sec: 2, group: 'A. Common resource models', part: 'Part 2',
title: 'The physical asset model',
lead: 'Roles stay, devices change. The physical asset model tracks the serial-numbered machines and maps them over time to the equipment roles they fill.',
blocks: [
{t: 'uml', title: 'Physical asset model and the mapping to equipment', cols: 3,
 classes: [
  {id: 'pac', n: 'Physical Asset Class', r: 1, c: 1, a: ['ID: ROTARY-FILLER-X40', 'Manufacturer'], d: '<p>A type of physical device, often a make and model: "Rotary filler model X40".</p>'},
  {id: 'pacp', n: 'Physical Asset Class Property', r: 1, c: 2, a: ['MaxSpeed 26000 bph', 'Valves 40'], d: '<p>Characteristics from the manufacturer\'s specification.</p>'},
  {id: 'pacts', n: 'PA Capability Test Spec.', r: 1, c: 3, a: ['ID: PAT-VIB-01'], d: '<p>A test of the physical device, such as a vibration acceptance test.</p>'},
  {id: 'pa', n: 'Physical Asset', r: 2, c: 1, a: ['ID: SN-X40-7781', 'Physical location', 'Fixed asset ID', 'Vendor ID'], d: '<p>A specific device with a serial number. The fixed asset ID links to finance; the vendor ID to the supplier. Usually mastered in EAM.</p>'},
  {id: 'pap', n: 'Physical Asset Property', r: 2, c: 2, a: ['RunningHours 18,240', 'InstallDate'], d: '<p>Properties of this device, including condition data relevant to maintenance.</p>'},
  {id: 'pactr', n: 'PA Capability Test Result', r: 2, c: 3, a: ['Date, Result'], d: '<p>Results of tests on this device.</p>'},
  {id: 'eam', n: 'Equipment Asset Mapping', r: 3, c: 1, a: ['Physical asset ID', 'Equipment ID', 'Start time, End time'], d: '<p>Records <b>which physical asset fills which equipment role, and when</b>. When a device is swapped, the current mapping gets an end time and a new mapping starts.</p>'},
  {id: 'eq', n: 'Equipment (role)', r: 3, c: 2, k: 'x', a: ['Plant1.BH.Line1.Filler'], d: '<p>The role-based equipment from the equipment model.</p>'}
 ],
 links: [['pac', 'pacp', 'has'], ['pa', 'pap', 'has'], ['pa', 'pac', 'member of'], ['pacp', 'pacts', 'tested by'], ['pacts', 'pactr', 'produces'], ['pa', 'eam', 'mapped by'], ['eam', 'eq', 'fills role']]},
{t: 'steps', title: 'Story: the filler swap', items: [
 {k: 'Before', h: 'January: original filler installed', d: '<p>Equipment <code>Plant1.BH.Line1.Filler</code> is filled by Physical Asset <code>SN-X40-5520</code>. Mapping M1: start 2019-05-01, no end.</p>'},
 {k: 'Failure', h: 'June: gearbox failure', d: '<p>Production records a maintenance request against the <b>equipment role</b> (that is what operators see). Maintenance looks up the mapping to find the <b>physical asset</b> and its warranty and history in EAM.</p>'},
 {k: 'Swap', h: 'June: a refurbished filler is installed', d: '<p>Mapping M1 gets end time 2026-06-14 08:00. New mapping M2: <code>SN-X40-7781</code> → <code>Plant1.BH.Line1.Filler</code>, start 2026-06-14 14:00.</p>', code: `<EquipmentAssetMapping>
  <ID>M2</ID>
  <PhysicalAssetID>SN-X40-7781</PhysicalAssetID>
  <EquipmentID>Plant1.BH.Line1.Filler</EquipmentID>
  <StartTime>2026-06-14T14:00:00Z</StartTime>
</EquipmentAssetMapping>`, ct: 'Simplified mapping (illustration)'},
 {k: 'After', h: 'December: both histories intact', d: '<p>OEE history for Line 1 Filler is continuous across the swap: it is keyed on the role. Reliability history for each device (MTBF, running hours) is kept on the physical asset, so <code>SN-X40-5520</code> keeps its history when it goes to another plant.</p>'}
]}
],
lens: [
 'This split is the cleanest way to integrate production (MES, keyed on roles) with maintenance (EAM, keyed on assets). Put the mapping in one place, usually EAM, and publish changes.',
 'Many ERP plant maintenance modules model "functional locations" and "equipment": these map closely to ISA-95 equipment (role) and physical asset (device).',
 'Time-bound mappings are essential for regulated industries: a batch record must show which physical device was installed at the time of production.'
],
quiz: [
 {q: 'What does Equipment Asset Mapping record?', a: ['Which material was produced on which equipment', 'Which physical asset fills which equipment role, over which time period', 'The equipment hierarchy', 'Operator qualifications'], c: 1, x: 'It links a physical asset to an equipment role with start and end times.'},
 {q: 'OEE history for "Line 1 Filler" should be keyed on…', a: ['The physical asset serial number', 'The equipment role', 'The fixed asset ID', 'The vendor ID'], c: 1, x: 'Performance belongs to the role, so history survives device swaps.'},
 {q: 'In SAP Plant Maintenance terms, which object is closest to an ISA-95 equipment role?', a: ['Functional location', 'Material master', 'Purchase order', 'Batch'], c: 0, x: 'Functional locations represent places or roles; PM equipment objects represent the physical devices installed in them.'}
]
},
{
id: 'material', sec: 2, group: 'A. Common resource models', part: 'Part 2',
title: 'The material model',
lead: 'The material model is the basis of traceability. It has one more layer than the other resources: classes, definitions, then lots and sublots that you can track.',
blocks: [
{t: 'uml', title: 'Material model', cols: 3,
 classes: [
  {id: 'mc', n: 'Material Class', r: 1, c: 1, a: ['ID: SYRUP', 'Assembly type, relationship'], d: '<p>A grouping of material definitions: <code>SYRUP</code>, <code>PREFORM</code>, <code>CAP</code>, <code>FINISHED-SOFT-DRINK</code>.</p>'},
  {id: 'mcp', n: 'Material Class Property', r: 1, c: 2, a: ['StorageTemp 4–8 °C'], d: '<p>Shared characteristics, such as storage temperature or hazard class.</p>'},
  {id: 'qts', n: 'QA Test Specification', r: 1, c: 3, a: ['ID: QT-BRIX', 'Version', 'Location'], d: '<p>A quality test for a material property, such as a Brix test with limits.</p>'},
  {id: 'md', n: 'Material Definition', r: 2, c: 1, a: ['ID: SYR-COLA-01', 'Description', 'Assembly type, relationship'], d: '<p>The material as an item, usually 1:1 with an ERP material master: "Cola syrup, recipe 7". Definitions are what BOMs and schedules reference.</p>'},
  {id: 'mdp', n: 'Material Definition Property', r: 2, c: 2, a: ['Brix 10.4–10.8', 'ShelfLife 48 h'], d: '<p>Properties of the definition, including specification limits.</p>'},
  {id: 'qtr', n: 'QA Test Result', r: 2, c: 3, a: ['Date, Result', 'Expiration'], d: '<p>The outcome of a QA test on a lot or sublot.</p>'},
  {id: 'ml', n: 'Material Lot', r: 3, c: 1, a: ['ID: S-4471', 'Status: Released', 'Quantity 4,000 kg', 'Storage location'], d: '<p>A <b>uniquely identifiable amount</b> of a material definition, with status (for example Quarantine, Released, Blocked), quantity and location. The unit of traceability.</p>'},
  {id: 'mlp', n: 'Material Lot Property', r: 3, c: 2, a: ['Brix 10.6', 'ProducedAt 05:40'], d: '<p>Actual values for this lot, often from QA test results.</p>'},
  {id: 'ms', n: 'Material Sublot', r: 4, c: 1, a: ['ID: S-4471-T2', 'Quantity, location', 'Status'], d: '<p>A separately handled part of a lot: a tank, container, pallet or IBC. Sublots can contain sublots (pallet → case).</p>'}
 ],
 links: [['mc', 'mcp', 'has'], ['md', 'mdp', 'has'], ['md', 'mc', 'member of'], ['mcp', 'qts', 'tested by'], ['qts', 'qtr', 'produces'], ['ml', 'md', 'defined by'], ['ml', 'mlp', 'has'], ['mlp', 'qtr', 'evaluated by'], ['ms', 'ml', 'part of']]},
{t: 'explore', title: 'Assemblies and genealogy', items: [
 {k: 'Assembly type', sub: 'Physical or logical', d: '<p>A material can be an assembly of other materials. <b>Physical</b>: the parts are physically joined (a capped, labelled bottle). <b>Logical</b>: grouped for handling but not joined (a kit or a pallet of mixed items).</p>'},
 {k: 'Assembly relationship', sub: 'Permanent or transient', d: '<p><b>Permanent</b>: cannot be separated without destroying it (syrup in a drink). <b>Transient</b>: temporary (cases on a pallet).</p>'},
 {k: 'Genealogy', sub: 'Lots consumed → lots produced', d: '<p>Genealogy is not stored in the material model itself. It comes from <b>Material Actuals</b> in Segment Responses: the same segment consumed lot S-4471 (syrup) and produced lot FG-20261210-01 (bottles). Chaining responses gives you forward and backward traceability.</p>'},
 {k: 'Status', sub: 'Release and holds', d: '<p>Lot status is where production, quality and inventory meet. QA sets Released or Blocked; WMS and MES must enforce it. Decide which system masters status and publish changes immediately.</p>'}
]},
{t: 'code', ct: 'Simplified B2MML-style Material Lot (illustration)', src: `<MaterialLot>
  <ID>S-4471</ID>
  <MaterialDefinitionID>SYR-COLA-01</MaterialDefinitionID>
  <Status>Released</Status>
  <Quantity><QuantityString>4000</QuantityString><UnitOfMeasure>kg</UnitOfMeasure></Quantity>
  <StorageLocation>Plant1.SR.Batching.Tank2</StorageLocation>
  <MaterialLotProperty>
    <ID>Brix</ID>
    <Value><ValueString>10.6</ValueString><UnitOfMeasure>°Bx</UnitOfMeasure></Value>
  </MaterialLotProperty>
  <MaterialSublot><ID>S-4471-T2</ID><Quantity><QuantityString>4000</QuantityString><UnitOfMeasure>kg</UnitOfMeasure></Quantity></MaterialSublot>
</MaterialLot>`},
{t: 'sort', title: 'Exercise: which material object is it?', buckets: ['Material Class', 'Material Definition', 'Material Lot', 'Material Sublot'], items: [
 ['"Caps" as a category including all cap types', 0],
 ['Cap 28 mm red, ERP material 300118', 1],
 ['Cap delivery from the supplier, batch C-99812, 250,000 pieces', 2],
 ['Pallet 3 of that cap delivery, 50,000 pieces', 3],
 ['Cola 500 ml PET, finished product material master', 1],
 ['All bottles of cola produced on Line 1 on 10 December', 2]
]}
],
lens: [
 'Agree lot definition rules with quality and regulators first: what makes a new lot (shift, tank, supplier batch)? The rule drives recall scope.',
 'Material Definition usually maps 1:1 to the ERP material master; lots often map to ERP batches; sublots rarely exist in ERP. That is a granularity boundary to design for.',
 'Design genealogy from Segment Responses, not from ad-hoc tables. If every segment reports consumed and produced lots, traceability falls out of the data.',
 'Lot status changes are events. Publish them so every system enforces holds within seconds, not at the next batch interface run.'
],
quiz: [
 {q: 'Which object normally corresponds to an ERP material master?', a: ['Material Class', 'Material Definition', 'Material Lot', 'Material Sublot'], c: 1, x: 'Material Definitions are the items referenced by BOMs, orders and schedules.'},
 {q: 'Where does genealogy (which lots went into which) come from?', a: ['Material Class properties', 'Material Actuals in Segment Responses', 'QA Test Specifications', 'Hierarchy Scope'], c: 1, x: 'Responses record consumed and produced lots per segment; chaining them gives genealogy.'},
 {q: 'Cases stacked on a pallet are best described as…', a: ['Physical, permanent assembly', 'Logical or transient assembly', 'A material class', 'A QA test'], c: 1, x: 'They are grouped for handling and can be separated: a transient (and typically logical) assembly.'}
]
},

/* =========================== B. PROCESS & OPERATIONS =========================== */
{
id: 'segment', sec: 2, group: 'B. Process and operations models', part: 'Part 2',
title: 'The process segment model',
lead: 'A process segment is the smallest step of production that the business cares about. It ties resources to work and is reused by every operations model.',
blocks: [
{t: 'uml', title: 'Process segment model', cols: 4,
 classes: [
  {id: 'dep', n: 'Process Segment Dependency', r: 1, c: 1, a: ['Type: AfterEnd', 'Timing factor'], d: '<p>Ordering constraints between segments: start after another ends, start after another starts, not at the same time, and so on, with optional timing.</p>'},
  {id: 'ps', n: 'Process Segment', r: 1, c: 2, span: 2, a: ['ID: FILL-CAP', 'Operations type: Production', 'Duration, hierarchy scope'], d: '<p>A logical grouping of personnel, equipment, physical assets and material needed to carry out a production step, at the granularity the business needs for costing, capacity or traceability. Riverbend: <code>MIX-SYRUP</code>, <code>FILL-CAP</code>, <code>LABEL</code>, <code>PALLETISE</code>.</p><p>Segments can contain segments.</p>'},
  {id: 'par', n: 'Process Segment Parameter', r: 1, c: 4, a: ['FillVolume 500 ml', 'LineSpeed'], d: '<p>Parameters that affect the segment, with values or ranges, such as fill volume or target speed.</p>'},
  {id: 'pss', n: 'Personnel Segment Spec.', r: 2, c: 1, a: ['Class FILLER-OP', 'Quantity 1', 'Use'], d: '<p>Personnel needed by class (or person), with quantity.</p>'},
  {id: 'ess', n: 'Equipment Segment Spec.', r: 2, c: 2, a: ['Class FILLER', 'Quantity 1'], d: '<p>Equipment needed by class or specific equipment.</p>'},
  {id: 'pass', n: 'Physical Asset Segment Spec.', r: 2, c: 3, a: ['Class (optional)'], d: '<p>Physical assets needed, rarely used for production but common for tools and moulds.</p>'},
  {id: 'mss', n: 'Material Segment Spec.', r: 2, c: 4, a: ['SYRUP: Consumed', 'PREFORM: Consumed', 'FILLED-BOTTLE: Produced'], d: '<p>Material consumed, produced or used as consumables, by class or definition, with quantities per base quantity and a <b>material use</b> (Consumed, Produced, Consumable, Replaced asset…).</p>'}
 ],
 links: [['dep', 'ps', 'orders'], ['ps', 'par', 'has'], ['ps', 'pss', 'needs'], ['ps', 'ess', 'needs'], ['ps', 'pass', 'needs'], ['ps', 'mss', 'needs']]},
{t: 'chain', title: 'Riverbend\'s segments for cola 500 ml', items: [
 {h: 'MIX-SYRUP', p: 'Process Cell · 1 operator · sugar, concentrate, water → syrup'},
 {h: 'FILL-CAP', p: 'Line · filler and capper · syrup, water, CO₂, preforms, caps → filled bottles'},
 {h: 'LABEL', p: 'Labeller · labels, glue → labelled bottles'},
 {h: 'PALLETISE', p: 'Palletiser · cases, film, pallets → finished pallets'}]},
{t: 'html', title: 'Process segment versus operations segment', h: `<p>A <b>process segment</b> is defined by manufacturing as a reusable capability: "we can fill and cap". An <b>operations segment</b> (in the Operations Definition, next module) is the use of that capability for a specific product: "fill and cap cola 500 ml, 1 operator, these materials, these parameters". Many products share the same process segments.</p>`}
],
lens: [
 'Granularity is the key decision. Choose segments at the level where you need separate costing, capacity planning or traceability, and where ERP routing operations make sense. Usually 3 to 10 per product, not 50.',
 'Align process segments with ERP routing operations or phases where possible. That alignment makes confirmations simple: one segment response per operation.',
 'Use material use codes carefully. Getting Consumed versus Produced versus Consumable right is what makes genealogy and backflushing work.'
],
quiz: [
 {q: 'What is a process segment?', a: ['A PLC program step', 'A logical grouping of resources needed for a production step, at a business-relevant granularity', 'A network zone', 'An ERP purchase order'], c: 1, x: 'Segments group personnel, equipment, physical asset and material specifications for a step the business needs to see.'},
 {q: 'Which attribute distinguishes syrup going in from filled bottles coming out?', a: ['Equipment level', 'Material use (Consumed / Produced)', 'Hierarchy scope', 'Dependency type'], c: 1, x: 'Material segment specifications carry a material use such as Consumed or Produced.'},
 {q: 'How do process segments relate to operations segments?', a: ['They are the same object', 'Operations segments apply process segments to a specific product or operation', 'Process segments are only for maintenance', 'Operations segments are Level 2'], c: 1, x: 'Process segments are reusable capabilities; operations segments use them in an operations definition.'}
]
},
{
id: 'opdef', sec: 2, group: 'B. Process and operations models', part: 'Part 2',
title: 'Operations definition',
lead: 'The operations definition answers "how do we make it?" for one product (or maintenance job, test or transfer): its segments, material bill and resource specifications.',
blocks: [
{t: 'uml', title: 'Operations definition model', cols: 4,
 classes: [
  {id: 'od', n: 'Operations Definition', r: 1, c: 2, span: 2, a: ['ID: OD-COLA-500', 'Version 4', 'Operations type: Production', 'BOM ID, BOR ID, work definition ID'], d: '<p>How to perform an operation: for production, how to make a product. Older editions call it <b>Product Definition</b> (product production rule). References an ERP BOM and bill of resources (routing) and optionally a Level 3 work definition.</p>'},
  {id: 'omb', n: 'Operations Material Bill', r: 1, c: 4, a: ['ID: BOM-COLA-500'], d: '<p>The material bill for the definition: the ISA-95 view of an ERP BOM.</p>'},
  {id: 'ps', n: 'Process Segment', r: 2, c: 1, k: 'x', a: ['FILL-CAP'], d: '<p>The reusable capability used by the operations segment.</p>'},
  {id: 'os', n: 'Operations Segment', r: 2, c: 2, a: ['ID: OS-FILL-CAP-COLA', 'Duration 6 h per 120k', 'Operations type'], d: '<p>A step of this specific definition, corresponding to a process segment. Can be nested and ordered with operations segment dependencies.</p>'},
  {id: 'psp', n: 'Parameter Specification', r: 2, c: 3, a: ['FillVolume 500 ml', 'CO2 3.8 vol'], d: '<p>Product-specific parameter values for the segment.</p>'},
  {id: 'ombi', n: 'Material Bill Item', r: 2, c: 4, a: ['SYR-COLA-01 per 1,000', 'Quantity, UoM'], d: '<p>One BOM line, referencing material specifications in segments so you know which step consumes which component.</p>'},
  {id: 'pers', n: 'Personnel Spec.', r: 3, c: 1, a: ['FILLER-OP × 1'], d: '<p>Personnel needed for the segment.</p>'},
  {id: 'eqs', n: 'Equipment Spec.', r: 3, c: 2, a: ['BOTTLING-LINE'], d: '<p>Equipment class or specific equipment.</p>'},
  {id: 'pas', n: 'Physical Asset Spec.', r: 3, c: 3, a: ['(none)'], d: '<p>Physical assets needed, such as moulds or change parts.</p>'},
  {id: 'mats', n: 'Material Spec.', r: 3, c: 4, a: ['SYR-COLA-01 consumed', 'FG-COLA-500 produced'], d: '<p>Materials consumed and produced by the segment, per base quantity.</p>'}
 ],
 links: [['od', 'os', 'contains'], ['od', 'omb', 'has'], ['os', 'ps', 'uses'], ['os', 'psp', 'has'], ['omb', 'ombi', 'contains'], ['os', 'pers', 'needs'], ['os', 'eqs', 'needs'], ['os', 'pas', 'needs'], ['os', 'mats', 'needs'], ['ombi', 'mats', 'references']]},
{t: 'table', title: 'Mapping from ERP master data', stack: true, head: ['ERP (generic / SAP example)', 'ISA-95 object', 'Notes'], rows: [
 ['Material master (finished good)', 'Material Definition', 'Produced material in the definition'],
 ['BOM', 'Operations Material Bill + items', 'Items reference segment material specifications'],
 ['Routing or master recipe', 'Operations Definition (bill of resources)', 'With version and validity'],
 ['Routing operation or phase', 'Operations Segment', 'Ideally 1:1 with process segments'],
 ['Work center or resource', 'Equipment Specification', 'Class or specific equipment'],
 ['Production version', 'Operations Definition version and hierarchy scope', 'Which BOM and routing apply at which site']
]},
{t: 'code', ct: 'Simplified B2MML-style OperationsDefinition (illustration)', src: `<OperationsDefinition>
  <ID>OD-COLA-500</ID>
  <Version>4</Version>
  <OperationsType>Production</OperationsType>
  <HierarchyScope><EquipmentID>Plant1</EquipmentID></HierarchyScope>
  <BillOfMaterialsID>BOM-COLA-500</BillOfMaterialsID>
  <OperationsSegment>
    <ID>OS-FILL-CAP-COLA</ID>
    <ProcessSegmentID>FILL-CAP</ProcessSegmentID>
    <Duration>PT6H</Duration>
    <EquipmentSpecification><EquipmentClassID>BOTTLING-LINE</EquipmentClassID><Quantity><QuantityString>1</QuantityString></Quantity></EquipmentSpecification>
    <PersonnelSpecification><PersonnelClassID>FILLER-OP</PersonnelClassID><Quantity><QuantityString>1</QuantityString></Quantity></PersonnelSpecification>
    <MaterialSpecification><MaterialDefinitionID>SYR-COLA-01</MaterialDefinitionID><MaterialUse>Consumed</MaterialUse><Quantity><QuantityString>4000</QuantityString><UnitOfMeasure>kg</UnitOfMeasure></Quantity></MaterialSpecification>
    <MaterialSpecification><MaterialDefinitionID>FG-COLA-500</MaterialDefinitionID><MaterialUse>Produced</MaterialUse><Quantity><QuantityString>120000</QuantityString><UnitOfMeasure>EA</UnitOfMeasure></Quantity></MaterialSpecification>
    <ParameterSpecification><ID>FillVolume</ID><Value><ValueString>500</ValueString><UnitOfMeasure>ml</UnitOfMeasure></Value></ParameterSpecification>
  </OperationsSegment>
</OperationsDefinition>`}
],
lens: [
 'Decide where the definition is mastered. Often ERP/PLM masters BOM and routing, and MES enriches them with Level 3 detail (work masters, parameters). Make the enrichment one-way to avoid sync loops.',
 'Version and validity must be explicit. Schedules should reference a definition version so an engineering change mid-week does not change running orders.',
 'Do not push Level 2 detail (set-points by tag) into the operations definition. Keep parameters at product level and let Level 3 translate them into recipes.'
],
quiz: [
 {q: 'What was the operations definition called in older editions?', a: ['Product definition (product production rule)', 'Work master', 'Process cell', 'Production order'], c: 0, x: 'Before the generalisation to operations, it was the product definition.'},
 {q: 'An ERP routing operation maps most naturally to…', a: ['An Operations Segment', 'A Material Lot', 'A Person', 'A Work Alert'], c: 0, x: 'Each routing operation or phase becomes a segment of the definition.'},
 {q: 'Why should schedules reference a definition version?', a: ['B2MML requires it for validation', 'So engineering changes do not silently alter orders already released', 'Versions are needed for OPC UA', 'To set hierarchy scope'], c: 1, x: 'Explicit versions keep running orders stable when definitions change.'}
]
},
{
id: 'opcap', sec: 2, group: 'B. Process and operations models', part: 'Part 2',
title: 'Operations capability',
lead: 'Operations capability answers "what can we make?": the capacity of resources and process segments over time, split into committed, available and unattainable.',
blocks: [
{t: 'html', title: 'The capacity breakdown', h: `<p>For any resource and time period, ISA-95 splits <b>total capacity</b> into three parts. Riverbend Line 1 on Thursday (24 hours):</p>
<div style="display:flex;height:48px;border-radius:10px;overflow:hidden;margin:6px 0 10px;font-size:14px;font-weight:600;color:#fff">
<div style="width:41.6%;background:var(--teal);display:flex;align-items:center;padding:0 10px">Committed 10 h</div>
<div style="width:41.6%;background:var(--acc);display:flex;align-items:center;padding:0 10px">Available 10 h</div>
<div style="width:16.8%;background:var(--mut);display:flex;align-items:center;padding:0 10px">Unattainable 4 h</div></div>
<ul><li><b>Committed:</b> already assigned to scheduled work (an existing order).</li><li><b>Available:</b> free to be scheduled.</li><li><b>Unattainable:</b> cannot be used, for example a CIP clean, planned maintenance or no crew.</li></ul>
<p>Total = committed + available + unattainable. Capability can also be reported as <b>used</b> and <b>unused</b> for past periods.</p>`},
{t: 'uml', title: 'Operations capability model', cols: 4,
 classes: [
  {id: 'oc', n: 'Operations Capability', r: 1, c: 2, span: 2, a: ['ID: CAP-PLANT1-W50', 'Capacity type', 'Start, end, published date', 'Confidence factor, reason'], d: '<p>A collection of capability information for a period and hierarchy scope, for example Plant 1 for week 50.</p>'},
  {id: 'ps', n: 'Process Segment', r: 2, c: 1, k: 'x', a: ['FILL-CAP'], d: '<p>The segment whose capability is described.</p>'},
  {id: 'psc', n: 'Process Segment Capability', r: 2, c: 2, span: 2, a: ['FILL-CAP on Line 1', 'Capacity type, reason', 'Start, end'], d: '<p>The capability to perform a process segment: "FILL-CAP on Line 1 can do 220,000 bottles available on Thursday".</p>'},
  {id: 'pc', n: 'Personnel Capability', r: 3, c: 1, a: ['FILLER-OP: 3 available'], d: '<p>Capability of people by class or person.</p>'},
  {id: 'ec', n: 'Equipment Capability', r: 3, c: 2, a: ['Line1: 10 h available'], d: '<p>Capability of equipment, with capacity type committed, available or unattainable.</p>'},
  {id: 'pac', n: 'Physical Asset Capability', r: 3, c: 3, a: ['Mould set: available'], d: '<p>Capability of physical assets.</p>'},
  {id: 'mc', n: 'Material Capability', r: 3, c: 4, a: ['Preforms: 300k available'], d: '<p>Material availability, such as stock not yet reserved.</p>'}
 ],
 links: [['oc', 'psc', 'contains'], ['psc', 'ps', 'for'], ['psc', 'pc', 'includes'], ['psc', 'ec', 'includes'], ['psc', 'pac', 'includes'], ['psc', 'mc', 'includes']]}
],
lens: [
 'Capability is the most under-used ISA-95 exchange and the one that most improves planning. Even a daily summary of available line hours per site makes ERP or APS plans realistic.',
 'Unattainable capacity should carry a reason (maintenance, cleaning, no crew). Reasons let planners challenge assumptions and let analytics separate planned from unplanned losses.',
 'Choose push frequency by planning cycle: weekly for master planning, per shift for detailed scheduling.'
],
quiz: [
 {q: 'Line 1 is down for a 2-hour CIP clean. That capacity is…', a: ['Committed', 'Available', 'Unattainable', 'Used'], c: 2, x: 'Capacity that cannot be used is unattainable, ideally with a reason.'},
 {q: 'Total capacity equals…', a: ['Committed + available + unattainable', 'Available only', 'Used − unused', 'Committed × confidence factor'], c: 0, x: 'The three capacity types add up to total capacity.'},
 {q: 'Which object describes the capability to perform FILL-CAP on Line 1?', a: ['Process Segment Capability', 'Operations Definition', 'Material Lot', 'Equipment Asset Mapping'], c: 0, x: 'Process segment capability describes capacity for a segment over a period.'}
]
},
{
id: 'opsched', sec: 2, group: 'B. Process and operations models', part: 'Part 2',
title: 'Operations schedule',
lead: 'The operations schedule answers "what should we make?". It carries requests from business to manufacturing, each broken into segment requirements with resource requirements.',
blocks: [
{t: 'uml', title: 'Operations schedule model', cols: 4,
 classes: [
  {id: 'os', n: 'Operations Schedule', r: 1, c: 2, span: 2, a: ['ID: SCH-P1-20261210', 'Operations type', 'Start, end, published date', 'Scheduled state'], d: '<p>A collection of requests sent together, for example all orders for Plant 1 for Thursday. The scheduled state says whether it is forecast, released and so on.</p>'},
  {id: 'od', n: 'Operations Definition', r: 2, c: 1, k: 'x', a: ['OD-COLA-500 v4'], d: '<p>The definition that says how to fulfil the request.</p>'},
  {id: 'or', n: 'Operations Request', r: 2, c: 2, span: 2, a: ['ID: 1000552 (ERP order)', 'Start, end, priority', 'Request state'], d: '<p>One request: usually one ERP production or process order. References the operations definition and contains one or more segment requirements.</p>'},
  {id: 'seg', n: 'Process / Operations Segment', r: 3, c: 1, k: 'x', a: ['OS-FILL-CAP-COLA'], d: '<p>The segment the requirement is for.</p>'},
  {id: 'sr', n: 'Segment Requirement', r: 3, c: 2, span: 2, a: ['ID: 1000552-0020', 'Earliest start, latest end', 'Duration, segment state'], d: '<p>What is required for one segment: time window, parameters and resources. Can nest for sub-steps. Usually one per routing operation.</p>'},
  {id: 'spar', n: 'Segment Parameter', r: 3, c: 4, a: ['FillVolume 500 ml'], d: '<p>Parameter values specific to this request.</p>'},
  {id: 'perq', n: 'Personnel Requirement', r: 4, c: 1, a: ['FILLER-OP × 1'], d: '<p>People needed: class or named person.</p>'},
  {id: 'eqrq', n: 'Equipment Requirement', r: 4, c: 2, a: ['Plant1.BH.Line1'], d: '<p>Equipment class or specific equipment, if ERP already chose the line.</p>'},
  {id: 'parq', n: 'Physical Asset Requirement', r: 4, c: 3, a: ['(none)'], d: '<p>Physical assets needed.</p>'},
  {id: 'marq', n: 'Material Requirement', r: 4, c: 4, a: ['SYR-COLA-01 4,000 kg consumed', 'FG-COLA-500 120,000 produced'], d: '<p>Materials to consume and produce, possibly with specific lots and storage locations.</p>'}
 ],
 links: [['os', 'or', 'contains'], ['or', 'od', 'references'], ['or', 'sr', 'contains'], ['sr', 'seg', 'for'], ['sr', 'spar', 'has'], ['sr', 'perq', 'needs'], ['sr', 'eqrq', 'needs'], ['sr', 'parq', 'needs'], ['sr', 'marq', 'needs']]},
{t: 'code', ct: 'Simplified B2MML-style ProcessOperationsSchedule (illustration)', src: `<ProcessOperationsSchedule releaseID="1">
  <ApplicationArea>
    <Sender><LogicalID>S4-PRD</LogicalID></Sender>
    <CreationDateTime>2026-12-09T15:00:00Z</CreationDateTime>
  </ApplicationArea>
  <DataArea>
    <Process/>
    <OperationsSchedule>
      <ID>SCH-P1-20261210</ID>
      <OperationsType>Production</OperationsType>
      <OperationsRequest>
        <ID>1000552</ID>
        <OperationsDefinitionID>OD-COLA-500</OperationsDefinitionID>
        <StartTime>2026-12-10T06:00:00Z</StartTime>
        <EndTime>2026-12-10T22:00:00Z</EndTime>
        <Priority>2</Priority>
        <SegmentRequirement>
          <ID>1000552-0020</ID>
          <OperationsSegmentID>OS-FILL-CAP-COLA</OperationsSegmentID>
          <EquipmentRequirement><EquipmentClassID>BOTTLING-LINE</EquipmentClassID></EquipmentRequirement>
          <MaterialRequirement>
            <MaterialDefinitionID>FG-COLA-500</MaterialDefinitionID>
            <MaterialUse>Produced</MaterialUse>
            <Quantity><QuantityString>120000</QuantityString><UnitOfMeasure>EA</UnitOfMeasure></Quantity>
          </MaterialRequirement>
        </SegmentRequirement>
      </OperationsRequest>
    </OperationsSchedule>
  </DataArea>
</ProcessOperationsSchedule>`}
],
lens: [
 'Map one ERP order to one Operations Request and one routing operation to one Segment Requirement. Keep the ERP order and operation numbers as IDs or aliases so confirmations can be matched without lookups.',
 'Decide who chooses the line. If ERP sends an equipment class, Level 3 detailed scheduling chooses; if it sends specific equipment, ERP owns that decision.',
 'Send changes as changes (CHANGE or SYNC with action codes), not as delete and recreate, so MES can preserve progress on orders already started.'
],
quiz: [
 {q: 'One ERP production order usually maps to…', a: ['One Operations Schedule containing everything', 'One Operations Request', 'One Material Lot', 'One Equipment Class'], c: 1, x: 'Each order becomes a request; a schedule groups requests published together.'},
 {q: 'Where would you specify that 120,000 bottles must be produced?', a: ['Material Requirement with material use Produced', 'Personnel Requirement', 'Operations Capability', 'Hierarchy Scope'], c: 0, x: 'Material requirements carry consumed and produced quantities.'},
 {q: 'ERP sends Equipment Class BOTTLING-LINE instead of Line 1. What does that imply?', a: ['An error', 'Level 3 detailed scheduling chooses the specific line', 'The order is for maintenance', 'Capacity is unattainable'], c: 1, x: 'A class-level requirement leaves the choice of specific equipment to Level 3.'}
]
},
{
id: 'opperf', sec: 2, group: 'B. Process and operations models', part: 'Part 2',
title: 'Operations performance',
lead: 'Operations performance answers "what did we make?". Its structure mirrors the schedule: responses for requests, segment responses for segment requirements, and actuals for each resource.',
blocks: [
{t: 'uml', title: 'Operations performance model', cols: 4,
 classes: [
  {id: 'op', n: 'Operations Performance', r: 1, c: 2, span: 2, a: ['ID', 'Operations schedule ID', 'Start, end, state'], d: '<p>A collection of responses, typically answering one operations schedule.</p>'},
  {id: 'orq', n: 'Operations Request', r: 2, c: 1, k: 'x', a: ['1000552'], d: '<p>The request this response answers.</p>'},
  {id: 'ors', n: 'Operations Response', r: 2, c: 2, span: 2, a: ['ID', 'Start, end', 'Response state'], d: '<p>The result of one request: state (running, completed, aborted), times, and segment responses.</p>'},
  {id: 'sd', n: 'Segment Data', r: 3, c: 4, a: ['AvgFillVolume 501.2 ml'], d: '<p>Values recorded during the segment: actual parameters, KPIs, comments.</p>'},
  {id: 'sresp', n: 'Segment Response', r: 3, c: 2, span: 2, a: ['ID', 'Actual start, end', 'Segment state'], d: '<p>What actually happened in one segment. Riverbend: FILL-CAP ran 06:12 to 20:47 on Line 1.</p>'},
  {id: 'pa', n: 'Personnel Actual', r: 4, c: 1, a: ['P-10442: 8 h', 'P-10581: 6.6 h'], d: '<p>People who worked, and for how long.</p>'},
  {id: 'ea', n: 'Equipment Actual', r: 4, c: 2, a: ['Line1: 14.6 h'], d: '<p>Equipment used and for how long.</p>'},
  {id: 'paa', n: 'Physical Asset Actual', r: 4, c: 3, a: ['SN-X40-7781'], d: '<p>Physical assets used, important for regulated records.</p>'},
  {id: 'ma', n: 'Material Actual', r: 4, c: 4, a: ['S-4471: 3,982 kg consumed', 'FG-…-01: 119,400 produced'], d: '<p>Materials consumed and produced, by lot or sublot, with quantities and storage locations. The source of genealogy and of ERP goods movements.</p>'}
 ],
 links: [['op', 'ors', 'contains'], ['ors', 'orq', 'answers'], ['ors', 'sresp', 'contains'], ['sresp', 'sd', 'has'], ['sresp', 'pa', 'records'], ['sresp', 'ea', 'records'], ['sresp', 'paa', 'records'], ['sresp', 'ma', 'records']]},
{t: 'table', title: 'Schedule and performance mirror each other', stack: true, head: ['Schedule side', 'Performance side'], rows: [
 ['Operations Schedule', 'Operations Performance'],
 ['Operations Request', 'Operations Response'],
 ['Segment Requirement', 'Segment Response'],
 ['Segment Parameter', 'Segment Data'],
 ['Personnel / Equipment / Physical Asset / Material Requirement', 'Personnel / Equipment / Physical Asset / Material Actual']
]},
{t: 'code', ct: 'Simplified B2MML-style OperationsPerformance (illustration)', src: `<OperationsPerformance>
  <ID>PERF-1000552</ID>
  <OperationsScheduleID>SCH-P1-20261210</OperationsScheduleID>
  <OperationsResponse>
    <ID>1000552-R1</ID>
    <OperationsRequestID>1000552</OperationsRequestID>
    <ResponseState>Completed</ResponseState>
    <SegmentResponse>
      <ID>1000552-0020-R1</ID>
      <ActualStartTime>2026-12-10T06:12:00Z</ActualStartTime>
      <ActualEndTime>2026-12-10T20:47:00Z</ActualEndTime>
      <EquipmentActual><EquipmentID>Plant1.BH.Line1</EquipmentID><Quantity><QuantityString>14.6</QuantityString><UnitOfMeasure>h</UnitOfMeasure></Quantity></EquipmentActual>
      <MaterialActual><MaterialDefinitionID>SYR-COLA-01</MaterialDefinitionID><MaterialLotID>S-4471</MaterialLotID><MaterialUse>Consumed</MaterialUse><Quantity><QuantityString>3982</QuantityString><UnitOfMeasure>kg</UnitOfMeasure></Quantity></MaterialActual>
      <MaterialActual><MaterialDefinitionID>FG-COLA-500</MaterialDefinitionID><MaterialLotID>FG-20261210-01</MaterialLotID><MaterialUse>Produced</MaterialUse><Quantity><QuantityString>119400</QuantityString><UnitOfMeasure>EA</UnitOfMeasure></Quantity></MaterialActual>
    </SegmentResponse>
  </OperationsResponse>
</OperationsPerformance>`}
],
lens: [
 'Agree reporting granularity with finance and quality: per segment at completion, per shift, or incrementally. Incremental responses keep ERP stock current but multiply message volume and reconciliation work.',
 'Report material actuals by lot. It costs almost nothing extra in the message and is the foundation of traceability and recall.',
 'Design for corrections. Operators correct counts after the fact; define how corrected responses are sent (reversal plus new actual, or a change with delta) before go-live.'
],
quiz: [
 {q: 'The performance-side mirror of a Segment Requirement is…', a: ['Segment Data', 'Segment Response', 'Operations Capability', 'Material Lot'], c: 1, x: 'Each segment requirement is answered by one or more segment responses.'},
 {q: 'Which object provides the data for ERP goods movements and genealogy?', a: ['Material Actual', 'Personnel Actual', 'Segment Parameter', 'Operations Definition'], c: 0, x: 'Material actuals record consumed and produced quantities by lot.'},
 {q: 'Average fill volume during the run is best sent as…', a: ['Segment Data', 'Material Requirement', 'Equipment Class Property', 'Hierarchy Scope'], c: 0, x: 'Segment data holds values recorded during the segment.'}
]
},
{
id: 'optypes', sec: 2, group: 'B. Process and operations models', part: 'Part 2',
title: 'Same pattern, four operations types',
lead: 'The operations type attribute lets one set of models describe production, maintenance, quality and inventory. Once you see it, a maintenance work order and a lab test plan look just like a production order.',
blocks: [
{t: 'grid', title: 'Definition, capability, schedule and performance for each type', intro: 'Select a cell for a Riverbend example. The rows are the four Part 2 operations models; the columns are the operations types, matching the Part 3 categories.', cols: ['Production', 'Maintenance', 'Quality', 'Inventory'], rows: [
 {h: 'Operations Definition', cells: [
  ['Make cola 500 ml', 'OD-COLA-500: segments MIX-SYRUP, FILL-CAP, LABEL, PALLETISE with materials and resources.'],
  ['Overhaul filler valves', 'OD-MNT-VALVE: segments ISOLATE, REPLACE-VALVES, TEST; needs ELEC-TECH, valve kits, 4 hours.'],
  ['Release test for syrup', 'OD-QA-SYRUP: segments SAMPLE, BRIX-TEST, MICRO-TEST; needs QC-ANALYST and lab instruments.'],
  ['Stage packaging to line', 'OD-INV-STAGE: segments PICK, MOVE, CONFIRM; needs forklift and driver.']]},
 {h: 'Operations Capability', cells: [
  ['Line hours available', 'Line 1 has 10 hours available on Thursday.'],
  ['Technician hours available', 'Two electrical technicians available Saturday 06:00–14:00.'],
  ['Lab capacity', 'QC lab can run 40 Brix tests per shift; micro incubator full until Friday.'],
  ['Storage and transport capacity', '140 free pallet positions; three forklifts available.']]},
 {h: 'Operations Schedule', cells: [
  ['Production order', 'Request 1000552: 120,000 bottles, Thursday.'],
  ['Maintenance work order', 'Request WO-77120: overhaul Line 1 filler valves, Saturday window.'],
  ['Inspection lot / test request', 'Request QL-55012: test syrup lot S-4471 before use.'],
  ['Transfer order', 'Request TO-31881: move 12 pallets of caps to Line 1 by 05:30.']]},
 {h: 'Operations Performance', cells: [
  ['Order confirmation', '119,400 good bottles, lots consumed, 14.6 line hours.'],
  ['Work order completion', '3.5 hours, one valve kit consumed, asset back in service.'],
  ['Test results and usage decision', 'Brix 10.6 within limits; lot S-4471 released.'],
  ['Transfer confirmation', '12 pallets delivered at 05:20 from Rack A-07.']]}
 ]},
{t: 'html', title: 'Why this matters for integration', h: `<p>With one canonical model, your integration layer needs one set of schemas and mapping patterns for four domains. An integration that already carries <code>OperationsSchedule</code> for production can carry maintenance work orders to a CMMS or inspection lots to a LIMS with the same structure and a different <code>OperationsType</code>. Mixed operations, where one request includes production and quality segments, are modelled with type <code>Mixed</code>.</p>`}
],
lens: [
 'Use the operations type to reuse integration assets across domains: the same pipeline, validation and monitoring for production orders, work orders and inspection lots.',
 'Quality and maintenance often have their own systems of record in ERP (QM and PM modules). Map their objects onto operations types rather than inventing new canonical objects.',
 'Watch cross-type dependencies: a production request often depends on a quality release and an inventory transfer. Model them as separate requests with dependencies, or as a Mixed request.'
],
quiz: [
 {q: 'A CMMS work order is which ISA-95 object?', a: ['Operations Request with operations type Maintenance', 'Material Lot', 'Equipment Class', 'Work Alert'], c: 0, x: 'Maintenance requests use the same schedule model with a different operations type.'},
 {q: 'Lab capacity to run 40 tests per shift is…', a: ['Quality operations capability', 'Production operations schedule', 'Inventory operations definition', 'Maintenance performance'], c: 0, x: 'Capacity of quality resources is operations capability with type Quality.'},
 {q: 'What is the main architectural benefit of operations types?', a: ['Smaller XML', 'One canonical model and integration pattern can serve all four MOM categories', 'It removes the need for Part 3', 'It replaces hierarchy scope'], c: 1, x: 'Reusing the same structures across domains reduces integration cost.'}
]
}
];
