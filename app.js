// ============================================================================
// Tim Wong — Interactive Executive Resume Data & Interactivity
// ============================================================================

const ROLES = [
  {
    id: 'pmg',
    company: 'PMG Healthcare Sdn Bhd',
    shortLabel: 'PMG',
    role: 'Head of Information Technology',
    period: 'Jul 2024 – Present',
    duration: 'Current',
    yearsWeight: 2.3,
    country: 'Malaysia',
    countryCode: 'my',
    isCurrent: true,
    categories: ['management', 'erp', 'malaysia'],
    summary: 'Leading IT for 200+ pharmacy retail stores, 50+ medical, dental, physio & lab outlets, 3 warehouses and head office—owning the multi-million-ringgit IT budget, ERP-POS integration, M&A migrations, PDPA compliance, and in-house automation & reporting.',
    highlight: 'Key Milestone: Connected 200+ pharmacy tills to the group accounting system, and built the in-house reporting and automation platform the business runs on.',
    bullets: [
      'Own the group\'s multi-million-ringgit annual IT budget, covering both new projects and hardware and the day-to-day running of systems, for 200+ pharmacy retail stores, 50+ medical, dental, physio & lab outlets, 3 warehouses and head office. Cut waste along the way: paid system licences went from 158 to 144 by matching access to actual use.',
      'Connected the head-office accounting system with the till system in 200+ pharmacies, so sales, stock and orders are connected between stores and head office.',
      'Moved acquired businesses off their old systems onto the group platform without losing historical data, and am leading the migration of an acquired pharmacy business.',
      'Built up the company\'s reporting platform: an 11-report management suite (live and in delivery) on sales, profit margins, stock, staff performance and warehouse output, all from one trusted data source.',
      'Set up warehouse automation powered by <a href="https://www.hikrobotics.com/en/mobilerobot/LMR/" target="_blank" rel="noopener noreferrer" class="inline-ext-link">HIKROBOT Latent Mobile Robots (LMR) &nearr;</a>, integrating robotics network &amp; IT infrastructure to modernize goods-to-person warehouse picking.',
      'Led the company\'s personal-data protection (PDPA) compliance and connected branch offices to head office over secure private links.',
      'Run an IT department with two team leads (applications and infrastructure), and report monthly to senior management.'
    ],
    tags: ['200+ Stores · 50+ Clinics', 'Multi-Million Budget', 'ERP + POS', 'HIKROBOT LMR', 'M&A Migration', 'In-House BI', 'PDPA Compliance']
  },
  {
    id: 'om-materials',
    company: 'OM Materials (Sarawak) Sdn Bhd',
    shortLabel: 'OM Materials',
    role: 'IT Manager',
    period: 'Dec 2017 – Jul 2024',
    duration: '6 yrs 8 mos',
    yearsWeight: 6.7,
    country: 'Malaysia',
    countryCode: 'my',
    orgType: 'Public Listed',
    orgClass: 'org-listed',
    isCurrent: false,
    categories: ['management', 'erp', 'malaysia'],
    summary: 'Directed plant & corporate IT operations, ERP rollout, firewall/AD security governance, and disaster recovery for major industrial operations.',
    highlight: 'Key Milestone: Built greenfield plant factory & office IT infrastructure from the ground up while leading ERP deployment and DR governance.',
    bullets: [
      'Oversaw end-to-end IT infrastructure including LAN/WAN network engineering, server deployments, proactive monitoring, budgeting, and cost control.',
      'Established and enforced enterprise IT security policies across perimeter firewalls and Active Directory domain servers.',
      'Liaised with vendors and cross-functional departments for ERP system implementation and new plant factory & office IT infrastructure setup.',
      'Recruited and supervised IT staff to maintain high service availability and seamless daily operations.',
      'Architected Risk Management and Disaster Recovery estimation, planning, and implementation alongside audit-ready documentation.',
      'Controlled IT asset inventory, software licensing compliance, AD/email provisioning, and endpoint deployment.'
    ],
    tags: ['ERP Implementation', 'Plant IT Setup', 'Fortigate Firewall', 'Disaster Recovery', 'IT Budgeting', 'Active Directory']
  },
  {
    id: 'soong-wung',
    company: 'Soong Wung Industrial Sdn. Bhd.',
    shortLabel: 'Soong Wung',
    role: 'IT cum Inventory Manager',
    period: 'Feb 2016 – Dec 2017',
    duration: '1 yr 11 mos',
    yearsWeight: 1.9,
    country: 'Malaysia',
    countryCode: 'my',
    isCurrent: false,
    categories: ['management', 'erp', 'malaysia'],
    summary: 'Dual-hatted IT & Inventory leadership: deployed Autocount ERP, CCTV, network cabling, and optimized stock control workflows.',
    highlight: 'Key Milestone: Digitized inventory & accounting operations with Autocount while rebuilding network infrastructure and CCTV security.',
    bullets: [
      'Implemented and deployed Autocount Inventory & Accounting system, gathering user requirements and conducting end-user training.',
      'Designed and built network cabling architecture, server setup, and CCTV surveillance infrastructure.',
      'Administered server backup & recovery routines, production IT hardware procurement, and audit documentation.',
      'Supervised incoming/outgoing stock operations, supplier replenishment orders, and warehouse staff job assignments.'
    ],
    tags: ['Autocount ERP', 'Network Cabling', 'CCTV', 'Inventory Control', 'Backup & Recovery']
  },
  {
    id: 'jaya-tiasa',
    company: 'Jaya Tiasa Holdings Berhad',
    shortLabel: 'Jaya Tiasa',
    role: 'Executive Network & System Administrator',
    period: 'Feb 2011 – Feb 2016',
    duration: '5 yrs',
    yearsWeight: 5.0,
    country: 'Malaysia',
    countryCode: 'my',
    orgType: 'Public Listed',
    orgClass: 'org-listed',
    isCurrent: false,
    categories: ['erp', 'malaysia'],
    summary: 'Led technical support team for 700+ users, managing SAP R/3, Oracle DB, P2V virtualization, and multi-site CCTV/network projects.',
    highlight: 'Key Milestone: Supported 700+ users in a multi-OS enterprise while consolidating physical servers into virtualized hosts (5:1 ratio).',
    bullets: [
      'Led the technical support team maintaining corporate IT infrastructure, LAN operations, and enterprise helpdesk for over 700 users.',
      'Administered SAP R/3 Server, Oracle Database, Windows Server Active Directory, Linux, File/Print Servers, Backup Exec 12, and Symantec Endpoint.',
      'Executed physical-to-virtual (P2V) server migrations and maintained virtual server clusters (up to 5 virtual clients per physical host).',
      'Evaluated and deployed network, server, and CCTV DVR systems (HIKVision, Milestone) for new remote site offices.',
      'Managed production IT procurement and corporate hardware/software inventory tracking.'
    ],
    tags: ['700+ Users', 'SAP R/3', 'Oracle DB', 'P2V Virtualization', 'HIKVision / Milestone', 'Linux']
  },
  {
    id: 'santak',
    company: 'Santak Holdings Limited',
    shortLabel: 'Santak (SG)',
    role: 'IT System Administrator',
    period: 'Oct 2007 – Jan 2011',
    duration: '3 yrs 4 mos',
    yearsWeight: 3.3,
    country: 'Singapore',
    countryCode: 'sg',
    orgType: 'Public Listed',
    orgClass: 'org-listed',
    isCurrent: false,
    categories: ['erp', 'singapore'],
    summary: 'Administered corporate SAP R/3, Oracle DB, Windows AD, ISO audit compliance, and daily disaster-recovery backups in Singapore.',
    highlight: 'Key Milestone: Maintained zero-gap ISO & internal IT audit compliance alongside mission-critical SAP R/3 & Oracle operations.',
    bullets: [
      'Supported corporate IT infrastructure including server management, LAN administration, and multi-OS user helpdesk in Singapore.',
      'Administered SAP R/3 Server, Oracle Database, Windows 2003 Active Directory, File/Print servers, and Symantec Endpoint Antivirus.',
      'Managed daily backup routines and verified data restoration using BrightStor ARCserve Backup 11.5 SP3.',
      'Prepared formal documentation for ISO and internal IT audits and tracked hardware/software asset inventories.'
    ],
    tags: ['SAP R/3', 'Oracle DB', 'ISO Audit', 'ARCserve Backup', 'Windows Server AD']
  },
  {
    id: 'schindler',
    company: 'Schindler Lift Singapore Pte Ltd',
    shortLabel: 'Schindler (SG)',
    role: 'IT Officer',
    period: 'Nov 2005 – Sep 2007',
    duration: '1 yr 11 mos',
    yearsWeight: 1.9,
    country: 'Singapore',
    countryCode: 'sg',
    orgType: 'MNC',
    orgClass: 'org-mnc',
    isCurrent: false,
    categories: ['singapore'],
    summary: 'Supported 300+ users in Singapore plus regional Brunei & Indonesia IT teams, delivering APAC Hong Kong migration projects.',
    highlight: 'Key Milestone: Delivered cross-border APAC infrastructure migrations (Domain Controller, File Server & Lotus Domino) across SG, BN & ID.',
    bullets: [
      'Supported 300+ users across Windows XP and Windows 2003 Active Directory environments, plus regional IT support for Brunei and Indonesia.',
      'Completed regional projects assigned by APAC IT Support (Hong Kong), including Domain Controller/File Server migrations and Lotus Domino Server upgrades.',
      'Administered Veritas Backup Exec 10d daily backups/restores, Symantec Antivirus Server, and Fuji Xerox Scanner Server.',
      'Prepared ISO & internal IT audit documentation and managed IT hardware procurement and licensing records.'
    ],
    tags: ['300+ Users', 'APAC Projects', 'Lotus Domino', 'Veritas Backup 10d', 'Regional Support']
  },
  {
    id: 'tung-mung',
    company: 'Tung Mung Textile (S) Pte Ltd',
    shortLabel: 'Tung Mung (SG)',
    role: 'Computer Administrator',
    period: '2002 – Oct 2005',
    duration: '3 yrs+',
    yearsWeight: 3.5,
    country: 'Singapore',
    countryCode: 'sg',
    orgType: 'MNC',
    orgClass: 'org-mnc',
    isCurrent: false,
    categories: ['singapore'],
    summary: 'Built foundational enterprise administration across Windows XP, Linux Domain Server, Veritas Backup, and ISO audit standards.',
    highlight: 'Key Milestone: Managed hybrid Windows & Linux domain infrastructure with full ISO IT audit readiness.',
    bullets: [
      'Supported 50+ users in Windows XP and Linux Domain Server environments.',
      'Executed daily backup routines and data restoration using Veritas Backup v9.',
      'Prepared documentation for ISO and internal IT audits and oversaw production IT procurement and asset tracking.'
    ],
    tags: ['Linux Domain', 'Veritas Backup', 'ISO Audit', 'Windows XP', 'Asset Tracking']
  }
];

