/**
 * ============================================================================
 * SPARSH PARWANI — PORTFOLIO DATA & INTERACTION ENGINE (app.js)
 * ============================================================================
 */

const PORTFOLIO_CONFIG = {
    showUpcomingProjects: false // Set to `true` to make all 4 upcoming slots visible to everyone
};

/* ----------------------------------------------------------------------------
   1. TECH STACK DATA (3 Pillars)
   ---------------------------------------------------------------------------- */
const STACK_DATA = [
    {
        id: 'frontend',
        category: '01 Frontend Engineering',
        badgeClass: 'badge-blue',
        groups: [
            {
                label: 'Core Stack',
                items: [
                    { name: 'React.js', color: '#46a7fe' },
                    { name: 'TypeScript', color: '#46a7fe' },
                    { name: 'JavaScript (ES6+)', color: '#fed02e' },
                    { name: 'HTML5', color: '#5ae5ba' },
                    { name: 'Modern CSS', color: '#9686fe' }
                ]
            },
            {
                label: 'Styling & UI',
                items: [
                    { name: 'Tailwind CSS', color: '#46a7fe' },
                    { name: 'Shadcn UI', color: '#ffffff' },
                    { name: 'Radix Primitives', color: '#9686fe' },
                    { name: 'CSS Grid & OKLCH', color: '#5ae5ba' }
                ]
            },
            {
                label: 'Motion & Interaction',
                items: [
                    { name: 'Framer Motion', color: '#fed02e' },
                    { name: 'GSAP', color: '#5ae5ba' },
                    { name: '60fps Micro-Interactions', color: '#46a7fe' }
                ]
            },
            {
                label: 'Backend & Delivery',
                items: [
                    { name: 'Node.js (REST APIs)', color: '#5ae5ba' },
                    { name: 'Vite', color: '#fed02e' },
                    { name: 'Git & GitHub', color: '#ffffff' },
                    { name: 'Vercel Deployment', color: '#46a7fe' }
                ]
            }
        ]
    },
    {
        id: 'design',
        category: '02 UI/UX & Design Systems',
        badgeClass: 'badge-purple',
        groups: [
            {
                label: 'Figma Architecture',
                items: [
                    { name: '1:1 Figma-to-Code', color: '#9686fe' },
                    { name: 'Auto-Layout', color: '#46a7fe' },
                    { name: 'Variables & Component Systems', color: '#5ae5ba' }
                ]
            },
            {
                label: 'Product Strategy',
                items: [
                    { name: 'Market & Competitor Research', color: '#fed02e' },
                    { name: 'Heuristic UX Audits', color: '#5ae5ba' },
                    { name: 'User Flows', color: '#9686fe' }
                ]
            },
            {
                label: 'Specialized UX',
                items: [
                    { name: '10-Foot TV UI (Spatial Navigation)', color: '#fed02e' },
                    { name: 'Design Token Systems', color: '#46a7fe' },
                    { name: 'Accessible UI (WCAG AA)', color: '#5ae5ba' }
                ]
            },
            {
                label: 'Prototyping & Web',
                items: [
                    { name: 'Interactive Figma Prototypes', color: '#9686fe' },
                    { name: 'Framer Development', color: '#46a7fe' },
                    { name: 'Responsive Layouts', color: '#5ae5ba' }
                ]
            }
        ]
    },
    {
        id: 'ai',
        category: '03 AI-Native Workflow & Speed',
        badgeClass: 'badge-yellow',
        groups: [
            {
                label: 'AI-Augmented Coding',
                items: [
                    { name: 'Agentic Coding Workflows', color: '#fed02e' },
                    { name: 'Multi-Model API Routing', color: '#46a7fe' },
                    { name: 'Context Engineering', color: '#9686fe' }
                ]
            },
            {
                label: 'Product Execution',
                items: [
                    { name: 'High-Velocity Prototyping', color: '#5ae5ba' },
                    { name: 'AI API Integration', color: '#fed02e' },
                    { name: 'End-to-End Shipping', color: '#46a7fe' }
                ]
            }
        ]
    }
];

/* ----------------------------------------------------------------------------
   2. EXPERIENCE & MILESTONES DATA
   (Selective bolding of numbers/keywords + "production ready" without hyphen)
   ---------------------------------------------------------------------------- */
const EXPERIENCE_DATA = [
    {
        period: 'Oct 2026 - Present',
        role: 'Freelance Visual & Graphic Designer',
        organization: 'Macsac Multimedia',
        location: 'New Delhi (Remote)',
        badge: 'CURRENT ROLE',
        description:
            'Designing <strong>structured visual systems</strong>, typographic hierarchies, and <strong>strict grid layouts</strong> for the agency and its client roster. I translate raw briefs into <strong>production ready</strong> digital assets built for <strong>cross-platform consistency</strong> and fast turnaround.'
    },
    {
        period: 'Jun 2026 - Aug 2026',
        role: 'Graphic Design Intern',
        organization: 'Pehchaan The Street School',
        location: 'New Delhi (Remote)',
        badge: 'INTERNSHIP',
        description:
            'Shipped <strong>144+ custom visual assets</strong> across a <strong>12-week tenure</strong> (<strong>12 per week</strong>) using modular layout templates. Managed the full pipeline from brief to <strong>multi-platform deployment</strong> across <strong>6 digital channels</strong> while running tight feedback loops with the Team Lead.'
    }
];

/* ----------------------------------------------------------------------------
   3. PROJECTS & FULL CASE STUDIES DATA
   ---------------------------------------------------------------------------- */
