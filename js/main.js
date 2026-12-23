// Interactive Portfolio Logic — Ajay Chakraborty (ERP & CRM Specialist)

const INITIATIVE_ORDER = ['p2p', 'o2c', 'sf', 'inv'];

const INITIATIVES = {
  p2p: {
    id: 'p2p',
    shortLabel: 'P2P',
    badge: 'MM / FI • Procure-to-Pay',
    title: 'Procure-to-Pay (P2P) Process Re-engineering',
    subtitle: 'Automated PR/PO release strategies, GR logging, and 3-way match exception handling in SAP S/4HANA.',
    overview: [
      { label: 'Industry', value: 'Multi-Location Retail' },
      { label: 'Role', value: 'SAP Functional BA / MM-FI Lead' },
      { label: 'Duration & Method', value: '14 Weeks • Hybrid Agile / Activate' },
      { label: 'SAP Landscape', value: 'S/4HANA MM, FI-AP, Workflow' }
    ],
    scenario: 'A multi-location retail enterprise relied on email threads and spreadsheets for non-catalog requisitions, resulting in maverick spend, manual PO corrections, duplicate vendor payments, and late payment penalties averaging ₹4.2L/month.',
    challenges: [
      'Unstructured email requisitions bypassed budget owners, causing frequent post-facto PO creation and off-contract spend.',
      'Paper-based Goods Receipts reached AP up to a week late, creating invoice aging backlogs and supplier escalation calls.',
      'Lack of automated tolerance checks led to manual price/quantity cross-checking and avoidable duplicate invoice postings.',
      'No centralized audit trail existed to verify who approved high-value commitments during quarterly finance audits.'
    ],
    kpis: [
      { label: 'PO Cycle Time', value: '-62%', note: 'Down from 5.2 to 2.0 days' },
      { label: '3-Way Match Rate', value: '94%', note: 'Touchless invoice posting' },
      { label: 'Maverick Spend', value: '-41%', note: 'Enforced PR-before-PO' },
      { label: 'SLA Compliance', value: '98.5%', note: '48-hr auto escalation' }
    ],
    architecture: {
      summary: 'End-to-end automated document flow connecting requisitioning, multi-level approval governance, warehouse receipt, invoice verification, and payment scheduling.',
      flow: [
        { step: '1', system: 'S/4HANA MM (ME51N)', detail: 'Structured PR with cost center & budget check' },
        { step: '2', system: 'Flexible Workflow', detail: 'Dynamic approval routing & 48h SLA escalation' },
        { step: '3', system: 'Vendor Output & MIGO', detail: 'Electronic PO dispatch & real-time GR posting' },
        { step: '4', system: 'MIRO & FI-AP (F110)', detail: 'Automated 3-way match, block R & payment run' }
      ]
    },
    matrix: [
      { phase: '1. Discover', activity: 'As-Is Procurement & AP Workshop', object: 'ME51N / ME21N / MIRO', owner: 'BA & Procurement Lead', deliverable: 'As-Is Swimlane Map', exit: 'Stakeholder Sign-Off' },
      { phase: '2. Design', activity: 'Dynamic Release Strategy Matrix', object: 'CL02 / CT04 / SPRO', owner: 'MM Functional & BA', deliverable: 'BRD & Approval Matrix', exit: 'Finance Approval' },
      { phase: '3. Build', activity: '3-Way Match Tolerance Config', object: 'OMR6 (PP/DQ Keys)', owner: 'FI/MM Consultant', deliverable: 'Config Workbook', exit: 'Unit Test Passed' },
      { phase: '4. Test', activity: 'SIT & UAT Variance Scenarios', object: 'MIGO / MIRO / F110', owner: 'QA & Business Users', deliverable: 'UAT Test Pack & RTM', exit: 'Zero Sev-1 Defects' },
      { phase: '5. Deploy', activity: 'Cutover & Hypercare Monitoring', object: 'SWI1 Workflow Logs', owner: 'Project Team', deliverable: 'Runbook & SOPs', exit: '30-Day Stable Run' }
    ],
    asIs: [
      'Employee emails a free-text purchase request to regional Procurement.',
      'Buyer manually keys in PO in ERP without standardized approval tracking.',
      'Warehouse logs Goods Receipt on paper slips sent weekly to AP.',
      'AP clerk receives vendor invoice via email and chases approvals manually.'
    ],
    toBe: [
      'Requestor submits structured PR in S/4HANA with cost center and material group.',
      'Workflow Engine auto-routes PR/PO based on value thresholds (Manager → Head → Director).',
      'Buyer converts approved PR into PO transmitted electronically to Vendor.',
      'Warehouse posts GR (MIGO); AP posts Invoice (MIRO) triggering automated 3-way match (±2% price, 0% qty).',
      'Matched invoices schedule automatically in F110; variances apply payment block R and alert Buyer.'
    ],
    artifactTitle: 'PO Approval Matrix & Tolerance Rules',
    artifactContent: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div class="font-semibold text-slate-800 mb-2">Release Strategy Thresholds</div>
          <ul class="space-y-1.5 text-slate-600">
            <li>• <strong>₹0 – ₹50,000:</strong> Dept Manager (Auto-notify Buyer)</li>
            <li>• <strong>₹50,001 – ₹5,00,000:</strong> Dept Head + Cost Center Owner</li>
            <li>• <strong>&gt; ₹5,00,000:</strong> Director + Finance Controller</li>
          </ul>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div class="font-semibold text-slate-800 mb-2">3-Way Match Tolerance Keys (OMR6)</div>
          <ul class="space-y-1.5 text-slate-600">
            <li>• <strong>Price Variance (PP):</strong> ±2% (max ₹5,000 absolute)</li>
            <li>• <strong>Quantity Variance (DQ):</strong> 0% over-delivery allowed</li>
            <li>• <strong>SLA Escalation:</strong> Reminder at 24h, escalate at 48h</li>
          </ul>
        </div>
      </div>`,
    uatHighlights: [
      { id: 'P2P-UAT-01', title: 'High-Value PO Dual-Level Routing', expected: 'PO above ₹5L automatically routes to Director and Finance Controller sequentially before output release.', status: 'Passed' },
      { id: 'P2P-UAT-02', title: 'Price Variance Exceeding ±2% Tolerance', expected: 'MIRO posting succeeds with Payment Block R and dispatches automated variance alert to assigned Buyer.', status: 'Passed' },
      { id: 'P2P-UAT-03', title: '48-Hour Unapproved PR Escalation', expected: 'Workflow escalates pending requisition to substitute approver and logs SLA breach in SWI1 monitoring report.', status: 'Passed' }
    ],
    risks: [
      { risk: 'Approval bottleneck during month-end close', mitigation: 'Configured substitute approver rules and automated 24h/48h reminder escalations.' },
      { risk: 'Resistance from regional buyers used to email orders', mitigation: 'Delivered role-based quick-reference SOPs and ran 2-week hypercare floor support.' }
    ],
    outcomes: [
      'Established 100% digital audit trail for internal and statutory procurement compliance reviews.',
      'Eliminated ₹4.2L/month average late-payment penalties through timely GR-to-invoice reconciliation.',
      'Freed AP specialists from manual line-item matching to focus strictly on high-value exceptions.'
    ],
    skills: ['SAP S/4HANA MM', 'FI-AP Integration', '3-Way Match (MIGO/MIRO)', 'Release Strategy', 'BPMN Swimlanes', 'UAT Test Design', 'RTM']
  },
  o2c: {
    id: 'o2c',
    shortLabel: 'O2C',
    badge: 'SD / FI / CRM • Order-to-Cash',
    title: 'O2C Exception & Credit Block Management',
    subtitle: 'Proactive SAP Credit Management visibility connecting CRM Sales Orders, Credit Control, and Warehouse fulfillment.',
    overview: [
      { label: 'Industry', value: 'B2B Distribution & Manufacturing' },
      { label: 'Role', value: 'ERP/CRM Business Analyst' },
      { label: 'Duration & Method', value: '12 Weeks • Agile Scrum (6 Sprints)' },
      { label: 'SAP Landscape', value: 'S/4HANA SD, FSCM Credit, CRM API' }
    ],
    scenario: 'Sales reps frequently lost customer trust because high-value orders entered via CRM were silently placed on credit hold inside SAP SD without notifying either the rep or the warehouse, inflating fulfillment delays and DSO.',
    challenges: [
      'CRM displayed orders as "Submitted" even when SAP SD silently locked them under static credit hold.',
      'Warehouse pick-pack teams discovered missing orders only after urgent customer escalations.',
      'Credit Analysts worked through flat, unsorted VKM3 queues without visibility into customer tier or delivery SLA.',
      'Manual back-and-forth emails between Sales and Credit Control averaged 38 hours per release decision.'
    ],
    kpis: [
      { label: 'Release Turnaround', value: '-70%', note: 'From 38 hrs to 11 hrs' },
      { label: 'Silent Holds', value: '0%', note: '15-min automated alert' },
      { label: 'DSO Reduction', value: '-6.5 days', note: 'Faster AR follow-up' },
      { label: 'On-Time Dispatch', value: '96.2%', note: 'Improved pick-pack flow' }
    ],
    architecture: {
      summary: 'Real-time event-driven credit check linking CRM order capture directly with SAP FSCM exposure calculations, notification APIs, and warehouse release queues.',
      flow: [
        { step: '1', system: 'CRM Sales Order', detail: 'Order captured & synced to SAP SD (VA01)' },
        { step: '2', system: 'FSCM Credit Engine', detail: 'Calculates open orders, deliveries & open AR' },
        { step: '3', system: 'REST / IDoc Alerting', detail: 'Pushes hold status to CRM & Credit worklist' },
        { step: '4', system: 'SD Delivery (VL01N)', detail: 'Auto-releases approved orders to Warehouse' }
      ]
    },
    matrix: [
      { phase: '1. Discover', activity: 'Gap Analysis: CRM vs. SAP Credit', object: 'UKM_CASE / VA01 / VKM3', owner: 'BA & Credit Manager', deliverable: 'Gap Analysis Matrix', exit: 'Rulebook Agreed' },
      { phase: '2. Design', activity: 'Dynamic Credit Exposure Logic', object: 'FSCM Credit Mgmt', owner: 'SD/FI & BA', deliverable: 'Agile Backlog & Epics', exit: 'Sprint Ready' },
      { phase: '3. Build', activity: 'Automated Alert & Worklist UI', object: 'Fiori / IDoc / REST', owner: 'Tech Team & BA', deliverable: 'Notification Spec', exit: 'QA Verified' },
      { phase: '4. Test', activity: 'End-to-End Credit Override UAT', object: 'VA02 / VL01N / VF01', owner: 'Sales & Credit Team', deliverable: 'RTM & Test Results', exit: 'UAT Sign-Off' },
      { phase: '5. Deploy', activity: 'Rollout & SLA Dashboarding', object: 'UKM_MY_DCDS', owner: 'Project Team', deliverable: 'Training Deck & Playbook', exit: 'Go-Live Stable' }
    ],
    asIs: [
      'Sales Rep creates Sales Order from CRM; SAP silently applies a credit block.',
      'Warehouse team cannot see the order in delivery queues.',
      'Customer calls Sales demanding delivery status days later.',
      'Sales Rep sends ad-hoc emails to Credit Control requesting manual release.'
    ],
    toBe: [
      'Sales Order creation triggers real-time FSCM exposure check (Open Orders + Deliveries + Open AR).',
      'Orders exceeding credit limits trigger an automated alert within 15 minutes to Sales Rep and Credit Analyst.',
      'Credit Control monitors a prioritized worklist sorted by customer tier and delivery SLA.',
      'Once released, order automatically flows into Warehouse delivery creation (VL01N) with zero manual handoff.'
    ],
    artifactTitle: 'Sample Agile User Stories (Jira Format)',
    artifactContent: `
      <div class="space-y-3 text-sm">
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
          <div class="font-semibold text-sap">US-101: Real-Time Credit Block Alerting</div>
          <p class="text-slate-600 mt-1"><strong>As a</strong> Sales Rep, <strong>I want</strong> an automated email/CRM notification within 15 minutes whenever my order hits a credit block, <strong>so that</strong> I can proactively coordinate with the customer and Credit Control.</p>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
          <div class="font-semibold text-sap">US-102: 24-Hour Escalation Workflow</div>
          <p class="text-slate-600 mt-1"><strong>As a</strong> Credit Manager, <strong>I want</strong> blocked orders unreviewed for &gt;24 hours to escalate to my worklist automatically, <strong>so that</strong> SLA breaches on Tier-1 accounts are prevented.</p>
        </div>
      </div>`,
    uatHighlights: [
      { id: 'O2C-UAT-01', title: 'Credit Exposure Threshold Breach', expected: 'CRM order exceeding limit creates UKM_CASE immediately and updates order status tag in CRM within 15 minutes.', status: 'Passed' },
      { id: 'O2C-UAT-02', title: 'Tier-1 Priority Worklist Sorting', expected: 'Strategic accounts appear at top of Credit Analyst Fiori worklist with remaining delivery SLA countdown.', status: 'Passed' },
      { id: 'O2C-UAT-03', title: 'Instant Post-Release Delivery Handoff', expected: 'Credit release clears block flag and makes order immediately eligible for VL01N warehouse picking without re-save.', status: 'Passed' }
    ],
    risks: [
      { risk: 'Stale AR data skewing real-time credit checks', mitigation: 'Scheduled intraday FI bank-statement reconciliation sync before peak order cutoffs.' },
      { risk: 'Alert fatigue for Sales Reps on repeat partial blocks', mitigation: 'Added alert deduplication so only status transitions trigger CRM/email notifications.' }
    ],
    outcomes: [
      'Restored sales-to-customer transparency with zero uncommunicated credit holds across regions.',
      'Aligned Credit Control and Warehouse teams around a single prioritized SLA worklist.',
      'Shortened cash conversion cycles by embedding proactive AR collection triggers directly inside O2C.'
    ],
    skills: ['SAP SD / FSCM Credit', 'CRM-to-ERP Sync', 'Order-to-Cash (O2C)', 'Agile User Stories', 'Gap Analysis', 'RTM', 'SLA Workflows']
  },
  sf: {
    id: 'sf',
    shortLabel: 'SuccessFactors',
    badge: 'Cloud HCM • SuccessFactors',
    title: 'SAP SuccessFactors Employee Onboarding Workflow',
    subtitle: 'Cross-departmental orchestration across HR, IT, and Facilities eliminating Day-1 provisioning delays.',
    overview: [
      { label: 'Industry', value: 'IT Consulting Services' },
      { label: 'Role', value: 'Cloud HCM Business Analyst' },
      { label: 'Duration & Method', value: '10 Weeks • Agile (2-Week Sprints)' },
      { label: 'SAP Landscape', value: 'SuccessFactors RCM, ONB 2.0, ITSM API' }
    ],
    scenario: 'New hires at a growing IT consulting firm waited an average of 7 days after joining for laptops, email IDs, and system credentials because HR, IT, and Admin coordinated manually over email chains.',
    challenges: [
      'HR notified IT and Facilities only 24–48 hours before start date, leaving insufficient time for hardware imaging.',
      'Incomplete candidate details (role code, location, reporting manager) triggered repeated email clarifications.',
      'No consolidated Day-1 readiness tracker existed for HR leadership across multiple onboarding cohorts.',
      'Delayed credential provisioning reduced billable utilization and lowered early new-hire engagement.'
    ],
    kpis: [
      { label: 'Day-1 Readiness', value: '99%', note: 'Up from 42% baseline' },
      { label: 'Provisioning Wait', value: '0 days', note: 'Completed pre-joining' },
      { label: 'HR Admin Effort', value: '-55%', note: 'Automated checklists' },
      { label: 'New Hire CSAT', value: '4.8/5', note: 'Pre-boarding portal' }
    ],
    architecture: {
      summary: 'Automated event orchestration triggered on offer acceptance, fanning out structured OData/REST tasks to IT, Admin, and Hiring Managers in parallel.',
      flow: [
        { step: '1', system: 'Recruiting (RCM)', detail: 'Signed offer auto-initiates ONB 2.0 (T-30 days)' },
        { step: '2', system: 'Pre-Boarding Portal', detail: 'Candidate uploads tax, ID & bank documents' },
        { step: '3', system: 'OData API Orchestrator', detail: 'Fires parallel tasks to ITSM, AD & Admin' },
        { step: '4', system: 'ONB 2.0 Dashboard', detail: 'Tracks readiness & alerts blockers at T-48 hrs' }
      ]
    },
    matrix: [
      { phase: '1. Discover', activity: 'Stakeholder RACI & Handoff Audit', object: 'RCM → ONB 2.0', owner: 'BA & HR Ops', deliverable: 'RACI Matrix', exit: 'Roles Locked' },
      { phase: '2. Design', activity: 'Pre-boarding & API Payload Spec', object: 'OData API / ITSM', owner: 'Integration Arch & BA', deliverable: 'Sequence Diagram', exit: 'API Spec Approved' },
      { phase: '3. Build', activity: 'Task Checklists & Alerts Setup', object: 'ONB 2.0 Dashboard', owner: 'SF Consultant', deliverable: '2-Sprint Backlog', exit: 'SIT Passed' },
      { phase: '4. Test', activity: 'Parallel Provisioning UAT', object: 'AD / Email / Badge', owner: 'HR, IT & Admin', deliverable: 'UAT Script Pack', exit: '100% Pass' },
      { phase: '5. Deploy', activity: 'Go-Live & Readiness Tracking', object: 'SF Reporting', owner: 'HR Operations', deliverable: 'Readiness Dashboard', exit: 'Live Adoption' }
    ],
    asIs: [
      'HR sends offer letter and collects signed PDFs over email.',
      '1–2 days before joining, HR manually emails IT and Admin for laptop and badge setup.',
      'IT lacks role/location details, causing back-and-forth clarifications.',
      'New hire spends Week 1 waiting for credentials and workspace assignment.'
    ],
    toBe: [
      'Signed offer in Recruiting auto-triggers SuccessFactors Onboarding 2.0 thirty days prior to start date.',
      'Candidate completes personal data, tax forms, and ID uploads via self-service pre-boarding portal.',
      'HR Ops validation fires parallel API payloads to IT (laptop/AD/email), Admin (badge/desk), and Manager (buddy/plan).',
      'Readiness dashboard flags any incomplete task 48 hours before Day 1.'
    ],
    artifactTitle: 'Cross-Functional RACI & API Trigger',
    artifactContent: `
      <div class="overflow-x-auto text-sm">
        <table class="w-full border border-slate-200 rounded-lg overflow-hidden">
          <thead class="bg-slate-100 text-slate-700">
            <tr><th class="p-2.5 text-left">Onboarding Task</th><th class="p-2.5">HR Ops</th><th class="p-2.5">IT Desk</th><th class="p-2.5">Admin</th><th class="p-2.5">Manager</th></tr>
          </thead>
          <tbody class="divide-y divide-slate-200 text-center">
            <tr><td class="p-2.5 text-left font-medium">Document Verification</td><td>R / A</td><td>I</td><td>I</td><td>I</td></tr>
            <tr><td class="p-2.5 text-left font-medium">Laptop &amp; AD Account</td><td>C</td><td>R / A</td><td>I</td><td>I</td></tr>
            <tr><td class="p-2.5 text-left font-medium">ID Badge &amp; Seating</td><td>I</td><td>I</td><td>R / A</td><td>C</td></tr>
            <tr><td class="p-2.5 text-left font-medium">Buddy &amp; Week-1 Plan</td><td>I</td><td>I</td><td>I</td><td>R / A</td></tr>
          </tbody>
        </table>
      </div>`,
    uatHighlights: [
      { id: 'SF-UAT-01', title: 'Offer-to-ONB Auto Trigger', expected: 'Accepted offer in RCM spawns ONB 2.0 record with pre-mapped cost center, location, and hiring manager.', status: 'Passed' },
      { id: 'SF-UAT-02', title: 'Parallel ITSM & Facilities Dispatch', expected: 'HR verification triggers simultaneous IT laptop ticket and Admin badge task via OData payload with zero missing fields.', status: 'Passed' },
      { id: 'SF-UAT-03', title: 'Offer Decline / No-Show Rollback', expected: 'Cancelling an onboarding candidate automatically sends revoke payloads to IT to reclaim hardware and disable AD ID.', status: 'Passed' }
    ],
    risks: [
      { risk: 'Last-minute start date changes breaking scheduled tasks', mitigation: 'Built dynamic due-date recalculation rules synced to the revised DOJ field.' },
      { risk: 'Incomplete candidate PII delaying background checks', mitigation: 'Added mandatory field validation and automated SMS/email nudges in pre-boarding portal.' }
    ],
    outcomes: [
      'Enabled productive Day-1 project onboarding with laptops, email, and badge ready upon arrival.',
      'Removed manual cross-team email handoffs and duplicate spreadsheet tracking across HR, IT, and Admin.',
      'Improved hiring manager accountability via clear automated buddy-assignment and Week-1 plan checklists.'
    ],
    skills: ['SuccessFactors ONB 2.0', 'RACI Modeling', 'OData / REST APIs', 'HR-IT Orchestration', 'Sprint Planning', 'Change Management']
  },
  inv: {
    id: 'inv',
    shortLabel: 'Inventory KPI',
    badge: 'MM / Analytics • Supply Chain KPI',
    title: 'Inventory Replenishment & KPI Analytics Dashboard',
    subtitle: 'Data-driven Reorder Point (ROP) automation paired with executive stockout, aging, and fill-rate reporting.',
    overview: [
      { label: 'Industry', value: 'Regional Wholesale Distribution' },
      { label: 'Role', value: 'SAP MM & Analytics Business Analyst' },
      { label: 'Duration & Method', value: '8 Weeks • Iterative Delivery' },
      { label: 'SAP Landscape', value: 'SAP MM (MARD/MSEG), SQL, Power BI' }
    ],
    scenario: 'A regional distributor experienced frequent stockouts on high-velocity Class-A SKUs while accumulating dead stock on slow-moving items because planners relied on weekly manual Excel scans.',
    challenges: [
      'Weekly spreadsheet snapshots left planners blind to intraday spikes on high-velocity Class-A items.',
      'Order quantities were estimated heuristically rather than tied to actual lead-time demand and safety stock.',
      'Slow-moving inventory aged past 90 days unnoticed, locking up significant warehouse space and working capital.',
      'Executives lacked plant- and SKU-level fill-rate visibility until delayed monthly finance review decks.'
    ],
    kpis: [
      { label: 'Stockout Rate', value: '-48%', note: 'Fast-moving Class A' },
      { label: 'Dead Stock Aging', value: '-32%', note: '90+ day alert rule' },
      { label: 'Order Fill Rate', value: '97.4%', note: 'Up from 86.1%' },
      { label: 'Planning Time', value: '-10 hrs/wk', note: 'Daily batch automation' }
    ],
    architecture: {
      summary: 'Automated nightly data pipeline extracting live SAP MM inventory and consumption movements into SQL staging models powering exception alerts and Power BI dashboards.',
      flow: [
        { step: '1', system: 'SAP MM Tables', detail: 'Daily extract of MARD, MARC, MSEG & open POs' },
        { step: '2', system: 'SQL / ETL Engine', detail: 'Computes ABC class, velocity & aging buckets' },
        { step: '3', system: 'ROP Exception Engine', detail: 'Flags stock < MINBE & suggests PR quantities' },
        { step: '4', system: 'Power BI Dashboard', detail: 'Plant, warehouse & ABC executive slicers' }
      ]
    },
    matrix: [
      { phase: '1. Discover', activity: 'SKU Consumption & ABC Analysis', object: 'MARD / MSEG / SQL', owner: 'BA & Supply Lead', deliverable: 'Baseline KPI Report', exit: 'Thresholds Set' },
      { phase: '2. Design', activity: 'ROP & Safety Stock Formula Spec', object: 'MD01 / MARC-MINBE', owner: 'MM / BA', deliverable: 'Functional Spec', exit: 'Formula Validated' },
      { phase: '3. Build', activity: 'Automated PR Alert & BI Model', object: 'Power BI / SQL / ETL', owner: 'BI Dev & BA', deliverable: 'KPI Wireframe & Model', exit: 'Data Reconciled' },
      { phase: '4. Test', activity: 'Accuracy Check vs. ERP Tables', object: 'MB52 / MMBE', owner: 'Planners & QA', deliverable: 'Validation Log (±0.1%)', exit: 'Sign-Off' },
      { phase: '5. Deploy', activity: 'Daily Batch & Exec Rollout', object: 'Job Scheduler', owner: 'Analytics Team', deliverable: 'Executive Dashboard', exit: 'Active Use' }
    ],
    asIs: [
      'Planner exports raw stock tables to Excel once a week and scans visually.',
      'Order quantities are guessed manually based on recent memory.',
      'Slow-moving inventory sits unnoticed for months tying up working capital.',
      'Leadership only sees stockouts during delayed monthly finance reviews.'
    ],
    toBe: [
      'Daily automated extract pulls unrestricted stock, open POs, and consumption history.',
      'Analytics engine calculates ABC classification, Turnover, Aging Buckets (0–30, 31–90, >90 days), and ROP.',
      'Stock < ROP auto-generates recommended PR quantity; Aging >90 days flags slow-mover markdown review.',
      'Executive dashboard refreshes daily with Plant, Warehouse, and ABC slicers.'
    ],
    artifactTitle: 'Replenishment Formula & KPI Logic',
    artifactContent: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div class="font-semibold text-slate-800 mb-1.5">Reorder Point (ROP) Formula</div>
          <code class="block bg-slate-900 text-sky-300 p-2.5 rounded text-xs">ROP = (Avg Daily Demand × Lead Time) + Safety Stock</code>
          <p class="text-slate-600 mt-2 text-xs">Flagged automatically when Unrestricted Stock (MARD-LABST) drops below ROP.</p>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-4">
          <div class="font-semibold text-slate-800 mb-1.5">Core Executive KPIs</div>
          <ul class="space-y-1 text-slate-600 text-xs">
            <li>• <strong>Order Fill Rate:</strong> (Orders Shipped Complete / Total Orders) × 100</li>
            <li>• <strong>Inventory Aging:</strong> 0–30, 31–90, &gt;90 Days zero-movement</li>
            <li>• <strong>Stockout Rate:</strong> Out-of-stock SKUs / Total Active SKUs</li>
          </ul>
        </div>
      </div>`,
    uatHighlights: [
      { id: 'INV-UAT-01', title: 'Stock Balance Reconciliation vs. MB52', expected: 'Automated Power BI unrestricted stock totals match live SAP MB52 extract within ±0.1% variance across all plants.', status: 'Passed' },
      { id: 'INV-UAT-02', title: 'Class-A ROP Alert Triggering', expected: 'SKUs dropping below configured MINBE threshold generate daily replenishment alert including open PO transit qty.', status: 'Passed' },
      { id: 'INV-UAT-03', title: '90+ Day Aging Bucket Classification', expected: 'Zero-movement SKUs older than 90 days surface accurately under slow-mover markdown review view.', status: 'Passed' }
    ],
    risks: [
      { risk: 'Seasonal demand spikes distorting trailing averages', mitigation: 'Excluded promotional outliers and introduced planner-editable seasonality multipliers.' },
      { risk: 'Inconsistent material master lead times in MARC', mitigation: 'Ran a pre-go-live data cleansing audit aligning vendor PO lead times with actual receipt logs.' }
    ],
    outcomes: [
      'Shifted supply planners from reactive weekly Excel reviews to proactive daily exception management.',
      'Improved working capital visibility by exposing slow-moving and aging SKUs early enough for markdowns.',
      'Gave executive leadership real-time self-service visibility into plant-level service levels and fill rates.'
    ],
    skills: ['SAP MM Inventory', 'SQL & Data Modeling', 'Power BI / KPI Design', 'ABC Classification', 'Safety Stock / ROP', 'Requirements Specs']
  }
};

