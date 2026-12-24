let CRM = window.CRM_SEED();
let crmScenario = 'leads';
let crmSearchText = '';
let crmFilterState = {};
let crmDetail = null;
let crmAccountSelected = 'A-101';
let crmAccountTab = 'overview';
let crmCampaignSelected = 'CMP-801';
let crmQuoteDraft = { opportunityId: 'O-301', discount: 5, lines: [
  { sku: 'CORE', desc: 'Platform license', qty: 1, price: 120000 },
  { sku: 'IMPL', desc: 'Implementation services', qty: 1, price: 45000 }
] };
let crmScoreDraft = { fit: 4, engagement: 3, budget: 4, recency: 3 };
let crmVerdict = null;
let crmLastDetailTrigger = null;

const crmMoney = n => '$' + Math.round(Number(n) || 0).toLocaleString('en-US');
const crmEsc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const crmAccount = id => CRM.accounts.find(a => a.id === id);
const crmLead = id => CRM.leads.find(l => l.id === id);
const crmOpp = id => CRM.opportunities.find(o => o.id === id);
const crmQuote = id => CRM.quotes.find(q => q.id === id);
const crmOrder = id => CRM.orders.find(o => o.id === id);
const crmCase = id => CRM.cases.find(c => c.id === id);
const crmNextId = prefix => prefix + (++CRM.seq);
const crmStamp = () => new Date().toISOString().replace('T', ' ').slice(0, 16);

function crmLog(action, detail) {
  CRM.audit.unshift({ id: crmNextId('AUD-'), ts: crmStamp(), action, detail });
  CRM.activities.unshift({ id: crmNextId('ACT-'), ts: crmStamp(), type: action, text: detail, user: 'Sandbox User' });
  if (CRM.audit.length > 40) CRM.audit.length = 40;
  if (CRM.activities.length > 40) CRM.activities.length = 40;
}

function crmToast(msg, tone = 'ok') {
  const root = document.getElementById('crm-toast-root');
  if (!root) return;
  const cls = tone === 'warn' ? 'bg-amber-500' : tone === 'bad' ? 'bg-rose-600' : 'bg-emerald-600';
  const el = document.createElement('div');
  el.className = `animate-pop ${cls} text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-xl shadow-xl ring-1 ring-white/20`;
  el.textContent = msg;
  root.appendChild(el);
  if (window.Motion) Motion.pop(el);
  setTimeout(() => el.remove(), 3200);
}

function crmExposure(acc) {
  return (Number(acc.openOrders) || 0) + (Number(acc.receivables) || 0);
}

function crmQuoteTotal(q) {
  const opp = crmOpp(q.opportunityId);
  const base = opp ? opp.value : 100000;
  return Math.round(base * (1 - (Number(q.discount) || 0) / 100));
}

function crmApprovalTier(discount) {
  if (discount <= 10) return 'Auto (≤ 10%)';
  if (discount <= 20) return 'Manager (10–20%)';
  return 'Director (> 20%)';
}

function crmRefreshGlides() {
  if (window.Motion) document.querySelectorAll('[data-glide-group]').forEach(g => Motion.syncGlide(g));
}

function crmBadge(text, tone = 'slate') {
  const tones = {
    sap: 'bg-blue-50 text-sap border-blue-200',
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    slate: 'bg-slate-100 text-slate-600 border-slate-200'
  };
  return `<span class="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${tones[tone] || tones.slate}">${crmEsc(text)}</span>`;
}

function crmGlideGroup(items, active, attr, shape = 'rounded-xl') {
  return `<div data-glide-group data-glide-class="bg-sap" data-glide-shape="${shape === 'pill' ? 'pill' : ''}" class="relative inline-flex flex-wrap items-center gap-1 p-1 bg-white border border-slate-200 ${shape} shadow-sm">
    ${items.map(it => `<button type="button" data-glide-btn data-active="${it === active ? 'true' : 'false'}" data-squash="x" ${attr}="${crmEsc(it)}" class="relative z-10 px-3 py-1.5 rounded-${shape === 'pill' ? 'full' : 'lg'} text-xs font-semibold transition-colors duration-200 hover:text-sap ${it === active ? 'text-white' : 'text-slate-600'}">${crmEsc(it)}</button>`).join('')}
  </div>`;
}

function crmTable(headers, rows) {
  if (!rows.length) return `<div class="p-8 text-center text-xs text-slate-500">No records match the current filter.</div>`;
  return `<div class="overflow-x-auto"><table class="w-full text-left text-xs md:text-sm">
    <thead class="bg-navy text-white text-[11px] uppercase tracking-wider"><tr>${headers.map(h => `<th class="px-4 py-3 whitespace-nowrap">${h}</th>`).join('')}</tr></thead>
    <tbody class="divide-y divide-slate-100">${rows.join('')}</tbody>
  </table></div>`;
}

function crmRenderHeader() {
  const s = window.CRM_SCENARIOS.find(x => x.id === crmScenario) || window.CRM_SCENARIOS[0];
  const el = document.getElementById('crm-scenario-header');
  if (!el) return;
  el.innerHTML = `
    <div class="mb-6 reveal transition-all duration-500 ease-out motion-reduce:transition-none">
      <div class="text-xs font-bold uppercase tracking-wider text-sap">${s.kicker}</div>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-navy mt-1">${s.title}</h2>
      <p class="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">${s.subtitle}</p>
      <div class="flex flex-wrap gap-1.5 mt-3">${s.kpis.map(k => `<span class="px-2.5 py-1 rounded-full bg-blue-50 text-sap text-[11px] font-semibold">${crmEsc(k)}</span>`).join('')}</div>
    </div>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-7 reveal transition-all duration-500 ease-out motion-reduce:transition-none">
      <div class="bg-amber-50/70 border border-amber-200 rounded-2xl p-4">
        <div class="text-[10px] font-bold uppercase tracking-wider text-amber-700 mb-1.5">As-Is Control Gap</div>
        <p class="text-xs text-slate-700 leading-relaxed">${s.asIs}</p>
      </div>
      <div class="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4">
        <div class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 mb-1.5">To-Be Governed Process</div>
        <p class="text-xs text-slate-700 leading-relaxed">${s.toBe}</p>
      </div>
    </div>`;
}

function crmRenderGlobalKpis() {
  const el = document.getElementById('crm-global-kpis');
  if (!el) return;
  const pipeline = CRM.opportunities.filter(o => !['Closed Won', 'Closed Lost'].includes(o.stage)).reduce((s, o) => s + o.value, 0);
  const weighted = CRM.opportunities.reduce((s, o) => s + o.value * (window.CRM_STAGE_PROB[o.stage] || 0), 0);
  const holds = CRM.orders.filter(o => o.creditHold).length;
  const openCases = CRM.cases.filter(c => c.status !== 'Closed').length;
  const breaches = CRM.cases.filter(c => c.remainingHours < 0 && c.status !== 'Closed').length;
  const completeness = Math.round(CRM.accounts.filter(a => a.owner && a.tier && a.creditLimit > 0).length / CRM.accounts.length * 100);
  const items = [
    { label: 'Open Pipeline', value: crmMoney(pipeline), tone: 'text-sap', hint: `${CRM.opportunities.filter(o => !['Closed Won', 'Closed Lost'].includes(o.stage)).length} active deals` },
    { label: 'Weighted Forecast', value: crmMoney(weighted), tone: 'text-navy', hint: 'Stage-probability adjusted' },
    { label: 'Credit Holds', value: String(holds), tone: holds ? 'text-rose-600' : 'text-emerald-700', hint: 'Orders awaiting release' },
    { label: 'Open Cases', value: String(openCases), tone: 'text-amber-700', hint: `${breaches} SLA breached` },
    { label: 'Account Completeness', value: `${completeness}%`, tone: 'text-emerald-700', hint: `${CRM.accounts.length} accounts` }
  ];
  el.innerHTML = `<div data-stagger class="grid grid-cols-2 lg:grid-cols-5 gap-3">${items.map(i => `
    <div data-stagger-item class="bg-white border border-slate-200/90 rounded-2xl p-4 shadow-sm hover:-translate-y-0.5 transition-all duration-300">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${i.label}</div>
      <div class="text-xl sm:text-2xl font-extrabold ${i.tone} mt-1">${i.value}</div>
      <div class="text-[11px] text-slate-500 mt-0.5">${i.hint}</div>
    </div>`).join('')}</div>`;
}

function crmMatches(text) {
  const q = crmSearchText.trim().toLowerCase();
  return !q || String(text).toLowerCase().includes(q);
}

