const INITIATIVE_ACCENTS = {
  sap: {
    badge: 'bg-blue-50 text-sap',
    text: 'text-sap',
    border: 'hover:border-sap',
    shadow: 'hover:shadow-[0_20px_40px_-16px_rgba(10,110,209,0.22)]',
    gradient: 'from-sap to-sky-500',
    glow: 'bg-sap/25',
    orb: 'bg-sky-400/10',
    glide: 'bg-sap'
  },
  indigo: {
    badge: 'bg-indigo-50 text-indigo-600',
    text: 'text-indigo-600',
    border: 'hover:border-indigo-500',
    shadow: 'hover:shadow-[0_20px_40px_-16px_rgba(99,102,241,0.2)]',
    gradient: 'from-indigo-600 to-violet-500',
    glow: 'bg-indigo-500/25',
    orb: 'bg-violet-400/10',
    glide: 'bg-indigo-600'
  },
  emerald: {
    badge: 'bg-emerald-50 text-emerald-700',
    text: 'text-emerald-700',
    border: 'hover:border-emerald-600',
    shadow: 'hover:shadow-[0_20px_40px_-16px_rgba(16,185,129,0.18)]',
    gradient: 'from-emerald-600 to-teal-500',
    glow: 'bg-emerald-500/20',
    orb: 'bg-teal-400/10',
    glide: 'bg-emerald-600'
  },
  amber: {
    badge: 'bg-amber-50 text-amber-700',
    text: 'text-amber-700',
    border: 'hover:border-amber-500',
    shadow: 'hover:shadow-[0_20px_40px_-16px_rgba(245,158,11,0.18)]',
    gradient: 'from-amber-500 to-orange-500',
    glow: 'bg-amber-500/20',
    orb: 'bg-orange-400/10',
    glide: 'bg-amber-500'
  }
};

let currentFlow = 'toBe';
let currentInitiative = null;

function initiativeAccent(key) {
  return INITIATIVE_ACCENTS[key] || INITIATIVE_ACCENTS.sap;
}

function sectionHeading(kicker, title, description, accentText) {
  return `
    <div class="mb-6 reveal transition-all duration-500 ease-out motion-reduce:transition-none">
      <div class="text-xs font-bold uppercase tracking-wider ${accentText}">${kicker}</div>
      <h2 class="text-2xl sm:text-3xl font-extrabold text-navy mt-1">${title}</h2>
      ${description ? `<p class="text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed">${description}</p>` : ''}
    </div>`;
}