// ============================================================
// Flagship S/4HANA MDG Case Study Data & Interactivity
// ============================================================

const MDG_BRD_DATA = [
  {
    id: 'BR-01',
    category: 'Data Quality',
    desc: 'Enforce mandatory field checks (Tax ID/GSTIN, Legal Name, Address, Payment Terms) before record creation.',
    priority: 'High',
    owner: 'Master Data Governance Lead',
    object: 'BUT000 / DFKKBPTAXNUM / BRF+',
    acceptance: 'Change Request submission is blocked whenever any mandatory attribute fails completeness or GSTIN 15-character regex checks.'
  },
  {
    id: 'BR-02',
    category: 'Deduplication',
    desc: 'Fuzzy-matching logic (Name + City + Tax ID ≥ 85% similarity) flags duplicates prior to approval.',
    priority: 'High',
    owner: 'Data Quality Steward',
    object: 'MDG Duplicate Check / BRF+',
    acceptance: 'Exact Tax ID match auto-blocks at 100%; fuzzy match ≥ 85% routes to Data Steward side-by-side merge/reject review.'
  },
  {
    id: 'BR-03',
    category: 'Governance',
    desc: 'Bank detail changes route through dual-approval workflow (Procurement + Finance) with full audit log.',
    priority: 'High',
    owner: 'Finance Controller & Internal Audit',
    object: 'LFBK / BNKA / Workflow',
    acceptance: 'No user can self-approve a bank edit; sequential sign-off logs timestamp, user ID, and old/new values for SOX compliance.'
  },
  {
    id: 'BR-04',
    category: 'Mapping',
    desc: 'Legacy Customer/Vendor codes map 1:1 to unified S/4HANA Business Partner (BP) IDs via CVI.',
    priority: 'High',
    owner: 'Data Migration Architect',
    object: 'KNA1 / LFA1 / CVI_LINK',
    acceptance: 'Every legacy entity resolves to a unique BP ID; dual-role Customer/Vendor entities share one golden BP record.'
  },
  {
    id: 'BR-05',
    category: 'Replication',
    desc: 'Approved golden records replicate from MDG Hub to S/4HANA and CRM via DRF / IDoc / SOAP.',
    priority: 'Medium',
    owner: 'Integration / Basis Team',
    object: 'DRFOUT / WE02 / SOAP API',
    acceptance: 'Target ERP & CRM reflect approved BP updates within 60 seconds with IDoc status 53 and automated retry alert on failure.'
  },
  {
    id: 'BR-06',
    category: 'Material FI',
    desc: 'Require Valuation Class, Price Control, and Profit Center before activating finished/raw materials.',
    priority: 'High',
    owner: 'MM & CO Functional Leads',
    object: 'MARA / MARC / MBEW',
    acceptance: 'BRF+ validation blocks activation when MBEW-BKLAS is missing or incompatible with Material Type (ROH/FERT/HAWA).'
  },
  {
    id: 'BR-07',
    category: 'Cutover',
    desc: 'Execute 3 full LTMC mock loads with automated record-count and balance reconciliation prior to go-live.',
    priority: 'Medium',
    owner: 'Cutover Manager & QA Lead',
    object: 'LTMC / Staging Tables',
    acceptance: 'Mock load 3 achieves 100% key reconciliation across all 3 legacy ERPs and completes inside the approved weekend window.'
  },
  {
    id: 'BR-08',
    category: 'Reporting',
    desc: 'Provide weekly Data Quality KPI scorecard tracking CR cycle time, rejection reasons, and SLA breaches.',
    priority: 'Low',
    owner: 'MDG Analytics & PMO',
    object: 'MDG CR Analytics / Fiori',
    acceptance: 'Stewards and leadership can filter aging CRs, top BRF+ error rules, and SLA compliance by region and master data domain.'
  }
];