const RADAR_MAX_YEARS = 24;
const RADAR_DOMAINS = [
  {
    label: 'Infra & VMs (24y)',
    years: 24,
    title: 'Infrastructure & Virtualization — 24 Years (Since 2002)',
    desc: 'Hyper-V Failover Clustering, P2V consolidation (5:1 ratio), Windows Server 2003–2022, Linux Samba 4, and Disaster Recovery.'
  },
  {
    label: 'Networking (20y)',
    years: 20,
    title: 'Enterprise Networking & Security — 20 Years',
    desc: 'Fortigate Firewalls, Cisco & Dell L2 switches (CLI & WebGUI), LAN/WAN/VLAN, Site-to-Site & SSL VPN, and Kaspersky Endpoint.'
  },
  {
    label: 'ERP Systems (19y)',
    years: 19,
    title: 'ERP & Business Systems — 19 Years (Since 2007)',
    desc: 'Dynamics 365 Business Central, Xilnex POS, SAP R/3 Basis, K/3 Wise ERP, Autocount, EntryPass P1, and CWIS Weighbridge.'
  },
  {
    label: 'ISO & Audit (18y)',
    years: 18,
    title: 'IT Governance, ISO & Audit — 18 Years',
    desc: 'Certified ISO 9001 Internal Auditor, IT SOPs, software licensing compliance, budgeting, cost control, and DRP testing.'
  },
  {
    label: 'Team Lead (15y)',
    years: 15,
    title: 'Team & Multi-Site Leadership — 15 Years (Since 2011)',
    desc: 'Recruited and led IT teams supporting up to 700+ users across Malaysia, Singapore, Brunei, and Indonesia.'
  },
  {
    label: 'M&A / Plant (9y)',
    years: 9,
    title: 'M&A Migrations & Greenfield Rollouts — 9 Years (Since 2017)',
    desc: 'Post-M&A legacy data migrations (PMG Healthcare) and greenfield plant, warehouse, and office IT infrastructure builds.'
  }
];