function renderInitiativeHero(data, p) {
  const overview = data.overview.map(item => `
    <div class="bg-white/[0.06] hover:bg-white/10 border border-white/10 rounded-2xl p-4 transition-colors duration-300">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${item.label}</div>
      <div class="text-sm font-bold text-white mt-1">${item.value}</div>
    </div>`).join('');

  const kpis = data.kpis.map(k => `
    <div class="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-[0_8px_30px_-16px_rgba(11,25,44,0.14)] hover:-translate-y-1 transition-all duration-300">
      <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">${k.label}</div>
      <div class="text-3xl font-extrabold text-navy mt-1">${k.value}</div>
      <div class="text-xs font-semibold ${p.text} mt-0.5">${k.baseline} → ${k.target}</div>
      <div class="text-[11px] text-slate-500 mt-2">${k.note}</div>
      <div class="mt-3 pt-3 border-t border-slate-100 text-[10px] text-slate-500 space-y-0.5">
        <div><strong class="text-slate-600">Formula:</strong> ${k.formula}</div>
        <div><strong class="text-slate-600">Source:</strong> <span class="font-mono">${k.source}</span></div>
      </div>
    </div>`).join('');

  return `
    <section id="overview" class="relative overflow-hidden bg-navy text-white scroll-mt-32">
      <div aria-hidden="true" class="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:44px_44px]"></div>
      <div data-parallax="0.08" aria-hidden="true" class="pointer-events-none absolute -top-28 right-[-5rem] w-[34rem] h-[34rem] rounded-full ${p.glow} blur-3xl animate-float-orb motion-reduce:animate-none"></div>
      <div data-parallax="0.05" aria-hidden="true" class="pointer-events-none absolute bottom-[-12rem] left-[-8rem] w-[30rem] h-[30rem] rounded-full ${p.orb} blur-3xl animate-float-orb [animation-delay:-4s] motion-reduce:animate-none"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <nav aria-label="Breadcrumb" class="flex flex-wrap items-center gap-2 text-xs text-slate-400 mb-6">
          <a href="../index.html" class="hover:text-white transition-colors">Portfolio</a>
          <span>/</span>
          <a href="../index.html#initiatives" class="hover:text-white transition-colors">Initiatives</a>
          <span>/</span>
          <span class="text-sky-300 font-semibold">${data.shortLabel}</span>
        </nav>
        <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-sky-300 mb-5 animate-fade-up motion-reduce:animate-none">
          <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot motion-reduce:animate-none"></span>
          ${data.badge}
        </div>
        <h1 class="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.12] max-w-4xl animate-fade-up motion-reduce:animate-none">${data.title}</h1>
        <p class="mt-5 text-slate-300 text-base sm:text-lg leading-relaxed max-w-3xl">${data.subtitle}</p>
        <p class="mt-3 text-xs text-slate-400 italic">${data.meta.representativeNote}</p>
        <div class="mt-7 flex flex-wrap gap-3">
          <a href="#architecture" onclick="scrollToInitiativeSection('architecture'); return false;" data-squash data-glide-active-class="bg-sap" class="magnetic ripple-btn relative overflow-hidden group px-5 py-3 rounded-xl bg-gradient-to-r ${p.gradient} hover:brightness-110 active:scale-95 text-white text-sm font-semibold shadow-lg shadow-black/20 transition-all duration-300 ease-spring inline-flex items-center gap-2">
            <span>Explore Architecture</span><span class="group-hover:translate-y-1 transition-transform">↓</span>
          </a>
          <a href="../index.html#initiatives" data-squash class="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 text-white text-sm font-semibold border border-white/20 transition-all duration-200">
            ← All Initiatives
          </a>
          <a href="../assets/docs/S4HANA_MDG_Blueprint_Summary.md" download data-squash class="px-5 py-3 rounded-xl bg-transparent hover:bg-white/10 active:scale-95 text-sky-300 text-sm font-semibold border border-sky-400/40 transition-all duration-200">
            Download MDG Brief
          </a>
        </div>
        <div data-stagger class="grid grid-cols-2 lg:grid-cols-3 gap-3 mt-10 pt-8 border-t border-white/10">
          ${overview}
        </div>
      </div>
    </section>
    <section id="kpis" class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 scroll-mt-32">
      <div data-stagger class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${kpis}</div>
    </section>`;
}

function renderContext(data, p) {
  const challenges = data.challenges.map((c, i) => `
    <div data-stagger-item class="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm ${p.border} hover:-translate-y-1 transition-all duration-300">
      <div class="flex items-center gap-2 mb-2">
        <span class="w-7 h-7 rounded-lg ${p.badge} text-xs font-extrabold flex items-center justify-center">${i + 1}</span>
        <h4 class="text-sm font-bold text-navy">${c.title}</h4>
      </div>
      <p class="text-xs text-slate-600 leading-relaxed">${c.detail}</p>
      <div class="mt-3 pt-2.5 border-t border-slate-100 text-[11px] font-semibold text-amber-700">Control gap: <span class="font-normal text-slate-600">${c.controlGap}</span></div>
    </div>`).join('');

  return `
    <section id="context" class="scroll-mt-32">
      ${sectionHeading('01 • Business Context', 'Scenario & Control Gaps', '', p.text)}
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 reveal transition-all duration-500 ease-out motion-reduce:transition-none">
        <div class="lg:col-span-4 bg-navy text-white rounded-3xl p-6 relative overflow-hidden">
          <div aria-hidden="true" class="pointer-events-none absolute -top-16 -right-12 w-48 h-48 rounded-full ${p.glow} blur-2xl"></div>
          <div class="relative">
            <div class="text-[10px] font-bold uppercase tracking-widest text-sky-400">Engagement Baseline</div>
            <h3 class="text-lg font-extrabold mt-1">Real-World Scenario</h3>
            <p class="text-sm text-slate-300 leading-relaxed mt-4">${data.scenario}</p>
            <div class="mt-5 pt-4 border-t border-white/10 text-xs text-slate-400">
              <div class="font-bold text-white mb-1">Technical Scope</div>
              <div class="font-mono text-sky-300">${data.meta.objects}</div>
            </div>
          </div>
        </div>
        <div data-stagger class="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4">${challenges}</div>
      </div>
    </section>`;
}