const PROJECTS_DATA = [
    {
        id: 'google-tv-redesign',
        visible: true,
        featured: true,
        status: 'shipped',
        category: 'ui-ux',
        categoryLabel: 'UI/UX CASE STUDY · 10-FOOT TV INTERFACE',
        badgeClass: 'badge-yellow',
        year: '2026',
        title: 'Google TV UI/UX Redesign: Architecting a Frictionless 10-Foot UI',
        shortSummary:
            'A complete UX/UI overhaul and structural case study of the Google TV interface, built to eliminate navigation friction, cure banner blindness, and align with real viewer habits.',
        thumbnail:
            'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/1.%20Nav%20bar.jpg',
        metrics: [
            { value: '3× Faster', label: 'Continue Watching & Apps (1.0s vs 3.0s)' },
            { value: '67% Fewer', label: 'Clicks to Quick Settings (2 vs 6 Clicks)' }
        ],
        tags: ['Figma Auto-Layout', '10-Foot UI', 'UX Research', 'Interactive Prototype', 'Information Architecture'],
        links: {
            prototype:
                'https://www.figma.com/proto/DwX65z4gUoeqI5y94FIA4v/Google-TV-Redesign?node-id=406-2070&p=f&viewport=423%2C338%2C0.02&t=fZFaSoUdxhalYRFh-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1',
            figmaCommunity:
                'https://www.figma.com/community/file/1692822853098022339/google-tv-redesign',
            github: 'https://github.com/Sparsh-Parwani/google-tv-redesign',
            linkedin: 'https://lnkd.in/p/g4XaTnX4'
        },
        caseStudy: {
            role: 'Lead UI/UX Designer & Product Architect',
            timeline: '2026 · Structural Case Study',
            platform: 'Smart TV / 10-Foot D-Pad Interface',
            overview:
                'Designing for a television (a "10-foot UI") is fundamentally different from designing for mobile or web. Users navigate strictly on an X/Y axis using a physical D-Pad remote, sitting ten feet away in a low-light living room. The stock Google TV interface suffers from severe horizontal nav bloat, buried high-frequency rows, and isolated promotional rows that trigger banner blindness.',
            videoSources: [
                'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Assets/GITR.mp4',
                'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Assets/GTIR.low.mb.mp4',
                'https://github.com/user-attachments/assets/d411a90b-f174-4974-89ae-ae9dd5f604d7',
                'https://github.com/Sparsh-Parwani/google-tv-redesign/assets/102159995/d411a90b-f174-4974-89ae-ae9dd5f604d7',
                'GITR.mp4'
            ],
            problemPoints: [
                '<strong>Horizontal Navigation Bloat:</strong> Reaching <strong>Quick Settings</strong> at the end of the top navigation bar requires <strong>6 sequential right-clicks</strong> across heavy tabs that trigger reload spinners (<strong>~4.0s delay</strong>).',
                '<strong>Buried Utility Rows:</strong> High-frequency actions like <strong>Continue Watching</strong> and <strong>Your Apps</strong> require <strong>4 clicks (3.0s)</strong> past promotional banners.',
                '<strong>Sponsored Banner Blindness:</strong> Isolated <strong>promotional rows</strong> are immediately skipped by users, hurting both <strong>viewer experience</strong> and platform <strong>ad engagement</strong>.',
                '<strong>Lack of Contextual Metadata:</strong> Movie and show cards force users to click into detail pages just to see <strong>IMDb / Rotten Tomatoes ratings</strong>, <strong>release year</strong>, or <strong>genres</strong>.'
            ],
            benchmarks: [
                {
                    metric: 'Task 1: Reach "Continue Watching" & "Your Apps"',
                    original: '4 Clicks (3.0s)',
                    redesign: '3 Clicks (1.0s) — Continue Watching in 2 Clicks',
                    impact: '1 Click & 2.0s Saved (3× Faster)'
                },
                {
                    metric: 'Task 2: Reach End of Nav Bar ("Quick Settings")',
                    original: '6 Clicks (4.0s + tab reload spinners)',
                    redesign: '2 Clicks (<1.0s / Instant, zero lag)',
                    impact: '4 Clicks (67% Fewer) & 4.0s Saved'
                },
                {
                    metric: 'Sponsored Content & Monetization',
                    original: 'Isolated promotional rows (skipped by users)',
                    redesign: 'Native cards blended inside organic rows',
                    impact: 'Eliminates banner blindness without hurting UX'
                }
            ],
            solutions: [
                {
                    title: '01. Consolidated Top Navigation Bar (6 Clicks → 2 Clicks)',
                    body: 'Streamlined the top navigation architecture so users can jump from Home to Search, Profile, and Quick Settings in 2 instant clicks without triggering full-page tab reload spinners.'
                },
                {
                    title: '02. Elevated "Continue Watching" & "Your Apps" Priority',
                    body: 'Repositioned the highest-intent daily rows directly above the fold, reducing time-to-content from 3.0s to 1.0s.'
                },
                {
                    title: '03. Native Sponsored Card Integration & Rich Focus Metadata',
                    body: 'Replaced disruptive ad rows with native sponsored cards inside organic discovery rows, and added instant focus-state metadata (ratings, runtime, genre pills) on hover/focus.'
                }
            ],
            screens: [
                {
                    title: '1. Consolidated Navigation Bar',
                    caption: 'Streamlined top navigation reducing Quick Settings access from 6 clicks (4.0s) to 2 instant clicks (<1.0s).',
                    url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/1.%20Nav%20bar.jpg'
                },
                {
                    title: '2. Native Sponsored Content Integration',
                    caption: 'Eliminates banner blindness by blending promoted titles naturally into organic discovery rows.',
                    url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/2.%20Sponsored.jpg'
                },
                {
                    title: '3. Elevated "Continue Watching" Row',
                    caption: 'Reach active shows in just 2 clicks with clear progress bars and episode context.',
                    url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/3.%20cont%20watching.jpg'
                },
                {
                    title: '4. Quick-Access "Your Apps" Strip',
                    caption: 'High-contrast app launcher positioned for immediate 1.0s access.',
                    url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/4.%20Your%20apps.png'
                },
                {
                    title: '5. Top Movies For You — Rich Focus Metadata',
                    caption: 'Instant ratings, release year, and genre tags on card focus without leaving the home screen.',
                    url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/5.%20Top%20movies%20for%20you.jpg'
                },
                {
                    title: '6. Top Shows For You',
                    caption: 'Structured episodic recommendations with clear visual hierarchy.',
                    url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/6.%20Top%20shows%20for%20you.jpg'
                },
                {
                    title: '7. Browse by Genre Matrix',
                    caption: 'Scannable genre tiles built for fast D-Pad directional movement.',
                    url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/7.%20Browse%20by%20genre.jpg'
                },
                {
                    title: '8. Seasonal & Curated Collections',
                    caption: 'Editorial collection rows that feel cinematic rather than cluttered.',
                    url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/8.%20Pride%20month%20celebration.jpg'
                }
            ]
        }
    },

    /* --------------------------------------------------------------------------
       4 UPCOMING FRONTEND + UI/UX PROJECT SLOTS (Hidden by default!)
       Change `visible: true` and `status: 'shipped'` when you want any slot live.
       -------------------------------------------------------------------------- */
    {
        id: 'upcoming-slot-1',
        visible: false,
        featured: false,
        status: 'upcoming',
        category: 'frontend',
        categoryLabel: 'UPCOMING SLOT #01 · FRONTEND + UI/UX',
        badgeClass: 'badge-blue',
        year: '2026',
        title: 'Project Slot #1 — Interactive SaaS & Design System App',
        shortSummary:
            'Hidden draft slot for your 1st upcoming Frontend + UI/UX project. Set `visible: true` in `app.js` when ready to publish.',
        metrics: [
            { value: 'React + TS', label: 'Frontend Architecture' },
            { value: 'Figma 1:1', label: 'Tokenized UI System' }
        ],
        tags: ['React.js', 'TypeScript', 'Tailwind CSS', 'Figma Auto-Layout'],
        links: { github: 'https://github.com/Sparsh-Parwani' },
        caseStudy: {
            role: 'Frontend Design Engineer',
            timeline: '2026',
            platform: 'Web Application',
            overview: 'Replace this placeholder in `app.js` once Project #1 ships.',
            videoSources: [],
            problemPoints: [],
            benchmarks: [],
            solutions: [],
            screens: []
        }
    },
    {
        id: 'upcoming-slot-2',
        visible: false,
        featured: false,
        status: 'upcoming',
        category: 'frontend',
        categoryLabel: 'UPCOMING SLOT #02 · FRONTEND + UI/UX',
        badgeClass: 'badge-purple',
        year: '2026',
        title: 'Project Slot #2 — High-Craft Web App & Micro-Interactions',
        shortSummary:
            'Hidden draft slot for your 2nd upcoming Frontend + UI/UX build. Set `visible: true` in `app.js` when ready to publish.',
        metrics: [
            { value: '60 FPS', label: 'Framer Motion & GSAP' },
            { value: 'WCAG AA', label: 'Accessible Primitives' }
        ],
        tags: ['React.js', 'Framer Motion', 'OKLCH Tokens', 'Vercel'],
        links: { github: 'https://github.com/Sparsh-Parwani' },
        caseStudy: {
            role: 'Frontend Design Engineer',
            timeline: '2026',
            platform: 'Web Application',
            overview: 'Replace this placeholder in `app.js` once Project #2 ships.',
            videoSources: [],
            problemPoints: [],
            benchmarks: [],
            solutions: [],
            screens: []
        }
    },
    {
        id: 'upcoming-slot-3',
        visible: false,
        featured: false,
        status: 'upcoming',
        category: 'frontend',
        categoryLabel: 'UPCOMING SLOT #03 · FRONTEND + UI/UX',
        badgeClass: 'badge-mint',
        year: '2026',
        title: 'Project Slot #3 — AI-Native Workflow Interface',
        shortSummary:
            'Hidden draft slot for your 3rd Frontend + UI/UX project. Set `visible: true` in `app.js` when ready to publish.',
        metrics: [
            { value: 'Zero CLS', label: 'Responsive Layout' },
            { value: 'Base-8', label: 'Spatial Grid' }
        ],
        tags: ['React.js', 'TypeScript', 'UI/UX Case Study', 'Design Tokens'],
        links: { github: 'https://github.com/Sparsh-Parwani' },
        caseStudy: {
            role: 'Frontend Design Engineer',
            timeline: '2026',
            platform: 'Web Application',
            overview: 'Replace this placeholder in `app.js` once Project #3 ships.',
            videoSources: [],
            problemPoints: [],
            benchmarks: [],
            solutions: [],
            screens: []
        }
    },
    {
        id: 'upcoming-slot-4',
        visible: false,
        featured: false,
        status: 'upcoming',
        category: 'frontend',
        categoryLabel: 'UPCOMING SLOT #04 · FRONTEND + UI/UX',
        badgeClass: 'badge-yellow',
        year: '2026',
        title: 'Project Slot #4 — End-to-End Product Redesign & Build',
        shortSummary:
            'Hidden draft slot for your 4th upcoming Frontend + UI/UX project. Set `visible: true` in `app.js` when ready to publish.',
        metrics: [
            { value: '1:1 Code', label: 'Figma to Production' },
            { value: 'Vercel', label: 'Live Deployment' }
        ],
        tags: ['React.js', 'Tailwind CSS', 'Node.js', 'UX Architecture'],
        links: { github: 'https://github.com/Sparsh-Parwani' },
        caseStudy: {
            role: 'Frontend Design Engineer',
            timeline: '2026',
            platform: 'Web Application',
            overview: 'Replace this placeholder in `app.js` once Project #4 ships.',
            videoSources: [],
            problemPoints: [],
            benchmarks: [],
            solutions: [],
            screens: []
        }
    }
];