const TECH_STACK = [
  { name: 'Dynamics 365 Business Central', scope: '200+ Stores · ERP', proof: 'Group accounting platform integrated with pharmacy tills & M&A migrations', cat: 'business' },
  { name: 'Xilnex POS & Retail Integration', scope: '200+ Outlets', proof: 'Store tills connected to head office for sales, stock and orders', cat: 'business' },
  { name: 'HIKROBOT Warehouse Automation (LMR)', scope: 'AMR Robotics', proof: 'Goods-to-person mobile robot warehouse setup — <a href="https://www.hikrobotics.com/en/mobilerobot/LMR/" target="_blank" rel="noopener noreferrer" class="inline-ext-link">HIKROBOT LMR Solution &nearr;</a>', cat: 'business' },
  { name: 'SAP R/3 Basis & K/3 Wise ERP', scope: '8+ Yrs · 2 Listed Cos', proof: 'Production SAP R/3 & Oracle DB operations at Santak & Jaya Tiasa', cat: 'business' },
  { name: 'Autocount Inventory & Accounting', scope: 'Full Rollout', proof: 'End-to-end deployment, data migration & user training at Soong Wung', cat: 'business' },
  { name: 'EntryPass P1 & HIKVision CMS', scope: 'Multi-Site Security', proof: 'Centralized access control & CCTV deployments across plants & offices', cat: 'business' },
  { name: 'CWIS Weighbridge System', scope: 'Industrial Ops', proof: 'Production weighbridge integration for manufacturing & plant logistics', cat: 'business' },

  { name: 'Hyper-V Failover Clustering', scope: 'High Availability', proof: 'Virtualized server clusters & P2V migrations (up to 5 VMs per host)', cat: 'infra' },
  { name: 'Windows Server (2003 – 2022)', scope: '24 Yrs · Core', proof: 'Enterprise server architecture, File/Print, WSUS & domain migrations', cat: 'infra' },
  { name: 'Azure AD & Active Directory / GPO', scope: 'Up to 700+ Users', proof: 'Identity governance & Group Policies (on-prem AD at 700+ users); Azure AD today', cat: 'infra' },
  { name: 'Office 365 & Email Hosting', scope: 'Enterprise Mail', proof: 'Tenant administration, domain migration & Lotus Domino upgrades', cat: 'infra' },
  { name: 'Linux (Ubuntu, Fedora, Samba 4)', scope: 'Multi-OS', proof: 'Linux domain servers & hybrid Windows/Linux infrastructure since 2002', cat: 'infra' },
  { name: 'Veritas Backup Exec & ARCserve', scope: 'DR & Compliance', proof: 'Daily backup verification, disaster recovery testing & audit readiness', cat: 'infra' },

  { name: 'Fortigate Firewall Administration', scope: 'Perimeter Security', proof: 'Firewall security policy enforcement, traffic control & threat defense', cat: 'network' },
  { name: 'Cisco & Dell L2 Switches', scope: 'CLI & WebGUI', proof: 'Enterprise switching, structured cabling & new site network builds', cat: 'network' },
  { name: 'LAN / VLAN / Site-to-Site & SSL VPN', scope: 'Multi-Site WAN', proof: 'Encrypted private links connecting KL, Sarikei, warehouses & HQ', cat: 'network' },
  { name: 'Kaspersky Endpoint Cloud Plus', scope: 'Endpoint Defense', proof: 'Centralized antivirus & endpoint security (Kaspersky & Symantec)', cat: 'network' },

  { name: 'Workflow Automation (n8n)', scope: '200+ Stores · Live', proof: 'Runs out-of-stock checks (170,000+ store-by-item positions per refresh) & daily restock orders', cat: 'data' },
  { name: 'PostgreSQL', scope: 'Operational DB', proof: 'Stores live inventory, replenishment & reporting pipeline datasets', cat: 'data' },
  { name: 'Microsoft Fabric Data Platform', scope: 'Single Source of Truth', proof: 'Unified analytics layer behind an 11-report management suite (live and in delivery)', cat: 'data' },
  { name: 'Entra ID Secure App Sign-In', scope: 'Enterprise SSO', proof: 'Company sign-in protecting internal dashboards', cat: 'data' },
  { name: 'In-House Management Dashboards', scope: '11-Report Suite', proof: 'Sales, margins, stock, staff performance & warehouse sales orders every 15 min', cat: 'data' },
  { name: 'Microsoft SQL Server & Oracle DB', scope: 'ERP Databases', proof: 'Production SQL/Oracle backup, recovery & legacy M&A data migrations', cat: 'data' },
  { name: 'Java, C++, VB & Pascal', scope: 'Degree Foundation', proof: 'BSc Computer Science foundation (University of Wollongong)', cat: 'data' }
];