function renderArchitecture(data, p) {
  const nodes = data.architecture.flow.map((n, i) => `
    <div data-stagger-item class="group relative bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm hover:-translate-y-1 ${p.border} transition-all duration-300">
      <div class="flex items-center justify-between mb-3">
        <span class="w-8 h-8 rounded-xl ${p.badge} font-extrabold text-sm flex items-center justify-center">${n.step}</span>
        ${i < data.architecture.flow.length - 1 ? '<span class="hidden lg:inline text-slate-300 font-bold">→</span>' : '<span class="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">Output</span>'}
      </div>
      <div class="text-sm font-bold text-navy">${n.system}</div>
      <div class="font-mono text-[11px] ${p.text} font-semibold mt-1">${n.tcode}</div>
      <p class="text-xs text-slate-600 mt-2 leading-relaxed">${n.detail}</p>
      <div class="mt-3 space-y-1.5 text-[11px] border-t border-slate-100 pt-3">
        <div><strong class="text-slate-700">Interface:</strong> <span class="text-slate-600">${n.interface}</span></div>
        <div><strong class="text-slate-700">Control:</strong> <span class="text-slate-600">${n.control}</span></div>
        <div class="flex justify-between gap-2"><span><strong class="text-slate-700">SLA:</strong> <span class="font-mono text-slate-600">${n.sla}</span></span><span><strong class="text-slate-700">Monitor:</strong> <span class="font-mono text-slate-600">${n.monitoring}</span></span></div>
      </div>
    </div>`).join('');

  return `
    <section id="architecture" class="scroll-mt-32">
      ${sectionHeading('02 • Solution Design', 'Architecture & Integration Flow', data.architecture.summary, p.text)}
      <div data-stagger class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">${nodes}</div>
    </section>`;
}

function renderMatrix(data) {
  const rows = data.matrix.map(m => `
    <tr class="hover:bg-slate-50 transition-colors duration-150">
      <td class="px-4 py-3 font-semibold text-sap whitespace-nowrap">${m.phase}</td>
      <td class="px-4 py-3 text-slate-800">${m.activity}</td>
      <td class="px-4 py-3 font-mono text-xs text-slate-600">${m.object}</td>
      <td class="px-4 py-3 text-slate-600 whitespace-nowrap">${m.owner}</td>
      <td class="px-4 py-3 text-slate-700">${m.deliverable}</td>
      <td class="px-4 py-3 text-emerald-700 font-medium">${m.exit}</td>
    </tr>`).join('');

  return `
    <section id="matrix" class="scroll-mt-32">
      ${sectionHeading('03 • Delivery Plan', 'End-to-End Implementation Matrix', 'SAP Activate-aligned phases with explicit deliverables and measurable exit criteria.', 'text-sap')}
      <div class="overflow-x-auto bg-white border border-slate-200 rounded-2xl shadow-sm">
        <table class="w-full text-left text-xs md:text-sm">
          <thead class="bg-navy text-white"><tr><th class="px-4 py-3">Phase</th><th class="px-4 py-3">Key Activity</th><th class="px-4 py-3">SAP / Tech Object</th><th class="px-4 py-3">Owner</th><th class="px-4 py-3">Deliverable</th><th class="px-4 py-3">Exit Criteria</th></tr></thead>
          <tbody class="divide-y divide-slate-100">${rows}</tbody>
        </table>
      </div>
    </section>`;
}