/* ----------------------------------------------------------------------------
   4. INITIALIZATION
   ---------------------------------------------------------------------------- */
let currentProjectFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    renderStack('all');
    renderExperience();
    renderProjects('all');
    initFilterTabs();
    initCaseStudyRouting();
    initClipboardCopy();
    initContactFormValidation();
    initCommandPalette();
    initSmoothScrollAndBackToTop();
    initCustomWhiteCursor();
    initScrollReveal();
    initDraftPreviewShortcut();
});

function renderStack(filter) {
    const container = document.getElementById('stack-grid');
    if (!container) return;

    const filtered =
        filter === 'all'
            ? STACK_DATA
            : STACK_DATA.filter((group) => group.id === filter);

    container.innerHTML = filtered
        .map(
            (pillar) => `
      <article class="stack-category-card" style="${filtered.length === 1 ? 'grid-column: span 12;' : ''}">
        <div class="stack-cat-header">
          <span class="pill-badge ${pillar.badgeClass}">${pillar.category}</span>
        </div>
        <div class="stack-subgroups-list">
          ${pillar.groups
                    .map(
                        (sub) => `
              <div class="stack-subgroup">
                <span class="stack-subgroup-label">${sub.label}</span>
                <div class="stack-items-wrap" role="list">
                  ${sub.items
                                .map(
                                    (item) => `
                      <span class="stack-chip" role="listitem">
                        <span class="chip-dot" style="background-color: ${item.color};"></span>
                        <span>${item.name}</span>
                      </span>
                    `
                                )
                                .join('')}
                </div>
              </div>
            `
                    )
                    .join('')}
        </div>
      </article>
    `
        )
        .join('');
}

