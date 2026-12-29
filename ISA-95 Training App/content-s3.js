window.S2 = (window.S2 || []).concat([
{
id: 'platform', sec: 2, group: 'F. Case study', part: 'Parts 2, 3, 4 in a data platform',
title: 'Case study: an ISA-95 data platform',
lead: 'Riverbend builds its own manufacturing data platform. Raw data from ERP, MES, LIMS, CMMS and the machines lands in bronze, is conformed to ISA-95 tables in silver, and becomes gold KPIs such as OEE, MTTR and MTBF.',
blocks: [
{t: 'html', title: 'The brief', h: `<p>Riverbend's two plants report OEE in five different spreadsheets, and nobody agrees on downtime. The CIO asks for one platform that every plant feeds and every report reads. The architecture team chooses a lakehouse with a <b>medallion</b> layout (bronze, silver, gold) and makes one decision that shapes everything else: <b>the silver layer is the ISA-95 model</b>. Every source is mapped into Part 2 and Part 4 objects once; every KPI is calculated from those objects only.</p>
<p>The design is technology-neutral. It works the same on Databricks, Snowflake, Microsoft Fabric, BigQuery or PostgreSQL with dbt.</p>`},
{t: 'chain', title: 'The data flow', items: [
 {h: 'Sources', p: 'S/4HANA, MES, LIMS, CMMS, HR/LMS, machines via UNS'},
 {h: 'Bronze', p: 'Raw, as landed: one table per source feed, append-only'},
 {h: 'Silver', p: 'Conformed ISA-95 tables: equipment, lots, requests, responses, events'},
 {h: 'Gold', p: 'KPI marts: OEE, downtime, MTTR/MTBF, yield, traceability'},
 {h: 'Consumers', p: 'BI dashboards, plant reports, ERP costing, data science'}]},
{t: 'explore', title: 'Sources and how they are ingested', intro: 'Select a source to see what it sends, how it lands in bronze, and which ISA-95 objects it feeds in silver.', items: [
 {k: 'S/4HANA (ERP)', sub: 'Level 4 · CDC and B2MML', d: `<h3>SAP S/4HANA</h3><p><b>Sends:</b> material masters, BOMs and routings, process orders, order confirmations and goods movements, plant maintenance orders and functional locations.</p><p><b>Ingestion:</b> change data capture (for example SAP Datasphere or a CDC connector) into <code>bronze.erp_*</code> tables, plus the B2MML messages already flowing through the integration layer (<code>bronze.b2mml_messages</code>).</p><p><b>Feeds silver:</b> <code>material_definition</code>, <code>operations_definition</code>, <code>operations_request</code> and <code>segment_requirement</code> (production and maintenance types), <code>physical_asset</code>.</p>`},
 {k: 'MES', sub: 'Level 3 · events and API', d: `<h3>MES</h3><p><b>Sends:</b> job orders and their states, job responses, material lots and sublots with status, consumed and produced lots per job, operator sign-ons, the equipment hierarchy.</p><p><b>Ingestion:</b> MES events on Kafka (<code>bronze.mes_events</code>) and a nightly API extract of master data (<code>bronze.mes_equipment</code>).</p><p><b>Feeds silver:</b> <code>equipment</code>, <code>job_order</code>, <code>job_response</code>, <code>segment_response</code>, <code>material_lot</code>, <code>material_actual</code>, <code>personnel_actual</code>.</p>`},
 {k: 'Machines and SCADA', sub: 'Level 2/1 · UNS over MQTT', d: `<h3>Machines, SCADA and historian</h3><p><b>Sends:</b> machine state (running, idle, starved, blocked, faulted) with reason codes, good and reject counts, process values.</p><p><b>Ingestion:</b> a subscriber on the UNS broker writes every message from <code>riverbend/+/+/+/+/edge/#</code> to <code>bronze.uns_messages</code>, with the topic path kept as a column. High-frequency process values stay in the historian; only states and counts come to the platform.</p><p><b>Feeds silver:</b> <code>equipment_state_event</code> (an operations event), <code>production_count</code>. The topic path resolves to <code>equipment_id</code> because the UNS was built on the equipment hierarchy.</p>`},
 {k: 'CMMS', sub: 'Level 3 maintenance · API', d: `<h3>CMMS mobile execution</h3><p><b>Sends:</b> maintenance work order execution: technician, actual start and end, failure code, cause, spare parts used.</p><p><b>Ingestion:</b> REST API every 15 minutes into <code>bronze.cmms_work_orders</code>.</p><p><b>Feeds silver:</b> <code>segment_response</code> and <code>personnel_actual</code> with operations type <code>Maintenance</code>, <code>material_actual</code> for spare parts, and failure attributes as segment data.</p>`},
 {k: 'LIMS', sub: 'Level 3 quality · events', d: `<h3>LIMS</h3><p><b>Sends:</b> samples, test results, lot release decisions.</p><p><b>Ingestion:</b> lot status events and result extracts into <code>bronze.lims_results</code>.</p><p><b>Feeds silver:</b> <code>qa_test_result</code>, lot status history on <code>material_lot</code>, and quality operations responses.</p>`},
 {k: 'HR and training', sub: 'Master data · nightly', d: `<h3>HR and learning system</h3><p><b>Sends:</b> pseudonymous person IDs, personnel class memberships, qualification results with expiry.</p><p><b>Ingestion:</b> nightly file drop into <code>bronze.hr_people</code>. Names are not loaded; the platform keys on the pseudonymous ID.</p><p><b>Feeds silver:</b> <code>person</code>, <code>personnel_class</code>, <code>qualification_test_result</code>.</p>`}
]},
{t: 'uml', title: 'The silver layer: ISA-95 as tables', intro: 'The core silver tables and their foreign keys (arrows point from child to parent). Select a table to see its ISA-95 origin and how it is loaded.', cols: 4, w: 1060,
 classes: [
  {id: 'ec', n: 'equipment_class', r: 1, c: 1, a: ['equipment_class_id PK', 'description', 'ideal_rate_per_min'], d: '<p><b>ISA-95:</b> Equipment Class (Part 2). <b>Source:</b> MES master data.</p><p>Holds class-level defaults such as the ideal rate used by OEE performance, which equipment may override.</p>'},
  {id: 'eq', n: 'equipment', r: 1, c: 2, a: ['equipment_id PK', 'parent_equipment_id FK', 'equipment_level', 'equipment_class_id FK', 'uns_path', 'valid_from, valid_to'], d: '<p><b>ISA-95:</b> role-based Equipment (Part 2) with its containment hierarchy. <b>Source:</b> MES, governed by operations.</p><p>Slowly changing (type 2) so reports can follow reorganisations. The <code>uns_path</code> column is how machine messages find their equipment.</p>'},
  {id: 'eam', n: 'equipment_asset_mapping', r: 1, c: 3, a: ['equipment_id FK', 'physical_asset_id FK', 'start_time, end_time'], d: '<p><b>ISA-95:</b> Equipment Asset Mapping (Part 2). <b>Source:</b> S/4HANA plant maintenance (equipment installed at functional location).</p><p>The time-bound join that lets downtime recorded on a role be attributed to the device installed at that moment.</p>'},
  {id: 'pa', n: 'physical_asset', r: 1, c: 4, a: ['physical_asset_id PK', 'physical_asset_class_id', 'serial_number', 'fixed_asset_id'], d: '<p><b>ISA-95:</b> Physical Asset (Part 2). <b>Source:</b> S/4HANA EAM.</p>'},
  {id: 'wc', n: 'work_calendar', r: 2, c: 1, a: ['equipment_id FK', 'shift_id', 'start_time, end_time', 'entry_type'], d: '<p><b>ISA-95:</b> Work Calendar (B2MML WorkCalendar). <b>Source:</b> MES shift model.</p><p>Entry types such as <code>Shift</code>, <code>Break</code>, <code>PlannedStop</code> and <code>NoDemand</code> define planned production time, the base of OEE availability.</p>'},
  {id: 'se', n: 'equipment_state_event', r: 2, c: 2, a: ['event_id PK', 'equipment_id FK', 'state, reason_code', 'start_time, end_time'], d: '<p><b>ISA-95:</b> Operations Event (Part 2) of definition <code>EquipmentStateChanged</code>. <b>Source:</b> UNS edge state topics.</p><p>Bronze holds one row per state change; silver closes each interval with an end time. Reason codes come from one enterprise downtime code list.</p>'},
  {id: 'pc', n: 'production_count', r: 2, c: 3, a: ['equipment_id FK', 'interval_start', 'total_count, good_count', 'job_order_id FK'], d: '<p><b>ISA-95:</b> Segment Data / Equipment Actual detail. <b>Source:</b> UNS edge count topics, aggregated to 1-minute intervals and stamped with the running job order.</p>'},
  {id: 'md', n: 'material_definition', r: 4, c: 4, a: ['material_definition_id PK', 'erp_material_no', 'material_class_id'], d: '<p><b>ISA-95:</b> Material Definition (Part 2). <b>Source:</b> S/4HANA material master. <code>erp_material_no</code> is the alias (Part 7) back to ERP.</p>'},
  {id: 'or', n: 'operations_request', r: 3, c: 1, a: ['operations_request_id PK', 'operations_type', 'erp_order_no', 'material_definition_id', 'planned qty, start, end'], d: '<p><b>ISA-95:</b> Operations Request (Part 2). <b>Source:</b> S/4HANA process orders (type Production) and maintenance orders (type Maintenance).</p><p>One table for both, separated by <code>operations_type</code>, which is the operations-type pattern from Section 2.</p>'},
  {id: 'sr', n: 'segment_response', r: 3, c: 2, a: ['segment_response_id PK', 'operations_request_id FK', 'operations_type', 'actual_start, actual_end', 'state'], d: '<p><b>ISA-95:</b> Segment Response (Part 2). <b>Source:</b> MES (production, rolled up from job responses) and CMMS (maintenance execution).</p><p>For maintenance responses, failure code and cause are stored as segment data.</p>'},
  {id: 'ma', n: 'material_actual', r: 3, c: 3, a: ['segment_response_id FK', 'material_lot_id FK', 'material_use', 'quantity, uom'], d: '<p><b>ISA-95:</b> Material Actual (Part 2). <b>Source:</b> MES consumption and production bookings, CMMS spare parts.</p><p>The genealogy table: consumed and produced lots of the same segment response are linked.</p>'},
  {id: 'ml', n: 'material_lot', r: 3, c: 4, a: ['material_lot_id PK', 'material_definition_id FK', 'status', 'quantity, location'], d: '<p><b>ISA-95:</b> Material Lot (Part 2). <b>Source:</b> MES and WMS; status history from LIMS events.</p>'},
  {id: 'jo', n: 'job_order', r: 4, c: 1, a: ['job_order_id PK', 'operations_request_id FK', 'equipment_id', 'work_master_id', 'state'], d: '<p><b>ISA-95:</b> Job Order (Part 4). <b>Source:</b> MES events.</p>'},
  {id: 'jr', n: 'job_response', r: 4, c: 2, a: ['job_response_id PK', 'job_order_id FK', 'segment_response_id FK', 'actual_start, actual_end'], d: '<p><b>ISA-95:</b> Job Response (Part 4). <b>Source:</b> MES. Linked to the segment response it rolls up into, so job detail and ERP-level results reconcile.</p>'}
 ],
 links: [['eq', 'ec', 'class'], ['eam', 'eq', 'role'], ['eam', 'pa', 'device'], ['wc', 'eq', 'scope'], ['se', 'eq', 'on'], ['pc', 'eq', 'on'], ['sr', 'or', 'answers'], ['ma', 'sr', 'of'], ['ma', 'ml', 'lot'], ['ml', 'md', 'defined by'], ['jo', 'or', 'derived from'], ['jr', 'jo', 'of'], ['jr', 'sr', 'rolls up']]},
{t: 'table', title: 'Silver table catalogue', stack: true, head: ['Silver table', 'ISA-95 object', 'Part', 'Main source', 'Load pattern'], rows: [
 ['equipment, equipment_class', 'Equipment, Equipment Class', '2', 'MES', 'Daily, SCD type 2'],
 ['physical_asset, equipment_asset_mapping', 'Physical Asset, Equipment Asset Mapping', '2', 'S/4HANA EAM', 'CDC, time-bound'],
 ['person, personnel_class, qualification_test_result', 'Personnel model', '2', 'HR / LMS', 'Nightly, pseudonymised'],
 ['material_definition, material_lot', 'Material model', '2', 'S/4HANA, MES, WMS', 'CDC and events'],
 ['operations_definition, process_segment', 'Operations Definition, Process Segment', '2', 'S/4HANA, MES', 'CDC'],
 ['operations_request, segment_requirement', 'Operations Schedule objects', '2', 'S/4HANA', 'CDC'],
 ['segment_response, material_actual, equipment_actual, personnel_actual', 'Operations Performance objects', '2', 'MES, CMMS', 'Events, upsert on correction'],
 ['job_order, job_response', 'Work Schedule and Work Performance', '4', 'MES', 'Events'],
 ['equipment_state_event, production_count', 'Operations Event, Segment Data', '2', 'UNS / machines', 'Streaming, 1-minute micro-batches'],
 ['work_calendar', 'Work Calendar', 'B2MML', 'MES', 'Daily'],
 ['qa_test_result', 'QA Test Result', '2', 'LIMS', 'Events']
]},
{t: 'code', ct: 'Silver DDL (simplified, ANSI SQL)', src: `-- Part 2 role-based equipment, with the containment hierarchy
CREATE TABLE silver.equipment (
  equipment_id        VARCHAR(100) NOT NULL,   -- 'Plant1.BH.Line1.Filler'
  parent_equipment_id VARCHAR(100),            -- 'Plant1.BH.Line1'
  equipment_level     VARCHAR(30)  NOT NULL,   -- Site, Area, ProductionLine, WorkCell...
  equipment_class_id  VARCHAR(50),
  uns_path            VARCHAR(255),            -- 'riverbend/plant1/bottling-hall/line1/filler'
  ideal_rate_per_min  DECIMAL(12,3),           -- overrides the class default
  valid_from          TIMESTAMP NOT NULL,
  valid_to            TIMESTAMP,
  PRIMARY KEY (equipment_id, valid_from)
);

-- Part 2 operations event: one closed interval per machine state
CREATE TABLE silver.equipment_state_event (
  event_id      VARCHAR(64) PRIMARY KEY,
  equipment_id  VARCHAR(100) NOT NULL,
  state         VARCHAR(20)  NOT NULL,         -- Running, Idle, Starved, Blocked, Down
  reason_code   VARCHAR(20),                   -- enterprise downtime code list
  start_time    TIMESTAMP NOT NULL,
  end_time      TIMESTAMP,
  job_order_id  VARCHAR(50)
);

-- Part 2 segment response, shared by production and maintenance
CREATE TABLE silver.segment_response (
  segment_response_id   VARCHAR(64) PRIMARY KEY,
  operations_request_id VARCHAR(50) NOT NULL,
  operations_type       VARCHAR(20) NOT NULL,  -- Production, Maintenance, Quality, Inventory
  process_segment_id    VARCHAR(50),
  equipment_id          VARCHAR(100),
  actual_start          TIMESTAMP,
  actual_end            TIMESTAMP,
  state                 VARCHAR(20),
  failure_code          VARCHAR(20)            -- segment data, maintenance only
);

-- Part 2 time-bound link between role and device
CREATE TABLE silver.equipment_asset_mapping (
  equipment_id      VARCHAR(100) NOT NULL,
  physical_asset_id VARCHAR(50)  NOT NULL,
  start_time        TIMESTAMP    NOT NULL,
  end_time          TIMESTAMP,
  PRIMARY KEY (equipment_id, physical_asset_id, start_time)
);`},
{t: 'uml', title: 'The gold layer: KPI marts', intro: 'Gold is a star schema built only from silver. Dimensions come from the ISA-95 master data; facts are calculated from responses, events and counts.', cols: 3,
 classes: [
  {id: 'de', n: 'dim_equipment', r: 1, c: 1, a: ['equipment_id', 'site, area, line, cell', 'equipment_class'], d: '<p>The flattened equipment hierarchy: one row per equipment with its site, area and line, so any fact can be rolled up the ISA-95 hierarchy.</p>'},
  {id: 'ds', n: 'dim_shift', r: 1, c: 2, a: ['date, shift_id', 'planned_minutes'], d: '<p>Shifts from the work calendar, with planned production time.</p>'},
  {id: 'dm', n: 'dim_material', r: 1, c: 3, a: ['material_definition_id', 'material_class', 'erp_material_no'], d: '<p>Products and components from the material model.</p>'},
  {id: 'fo', n: 'fact_oee_shift', r: 2, c: 1, a: ['planned, run minutes', 'total, good count', 'availability, performance,', 'quality, oee'], d: '<p>One row per equipment (line or cell) per shift. The worked example below shows how each column is calculated.</p>'},
  {id: 'fd', n: 'fact_downtime', r: 2, c: 2, a: ['equipment_id, shift', 'reason_code', 'minutes, occurrences'], d: '<p>Downtime by reason from equipment state events, for loss Pareto charts.</p>'},
  {id: 'fp', n: 'fact_order_performance', r: 2, c: 3, a: ['operations_request_id', 'planned vs actual qty', 'yield, schedule adherence'], d: '<p>Per production order: yield, scrap, on-time completion, from operations requests and segment responses.</p>'},
  {id: 'dp', n: 'dim_physical_asset', r: 3, c: 1, a: ['physical_asset_id', 'class, serial_number'], d: '<p>Devices from the physical asset model.</p>'},
  {id: 'fm', n: 'fact_maintenance_reliability', r: 3, c: 2, a: ['physical_asset_id, month', 'failures, repair_minutes', 'operating_hours', 'mttr, mtbf'], d: '<p>Per device per month: failures, repair time and operating time, giving MTTR and MTBF. Attributed to devices through the equipment asset mapping.</p>'},
  {id: 'ft', n: 'fact_lot_genealogy', r: 3, c: 3, a: ['parent_lot_id, child_lot_id', 'segment_response_id', 'depth'], d: '<p>Flattened genealogy from material actuals, for recall queries in seconds.</p>'}
 ],
 links: [['fo', 'de', ''], ['fo', 'ds', ''], ['fd', 'ds', ''], ['fp', 'dm', ''], ['fm', 'dp', ''], ['fd', 'de', '']]},
{t: 'steps', title: 'Worked example: OEE for Line 1, Thursday early shift', items: [
 {k: 'Planned time', h: '1. Planned production time from the work calendar', d: '<p><code>work_calendar</code> for <code>Plant1.BH.Line1</code>: shift 06:00–14:00 = 480 minutes, minus a 30-minute <code>Break</code> entry.</p><p><b>Planned production time = 450 minutes.</b></p>'},
 {k: 'Run time', h: '2. Run time from equipment state events', d: '<p><code>equipment_state_event</code> rows in the shift with state <code>Down</code>, <code>Starved</code> or <code>Blocked</code> (excluding planned stops) add up to 47 minutes: a 22-minute filler jam, a 15-minute cap shortage and 10 minutes of short stops.</p><p><b>Run time = 450 − 47 = 403 minutes. Availability = 403 / 450 = 89.6%.</b></p>'},
 {k: 'Performance', h: '3. Performance from counts and the ideal rate', d: '<p><code>production_count</code> sums to 132,000 bottles. The ideal rate comes from <code>equipment</code> (22,000 bottles/h = 366.7 per minute), so the ideal output in 403 minutes is 147,767.</p><p><b>Performance = 132,000 / 147,767 = 89.3%.</b></p>'},
 {k: 'Quality', h: '4. Quality from good counts', d: '<p>Good count 130,700 (rejects from the fill-level and cap inspectors, cross-checked against the produced quantity in <code>material_actual</code>).</p><p><b>Quality = 130,700 / 132,000 = 99.0%.</b></p>'},
 {k: 'OEE', h: '5. OEE', d: `<p><b>OEE = 89.6% × 89.3% × 99.0% = 79.2%.</b> Check: good output / ideal output in planned time = 130,700 / (450 × 366.7) = 79.2%.</p>
<div style="display:grid;gap:8px;max-width:560px;margin:8px 0 14px;font-size:14px">
<div style="display:grid;grid-template-columns:100px minmax(0,1fr) 54px;gap:8px;align-items:center"><span>Availability</span><div style="height:18px;background:var(--teal2);border-radius:4px"><div style="width:89.6%;height:100%;background:var(--teal);border-radius:4px"></div></div><b>89.6%</b></div>
<div style="display:grid;grid-template-columns:100px minmax(0,1fr) 54px;gap:8px;align-items:center"><span>Performance</span><div style="height:18px;background:var(--teal2);border-radius:4px"><div style="width:89.3%;height:100%;background:var(--teal);border-radius:4px"></div></div><b>89.3%</b></div>
<div style="display:grid;grid-template-columns:100px minmax(0,1fr) 54px;gap:8px;align-items:center"><span>Quality</span><div style="height:18px;background:var(--teal2);border-radius:4px"><div style="width:99%;height:100%;background:var(--teal);border-radius:4px"></div></div><b>99.0%</b></div>
<div style="display:grid;grid-template-columns:100px minmax(0,1fr) 54px;gap:8px;align-items:center"><span><b>OEE</b></span><div style="height:18px;background:var(--accbg);border-radius:4px"><div style="width:79.2%;height:100%;background:var(--acc);border-radius:4px"></div></div><b>79.2%</b></div></div>`,
  code: `-- gold.fact_oee_shift (simplified)
WITH planned AS (
  SELECT equipment_id, shift_id,
         SUM(CASE WHEN entry_type = 'Shift' THEN minutes ELSE 0 END)
       - SUM(CASE WHEN entry_type IN ('Break','PlannedStop','NoDemand') THEN minutes ELSE 0 END) AS planned_min
  FROM silver.work_calendar_minutes GROUP BY equipment_id, shift_id
), stops AS (
  SELECT equipment_id, shift_id, SUM(minutes) AS stop_min
  FROM silver.equipment_state_minutes
  WHERE state IN ('Down','Starved','Blocked')
  GROUP BY equipment_id, shift_id
), counts AS (
  SELECT equipment_id, shift_id, SUM(total_count) AS total, SUM(good_count) AS good
  FROM silver.production_count_shift GROUP BY equipment_id, shift_id
)
SELECT p.equipment_id, p.shift_id,
       p.planned_min,
       p.planned_min - COALESCE(s.stop_min,0)                       AS run_min,
       c.total, c.good,
       (p.planned_min - COALESCE(s.stop_min,0)) / p.planned_min     AS availability,
       c.total / ((p.planned_min - COALESCE(s.stop_min,0)) * e.ideal_rate_per_min) AS performance,
       c.good / NULLIF(c.total,0)                                   AS quality,
       c.good / (p.planned_min * e.ideal_rate_per_min)              AS oee
FROM planned p
JOIN counts c USING (equipment_id, shift_id)
LEFT JOIN stops s USING (equipment_id, shift_id)
JOIN silver.equipment_current e USING (equipment_id);`, ct: 'Gold OEE query (simplified)'}
]},
{t: 'steps', title: 'Worked example: MTTR and MTBF for the filler', items: [
 {k: 'The trap', h: '1. Why the asset mapping matters', d: '<p>Breakdowns are recorded against the <b>equipment role</b> <code>Plant1.BH.Line1.Filler</code>: that is what operators and the CMMS see. But reliability belongs to the <b>device</b>. The filler was swapped in June, so a naive query mixes two machines\' histories.</p>'},
 {k: 'Failures', h: '2. Failures and repair time from maintenance responses', d: '<p><code>segment_response</code> rows with <code>operations_type = \'Maintenance\'</code> and a breakdown failure code, joined to <code>equipment_asset_mapping</code> on equipment and time, give device <code>SN-X40-7781</code> in November: <b>6 failures, 324 repair minutes</b>.</p><p><b>MTTR = 324 / 6 = 54 minutes.</b></p>'},
 {k: 'Uptime', h: '3. Operating time from state events', d: '<p><code>equipment_state_event</code> intervals in state <code>Running</code> for the role, restricted to the mapping\'s validity, give <b>520 operating hours</b> for the device in November.</p><p><b>MTBF = 520 / 6 = 86.7 hours.</b></p>',
  code: `-- gold.fact_maintenance_reliability (simplified)
SELECT m.physical_asset_id,
       DATE_TRUNC('month', r.actual_start)                        AS month,
       COUNT(*)                                                   AS failures,
       SUM(minutes_between(r.actual_start, r.actual_end))         AS repair_min,
       SUM(minutes_between(r.actual_start, r.actual_end)) / COUNT(*) AS mttr_min
FROM silver.segment_response r
JOIN silver.equipment_asset_mapping m
  ON  m.equipment_id = r.equipment_id
  AND r.actual_start >= m.start_time
  AND (m.end_time IS NULL OR r.actual_start < m.end_time)
WHERE r.operations_type = 'Maintenance'
  AND r.failure_code LIKE 'BRK%'          -- breakdowns only, not planned work
GROUP BY m.physical_asset_id, DATE_TRUNC('month', r.actual_start);
-- MTBF joins operating hours from equipment_state_event the same way`, ct: 'Gold reliability query (simplified)'},
 {k: 'Definitions', h: '4. Agree the definitions once', d: '<p>MTTR here runs from repair start to repair end. Some plants measure from failure (state change to <code>Down</code>) to restart, which includes waiting for a technician. Both are valid; the gold layer should publish the chosen definition and, ideally, both variants as separate columns, following ISO 22400 terminology where it applies.</p>'}
]},
{t: 'table', title: 'Gold KPIs and their ISA-95 lineage', stack: true, head: ['KPI', 'Gold table', 'Silver inputs', 'ISA-95 objects'], rows: [
 ['OEE, availability, performance, quality', 'fact_oee_shift', 'work_calendar, equipment_state_event, production_count, equipment', 'Work Calendar, Operations Event, Segment Data, Equipment'],
 ['Downtime Pareto', 'fact_downtime', 'equipment_state_event', 'Operations Event'],
 ['MTTR, MTBF', 'fact_maintenance_reliability', 'segment_response (Maintenance), equipment_asset_mapping, equipment_state_event', 'Segment Response, Equipment Asset Mapping, Physical Asset'],
 ['Yield, scrap, schedule adherence', 'fact_order_performance', 'operations_request, segment_response, material_actual', 'Operations Request, Segment Response, Material Actual'],
 ['First-pass yield (quality)', 'fact_quality', 'qa_test_result, material_lot', 'QA Test Result, Material Lot'],
 ['Traceability and recall scope', 'fact_lot_genealogy', 'material_actual', 'Material Actual, Material Lot']
]},
{t: 'sort', title: 'Exercise: which layer does it belong in?', buckets: ['Bronze', 'Silver', 'Gold'], items: [
 ['Raw MQTT message from riverbend/plant1/bottling-hall/line1/filler/edge/state, stored as received', 0, 'As-landed source data.'],
 ['A closed Down interval on Plant1.BH.Line1.Filler with reason code JAM-02', 1, 'A conformed operations event in the ISA-95 model.'],
 ['OEE of Line 1 per shift for the last 90 days', 2, 'A KPI mart for reporting.'],
 ['S/4HANA change record for process order 1000552', 0, 'Raw CDC record.'],
 ['Material actual: lot S-4471 consumed 3,982 kg in segment response 1000552-0020-R1', 1, 'A Part 2 object, conformed.'],
 ['MTBF per filler device per month', 2, 'A reliability KPI.'],
 ['Equipment asset mapping valid from 2026-06-14 14:00', 1, 'Conformed master data.']
]}
],
lens: [
 'Make silver the ISA-95 model and nothing else. Source quirks are resolved between bronze and silver; KPI logic lives between silver and gold. When a new plant or MES arrives, only the bronze-to-silver mapping changes.',
 'The equipment hierarchy is the join key of the whole platform. If UNS paths, MES equipment IDs and ERP work centers all resolve to one <code>equipment_id</code>, OEE needs no manual mapping tables.',
 'Keep one enterprise code list for machine states and downtime reasons, owned by operations excellence. Without it, OEE is comparable across lines only on paper.',
 'Model maintenance and production in the same <code>operations_request</code> and <code>segment_response</code> tables, separated by operations type. Reliability, cost and availability analysis then share one structure.',
 'Publish KPI definitions with the gold tables (and follow ISO 22400 names where possible). Most OEE disputes are definition disputes, not data disputes.'
],
quiz: [
 {q: 'In this design, which layer implements the ISA-95 object model?', a: ['Bronze', 'Silver', 'Gold', 'The BI tool'], c: 1, x: 'Silver is the conformed ISA-95 layer; bronze is raw and gold is KPI marts.'},
 {q: 'Which silver table provides planned production time for OEE?', a: ['work_calendar', 'material_lot', 'physical_asset', 'operations_definition'], c: 0, x: 'Shift, break and planned-stop entries in the work calendar define planned production time.'},
 {q: 'Why must MTBF per device join through equipment_asset_mapping?', a: ['To get the product name', 'Because failures are recorded on the equipment role, and the device in that role changes over time', 'Because ERP requires it', 'To convert units'], c: 1, x: 'The time-bound mapping attributes role-level events to the physical asset installed at that time.'},
 {q: 'Line 1: planned 450 min, run 403 min, ideal 366.7/min, 132,000 total, 130,700 good. What is OEE?', a: ['About 72%', 'About 79%', 'About 89%', 'About 99%'], c: 1, x: '89.6% × 89.3% × 99.0% ≈ 79.2%, or good output divided by ideal output in planned time.'},
 {q: 'How do machine messages from the UNS find their equipment in silver?', a: ['By the PLC IP address', 'Through the uns_path column, because the topic tree follows the ISA-95 equipment hierarchy', 'By manual tagging in the BI tool', 'Through the material model'], c: 1, x: 'Building the UNS on the equipment hierarchy makes the topic path a direct key to equipment.'}
]
}
]);