function flowItems(items, isToBe) {
  return items.map((s, i) => `
    <div class="animate-fade-up motion-reduce:animate-none flex items-start gap-3 text-sm text-slate-700" style="animation-delay: ${i * 45}ms">
      <span class="w-6 h-6 rounded-full ${isToBe ? 'bg-sap' : 'bg-amber-500'} text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">${s.step}</span>
      <div class="flex-1">
        <div class="flex flex-wrap items-center gap-2">
          <span class="font-bold text-navy">${s.title}</span>
          <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">${s.actor}</span>
        </div>
        <p class="text-xs text-slate-600 mt-1 leading-relaxed">${s.detail}</p>
        <div class="text-[11px] mt-1.5 ${isToBe ? 'text-emerald-700' : 'text-amber-700'}"><strong>${isToBe ? 'Control:' : 'Gap:'}</strong> <span class="text-slate-600">${isToBe ? s.control : s.controlGap}</span></div>
      </div>
    </div>`).join('');
}

function renderWorkflow(data, p) {
  return `
    <section id="workflow" class="scroll-mt-32">
      ${sectionHeading('04 • Process Comparison', 'As-Is vs. To-Be Workflow', 'Toggle between the legacy control gaps and the governed target process.', p.text)}
      <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div data-glide-group data-glide-class="bg-sap" class="inline-flex relative bg-slate-100 p-1 rounded-xl mb-5">
          <button type="button" id="init-flow-asis" data-glide-btn data-active="false" data-squash="x" onclick="setInitiativeFlow('asis')" class="px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-200 hover:text-sap">As-Is (Legacy)</button>
          <button type="button" id="init-flow-tobe" data-glide-btn data-active="true" data-glide-active-class="bg-sap" data-squash="x" onclick="setInitiativeFlow('toBe')" class="px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-200">To-Be (Governed)</button>
        </div>
        <div id="initiative-flow-list" class="space-y-4 bg-slate-50 border border-slate-200 rounded-2xl p-5">${flowItems(data.toBe, true)}</div>
      </div>
    </section>`;
}

function renderArtifact(data) {
  return `
    <section id="artifact" class="scroll-mt-32">
      ${sectionHeading('05 • Technical Artifact', data.artifactTitle, 'Configuration, rule, and interface decisions captured for implementation and audit review.', 'text-sap')}
      <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">${data.artifactContent}</div>
    </section>`;
}

function renderUat(data, p) {
  const cards = data.uatHighlights.map(t => `
    <div data-stagger-item class="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-sm ${p.border} hover:-translate-y-1 transition-all duration-300">
      <div class="flex items-center justify-between gap-2 mb-2">
        <span class="font-mono text-[11px] font-bold ${p.text}">${t.id}</span>
        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">${t.status}</span>
      </div>
      <h4 class="text-sm font-bold text-navy">${t.title}</h4>
      <div class="flex flex-wrap gap-1.5 mt-2">
        <span class="px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-semibold text-slate-600">${t.type}</span>
        <span class="px-2 py-0.5 rounded-full bg-slate-100 font-mono text-[10px] text-slate-600">${t.linkedRequirement}</span>
      </div>
      <div class="mt-3 space-y-1.5 text-[11px] text-slate-600 leading-relaxed">
        <div><strong class="text-slate-800">Preconditions:</strong> ${t.preconditions}</div>
        <div><strong class="text-slate-800">Expected:</strong> ${t.expected}</div>
        <div><strong class="text-slate-800">Evidence:</strong> <span class="font-mono text-slate-700">${t.evidence}</span></div>
      </div>
    </div>`).join('');

  return `
    <section id="uat" class="scroll-mt-32">
      ${sectionHeading('06 • Verification', 'UAT Scenarios & Evidence', 'Traceable test cases with preconditions, expected system behavior, and audit evidence.', p.text)}
      <div data-stagger class="grid grid-cols-1 md:grid-cols-2 gap-4">${cards}</div>
    </section>`;
}