let activeBrdPriority = 'All';
let expandedBrdId = null;

function priorityBadgeClass(priority) {
  if (priority === 'High') return 'bg-rose-50 text-rose-700 border border-rose-200/70';
  if (priority === 'Medium') return 'bg-amber-50 text-amber-700 border border-amber-200/70';
  return 'bg-slate-100 text-slate-600 border border-slate-200';
}

function renderBRDRows() {
  const tbody = document.getElementById('brd-tbody');
  const countEl = document.getElementById('brd-count');
  const searchInput = document.getElementById('brd-search');
  if (!tbody) return;

  const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
  const filtered = MDG_BRD_DATA.filter(req => {
    const matchPriority = activeBrdPriority === 'All' || req.priority === activeBrdPriority;
    const hay = `${req.id} ${req.category} ${req.desc} ${req.owner} ${req.object} ${req.acceptance}`.toLowerCase();
    const matchQuery = !query || hay.includes(query);
    return matchPriority && matchQuery;
  });

  if (countEl) {
    countEl.textContent = `Showing ${filtered.length} of ${MDG_BRD_DATA.length}`;
  }

  if (!filtered.length) {
    tbody.innerHTML = `<tr><td colspan="5" class="px-4 py-8 text-center text-xs text-slate-500">No requirements match your current filter. Try clearing the search or choosing "All".</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(req => {
    const isExpanded = expandedBrdId === req.id;
    return `
      <tr onclick="toggleBrdDetail('${req.id}')" class="cursor-pointer hover:bg-blue-50/50 transition-colors duration-150 ${isExpanded ? 'bg-blue-50/60' : ''}">
        <td class="px-4 py-3 font-mono text-xs font-bold text-sap whitespace-nowrap">${req.id}</td>
        <td class="px-4 py-3 font-semibold text-slate-700 whitespace-nowrap">${req.category}</td>
        <td class="px-4 py-3 text-slate-600">${req.desc}</td>
        <td class="px-4 py-3 whitespace-nowrap"><span class="px-2.5 py-0.5 rounded-full text-xs font-semibold ${priorityBadgeClass(req.priority)}">${req.priority}</span></td>
        <td class="px-4 py-3 text-right whitespace-nowrap">
          <span class="inline-flex items-center justify-center w-6 h-6 rounded-md border border-slate-200 bg-white text-slate-500 text-xs font-bold">${isExpanded ? '−' : '+'}</span>
        </td>
      </tr>
      ${isExpanded ? `
        <tr class="brd-detail-row">
          <td colspan="5" class="px-4 py-3.5 border-t border-blue-100">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div>
                <div class="font-bold uppercase tracking-wider text-slate-400 text-[10px]">Owning Stakeholder</div>
                <div class="font-semibold text-navy mt-0.5">${req.owner}</div>
              </div>
              <div>
                <div class="font-bold uppercase tracking-wider text-slate-400 text-[10px]">Linked SAP / MDG Object</div>
                <div class="font-mono font-semibold text-sap mt-0.5">${req.object}</div>
              </div>
              <div>
                <div class="font-bold uppercase tracking-wider text-slate-400 text-[10px]">Acceptance Criteria</div>
                <div class="text-slate-600 mt-0.5 leading-relaxed">${req.acceptance}</div>
              </div>
            </div>
          </td>
        </tr>
      ` : ''}
    `;
  }).join('');
}

function toggleBrdDetail(reqId) {
  expandedBrdId = expandedBrdId === reqId ? null : reqId;
  renderBRDRows();
}

function initBRDFilters() {
  const filterBtns = document.querySelectorAll('.brd-filter-btn');
  const searchInput = document.getElementById('brd-search');
  if (!document.getElementById('brd-tbody')) return;

  renderBRDRows();

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.className = 'brd-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold border bg-white text-slate-600 border-slate-200 hover:border-sap/50 hover:text-sap active:scale-95 transition-all duration-200';
      });
      btn.className = 'brd-filter-btn px-3 py-1.5 rounded-xl text-xs font-semibold border bg-sap text-white border-sap shadow-sm active:scale-95 transition-all duration-200';
      activeBrdPriority = btn.getAttribute('data-filter');
      renderBRDRows();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', renderBRDRows);
  }
}

// ============================================================
// Interactive MDG Governance Workflow Explorer
// ============================================================

const MDG_WORKFLOW_DATA = {
  asis: {
    summary: '<strong>Legacy As-Is (3 Siloed ERPs):</strong> Avg Cycle Time <span class="font-bold text-amber-700">5.5 business days</span> • Duplicate Rate <span class="font-bold text-rose-700">18.4%</span> • Audit Trail <span class="font-bold text-slate-800">Fragmented emails</span>',
    steps: [
      {
        step: '1',
        short: 'Email Request',
        title: 'Ad-Hoc Spreadsheet / Email Request',
        sla: '1–2 days wait',
        role: 'Regional Sales / Buyer',
        tcode: 'Outlook / Excel Template',
        summary: 'Business users collect vendor or customer details in local spreadsheets and email regional IT queues with inconsistent field formats.',
        checks: ['No mandatory GSTIN or bank checksum validation', 'Missing standardized naming conventions', 'No attachment checklist for tax certificates'],
        exception: 'IT manually replies asking for missing fields—often triggering 2–3 days of email ping-pong.',
        output: 'Unstructured ticket logged separately in ERP-A, ERP-B, or ERP-C.'
      },
      {
        step: '2',
        short: 'Manual Entry',
        title: 'Direct Manual Creation in Local ERP',
        sla: '1–2 days manual',
        role: 'Regional IT / Master Data Clerk',
        tcode: 'XK01 / XD01 / MM01',
        summary: 'Clerk keys records directly into the local legacy ERP without cross-system duplicate lookup or centralized governance rules.',
        checks: ['Visual-only search inside one ERP instance', 'Free-text payment terms and reconciliation account selection', 'No visibility into sibling company records'],
        exception: 'Duplicate Vendor/Customer IDs are silently created under slight spelling variations.',
        output: 'Isolated local record with mismatched code ranges across regions.'
      },
      {
        step: '3',
        short: 'No Central Check',
        title: 'Delayed CRM & Finance Discovery',
        sla: '1–2 days lag',
        role: 'Finance / Sales Operations',
        tcode: 'Batch Flat Files / Manual CSV',
        summary: 'Downstream CRM and Finance teams rely on overnight flat files or manual imports that frequently fail due to missing mandatory views.',
        checks: ['No real-time status feedback to requestor', 'Manual reconciliation between billing and FI ledgers', 'Inconsistent bank account change tracking'],
        exception: 'Invoices bounce or orders stall due to missing tax/valuation class attributes.',
        output: 'Heavy month-end reconciliation and fragmented executive reporting.'
      },
      {
        step: '4',
        short: 'Audit Rework',
        title: 'Reactive Month-End Cleansing',
        sla: '3+ days / month',
        role: 'Corporate Finance & Audit',
        tcode: 'Excel VLOOKUP / Manual Merge',
        summary: 'Analysts spend days merging duplicate vendor spend, correcting payment terms, and gathering email proofs for statutory audits.',
        checks: ['Manual duplicate spend aggregation', 'Retroactive approval evidence hunting', 'Frequent vendor master blocking after incidents'],
        exception: 'Duplicate payments and misclassified vendor spend impact working capital.',
        output: 'Recurring clean-up cycle with no preventive gate at creation.'
      }
    ]
  },
  tobe: {
    summary: '<strong>Target To-Be (SAP MDG Hub):</strong> Avg Cycle Time <span class="font-bold text-sap">&lt; 4 hours</span> • Duplicate Rate <span class="font-bold text-emerald-700">0.8%</span> • Replication <span class="font-bold text-emerald-700">&lt; 60 sec SLA</span>',
    steps: [
      {
        step: '1',
        short: 'CR Creation',
        title: 'Standardized Change Request (CR)',
        sla: '~5 mins intake',
        role: 'Business Requestor',
        tcode: 'MDG Portal (NWBC / Fiori)',
        summary: 'Requestor submits a single guided Change Request capturing core BP/Material attributes, supporting tax/bank documents, and required org views.',
        checks: ['Dynamic UI hides irrelevant fields by BP role', 'Mandatory supporting PDF attachment gate', 'Unique CR tracking ID issued immediately'],
        exception: 'Incomplete forms cannot advance and highlight exact missing fields inline.',
        output: 'Structured CR entered into SAP MDG staging area.'
      },
      {
        step: '2',
        short: 'BRF+ Check',
        title: 'Automated BRF+ & Fuzzy Dedup Gate',
        sla: 'Real-time (< 3 sec)',
        role: 'BRF+ Rules Engine',
        tcode: 'USMD_RULE / HANA Search',
        summary: 'Automated rule engine validates tax ID format, mandatory FI/MM views, and executes fuzzy duplicate scoring across existing golden records.',
        checks: ['15-character GSTIN regex + checksum verification', 'Fuzzy match (Name + City + Tax ID ≥ 85% threshold)', 'Material Type ↔ Valuation Class consistency rule'],
        exception: 'Exact Tax ID match auto-blocks CR; 85–99% fuzzy match flags Steward duplicate review.',
        output: 'Validated CR payload routed dynamically based on change risk.'
      },
      {
        step: '3',
        short: 'Steward Review',
        title: 'Data Steward Enrichment & Merge Check',
        sla: '1–2 hrs SLA',
        role: 'Central Data Steward',
        tcode: 'MDG_BS_BP_CR / My Inbox',
        summary: 'Data Steward enriches corporate classifications, reconciles potential fuzzy matches, and verifies naming standards and CVI role grouping.',
        checks: ['Side-by-side comparison of flagged candidate BPs', 'Global payment terms harmonization (22 → 6 codes)', 'Automated 24h reminder if unclaimed'],
        exception: 'Steward sends CR back to requestor with inline reason code if docs are invalid.',
        output: 'Enriched golden-record candidate ready for final authorization.'
      },
      {
        step: '4',
        short: 'Dual Approval',
        title: 'Risk-Based Dual Approval (SOX)',
        sla: '1–2 hrs SLA',
        role: 'Procurement & Finance Controller',
        tcode: 'SWI1 / Rule-Based Workflow',
        summary: 'High-risk edits—especially Vendor Bank Details (LFBK) or Credit/Reconciliation Accounts—automatically trigger sequential dual-approval.',
        checks: ['Segregation of duties blocks self-approval', 'Side-by-side old vs. new attribute diff view', 'Immutable timestamped SOX audit trail'],
        exception: 'Rejection freezes staging data and preserves previous active golden record.',
        output: 'Approved CR activates golden record in MDG active tables.'
      },
      {
        step: '5',
        short: 'DRF Sync',
        title: 'Automated DRF Replication to ERP & CRM',
        sla: '< 60 sec sync',
        role: 'DRF / Integration Framework',
        tcode: 'DRFOUT / WE02 / SRT_MONI',
        summary: 'Data Replication Framework pushes approved golden BP and Material records instantaneously to S/4HANA operational tables and CRM APIs.',
        checks: ['Bi-directional acknowledgement & status 53 log', 'Unified BP ID mirrored across KNA1, LFA1 & CRM', 'Automated Basis alert on any IDoc/SOAP error'],
        exception: 'Failed payload parks in error monitor for one-click replay after fix.',
        output: 'Single source of truth live across ERP, FI, MM, SD & CRM.'
      }
    ]
  }
};

let currentWfMode = 'tobe';
let currentWfStep = 0;
let wfPlayTimer = null;

function stopWorkflowPlay() {
  if (wfPlayTimer) {
    clearInterval(wfPlayTimer);
    wfPlayTimer = null;
  }
  const icon = document.getElementById('wf-play-icon');
  const label = document.getElementById('wf-play-label');
  if (icon) icon.textContent = '▶';
  if (label) label.textContent = 'Play Flow';
}

function toggleWorkflowPlay() {
  if (wfPlayTimer) {
    stopWorkflowPlay();
    return;
  }
  const icon = document.getElementById('wf-play-icon');
  const label = document.getElementById('wf-play-label');
  if (icon) icon.textContent = '⏸';
  if (label) label.textContent = 'Pause';

  const steps = MDG_WORKFLOW_DATA[currentWfMode].steps;
  wfPlayTimer = setInterval(() => {
    currentWfStep = (currentWfStep + 1) % steps.length;
    renderWorkflowExplorer(true);
  }, 2400);
}

function selectWorkflowStep(index) {
  stopWorkflowPlay();
  currentWfStep = index;
  renderWorkflowExplorer(true);
}

function stepWorkflow(delta) {
  stopWorkflowPlay();
  const steps = MDG_WORKFLOW_DATA[currentWfMode].steps;
  currentWfStep = (currentWfStep + delta + steps.length) % steps.length;
  renderWorkflowExplorer(true);
}

function renderWorkflowExplorer(animateInspector = false) {
  const modeData = MDG_WORKFLOW_DATA[currentWfMode];
  const summaryBar = document.getElementById('wf-summary-bar');
  const grid = document.getElementById('wf-nodes-grid');
  const progressBar = document.getElementById('wf-progress-bar');
  const inspector = document.getElementById('wf-inspector');
  if (!grid || !inspector) return;

  const isToBe = currentWfMode === 'tobe';
  const steps = modeData.steps;
  if (currentWfStep >= steps.length) currentWfStep = 0;

  if (summaryBar) {
    summaryBar.className = isToBe
      ? 'mb-5 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-xs bg-blue-50/70 border-blue-200 text-slate-700 transition-all duration-300'
      : 'mb-5 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-xl border text-xs bg-amber-50/70 border-amber-200 text-slate-700 transition-all duration-300';
    summaryBar.innerHTML = `
      <div>${modeData.summary}</div>
      <div class="font-semibold text-slate-600">Stage ${currentWfStep + 1} of ${steps.length}</div>
    `;
  }

  if (progressBar) {
    const pct = Math.round(((currentWfStep + 1) / steps.length) * 100);
    progressBar.style.width = `${pct}%`;
    progressBar.className = `metric-bar-fill transition-[width] duration-700 ease-out h-full rounded-full ${isToBe ? 'bg-sap' : 'bg-amber-500'}`;
  }

  grid.className = isToBe
    ? 'grid grid-cols-1 md:grid-cols-5 gap-3 mb-5 transition-all duration-300'
    : 'grid grid-cols-1 md:grid-cols-4 gap-3 mb-5 transition-all duration-300';

  grid.innerHTML = steps.map((s, idx) => {
    const active = idx === currentWfStep;
    const done = idx < currentWfStep;
    const activeClass = active
      ? (isToBe
        ? 'bg-sky-50/80 border-sap ring-[3px] ring-sap/15 -translate-y-0.5 shadow-[0_10px_24px_-8px_rgba(10,110,209,0.28)]'
        : 'bg-amber-50/90 border-amber-500 ring-[3px] ring-amber-500/15 -translate-y-0.5 shadow-[0_10px_24px_-8px_rgba(217,119,6,0.26)]')
      : 'bg-white border-slate-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md';
    const badgeColor = active || done
      ? (isToBe ? 'bg-sap text-white' : 'bg-amber-500 text-white')
      : 'bg-slate-100 text-slate-600';
    return `
      <button type="button" onclick="selectWorkflowStep(${idx})" class="wf-node text-left rounded-2xl border p-3.5 cursor-pointer transition-all duration-300 active:scale-95 ${activeClass}">
        <div class="flex items-center justify-between gap-2 mb-1.5">
          <span class="w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${badgeColor}">${done ? '✓' : s.step}</span>
          <span class="text-[10px] font-bold uppercase tracking-wider ${active ? (isToBe ? 'text-sap' : 'text-amber-700') : 'text-slate-400'}">${s.sla}</span>
        </div>
        <div class="text-xs sm:text-sm font-bold text-navy">${s.short}</div>
        <div class="text-[11px] text-slate-500 mt-0.5 truncate">${s.role}</div>
      </button>
    `;
  }).join('');

  const s = steps[currentWfStep];
  const updateContent = () => {
    inspector.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
        <div>
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${isToBe ? 'bg-blue-50 text-sap' : 'bg-amber-50 text-amber-700'}">Stage ${s.step} • ${isToBe ? 'SAP MDG To-Be' : 'Legacy As-Is'}</span>
            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600">${s.sla}</span>
            <span class="font-mono text-[11px] font-semibold text-slate-500 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">${s.tcode}</span>
          </div>
          <h4 class="text-base sm:text-lg font-extrabold text-navy mt-2">${s.title}</h4>
        </div>
        <div class="flex items-center gap-1.5 shrink-0">
          <button type="button" onclick="stepWorkflow(-1)" class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition">← Prev</button>
          <button type="button" onclick="stepWorkflow(1)" class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition">Next →</button>
        </div>
      </div>
      <p class="text-sm text-slate-600 leading-relaxed mb-4">${s.summary}</p>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5">
          <div class="font-bold uppercase tracking-wider text-slate-700 text-[10px] mb-1.5">${isToBe ? 'Checks &amp; Validations' : 'Current Gaps'}</div>
          <ul class="space-y-1.5 text-slate-600">
            ${s.checks.map(c => `<li class="flex items-start gap-1.5"><span class="${isToBe ? 'text-sap' : 'text-amber-600'} font-bold">•</span><span>${c}</span></li>`).join('')}
          </ul>
        </div>
        <div class="bg-rose-50/50 border border-rose-100 rounded-xl p-3.5">
          <div class="font-bold uppercase tracking-wider text-rose-700 text-[10px] mb-1.5">Exception / Failure Path</div>
          <p class="text-slate-700 leading-relaxed">${s.exception}</p>
        </div>
        <div class="bg-emerald-50/50 border border-emerald-100 rounded-xl p-3.5">
          <div class="font-bold uppercase tracking-wider text-emerald-700 text-[10px] mb-1.5">Stage Output &amp; Owner</div>
          <p class="text-slate-700 leading-relaxed mb-2">${s.output}</p>
          <div class="text-[11px] font-semibold text-navy">Owner: <span class="text-slate-600 font-medium">${s.role}</span></div>
        </div>
      </div>
    `;
  };

  if (animateInspector) {
    inspector.classList.add('opacity-0', 'translate-y-2');
    setTimeout(() => {
      updateContent();
      requestAnimationFrame(() => inspector.classList.remove('opacity-0', 'translate-y-2'));
    }, 120);
  } else {
    updateContent();
  }
}