function renderExperience() {
    const container = document.getElementById('experience-list');
    if (!container) return;

    container.innerHTML = EXPERIENCE_DATA.map(
        (exp) => `
      <article class="exp-card">
        <div class="exp-meta-col">
          <span class="exp-date">${exp.period}</span>
          <h3 class="exp-org">${exp.organization}</h3>
          <span class="exp-location">${exp.location}</span>
          <div style="margin-top: 8px;">
            <span class="pill-badge badge-purple">${exp.badge}</span>
          </div>
        </div>
        <div class="exp-body-col">
          <h4 class="heading-card">${exp.role}</h4>
          <p class="exp-description">${exp.description}</p>
        </div>
      </article>
    `
    ).join('');
}

function renderProjects(filter, withLoadingSkeleton = false) {
    currentProjectFilter = filter;
    const container = document.getElementById('projects-grid');
    if (!container) return;

    if (withLoadingSkeleton) {
        container.innerHTML = `<div class="skeleton-card" aria-hidden="true"></div>`;
        setTimeout(() => renderProjects(filter, false), 150);
        return;
    }

    const visiblePool = PROJECTS_DATA.filter(
        (p) => p.visible || PORTFOLIO_CONFIG.showUpcomingProjects
    );

    const filtered =
        filter === 'all'
            ? visiblePool
            : visiblePool.filter((p) => p.category === filter);

    if (filtered.length === 0) {
        container.innerHTML = `
      <div class="bento-card span-12" style="align-items: center; text-align: center; padding: 48px 24px;">
        <span class="pill-badge badge-blue">IN SPRINT</span>
        <h3 class="heading-card">4 New Frontend + UI/UX Projects Shipping Soon</h3>
        <p class="body-copy">
          I’m currently wrapping up 4 new Frontend + UI/UX builds. Meanwhile, explore my complete Google TV 10-Foot UI Redesign case study!
        </p>
        <button type="button" class="btn btn-primary" id="reset-proj-filter-btn" style="margin-top: 8px;">
          <span>View All Published Work</span>
        </button>
      </div>
    `;
        const resetBtn = document.getElementById('reset-proj-filter-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                document.querySelectorAll('[data-proj-filter]').forEach((t) => {
                    const isAll = t.getAttribute('data-proj-filter') === 'all';
                    t.classList.toggle('active', isAll);
                    t.setAttribute('aria-selected', String(isAll));
                });
                renderProjects('all', true);
            });
        }
        return;
    }

    container.innerHTML = filtered
        .map((proj) => {
            const isFeatured = proj.featured || filtered.length === 1;
            const isShipped = proj.status === 'shipped';

            const mediaMarkup = proj.thumbnail
                ? `<img
             src="${proj.thumbnail}"
             alt="${proj.title} 16:9 full preview"
             class="project-thumb-img"
             loading="lazy"
           />`
                : `<div class="blueprint-canvas">
             <span class="pill-badge ${proj.badgeClass}">DRAFT PREVIEW MODE</span>
             <strong class="heading-card-sm">${proj.title}</strong>
             <span class="mono-caption">Set visible: true in app.js when ready</span>
           </div>`;

            return `
        <article class="project-card ${isFeatured ? 'featured-span-12' : ''}">
          <div class="project-media-frame">
            ${mediaMarkup}
          </div>

          <div class="project-info-body">
            <div class="bento-card-top">
              <span class="pill-badge ${proj.badgeClass}">${proj.categoryLabel}</span>
              <span class="mono-caption tabular-nums">${proj.year}</span>
            </div>

            <h3 class="heading-card">${proj.title}</h3>
            <p class="body-copy">${proj.shortSummary}</p>

            <div class="project-impact-strip">
              ${proj.metrics
                    .map(
                        (m) => `
                  <div class="impact-metric-box">
                    <div class="impact-stat-val tabular-nums">${m.value}</div>
                    <div class="impact-stat-label">${m.label}</div>
                  </div>
                `
                    )
                    .join('')}
            </div>

            <div class="bento-tags-row">
              ${proj.tags.map((t) => `<span class="micro-tag">${t}</span>`).join('')}
            </div>

            <div class="project-actions-row">
              ${isShipped
                    ? `<button
                       type="button"
                       class="btn btn-primary"
                       data-open-case="${proj.id}"
                     >
                       <span>Read Full Case Study</span>
                       <span aria-hidden="true">→</span>
                     </button>`
                    : `<button
                       type="button"
                       class="btn btn-surface"
                       disabled
                       aria-disabled="true"
                     >
                       <span>Case Study In Progress</span>
                     </button>`
                }

              ${proj.links.prototype
                    ? `<a
                       href="${proj.links.prototype}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="btn btn-surface"
                     >
                       <span>Figma Prototype</span>
                       <span aria-hidden="true">↗</span>
                     </a>`
                    : ''
                }

              ${proj.links.github
                    ? `<a
                       href="${proj.links.github}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="btn btn-ghost"
                     >
                       <span>GitHub</span>
                       <span aria-hidden="true">↗</span>
                     </a>`
                    : ''
                }
            </div>
          </div>
        </article>
      `;
        })
        .join('');

    bindCaseStudyButtons();
}