function renderRisksAndOutcomes(data) {
  const risks = data.risks.map(r => `
    <div class="bg-rose-50/50 border border-rose-100 rounded-xl p-4 text-xs">
      <div class="font-semibold text-rose-800">${r.risk}</div>
      <div class="text-slate-600 mt-1">Impact: ${r.impact} • Likelihood: ${r.likelihood} • Owner: ${r.controlOwner}</div>
      <div class="mt-2 text-slate-700"><strong class="text-emerald-700">Control:</strong> ${r.mitigation}</div>
    </div>`).join('');

  const outcomes = data.outcomes.map(o => `
    <div class="bg-emerald-50/50 border border-emerald-100 rounded-xl p-4 text-xs">
      <div class="font-semibold text-navy">${o.outcome}</div>
      <div class="text-emerald-700 font-bold mt-1.5">${o.metricLink}</div>
      <div class="text-slate-500 mt-1">Basis: ${o.basis}</div>
    </div>`).join('');

  return `
    <section id="risks" class="scroll-mt-32">
      ${sectionHeading('07 • Governance & Value', 'Risks, Controls & Business Outcomes', '', 'text-sap')}
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm"><h3 class="text-base font-bold text-navy mb-4">Key Risks & Mitigations</h3><div class="space-y-3">${risks}</div></div>
        <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm"><h3 class="text-base font-bold text-navy mb-4">Business Outcomes Delivered</h3><div class="space-y-3">${outcomes}</div></div>
      </div>
    </section>`;
}

function renderSkills(data, p) {
  const skills = data.skills.map(s => `<span class="px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700">${s}</span>`).join('');
  return `
    <section id="skills" class="scroll-mt-32">
      ${sectionHeading('08 • Capability Mapping', 'Skills & SAP Objects Showcased', '', p.text)}
      <div class="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm">
        <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Primary Objects / T-Codes</div>
        <div class="font-mono text-xs text-sap font-semibold mb-5">${data.meta.objects}</div>
        <div class="flex flex-wrap gap-2">${skills}</div>
      </div>
    </section>`;
}

function renderInitiativePage() {
  const key = document.body.getAttribute('data-initiative');
  const data = window.INITIATIVES && window.INITIATIVES[key];
  if (!data) return;

  currentInitiative = key;
  currentFlow = 'toBe';
  const p = initiativeAccent(data.accent);
  document.title = `${data.title} | Ajay Chakraborty — SAP Portfolio`;

  const root = document.getElementById('initiative-content');
  if (root) {
    root.innerHTML = [
      renderInitiativeHero(data, p),
      `<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
        ${renderContext(data, p)}
        ${renderArchitecture(data, p)}
        ${renderMatrix(data)}
        ${renderWorkflow(data, p)}
        ${renderArtifact(data)}
        ${renderUat(data, p)}
        ${renderRisksAndOutcomes(data)}
        ${renderSkills(data, p)}
      </div>`
    ].join('');
  }

  const crumb = document.getElementById('bc-initiative');
  if (crumb) crumb.textContent = data.shortLabel;

  const order = window.INITIATIVE_ORDER;
  const idx = order.indexOf(key);
  const prevKey = order[(idx - 1 + order.length) % order.length];
  const nextKey = order[(idx + 1) % order.length];
  const prevLink = document.getElementById('initiative-prev');
  const nextLink = document.getElementById('initiative-next');
  if (prevLink) prevLink.setAttribute('href', `${prevKey}.html`);
  if (nextLink) nextLink.setAttribute('href', `${nextKey}.html`);
  const prevLabel = document.getElementById('initiative-prev-label');
  const nextLabel = document.getElementById('initiative-next-label');
  if (prevLabel) prevLabel.textContent = window.INITIATIVES[prevKey].shortLabel;
  if (nextLabel) nextLabel.textContent = window.INITIATIVES[nextKey].shortLabel;

  const glide = document.querySelector('#initiative-subnav [data-glide-btn]');
  if (glide && window.Motion) Motion.syncGlide(document.getElementById('initiative-subnav'), glide);
  initInitiativeScrollEffects();
}