function crmWsLeads() {
  const status = crmFilterState.leadStatus || 'All';
  const rows = CRM.leads.filter(l => (status === 'All' || l.status === status) && crmMatches(`${l.name} ${l.company} ${l.source} ${l.owner} ${l.id}`));
  const score = Math.min(100, crmScoreDraft.fit * 20 + crmScoreDraft.engagement * 15 + crmScoreDraft.budget * 15 + crmScoreDraft.recency * 10);
  const route = score >= 80 ? 'Priority AE + 4h SLA' : score >= 60 ? 'Standard AE + 24h SLA' : 'Nurture Campaign';
  const select = (key, label) => `<label class="block text-[11px] font-bold text-slate-600 mb-1">${label}</label>
    <select onchange="crmScoreChange('${key}', this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-sap/40">
      ${[1,2,3,4,5].map(v => `<option value="${v}" ${crmScoreDraft[key] === v ? 'selected' : ''}>${v} / 5</option>`).join('')}
    </select>`;
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-4 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm spotlight-card">
        <div class="text-[10px] font-bold uppercase tracking-wider text-sap">Interactive Scoring Simulator</div>
        <h3 class="text-base font-bold text-navy mt-1">Lead Qualification Model</h3>
        <div class="grid grid-cols-2 gap-3 mt-4">${select('fit', 'ICP Fit')}${select('engagement', 'Engagement')}${select('budget', 'Budget Signal')}${select('recency', 'Recency')}</div>
        <button type="button" onclick="crmRunLeadScore()" data-squash class="magnetic ripple-btn relative overflow-hidden w-full mt-4 py-2.5 rounded-xl bg-gradient-to-r from-sap to-sky-500 text-white text-xs font-semibold shadow-md shadow-sap/20 transition-all duration-300 ease-spring">Compute Score &amp; Route</button>
        <div id="crm-score-result" class="mt-4 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs">
          <div class="flex items-center justify-between"><span class="font-semibold text-slate-600">Composite Score</span><span class="font-mono text-lg font-extrabold text-navy">${score}</span></div>
          <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden mt-2"><div class="h-full rounded-full ${score >= 80 ? 'bg-emerald-500' : score >= 60 ? 'bg-sap' : 'bg-amber-500'} transition-[width] duration-500 ease-out" style="width:${score}%"></div></div>
          <div class="mt-3 text-slate-700"><strong>Routing:</strong> ${route}</div>
        </div>
      </div>
      <div class="lg:col-span-8 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <div class="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div><h3 class="text-base font-bold text-navy">Lead Queue (${rows.length})</h3><p class="text-[11px] text-slate-500">Qualify, convert to opportunity, or inspect full history.</p></div>
          <div class="flex flex-wrap items-center gap-2">
            ${crmGlideGroup(['All', ...window.CRM_LEAD_STATUS], status, 'data-lead-status', 'pill')}
            <input type="text" value="${crmEsc(crmSearchText)}" oninput="crmSearch(this.value)" placeholder="Search leads..." class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs w-40 focus:outline-none focus:ring-2 focus:ring-sap/40" />
          </div>
        </div>
        ${crmTable(['Lead', 'Company / Source', 'Score', 'Status', 'Actions'], rows.map(l => `
          <tr class="hover:bg-slate-50 transition-colors">
            <td class="px-4 py-3"><button onclick="crmOpenDetail('lead','${l.id}',this)" class="text-left"><div class="font-bold text-navy hover:text-sap">${crmEsc(l.name)}</div><div class="text-[10px] text-slate-500 font-mono">${l.id} • ${crmEsc(l.title)}</div></button></td>
            <td class="px-4 py-3 text-slate-600">${crmEsc(l.company)}<div class="text-[10px] text-slate-400">${crmEsc(l.source)} • ${crmEsc(l.owner)}</div></td>
            <td class="px-4 py-3"><div class="flex items-center gap-2"><span class="font-mono font-bold ${l.score >= 80 ? 'text-emerald-700' : 'text-sap'}">${l.score}</span><div class="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-sap rounded-full" style="width:${l.score}%"></div></div></div></td>
            <td class="px-4 py-3">${crmBadge(l.status, l.status === 'Converted' ? 'emerald' : l.status === 'Disqualified' ? 'rose' : l.status === 'Qualified' ? 'sap' : 'slate')}</td>
            <td class="px-4 py-3 whitespace-nowrap">${l.status === 'New' ? `<button onclick="crmLeadAction('${l.id}','Qualified')" data-squash class="px-2.5 py-1 rounded-lg bg-blue-50 text-sap text-[11px] font-semibold hover:bg-blue-100">Qualify</button>` : ''}${l.status === 'Qualified' ? `<button onclick="crmLeadAction('${l.id}','Converted')" data-squash class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-semibold hover:bg-emerald-100">Convert → Opp</button>` : ''}${l.status === 'New' || l.status === 'Qualified' ? `<button onclick="crmLeadAction('${l.id}','Disqualified')" data-squash class="ml-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 text-[11px] font-semibold">Disqualify</button>` : '<span class="text-[11px] text-slate-400">—</span>'}</td>
          </tr>`))}
      </div>
    </div>`;
}

function crmWsPipeline() {
  const stageFilter = crmFilterState.stage || 'All';
  const active = CRM.opportunities.filter(o => !['Closed Won', 'Closed Lost'].includes(o.stage));
  const weighted = active.reduce((s, o) => s + o.value * window.CRM_STAGE_PROB[o.stage], 0);
  const commit = active.filter(o => o.stage === 'Negotiation').reduce((s, o) => s + o.value, 0);
  const best = active.reduce((s, o) => s + o.value, 0);
  const rows = CRM.opportunities.filter(o => (stageFilter === 'All' || o.stage === stageFilter) && crmMatches(`${o.name} ${o.owner} ${o.id}`));
  return `
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
      ${[['Total Active', crmMoney(best), 'text-navy'], ['Weighted Forecast', crmMoney(weighted), 'text-sap'], ['Commit (Negotiation)', crmMoney(commit), 'text-emerald-700'], ['Coverage Ratio', (best / Math.max(1, weighted) * 3).toFixed(1) + 'x', 'text-indigo-600']].map(([l, v, c]) => `
        <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm"><div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${l}</div><div class="text-xl font-extrabold ${c} mt-1">${v}</div></div>`).join('')}
    </div>
    <div class="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
      <div class="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div><h3 class="text-base font-bold text-navy">Opportunity Pipeline</h3><p class="text-[11px] text-slate-500">Advance stages to see weighted forecast update instantly.</p></div>
        <div class="flex flex-wrap items-center gap-2">
          ${crmGlideGroup(['All', ...window.CRM_STAGES], stageFilter, 'data-stage-filter', 'pill')}
          <input type="text" value="${crmEsc(crmSearchText)}" oninput="crmSearch(this.value)" placeholder="Search deals..." class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs w-40 focus:outline-none focus:ring-2 focus:ring-sap/40" />
        </div>
      </div>
      ${crmTable(['Opportunity', 'Account', 'Stage', 'Value', 'Weighted', 'Owner', 'Actions'], rows.map(o => {
        const acc = crmAccount(o.accountId);
        const prob = Math.round((window.CRM_STAGE_PROB[o.stage] || 0) * 100);
        return `<tr class="hover:bg-slate-50 transition-colors">
          <td class="px-4 py-3"><button onclick="crmOpenDetail('opportunity','${o.id}',this)" class="font-bold text-navy hover:text-sap text-left">${crmEsc(o.name)}<div class="text-[10px] font-mono text-slate-400">${o.id} • ${crmEsc(o.source)}</div></button></td>
          <td class="px-4 py-3 text-slate-600">${crmEsc(acc ? acc.name : o.accountId)}</td>
          <td class="px-4 py-3">${crmBadge(o.stage, o.stage === 'Closed Won' ? 'emerald' : o.stage === 'Closed Lost' ? 'rose' : 'sap')}<div class="text-[10px] text-slate-400 mt-0.5">${prob}% probability</div></td>
          <td class="px-4 py-3 font-mono font-semibold text-navy">${crmMoney(o.value)}</td>
          <td class="px-4 py-3 font-mono text-sap">${crmMoney(o.value * (window.CRM_STAGE_PROB[o.stage] || 0))}</td>
          <td class="px-4 py-3 text-slate-600">${crmEsc(o.owner)}</td>
          <td class="px-4 py-3 whitespace-nowrap"><button onclick="crmMoveStage('${o.id}',-1)" data-squash class="px-2 py-1 rounded-lg bg-slate-100 text-slate-600 text-[11px]">←</button><button onclick="crmMoveStage('${o.id}',1)" data-squash class="ml-1 px-2 py-1 rounded-lg bg-blue-50 text-sap text-[11px] font-semibold">→</button></td>
        </tr>`;
      }))}
    </div>`;
}

function crmWsQuotes() {
  const draftTotal = crmQuoteDraft.lines.reduce((s, l) => s + l.qty * l.price, 0) * (1 - crmQuoteDraft.discount / 100);
  const options = CRM.opportunities.filter(o => !['Closed Lost'].includes(o.stage)).map(o => `<option value="${o.id}" ${crmQuoteDraft.opportunityId === o.id ? 'selected' : ''}>${crmEsc(o.name)} — ${crmMoney(o.value)}</option>`).join('');
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm spotlight-card">
        <div class="text-[10px] font-bold uppercase tracking-wider text-sap">Quote Builder</div>
        <h3 class="text-base font-bold text-navy mt-1">Configure &amp; Request Approval</h3>
        <label class="block text-[11px] font-bold text-slate-600 mt-4 mb-1">Opportunity</label>
        <select onchange="crmQuoteDraftChange('opportunityId', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white">${options}</select>
        <div class="mt-4 space-y-2">
          <div class="text-[11px] font-bold text-slate-600">Line Items</div>
          ${crmQuoteDraft.lines.map((l, i) => `
            <div class="grid grid-cols-12 gap-2 items-center bg-slate-50 border border-slate-200 rounded-xl p-2 text-xs">
              <div class="col-span-6 font-semibold text-navy truncate">${crmEsc(l.desc)}<div class="text-[10px] font-mono text-slate-400">${l.sku}</div></div>
              <div class="col-span-2"><input type="number" min="1" value="${l.qty}" onchange="crmQuoteLine(${i},'qty',this.value)" class="w-full px-1.5 py-1 rounded-lg border border-slate-200 text-center" /></div>
              <div class="col-span-3"><input type="number" min="0" step="1000" value="${l.price}" onchange="crmQuoteLine(${i},'price',this.value)" class="w-full px-1.5 py-1 rounded-lg border border-slate-200 text-right font-mono" /></div>
              <div class="col-span-1 text-right"><button onclick="crmRemoveQuoteLine(${i})" data-squash class="text-rose-600 font-bold">×</button></div>
            </div>`).join('')}
        </div>
        <button onclick="crmAddQuoteLine()" data-squash class="mt-2 text-[11px] font-semibold text-sap hover:underline">+ Add line item</button>
        <div class="grid grid-cols-2 gap-3 mt-4">
          <div><label class="block text-[11px] font-bold text-slate-600 mb-1">Discount %</label><input type="number" min="0" max="60" value="${crmQuoteDraft.discount}" onchange="crmQuoteDraftChange('discount', this.value)" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" /></div>
          <div><label class="block text-[11px] font-bold text-slate-600 mb-1">Approval Tier</label><div class="px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-navy">${crmApprovalTier(Number(crmQuoteDraft.discount))}</div></div>
        </div>
        <div class="mt-4 p-3 rounded-xl bg-navy text-white flex items-center justify-between"><span class="text-xs text-slate-300">Net Quote Total</span><span class="text-lg font-extrabold">${crmMoney(draftTotal)}</span></div>
        <button onclick="crmCreateQuote()" data-squash class="magnetic ripple-btn relative overflow-hidden w-full mt-4 py-2.5 rounded-xl bg-gradient-to-r from-sap to-sky-500 text-white text-xs font-semibold shadow-md shadow-sap/20 transition-all duration-300 ease-spring">Create Quote</button>
      </div>
      <div class="lg:col-span-7 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <div class="p-5 border-b border-slate-100"><h3 class="text-base font-bold text-navy">Quote Register (${CRM.quotes.length})</h3><p class="text-[11px] text-slate-500">Approving generates an order in the Orders &amp; Credit scenarios.</p></div>
        ${crmTable(['Quote', 'Opportunity', 'Discount', 'Net Value', 'Approval', 'Status', 'Action'], CRM.quotes.map(q => {
          const opp = crmOpp(q.opportunityId);
          return `<tr class="hover:bg-slate-50 transition-colors">
            <td class="px-4 py-3 font-mono font-bold text-sap">${q.id}</td>
            <td class="px-4 py-3 text-slate-700">${crmEsc(opp ? opp.name : q.opportunityId)}</td>
            <td class="px-4 py-3 font-mono">${q.discount}%</td>
            <td class="px-4 py-3 font-mono font-semibold text-navy">${crmMoney(crmQuoteTotal(q))}</td>
            <td class="px-4 py-3 text-slate-600">${crmEsc(q.approval)}</td>
            <td class="px-4 py-3">${crmBadge(q.status, q.status === 'Approved' ? 'emerald' : q.status === 'Pending Approval' ? 'amber' : 'slate')}</td>
            <td class="px-4 py-3">${q.status !== 'Approved' ? `<button onclick="crmApproveQuote('${q.id}')" data-squash class="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-semibold hover:bg-emerald-100">Approve → Order</button>` : '<span class="text-[11px] text-emerald-700 font-semibold">Released</span>'}</td>
          </tr>`;
        }))}
      </div>
    </div>`;
}

function crmWsOrders() {
  const rows = CRM.orders.filter(o => crmMatches(`${o.id} ${o.accountId} ${o.status} ${o.owner}`));
  return `
    <div class="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
      <div class="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div><h3 class="text-base font-bold text-navy">Order Fulfillment Board</h3><p class="text-[11px] text-slate-500">Advance milestones or trigger a credit check; blocked orders cannot progress.</p></div>
        <input type="text" value="${crmEsc(crmSearchText)}" oninput="crmSearch(this.value)" placeholder="Search orders..." class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs w-44 focus:outline-none focus:ring-2 focus:ring-sap/40" />
      </div>
      ${crmTable(['Order', 'Account', 'Value', 'Milestone', 'Credit', 'Delivery', 'Actions'], rows.map(o => {
        const acc = crmAccount(o.accountId);
        const idx = window.CRM_ORDER_STATUS.indexOf(o.status);
        return `<tr class="hover:bg-slate-50 transition-colors">
          <td class="px-4 py-3"><button onclick="crmOpenDetail('order','${o.id}',this)" class="font-mono font-bold text-sap hover:underline">${o.id}</button></td>
          <td class="px-4 py-3 text-slate-700">${crmEsc(acc ? acc.name : o.accountId)}</td>
          <td class="px-4 py-3 font-mono font-semibold text-navy">${crmMoney(o.value)}</td>
          <td class="px-4 py-3">${crmBadge(o.status, o.status === 'Delivered' ? 'emerald' : o.creditHold ? 'rose' : 'sap')}<div class="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden mt-1"><div class="h-full bg-sap rounded-full transition-[width] duration-500" style="width:${Math.round((idx + 1) / window.CRM_ORDER_STATUS.length * 100)}%"></div></div></td>
          <td class="px-4 py-3">${o.creditHold ? crmBadge('Held', 'rose') : crmBadge('Clear', 'emerald')}</td>
          <td class="px-4 py-3 font-mono text-slate-600">${o.delivery}</td>
          <td class="px-4 py-3 whitespace-nowrap"><button onclick="crmCheckCredit('${o.id}')" data-squash class="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-[11px] font-semibold">Credit Check</button><button onclick="crmAdvanceOrder('${o.id}')" data-squash class="ml-1 px-2.5 py-1 rounded-lg bg-blue-50 text-sap text-[11px] font-semibold">Advance →</button></td>
        </tr>`;
      }))}
    </div>`;
}

function crmWsCredit() {
  const blocked = CRM.orders.filter(o => o.creditHold);
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <div class="p-5 border-b border-slate-100"><h3 class="text-base font-bold text-navy">Account Credit Exposure</h3><p class="text-[11px] text-slate-500">Exposure = Open Orders + Open Receivables vs. Credit Limit.</p></div>
        ${crmTable(['Account', 'Limit', 'Exposure', 'Utilization', 'Verdict', 'Action'], CRM.accounts.map(a => {
          const exp = crmExposure(a);
          const pct = Math.round(exp / a.creditLimit * 100);
          const over = exp > a.creditLimit;
          return `<tr class="hover:bg-slate-50 transition-colors">
            <td class="px-4 py-3"><button onclick="crmOpenDetail('account','${a.id}',this)" class="font-bold text-navy hover:text-sap">${crmEsc(a.name)}<div class="text-[10px] font-mono text-slate-400">${a.id} • ${a.tier}</div></button></td>
            <td class="px-4 py-3 font-mono">${crmMoney(a.creditLimit)}</td>
            <td class="px-4 py-3 font-mono font-semibold text-navy">${crmMoney(exp)}</td>
            <td class="px-4 py-3"><div class="flex items-center gap-2"><div class="w-20 h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full ${over ? 'bg-rose-500' : pct > 80 ? 'bg-amber-500' : 'bg-emerald-500'} rounded-full" style="width:${Math.min(100, pct)}%"></div></div><span class="font-mono text-[11px] ${over ? 'text-rose-700' : 'text-slate-600'}">${pct}%</span></div></td>
            <td class="px-4 py-3">${over ? crmBadge('Hold', 'rose') : pct > 80 ? crmBadge('Watch', 'amber') : crmBadge('Clear', 'emerald')}</td>
            <td class="px-4 py-3"><button onclick="crmEvaluateCredit('${a.id}')" data-squash class="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-semibold">Evaluate</button></td>
          </tr>`;
        }))}
      </div>
      <div class="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm">
        <div class="flex items-center justify-between"><h3 class="text-base font-bold text-navy">Blocked Orders (${blocked.length})</h3>${crmBadge('Reason-coded release', 'amber')}</div>
        <div class="mt-4 space-y-3">
          ${blocked.length ? blocked.map(o => {
            const acc = crmAccount(o.accountId);
            return `<div class="bg-rose-50/60 border border-rose-200 rounded-2xl p-4 text-xs">
              <div class="flex items-center justify-between gap-2"><span class="font-mono font-bold text-rose-700">${o.id}</span><span class="font-mono font-semibold text-navy">${crmMoney(o.value)}</span></div>
              <div class="text-slate-700 font-semibold mt-1">${crmEsc(acc ? acc.name : o.accountId)}</div>
              <div class="text-slate-500 mt-1">Exposure ${crmMoney(crmExposure(acc))} / Limit ${crmMoney(acc.creditLimit)}</div>
              <div class="flex items-center gap-2 mt-3"><select id="crm-reason-${o.id}" class="flex-1 px-2 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px]"><option>Finance-approved override</option><option>Payment received</option><option>Credit limit increased</option><option>Document correction</option></select><button onclick="crmReleaseCredit('${o.id}')" data-squash class="px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-semibold">Release</button></div>
            </div>`;
          }).join('') : '<div class="p-8 text-center text-xs text-slate-500">No blocked orders. Run a credit check on an order to simulate a hold.</div>'}
        </div>
        <div id="crm-credit-verdict" class="mt-4"></div>
      </div>
    </div>`;
}

function crmWsCustomer360() {
  const acc = crmAccount(crmAccountSelected) || CRM.accounts[0];
  const tabs = ['overview', 'opportunities', 'orders', 'cases', 'activities'];
  const opps = CRM.opportunities.filter(o => o.accountId === acc.id);
  const orders = CRM.orders.filter(o => o.accountId === acc.id);
  const cases = CRM.cases.filter(c => c.accountId === acc.id);
  const acts = CRM.activities.slice(0, 8);
  let body = '';
  if (crmAccountTab === 'overview') {
    body = `<div class="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">${[
      ['Industry', acc.industry], ['Tier', acc.tier], ['Owner', acc.owner], ['Region', acc.region],
      ['Contacts', acc.contacts], ['Health Score', acc.health + ' / 100'], ['Credit Limit', crmMoney(acc.creditLimit)], ['Exposure', crmMoney(crmExposure(acc))]
    ].map(([l, v]) => `<div class="bg-slate-50 border border-slate-200 rounded-xl p-3"><div class="text-[10px] font-bold uppercase text-slate-400">${l}</div><div class="font-bold text-navy mt-1">${crmEsc(v)}</div></div>`).join('')}</div>`;
  } else if (crmAccountTab === 'opportunities') {
    body = opps.length ? opps.map(o => `<div class="flex items-center justify-between p-3 rounded-xl border border-slate-200 text-xs"><span class="font-bold text-navy">${crmEsc(o.name)}</span>${crmBadge(o.stage, 'sap')}<span class="font-mono">${crmMoney(o.value)}</span></div>`).join('') : '<div class="text-xs text-slate-500 p-4">No opportunities.</div>';
  } else if (crmAccountTab === 'orders') {
    body = orders.length ? orders.map(o => `<div class="flex items-center justify-between p-3 rounded-xl border border-slate-200 text-xs"><span class="font-mono font-bold text-sap">${o.id}</span>${crmBadge(o.status, o.creditHold ? 'rose' : 'emerald')}<span class="font-mono">${crmMoney(o.value)}</span></div>`).join('') : '<div class="text-xs text-slate-500 p-4">No orders.</div>';
  } else if (crmAccountTab === 'cases') {
    body = cases.length ? cases.map(c => `<div class="flex items-center justify-between p-3 rounded-xl border border-slate-200 text-xs"><span class="font-bold text-navy">${crmEsc(c.subject)}</span>${crmBadge(c.priority, c.priority === 'Critical' ? 'rose' : 'amber')}<span>${c.status}</span></div>`).join('') : '<div class="text-xs text-slate-500 p-4">No service cases.</div>';
  } else {
    body = acts.map(a => `<div class="flex items-start gap-3 p-3 border-b border-slate-100 text-xs"><span class="font-mono text-[10px] text-slate-400 shrink-0">${a.ts}</span><div><div class="font-bold text-navy">${crmEsc(a.type)}</div><div class="text-slate-600">${crmEsc(a.text)}</div></div></div>`).join('');
  }
  return `
    <div class="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
      <div class="p-5 border-b border-slate-100">
        <div class="text-[10px] font-bold uppercase tracking-wider text-sap">Golden Account Selector</div>
        <div class="flex flex-wrap gap-1.5 mt-2">${CRM.accounts.map(a => `<button onclick="crmSelectAccount('${a.id}')" data-squash="x" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${a.id === acc.id ? 'bg-sap text-white shadow-sm' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${crmEsc(a.name)}</button>`).join('')}</div>
      </div>
      <div class="p-6 bg-navy text-white flex flex-wrap items-center justify-between gap-4">
        <div><div class="text-[10px] font-bold uppercase tracking-widest text-sky-400">${acc.id} • ${acc.tier} Account</div><h3 class="text-2xl font-extrabold mt-1">${crmEsc(acc.name)}</h3><div class="text-xs text-slate-300 mt-1">Owner: ${crmEsc(acc.owner)} • ${acc.region} Region</div></div>
        <div class="text-right"><div class="text-[10px] uppercase tracking-wider text-slate-400">Health Score</div><div class="text-3xl font-extrabold ${acc.health >= 70 ? 'text-emerald-400' : 'text-amber-400'}">${acc.health}</div></div>
      </div>
      <div class="p-5 border-b border-slate-100 flex flex-wrap gap-1.5">${tabs.map(t => `<button onclick="crmAccountTabSelect('${t}')" data-squash="x" class="px-3 py-1.5 rounded-xl text-xs font-semibold transition-all duration-200 ${t === crmAccountTab ? 'bg-navy text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${t.charAt(0).toUpperCase() + t.slice(1)}</button>`).join('')}</div>
      <div class="p-5 space-y-2">${body}</div>
    </div>`;
}

function crmWsCases() {
  const prio = crmFilterState.casePriority || 'All';
  const rows = CRM.cases.filter(c => (prio === 'All' || c.priority === prio) && crmMatches(`${c.id} ${c.subject} ${c.owner}`));
  return `
    <div class="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
      <div class="p-5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
        <div><h3 class="text-base font-bold text-navy">Service Case Queue</h3><p class="text-[11px] text-slate-500">Negative SLA remaining indicates a breach requiring escalation.</p></div>
        <div class="flex flex-wrap items-center gap-2">${crmGlideGroup(['All', 'Critical', 'High', 'Medium', 'Low'], prio, 'data-case-priority', 'pill')}<input type="text" value="${crmEsc(crmSearchText)}" oninput="crmSearch(this.value)" placeholder="Search cases..." class="px-3 py-1.5 rounded-xl border border-slate-200 text-xs w-40 focus:outline-none focus:ring-2 focus:ring-sap/40" /></div>
      </div>
      ${crmTable(['Case', 'Account', 'Priority', 'SLA Remaining', 'Status', 'Actions'], rows.map(c => {
        const acc = crmAccount(c.accountId);
        const breached = c.remainingHours < 0 && c.status !== 'Closed';
        const pct = Math.max(0, Math.min(100, Math.round((c.remainingHours / c.slaHours) * 100)));
        return `<tr class="hover:bg-slate-50 transition-colors">
          <td class="px-4 py-3"><button onclick="crmOpenDetail('case','${c.id}',this)" class="font-bold text-navy hover:text-sap text-left">${crmEsc(c.subject)}<div class="text-[10px] font-mono text-slate-400">${c.id}</div></button></td>
          <td class="px-4 py-3 text-slate-600">${crmEsc(acc ? acc.name : c.accountId)}</td>
          <td class="px-4 py-3">${crmBadge(c.priority, c.priority === 'Critical' ? 'rose' : c.priority === 'High' ? 'amber' : 'slate')}</td>
          <td class="px-4 py-3"><div class="flex items-center gap-2"><span class="font-mono text-[11px] ${breached ? 'text-rose-700 font-bold' : 'text-slate-600'}">${c.remainingHours < 0 ? c.remainingHours + 'h' : c.remainingHours + 'h'}</span><div class="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full ${breached ? 'bg-rose-500' : 'bg-emerald-500'} rounded-full" style="width:${pct}%"></div></div></div></td>
          <td class="px-4 py-3">${crmBadge(c.status, c.status === 'Closed' ? 'emerald' : c.status === 'Escalated' ? 'rose' : c.status === 'In Progress' ? 'sap' : 'amber')}</td>
          <td class="px-4 py-3 whitespace-nowrap">${c.status !== 'Closed' ? `<button onclick="crmCaseAction('${c.id}','Escalate')" data-squash class="px-2 py-1 rounded-lg bg-rose-50 text-rose-700 text-[11px] font-semibold">Escalate</button><button onclick="crmCaseAction('${c.id}','Reassign')" data-squash class="ml-1 px-2 py-1 rounded-lg bg-blue-50 text-sap text-[11px] font-semibold">Reassign</button><button onclick="crmCaseAction('${c.id}','Close')" data-squash class="ml-1 px-2 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-[11px] font-semibold">Close</button>` : '<span class="text-[11px] text-emerald-700">Resolved</span>'}</td>
        </tr>`;
      }))}
    </div>`;
}

function crmWsCampaigns() {
  const selected = CRM.campaigns.find(c => c.id === crmCampaignSelected) || CRM.campaigns[0];
  const attributed = {
    leads: CRM.leads.filter(l => l.source === selected.source),
    opps: CRM.opportunities.filter(o => o.source === selected.source),
    revenue: CRM.opportunities.filter(o => o.source === selected.source && o.stage === 'Closed Won').reduce((s, o) => s + o.value, 0)
  };
  const roi = Math.round((attributed.revenue - selected.spend) / selected.spend * 100);
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-5 space-y-3">${CRM.campaigns.map(c => {
        const rev = CRM.opportunities.filter(o => o.source === c.source && o.stage === 'Closed Won').reduce((s, o) => s + o.value, 0);
        const r = Math.round((rev - c.spend) / c.spend * 100);
        return `<button onclick="crmSelectCampaign('${c.id}')" data-squash class="w-full text-left bg-white border rounded-3xl p-5 shadow-sm spotlight-card transition-all duration-300 ${c.id === selected.id ? 'border-sap ring-2 ring-sap/15' : 'border-slate-200 hover:border-sap/50'}">
          <div class="flex items-center justify-between"><span class="text-xs font-bold uppercase tracking-wider text-sap">${crmEsc(c.channel)}</span>${crmBadge((r >= 0 ? '+' : '') + r + '% ROI', r >= 0 ? 'emerald' : 'rose')}</div>
          <div class="text-base font-bold text-navy mt-2">${crmEsc(c.name)}</div>
          <div class="text-[11px] text-slate-500 mt-1">Spend ${crmMoney(c.spend)} • Closed revenue ${crmMoney(rev)}</div>
        </button>`;
      }).join('')}</div>
      <div class="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div class="text-[10px] font-bold uppercase tracking-wider text-sap">Attribution Chain</div>
        <h3 class="text-lg font-bold text-navy mt-1">${crmEsc(selected.name)}</h3>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">${[
          ['Spend', crmMoney(selected.spend)], ['Sourced Leads', attributed.leads.length], ['Opportunities', attributed.opps.length], ['Closed Revenue', crmMoney(attributed.revenue)]
        ].map(([l, v]) => `<div class="bg-slate-50 border border-slate-200 rounded-2xl p-4"><div class="text-[10px] font-bold uppercase text-slate-400">${l}</div><div class="text-xl font-extrabold text-navy mt-1">${v}</div></div>`).join('')}</div>
        <div class="mt-5 p-4 rounded-2xl ${roi >= 0 ? 'bg-emerald-50 border border-emerald-200' : 'bg-rose-50 border border-rose-200'}">
          <div class="text-xs font-semibold ${roi >= 0 ? 'text-emerald-800' : 'text-rose-800'}">Campaign ROI: ${roi >= 0 ? '+' : ''}${roi}% • Cost per Opportunity: ${crmMoney(selected.spend / Math.max(1, attributed.opps.length))}</div>
        </div>
        <div class="mt-5"><div class="text-xs font-bold text-navy mb-2">Sourced Leads</div>${attributed.leads.length ? attributed.leads.map(l => `<div class="flex items-center justify-between py-2 border-b border-slate-100 text-xs"><span class="font-semibold text-slate-700">${crmEsc(l.name)} • ${crmEsc(l.company)}</span>${crmBadge(l.status, l.status === 'Converted' ? 'emerald' : 'slate')}</div>`).join('') : '<div class="text-xs text-slate-500">No active leads from this source.</div>'}</div>
      </div>
    </div>`;
}

function crmWsOnboarding() {
  const rows = CRM.accounts.map(a => {
    const done = a.onboardingDone.filter(Boolean).length;
    const pct = Math.round(done / a.onboarding.length * 100);
    const risk = a.health < 55 ? 'High churn risk' : a.health < 75 ? 'Monitor' : 'Healthy';
    return `<div class="bg-white border border-slate-200 rounded-3xl p-5 shadow-sm spotlight-card">
      <div class="flex items-center justify-between gap-2"><div><div class="text-sm font-bold text-navy">${crmEsc(a.name)}</div><div class="text-[11px] text-slate-500">${crmEsc(a.owner)} • ${a.tier}</div></div>${crmBadge(risk, a.health < 55 ? 'rose' : a.health < 75 ? 'amber' : 'emerald')}</div>
      <div class="flex items-center gap-3 mt-3"><div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full bg-sap rounded-full transition-[width] duration-500" style="width:${pct}%"></div></div><span class="font-mono text-xs font-bold text-sap">${pct}%</span></div>
      <div class="mt-3 space-y-1.5">${a.onboarding.map((step, i) => `<label class="flex items-center gap-2 text-xs text-slate-700 cursor-pointer"><input type="checkbox" ${a.onboardingDone[i] ? 'checked' : ''} onchange="crmToggleOnboarding('${a.id}',${i})" class="accent-sap rounded" /><span class="${a.onboardingDone[i] ? 'line-through text-slate-400' : ''}">${crmEsc(step)}</span></label>`).join('')}</div>
      <div class="mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">Health Score: <strong class="text-navy">${a.health} / 100</strong></div>
    </div>`;
  }).join('');
  return `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-5">
      <div><h3 class="text-base font-bold text-navy">Post-Sale Readiness &amp; Health</h3><p class="text-[11px] text-slate-500">Toggle checklist items or run a health scan based on open cases and readiness.</p></div>
      <button onclick="crmHealthScan()" data-squash class="px-4 py-2 rounded-xl bg-navy hover:bg-slate-800 text-white text-xs font-semibold transition-all duration-200">Run Health Scan</button>
    </div>
    <div data-stagger class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">${rows}</div>`;
}

function crmWsPartners() {
  return `
    <div class="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
      <div class="p-5 border-b border-slate-100"><h3 class="text-base font-bold text-navy">Partner Channel &amp; Commission Model</h3><p class="text-[11px] text-slate-500">Register an open opportunity to a partner to compute tiered commission on close.</p></div>
      ${crmTable(['Partner', 'Tier', 'Region', 'Registered Deals', 'Sourced Revenue', 'Commission', 'Action'], CRM.partners.map(p => {
        const opps = CRM.opportunities.filter(o => o.partnerId === p.id);
        const rev = opps.filter(o => o.stage === 'Closed Won').reduce((s, o) => s + o.value, 0);
        const won = opps.filter(o => o.stage === 'Closed Won').length;
        return `<tr class="hover:bg-slate-50 transition-colors">
          <td class="px-4 py-3 font-bold text-navy">${crmEsc(p.name)}</td>
          <td class="px-4 py-3">${crmBadge(p.tier, p.tier === 'Platinum' ? 'sap' : p.tier === 'Gold' ? 'amber' : 'slate')}</td>
          <td class="px-4 py-3 text-slate-600">${p.region}</td>
          <td class="px-4 py-3 font-mono">${opps.length} (${won} won)</td>
          <td class="px-4 py-3 font-mono font-semibold text-navy">${crmMoney(rev)}</td>
          <td class="px-4 py-3 font-mono text-emerald-700">${crmMoney(rev * p.commissionRate)} <span class="text-[10px] text-slate-400">(${Math.round(p.commissionRate * 100)}%)</span></td>
          <td class="px-4 py-3"><button onclick="crmRegisterDeal('${p.id}')" data-squash class="px-2.5 py-1 rounded-lg bg-blue-50 text-sap text-[11px] font-semibold">Register Deal</button></td>
        </tr>`;
      }))}
    </div>`;
}

function crmWsAnalytics() {
  const stages = window.CRM_STAGES;
  const maxStage = Math.max(1, ...stages.map(s => CRM.opportunities.filter(o => o.stage === s).length));
  const owners = [...new Set(CRM.opportunities.map(o => o.owner))];
  const won = CRM.opportunities.filter(o => o.stage === 'Closed Won').length;
  const lost = CRM.opportunities.filter(o => o.stage === 'Closed Lost').length;
  const slaOk = CRM.cases.filter(c => c.status === 'Closed' || c.remainingHours >= 0).length;
  return `
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div class="text-[10px] font-bold uppercase tracking-wider text-sap">Funnel Distribution</div>
        <h3 class="text-base font-bold text-navy mt-1">Opportunities by Stage</h3>
        <div class="mt-5 space-y-3">${stages.map(s => {
          const count = CRM.opportunities.filter(o => o.stage === s).length;
          const val = CRM.opportunities.filter(o => o.stage === s).reduce((a, o) => a + o.value, 0);
          return `<div><div class="flex justify-between text-xs mb-1"><span class="font-semibold text-slate-700">${s}</span><span class="font-mono text-slate-600">${count} • ${crmMoney(val)}</span></div><div class="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden"><div class="h-full rounded-full ${s === 'Closed Won' ? 'bg-emerald-500' : s === 'Closed Lost' ? 'bg-rose-400' : 'bg-sap'} transition-[width] duration-500" style="width:${count / maxStage * 100}%"></div></div></div>`;
        }).join('')}</div>
      </div>
      <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div class="text-[10px] font-bold uppercase tracking-wider text-sap">Governed KPI Layer</div>
        <h3 class="text-base font-bold text-navy mt-1">Live Metrics &amp; SLA</h3>
        <div class="grid grid-cols-2 gap-3 mt-5">${[
          ['Win Rate', Math.round(won / Math.max(1, won + lost) * 100) + '%'],
          ['Case SLA Compliance', Math.round(slaOk / Math.max(1, CRM.cases.length) * 100) + '%'],
          ['Avg Deal Size', crmMoney(CRM.opportunities.reduce((a, o) => a + o.value, 0) / CRM.opportunities.length)],
          ['Lead→Opp Conversion', Math.round(CRM.leads.filter(l => l.status === 'Converted').length / CRM.leads.length * 100) + '%']
        ].map(([l, v]) => `<div class="bg-slate-50 border border-slate-200 rounded-2xl p-4"><div class="text-[10px] font-bold uppercase text-slate-400">${l}</div><div class="text-xl font-extrabold text-navy mt-1">${v}</div></div>`).join('')}</div>
        <div class="mt-5"><div class="text-xs font-bold text-navy mb-2">Owner Performance</div>${owners.map(o => {
          const list = CRM.opportunities.filter(x => x.owner === o);
          return `<div class="flex items-center justify-between py-2 border-b border-slate-100 text-xs"><span class="font-semibold text-slate-700">${crmEsc(o)}</span><span class="font-mono text-sap">${crmMoney(list.reduce((s, x) => s + x.value * (window.CRM_STAGE_PROB[x.stage] || 0), 0))} weighted</span></div>`;
        }).join('')}</div>
      </div>
    </div>`;
}

function crmWsGovernance() {
  const merged = CRM.duplicates.filter(d => d.resolved).length;
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div class="flex items-center justify-between"><div><div class="text-[10px] font-bold uppercase tracking-wider text-sap">Deduplication Workbench</div><h3 class="text-base font-bold text-navy mt-1">Duplicate Account Candidates</h3></div>${crmBadge(`${merged}/${CRM.duplicates.length} resolved`, 'sap')}</div>
        <div class="mt-4 space-y-4">${CRM.duplicates.map(d => {
          const a = crmAccount(d.left), b = crmAccount(d.right);
          return `<div class="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-xs ${d.resolved ? 'opacity-70' : ''}">
            <div class="flex items-center justify-between gap-2"><span class="font-mono font-bold text-sap">${d.id}</span>${crmBadge(d.resolved ? d.resolution : 'Needs Review', d.resolved ? 'emerald' : 'amber')}</div>
            <div class="grid grid-cols-2 gap-3 mt-3">${[a, b].filter(Boolean).map(x => `<div class="bg-white border border-slate-200 rounded-xl p-3"><div class="font-mono text-[10px] text-slate-400">${x.id}</div><div class="font-bold text-navy">${crmEsc(x.name)}</div><div class="text-slate-500 mt-1">${crmEsc(x.industry)} • ${crmEsc(x.region)} • ${crmEsc(x.owner)}</div></div>`).join('')}</div>
            <div class="text-slate-600 mt-2">${crmEsc(d.reason)} • ${d.fieldDiffs.map(crmEsc).join(' | ')}</div>
            ${!d.resolved ? `<div class="flex gap-2 mt-3"><button onclick="crmResolveDuplicate('${d.id}','Merged')" data-squash class="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold">Merge Golden Record</button><button onclick="crmResolveDuplicate('${d.id}','Kept Separate')" data-squash class="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-700 font-semibold">Keep Separate</button></div>` : ''}
          </div>`;
        }).join('')}</div>
      </div>
      <div class="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div class="text-[10px] font-bold uppercase tracking-wider text-sap">Immutable Audit Trail</div>
        <h3 class="text-base font-bold text-navy mt-1">Recent Sandbox Actions</h3>
        <div class="mt-4 max-h-[420px] overflow-y-auto space-y-2" id="crm-audit-log">${CRM.audit.slice(0, 20).map(a => `
          <div class="bg-slate-50 border border-slate-200 rounded-xl p-3 text-[11px]"><div class="flex justify-between gap-2"><span class="font-bold text-sap">${crmEsc(a.action)}</span><span class="font-mono text-slate-400">${a.ts}</span></div><div class="text-slate-600 mt-0.5">${crmEsc(a.detail)}</div></div>`).join('')}</div>
      </div>
    </div>`;
}

const CRM_WORKSPACES = {
  leads: crmWsLeads, pipeline: crmWsPipeline, quotes: crmWsQuotes, orders: crmWsOrders,
  credit: crmWsCredit, customer360: crmWsCustomer360, cases: crmWsCases, campaigns: crmWsCampaigns,
  onboarding: crmWsOnboarding, partners: crmWsPartners, analytics: crmWsAnalytics, governance: crmWsGovernance
};

function crmRenderWorkspace(animate = false) {
  const el = document.getElementById('crm-workspace');
  if (!el) return;
  const fn = CRM_WORKSPACES[crmScenario] || crmWsLeads;
  el.innerHTML = fn();
  crmRefreshGlides();
  if (animate && window.Motion) Motion.slide(el, 'right');
  crmRenderDetail();
}

function crmRenderDetail() {
  const el = document.getElementById('crm-detail-panel');
  if (!el) return;
  if (!crmDetail) {
    el.className = 'hidden';
    el.innerHTML = '';
    return;
  }
  const { kind, id } = crmDetail;
  let title = '', body = '';
  if (kind === 'lead') {
    const l = crmLead(id);
    if (!l) { crmDetail = null; return; }
    title = `${l.name} • ${l.id}`;
    body = `<div class="grid grid-cols-2 gap-3 text-xs">${[['Company', l.company], ['Title', l.title], ['Source', l.source], ['Score', l.score], ['Status', l.status], ['Owner', l.owner], ['Est. Value', crmMoney(l.value)], ['Created', l.created]].map(([k, v]) => `<div class="bg-slate-50 border border-slate-200 rounded-xl p-3"><div class="text-[10px] font-bold uppercase text-slate-400">${k}</div><div class="font-semibold text-navy mt-1">${crmEsc(v)}</div></div>`).join('')}</div>`;
  } else if (kind === 'opportunity') {
    const o = crmOpp(id);
    if (!o) { crmDetail = null; return; }
    const acc = crmAccount(o.accountId);
    title = `${o.name} • ${o.id}`;
    body = `<div class="grid grid-cols-2 gap-3 text-xs">${[['Account', acc ? acc.name : o.accountId], ['Stage', o.stage], ['Value', crmMoney(o.value)], ['Weighted', crmMoney(o.value * (window.CRM_STAGE_PROB[o.stage] || 0))], ['Owner', o.owner], ['Close Date', o.closeDate], ['Source', o.source], ['Partner', o.partnerId || 'Direct']].map(([k, v]) => `<div class="bg-slate-50 border border-slate-200 rounded-xl p-3"><div class="text-[10px] font-bold uppercase text-slate-400">${k}</div><div class="font-semibold text-navy mt-1">${crmEsc(v)}</div></div>`).join('')}</div>`;
  } else if (kind === 'order') {
    const o = crmOrder(id);
    if (!o) { crmDetail = null; return; }
    const acc = crmAccount(o.accountId);
    title = `Order ${o.id}`;
    body = `<div class="grid grid-cols-2 gap-3 text-xs">${[['Account', acc ? acc.name : o.accountId], ['Value', crmMoney(o.value)], ['Status', o.status], ['Credit', o.creditHold ? 'Held' : 'Clear'], ['Delivery', o.delivery], ['Owner', o.owner]].map(([k, v]) => `<div class="bg-slate-50 border border-slate-200 rounded-xl p-3"><div class="text-[10px] font-bold uppercase text-slate-400">${k}</div><div class="font-semibold text-navy mt-1">${crmEsc(v)}</div></div>`).join('')}</div>
      <div class="mt-4 flex gap-2"><button onclick="crmCheckCredit('${o.id}')" data-squash class="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-700 text-xs font-semibold">Run Credit Check</button><button onclick="crmAdvanceOrder('${o.id}')" data-squash class="px-3 py-1.5 rounded-lg bg-blue-50 text-sap text-xs font-semibold">Advance Milestone</button></div>`;
  } else if (kind === 'case') {
    const c = crmCase(id);
    if (!c) { crmDetail = null; return; }
    const acc = crmAccount(c.accountId);
    title = `Case ${c.id}`;
    body = `<div class="grid grid-cols-2 gap-3 text-xs">${[['Subject', c.subject], ['Account', acc ? acc.name : c.accountId], ['Priority', c.priority], ['Status', c.status], ['SLA Hours', c.slaHours], ['Remaining', c.remainingHours + 'h'], ['Owner', c.owner], ['Resolution', c.resolution || 'Open']].map(([k, v]) => `<div class="bg-slate-50 border border-slate-200 rounded-xl p-3"><div class="text-[10px] font-bold uppercase text-slate-400">${k}</div><div class="font-semibold text-navy mt-1">${crmEsc(v)}</div></div>`).join('')}</div>
      ${c.status !== 'Closed' ? `<div class="mt-4 flex gap-2"><button onclick="crmCaseAction('${c.id}','Escalate')" data-squash class="px-3 py-1.5 rounded-lg bg-rose-50 text-rose-700 text-xs font-semibold">Escalate</button><button onclick="crmCaseAction('${c.id}','Close')" data-squash class="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-semibold">Resolve &amp; Close</button></div>` : ''}`;
  } else if (kind === 'account') {
    const a = crmAccount(id);
    if (!a) { crmDetail = null; return; }
    title = `${a.name} • ${a.id}`;
    body = `<div class="grid grid-cols-2 gap-3 text-xs">${[['Industry', a.industry], ['Tier', a.tier], ['Owner', a.owner], ['Health', a.health], ['Credit Limit', crmMoney(a.creditLimit)], ['Exposure', crmMoney(crmExposure(a))], ['Contacts', a.contacts], ['Region', a.region]].map(([k, v]) => `<div class="bg-slate-50 border border-slate-200 rounded-xl p-3"><div class="text-[10px] font-bold uppercase text-slate-400">${k}</div><div class="font-semibold text-navy mt-1">${crmEsc(v)}</div></div>`).join('')}</div>`;
  }
  el.className = 'fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm flex justify-end';
  el.innerHTML = `<div class="w-full max-w-md h-full bg-white shadow-2xl flex flex-col overflow-hidden">
    <div class="p-5 border-b border-slate-200 flex items-center justify-between gap-3"><div class="min-w-0"><div class="text-[10px] font-bold uppercase tracking-wider text-sap">Record Detail</div><h3 class="text-base font-extrabold text-navy truncate">${crmEsc(title)}</h3></div><button onclick="crmCloseDetail()" data-squash class="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold shrink-0">×</button></div>
    <div class="p-5 overflow-y-auto flex-1">${body}
      <div class="mt-6"><div class="text-xs font-bold text-navy mb-2">Activity Timeline</div>${CRM.activities.slice(0, 8).map(a => `<div class="border-l-2 border-sap/30 pl-3 py-2 text-[11px]"><div class="font-mono text-slate-400">${a.ts} • ${crmEsc(a.type)}</div><div class="text-slate-700 mt-0.5">${crmEsc(a.text)}</div></div>`).join('')}</div>
    </div>
  </div>`;
  if (window.Motion && crmLastDetailTrigger) Motion.originAnimate(el, crmLastDetailTrigger, true);
}

function crmRenderAll(animate = false) {
  crmRenderHeader();
  crmRenderGlobalKpis();
  crmRenderWorkspace(animate);
  const bar = document.getElementById('crm-metrics-note');
  if (bar) bar.textContent = `Simulated dataset: ${CRM.accounts.length} accounts • ${CRM.leads.length} leads • ${CRM.opportunities.length} opportunities • ${CRM.orders.length} orders • ${CRM.cases.length} cases`;
}

// ---- Global interaction handlers ----
function crmSelectScenario(id, btn) {
  if (!window.CRM_SCENARIOS.some(s => s.id === id)) return;
  crmScenario = id;
  crmSearchText = '';
  crmFilterState = {};
  crmDetail = null;
  crmVerdict = null;
  document.querySelectorAll('[data-crm-scenario]').forEach(b => {
    b.setAttribute('data-active', b.getAttribute('data-crm-scenario') === id ? 'true' : 'false');
  });
  const group = document.getElementById('crm-scenario-pills');
  if (group && window.Motion) Motion.syncGlide(group, btn || group.querySelector(`[data-crm-scenario="${id}"]`));
  crmRenderAll(true);
  if (btn && window.Motion) Motion.squash(btn, 'x');
}

function crmSearch(val) {
  crmSearchText = val;
  crmRenderWorkspace();
  const input = document.querySelector('#crm-workspace input[placeholder*="Search"]');
  if (input) { input.focus(); input.setSelectionRange(val.length, val.length); }
}

function crmSetFilter(key, value) {
  crmFilterState[key] = value;
  crmRenderWorkspace();
}

function crmOpenDetail(kind, id, trigger) {
  crmDetail = { kind, id };
  crmLastDetailTrigger = trigger || document.body;
  crmRenderDetail();
}

function crmCloseDetail() {
  crmDetail = null;
  crmRenderDetail();
}

function crmLeadAction(id, status) {
  const l = crmLead(id);
  if (!l) return;
  l.status = status;
  if (status === 'Converted') {
    CRM.opportunities.unshift({ id: 'O-' + (400 + (++CRM.seq)), name: `${l.company} — ${l.title} Initiative`, accountId: CRM.accounts.find(a => a.name.toLowerCase().includes(l.company.split(' ')[0].toLowerCase()))?.id || 'A-101', stage: 'Discovery', owner: l.owner, value: l.value, closeDate: '2027-03-15', source: l.source, partnerId: null });
    crmToast(`${l.name} converted to opportunity`, 'ok');
  } else {
    crmToast(`${l.name} marked ${status}`, status === 'Disqualified' ? 'warn' : 'ok');
  }
  crmLog('Lead Update', `${l.id} ${l.name} → ${status}`);
  crmRenderAll();
}

function crmScoreChange(key, val) {
  crmScoreDraft[key] = Number(val);
  crmRenderWorkspace();
}

function crmRunLeadScore() {
  const score = Math.min(100, crmScoreDraft.fit * 20 + crmScoreDraft.engagement * 15 + crmScoreDraft.budget * 15 + crmScoreDraft.recency * 10);
  const route = score >= 80 ? 'Priority AE + 4h SLA' : score >= 60 ? 'Standard AE + 24h SLA' : 'Nurture Campaign';
  const el = document.getElementById('crm-score-result');
  if (el) {
    const verdict = document.createElement('div');
    verdict.className = 'mt-3 text-xs font-bold ' + (score >= 80 ? 'text-emerald-700' : score >= 60 ? 'text-sap' : 'text-amber-700');
    verdict.textContent = `Verdict: ${route} (${score}/100)`;
    el.appendChild(verdict);
    if (window.Motion) Motion.pop(verdict);
    setTimeout(() => verdict.remove(), 3000);
  }
  crmLog('Lead Scoring', `Composite score ${score}/100 → ${route}`);
  crmToast(`Lead scored ${score}/100 • ${route}`, score >= 60 ? 'ok' : 'warn');
}

function crmMoveStage(id, delta) {
  const o = crmOpp(id);
  if (!o) return;
  const stages = window.CRM_STAGES;
  const next = Math.max(0, Math.min(stages.length - 1, stages.indexOf(o.stage) + delta));
  if (next === stages.indexOf(o.stage)) return;
  o.stage = stages[next];
  crmLog('Stage Change', `${o.id} ${o.name} → ${o.stage}`);
  crmToast(`${o.id} moved to ${o.stage}`, o.stage === 'Closed Lost' ? 'bad' : 'ok');
  crmRenderAll();
}

function crmQuoteDraftChange(key, val) {
  crmQuoteDraft[key] = key === 'discount' ? Math.max(0, Math.min(60, Number(val) || 0)) : val;
  crmRenderWorkspace();
}

function crmQuoteLine(i, key, val) {
  if (!crmQuoteDraft.lines[i]) return;
  crmQuoteDraft.lines[i][key] = Math.max(key === 'qty' ? 1 : 0, Number(val) || 0);
  crmRenderWorkspace();
}

function crmRemoveQuoteLine(i) {
  if (crmQuoteDraft.lines.length <= 1) return;
  crmQuoteDraft.lines.splice(i, 1);
  crmRenderWorkspace();
}

function crmAddQuoteLine() {
  crmQuoteDraft.lines.push({ sku: 'SVC-' + (CRM.seq + 1), desc: 'Advisory / Add-on', qty: 1, price: 15000 });
  crmRenderWorkspace();
}

function crmCreateQuote() {
  const opp = crmOpp(crmQuoteDraft.opportunityId);
  if (!opp) return;
  const id = 'Q-' + (600 + (++CRM.seq));
  CRM.quotes.unshift({ id, opportunityId: opp.id, accountId: opp.accountId, discount: crmQuoteDraft.discount, status: 'Draft', approval: crmApprovalTier(crmQuoteDraft.discount), date: crmStamp().slice(0, 10) });
  crmLog('Quote Created', `${id} for ${opp.name} at ${crmQuoteDraft.discount}% discount (${crmApprovalTier(crmQuoteDraft.discount)})`);
  crmToast(`Created ${id} • ${crmApprovalTier(crmQuoteDraft.discount)}`, 'ok');
  crmRenderAll();
}

function crmApproveQuote(id) {
  const q = crmQuote(id);
  if (!q || q.status === 'Approved') return;
  q.status = 'Approved';
  const orderId = 'ORD-' + (800 + (++CRM.seq));
  CRM.orders.unshift({ id: orderId, quoteId: q.id, accountId: q.accountId, value: crmQuoteTotal(q), status: 'Created', creditHold: false, delivery: '2027-03-01', owner: 'Sandbox User' });
  crmLog('Quote Approved', `${q.id} approved (${q.approval}); created ${orderId}`);
  crmToast(`${q.id} approved → ${orderId} created`, 'ok');
  crmRenderAll();
}

function crmCheckCredit(id) {
  const o = crmOrder(id);
  if (!o) return;
  const acc = crmAccount(o.accountId);
  const exp = crmExposure(acc) + o.value;
  const hold = exp > acc.creditLimit;
  o.creditHold = hold;
  o.status = hold ? 'Credit Check' : o.status === 'Credit Check' ? 'Released' : o.status;
  crmLog('Credit Check', `${o.id} exposure ${crmMoney(exp)} vs limit ${crmMoney(acc.creditLimit)} → ${hold ? 'HOLD' : 'PASS'}`);
  crmToast(hold ? `${o.id} placed on credit hold` : `${o.id} credit check passed`, hold ? 'warn' : 'ok');
  crmSelectScenario('credit');
}

function crmEvaluateCredit(accId) {
  const a = crmAccount(accId);
  if (!a) return;
  const exp = crmExposure(a);
  const over = exp > a.creditLimit;
  const el = document.getElementById('crm-credit-verdict');
  if (el) {
    el.innerHTML = `<div class="animate-pop rounded-2xl p-4 text-xs border ${over ? 'bg-rose-50 border-rose-200 text-rose-800' : 'bg-emerald-50 border-emerald-200 text-emerald-800'}"><strong>${crmEsc(a.name)}:</strong> Exposure ${crmMoney(exp)} / Limit ${crmMoney(a.creditLimit)} → ${over ? 'Credit hold required until release or payment.' : 'Within approved credit limit; orders may proceed.'}</div>`;
    if (window.Motion) Motion.pop(el.firstElementChild);
  }
  crmLog('Credit Evaluation', `${a.id} exposure ${crmMoney(exp)} / ${crmMoney(a.creditLimit)} → ${over ? 'HOLD' : 'CLEAR'}`);
}

function crmReleaseCredit(id) {
  const o = crmOrder(id);
  if (!o) return;
  const sel = document.getElementById('crm-reason-' + id);
  const reason = sel ? sel.value : 'Finance-approved override';
  o.creditHold = false;
  if (o.status === 'Credit Check') o.status = 'Released';
  crmLog('Credit Release', `${o.id} released: ${reason}`);
  crmToast(`${o.id} released (${reason})`, 'ok');
  crmRenderAll();
}

function crmAdvanceOrder(id) {
  const o = crmOrder(id);
  if (!o) return;
  if (o.creditHold) { crmToast(`${o.id} is credit-held; release before advancing`, 'bad'); return; }
  const stages = window.CRM_ORDER_STATUS;
  const next = Math.min(stages.length - 1, stages.indexOf(o.status) + 1);
  if (next === stages.indexOf(o.status)) { crmToast(`${o.id} already delivered`, 'ok'); return; }
  o.status = stages[next];
  crmLog('Order Milestone', `${o.id} → ${o.status}`);
  crmToast(`${o.id} → ${o.status}`, 'ok');
  crmRenderAll();
}

function crmSelectAccount(id) {
  crmAccountSelected = id;
  crmRenderWorkspace();
}

function crmAccountTabSelect(tab) {
  crmAccountTab = tab;
  crmRenderWorkspace();
}

function crmCaseAction(id, action) {
  const c = crmCase(id);
  if (!c || c.status === 'Closed') return;
  if (action === 'Escalate') { c.status = 'Escalated'; c.owner = 'Tier 2 Escalations'; c.remainingHours -= 2; }
  else if (action === 'Reassign') { c.owner = c.owner === 'Support Desk A' ? 'Support Desk B' : 'Support Desk A'; c.remainingHours += 4; }
  else if (action === 'Close') { c.status = 'Closed'; c.resolution = 'Root cause documented & confirmed with customer'; }
  crmLog('Case ' + action, `${c.id} (${c.subject}) → ${c.status}, owner ${c.owner}`);
  crmToast(`${c.id} ${action.toLowerCase()}d`, action === 'Escalate' ? 'warn' : 'ok');
  crmRenderAll();
}

function crmSelectCampaign(id) {
  crmCampaignSelected = id;
  crmRenderWorkspace();
}

function crmToggleOnboarding(accId, idx) {
  const a = crmAccount(accId);
  if (!a) return;
  a.onboardingDone[idx] = !a.onboardingDone[idx];
  crmLog('Onboarding Checklist', `${a.id} step "${a.onboarding[idx]}" ${a.onboardingDone[idx] ? 'completed' : 'reopened'}`);
  crmRenderAll();
}

function crmHealthScan() {
  CRM.accounts.forEach(a => {
    const done = a.onboardingDone.filter(Boolean).length / a.onboarding.length;
    const openCases = CRM.cases.filter(c => c.accountId === a.id && c.status !== 'Closed').length;
    const risk = CRM.cases.filter(c => c.accountId === a.id && c.remainingHours < 0 && c.status !== 'Closed').length;
    a.health = Math.max(20, Math.min(99, Math.round(45 + done * 40 - openCases * 5 - risk * 8)));
  });
  crmLog('Health Scan', 'Recalculated account health from readiness and open case load');
  crmToast('Account health scores recalculated', 'ok');
  crmRenderAll();
}

function crmRegisterDeal(partnerId) {
  const p = CRM.partners.find(x => x.id === partnerId);
  const opp = CRM.opportunities.find(o => !o.partnerId && !['Closed Won', 'Closed Lost'].includes(o.stage));
  if (!p || !opp) { crmToast('No unregistered opportunity available', 'warn'); return; }
  opp.partnerId = p.id;
  crmLog('Partner Registration', `${opp.name} registered to ${p.name} (${Math.round(p.commissionRate * 100)}%)`);
  crmToast(`${opp.name} registered to ${p.name}`, 'ok');
  crmRenderAll();
}

function crmResolveDuplicate(id, resolution) {
  const d = CRM.duplicates.find(x => x.id === id);
  if (!d || d.resolved) return;
  d.resolved = true;
  d.resolution = resolution;
  if (resolution === 'Merged') CRM.accounts = CRM.accounts.filter(a => a.id !== d.right);
  crmLog('Duplicate Resolution', `${d.id} ${d.left} / ${d.right} → ${resolution}`);
  crmToast(`${d.id} ${resolution}`, 'ok');
  crmRenderAll();
}

function crmResetSandbox() {
  CRM = window.CRM_SEED();
  crmScenario = 'leads';
  crmFilterState = {};
  crmSearchText = '';
  crmDetail = null;
  crmVerdict = null;
  crmAccountSelected = 'A-101';
  crmAccountTab = 'overview';
  crmCampaignSelected = 'CMP-801';
  crmQuoteDraft = { opportunityId: 'O-301', discount: 5, lines: [
    { sku: 'CORE', desc: 'Platform license', qty: 1, price: 120000 },
    { sku: 'IMPL', desc: 'Implementation services', qty: 1, price: 45000 }
  ] };
  crmScoreDraft = { fit: 4, engagement: 3, budget: 4, recency: 3 };
  document.querySelectorAll('[data-crm-scenario]').forEach(b => b.setAttribute('data-active', b.getAttribute('data-crm-scenario') === 'leads' ? 'true' : 'false'));
  const group = document.getElementById('crm-scenario-pills');
  if (group && window.Motion) Motion.syncGlide(group, group.querySelector('[data-crm-scenario="leads"]'));
  crmRenderAll(true);
  crmToast('CRM sandbox reset to seeded dataset', 'ok');
}

function crmToggleMobileMenu() {
  const btn = document.getElementById('crm-mobile-menu-btn');
  const menu = document.getElementById('crm-mobile-menu');
  if (!btn || !menu) return;
  const isOpen = menu.classList.toggle('grid-rows-[1fr]');
  menu.classList.toggle('grid-rows-[0fr]', !isOpen);
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  if (window.Motion) Motion.originAnimate(menu, btn, isOpen);
}

document.addEventListener('click', e => {
  const pill = e.target.closest('[data-lead-status]');
  if (pill) { crmSetFilter('leadStatus', pill.getAttribute('data-lead-status')); return; }
  const stage = e.target.closest('[data-stage-filter]');
  if (stage) { crmSetFilter('stage', stage.getAttribute('data-stage-filter')); return; }
  const prio = e.target.closest('[data-case-priority]');
  if (prio) { crmSetFilter('casePriority', prio.getAttribute('data-case-priority')); return; }
});

document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('crm-scenario-pills');
  if (container) {
    container.addEventListener('click', e => {
      const btn = e.target.closest('[data-crm-scenario]');
      if (btn) crmSelectScenario(btn.getAttribute('data-crm-scenario'), btn);
    });
  }
  const detail = document.getElementById('crm-detail-panel');
  if (detail) detail.addEventListener('click', e => { if (e.target === detail) crmCloseDetail(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && crmDetail) crmCloseDetail(); });
  crmRenderAll();
});