// Process Flow Toggle (index.html)
function setProcessView(view) {
  stopWorkflowPlay();
  currentWfMode = view === 'asis' ? 'asis' : 'tobe';
  currentWfStep = 0;

  const asIsBtn = document.getElementById('btn-asis');
  const toBeBtn = document.getElementById('btn-tobe');
  if (asIsBtn && toBeBtn) {
    const base = 'px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold active:scale-95 transition-all duration-200';
    if (currentWfMode === 'asis') {
      asIsBtn.className = `${base} bg-amber-500 text-white shadow-sm`;
      toBeBtn.className = `${base} text-slate-600 hover:bg-slate-100`;
    } else {
      toBeBtn.className = `${base} bg-sap text-white shadow-sm`;
      asIsBtn.className = `${base} text-slate-600 hover:bg-slate-100`;
    }
  }
  renderWorkflowExplorer(true);
}

// ============================================================
// BRF+ Fuzzy Match Deduplication Simulator
// ============================================================

const GOLDEN_BP_REGISTRY = [
  { bpId: 'BP-10004821', name: 'Bharat Industrial Supplies Pvt Ltd', city: 'Kolkata', taxId: '19AABCB1234F1Z5', role: 'FLVN00 (Vendor)' },
  { bpId: 'BP-10005109', name: 'Apex Precision Logistics LLP', city: 'Mumbai', taxId: '27AAECA7788K1Z2', role: 'FLCU00 (Customer)' },
  { bpId: 'BP-10006340', name: 'Deccan Packaging Systems Pvt Ltd', city: 'Hyderabad', taxId: '36AABCD9012M1Z9', role: 'Dual (Cust + Vend)' }
];