function initDraftPreviewShortcut() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('drafts') === 'true') {
        PORTFOLIO_CONFIG.showUpcomingProjects = true;
        renderProjects(currentProjectFilter);
    }

    window.addEventListener('keydown', (e) => {
        const tag = document.activeElement ? document.activeElement.tagName : '';
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;

        if (e.shiftKey && e.key.toLowerCase() === 'd') {
            PORTFOLIO_CONFIG.showUpcomingProjects = !PORTFOLIO_CONFIG.showUpcomingProjects;
            renderProjects(currentProjectFilter);
            showToast(
                PORTFOLIO_CONFIG.showUpcomingProjects
                    ? 'Draft Preview ON: Showing 4 upcoming project slots'
                    : 'Draft Preview OFF: Showing only published projects'
            );
        }
    });
}

/* ----------------------------------------------------------------------------
   5. DEDICATED FULL-PAGE CASE STUDY VIEW ENGINE
   (Icon-Only Community & GitHub Buttons + Embedded Video + Fixed NET UX IMPACT)
   ---------------------------------------------------------------------------- */
function bindCaseStudyButtons() {
    document.querySelectorAll('[data-open-case]').forEach((btn) => {
        btn.onclick = () => {
            const id = btn.getAttribute('data-open-case');
            openCaseStudyPage(id);
        };
    });
}

