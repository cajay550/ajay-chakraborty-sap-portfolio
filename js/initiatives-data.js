window.INITIATIVE_ORDER = ['p2p', 'o2c', 'sf', 'inv'];

window.INITIATIVES = {
  p2p: {
    id: 'p2p',
    shortLabel: 'P2P',
    badge: 'MM / FI • Procure-to-Pay',
    accent: 'sap',
    title: 'Procure-to-Pay Process Re-engineering & Automated 3-Way Match',
    subtitle: 'Replacing email-based requisitioning with S/4HANA Flexible Workflow approvals, controlled goods receipt, and automated invoice verification with tolerance governance.',
    meta: {
      industry: 'Multi-Location Retail',
      role: 'SAP Functional BA / MM-FI Lead',
      durationMethod: '14 Weeks • SAP Activate (Hybrid Agile)',
      landscape: 'SAP S/4HANA MM, FI-AP, Flexible Workflow',
      processId: 'P2P (MM–INV)',
      governance: 'SOX / Segregation of Duties (SoD)',
      integrationSurface: 'Output Determination (NAST/ME9F), F110',
      objects: 'ME51N • ME21N • ME29N • MIGO • MIRO • OMR6 • F110 • SWDD • SWI1',
      representativeNote: 'Figures are representative of an anonymized, composite engagement.'
    },
    overview: [
      { label: 'Industry', value: 'Multi-Location Retail' },
      { label: 'Role', value: 'SAP Functional BA / MM-FI Lead' },
      { label: 'Duration & Method', value: '14 Weeks • SAP Activate (Hybrid Agile)' },
      { label: 'SAP Landscape', value: 'S/4HANA MM, FI-AP, Flexible Workflow' },
      { label: 'Process Scope', value: 'PR → PO → GR → IR → Payment Run' },
      { label: 'Control Framework', value: 'SoD, Threshold Governance, Audit Log' }
    ],
    scenario: 'A multi-location retail enterprise processed non-catalog requisitions over email and spreadsheets with no enforced budget ownership or standardized approval matrix. Paper Goods Receipts reached AP up to a week late, and manual price/quantity cross-checks in MIRO produced duplicate invoice postings and late-payment penalties averaging ₹4.2L per month (representative baseline).',
    challenges: [
      { title: 'Unstructured intake bypassing budget owners', detail: 'Free-text email requests entered procurement without cost-center or budget validation, allowing off-contract spend and post-facto PO creation.', controlGap: 'No structured PR intake or pre-commitment budget check.' },
      { title: 'Disconnected physical goods receipt', detail: 'Warehouse logged GR on paper slips transmitted weekly, delaying three-way match and inflating invoice aging.', controlGap: 'No real-time MIGO posting tied to the PO schedule line.' },
      { title: 'Manual tolerance enforcement', detail: 'AP clerks compared PO, GR, and invoice line items manually; price/quantity variances were not systematically blocked.', controlGap: 'OMR6 tolerance keys and payment block logic were unused.' },
      { title: 'Missing approval evidence', detail: 'High-value commitments had no immutable approval trail for quarterly statutory and internal finance audits.', controlGap: 'No workflow log (SWI1) or SoD-enforced decision record.' }
    ],
    kpis: [
      { label: 'PO Cycle Time', baseline: '5.2 days', target: '2.0 days', value: '-62%', note: 'PR submission to PO release', formula: 'Median(PO release date − PR creation date)', source: 'EKKO / EKPO + SWI1 timestamps' },
      { label: 'Touchless 3-Way Match', baseline: '61%', target: '94%', value: '94%', note: 'Invoices posted without manual block', formula: 'Auto-matched invoices ÷ total MIRO invoices', source: 'RBKP / RSEG + block indicator' },
      { label: 'Maverick Spend', baseline: '18% of PO value', target: '10.6% of PO value', value: '-41%', note: 'Enforced PR-before-PO', formula: 'Off-contract PO value ÷ total PO value', source: 'EKKO + contract/catalog reference' },
      { label: 'Approval SLA Compliance', baseline: '74%', target: '98.5%', value: '98.5%', note: '48-hour escalation policy', formula: 'PRs approved within SLA ÷ total PRs', source: 'SWI1 workflow log' }
    ],
    architecture: {
      summary: 'An event-driven document chain from structured PR intake through threshold-based Flexible Workflow, electronic PO output, real-time GR posting, and MIRO tolerance-controlled invoice verification feeding F110 payment selection.',
      flow: [
        { step: '1', system: 'PR Intake & Budget Check', tcode: 'ME51N / ME9F', interface: 'Fiori App + Availability Control', control: 'Cost center, account assignment & budget check at PR creation', sla: 'Real-time', monitoring: 'ME51N / CO budget log' },
        { step: '2', system: 'Flexible Workflow Engine', tcode: 'SWDD / ME29N', interface: 'My Inbox (Fiori) + SWI1', control: 'Value-based approver routing, substitute rules, SoD & 24h/48h escalation', sla: '≤ 48 hrs', monitoring: 'SWI1 / SWF logs' },
        { step: '3', system: 'PO Output & Goods Receipt', tcode: 'ME21N / ME9F / MIGO', interface: 'Output Determination (NAST) → EDI/Email', control: 'GR against PO schedule line; no unmanaged paper receipts', sla: 'Same-day GR', monitoring: 'ME9F / MSEG / MKPF' },
        { step: '4', system: '3-Way Match & Payment', tcode: 'MIRO / OMR6 / F110', interface: 'FI-AP posting → Automatic Payment Run', control: 'PP/DQ tolerance keys; payment block R on variance; F110 excludes blocked items', sla: 'Daily payment run', monitoring: 'RBKP / F110 proposal log' }
      ]
    },
    matrix: [
      { phase: '1. Discover', activity: 'As-Is swimlane mapping, document-flow & control-gap workshop', object: 'EKKO / EKPO / MSEG / RBKP', owner: 'BA & Procurement Lead', deliverable: 'As-Is BPMN Swimlanes & Control Gap Register', exit: 'Stakeholder sign-off on scope' },
      { phase: '2. Explore', activity: 'Approval decision table & Flexible Workflow design', object: 'SWDD / CL02 / CT04 / SPRO', owner: 'MM Functional & BA', deliverable: 'BRD, Release Matrix & SoD Rulebook', exit: 'Finance & Internal Audit approval' },
      { phase: '3. Realize', activity: 'Tolerance configuration, output determination & workflow build', object: 'OMR6 / NAST / ME9F / SWDD', owner: 'MM-FI Consultant', deliverable: 'Config Workbook & Transport Request', exit: 'Unit test pass in QAS' },
      { phase: '4. Verify', activity: 'SIT, negative variance tests & UAT with business users', object: 'MIGO / MIRO / F110 / SWI1', owner: 'QA & Business Users', deliverable: 'Test Scripts, RTM & Defect Log', exit: 'Zero Sev-1 defects; RTM 100% covered' },
      { phase: '5. Deploy', activity: 'Cutover, role-based SOP training & hypercare monitoring', object: 'SWI1 / ME9F / F110', owner: 'Project Team & AP Lead', deliverable: 'Cutover Runbook, SOPs & SLA Dashboard', exit: '30-day stable run with SLA ≥ 95%' }
    ],
    asIs: [
      { step: '1', title: 'Email requisition', actor: 'Requesting employee', detail: 'Free-text request emailed to regional procurement without cost-center or budget validation.', controlGap: 'No structured intake or pre-commitment check.' },
      { step: '2', title: 'Manual PO entry', actor: 'Buyer', detail: 'Buyer keys a PO manually with ad-hoc approvals tracked outside the ERP.', controlGap: 'No threshold routing or SoD enforcement.' },
      { step: '3', title: 'Paper goods receipt', actor: 'Warehouse', detail: 'GR logged on paper slips and forwarded weekly to AP.', controlGap: 'No real-time MSEG/MKPF document.' },
      { step: '4', title: 'Manual invoice matching', actor: 'AP clerk', detail: 'Email invoice matched visually against PO and paper GR; duplicate postings occur.', controlGap: 'OMR6 tolerances and payment block R inactive.' }
    ],
    toBe: [
      { step: '1', title: 'Structured PR intake', actor: 'Requestor', detail: 'ME51N PR with mandatory cost center, material group, and availability-control budget check.', control: 'Completeness & budget validation at creation.' },
      { step: '2', title: 'Threshold-based approval', actor: 'Flexible Workflow', detail: 'SWDD scenario routes PR/PO by value band with substitute approvers and 24h/48h escalation.', control: 'SoD enforced; immutable SWI1 decision log.' },
      { step: '3', title: 'PO output & MIGO posting', actor: 'Buyer / Warehouse', detail: 'Approved PO dispatched via NAST/ME9F; warehouse posts GR in real time against the PO.', control: 'Three-way document linkage (EKKO–EKPO–MSEG).' },
      { step: '4', title: 'Automated 3-way match', actor: 'MIRO / OMR6', detail: 'Invoice verification applies PP ±2% (cap ₹5,000) and DQ 0% over-delivery; match runs touchless within tolerance.', control: 'Variance posts with payment block R and buyer alert.' },
      { step: '5', title: 'Controlled payment run', actor: 'F110 / FI-AP', detail: 'Only released, unblocked invoices enter the automatic payment proposal.', control: 'Blocked items excluded from F110; exception queue monitored daily.' }
    ],
    artifactTitle: 'Release Decision Table & Invoice Verification Tolerance Spec',
    artifactContent: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div class="font-semibold text-navy mb-2">Flexible Workflow Decision Table (SWDD)</div>
          <div class="overflow-x-auto">
            <table class="w-full text-xs text-left">
              <thead class="text-slate-500 uppercase"><tr><th class="pb-1.5">Net Value</th><th class="pb-1.5">Approval Chain</th><th class="pb-1.5">SLA</th></tr></thead>
              <tbody class="divide-y divide-slate-200 text-slate-700">
                <tr><td class="py-1.5 font-mono">≤ ₹50,000</td><td class="py-1.5">Dept Manager (buyer notified)</td><td class="py-1.5 font-mono">24h</td></tr>
                <tr><td class="py-1.5 font-mono">₹50,001–₹5,00,000</td><td class="py-1.5">Dept Head → Cost Center Owner</td><td class="py-1.5 font-mono">36h</td></tr>
                <tr><td class="py-1.5 font-mono">&gt; ₹5,00,000</td><td class="py-1.5">Director → Finance Controller</td><td class="py-1.5 font-mono">48h</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-xs text-slate-500 mt-2">Escalation via substitute approver on SLA breach; all decisions logged in <span class="font-mono">SWI1</span>.</p>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div class="font-semibold text-navy mb-2">Invoice Verification Tolerances (OMR6)</div>
          <ul class="space-y-1.5 text-xs text-slate-600">
            <li>• <strong>PP (Price Variance):</strong> ±2% with absolute cap ₹5,000 per line</li>
            <li>• <strong>DQ (Quantity Variance):</strong> 0% over-delivery; under-delivery within GR tolerance</li>
            <li>• <strong>Variance Action:</strong> Post invoice with payment block <span class="font-mono">R</span> + variance alert to buyer</li>
            <li>• <strong>Payment Selection:</strong> <span class="font-mono">F110</span> excludes blocked documents until resolved</li>
          </ul>
        </div>
      </div>`,
    uatHighlights: [
      { id: 'P2P-UAT-01', title: 'High-value PR dual-level routing', type: 'Functional + SoD', linkedRequirement: 'P2P-BR-02', preconditions: 'Flexible Workflow active; PR net value ₹6,00,000 with valid cost center', expected: 'SWDD routes sequentially to Director then Finance Controller; requester cannot approve own PR; SWI1 records both timestamps.', evidence: 'SWI1 workflow log + ME29N approval history', status: 'Passed' },
      { id: 'P2P-UAT-02', title: 'Price variance beyond ±2% tolerance', type: 'Negative / Tolerance', linkedRequirement: 'P2P-BR-04', preconditions: 'PO + MIGO GR posted; invoice unit price +3% above PO', expected: 'MIRO posts document with payment block R, raises variance alert to assigned buyer, and F110 proposal excludes the invoice.', evidence: 'RBKP block indicator + F110 proposal exclusion list', status: 'Passed' },
      { id: 'P2P-UAT-03', title: '48-hour unapproved PR escalation', type: 'SLA / Escalation', linkedRequirement: 'P2P-BR-03', preconditions: 'PR pending approval >48h; substitute approver maintained', expected: 'Workflow escalates to substitute approver, logs SLA breach in SWI1, and notifies cost center owner.', evidence: 'SWI1 escalation entry + notification log', status: 'Passed' },
      { id: 'P2P-UAT-04', title: 'Duplicate invoice prevention', type: 'Negative / Data Integrity', linkedRequirement: 'P2P-BR-05', preconditions: 'Invoice already posted for PO + GR combination', expected: 'Repeat MIRO submission is blocked by duplicate invoice check referencing existing RBKP/BSEG document.', evidence: 'MIRO error message + invoice verification log', status: 'Passed' }
    ],
    risks: [
      { risk: 'Approval bottleneck during month-end close', impact: 'Delayed PO release and GR posting', likelihood: 'Medium', mitigation: 'Substitute approver rules, 24h/48h reminder escalation, and capacity planning for close windows.', controlOwner: 'Procurement Lead' },
      { risk: 'Resistance from regional buyers using email orders', impact: 'Off-process spend and incomplete PR data', likelihood: 'High', mitigation: 'Role-based quick-reference SOPs, mandatory PR-before-PO validation, and 2-week hypercare floor support.', controlOwner: 'Change Manager / MM Lead' },
      { risk: 'Over-permissive OMR6 tolerances', impact: 'Silent leakage on price/quantity variances', likelihood: 'Low', mitigation: 'Finance-controlled tolerance keys with absolute cap and monthly variance exception review.', controlOwner: 'FI-AP Controller' }
    ],
    outcomes: [
      { outcome: 'Established an end-to-end digital audit trail for procurement commitments from PR to payment.', metricLink: '100% workflow-logged approvals', basis: 'SWI1 coverage across all PO value bands' },
      { outcome: 'Reduced late-payment penalties by eliminating paper GR lag and manual invoice matching.', metricLink: '₹4.2L/month penalty avoidance (representative)', basis: 'Baseline vs. post-go-live AP aging report' },
      { outcome: 'Shifted AP capacity from line-item matching to high-value variance exception handling.', metricLink: '94% touchless 3-way match', basis: 'MIRO automated posting rate over 30-day hypercare' }
    ],
    skills: ['SAP S/4HANA MM', 'FI-AP Integration', 'Flexible Workflow (SWDD/SWI1)', '3-Way Match & OMR6', 'OMR6 / NAST Output', 'F110 Payment Run', 'BPMN Swimlanes', 'UAT & RTM Design']
  },

  o2c: {
    id: 'o2c',
    shortLabel: 'O2C',
    badge: 'SD / FSCM / CRM • Order-to-Cash',
    accent: 'indigo',
    title: 'O2C Credit Block Visibility & FSCM Exception Management',
    subtitle: 'Connecting CRM order capture to S/4HANA FSCM credit exposure checks, prioritized credit-case worklists, and automated release-to-warehouse handoff.',
    meta: {
      industry: 'B2B Distribution & Manufacturing',
      role: 'ERP/CRM Business Analyst',
      durationMethod: '12 Weeks • Agile Scrum (6 Sprints)',
      landscape: 'SAP S/4HANA SD, FSCM Credit Management, CRM API',
      processId: 'O2C (SD–FSCM–CRM)',
      governance: 'Credit Policy & SLA Governance',
      integrationSurface: 'OData/REST + IDoc/SOAP alerting',
      objects: 'VA01 • VA02 • VL01N • VF01 • UKM_BP • UKM_CASE • FBL5N • SRT_MONI',
      representativeNote: 'Figures are representative of an anonymized, composite engagement.'
    },
    overview: [
      { label: 'Industry', value: 'B2B Distribution & Manufacturing' },
      { label: 'Role', value: 'ERP/CRM Business Analyst' },
      { label: 'Duration & Method', value: '12 Weeks • Agile Scrum (6 Sprints)' },
      { label: 'SAP Landscape', value: 'S/4HANA SD, FSCM Credit, CRM API' },
      { label: 'Process Scope', value: 'CRM Order → Credit Check → Delivery → Billing' },
      { label: 'Control Framework', value: 'Credit Limit Policy, SLA Escalation, Alert Dedup' }
    ],
    scenario: 'High-value orders created in CRM were silently placed on credit hold during the S/4HANA SD credit check. Neither the sales representative nor the warehouse received a status transition, so orders stalled until customer escalations. Credit analysts worked flat, unsorted VKM3/legacy queues with no visibility into customer tier or delivery SLA, averaging 38 hours per release decision (representative baseline).',
    challenges: [
      { title: 'Silent credit hold on CRM orders', detail: 'CRM displayed "Submitted" while SAP SD/FSCM blocked delivery without pushing the credit-block reason back to the CRM record.', controlGap: 'No bi-directional status propagation or event notification.' },
      { title: 'Unprioritized credit analyst queues', detail: 'Analysts processed unsorted credit cases without customer tier, exposure breakdown, or delivery SLA countdown.', controlGap: 'No risk-based worklist sorting or 24h escalation.' },
      { title: 'Manual sales-to-credit handoff', detail: 'Release requests and approvals moved over ad-hoc email threads with no structured audit record.', controlGap: 'No UKM_CASE decision trail or reason codes.' },
      { title: 'Stale AR inputs to credit exposure', detail: 'Intraday AR and billing updates lagged the credit check, distorting available credit limits.', controlGap: 'No scheduled reconciliation prior to peak order cutoffs.' }
    ],
    kpis: [
      { label: 'Credit Release Turnaround', baseline: '38 hrs', target: '11 hrs', value: '-70%', note: 'Blocked order to release decision', formula: 'Median(UKM_CASE release − block timestamp)', source: 'UKM_CASE + audit log' },
      { label: 'Silent Credit Holds', baseline: '22% of blocked orders', target: '0%', value: '0%', note: '15-minute notification SLA', formula: 'Blocked orders without status push ÷ total blocked', source: 'CRM order status + interface log' },
      { label: 'DSO Reduction', baseline: 'Baseline +6.5 days', target: 'Baseline', value: '-6.5 days', note: 'Proactive AR follow-up trigger', formula: 'Days Sales Outstanding from open AR / revenue', source: 'FBL5N + billing documents' },
      { label: 'On-Time Dispatch', baseline: '84%', target: '96.2%', value: '96.2%', note: 'Warehouse release reliability', formula: 'Deliveries shipped by SLA ÷ confirmed deliveries', source: 'VL01N / delivery scheduling' }
    ],
    architecture: {
      summary: 'An event-driven credit governance loop: CRM order creation triggers an FSCM exposure check on the BP credit segment; blocks create a UKM_CASE and push a status transition to CRM and a prioritized Fiori worklist, while release automatically unlocks VL01N delivery creation.',
      flow: [
        { step: '1', system: 'CRM Order Capture', tcode: 'CRM Order → VA01', interface: 'OData/REST API to S/4HANA SD', control: 'Idempotent order sync with credit-relevant fields (BP, value, requested delivery date)', sla: 'Real-time', monitoring: 'SRT_MONI / API log' },
        { step: '2', system: 'FSCM Credit Engine', tcode: 'UKM_BP / UKM_CASE', interface: 'S/4HANA Credit Check (BP credit segment)', control: 'Exposure = Open Sales Orders + Open Deliveries + Open AR vs. credit limit', sla: 'Real-time check', monitoring: 'UKM_CASE / SLG1' },
        { step: '3', system: 'Alert & Worklist Dispatch', tcode: 'Fiori Monitor Credit Cases', interface: 'OData/REST + IDoc/SOAP fallback', control: 'Status-transition deduplication; tier & delivery-SLA prioritization; 24h escalation', sla: '≤ 15 mins', monitoring: 'SRT_MONI / WE02 / BD87' },
        { step: '4', system: 'Delivery & Billing Release', tcode: 'VL01N / VF01 / FBL5N', interface: 'SD delivery → warehouse + FI-AR feedback', control: 'Credit release clears block flag; intraday AR sync refreshes exposure', sla: 'Same-day handoff', monitoring: 'Delivery monitor / FBL5N' }
      ]
    },
    matrix: [
      { phase: '1. Discover', activity: 'CRM vs. FSCM gap analysis & credit policy workshop', object: 'UKM_BP / UKM_CASE / VA01', owner: 'BA & Credit Manager', deliverable: 'Gap Analysis Matrix & Credit Rulebook', exit: 'Policy & rulebook agreed' },
      { phase: '2. Explore', activity: 'Dynamic exposure logic, worklist prioritization & alert model', object: 'FSCM Credit Mgmt / Fiori', owner: 'SD-FI Consultant & BA', deliverable: 'Agile Backlog, Epics & Sequence Diagram', exit: 'Sprint-ready backlog' },
      { phase: '3. Realize', activity: 'Notification API, status propagation & escalation build', object: 'OData / IDoc / REST', owner: 'Integration Team & BA', deliverable: 'Interface Spec & Notification Payload', exit: 'SIT verified in QAS' },
      { phase: '4. Verify', activity: 'End-to-end credit override & negative-limit UAT', object: 'VA02 / VL01N / VF01 / UKM_CASE', owner: 'Sales & Credit Team', deliverable: 'RTM, Test Scripts & Defect Log', exit: 'UAT sign-off; zero Sev-1' },
      { phase: '5. Deploy', activity: 'Rollout, SLA dashboarding & intraday AR sync scheduling', object: 'FBL5N / UKM_MY_DCDS', owner: 'Project Team & Credit Ops', deliverable: 'Training Deck, Playbook & SLA Dashboard', exit: 'Go-live stable for 30 days' }
    ],
    asIs: [
      { step: '1', title: 'CRM order submitted', actor: 'Sales Rep', detail: 'Order created in CRM and synced to SD without visible credit status.', controlGap: 'One-way sync; no credit status feedback.' },
      { step: '2', title: 'Silent credit block', actor: 'SAP SD / Legacy VKM3', detail: 'Static credit check locks delivery without notifying sales or warehouse.', controlGap: 'No automated alert or case visibility.' },
      { step: '3', title: 'Manual escalation', actor: 'Sales & Credit', detail: 'Rep discovers the hold days later via customer escalation and emails Credit Control.', controlGap: 'No prioritized worklist or SLA tracking.' },
      { step: '4', title: 'Manual release', actor: 'Credit Analyst', detail: 'Credit case reviewed in unsorted queue and released via email confirmation.', controlGap: 'No structured UKM_CASE decision audit trail.' }
    ],
    toBe: [
      { step: '1', title: 'Credit check on order creation', actor: 'VA01 / FSCM', detail: 'FSCM evaluates BP credit segment exposure (open orders + open deliveries + open AR) against the assigned credit limit.', control: 'Real-time check with deterministic exposure calculation.' },
      { step: '2', title: 'Case creation & alert push', actor: 'UKM_CASE + API', detail: 'Exceeded limit generates a UKM_CASE and pushes a status transition to CRM and the Credit Analyst worklist within 15 minutes.', control: 'Alert deduplication on status transitions only; SRT_MONI/WE02 error retry.' },
      { step: '3', title: 'Prioritized analyst review', actor: 'Fiori Worklist', detail: 'Cases sorted by customer tier, exposure amount, and remaining delivery SLA; unreviewed Tier-1 cases escalate at 24h.', control: 'Reason-coded release/override decision logged on UKM_CASE.' },
      { step: '4', title: 'Automatic fulfillment handoff', actor: 'VL01N / VF01', detail: 'Credit release clears the block flag and makes the order immediately eligible for warehouse picking without manual re-save.', control: 'Intraday FBL5N/AR sync refreshes exposure before peak cutoffs.' }
    ],
    artifactTitle: 'Credit Exposure Rule & Alert Interface Specification',
    artifactContent: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div class="font-semibold text-navy mb-1.5">FSCM Exposure Calculation</div>
          <code class="block bg-navy text-sky-300 p-2.5 rounded-lg text-xs font-mono">Exposure = Open SO Value + Open Delivery Value + Open AR − Credit Limit</code>
          <ul class="text-xs text-slate-600 mt-2 space-y-1">
            <li>• Evaluated per <span class="font-mono">BP</span> credit segment in <span class="font-mono">UKM_BP</span></li>
            <li>• Blocked order creates <span class="font-mono">UKM_CASE</span> with reason code</li>
            <li>• Intraday <span class="font-mono">FBL5N</span>/billing sync prevents stale AR</li>
          </ul>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div class="font-semibold text-navy mb-1.5">Alert & Retry Contract</div>
          <ul class="space-y-1.5 text-xs text-slate-600">
            <li>• <strong>Trigger:</strong> Status transition to credit block / released only</li>
            <li>• <strong>SLA:</strong> CRM + worklist push ≤ 15 mins; Tier-1 escalate at 24h</li>
            <li>• <strong>Transport:</strong> OData/REST primary; IDoc/SOAP fallback</li>
            <li>• <strong>Monitoring:</strong> <span class="font-mono">SRT_MONI</span>, <span class="font-mono">WE02</span>/<span class="font-mono">BD87</span> replay, <span class="font-mono">SLG1</span> logs</li>
          </ul>
        </div>
      </div>`,
    uatHighlights: [
      { id: 'O2C-UAT-01', title: 'Credit limit breach & case creation', type: 'Functional + Integration', linkedRequirement: 'O2C-BR-01', preconditions: 'BP credit limit set in UKM_BP; CRM order value exceeds remaining exposure', expected: 'Order sync creates UKM_CASE, credit block flag is set, and CRM status updates within 15 minutes with block reason.', evidence: 'UKM_CASE ID + CRM status timestamp + SRT_MONI log', status: 'Passed' },
      { id: 'O2C-UAT-02', title: 'Tier-1 worklist prioritization', type: 'Functional / Sorting', linkedRequirement: 'O2C-BR-02', preconditions: 'Multiple blocked cases across Tier-1 and Tier-3 customers with varying delivery dates', expected: 'Tier-1 cases with nearest delivery SLA appear first, with remaining SLA countdown and exposure breakdown.', evidence: 'Fiori worklist sort order screenshot', status: 'Passed' },
      { id: 'O2C-UAT-03', title: 'Post-release delivery handoff', type: 'Integration', linkedRequirement: 'O2C-BR-03', preconditions: 'Credit analyst releases case in Fiori; delivery not yet created', expected: 'Block flag clears, VL01N picks the order without re-save, and CRM reflects released status.', evidence: 'Delivery document + status propagation log', status: 'Passed' },
      { id: 'O2C-UAT-04', title: 'Alert deduplication on repeat sync', type: 'Negative / Idempotency', linkedRequirement: 'O2C-BR-04', preconditions: 'Order already in credit-block status; duplicate order sync received', expected: 'No duplicate notification is emitted; only status transitions trigger CRM/email alerts.', evidence: 'Notification log showing single alert per transition', status: 'Passed' }
    ],
    risks: [
      { risk: 'Stale AR data skewing real-time credit checks', impact: 'False credit blocks or unintended exposure', likelihood: 'Medium', mitigation: 'Scheduled intraday FI bank-statement and FBL5N reconciliation before peak order cutoffs.', controlOwner: 'FI-AR Lead' },
      { risk: 'Alert fatigue on repeat partial blocks', impact: 'Ignored credit notifications', likelihood: 'Medium', mitigation: 'Deduplicate alerts on status transitions only and prioritize by tier and SLA.', controlOwner: 'Credit Manager' },
      { risk: 'Interface failure delaying status propagation', impact: 'Silent holds reappear', likelihood: 'Low', mitigation: 'SRT_MONI/WE02 monitoring with automated Basis retry alert and one-click BD87 replay.', controlOwner: 'Integration / Basis Team' }
    ],
    outcomes: [
      { outcome: 'Eliminated uncommunicated credit holds by making block status visible in CRM within 15 minutes.', metricLink: '0% silent holds', basis: 'CRM vs. UKM_CASE status reconciliation' },
      { outcome: 'Aligned Sales, Credit Control, and Warehouse on a single SLA-prioritized case worklist.', metricLink: '-70% release turnaround (38h → 11h)', basis: 'Median UKM_CASE decision time' },
      { outcome: 'Shortened cash conversion through proactive AR triggers embedded in the O2C exception flow.', metricLink: '-6.5 days DSO', basis: 'Pre/post-go-live FBL5N aging comparison' }
    ],
    skills: ['SAP S/4HANA SD', 'FSCM Credit Management (UKM)', 'CRM-to-ERP Sync', 'OData / IDoc / REST', 'SRT_MONI / WE02 Monitoring', 'Agile User Stories', 'Gap Analysis', 'RTM']
  },

  sf: {
    id: 'sf',
    shortLabel: 'SuccessFactors',
    badge: 'Cloud HCM • SuccessFactors',
    accent: 'emerald',
    title: 'SuccessFactors Onboarding 2.0 Cross-Functional Orchestration',
    subtitle: 'Event-driven HR-to-IT-to-Facilities pre-boarding integration that eliminates Day-1 provisioning delays and enforces readiness tracking.',
    meta: {
      industry: 'IT Consulting Services',
      role: 'Cloud HCM Business Analyst',
      durationMethod: '10 Weeks • Agile (2-Week Sprints)',
      landscape: 'SuccessFactors RCM, ONB 2.0, Employee Central, ITSM API',
      processId: 'HCM–ONB (Offer → Day 1)',
      governance: 'PII Handling & Provisioning Access Control',
      integrationSurface: 'SF OData v2 / Integration Center / Integration Suite',
      objects: 'RCM • ONB 2.0 • EC Foundation Objects • odata/v2 • ITSM API',
      representativeNote: 'Figures are representative of an anonymized, composite engagement.'
    },
    overview: [
      { label: 'Industry', value: 'IT Consulting Services' },
      { label: 'Role', value: 'Cloud HCM Business Analyst' },
      { label: 'Duration & Method', value: '10 Weeks • Agile (2-Week Sprints)' },
      { label: 'SAP Landscape', value: 'SuccessFactors RCM, ONB 2.0, ITSM API' },
      { label: 'Process Scope', value: 'Offer Accept → Pre-boarding → Day-1 Readiness' },
      { label: 'Control Framework', value: 'Mandatory PII Validation, Revoke on Withdrawal' }
    ],
    scenario: 'At a growing IT consulting firm, new hires waited an average of 7 days after joining for laptops, email IDs, and system credentials because HR, IT, and Facilities coordinated manually over email. HR notified IT only 24–48 hours before the start date, leaving insufficient time for hardware imaging, while incomplete role/location data triggered repeated clarification loops (representative baseline).',
    challenges: [
      { title: 'Late cross-team notification', detail: 'HR informed IT and Facilities 24–48 hours before start date, below hardware imaging lead time.', controlGap: 'No event-driven T-30 orchestration trigger.' },
      { title: 'Incomplete candidate master data', detail: 'Missing role code, work location, and reporting manager caused repeated email clarifications and failed ticket creation.', controlGap: 'No mandatory field validation before API dispatch.' },
      { title: 'No consolidated readiness tracker', detail: 'HR leadership had no cross-cohort view of laptop, badge, and access task status before Day 1.', controlGap: 'No centralized ONB 2.0 dashboard with blocker alerts.' },
      { title: 'Uncontrolled rollback on withdrawal', detail: 'Offer declines and no-shows left provisioned hardware and active AD accounts unrecovered.', controlGap: 'No automated revoke payload to IT/Admin.' }
    ],
    kpis: [
      { label: 'Day-1 Readiness', baseline: '42%', target: '99%', value: '99%', note: 'All tasks complete before start', formula: 'Hires with zero open Day-1 tasks ÷ total hires', source: 'ONB 2.0 readiness dashboard' },
      { label: 'Provisioning Wait', baseline: '7 days', target: '0 days', value: '0 days', note: 'Completed pre-joining', formula: 'Median(credential ready date − start date), floor 0', source: 'ITSM ticket + ONB task timestamps' },
      { label: 'HR Admin Effort', baseline: 'Baseline', target: '-55%', value: '-55%', note: 'Automated checklists & tickets', formula: 'Manual touchpoints per hire vs. baseline', source: 'ONB 2.0 task audit log' },
      { label: 'New Hire CSAT', baseline: '3.7 / 5', target: '4.8 / 5', value: '4.8/5', note: 'Pre-boarding portal experience', formula: 'Mean pre-boarding survey score', source: 'ONB 2.0 survey' }
    ],
    architecture: {
      summary: 'Offer acceptance in Recruiting initiates ONB 2.0 at T-30; after candidate pre-boarding document validation and HR Ops approval, parallel OData v2 payloads dispatch tasks to ITSM, Identity/AD, and Facilities, with a readiness dashboard flagging blockers at T-48.',
      flow: [
        { step: '1', system: 'Recruiting (RCM) → ONB 2.0', tcode: 'RCM / ONB 2.0', interface: 'SF OData v2 (Initiate Onboarding)', control: 'Offer acceptance triggers ONB 2.0 record at T-30 with mapped EC foundation objects', sla: 'Real-time', monitoring: 'Integration Center job log' },
        { step: '2', system: 'Pre-Boarding Portal', tcode: 'ONB 2.0 To-Do', interface: 'SF Document Upload + PII validation', control: 'Mandatory tax, ID, and bank fields; document completeness gate', sla: 'T-21 days', monitoring: 'ONB task status report' },
        { step: '3', system: 'API Orchestrator', tcode: 'Integration Suite / Integration Center', interface: 'OData v2 + ITSM REST/AD connector', control: 'Parallel dispatch with idempotency key, field validation, retry/backoff on 429/5xx', sla: '≤ 5 mins', monitoring: 'Integration Suite Message Log' },
        { step: '4', system: 'Readiness Dashboard', tcode: 'ONB 2.0 Dashboard', interface: 'ITSM/AD status callback to ONB task state', control: 'Blocker alert at T-48; revoke payload on offer withdrawal/no-show', sla: 'T-48 check', monitoring: 'ONB readiness + SLG1' }
      ]
    },
    matrix: [
      { phase: '1. Discover', activity: 'Stakeholder RACI, handoff audit & PII data-flow review', object: 'RCM → ONB 2.0', owner: 'BA & HR Ops', deliverable: 'RACI Matrix & Data-Flow Map', exit: 'Roles and PII boundaries locked' },
      { phase: '2. Explore', activity: 'Pre-boarding checklist & OData payload/API contract design', object: 'OData v2 / ITSM / EC FO', owner: 'Integration Architect & BA', deliverable: 'Sequence Diagram & API Spec', exit: 'API spec & error contract approved' },
      { phase: '3. Realize', activity: 'ONB task checklists, Integration Suite iFlows & alerts build', object: 'ONB 2.0 / Integration Center', owner: 'SF Consultant & Integration Dev', deliverable: '2-Sprint Backlog & Config Guide', exit: 'SIT passed with negative tests' },
      { phase: '4. Verify', activity: 'Parallel provisioning & withdrawal rollback UAT', object: 'ITSM / AD / Facilities', owner: 'HR, IT & Admin', deliverable: 'UAT Script Pack & RTM', exit: '100% pass; zero PII defects' },
      { phase: '5. Deploy', activity: 'Go-live, readiness dashboard adoption & hypercare', object: 'SF Reporting / ONB Dashboard', owner: 'HR Operations', deliverable: 'Readiness Dashboard & Runbook', exit: 'Live adoption across cohorts' }
    ],
    asIs: [
      { step: '1', title: 'Offer accepted via email', actor: 'HR', detail: 'Signed PDF collected over email; onboarding details re-keyed manually.', controlGap: 'No structured RCM-to-ONB data handoff.' },
      { step: '2', title: 'Late manual IT/Facilities notice', actor: 'HR Ops', detail: 'IT and Admin notified 1–2 days before joining with incomplete role/location data.', controlGap: 'No T-30 trigger or mandatory field gate.' },
      { step: '3', title: 'Clarification loops', actor: 'IT / Admin', detail: 'Missing details trigger back-and-forth emails and delayed hardware imaging.', controlGap: 'No pre-boarding self-service validation.' },
      { step: '4', title: 'Week-1 waiting period', actor: 'New Hire', detail: 'New hire waits for laptop, credentials, and workspace assignment.', controlGap: 'No consolidated readiness tracker or T-48 blocker alert.' }
    ],
    toBe: [
      { step: '1', title: 'Offer-to-ONB auto-trigger', actor: 'RCM / ONB 2.0', detail: 'Signed offer in RCM spawns an ONB 2.0 record at T-30 with pre-mapped cost center, location, and reporting manager from EC.', control: 'Event-driven initiation with idempotency check.' },
      { step: '2', title: 'Pre-boarding self-service', actor: 'Candidate', detail: 'Candidate completes personal, tax, ID, and bank documentation through the pre-boarding portal.', control: 'Mandatory field validation and document completeness gate.' },
      { step: '3', title: 'Parallel API dispatch', actor: 'Integration Suite', detail: 'HR Ops validation fires parallel OData/REST payloads to ITSM (laptop/AD/email), Admin (badge/desk), and Manager (buddy/Week-1 plan).', control: 'Status-code validation, retry/backoff, and per-system message logging.' },
      { step: '4', title: 'Readiness & rollback control', actor: 'ONB 2.0 Dashboard', detail: 'Dashboard flags incomplete tasks at T-48; cancelled onboarding dispatches revoke payloads to reclaim hardware and disable AD IDs.', control: 'Time-bound blocker escalation and controlled de-provisioning.' }
    ],
    artifactTitle: 'Cross-Functional RACI & API Trigger Contract',
    artifactContent: `
      <div class="space-y-4 text-sm">
        <div class="overflow-x-auto">
          <table class="w-full border border-slate-200 rounded-xl overflow-hidden text-xs">
            <thead class="bg-slate-100 text-slate-700"><tr><th class="p-2.5 text-left">Onboarding Task</th><th class="p-2.5">HR Ops</th><th class="p-2.5">IT Desk</th><th class="p-2.5">Admin</th><th class="p-2.5">Manager</th></tr></thead>
            <tbody class="divide-y divide-slate-200 text-center">
              <tr><td class="p-2.5 text-left font-medium">Document Verification</td><td>R / A</td><td>I</td><td>I</td><td>I</td></tr>
              <tr><td class="p-2.5 text-left font-medium">Laptop / AD / Email</td><td>C</td><td>R / A</td><td>I</td><td>I</td></tr>
              <tr><td class="p-2.5 text-left font-medium">ID Badge &amp; Seating</td><td>I</td><td>I</td><td>R / A</td><td>C</td></tr>
              <tr><td class="p-2.5 text-left font-medium">Buddy &amp; Week-1 Plan</td><td>I</td><td>I</td><td>I</td><td>R / A</td></tr>
            </tbody>
          </table>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-xs text-slate-600">
          <strong class="text-navy">API Contract:</strong> <span class="font-mono">odata/v2</span> payload keyed by candidate ID + requisition ID; HTTP 2xx marks ONB task complete, 429/5xx triggers exponential backoff, and withdrawal emits an idempotent revoke payload to IT/Admin.
        </div>
      </div>`,
    uatHighlights: [
      { id: 'SF-UAT-01', title: 'Offer-to-ONB auto-trigger', type: 'Functional + Integration', linkedRequirement: 'SF-BR-01', preconditions: 'Candidate marked hired in RCM; EC foundation objects maintained', expected: 'ONB 2.0 record created at T-30 with pre-mapped cost center, location, and hiring manager; no duplicate on re-trigger.', evidence: 'ONB record ID + Integration Center job log', status: 'Passed' },
      { id: 'SF-UAT-02', title: 'Parallel ITSM & Facilities dispatch', type: 'Integration', linkedRequirement: 'SF-BR-02', preconditions: 'Pre-boarding checklist complete; HR Ops validation approved', expected: 'Simultaneous IT laptop/AD ticket and Admin badge task created via OData/REST with zero missing mandatory fields.', evidence: 'ITSM ticket ID + message log status 200', status: 'Passed' },
      { id: 'SF-UAT-03', title: 'Offer withdrawal / no-show rollback', type: 'Negative / Revoke', linkedRequirement: 'SF-BR-03', preconditions: 'Onboarding candidate cancelled before Day 1', expected: 'Revoke payloads dispatch to IT and Admin; hardware ticket cancelled and AD account disabled or never activated.', evidence: 'Revoke payload log + AD/ITSM confirmation', status: 'Passed' },
      { id: 'SF-UAT-04', title: 'T-48 readiness blocker escalation', type: 'SLA / Monitoring', linkedRequirement: 'SF-BR-04', preconditions: 'One IT task remains open at T-48 hours', expected: 'Dashboard flags blocker and escalates to HR Ops and IT Desk lead with candidate name and start date.', evidence: 'ONB dashboard alert + notification timestamp', status: 'Passed' }
    ],
    risks: [
      { risk: 'Last-minute start date changes breaking scheduled tasks', impact: 'Missed provisioning or premature ticket creation', likelihood: 'Medium', mitigation: 'Dynamic due-date recalculation rules synchronized to the revised date of joining field.', controlOwner: 'HR Ops Lead' },
      { risk: 'Incomplete candidate PII delaying background checks', impact: 'Blocked Day-1 readiness', likelihood: 'Medium', mitigation: 'Mandatory field validation and automated SMS/email nudges in the pre-boarding portal.', controlOwner: 'HR Ops / Data Privacy' },
      { risk: 'Downstream ITSM/AD interface outage', impact: 'Silent provisioning failure', likelihood: 'Low', mitigation: 'Integration Suite message monitoring with retry/backoff and T-48 blocker dashboard alert.', controlOwner: 'Integration Architect' }
    ],
    outcomes: [
      { outcome: 'Enabled productive Day-1 onboarding with laptops, credentials, and badges ready on arrival.', metricLink: '99% Day-1 readiness (from 42%)', basis: 'ONB 2.0 readiness dashboard across cohorts' },
      { outcome: 'Removed manual cross-team email handoffs and duplicate spreadsheet tracking.', metricLink: '-55% HR admin effort', basis: 'Manual touchpoint count per hire pre/post' },
      { outcome: 'Improved hiring manager accountability through automated buddy assignment and Week-1 plan checklists.', metricLink: '4.8/5 new-hire CSAT', basis: 'Post-onboarding survey' }
    ],
    skills: ['SuccessFactors ONB 2.0', 'RCM & Employee Central', 'SF OData v2 / Integration Center', 'SAP Integration Suite', 'RACI Modeling', 'ITSM/AD Orchestration', 'PII & Revoke Controls']
  },

  inv: {
    id: 'inv',
    shortLabel: 'Inventory KPI',
    badge: 'MM / Analytics • Supply Chain KPI',
    accent: 'amber',
    title: 'Inventory Replenishment Automation & KPI Analytics Dashboard',
    subtitle: 'Daily SAP MM extraction, ABC/ROP exception logic, and executive stockout, aging, and fill-rate reporting with ERP-reconciled metrics.',
    meta: {
      industry: 'Regional Wholesale Distribution',
      role: 'SAP MM & Analytics Business Analyst',
      durationMethod: '8 Weeks • Iterative Delivery',
      landscape: 'SAP S/4HANA MM (MARD/MARC/MSEG/MBEW), SQL, Power BI',
      processId: 'MM–INV (Replenishment & KPI)',
      governance: 'Data Reconciliation & Definition Governance',
      integrationSurface: 'Daily Extract → SQL Staging → Power BI / CDS',
      objects: 'MARD • MARC • MSEG • MBEW • MB52 • MMBE • MD04 • MRP Live',
      representativeNote: 'Figures are representative of an anonymized, composite engagement.'
    },
    overview: [
      { label: 'Industry', value: 'Regional Wholesale Distribution' },
      { label: 'Role', value: 'SAP MM & Analytics Business Analyst' },
      { label: 'Duration & Method', value: '8 Weeks • Iterative Delivery' },
      { label: 'SAP Landscape', value: 'SAP MM (MARD/MARC/MSEG), SQL, Power BI' },
      { label: 'Process Scope', value: 'Extract → ABC/ROP/ aging → Exception → Dashboard' },
      { label: 'Control Framework', value: '±0.1% ERP Reconciliation, KPI Definitions' }
    ],
    scenario: 'A regional distributor relied on weekly manual Excel exports of stock tables to plan replenishment. Planners were blind to intraday Class-A demand spikes, guessed order quantities rather than using lead-time demand and safety stock, and missed slow-moving inventory aging past 90 days. Executives saw plant- and SKU-level fill rates only in delayed monthly finance decks (representative baseline).',
    challenges: [
      { title: 'Weekly static snapshots', detail: 'Raw stock tables exported to Excel once a week left planners blind to intraday Class-A demand spikes.', controlGap: 'No daily automated extract or exception queue.' },
      { title: 'Heuristic order quantities', detail: 'Reorder quantities estimated from recent memory rather than lead-time demand, safety stock, and open PO transit qty.', controlGap: 'No ROP formula tied to MARC-MINBE / MRP signals.' },
      { title: 'Undetected aging stock', detail: 'Slow-moving items accumulated past 90 days with zero movement, locking up warehouse space and working capital.', controlGap: 'No last-movement aging bucket logic.' },
      { title: 'Delayed executive visibility', detail: 'Plant-level fill-rate and stockout metrics surfaced only in monthly finance review packs.', controlGap: 'No self-service, reconciled KPI dashboard.' }
    ],
    kpis: [
      { label: 'Class-A Stockout Rate', baseline: '19%', target: '9.9%', value: '-48%', note: 'Fast-moving Class-A SKUs', formula: 'Out-of-stock Class-A SKUs ÷ active Class-A SKUs', source: 'MARD-LABST + MARC-ABCINDIC' },
      { label: 'Dead Stock Aging', baseline: 'Baseline', target: '-32%', value: '-32%', note: '>90-day zero-movement value', formula: 'Value of >90-day zero-movement stock ÷ total inventory value', source: 'MSEG-BUDAT + MBEW valuation' },
      { label: 'Order Fill Rate', baseline: '86.1%', target: '97.4%', value: '97.4%', note: 'Complete-line fulfillment', formula: 'Complete order lines ÷ total order lines', source: 'SD delivery / billing line items' },
      { label: 'Planning Effort', baseline: '12 hrs/wk', target: '2 hrs/wk', value: '-10 hrs/wk', note: 'Daily batch automation', formula: 'Planner hours on manual exports ÷ week', source: 'Process time measurement' }
    ],
    architecture: {
      summary: 'A nightly extract of SAP MM stock, movement, and open-PO tables lands in a SQL staging model that computes ABC class, ROP exceptions, and aging buckets, flags actionable replenishment signals, and refreshes a Power BI (or S/4HANA CDS-based) executive dashboard reconciled to MB52/MMBE.',
      flow: [
        { step: '1', system: 'SAP MM Extract', tcode: 'MARD / MARC / MSEG / MBEW', interface: 'Nightly incremental extract (ODP/CDS or ETL)', control: 'Delta keyed by change document / posting date; open POs from EKPO', sla: 'Nightly batch', monitoring: 'ETL job log' },
        { step: '2', system: 'SQL Staging & KPI Model', tcode: 'SQL / ETL Engine', interface: 'Dimensional model (SKU × Plant × Day)', control: 'ABC classification (MARC-ABCINDIC), demand/lead-time stats, aging buckets 0–30 / 31–90 / >90', sla: '≤ 30 mins', monitoring: 'Data-quality checks' },
        { step: '3', system: 'ROP Exception Engine', tcode: 'MD04 / MRP Live / MARC-MINBE', interface: 'Exception list → Planner + PR suggestion', control: 'Flag when unrestricted + transit stock < ROP; >90-day zero movement → markdown review', sla: 'Daily alert', monitoring: 'Exception log' },
        { step: '4', system: 'Executive Dashboard', tcode: 'Power BI / S/4HANA CDS', interface: 'Incremental refresh + Plant/Warehouse/ABC slicers', control: 'Stock totals reconciled to MB52/MMBE within ±0.1%; governed KPI definitions', sla: 'Daily refresh', monitoring: 'MB52 / MMBE reconciliation report' }
      ]
    },
    matrix: [
      { phase: '1. Discover', activity: 'SKU consumption profiling, ABC classification & baseline KPI audit', object: 'MARD / MSEG / SQL', owner: 'BA & Supply Lead', deliverable: 'Baseline KPI Report & Data Dictionary', exit: 'Thresholds & KPI definitions agreed' },
      { phase: '2. Design', activity: 'ROP/safety-stock formula, aging logic & reconciliation spec', object: 'MARC-MINBE / MD04 / MB52', owner: 'MM Functional & BA', deliverable: 'Functional Spec & Data Model', exit: 'Formula validated by planners' },
      { phase: '3. Build', activity: 'Nightly ETL, exception alerts & BI semantic model', object: 'SQL / ETL / Power BI', owner: 'BI Dev & BA', deliverable: 'KPI Wireframe & Staging Model', exit: 'Data reconciled within ±0.1%' },
      { phase: '4. Verify', activity: 'Accuracy check vs. MB52/MMBE & exception-scenario UAT', object: 'MB52 / MMBE / MD04', owner: 'Planners & QA', deliverable: 'Validation Log & RTM', exit: 'Sign-off on reconciliation tolerance' },
      { phase: '5. Deploy', activity: 'Daily batch scheduling & executive rollout', object: 'Job Scheduler / Power BI', owner: 'Analytics Team', deliverable: 'Executive Dashboard & Runbook', exit: 'Active daily use for 30 days' }
    ],
    asIs: [
      { step: '1', title: 'Weekly Excel export', actor: 'Planner', detail: 'Raw stock tables exported once a week and visually scanned in Excel.', controlGap: 'No daily automated extract or exception queue.' },
      { step: '2', title: 'Heuristic ordering', actor: 'Planner', detail: 'Order quantities guessed from recent memory without lead-time demand or safety stock.', controlGap: 'No ROP calculation tied to MARC/MRP data.' },
      { step: '3', title: 'Undetected slow movers', actor: 'Warehouse / Finance', detail: 'Slow-moving inventory sits unnoticed for months, tying up working capital.', controlGap: 'No last-movement aging buckets.' },
      { step: '4', title: 'Delayed leadership reporting', actor: 'Finance', detail: 'Stockouts and fill rates surface only during delayed monthly finance reviews.', controlGap: 'No self-service reconciled KPI dashboard.' }
    ],
    toBe: [
      { step: '1', title: 'Automated daily extract', actor: 'ETL / ODP', detail: 'Nightly delta pulls unrestricted stock (MARD-LABST), open POs, consumption history, and valuation.', control: 'Reconciled to MB52/MMBE within ±0.1% tolerance.' },
      { step: '2', title: 'ABC, ROP & aging computation', actor: 'SQL Staging', detail: 'Computes ABC classification, turnover, lead-time demand, safety stock, ROP, and aging buckets (0–30 / 31–90 / >90 days).', control: 'Governed KPI formulas and last-movement date from MSEG-BUDAT.' },
      { step: '3', title: 'Daily exception alerts', actor: 'ROP Engine', detail: 'Stock below ROP generates a recommended PR quantity including open PO transit qty; >90-day zero movement triggers markdown review.', control: 'Planner-editable seasonality multipliers; exception audit log.' },
      { step: '4', title: 'Executive self-service dashboard', actor: 'Power BI / CDS', detail: 'Daily refresh with Plant, Warehouse, and ABC slicers for fill rate, stockout rate, and aging value.', control: 'Single governed metric layer with source-to-report lineage.' }
    ],
    artifactTitle: 'Replenishment Formula & Governed KPI Definitions',
    artifactContent: `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div class="font-semibold text-navy mb-1.5">Reorder Point &amp; Signal Logic</div>
          <code class="block bg-navy text-sky-300 p-2.5 rounded-lg text-xs font-mono">ROP = (Avg Daily Demand × Lead Time) + Safety Stock</code>
          <ul class="text-xs text-slate-600 mt-2 space-y-1">
            <li>• Trigger when <span class="font-mono">MARD-LABST + Open PO Qty &lt; ROP</span></li>
            <li>• MRP driver maintained in <span class="font-mono">MARC-MINBE</span> / <span class="font-mono">DISGR</span></li>
            <li>• Exceptions reviewed in <span class="font-mono">MD04</span> / MRP Live</li>
          </ul>
        </div>
        <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
          <div class="font-semibold text-navy mb-1.5">Governed Executive KPIs</div>
          <ul class="space-y-1.5 text-xs text-slate-600">
            <li>• <strong>Order Fill Rate:</strong> Complete lines ÷ total order lines × 100</li>
            <li>• <strong>Class-A Stockout Rate:</strong> Out-of-stock Class-A SKUs ÷ active Class-A SKUs</li>
            <li>• <strong>Aging Buckets:</strong> 0–30 / 31–90 / &gt;90 days since last <span class="font-mono">MSEG-BUDAT</span> movement</li>
            <li>• <strong>Reconciliation:</strong> Stock totals vs. <span class="font-mono">MB52</span>/<span class="font-mono">MMBE</span> within ±0.1%</li>
          </ul>
        </div>
      </div>`,
    uatHighlights: [
      { id: 'INV-UAT-01', title: 'Stock balance reconciliation vs. MB52/MMBE', type: 'Data Integrity', linkedRequirement: 'INV-BR-01', preconditions: 'Nightly extract loaded for all plants; no open posting-day movements', expected: 'Power BI unrestricted stock totals match live SAP MB52/MMBE within ±0.1% variance across every plant.', evidence: 'Reconciliation report per plant + SKU', status: 'Passed' },
      { id: 'INV-UAT-02', title: 'Class-A ROP alert triggering', type: 'Functional / Exception', linkedRequirement: 'INV-BR-02', preconditions: 'Class-A SKU stock + open PO transit qty below configured ROP', expected: 'Daily replenishment alert fires with recommended PR quantity including open PO transit qty and lead-time demand basis.', evidence: 'Exception alert record + MD04 cross-check', status: 'Passed' },
      { id: 'INV-UAT-03', title: '90+ day aging bucket classification', type: 'Functional / Logic', linkedRequirement: 'INV-BR-03', preconditions: 'SKU with last MSEG-BUDAT movement >90 days ago and positive MBEW valuation', expected: 'SKU classified in >90-day bucket with correct valuation and surfaced in slow-mover markdown review view.', evidence: 'Aging report + markdown review list', status: 'Passed' },
      { id: 'INV-UAT-04', title: 'Incremental refresh idempotency', type: 'Negative / ETL', linkedRequirement: 'INV-BR-04', preconditions: 'Same delta batch re-processed after transient failure', expected: 'No duplicate fact rows; snapshot totals remain unchanged and reconciliation stays within ±0.1%.', evidence: 'ETL job log + row-count check', status: 'Passed' }
    ],
    risks: [
      { risk: 'Seasonal demand spikes distorting trailing averages', impact: 'Over- or under-stated ROP', likelihood: 'Medium', mitigation: 'Exclude promotional outliers and introduce planner-editable seasonality multipliers.', controlOwner: 'Supply Planning Lead' },
      { risk: 'Inconsistent material master lead times in MARC', impact: 'Inaccurate ROP and PR suggestions', likelihood: 'Medium', mitigation: 'Pre-go-live data cleansing audit aligning vendor PO lead times with actual receipt history.', controlOwner: 'MM Data Steward' },
      { risk: 'Intraday movements causing reconciliation variance', impact: 'Trust erosion in dashboard figures', likelihood: 'Low', mitigation: 'Fixed nightly snapshot timestamp with documented cut-off and ±0.1% tolerance plus source lineage.', controlOwner: 'Analytics Team' }
    ],
    outcomes: [
      { outcome: 'Shifted supply planners from reactive weekly Excel scans to proactive daily exception management.', metricLink: '-10 hrs/week planning effort', basis: 'Process time measurement pre/post' },
      { outcome: 'Improved working capital visibility by exposing slow-moving and >90-day aging stock early enough for markdown action.', metricLink: '-32% dead stock aging', basis: 'Valuation of >90-day zero-movement stock' },
      { outcome: 'Gave leadership daily self-service visibility into plant-level service levels with reconciled KPI definitions.', metricLink: '97.4% order fill rate (from 86.1%)', basis: 'Governed fill-rate metric vs. SD line items' }
    ],
    skills: ['SAP S/4HANA MM', 'MARD / MARC / MSEG / MBEW', 'MRP Live / MD04 / MINBE', 'SQL & Data Modeling', 'Power BI / CDS Analytics', 'ABC Classification & ROP', 'Data Reconciliation (MB52/MMBE)']
  }
};