function normalizeLegalName(str) {
  return str
    .toLowerCase()
    .replace(/\b(private|pvt|limited|ltd|llp|inc|corp|co)\b\.?/g, '')
    .replace(/[^a-z0-9]/g, '');
}

function normalizedLevenshtein(a, b, isLegalName = false) {
  const s1 = isLegalName ? normalizeLegalName(a) : a.toLowerCase().replace(/[^a-z0-9]/g, '');
  const s2 = isLegalName ? normalizeLegalName(b) : b.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!s1 && !s2) return 1;
  if (!s1 || !s2) return 0;
  const dp = Array.from({ length: s1.length + 1 }, () => new Array(s2.length + 1).fill(0));
  for (let i = 0; i <= s1.length; i++) dp[i][0] = i;
  for (let j = 0; j <= s2.length; j++) dp[0][j] = j;
  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      const cost = s1[i - 1] === s2[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return 1 - dp[s1.length][s2.length] / Math.max(s1.length, s2.length);
}

function loadDedupPreset(type) {
  const nameEl = document.getElementById('dedup-name');
  const cityEl = document.getElementById('dedup-city');
  const taxEl = document.getElementById('dedup-tax');
  if (!nameEl || !cityEl || !taxEl) return;

  if (type === 'exact') {
    nameEl.value = 'Bharat Industrial Supplies Pvt Ltd';
    cityEl.value = 'Kolkata';
    taxEl.value = '19AABCB1234F1Z5';
  } else if (type === 'fuzzy') {
    nameEl.value = 'Bharat Industrail Supply Private Limited';
    cityEl.value = 'Kolkata';
    taxEl.value = '19AABCB1234F1Z9';
  } else {
    nameEl.value = 'Eastern Robotics Components Ltd';
    cityEl.value = 'Bengaluru';
    taxEl.value = '29AABCE5566Q1Z4';
  }
  runDedupCheck();
}