// ============================================================================
// Theme Toggle
// ============================================================================
// Initial theme is set by the inline script in <head> (saved choice, else the
// visitor's system preference) so the page never flashes the wrong theme.
const rootEl = document.documentElement;
function readSavedTheme() {
  try { return localStorage.getItem('tim-resume-theme'); } catch (e) { return null; }
}

document.getElementById('themeToggle').addEventListener('click', () => {
  const next = rootEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  rootEl.setAttribute('data-theme', next);
  try { localStorage.setItem('tim-resume-theme', next); } catch (e) { /* storage blocked: theme still applies for this visit */ }
});

// Follow live system theme changes until the visitor picks a theme themselves.
if (window.matchMedia) {
  const mq = window.matchMedia('(prefers-color-scheme: dark)');
  const onSystemChange = e => {
    const saved = readSavedTheme();
    if (saved !== 'dark' && saved !== 'light') rootEl.setAttribute('data-theme', e.matches ? 'dark' : 'light');
  };
  if (mq.addEventListener) mq.addEventListener('change', onSystemChange);
}

// ============================================================================
// Scroll Progress & Print
// ============================================================================
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const pct = max > 0 ? (scrolled / max) * 100 : 0;
  document.getElementById('scrollProgress').style.width = `${pct}%`;
}, { passive: true });

