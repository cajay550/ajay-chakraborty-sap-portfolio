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
      activeBrdPriority = btn.getAttribute('data-filter');
      if (window.Motion) Motion.syncGlide(btn.closest('[data-glide-group]'), btn);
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
    renderWorkflowExplorer(true, 'right');
  }, 2400);
}

function selectWorkflowStep(index) {
  stopWorkflowPlay();
  const direction = index >= currentWfStep ? 'right' : 'left';
  currentWfStep = index;
  renderWorkflowExplorer(true, direction);
}

function stepWorkflow(delta) {
  stopWorkflowPlay();
  const steps = MDG_WORKFLOW_DATA[currentWfMode].steps;
  currentWfStep = (currentWfStep + delta + steps.length) % steps.length;
  renderWorkflowExplorer(true, delta >= 0 ? 'right' : 'left');
}

function renderWorkflowExplorer(animateInspector = false, direction = 'right') {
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
          <button type="button" onclick="stepWorkflow(-1)" data-squash class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 active:scale-95 transition-all duration-200">← Prev</button>
          <button type="button" onclick="stepWorkflow(1)" data-squash class="px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 active:scale-95 transition-all duration-200">Next →</button>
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
      if (window.Motion) Motion.slide(inspector, direction);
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
  const activeBtn = currentWfMode === 'asis' ? asIsBtn : toBeBtn;
  if (activeBtn && window.Motion) Motion.syncGlide(activeBtn.closest('[data-glide-group]'), activeBtn);
  renderWorkflowExplorer(true, 'right');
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
        <span data-verdict class="px-3 py-1 rounded-full text-xs font-extrabold border ${badgeClass}">BRF+ Verdict: ${verdict}</span>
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
  if (window.Motion) {
    const badge = resultEl.querySelector('[data-verdict]');
    if (badge) Motion.pop(badge);
  }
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
  const activeBtn = [...btns].find(b => b.getAttribute('data-map') === target);
  if (activeBtn && window.Motion) Motion.syncGlide(activeBtn.closest('[data-glide-group]'), activeBtn);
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
  if (window.Motion) Motion.originAnimate(body.firstElementChild, btn, isOpen);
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
      if (window.Motion) Motion.syncGlide(btn.closest('[data-glide-group]'), btn);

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
    if (window.Motion) Motion.originAnimate(menu, btn, isOpen);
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
    if (el.style.transitionDelay) setTimeout(() => { el.style.transitionDelay = ''; }, 700);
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

document.addEventListener('DOMContentLoaded', () => {
  initBRDFilters();
  renderWorkflowExplorer(false);
  runDedupCheck();
  renderCutover();
  initCapabilityFilter();
  initScrollEffects();
  initMobileMenu();
  initRevealAndCounters();
});