function runDedupCheck() {
  const nameEl = document.getElementById('dedup-name');
  const cityEl = document.getElementById('dedup-city');
  const taxEl = document.getElementById('dedup-tax');
  const resultEl = document.getElementById('dedup-result');
  if (!nameEl || !cityEl || !taxEl || !resultEl) return;

  const inputName = nameEl.value.trim();
  const inputCity = cityEl.value.trim();
  const inputTax = taxEl.value.trim().toUpperCase();

  let best = null;
  GOLDEN_BP_REGISTRY.forEach(rec => {
    const exactTax = inputTax && inputTax === rec.taxId;
    const taxScore = exactTax ? 1 : normalizedLevenshtein(inputTax, rec.taxId);
    const nameScore = normalizedLevenshtein(inputName, rec.name, true);
    const cityScore = normalizedLevenshtein(inputCity, rec.city);
    const composite = exactTax
      ? 100
      : Math.round((taxScore * 0.5 + nameScore * 0.35 + cityScore * 0.15) * 100);

    if (!best || composite > best.score) {
      best = {
        rec,
        exactTax,
        score: composite,
        taxPct: Math.round(taxScore * 100),
        namePct: Math.round(nameScore * 100),
        cityPct: Math.round(cityScore * 100)
      };
    }
  });

  let verdict = 'PASS';
  let badgeClass = 'bg-emerald-50 text-emerald-700 border-emerald-200';
  let barClass = 'bg-emerald-500';
  let headline = 'No Duplicate Detected — Route to Steward Review';
  let detail = 'Similarity falls below the 85% BRF+ threshold. CR may proceed directly into standard approval workflow.';

  if (best.exactTax) {
    verdict = 'BLOCK';
    badgeClass = 'bg-rose-50 text-rose-700 border-rose-200';
    barClass = 'bg-rose-500';
    headline = 'Exact GSTIN Match — CR Submission Auto-Blocked';
    detail = `Duplicate Tax ID found on active golden record ${best.rec.bpId}. Extend existing BP role instead of creating a new record.`;
  } else if (best.score >= 85) {
    verdict = 'REVIEW';
    badgeClass = 'bg-amber-50 text-amber-700 border-amber-200';
    barClass = 'bg-amber-500';
    headline = 'High Fuzzy Similarity (≥ 85%) — Steward Merge Review';
    detail = `Candidate record closely resembles ${best.rec.bpId}. BRF+ triggers side-by-side Data Steward comparison before activation.`;
  }

  resultEl.innerHTML = `
    <div>
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span class="px-3 py-1 rounded-full text-xs font-extrabold border ${badgeClass}">BRF+ Verdict: ${verdict}</span>
        <span class="font-mono text-xs font-bold text-slate-600">Composite Match: <strong class="text-navy text-sm">${best.score}%</strong></span>
      </div>
      <div class="w-full h-3 bg-slate-100 rounded-full overflow-hidden mb-4">
        <div class="metric-bar-fill transition-[width] duration-700 ease-out h-full ${barClass} rounded-full" style="width: ${best.score}%;"></div>
      </div>
      <h4 class="text-sm font-bold text-navy">${headline}</h4>
      <p class="text-xs text-slate-600 mt-1 leading-relaxed">${detail}</p>
    </div>

    <div class="mt-4 pt-4 border-t border-slate-100">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Closest Golden Record in BUT000</div>
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
        <div>
          <span class="font-mono font-bold text-sap">${best.rec.bpId}</span>
          <span class="text-slate-400 mx-1">•</span>
          <strong class="text-navy">${best.rec.name}</strong>
          <div class="text-[11px] text-slate-500 mt-0.5">${best.rec.city} • <span class="font-mono">${best.rec.taxId}</span> • ${best.rec.role}</div>
        </div>
        <div class="flex gap-1.5 shrink-0 font-mono text-[10px]">
          <span class="px-2 py-1 rounded bg-white border border-slate-200">Tax ${best.taxPct}%</span>
          <span class="px-2 py-1 rounded bg-white border border-slate-200">Name ${best.namePct}%</span>
          <span class="px-2 py-1 rounded bg-white border border-slate-200">City ${best.cityPct}%</span>
        </div>
      </div>
    </div>
  `;
}

// ============================================================
// Cutover Readiness Checklist
// ============================================================

const CUTOVER_TASKS = [
  { id: 'c1', label: 'Legacy ERP master creation freeze communicated', done: true },
  { id: 'c2', label: 'Final delta extract validated (ERP-A / B / C)', done: true },
  { id: 'c3', label: 'LTMC Mock Load #3 key reconciliation = 100%', done: true },
  { id: 'c4', label: 'BRF+ & Dual-Approval SOX sign-off complete', done: true },
  { id: 'c5', label: 'DRF smoke test: 50 sample BPs synced to CRM (<60s)', done: false },
  { id: 'c6', label: 'Hypercare war-room & Basis IDoc alert roster live', done: false }
];

let cutoverState = CUTOVER_TASKS.map(t => ({ ...t }));

function renderCutover() {
  const listEl = document.getElementById('cutover-list');
  const pctEl = document.getElementById('cutover-pct');
  const barEl = document.getElementById('cutover-bar');
  if (!listEl) return;

  const doneCount = cutoverState.filter(t => t.done).length;
  const pct = Math.round((doneCount / cutoverState.length) * 100);

  if (pctEl) pctEl.textContent = `${pct}% Ready (${doneCount}/${cutoverState.length})`;
  if (barEl) {
    barEl.style.width = `${pct}%`;
    barEl.className = `metric-bar-fill transition-[width] duration-700 ease-out h-full rounded-full ${pct === 100 ? 'bg-emerald-500' : 'bg-sap'}`;
  }

  listEl.innerHTML = cutoverState.map((t, i) => `
    <label class="flex items-start gap-2.5 px-3 py-2 rounded-xl bg-white border border-slate-200 hover:border-sap cursor-pointer transition">
      <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleCutover(${i})" class="mt-0.5 accent-sap rounded" />
      <span class="${t.done ? 'line-through text-slate-400' : 'text-slate-700 font-medium'} leading-snug">${t.label}</span>
    </label>
  `).join('');
}

function toggleCutover(idx) {
  if (!cutoverState[idx]) return;
  cutoverState[idx].done = !cutoverState[idx].done;
  renderCutover();
}

function resetCutover() {
  cutoverState = CUTOVER_TASKS.map(t => ({ ...t }));
  renderCutover();
}

