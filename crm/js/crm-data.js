window.CRM_SCENARIOS = [
  {
    id: 'leads', label: 'Lead Management', kicker: '01 • Acquisition',
    title: 'Lead Capture, Scoring & Routing',
    subtitle: 'Normalize inbound demand, score fit and engagement, deduplicate against accounts, and route to the right owner with SLA tracking.',
    asIs: 'Manual spreadsheet uploads, unscored email inquiries, and ad-hoc owner assignment cause slow response and dropped leads.',
    toBe: 'Deterministic scoring model, mandatory field validation, duplicate check against existing accounts, and rule-based routing with 24h first-touch SLA.',
    kpis: ['Response SLA ≤ 24h', 'Lead→Opp conversion', 'Duplicate rate < 2%'],
    workspace: 'leads'
  },
  {
    id: 'pipeline', label: 'Pipeline & Forecast', kicker: '02 • Selling',
    title: 'Opportunity Pipeline & Weighted Forecast',
    subtitle: 'Advance deals through governed stages with probability-weighted forecasting, commit/best-case views, and coverage checks.',
    asIs: 'Static weekly CRM exports with optimistic, unweighted forecasts and no stage-exit criteria.',
    toBe: 'Stage-gated progression, probability-weighted value, and live commit/best-case/forecast rollups with coverage ratio.',
    kpis: ['Weighted pipeline', 'Win rate', 'Pipeline coverage 3x'],
    workspace: 'pipeline'
  },
  {
    id: 'quotes', label: 'Quote / CPQ', kicker: '03 • Selling',
    title: 'Quote Configuration & Approval Governance',
    subtitle: 'Build quotes from opportunities, enforce discount thresholds, and route approvals before order release.',
    asIs: 'Uncontrolled discounts in email quotes with no approval trail or standardized line items.',
    toBe: 'Structured line items, discount guardrails, tiered approval thresholds, and an immutable approval record before order creation.',
    kpis: ['Quote turnaround', 'Discount compliance', 'Quote→Order rate'],
    workspace: 'quotes'
  },
  {
    id: 'orders', label: 'Orders & Fulfillment', kicker: '04 • Fulfillment',
    title: 'Order Capture & Fulfillment Visibility',
    subtitle: 'Track order milestones from creation through credit clearance, picking, shipment, and delivery confirmation.',
    asIs: 'Sales cannot see fulfillment status; delivery delays surface only after customer escalation.',
    toBe: 'Milestone-based order status, automated handoff to fulfillment, and proactive exception alerts on blocked or late orders.',
    kpis: ['On-time delivery', 'Fill rate', 'Order cycle time'],
    workspace: 'orders'
  },
  {
    id: 'credit', label: 'Credit & Blocks', kicker: '05 • Risk',
    title: 'Credit Exposure Check & Block Release',
    subtitle: 'Evaluate open commitments against credit limits, place blocks deterministically, and govern overrides with reason codes.',
    asIs: 'Silent holds with no exposure breakdown and manual email approvals between sales and finance.',
    toBe: 'Transparent exposure calculation (open orders + open receivables vs. limit), reason-coded release workflow, and SLA escalation.',
    kpis: ['Silent blocks = 0', 'Release turnaround', 'Overdue exposure'],
    workspace: 'credit'
  },
  {
    id: 'customer360', label: 'Customer 360', kicker: '06 • Account',
    title: 'Unified Account View & Master Hygiene',
    subtitle: 'Consolidate contacts, opportunities, orders, cases, and activity history into a single governed account record.',
    asIs: 'Fragmented account duplicates across regions with no consolidated interaction timeline.',
    toBe: 'Golden account record with mandatory attributes, health score, deduplication workflow, and complete activity lineage.',
    kpis: ['Account completeness', 'Duplicate accounts', 'Health score coverage'],
    workspace: 'customer360'
  },
  {
    id: 'cases', label: 'Service Cases', kicker: '07 • Service',
    title: 'Case Triage, SLA & Escalation',
    subtitle: 'Prioritize service cases, monitor SLA burn-down, escalate breaches, and close with structured resolution codes.',
    asIs: 'Unsorted tickets with no priority matrix, SLA clock, or resolution taxonomy.',
    toBe: 'Priority/SLA matrix, automated escalation on breach risk, reassignment, and coded resolution with customer feedback.',
    kpis: ['First response SLA', 'Resolution time', 'Escalation rate'],
    workspace: 'cases'
  },
  {
    id: 'campaigns', label: 'Campaigns & ROI', kicker: '08 • Marketing',
    title: 'Campaign Attribution & Marketing ROI',
    subtitle: 'Trace sourced leads through opportunity and revenue conversion to compute campaign ROI and cost per opportunity.',
    asIs: 'Campaign performance measured only by raw lead counts with no downstream revenue attribution.',
    toBe: 'Source-to-revenue attribution chain, ROI calculation, and channel efficiency comparison.',
    kpis: ['Campaign ROI', 'Cost per opportunity', 'Source conversion'],
    workspace: 'campaigns'
  },
  {
    id: 'onboarding', label: 'Onboarding & Retention', kicker: '09 • Lifecycle',
    title: 'Customer Onboarding & Churn Risk',
    subtitle: 'Run a structured post-sale readiness checklist and monitor account health indicators for early churn intervention.',
    asIs: 'Handoff to account management is informal; declining usage is detected only at renewal.',
    toBe: 'Checklist-driven onboarding, health scoring from adoption and case load, and proactive retention playbooks.',
    kpis: ['Day-30 readiness', 'Health score ≥ 70', 'Renewal retention'],
    workspace: 'onboarding'
  },
  {
    id: 'partners', label: 'Partner Channel', kicker: '10 • Channel',
    title: 'Partner Deal Registration & Commissions',
    subtitle: 'Register partner-sourced opportunities, check conflict rules, and calculate tiered commissions on closed revenue.',
    asIs: 'Untracked partner deals causing channel conflict and manual commission disputes.',
    toBe: 'Deal registration with conflict check, partner tier governance, and transparent commission calculation.',
    kpis: ['Partner-sourced revenue', 'Registration compliance', 'Commission accuracy'],
    workspace: 'partners'
  },
  {
    id: 'analytics', label: 'Analytics & KPIs', kicker: '11 • Insights',
    title: 'Revenue, Pipeline & SLA Analytics',
    subtitle: 'Review live funnel conversion, stage aging, win rate by owner, and case SLA compliance from shared sandbox state.',
    asIs: 'Manual monthly spreadsheets assembled from multiple systems with inconsistent KPI definitions.',
    toBe: 'Single governed metric layer recalculated instantly from every scenario action with clear source lineage.',
    kpis: ['Funnel conversion', 'Weighted forecast', 'SLA compliance'],
    workspace: 'analytics'
  },
  {
    id: 'governance', label: 'Data Governance', kicker: '12 • Trust',
    title: 'Data Quality, Deduplication & Audit',
    subtitle: 'Enforce mandatory fields, resolve duplicate account candidates, and inspect the full audit trail of sandbox actions.',
    asIs: 'Incomplete records, duplicate accounts, and no trace of who changed critical customer or deal data.',
    toBe: 'Mandatory field gates, side-by-side duplicate merge/reject decisions, and an immutable action audit log.',
    kpis: ['Mandatory field pass', 'Duplicates resolved', '100% action audit'],
    workspace: 'governance'
  }
];