document.getElementById('printBtn').addEventListener('click', () => {
  window.print();
});

// ============================================================================
// Animated KPI Counters
// ============================================================================
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.count);
      const duration = 900;
      const start = performance.now();
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.3 });

  counters.forEach(c => observer.observe(c));
}

// ============================================================================
// Career Span Infographic Bar
// ============================================================================
function renderCareerSpanBar() {
  const bar = document.getElementById('careerSpanBar');
  const chronological = [...ROLES].reverse();
  const totalWeight = chronological.reduce((sum, r) => sum + r.yearsWeight, 0);

  bar.innerHTML = chronological.map(role => {
    const pct = ((role.yearsWeight / totalWeight) * 100).toFixed(2);
    const cls = role.isCurrent ? 'current' : role.countryCode;
    return `
      <button
        type="button"
        class="span-segment ${cls}"
        style="width: ${pct}%"
        data-jump="${role.id}"
        title="${role.company} — ${role.role} (${role.period})"
      >${role.shortLabel}</button>
    `;
  }).join('');

  bar.addEventListener('click', e => {
    const btn = e.target.closest('[data-jump]');
    if (!btn) return;
    const id = btn.dataset.jump;
    // Reset filter to all so target role is guaranteed visible
    setTimelineFilter('all');
    const card = document.querySelector(`.timeline-item[data-id="${id}"]`);
    if (card) {
      card.classList.add('expanded');
      card.querySelector('.timeline-trigger').setAttribute('aria-expanded', 'true');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });
}

// ============================================================================
// Interactive Career Timeline
// ============================================================================
let activeTimelineFilter = 'all';

const FILTER_LABELS = {
  all: 'All career roles (2002 – Present)',
  management: 'IT Management & Department Head roles (2016 – Present)',
  erp: 'Roles featuring ERP & Enterprise System implementations',
  malaysia: 'Malaysia career track (2011 – Present)',
  singapore: 'Singapore career track (2002 – 2011)'
};

function renderTimeline() {
  const list = document.getElementById('timelineList');
  const statusEl = document.getElementById('timelineStatus');
  const filtered = activeTimelineFilter === 'all'
    ? ROLES
    : ROLES.filter(r => r.categories.includes(activeTimelineFilter));

  if (statusEl) {
    statusEl.textContent = `Showing ${filtered.length} of ${ROLES.length} roles · ${FILTER_LABELS[activeTimelineFilter] || ''}`;
  }

  list.innerHTML = filtered.map((role, index) => {
    const isExpanded = activeTimelineFilter === 'all' ? index < 2 : index === 0;
    return `
      <article class="timeline-item ${role.isCurrent ? 'is-current' : ''} ${isExpanded ? 'expanded' : ''}" data-id="${role.id}">
        <button class="timeline-trigger" type="button" aria-expanded="${isExpanded}">
          <div>
            <div class="role-top-row">
              <span class="role-period">${role.period}</span>
              <span class="role-duration">${role.duration}</span>
              <span class="role-country">${role.country}</span>
              ${role.orgType ? `<span class="role-org-badge ${role.orgClass}">${role.orgType}</span>` : ''}
            </div>
            <h3 class="role-title">${role.role}</h3>
            <p class="role-company">${role.company}</p>
            <p class="role-summary">${role.summary}</p>
          </div>
          <span class="chevron-wrap" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>
          </span>
        </button>

        <div class="timeline-body">
          <div class="role-highlight-banner">${role.highlight}</div>
          <ul class="role-bullets">
            ${role.bullets.map(b => `<li>${b}</li>`).join('')}
          </ul>
          <div class="role-tags">
            ${role.tags.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
        </div>
      </article>
    `;
  }).join('');

  list.querySelectorAll('.timeline-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.timeline-item');
      const next = !item.classList.contains('expanded');
      item.classList.toggle('expanded', next);
      btn.setAttribute('aria-expanded', String(next));
      syncToggleAllLabel();
    });
  });

  syncToggleAllLabel();
}