// ============================================================
// Mapping Table Filter & Smooth UAT Accordions
// ============================================================

function filterMapping(target) {
  const btns = document.querySelectorAll('.map-filter-btn');
  const rows = document.querySelectorAll('#mapping-table tbody tr');
  btns.forEach(b => {
    if (b.getAttribute('data-map') === target) {
      b.className = 'map-filter-btn px-3 py-1 rounded-full text-xs font-semibold bg-navy text-white shadow-sm active:scale-95 transition-all duration-200';
    } else {
      b.className = 'map-filter-btn px-3 py-1 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:border-sap hover:text-sap active:scale-95 transition-all duration-200';
    }
  });
  rows.forEach(r => {
    const domain = r.getAttribute('data-domain');
    r.style.display = (target === 'All' || domain === target) ? '' : 'none';
  });
}

// UAT Smooth Grid-Rows Accordion
function toggleAccordion(btn) {
  const item = btn.closest('.accordion-item');
  if (!item) return;
  const body = item.querySelector('.accordion-body');
  const icon = item.querySelector('.acc-icon');
  if (!body) return;
  const isOpen = body.classList.toggle('grid-rows-[1fr]');
  body.classList.toggle('grid-rows-[0fr]', !isOpen);
  if (icon) {
    icon.classList.toggle('rotate-180', isOpen);
    icon.classList.toggle('rotate-0', !isOpen);
  }
}

// ============================================================
// Whole-Page Dynamic Polish (Scroll Progress, Spy, Reveal, Counters)
// ============================================================

function initCapabilityFilter() {
  const btns = document.querySelectorAll('.cap-filter-btn');
  const cards = document.querySelectorAll('.cap-card');
  if (!btns.length || !cards.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-cap-filter');
      btns.forEach(b => {
        b.className = 'cap-filter-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-white border border-slate-200 text-slate-600 hover:border-sap hover:text-sap active:scale-95 transition-all duration-200';
      });
      btn.className = 'cap-filter-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-navy text-white shadow-sm active:scale-95 transition-all duration-200';

      cards.forEach(card => {
        const match = target === 'All' || card.getAttribute('data-cap') === target;
        card.style.display = match ? '' : 'none';
      });
    });
  });
}

function initScrollEffects() {
  const progress = document.getElementById('scroll-progress');
  const backTop = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link[data-nav]');
  const sections = ['top', 'capabilities', 'case-study', 'initiatives']
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) {
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progress.style.width = `${pct}%`;
    }
    if (backTop) {
      backTop.classList.toggle('opacity-100', scrollTop > 420);
      backTop.classList.toggle('translate-y-0', scrollTop > 420);
      backTop.classList.toggle('pointer-events-auto', scrollTop > 420);
      backTop.classList.toggle('opacity-0', scrollTop <= 420);
      backTop.classList.toggle('translate-y-3', scrollTop <= 420);
      backTop.classList.toggle('pointer-events-none', scrollTop <= 420);
    }

    if (navLinks.length && sections.length) {
      let current = 'top';
      for (const sec of sections) {
        if (scrollTop >= sec.offsetTop - 130) {
          current = sec.id;
        }
      }
      navLinks.forEach(link => {
        const active = link.getAttribute('data-nav') === current;
        link.classList.toggle('text-sap', active);
        if (active) {
          link.classList.add('after:scale-x-100');
          link.classList.remove('after:scale-x-0');
        } else {
          link.classList.remove('after:scale-x-100');
          link.classList.add('after:scale-x-0');
        }
      });
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    const isOpen = menu.classList.toggle('grid-rows-[1fr]');
    menu.classList.toggle('grid-rows-[0fr]', !isOpen);
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  menu.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('grid-rows-[0fr]');
      menu.classList.remove('grid-rows-[1fr]');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

function initRevealAndCounters() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  const metricBars = document.querySelectorAll('.metric-bar-fill[data-width]');
  const counters = document.querySelectorAll('.counter[data-target]');

  const fillBar = (bar) => {
    bar.style.width = bar.getAttribute('data-width');
  };

  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (prefersReduced || isNaN(target)) {
      el.textContent = target.toFixed(decimals);
      return;
    }
    const duration = 900;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (target * eased).toFixed(decimals);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(tick);
  };

  counters.forEach(animateCounter);

  if (!('IntersectionObserver' in window) || prefersReduced) {
    reveals.forEach(el => el.classList.remove('opacity-0', 'translate-y-4'));
    metricBars.forEach(fillBar);
    return;
  }

  const revealElement = (el) => {
    el.classList.remove('opacity-0', 'translate-y-4');
    el.classList.add('opacity-100', 'translate-y-0');
    el.querySelectorAll('.metric-bar-fill[data-width]').forEach(fillBar);
  };

  // Only hide elements that are currently below the fold so visible content never disappears
  const pending = [];
  reveals.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight + 60) {
      revealElement(el);
    } else {
      el.classList.add('opacity-0', 'translate-y-4');
      el.classList.remove('opacity-100', 'translate-y-0');
      pending.push(el);
    }
  });

  if (!pending.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      revealElement(entry.target);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });

  pending.forEach(el => observer.observe(el));

  // Safety sweep on scroll/hash-jump so tall sections can never stay hidden
  const sweepVisible = () => {
    for (let i = pending.length - 1; i >= 0; i--) {
      const el = pending[i];
      if (el.getBoundingClientRect().top <= window.innerHeight + 120) {
        revealElement(el);
        observer.unobserve(el);
        pending.splice(i, 1);
      }
    }
    if (!pending.length) {
      window.removeEventListener('scroll', sweepVisible);
    }
  };
  window.addEventListener('scroll', sweepVisible, { passive: true });
}

// Initiative Modal Engine (smooth enter, exit, and content transitions)
let isModalOpen = false;
let activeInitiativeKey = null;
let modalCloseTimer = null;
let modalSwitchTimer = null;
let lastFocusedElement = null;

function lockBodyScroll() {
  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.overflow = 'hidden';
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
}

function unlockBodyScroll() {
  document.body.style.overflow = '';
  document.body.style.paddingRight = '';
}

function updateModalSwitcher(key) {
  document.querySelectorAll('.modal-switch-btn').forEach(btn => {
    const isMobile = btn.classList.contains('whitespace-nowrap');
    const base = isMobile
      ? 'modal-switch-btn px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap active:scale-95 transition-all duration-200'
      : 'modal-switch-btn px-3 py-1 rounded-full text-xs font-semibold active:scale-95 transition-all duration-200';

    if (btn.getAttribute('data-init') === key) {
      btn.className = `${base} bg-sap text-white shadow-sm`;
    } else {
      btn.className = `${base} bg-slate-100 text-slate-600 hover:bg-slate-200`;
    }
  });

  const idx = INITIATIVE_ORDER.indexOf(key);
  const prevKey = INITIATIVE_ORDER[(idx - 1 + INITIATIVE_ORDER.length) % INITIATIVE_ORDER.length];
  const nextKey = INITIATIVE_ORDER[(idx + 1) % INITIATIVE_ORDER.length];

  const prevBtn = document.getElementById('modal-prev-btn');
  const nextBtn = document.getElementById('modal-next-btn');
  const prevLabel = document.getElementById('modal-prev-label');
  const nextLabel = document.getElementById('modal-next-label');

  if (prevBtn && prevLabel) {
    prevLabel.textContent = INITIATIVES[prevKey].shortLabel;
    prevBtn.onclick = () => openInitiativeModal(prevKey);
  }
  if (nextBtn && nextLabel) {
    nextLabel.textContent = INITIATIVES[nextKey].shortLabel;
    nextBtn.onclick = () => openInitiativeModal(nextKey);
  }
}