function openCaseStudyPage(projectId, pushHash = true) {
    const project = PROJECTS_DATA.find((p) => p.id === projectId);
    if (!project) return;

    const homeView = document.getElementById('main-content');
    const csView = document.getElementById('case-study-view');
    const csTitleCrumb = document.getElementById('cs-crumb-title');
    const csBarActions = document.getElementById('cs-bar-actions');
    const csContent = document.getElementById('cs-dynamic-content');

    if (!homeView || !csView || !csContent) return;

    csTitleCrumb.textContent = project.title;

    // Compact Top Bar Actions: Full text for Interactive Figma Prototype; Icon buttons for Figma Community & GitHub Repo
    csBarActions.innerHTML = `
    ${project.links.prototype
            ? `<a href="${project.links.prototype}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
             <span>Interactive Figma Prototype</span>
             <span aria-hidden="true">↗</span>
           </a>`
            : ''
        }
    ${project.links.figmaCommunity
            ? `<a
             href="${project.links.figmaCommunity}"
             target="_blank"
             rel="noopener noreferrer"
             class="btn-icon-only"
             aria-label="Figma Community File"
             title="Open Figma Community File"
           >
             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
               <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"></path>
               <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"></path>
               <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"></path>
               <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"></path>
               <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"></path>
             </svg>
           </a>`
            : ''
        }
    ${project.links.github
            ? `<a
             href="${project.links.github}"
             target="_blank"
             rel="noopener noreferrer"
             class="btn-icon-only"
             aria-label="GitHub Repository"
             title="Open GitHub Repository"
           >
             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
               <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
               <path d="M9 18c-4.51 2-5-2-7-2"></path>
             </svg>
           </a>`
            : ''
        }
  `;

    const cs = project.caseStudy;

    const videoMarkup =
        cs.videoSources && cs.videoSources.length > 0
            ? `
        <div class="cs-video-showcase-wrap">
          <div class="cs-video-header">
            <span class="pill-badge badge-blue">SIDE-BY-SIDE BENCHMARK VIDEO</span>
            <span class="mono-caption">Original Google TV vs.Redesigned UI</span>
          </div>
          <video
            class="cs-benchmark-video"
            controls
            playsinline
            preload="metadata"
            poster="${project.thumbnail || ''}"
          >
            ${cs.videoSources.map((src) => `<source src="${src}" type="video/mp4" />`).join('')}
            Your browser does not support HTML5 video.
          </video>
        </div>
      `
            : '';

    csContent.innerHTML = `
    <aside class="cs-toc-aside" aria-label="Case study table of contents">
      <span class="eyebrow-label text-accent-blue">CASE STUDY INDEX</span>
      <a href="#cs-sec-overview" class="cs-toc-link">01. Executive Overview</a>
      <a href="#cs-sec-benchmarks" class="cs-toc-link">02. UX Benchmark Impact</a>
      <a href="#cs-sec-problem" class="cs-toc-link">03. Problem &amp; Friction Audit</a>
      <a href="#cs-sec-solutions" class="cs-toc-link">04. Architectural Solutions</a>
      <a href="#cs-sec-screens" class="cs-toc-link">05. Full 16:9 Screen Gallery</a>
    </aside>

    <div class="cs-main-article">
      <header id="cs-sec-overview" class="cs-hero-banner">
        <div class="bento-card-top">
          <span class="pill-badge ${project.badgeClass}">${project.categoryLabel}</span>
          <span class="mono-caption">${project.year}</span>
        </div>

        <h1 id="cs-title" class="heading-section">${project.title}</h1>
        <p class="body-copy">${cs.overview}</p>

        <div class="cs-meta-strip">
          <div>
            <span class="eyebrow-label text-muted">MY ROLE</span>
            <p class="caption-copy" style="color: var(--text-primary);">${cs.role}</p>
          </div>
          <div>
            <span class="eyebrow-label text-muted">TIMELINE</span>
            <p class="caption-copy tabular-nums" style="color: var(--text-primary);">${cs.timeline}</p>
          </div>
          <div>
            <span class="eyebrow-label text-muted">TARGET PLATFORM</span>
            <p class="caption-copy" style="color: var(--text-primary);">${cs.platform}</p>
          </div>
          <div>
            <span class="eyebrow-label text-muted">DELIVERABLES</span>
            <p class="caption-copy" style="color: var(--accent-mint);">8 Core Views · Interactive Proto</p>
          </div>
        </div>
      </header>

      <section id="cs-sec-benchmarks" class="cs-section-card" aria-labelledby="cs-bench-heading">
        <span class="eyebrow-label text-accent-mint">02 / QUANTIFIED UX BENCHMARKS</span>
        <h2 id="cs-bench-heading" class="heading-card">Measured Impact: Original Google TV vs. Redesign</h2>
        <p class="body-copy">
          Every layout decision was evaluated against physical D-Pad click counts, eye-tracking scan paths, and time-to-play metrics:
        </p>

        <div class="cs-table-wrap">
          <table class="cs-benchmark-table">
            <thead>
              <tr>
                <th>UX Metric</th>
                <th>Original Google TV</th>
                <th>My Redesigned Experience</th>
                <th>Net UX Impact</th>
              </tr>
            </thead>
            <tbody>
              ${cs.benchmarks
            .map(
                (row) => `
                  <tr>
                    <td><strong>${row.metric}</strong></td>
                    <td class="text-muted">${row.original}</td>
                    <td class="text-accent-blue"><strong>${row.redesign}</strong></td>
                    <td><span class="net-impact-badge">${row.impact}</span></td>
                  </tr>
                `
            )
            .join('')}
            </tbody>
          </table>
        </div>

        ${videoMarkup}
      </section>

      <section id="cs-sec-problem" class="cs-section-card" aria-labelledby="cs-prob-heading">
        <span class="eyebrow-label text-accent-yellow">03 / HEURISTIC AUDIT &amp; PROBLEM STATEMENT</span>
        <h2 id="cs-prob-heading" class="heading-card">Why the Current Living Room Experience Frustrates Users</h2>
        <ul class="exp-bullets">
          ${cs.problemPoints.map((pt) => `<li>${pt}</li>`).join('')}
        </ul>
      </section>

      <section id="cs-sec-solutions" class="cs-section-card" aria-labelledby="cs-sol-heading">
        <span class="eyebrow-label text-accent-purple">04 / DESIGN SYSTEM &amp; ARCHITECTURAL DECISIONS</span>
        <h2 id="cs-sol-heading" class="heading-card">How I Solved the 10-Foot Navigation Bottlenecks</h2>
        <div style="display: grid; gap: 16px;">
          ${cs.solutions
            .map(
                (sol) => `
              <div style="padding: 16px; background: var(--bg-canvas); border: 1px solid var(--border-subtle); border-radius: 12px;">
                <h3 class="heading-card-sm text-accent-blue" style="margin-bottom: 4px;">${sol.title}</h3>
                <p class="body-copy">${sol.body}</p>
              </div>
            `
            )
            .join('')}
        </div>
      </section>

      <section id="cs-sec-screens" class="cs-section-card" aria-labelledby="cs-gallery-heading">
        <span class="eyebrow-label text-accent-blue">05 / INTERFACE ARTIFACTS (FULL UNCROPPED 16:9 SCREENS)</span>
        <h2 id="cs-gallery-heading" class="heading-card">Complete High-Resolution Screen Architecture</h2>
        <div class="cs-screen-showcase">
          ${cs.screens
            .map(
                (scr) => `
              <figure class="cs-screen-card">
                <img src="${scr.url}" alt="${scr.title}" loading="lazy" />
                <figcaption style="padding: 4px;">
                  <strong class="heading-card-sm" style="display: block;">${scr.title}</strong>
                  <span class="caption-copy">${scr.caption}</span>
                </figcaption>
              </figure>
            `
            )
            .join('')}
        </div>
      </section>
    </div>
  `;

    homeView.hidden = true;
    csView.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (pushHash) {
        history.pushState({ caseStudy: projectId }, '', `#case-study/${projectId}`);
    }
}