function setTimelineFilter(filter) {
  activeTimelineFilter = filter;
  document.querySelectorAll('#timelineFilters .filter-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.filter === filter);
  });
  renderTimeline();
}

document.getElementById('timelineFilters').addEventListener('click', e => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;
  setTimelineFilter(pill.dataset.filter);
});

const toggleAllBtn = document.getElementById('toggleAllRoles');
function syncToggleAllLabel() {
  const items = [...document.querySelectorAll('.timeline-item')];
  const allExpanded = items.length > 0 && items.every(i => i.classList.contains('expanded'));
  toggleAllBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
}

toggleAllBtn.addEventListener('click', () => {
  const items = [...document.querySelectorAll('.timeline-item')];
  const shouldExpand = !items.every(i => i.classList.contains('expanded'));
  items.forEach(item => {
    item.classList.toggle('expanded', shouldExpand);
    item.querySelector('.timeline-trigger').setAttribute('aria-expanded', String(shouldExpand));
  });
  syncToggleAllLabel();
});

// ============================================================================
// Interactive SVG Radar Infographic
// ============================================================================
function renderRadarChart() {
  const svg = document.getElementById('radarChart');
  const cx = 190;
  const cy = 170;
  const maxR = 112;
  const count = RADAR_DOMAINS.length;

  const getPoint = (index, ratio) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    return {
      x: cx + Math.cos(angle) * maxR * ratio,
      y: cy + Math.sin(angle) * maxR * ratio
    };
  };

  let html = '';

  // Concentric rings
  [0.25, 0.5, 0.75, 1].forEach(level => {
    const pts = RADAR_DOMAINS.map((_, i) => {
      const p = getPoint(i, level);
      return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
    }).join(' ');
    html += `<polygon class="radar-grid" points="${pts}" />`;
  });

  // Axes
  RADAR_DOMAINS.forEach((_, i) => {
    const p = getPoint(i, 1);
    html += `<line class="radar-axis" x1="${cx}" y1="${cy}" x2="${p.x.toFixed(1)}" y2="${p.y.toFixed(1)}" />`;
  });

  // Data polygon (scaled to 24 years max)
  const dataPts = RADAR_DOMAINS.map((d, i) => {
    const p = getPoint(i, d.years / RADAR_MAX_YEARS);
    return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  }).join(' ');
  html += `<polygon class="radar-area" points="${dataPts}" />`;

  // Vertices & labels
  RADAR_DOMAINS.forEach((d, i) => {
    const p = getPoint(i, d.years / RADAR_MAX_YEARS);
    const lp = getPoint(i, 1.24);
    const anchor = Math.abs(lp.x - cx) < 12 ? 'middle' : lp.x > cx ? 'start' : 'end';
    html += `
      <circle class="radar-point ${i === 0 ? 'active' : ''}" data-idx="${i}" cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5.5" />
      <text class="radar-label" data-idx="${i}" x="${lp.x.toFixed(1)}" y="${(lp.y + 4).toFixed(1)}" text-anchor="${anchor}">${d.label}</text>
    `;
  });

  svg.innerHTML = html;

  const detailBox = document.getElementById('radarDetail');
  const setActive = idx => {
    const domain = RADAR_DOMAINS[idx];
    svg.querySelectorAll('.radar-point').forEach((pt, i) => {
      pt.classList.toggle('active', i === idx);
      pt.setAttribute('r', i === idx ? '7' : '5.5');
    });
    detailBox.innerHTML = `
      <div class="radar-detail-title">${domain.title}</div>
      <div class="radar-detail-desc">${domain.desc}</div>
    `;
  };

  svg.addEventListener('mouseover', e => {
    const target = e.target.closest('[data-idx]');
    if (target) setActive(Number(target.dataset.idx));
  });
  svg.addEventListener('click', e => {
    const target = e.target.closest('[data-idx]');
    if (target) setActive(Number(target.dataset.idx));
  });
}

// ============================================================================
// Filterable Tech Stack Explorer
// ============================================================================
function renderTechStack(category = 'all') {
  const grid = document.getElementById('stackGrid');
  const items = category === 'all' ? TECH_STACK : TECH_STACK.filter(i => i.cat === category);

  grid.innerHTML = items.map(item => `
    <div class="stack-item">
      <div class="stack-item-top">
        <strong>${item.name}</strong>
        <span class="stack-item-tag">${item.scope}</span>
      </div>
      <p class="stack-item-proof">${item.proof}</p>
    </div>
  `).join('');
}