function buildInitiativeMarkup(data) {
  return `
    <p class="text-slate-600 text-base leading-relaxed mb-5">${data.subtitle}</p>

    <!-- Project Snapshot Metadata -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      ${data.overview.map(item => `
        <div class="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-3">
          <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${item.label}</div>
          <div class="text-xs sm:text-sm font-bold text-navy mt-0.5 leading-snug">${item.value}</div>
        </div>
      `).join('')}
    </div>

    <!-- Real-World Scenario & Key Challenges -->
    <div class="grid grid-cols-1 lg:grid-cols-5 gap-4 mb-6">
      <div class="lg:col-span-2 bg-blue-50/70 border border-blue-100 rounded-xl p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-sap mb-1.5">Real-World Case Study Scenario</div>
        <p class="text-sm text-slate-700 leading-relaxed">${data.scenario}</p>
      </div>
      <div class="lg:col-span-3 bg-amber-50/60 border border-amber-100 rounded-xl p-4">
        <div class="text-xs font-bold uppercase tracking-wider text-amber-700 mb-1.5">Core Business Challenges &amp; Root Causes</div>
        <ul class="space-y-1.5 text-sm text-slate-700">
          ${data.challenges.map(c => `
            <li class="flex items-start gap-2">
              <span class="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 shrink-0"></span>
              <span class="leading-relaxed">${c}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>

    <!-- KPI Impact Strip -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
      ${data.kpis.map(k => `
        <div class="bg-white border border-slate-200 rounded-xl p-3.5 text-center shadow-sm">
          <div class="text-2xl font-extrabold text-navy">${k.value}</div>
          <div class="text-xs font-semibold text-slate-700 mt-0.5">${k.label}</div>
          <div class="text-[11px] text-slate-500 mt-0.5">${k.note}</div>
        </div>
      `).join('')}
    </div>

    <!-- Solution Architecture & Integration Flow -->
    <div class="mb-7">
      <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-2">Solution Architecture &amp; Integration Flow</h4>
      <p class="text-xs sm:text-sm text-slate-600 mb-3">${data.architecture.summary}</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        ${data.architecture.flow.map((node, i) => `
          <div class="relative bg-slate-50 border border-slate-200 rounded-xl p-3.5">
            <div class="flex items-center justify-between mb-1.5">
              <span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-navy text-white text-xs font-bold">${node.step}</span>
              ${i < data.architecture.flow.length - 1 ? '<span class="hidden lg:inline text-slate-300 font-bold text-sm">→</span>' : '<span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Output</span>'}
            </div>
            <div class="text-xs font-bold text-sap">${node.system}</div>
            <p class="text-xs text-slate-600 mt-1 leading-relaxed">${node.detail}</p>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- End-to-End Implementation Matrix -->
    <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3">End-to-End Implementation Matrix</h4>
    <div class="overflow-x-auto border border-slate-200 rounded-xl mb-7">
      <table class="w-full text-left text-xs md:text-sm">
        <thead class="bg-navy text-white">
          <tr>
            <th class="px-3.5 py-2.5 font-semibold">Phase</th>
            <th class="px-3.5 py-2.5 font-semibold">Key Activity</th>
            <th class="px-3.5 py-2.5 font-semibold">SAP / Tech Object</th>
            <th class="px-3.5 py-2.5 font-semibold">Owner</th>
            <th class="px-3.5 py-2.5 font-semibold">Deliverable</th>
            <th class="px-3.5 py-2.5 font-semibold">Exit Criteria</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200">
          ${data.matrix.map(m => `
            <tr class="hover:bg-slate-50">
              <td class="px-3.5 py-2.5 font-semibold text-sap whitespace-nowrap">${m.phase}</td>
              <td class="px-3.5 py-2.5 text-slate-800">${m.activity}</td>
              <td class="px-3.5 py-2.5 font-mono text-xs text-slate-600">${m.object}</td>
              <td class="px-3.5 py-2.5 text-slate-600">${m.owner}</td>
              <td class="px-3.5 py-2.5 text-slate-700">${m.deliverable}</td>
              <td class="px-3.5 py-2.5 text-emerald-700 font-medium">${m.exit}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>

    <!-- Workflow Comparison Toggle -->
    <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
      <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800">Implementation Workflow Comparison</h4>
      <div class="inline-flex bg-slate-100 p-1 rounded-lg">
        <button id="modal-flow-asis" onclick="toggleModalFlow('${data.id}', 'asis')" class="px-3 py-1 rounded-md text-xs font-semibold text-slate-600 transition">As-Is (Manual)</button>
        <button id="modal-flow-tobe" onclick="toggleModalFlow('${data.id}', 'tobe')" class="px-3 py-1 rounded-md text-xs font-semibold bg-sap text-white shadow-sm transition">To-Be (Automated)</button>
      </div>
    </div>
    <div id="modal-flow-list" class="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-7 space-y-2.5">
      ${renderFlowItems(data.toBe, 'tobe')}
    </div>

    <!-- Technical Artifact -->
    <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3">${data.artifactTitle}</h4>
    <div class="mb-7">${data.artifactContent}</div>

    <!-- UAT Verification Highlights -->
    <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3">UAT Verification Highlights</h4>
    <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-7">
      ${data.uatHighlights.map(uat => `
        <div class="bg-white border border-slate-200 rounded-xl p-4">
          <div class="flex items-center justify-between gap-2 mb-1.5">
            <span class="font-mono text-[11px] font-bold text-sap">${uat.id}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70">${uat.status}</span>
          </div>
          <div class="text-xs font-bold text-navy mb-1">${uat.title}</div>
          <p class="text-xs text-slate-600 leading-relaxed">${uat.expected}</p>
        </div>
      `).join('')}
    </div>

    <!-- Risks & Outcomes -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-7">
      <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
        <h4 class="text-xs font-bold uppercase tracking-wider text-slate-800 mb-2.5">Key Risks &amp; Mitigations</h4>
        <div class="space-y-2.5">
          ${data.risks.map(r => `
            <div class="text-xs">
              <div class="font-semibold text-rose-700">Risk: <span class="text-slate-800 font-medium">${r.risk}</span></div>
              <div class="text-slate-600 mt-0.5"><strong class="text-emerald-700">Mitigation:</strong> ${r.mitigation}</div>
            </div>
          `).join('')}
        </div>
      </div>
      <div class="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4">
        <h4 class="text-xs font-bold uppercase tracking-wider text-emerald-800 mb-2.5">Business Outcomes Delivered</h4>
        <ul class="space-y-2 text-xs text-slate-700">
          ${data.outcomes.map(o => `
            <li class="flex items-start gap-2">
              <span class="text-emerald-600 font-bold shrink-0">✓</span>
              <span class="leading-relaxed">${o}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>

    <!-- Skills -->
    <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3">Skills &amp; Competencies Showcased</h4>
    <div class="flex flex-wrap gap-2">
      ${data.skills.map(s => `<span class="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">${s}</span>`).join('')}
    </div>
  `;
}

function populateModal(key) {
  const data = INITIATIVES[key];
  const body = document.getElementById('modal-body');
  const badge = document.getElementById('modal-badge');
  const title = document.getElementById('modal-title');
  if (!data || !body || !badge || !title) return;

  badge.textContent = data.badge;
  title.textContent = data.title;
  body.innerHTML = buildInitiativeMarkup(data);
  body.scrollTop = 0;
  updateModalSwitcher(key);
  activeInitiativeKey = key;
}

function openInitiativeModal(key) {
  const data = INITIATIVES[key];
  const modal = document.getElementById('initiative-modal');
  const body = document.getElementById('modal-body');
  const headerMeta = document.getElementById('modal-header-meta');
  if (!data || !modal || !body) return;

  // Cancel any pending close transition if reopened quickly
  if (modalCloseTimer) {
    clearTimeout(modalCloseTimer);
    modalCloseTimer = null;
  }

  // If already open and switching to a different initiative, crossfade smoothly
  if (isModalOpen && !modal.classList.contains('is-closing')) {
    if (key === activeInitiativeKey) return;
    if (modalSwitchTimer) clearTimeout(modalSwitchTimer);

    body.classList.add('opacity-0', 'translate-y-2');
    if (headerMeta) headerMeta.classList.add('opacity-0', 'translate-y-1');

    modalSwitchTimer = setTimeout(() => {
      populateModal(key);
      requestAnimationFrame(() => {
        body.classList.remove('opacity-0', 'translate-y-2');
        if (headerMeta) headerMeta.classList.remove('opacity-0', 'translate-y-1');
      });
      modalSwitchTimer = null;
    }, 150);
    return;
  }

  // Remember triggering element to restore focus on close
  if (!isModalOpen) {
    lastFocusedElement = document.activeElement;
    lockBodyScroll();
  }

  const panel = document.getElementById('modal-panel');
  populateModal(key);
  modal.classList.remove('hidden', 'is-closing');
  body.classList.remove('opacity-0', 'translate-y-2');
  if (headerMeta) headerMeta.classList.remove('opacity-0', 'translate-y-1');

  // Force next-frame paint so CSS transition runs smoothly every time
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      modal.classList.add('opacity-100', 'pointer-events-auto');
      if (panel) panel.classList.add('opacity-100', 'translate-y-0', 'scale-100');
    });
  });

  isModalOpen = true;
}

function renderFlowItems(items, type) {
  const color = type === 'tobe' ? 'bg-sap' : 'bg-amber-500';
  return items.map((step, i) => `
    <div class="animate-fade-up motion-reduce:animate-none flex items-start gap-3 text-sm text-slate-700" style="animation-delay: ${i * 35}ms">
      <span class="w-6 h-6 rounded-full ${color} text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${i + 1}</span>
      <span class="leading-relaxed">${step}</span>
    </div>
  `).join('');
}

function toggleModalFlow(key, type) {
  const data = INITIATIVES[key];
  if (!data) return;
  const list = document.getElementById('modal-flow-list');
  const btnAsIs = document.getElementById('modal-flow-asis');
  const btnToBe = document.getElementById('modal-flow-tobe');
  if (!list || !btnAsIs || !btnToBe) return;

  const base = 'px-3 py-1 rounded-lg text-xs font-semibold active:scale-95 transition-all duration-200';
  if (type === 'asis') {
    list.innerHTML = renderFlowItems(data.asIs, 'asis');
    btnAsIs.className = `${base} bg-amber-500 text-white shadow-sm`;
    btnToBe.className = `${base} text-slate-600 hover:bg-slate-100`;
  } else {
    list.innerHTML = renderFlowItems(data.toBe, 'tobe');
    btnToBe.className = `${base} bg-sap text-white shadow-sm`;
    btnAsIs.className = `${base} text-slate-600 hover:bg-slate-100`;
  }
}

function closeInitiativeModal() {
  const modal = document.getElementById('initiative-modal');
  if (!modal || !isModalOpen || modal.classList.contains('is-closing')) return;

  if (modalSwitchTimer) {
    clearTimeout(modalSwitchTimer);
    modalSwitchTimer = null;
  }

  const panel = document.getElementById('modal-panel');
  modal.classList.remove('opacity-100', 'pointer-events-auto');
  modal.classList.add('is-closing');
  if (panel) panel.classList.remove('opacity-100', 'translate-y-0', 'scale-100');

  modalCloseTimer = setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('is-closing');
    unlockBodyScroll();
    isModalOpen = false;
    activeInitiativeKey = null;
    modalCloseTimer = null;

    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  }, 300);
}

document.addEventListener('keydown', (e) => {
  if (!isModalOpen) return;

  if (e.key === 'Escape') {
    closeInitiativeModal();
  } else if (e.key === 'ArrowRight' && activeInitiativeKey) {
    const idx = INITIATIVE_ORDER.indexOf(activeInitiativeKey);
    const nextKey = INITIATIVE_ORDER[(idx + 1) % INITIATIVE_ORDER.length];
    openInitiativeModal(nextKey);
  } else if (e.key === 'ArrowLeft' && activeInitiativeKey) {
    const idx = INITIATIVE_ORDER.indexOf(activeInitiativeKey);
    const prevKey = INITIATIVE_ORDER[(idx - 1 + INITIATIVE_ORDER.length) % INITIATIVE_ORDER.length];
    openInitiativeModal(prevKey);
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initBRDFilters();
  renderWorkflowExplorer(false);
  runDedupCheck();
  renderCutover();
  initCapabilityFilter();
  initScrollEffects();
  initMobileMenu();
  initRevealAndCounters();

  const modal = document.getElementById('initiative-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeInitiativeModal();
    });
  }
});