function closeCaseStudyPage(pushHash = true) {
    const homeView = document.getElementById('main-content');
    const csView = document.getElementById('case-study-view');
    if (!homeView || !csView) return;

    csView.hidden = true;
    homeView.hidden = false;

    if (pushHash) {
        history.pushState({}, '', '#projects');
    }
}

function initCaseStudyRouting() {
    bindCaseStudyButtons();

    const closeBtn = document.getElementById('close-case-study-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => closeCaseStudyPage(true));
    }

    const brandHome = document.getElementById('nav-home-trigger');
    if (brandHome) {
        brandHome.addEventListener('click', () => {
            const csView = document.getElementById('case-study-view');
            if (csView && !csView.hidden) {
                closeCaseStudyPage(false);
            }
        });
    }

    document.querySelectorAll('.primary-nav .nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            const csView = document.getElementById('case-study-view');
            if (csView && !csView.hidden) {
                closeCaseStudyPage(false);
            }
        });
    });

    window.addEventListener('popstate', () => {
        handleHashCheck();
    });
    handleHashCheck();
}

function handleHashCheck() {
    const hash = window.location.hash;
    if (hash.startsWith('#case-study/')) {
        const id = hash.replace('#case-study/', '');
        openCaseStudyPage(id, false);
    } else {
        closeCaseStudyPage(false);
    }
}

/* ----------------------------------------------------------------------------
   6. FILTER TABS, CLIPBOARD COPY, & FORM VALIDATION
   ---------------------------------------------------------------------------- */
function initFilterTabs() {
    const stackTabs = document.querySelectorAll('[data-stack-filter]');
    stackTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            stackTabs.forEach((t) => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            renderStack(tab.getAttribute('data-stack-filter'));
        });
    });

    const projTabs = document.querySelectorAll('[data-proj-filter]');
    projTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            projTabs.forEach((t) => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            renderProjects(tab.getAttribute('data-proj-filter'), true);
        });
    });
}

function initClipboardCopy() {
    document.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', async () => {
            const value = btn.getAttribute('data-copy');
            try {
                await navigator.clipboard.writeText(value);
                const originalText = btn.textContent;
                btn.textContent = 'Copied ✓';
                showToast(`Copied "${value}" to clipboard`);
                setTimeout(() => {
                    btn.textContent = originalText;
                }, 1800);
            } catch {
                showToast(`Copy value: ${value}`);
            }
        });
    });
}

function showToast(message) {
    const region = document.getElementById('toast-region');
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = 'toast-pill';
    toast.textContent = message;
    region.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 2600);
}

function initContactFormValidation() {
    const form = document.getElementById('quick-contact-form');
    if (!form) return;

    const nameInput = document.getElementById('sender-name');
    const emailInput = document.getElementById('sender-email');
    const msgInput = document.getElementById('sender-msg');
    const submitBtn = document.getElementById('contact-submit-btn');
    const feedback = document.getElementById('form-status-feedback');

    const clearError = (input, errId) => {
        input.removeAttribute('aria-invalid');
        const errEl = document.getElementById(errId);
        if (errEl) errEl.textContent = '';
    };

    [
        [nameInput, 'name-error'],
        [emailInput, 'email-error'],
        [msgInput, 'msg-error']
    ].forEach(([inp, errId]) => {
        inp.addEventListener('input', () => clearError(inp, errId));
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;

        if (!nameInput.value.trim()) {
            nameInput.setAttribute('aria-invalid', 'true');
            document.getElementById('name-error').textContent =
                'Please enter your name or team.';
            valid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailInput.setAttribute('aria-invalid', 'true');
            document.getElementById('email-error').textContent =
                'Please enter a valid email address.';
            valid = false;
        }

        if (msgInput.value.trim().length < 10) {
            msgInput.setAttribute('aria-invalid', 'true');
            document.getElementById('msg-error').textContent =
                'Please include a brief note (at least 10 characters).';
            valid = false;
        }

        if (!valid) return;

        submitBtn.disabled = true;
        const label = submitBtn.querySelector('.btn-label');
        label.textContent = 'Preparing Dispatch...';

        setTimeout(() => {
            submitBtn.disabled = false;
            label.textContent = 'Dispatch Ready ✓';
            feedback.textContent =
                'Opening your mail client with pre-filled note to Sparsh...';
            showToast('✓ Message validated & ready!');

            const subject = encodeURIComponent(
                `Portfolio Inquiry from ${nameInput.value.trim()}`
            );
            const body = encodeURIComponent(
                `${msgInput.value.trim()}\n\n— ${nameInput.value.trim()} (${emailInput.value.trim()})`
            );
            window.location.href = `mailto:sparshparwani@gmail.com?subject=${subject}&body=${body}`;

            form.reset();
            setTimeout(() => {
                label.textContent = 'Send Dispatch to Sparsh';
            }, 2400);
        }, 450);
    });
}