document.getElementById('stackTabs').addEventListener('click', e => {
  const tab = e.target.closest('.stack-tab');
  if (!tab) return;
  document.querySelectorAll('#stackTabs .stack-tab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  renderTechStack(tab.dataset.cat);
});

// ============================================================================
// Copy Email + Toast
// ============================================================================
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function copyEmail() {
  navigator.clipboard.writeText('wkw911@gmail.com')
    .then(() => showToast('Email copied: wkw911@gmail.com'))
    .catch(() => showToast('Email: wkw911@gmail.com'));
}

document.getElementById('copyEmailHero').addEventListener('click', copyEmail);
document.getElementById('copyEmailFooter').addEventListener('click', copyEmail);

// ============================================================================
// Certificates & Awards Vault
// To add a new certificate or award later, copy any item below and add it here!
// Categories: 'professional' | 'academic' | 'award' | 'secondary'
// Types: 'image' (jpg/jpeg/png/webp) | 'pdf'
// ============================================================================
const CERTIFICATES = [
  {
    id: 'iso-9001',
    title: 'ISO 9001:2008 Standard & Internal Auditing',
    issuer: 'Certified Quality & IT Internal Auditor',
    category: 'professional',
    categoryLabel: 'Professional Cert',
    type: 'image',
    file: 'assets/certificates/tim-iso.jpeg'
  },
  {
    id: 'wsq-wicta',
    title: 'WSQ Workplace ICT Applications (Supervisory)',
    issuer: 'Singapore Workforce Skills Qualifications',
    category: 'professional',
    categoryLabel: 'Professional Cert',
    type: 'image',
    file: 'assets/certificates/tim-wicta-supervisory.jpeg'
  },
  {
    id: 'wsq-employability',
    title: 'WSQ Employability Skills (Numeracy & Literacy)',
    issuer: 'Singapore Workforce Skills Qualifications',
    category: 'professional',
    categoryLabel: 'Professional Cert',
    type: 'image',
    file: 'assets/certificates/tim-employability-skills.jpeg'
  },
  {
    id: 'uow-degree',
    title: 'Bachelor in Computer Science — Degree Certificate',
    issuer: 'University of Wollongong (2001 – 2002)',
    category: 'academic',
    categoryLabel: 'Academic Degree',
    type: 'pdf',
    file: 'assets/certificates/degree-cert.pdf'
  },
  {
    id: 'kdu-diploma',
    title: 'Diploma Certificate',
    issuer: 'Kolej Damansara Utama (1999 – 2001)',
    category: 'academic',
    categoryLabel: 'Academic Degree',
    type: 'pdf',
    file: 'assets/certificates/diploma-cert.pdf'
  }
];

let activeCertFilter = 'all';
let currentFilteredCerts = CERTIFICATES;
let activeModalIndex = 0;

function renderCertFilters() {
  const container = document.getElementById('certFilters');
  if (!container) return;

  const counts = {
    all: CERTIFICATES.length,
    professional: CERTIFICATES.filter(c => c.category === 'professional').length,
    academic: CERTIFICATES.filter(c => c.category === 'academic').length,
    award: CERTIFICATES.filter(c => c.category === 'award').length,
    secondary: CERTIFICATES.filter(c => c.category === 'secondary').length
  };

  const tabs = [
    { id: 'all', label: `All (${counts.all})` },
    { id: 'professional', label: `Professional (${counts.professional})` },
    { id: 'academic', label: `Academic (${counts.academic})` },
    ...(counts.award > 0 ? [{ id: 'award', label: `Awards (${counts.award})` }] : []),
    { id: 'secondary', label: `Secondary (${counts.secondary})` }
  ];

  container.innerHTML = tabs.map(t => `
    <button class="filter-pill ${t.id === activeCertFilter ? 'active' : ''}" data-cert-filter="${t.id}" type="button">${t.label}</button>
  `).join('');

  container.onclick = e => {
    const btn = e.target.closest('[data-cert-filter]');
    if (!btn) return;
    activeCertFilter = btn.dataset.certFilter;
    renderCertFilters();
    renderCertGallery();
  };
}

function renderCertGallery() {
  const gallery = document.getElementById('certGallery');
  if (!gallery) return;

  currentFilteredCerts = activeCertFilter === 'all'
    ? CERTIFICATES
    : CERTIFICATES.filter(c => c.category === activeCertFilter);

  gallery.innerHTML = currentFilteredCerts.map((cert, idx) => `
    <article class="cert-card">
      <button type="button" class="cert-thumb-btn" data-cert-idx="${idx}" aria-label="Preview ${cert.title}">
        ${cert.type === 'image'
          ? `<img src="${cert.file}" alt="${cert.title}" class="cert-thumb-img" loading="lazy" />
             <span class="cert-overlay-pill">Preview Image</span>`
          : `<div class="cert-pdf-tile">
               <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15h6"/><path d="M9 11h3"/></svg>
               <span class="cert-pdf-badge">PDF DOCUMENT</span>
             </div>
             <span class="cert-overlay-pill">Preview PDF</span>`
        }
      </button>
      <div class="cert-card-body">
        <span class="cert-cat-tag cat-${cert.category}">${cert.categoryLabel}</span>
        <h3 class="cert-card-title">${cert.title}</h3>
        <p class="cert-card-issuer">${cert.issuer}</p>
      </div>
    </article>
  `).join('');

  gallery.onclick = e => {
    const btn = e.target.closest('[data-cert-idx]');
    if (!btn) return;
    openCertModal(Number(btn.dataset.certIdx));
  };
}

const certModal = document.getElementById('certModal');
function openCertModal(index) {
  if (!certModal || !currentFilteredCerts.length) return;
  activeModalIndex = (index + currentFilteredCerts.length) % currentFilteredCerts.length;
  const cert = currentFilteredCerts[activeModalIndex];

  document.getElementById('certModalCat').textContent = `${cert.categoryLabel} · ${activeModalIndex + 1} / ${currentFilteredCerts.length}`;
  document.getElementById('certModalTitle').textContent = cert.title;
  document.getElementById('certModalIssuer').textContent = cert.issuer;
  document.getElementById('certOpenOriginal').href = cert.file;

  const body = document.getElementById('certModalBody');
  if (cert.type === 'image') {
    body.innerHTML = `<img src="${cert.file}" alt="${cert.title}" class="cert-modal-img" />`;
  } else {
    body.innerHTML = `<iframe src="${cert.file}" title="${cert.title}" class="cert-modal-pdf"></iframe>`;
  }

  certModal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  if (!certModal) return;
  certModal.hidden = true;
  document.getElementById('certModalBody').innerHTML = '';
  document.body.style.overflow = '';
}

function openCertById(certId) {
  currentFilteredCerts = CERTIFICATES;
  const idx = CERTIFICATES.findIndex(c => c.id === certId);
  if (idx >= 0) openCertModal(idx);
}

document.addEventListener('click', e => {
  const trigger = e.target.closest('[data-open-cert]');
  if (trigger) {
    openCertById(trigger.dataset.openCert);
  }
});

document.getElementById('openAllCertsBtn')?.addEventListener('click', () => {
  currentFilteredCerts = CERTIFICATES;
  openCertModal(0);
});

document.getElementById('certCloseBtn')?.addEventListener('click', closeCertModal);
document.getElementById('certModalBackdrop')?.addEventListener('click', closeCertModal);
document.getElementById('certPrevBtn')?.addEventListener('click', () => openCertModal(activeModalIndex - 1));
document.getElementById('certNextBtn')?.addEventListener('click', () => openCertModal(activeModalIndex + 1));

document.addEventListener('keydown', e => {
  if (certModal && !certModal.hidden) {
    if (e.key === 'Escape') closeCertModal();
    if (e.key === 'ArrowLeft') openCertModal(activeModalIndex - 1);
    if (e.key === 'ArrowRight') openCertModal(activeModalIndex + 1);
  }
});

// ============================================================================
// Collapsible Selected Projects
// ============================================================================
function initCollapsibleProjects() {
  const grid = document.getElementById('projectsGrid');
  const toggleBtn = document.getElementById('toggleAllProjects');
  if (!grid || !toggleBtn) return;

  const cards = [...grid.querySelectorAll('.project-card')];
  const syncLabel = () => {
    const allExpanded = cards.length > 0 && cards.every(c => c.classList.contains('expanded'));
    toggleBtn.textContent = allExpanded ? 'Collapse All' : 'Expand All';
  };

  grid.addEventListener('click', e => {
    const btn = e.target.closest('.project-trigger');
    if (!btn) return;
    const card = btn.closest('.project-card');
    const next = !card.classList.contains('expanded');
    card.classList.toggle('expanded', next);
    btn.setAttribute('aria-expanded', String(next));
    syncLabel();
  });

  toggleBtn.addEventListener('click', () => {
    const shouldExpand = !cards.every(c => c.classList.contains('expanded'));
    cards.forEach(card => {
      card.classList.toggle('expanded', shouldExpand);
      card.querySelector('.project-trigger')?.setAttribute('aria-expanded', String(shouldExpand));
    });
    syncLabel();
  });
}

// ============================================================================
// Initialize
// ============================================================================
document.getElementById('yearNow').textContent = new Date().getFullYear();
initCollapsibleProjects();
renderCareerSpanBar();
renderTimeline();
renderRadarChart();
renderTechStack('all');
renderCertFilters();
renderCertGallery();
animateCounters();