function setInitiativeFlow(type) {
  const data = window.INITIATIVES && window.INITIATIVES[currentInitiative];
  const list = document.getElementById('initiative-flow-list');
  if (!data || !list) return;
  const isToBe = type !== 'asis';
  currentFlow = isToBe ? 'toBe' : 'asIs';

  list.innerHTML = flowItems(isToBe ? data.toBe : data.asIs, isToBe);
  const activeBtn = document.getElementById(isToBe ? 'init-flow-tobe' : 'init-flow-asis');
  const inactiveBtn = document.getElementById(isToBe ? 'init-flow-asis' : 'init-flow-tobe');
  if (activeBtn && inactiveBtn) {
    activeBtn.setAttribute('data-active', 'true');
    inactiveBtn.setAttribute('data-active', 'false');
    const group = activeBtn.closest('[data-glide-group]');
    if (group && window.Motion) Motion.syncGlide(group, activeBtn);
    if (window.Motion) {
      Motion.squash(activeBtn, 'x');
      Motion.slide(list, isToBe ? 'right' : 'left');
    }
  }
}

function scrollToInitiativeSection(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: Motion && Motion.prefersReduced() ? 'auto' : 'smooth', block: 'start' });
}

function toggleInitiativeMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;
  const isOpen = menu.classList.toggle('grid-rows-[1fr]');
  menu.classList.toggle('grid-rows-[0fr]', !isOpen);
  btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  if (window.Motion) Motion.originAnimate(menu, btn, isOpen);
}

function initInitiativeScrollEffects() {
  const progress = document.getElementById('scroll-progress');
  const backTop = document.getElementById('back-to-top');
  const subnav = document.getElementById('initiative-subnav');
  const navLinks = subnav ? [...subnav.querySelectorAll('[data-glide-btn]')] : [];
  const sections = navLinks.map(a => document.getElementById(a.getAttribute('data-section'))).filter(Boolean);
  const prefersReduced = window.Motion && Motion.prefersReduced();

  const reveals = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && !prefersReduced) {
    const pending = [];
    reveals.forEach(el => {
      if (el.getBoundingClientRect().top <= window.innerHeight + 60) {
        el.classList.remove('opacity-0', 'translate-y-4');
      } else {
        el.classList.add('opacity-0', 'translate-y-4');
        pending.push(el);
      }
    });
    const obs = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('opacity-0', 'translate-y-4');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.01, rootMargin: '0px 0px 80px 0px' });
    pending.forEach(el => obs.observe(el));
  }

  function onScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0}%`;
    if (backTop) {
      const show = scrollTop > 420;
      backTop.classList.toggle('opacity-100', show);
      backTop.classList.toggle('translate-y-0', show);
      backTop.classList.toggle('pointer-events-auto', show);
      backTop.classList.toggle('opacity-0', !show);
      backTop.classList.toggle('translate-y-3', !show);
      backTop.classList.toggle('pointer-events-none', !show);
    }
    if (navLinks.length && sections.length) {
      let current = sections[0].id;
      for (const sec of sections) {
        if (scrollTop >= sec.offsetTop - 150) current = sec.id;
      }
      navLinks.forEach(link => {
        link.setAttribute('data-active', link.getAttribute('data-section') === current ? 'true' : 'false');
      });
      const activeLink = navLinks.find(l => l.getAttribute('data-active') === 'true');
      if (activeLink && window.Motion) Motion.syncGlide(subnav, activeLink);
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

document.addEventListener('DOMContentLoaded', renderInitiativePage);