/* ----------------------------------------------------------------------------
   7. QUICK JUMP MENU & SMOOTH SCROLLING / BACK TO TOP
   ---------------------------------------------------------------------------- */
function initCommandPalette() {
    const dialog = document.getElementById('cmd-dialog');
    const trigger = document.getElementById('cmd-palette-trigger');
    const closeBtn = document.getElementById('cmd-close-btn');
    const input = document.getElementById('cmd-input');
    const results = document.getElementById('cmd-results');

    if (!dialog || !trigger || !input || !results) return;

    const commands = [
        {
            label: 'Open Case Study: Google TV UI/UX Redesign',
            tag: 'Case Study',
            action: () => openCaseStudyPage('google-tv-redesign')
        },
        {
            label: 'Jump to: Selected Projects (#projects)',
            tag: 'Section',
            action: () => {
                closeCaseStudyPage(false);
                smoothScrollTo('#projects');
            }
        },
        {
            label: 'Jump to: My Tech Stack (#stack)',
            tag: 'Section',
            action: () => {
                closeCaseStudyPage(false);
                smoothScrollTo('#stack');
            }
        },
        {
            label: 'Jump to: Experience & Milestones (#experience)',
            tag: 'Section',
            action: () => {
                closeCaseStudyPage(false);
                smoothScrollTo('#experience');
            }
        },
        {
            label: 'Jump to: About Me (#about)',
            tag: 'Section',
            action: () => {
                closeCaseStudyPage(false);
                smoothScrollTo('#about');
            }
        },
        {
            label: 'Jump to: Contact & Resume Links (#contact)',
            tag: 'Section',
            action: () => {
                closeCaseStudyPage(false);
                smoothScrollTo('#contact');
            }
        },
        {
            label: 'Copy Email (sparshparwani@gmail.com)',
            tag: 'Action',
            action: () => {
                navigator.clipboard.writeText('sparshparwani@gmail.com');
                showToast('Copied email to clipboard');
            }
        },
        {
            label: 'Open Google Drive Resume',
            tag: 'External ↗',
            action: () =>
                window.open(
                    'https://drive.google.com/drive/folders/1osKAAUSJeGcAlZLXAcwaRn3xbSamkDyc',
                    '_blank'
                )
        }
    ];

    const renderCmdList = (query = '') => {
        const q = query.toLowerCase().trim();
        const matched = commands.filter(
            (c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q)
        );

        results.innerHTML = matched
            .map(
                (c, idx) => `
        <button type="button" class="cmd-item" role="option" data-cmd-idx="${idx}">
          <span>${c.label}</span>
          <span class="mono-caption">${c.tag}</span>
        </button>
      `
            )
            .join('');

        results.querySelectorAll('.cmd-item').forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                matched[idx].action();
                dialog.close();
            });
        });
    };

    trigger.addEventListener('click', () => {
        renderCmdList('');
        input.value = '';
        dialog.showModal();
        input.focus();
    });

    closeBtn.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) dialog.close();
    });

    input.addEventListener('input', () => renderCmdList(input.value));

    window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (dialog.open) {
                dialog.close();
            } else {
                renderCmdList('');
                input.value = '';
                dialog.showModal();
                input.focus();
            }
        } else if (e.key === 'Escape') {
            const csView = document.getElementById('case-study-view');
            if (!dialog.open && csView && !csView.hidden) {
                closeCaseStudyPage(true);
            }
        }
    });
}

function smoothScrollTo(targetSelector) {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    const headerOffset = 80;
    const elementPosition = target.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

    window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
    });
}

function initSmoothScrollAndBackToTop() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#' || href.startsWith('#case-study/')) return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                smoothScrollTo(href);
                history.pushState(null, '', href);
            }
        });
    });

    const backToTopBtn = document.getElementById('back-to-top-btn');
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}

/* ----------------------------------------------------------------------------
   8. CUSTOM WHITE CURSOR FOLLOWER & SCROLL REVEAL
   ---------------------------------------------------------------------------- */
function initCustomWhiteCursor() {
    const ring = document.getElementById('custom-cursor-ring');
    if (!ring || window.matchMedia('(pointer: coarse)').matches) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener(
        'mousemove',
        (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            const interactive = e.target.closest(
                'a, button, [role="button"], input, textarea, .pixel-sticker'
            );
            ring.classList.toggle('is-hovering', Boolean(interactive));
        },
        { passive: true }
    );

    const animateRing = () => {
        ringX += (mouseX - ringX) * 0.28;
        ringY += (mouseY - ringY) * 0.28;
        const sizeOffset = ring.classList.contains('is-hovering') ? 22 : 14;
        ring.style.transform = `translate3d(${ringX - sizeOffset}px, ${ringY - sizeOffset}px, 0)`;
        requestAnimationFrame(animateRing);
    };
    requestAnimationFrame(animateRing);
}

function initScrollReveal() {
    const sections = document.querySelectorAll('.reveal-section');
    if (!('IntersectionObserver' in window)) {
        sections.forEach((s) => s.classList.add('is-visible'));
        return;
    }

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
}