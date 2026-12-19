// Interactive Portfolio Logic — Ajay Chakraborty (ERP & CRM Specialist)

const INITIATIVES = {
  p2p: {
    id: 'p2p',
    badge: 'MM / FI • Procure-to-Pay',
    title: 'Procure-to-Pay (P2P) Process Re-engineering',
    subtitle: 'Automated PR/PO release strategies, GR logging, and 3-way match exception handling in SAP S/4HANA.',
    scenario: 'A multi-location retail enterprise relied on email threads and spreadsheets for non-catalog requisitions, resulting in maverick spend, manual PO corrections, duplicate vendor payments, and late payment penalties averaging ₹4.2L/month.',
    kpis: [
      { label: 'PO Cycle Time', value: '-62%', note: 'Down from 5.2 to 2.0 days' },
      { label: '3-Way Match Rate', value: '94%', note: 'Touchless invoice posting' },
      { label: 'Maverick Spend', value: '-41%', note: 'Enforced PR-before-PO' },
      { label: 'SLA Compliance', value: '98.5%', note: '48-hr auto escalation' }
    ],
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
    skills: ['SAP S/4HANA MM', 'FI-AP Integration', '3-Way Match (MIGO/MIRO)', 'Release Strategy', 'BPMN Swimlanes', 'UAT Test Design', 'RTM']
  },
  o2c: {
    id: 'o2c',
    badge: 'SD / FI / CRM • Order-to-Cash',
    title: 'O2C Exception & Credit Block Management',
    subtitle: 'Proactive SAP Credit Management visibility connecting CRM Sales Orders, Credit Control, and Warehouse fulfillment.',
    scenario: 'Sales reps frequently lost customer trust because high-value orders entered via CRM were silently placed on credit hold inside SAP SD without notifying either the rep or the warehouse, inflating fulfillment delays and DSO.',
    kpis: [
      { label: 'Release Turnaround', value: '-70%', note: 'From 38 hrs to 11 hrs' },
      { label: 'Silent Holds', value: '0%', note: '15-min automated alert' },
      { label: 'DSO Reduction', value: '-6.5 days', note: 'Faster AR follow-up' },
      { label: 'On-Time Dispatch', value: '96.2%', note: 'Improved pick-pack flow' }
    ],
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
          <div class="font-semibold text-sap-blue">US-101: Real-Time Credit Block Alerting</div>
          <p class="text-slate-600 mt-1"><strong>As a</strong> Sales Rep, <strong>I want</strong> an automated email/CRM notification within 15 minutes whenever my order hits a credit block, <strong>so that</strong> I can proactively coordinate with the customer and Credit Control.</p>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-lg p-3.5">
          <div class="font-semibold text-sap-blue">US-102: 24-Hour Escalation Workflow</div>
          <p class="text-slate-600 mt-1"><strong>As a</strong> Credit Manager, <strong>I want</strong> blocked orders unreviewed for &gt;24 hours to escalate to my worklist automatically, <strong>so that</strong> SLA breaches on Tier-1 accounts are prevented.</p>
        </div>
      </div>`,
    skills: ['SAP SD / FSCM Credit', 'CRM-to-ERP Sync', 'Order-to-Cash (O2C)', 'Agile User Stories', 'Gap Analysis', 'RTM', 'SLA Workflows']
  },
  sf: {
    id: 'sf',
    badge: 'Cloud HCM • SuccessFactors',
    title: 'SAP SuccessFactors Employee Onboarding Workflow',
    subtitle: 'Cross-departmental orchestration across HR, IT, and Facilities eliminating Day-1 provisioning delays.',
    scenario: 'New hires at a growing IT consulting firm waited an average of 7 days after joining for laptops, email IDs, and system credentials because HR, IT, and Admin coordinated manually over email chains.',
    kpis: [
      { label: 'Day-1 Readiness', value: '99%', note: 'Up from 42% baseline' },
      { label: 'Provisioning Wait', value: '0 days', note: 'Completed pre-joining' },
      { label: 'HR Admin Effort', value: '-55%', note: 'Automated checklists' },
      { label: 'New Hire CSAT', value: '4.8/5', note: 'Pre-boarding portal' }
    ],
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
    skills: ['SuccessFactors ONB 2.0', 'RACI Modeling', 'OData / REST APIs', 'HR-IT Orchestration', 'Sprint Planning', 'Change Management']
  },
  inv: {
    id: 'inv',
    badge: 'MM / Analytics • Supply Chain KPI',
    title: 'Inventory Replenishment & KPI Analytics Dashboard',
    subtitle: 'Data-driven Reorder Point (ROP) automation paired with executive stockout, aging, and fill-rate reporting.',
    scenario: 'A regional distributor experienced frequent stockouts on high-velocity Class-A SKUs while accumulating dead stock on slow-moving items because planners relied on weekly manual Excel scans.',
    kpis: [
      { label: 'Stockout Rate', value: '-48%', note: 'Fast-moving Class A' },
      { label: 'Dead Stock Aging', value: '-32%', note: '90+ day alert rule' },
      { label: 'Order Fill Rate', value: '97.4%', note: 'Up from 86.1%' },
      { label: 'Planning Time', value: '-10 hrs/wk', note: 'Daily batch automation' }
    ],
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
    skills: ['SAP MM Inventory', 'SQL & Data Modeling', 'Power BI / KPI Design', 'ABC Classification', 'Safety Stock / ROP', 'Requirements Specs']
  }
};

// BRD Filtering (index.html)
function initBRDFilters() {
  const filterBtns = document.querySelectorAll('.brd-filter-btn');
  const searchInput = document.getElementById('brd-search');
  const rows = document.querySelectorAll('#brd-table tbody tr');
  if (!rows.length) return;

  let activePriority = 'All';

  function applyFilters() {
    const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
    rows.forEach(row => {
      const priority = row.getAttribute('data-priority');
      const text = row.innerText.toLowerCase();
      const matchPriority = activePriority === 'All' || priority === activePriority;
      const matchSearch = !query || text.includes(query);
      row.style.display = (matchPriority && matchSearch) ? '' : 'none';
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('bg-[#0A6ED1]', 'text-white', 'border-[#0A6ED1]'));
      filterBtns.forEach(b => b.classList.add('bg-white', 'text-slate-600', 'border-slate-200'));
      btn.classList.add('bg-[#0A6ED1]', 'text-white', 'border-[#0A6ED1]');
      btn.classList.remove('bg-white', 'text-slate-600', 'border-slate-200');
      activePriority = btn.getAttribute('data-filter');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }
}

// Process Flow Toggle (index.html)
function setProcessView(view) {
  const asIsBtn = document.getElementById('btn-asis');
  const toBeBtn = document.getElementById('btn-tobe');
  const asIsPanel = document.getElementById('panel-asis');
  const toBePanel = document.getElementById('panel-tobe');
  if (!asIsPanel || !toBePanel) return;

  if (view === 'asis') {
    asIsPanel.classList.remove('hidden');
    toBePanel.classList.add('hidden');
    asIsBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold bg-[#0A6ED1] text-white shadow-sm transition';
    toBeBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
  } else {
    toBePanel.classList.remove('hidden');
    asIsPanel.classList.add('hidden');
    toBeBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold bg-[#0A6ED1] text-white shadow-sm transition';
    asIsBtn.className = 'px-4 py-2 rounded-lg text-sm font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
  }
}

// Mapping Table Filter
function filterMapping(target) {
  const btns = document.querySelectorAll('.map-filter-btn');
  const rows = document.querySelectorAll('#mapping-table tbody tr');
  btns.forEach(b => {
    if (b.getAttribute('data-map') === target) {
      b.className = 'map-filter-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#0B192C] text-white transition';
    } else {
      b.className = 'map-filter-btn px-3.5 py-1.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
    }
  });
  rows.forEach(r => {
    const domain = r.getAttribute('data-domain');
    r.style.display = (target === 'All' || domain === target) ? '' : 'none';
  });
}

// UAT Accordion
function toggleAccordion(btn) {
  const content = btn.nextElementSibling;
  const icon = btn.querySelector('.acc-icon');
  const isHidden = content.classList.contains('hidden');
  content.classList.toggle('hidden');
  if (icon) icon.style.transform = isHidden ? 'rotate(180deg)' : 'rotate(0deg)';
}

// Initiative Modal Logic
let currentModalFlow = 'tobe';

function openInitiativeModal(key) {
  const data = INITIATIVES[key];
  if (!data) return;
  const modal = document.getElementById('initiative-modal');
  const body = document.getElementById('modal-body');
  if (!modal || !body) return;

  document.getElementById('modal-badge').textContent = data.badge;
  document.getElementById('modal-title').textContent = data.title;

  // Highlight active switcher pill
  document.querySelectorAll('.modal-switch-btn').forEach(btn => {
    if (btn.getAttribute('data-init') === key) {
      btn.className = 'modal-switch-btn px-3 py-1 rounded-full text-xs font-semibold bg-[#0A6ED1] text-white transition';
    } else {
      btn.className = 'modal-switch-btn px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200 transition';
    }
  });

  currentModalFlow = 'tobe';
  body.innerHTML = `
    <p class="text-slate-600 text-base leading-relaxed mb-5">${data.subtitle}</p>

    <div class="bg-blue-50/70 border border-blue-100 rounded-xl p-4 mb-6">
      <div class="text-xs font-bold uppercase tracking-wider text-[#0A6ED1] mb-1">Real-World Case Study Scenario</div>
      <p class="text-sm text-slate-700 leading-relaxed">${data.scenario}</p>
    </div>

    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7">
      ${data.kpis.map(k => `
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-center">
          <div class="text-2xl font-extrabold text-[#0B192C]">${k.value}</div>
          <div class="text-xs font-semibold text-slate-700 mt-0.5">${k.label}</div>
          <div class="text-[11px] text-slate-500 mt-0.5">${k.note}</div>
        </div>
      `).join('')}
    </div>

    <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3">End-to-End Implementation Matrix</h4>
    <div class="overflow-x-auto border border-slate-200 rounded-xl mb-7">
      <table class="w-full text-left text-xs md:text-sm">
        <thead class="bg-[#0B192C] text-white">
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
              <td class="px-3.5 py-2.5 font-semibold text-[#0A6ED1] whitespace-nowrap">${m.phase}</td>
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

    <div class="flex items-center justify-between flex-wrap gap-2 mb-3">
      <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800">Implementation Workflow Comparison</h4>
      <div class="inline-flex bg-slate-100 p-1 rounded-lg">
        <button id="modal-flow-asis" onclick="toggleModalFlow('${key}', 'asis')" class="px-3 py-1 rounded-md text-xs font-semibold text-slate-600 transition">As-Is (Manual)</button>
        <button id="modal-flow-tobe" onclick="toggleModalFlow('${key}', 'tobe')" class="px-3 py-1 rounded-md text-xs font-semibold bg-[#0A6ED1] text-white shadow-sm transition">To-Be (Automated)</button>
      </div>
    </div>
    <div id="modal-flow-list" class="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-7 space-y-2.5">
      ${renderFlowItems(data.toBe, 'tobe')}
    </div>

    <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3">${data.artifactTitle}</h4>
    <div class="mb-7">${data.artifactContent}</div>

    <h4 class="text-sm font-bold uppercase tracking-wider text-slate-800 mb-3">Skills &amp; Competencies Showcased</h4>
    <div class="flex flex-wrap gap-2">
      ${data.skills.map(s => `<span class="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">${s}</span>`).join('')}
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function renderFlowItems(items, type) {
  const color = type === 'tobe' ? 'bg-[#0A6ED1]' : 'bg-amber-500';
  return items.map((step, i) => `
    <div class="flex items-start gap-3 text-sm text-slate-700">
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
  if (type === 'asis') {
    list.innerHTML = renderFlowItems(data.asIs, 'asis');
    btnAsIs.className = 'px-3 py-1 rounded-md text-xs font-semibold bg-amber-500 text-white shadow-sm transition';
    btnToBe.className = 'px-3 py-1 rounded-md text-xs font-semibold text-slate-600 transition';
  } else {
    list.innerHTML = renderFlowItems(data.toBe, 'tobe');
    btnToBe.className = 'px-3 py-1 rounded-md text-xs font-semibold bg-[#0A6ED1] text-white shadow-sm transition';
    btnAsIs.className = 'px-3 py-1 rounded-md text-xs font-semibold text-slate-600 transition';
  }
}

function closeInitiativeModal() {
  const modal = document.getElementById('initiative-modal');
  if (!modal) return;
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeInitiativeModal();
});

document.addEventListener('DOMContentLoaded', () => {
  initBRDFilters();
  const modal = document.getElementById('initiative-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeInitiativeModal();
    });
  }
});