window.CRM_STAGES = ['Discovery', 'Qualification', 'Proposal', 'Negotiation', 'Closed Won', 'Closed Lost'];
window.CRM_STAGE_PROB = { Discovery: 0.15, Qualification: 0.35, Proposal: 0.6, Negotiation: 0.8, 'Closed Won': 1, 'Closed Lost': 0 };
window.CRM_LEAD_STATUS = ['New', 'Qualified', 'Converted', 'Disqualified'];
window.CRM_ORDER_STATUS = ['Created', 'Credit Check', 'Released', 'Pick / Pack', 'Shipped', 'Delivered'];

window.CRM_SEED = function () {
  return {
    accounts: [
      { id: 'A-101', name: 'Northstar Manufacturing', industry: 'Manufacturing', tier: 'Strategic', owner: 'Maya Chen', health: 84, creditLimit: 480000, openOrders: 210000, receivables: 95000, contacts: 6, region: 'North', onboarding: ['Master data verified', 'Billing setup', 'Kickoff call', 'Admin training'], onboardingDone: [true, true, true, false] },
      { id: 'A-102', name: 'Bluepeak Retail Group', industry: 'Retail', tier: 'Enterprise', owner: 'Daniel Ortiz', health: 61, creditLimit: 320000, openOrders: 190000, receivables: 165000, contacts: 9, region: 'East', onboarding: ['Master data verified', 'Billing setup', 'Kickoff call', 'Admin training'], onboardingDone: [true, true, false, false] },
      { id: 'A-103', name: 'Cedar Logistics LLP', industry: 'Logistics', tier: 'Mid-Market', owner: 'Priya Nair', health: 92, creditLimit: 180000, openOrders: 60000, receivables: 25000, contacts: 4, region: 'West', onboarding: ['Master data verified', 'Billing setup', 'Kickoff call', 'Admin training'], onboardingDone: [true, true, true, true] },
      { id: 'A-104', name: 'Vertex Tech Services', industry: 'Technology', tier: 'Strategic', owner: 'Maya Chen', health: 76, creditLimit: 550000, openOrders: 340000, receivables: 120000, contacts: 11, region: 'South', onboarding: ['Master data verified', 'Billing setup', 'Kickoff call', 'Admin training'], onboardingDone: [true, true, true, true] },
      { id: 'A-105', name: 'Harborline Foods', industry: 'Distribution', tier: 'Mid-Market', owner: 'Liam Brooks', health: 48, creditLimit: 140000, openOrders: 80000, receivables: 72000, contacts: 3, region: 'East', onboarding: ['Master data verified', 'Billing setup', 'Kickoff call', 'Admin training'], onboardingDone: [true, false, false, false] },
      { id: 'A-106', name: 'Northstar Mfg. Inc.', industry: 'Manufacturing', tier: 'Strategic', owner: 'Maya Chen', health: 80, creditLimit: 480000, openOrders: 0, receivables: 0, contacts: 2, region: 'North', onboarding: ['Master data verified', 'Billing setup', 'Kickoff call', 'Admin training'], onboardingDone: [true, false, false, false] },
      { id: 'A-107', name: 'Solstice Energy Co.', industry: 'Energy', tier: 'Enterprise', owner: 'Daniel Ortiz', health: 88, creditLimit: 620000, openOrders: 155000, receivables: 40000, contacts: 7, region: 'West', onboarding: ['Master data verified', 'Billing setup', 'Kickoff call', 'Admin training'], onboardingDone: [true, true, true, true] },
      { id: 'A-108', name: 'Aurora Health Systems', industry: 'Healthcare', tier: 'Enterprise', owner: 'Priya Nair', health: 69, creditLimit: 400000, openOrders: 120000, receivables: 88000, contacts: 8, region: 'South', onboarding: ['Master data verified', 'Billing setup', 'Kickoff call', 'Admin training'], onboardingDone: [true, true, true, false] }
    ],
    leads: [
      { id: 'L-201', name: 'Elena Rossi', company: 'Northstar Manufacturing', title: 'Procurement Lead', source: 'Webinar', score: 86, status: 'New', owner: 'Maya Chen', value: 95000, industry: 'Manufacturing', created: '2026-12-18' },
      { id: 'L-202', name: 'Marcus Hale', company: 'Bluepeak Retail Group', title: 'VP Operations', source: 'Website', score: 72, status: 'Qualified', owner: 'Daniel Ortiz', value: 140000, industry: 'Retail', created: '2026-12-16' },
      { id: 'L-203', name: 'Sofia Alvarez', company: 'Cedar Logistics LLP', title: 'IT Director', source: 'Referral', score: 91, status: 'Qualified', owner: 'Priya Nair', value: 64000, industry: 'Logistics', created: '2026-12-15' },
      { id: 'L-204', name: 'Noah Kim', company: 'Vertex Tech Services', title: 'Head of Sales Ops', source: 'Campaign', score: 54, status: 'New', owner: 'Maya Chen', value: 82000, industry: 'Technology', created: '2026-12-20' },
      { id: 'L-205', name: 'Aisha Patel', company: 'Harborline Foods', title: 'Finance Manager', source: 'Website', score: 41, status: 'New', owner: 'Liam Brooks', value: 38000, industry: 'Distribution', created: '2026-12-21' },
      { id: 'L-206', name: 'Oliver Grant', company: 'Solstice Energy Co.', title: 'Supply Chain Lead', source: 'Referral', score: 88, status: 'Converted', owner: 'Daniel Ortiz', value: 175000, industry: 'Energy', created: '2026-12-10' },
      { id: 'L-207', name: 'Mei Lin', company: 'Aurora Health Systems', title: 'Systems Analyst', source: 'Webinar', score: 67, status: 'New', owner: 'Priya Nair', value: 71000, industry: 'Healthcare', created: '2026-12-19' },
      { id: 'L-208', name: 'Rohan Mehta', company: 'CrestlineMedia', title: 'Marketing Lead', source: 'Campaign', score: 33, status: 'Disqualified', owner: 'Liam Brooks', value: 22000, industry: 'Media', created: '2026-12-12' },
      { id: 'L-209', name: 'Clara Novak', company: 'Bluepeak Retail Group', title: 'Category Manager', source: 'Website', score: 78, status: 'New', owner: 'Daniel Ortiz', value: 56000, industry: 'Retail', created: '2026-12-22' },
      { id: 'L-210', name: 'Samuel Adeyemi', company: 'Vertex Tech Services', title: 'Delivery Manager', source: 'Referral', score: 81, status: 'Qualified', owner: 'Maya Chen', value: 110000, industry: 'Technology', created: '2026-12-14' }
    ],
    opportunities: [
      { id: 'O-301', name: 'Annual Supply Platform', accountId: 'A-101', stage: 'Negotiation', owner: 'Maya Chen', value: 240000, closeDate: '2027-01-15', source: 'Webinar', partnerId: null },
      { id: 'O-302', name: 'Store Analytics Rollout', accountId: 'A-102', stage: 'Proposal', owner: 'Daniel Ortiz', value: 185000, closeDate: '2027-02-01', source: 'Website', partnerId: 'P-401' },
      { id: 'O-303', name: 'Fleet Visibility Suite', accountId: 'A-103', stage: 'Qualification', owner: 'Priya Nair', value: 92000, closeDate: '2027-02-20', source: 'Referral', partnerId: null },
      { id: 'O-304', name: 'CRM Integration Program', accountId: 'A-104', stage: 'Negotiation', owner: 'Maya Chen', value: 310000, closeDate: '2027-01-28', source: 'Campaign', partnerId: 'P-402' },
      { id: 'O-305', name: 'Cold-chain Monitoring', accountId: 'A-105', stage: 'Discovery', owner: 'Liam Brooks', value: 74000, closeDate: '2027-03-10', source: 'Website', partnerId: null },
      { id: 'O-306', name: 'Renewal + Expansion', accountId: 'A-107', stage: 'Closed Won', owner: 'Daniel Ortiz', value: 160000, closeDate: '2026-12-12', source: 'Referral', partnerId: 'P-401' },
      { id: 'O-307', name: 'Patient Portal Connectivity', accountId: 'A-108', stage: 'Proposal', owner: 'Priya Nair', value: 130000, closeDate: '2027-02-14', source: 'Webinar', partnerId: null },
      { id: 'O-308', name: 'Legacy Data Cleanup', accountId: 'A-102', stage: 'Closed Lost', owner: 'Daniel Ortiz', value: 45000, closeDate: '2026-12-05', source: 'Campaign', partnerId: null }
    ],
    quotes: [
      { id: 'Q-501', opportunityId: 'O-301', accountId: 'A-101', discount: 6, status: 'Approved', approval: 'Auto (≤ 10%)', date: '2026-12-17' },
      { id: 'Q-502', opportunityId: 'O-302', accountId: 'A-102', discount: 14, status: 'Pending Approval', approval: 'Manager (10–20%)', date: '2026-12-20' },
      { id: 'Q-503', opportunityId: 'O-304', accountId: 'A-104', discount: 22, status: 'Pending Approval', approval: 'Director (> 20%)', date: '2026-12-21' },
      { id: 'Q-504', opportunityId: 'O-307', accountId: 'A-108', discount: 4, status: 'Draft', approval: 'Auto (≤ 10%)', date: '2026-12-22' },
      { id: 'Q-505', opportunityId: 'O-306', accountId: 'A-107', discount: 8, status: 'Approved', approval: 'Auto (≤ 10%)', date: '2026-12-08' }
    ],
    orders: [
      { id: 'ORD-701', quoteId: 'Q-501', accountId: 'A-101', value: 225600, status: 'Released', creditHold: false, delivery: '2027-01-05', owner: 'Maya Chen' },
      { id: 'ORD-702', quoteId: 'Q-505', accountId: 'A-107', value: 147200, status: 'Shipped', creditHold: false, delivery: '2026-12-26', owner: 'Daniel Ortiz' },
      { id: 'ORD-703', quoteId: 'Q-502', accountId: 'A-102', value: 159100, status: 'Credit Check', creditHold: true, delivery: '2027-02-08', owner: 'Daniel Ortiz' },
      { id: 'ORD-704', quoteId: 'Q-503', accountId: 'A-104', value: 241800, status: 'Credit Check', creditHold: true, delivery: '2027-02-02', owner: 'Maya Chen' },
      { id: 'ORD-705', quoteId: 'Q-504', accountId: 'A-108', value: 124800, status: 'Created', creditHold: false, delivery: '2027-02-20', owner: 'Priya Nair' },
      { id: 'ORD-706', quoteId: null, accountId: 'A-103', value: 88000, status: 'Delivered', creditHold: false, delivery: '2026-12-11', owner: 'Priya Nair' }
    ],
    cases: [
      { id: 'C-601', accountId: 'A-102', subject: 'Invoice discrepancy on shipment #8821', priority: 'High', status: 'Open', slaHours: 8, remainingHours: 2, owner: 'Support Desk A', resolution: '' },
      { id: 'C-602', accountId: 'A-105', subject: 'Portal login failure for regional users', priority: 'Critical', status: 'Escalated', slaHours: 4, remainingHours: -1, owner: 'Tier 2 Escalations', resolution: '' },
      { id: 'C-603', accountId: 'A-101', subject: 'Bulk import template clarification', priority: 'Medium', status: 'Open', slaHours: 24, remainingHours: 17, owner: 'Support Desk B', resolution: '' },
      { id: 'C-604', accountId: 'A-104', subject: 'API rate limit increase request', priority: 'Medium', status: 'In Progress', slaHours: 24, remainingHours: 9, owner: 'Integration Support', resolution: '' },
      { id: 'C-605', accountId: 'A-103', subject: 'Quarterly usage report export', priority: 'Low', status: 'Closed', slaHours: 48, remainingHours: 40, owner: 'Support Desk A', resolution: 'Report delivered' },
      { id: 'C-606', accountId: 'A-108', subject: 'Missing PO reference on order', priority: 'High', status: 'Open', slaHours: 8, remainingHours: 5, owner: 'Support Desk B', resolution: '' }
    ],
    campaigns: [
      { id: 'CMP-801', name: 'Q4 Supply Chain Webinar', channel: 'Webinar', spend: 18000, source: 'Webinar' },
      { id: 'CMP-802', name: 'Retail Analytics Digital', channel: 'Paid Search', spend: 24000, source: 'Website' },
      { id: 'CMP-803', name: 'Partner Co-Marketing', channel: 'Partner', spend: 15000, source: 'Referral' },
      { id: 'CMP-804', name: 'H2 Pipeline Acceleration', channel: 'Email', spend: 11000, source: 'Campaign' }
    ],
    partners: [
      { id: 'P-401', name: 'Meridian Systems Partner', tier: 'Gold', commissionRate: 0.12, region: 'East' },
      { id: 'P-402', name: 'Apex Consulting Alliance', tier: 'Platinum', commissionRate: 0.15, region: 'South' },
      { id: 'P-403', name: 'Northline Resellers', tier: 'Silver', commissionRate: 0.09, region: 'North' },
      { id: 'P-404', name: 'Cobalt Cloud Works', tier: 'Gold', commissionRate: 0.12, region: 'West' }
    ],
    duplicates: [
      { id: 'D-01', left: 'A-101', right: 'A-106', reason: 'Same legal entity & region; naming variation', fieldDiffs: ['Legal suffix (Inc. vs none)', 'Billing contact', 'Region: North'] },
      { id: 'D-02', left: 'A-102', right: 'A-108', reason: 'Shared parent group, distinct operating units', fieldDiffs: ['Industry: Retail vs Healthcare', 'Owner: Daniel vs Priya'] }
    ],
    scoreModel: { fit: 30, engagement: 25, budget: 25, recency: 20 },
    activities: [
      { id: 'ACT-1', ts: '2026-12-22 09:15', type: 'Call', text: 'Discovery call logged with Elena Rossi (Northstar Manufacturing).', user: 'Maya Chen' },
      { id: 'ACT-2', ts: '2026-12-21 14:40', type: 'Email', text: 'Credit documentation requested for Bluepeak Retail Group.', user: 'Daniel Ortiz' },
      { id: 'ACT-3', ts: '2026-12-20 11:05', type: 'Note', text: 'Quote Q-502 prepared for 14% discount approval.', user: 'Daniel Ortiz' }
    ],
    audit: [
      { id: 'AUD-1', ts: '2026-12-22 09:15', action: 'Lead Touch', detail: 'L-201 scored 86 and assigned to Maya Chen' },
      { id: 'AUD-2', ts: '2026-12-21 14:40', action: 'Credit Hold', detail: 'ORD-703 held pending exposure review for A-102' }
    ],
    seq: 900
  };
};
