/**
 * ============================================================================
 * SPARSH PARWANI — PORTFOLIO DATA & INTERACTION ENGINE (app.js)
 * ============================================================================
 */

const PORTFOLIO_CONFIG = {
    showUpcomingProjects: false
};

/* ----------------------------------------------------------------------------
   1. TECH STACK DATA
   ---------------------------------------------------------------------------- */
const STACK_DATA = [
    {
        id: 'frontend',
        category: '01 Frontend & 3D Motion',
        badgeClass: 'badge-blue',
        groups: [
            {
                label: 'Core Frameworks',
                items: [
                    { name: 'React 19', color: '#46a7fe' },
                    { name: 'Next.js 15 (App Router)', color: '#ffffff' },
                    { name: 'TypeScript (Strict)', color: '#46a7fe' },
                    { name: 'JavaScript (ES6+)', color: '#fed02e' },
                    { name: 'HTML5 & Modern CSS', color: '#5ae5ba' }
                ]
            },
            {
                label: 'Styling & UI Primitives',
                items: [
                    { name: 'Tailwind CSS v4', color: '#46a7fe' },
                    { name: 'Radix UI', color: '#9686fe' },
                    { name: 'Shadcn / Base UI', color: '#ffffff' },
                    { name: 'CSS Grid & OKLCH', color: '#5ae5ba' }
                ]
            },
            {
                label: 'WebGL & Compositor Motion',
                items: [
                    { name: 'Three.js', color: '#fed02e' },
                    { name: 'React Three Fiber', color: '#46a7fe' },
                    { name: 'WebGL2 / GLSL Shaders', color: '#5ae5ba' },
                    { name: 'Framer Motion (LazyMotion)', color: '#9686fe' }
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
                    { name: '1:1 Design-to-Code', color: '#9686fe' },
                    { name: 'Auto-Layout & Variables', color: '#46a7fe' },
                    { name: '3-Tier Design Tokens', color: '#5ae5ba' }
                ]
            },
            {
                label: 'Product & Spatial UX',
                items: [
                    { name: 'Heuristic UX Audits', color: '#5ae5ba' },
                    { name: 'Interactive Prototyping', color: '#9686fe' },
                    { name: '10-Foot Spatial TV UI', color: '#fed02e' },
                    { name: 'Responsive Multi-Device UX', color: '#46a7fe' }
                ]
            },
            {
                label: 'Accessibility & Ergonomics',
                items: [
                    { name: 'WCAG 2.2 AA Contrast', color: '#5ae5ba' },
                    { name: 'Keyboard & Touch Systems', color: '#fed02e' },
                    { name: 'Zero-Shift Micro-Interactions', color: '#46a7fe' }
                ]
            }
        ]
    },
    {
        id: 'architecture',
        category: '03 Architecture, APIs & QA',
        badgeClass: 'badge-mint',
        groups: [
            {
                label: 'State, Validation & Data',
                items: [
                    { name: 'Zustand', color: '#fed02e' },
                    { name: 'Zod Schema Validation', color: '#46a7fe' },
                    { name: 'Node.js (REST APIs)', color: '#5ae5ba' },
                    { name: 'OpenTelemetry (OTLP)', color: '#9686fe' }
                ]
            },
            {
                label: 'Delivery & Performance QA',
                items: [
                    { name: 'Git & GitHub Actions CI', color: '#ffffff' },
                    { name: 'Vercel Deployment', color: '#46a7fe' },
                    { name: 'Core Web Vitals / Lighthouse', color: '#5ae5ba' },
                    { name: 'Real-Device GPU & Touch QA', color: '#fed02e' }
                ]
            }
        ]
    }
];

/* ----------------------------------------------------------------------------
   2. EXPERIENCE & LEADERSHIP DATA
   ---------------------------------------------------------------------------- */
const EXPERIENCE_DATA = [
    {
        period: '2026 - Present',
        role: 'Core Member — UI/UX & Frontend Development',
        organization: 'Nexverse (IITM)',
        location: 'New Delhi, India',
        badge: 'LEADERSHIP · WEB DEV',
        description:
            'Designed and deployed <strong>3 responsive event webpages</strong> supporting <strong>2 campus hackathons</strong> and technical initiatives serving <strong>500+ participants</strong>, owning end-to-end delivery from Figma wireframes to live web builds.'
    },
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
   3. PROJECTS DATA (Both Full-Width Horizontal Cards)
   ---------------------------------------------------------------------------- */
const PROJECTS_DATA = [
    {
        id: 'spanrail',
        visible: true,
        featured: true,
        status: 'shipped',
        category: 'frontend',
        categoryLabel: 'FLAGSHIP · NEXT.JS 15 + WEBGL2',
        badgeClass: 'badge-mint',
        year: '2026',
        title: 'Spanrail — AI Agent Observability & Inline Guardrail Platform',
        shortSummary:
            'Product-as-hero B2B SaaS platform coupling an interactive trace-simulation sandbox to a real-time 3D NeuralBrain mesh, custom WebGL2 RGBA16F shader background, WCAG 2.2 AA dark system, and dedicated Phone/Tablet/Desktop layouts.',
        thumbnail: 'assets/spanrail-hero.jpg',
        thumbContain: false,
        metrics: [
            { value: '0.4s / 1.0s', label: 'Desktop / Mobile LCP · 0.002–0.008 CLS' },
            { value: '0 alloc/f', label: 'WebGL2 RGBA16F · >= 4.65:1 WCAG AA' }
        ],
        tags: ['Next.js 15', 'React 19', 'TypeScript', 'WebGL2 / R3F', 'Tailwind v4', 'WCAG 2.2 AA'],
        links: {
            live: 'https://spanrail.vercel.app/',
            github: 'https://github.com/Sparsh-Parwani/spanrail',
            docs: 'https://spanrail.vercel.app/docs',
            security: 'https://spanrail.vercel.app/security',
            psiDesktop: 'https://pagespeed.web.dev/analysis/https-spanrail-vercel-app/f2yin0lnfqm8ljv08zmeg5?form_factor=desktop',
            psiMobile: 'https://pagespeed.web.dev/analysis/https-spanrail-vercel-app/f2yin0lnfqm8ljv08zmeg5?form_factor=mobile'
        }
    },
    {
        id: 'google-tv-redesign',
        visible: true,
        featured: true,
        status: 'shipped',
        category: 'ui-ux',
        categoryLabel: 'UI/UX CASE STUDY · 10-FOOT TV',
        badgeClass: 'badge-yellow',
        year: '2026',
        title: 'Google TV UI/UX Redesign: Architecting a Frictionless 10-Foot UI',
        shortSummary:
            'A structural UI/UX overhaul of the Google TV living-room interface built in Figma Auto-Layout and Variables to cut D-Pad navigation friction and mitigate banner blindness.',
        thumbnail:
            'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/1.%20Nav%20bar.jpg',
        thumbContain: true,
        metrics: [
            { value: '67% Fewer', label: 'D-Pad Inputs to Quick Settings (6 -> 2)' },
            { value: '2–3 Inputs', label: 'Continue Watching & Your Apps Access' }
        ],
        tags: ['Figma Auto-Layout', 'Figma Variables', '10-Foot UI', 'Heuristic UX Audit', 'Interactive Prototype'],
        links: {
            prototype:
                'https://www.figma.com/proto/DwX65z4gUoeqI5y94FIA4v/Google-TV-Redesign?node-id=406-2070&p=f&viewport=423%2C338%2C0.02&t=fZFaSoUdxhalYRFh-1&scaling=scale-down-width&content-scaling=fixed&page-id=0%3A1',
            figmaCommunity:
                'https://www.figma.com/community/file/1692822853098022339/google-tv-redesign',
            github: 'https://github.com/Sparsh-Parwani/google-tv-redesign'
        },
        caseStudy: {
            role: 'Lead UI/UX Designer & Product Architect',
            timeline: '2026 · Structural Case Study',
            platform: 'Smart TV / 10-Foot D-Pad Interface',
            deliverables: '8 Core 16:9 Views · Interactive Prototype',
            overview:
                'Designing for a television ("10-foot UI") differs fundamentally from mobile or web. Viewers navigate strictly on an X/Y axis using a physical D-Pad remote from ten feet away in a low-light living room. The stock Google TV home screen suffers from horizontal nav bloat, buried daily utility rows, and isolated promotional rows that trigger banner blindness.',
            videoLabel: 'SIDE-BY-SIDE PROTOTYPE WALKTHROUGH',
            videoCaption: 'Original Google TV vs. Redesigned 10-Foot Navigation',
            videoSources: [
                'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Assets/GITR.mp4',
                'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Assets/GTIR.low.mb.mp4'
            ],
            problemPoints: [
                '<strong>Horizontal Navigation Bloat:</strong> Reaching <strong>Quick Settings</strong> at the far right of the top bar requires <strong>6 sequential right-clicks</strong> across heavy top-level tabs.',
                '<strong>Buried Utility Rows:</strong> High-frequency daily actions like <strong>Continue Watching</strong> and <strong>Your Apps</strong> sit below promotional hero banners, requiring extra vertical traversal.',
                '<strong>Sponsored Banner Blindness:</strong> Isolated promotional rows are routinely skipped by viewers, hurting both discovery flow and platform monetization.',
                '<strong>Missing Focus-State Metadata:</strong> Media cards force viewers to open full detail pages just to check ratings, runtime, release year, or genre.'
            ],
            benchmarks: [
                {
                    metric: 'Task 1: Reach Quick Settings (Top Nav)',
                    original: '6 D-Pad right inputs across top tabs',
                    redesign: '2 D-Pad inputs across 4 core utilities',
                    impact: '67% Fewer Inputs (6 -> 2)'
                },
                {
                    metric: 'Task 2: Reach Continue Watching & Your Apps',
                    original: '4+ D-Pad inputs past promo banners',
                    redesign: '2–3 D-Pad inputs directly below hero',
                    impact: 'Immediate Above-Fold Access'
                },
                {
                    metric: 'Sponsored Content & Metadata',
                    original: 'Isolated ad rows + bare poster tiles',
                    redesign: 'Native sponsored cards + focus-state ratings & runtime',
                    impact: 'Mitigates Banner Blindness'
                }
            ],
            solutions: [
                {
                    title: '01. Consolidated Top Navigation Bar (6 -> 2 D-Pad Inputs)',
                    body: 'Reduced top-bar chrome to 4 core utilities (Search, Home, Ambient, Quick Settings) so viewers jump directly to settings in 2 directional clicks.'
                },
                {
                    title: '02. Elevated Continue Watching & Your Apps Priority',
                    body: 'Positioned the two highest-frequency daily rows directly underneath the hero banner so returning viewers resume playback within 2–3 clicks.'
                },
                {
                    title: '03. Native Sponsored Cards & Focus-State Metadata',
                    body: 'Blended promoted titles natively into organic discovery rows to mitigate banner blindness, and surfaced ratings, runtime, and genre pills on card focus.'
                }
            ],
            screens: [
                { title: '1. Consolidated Navigation Bar', caption: '4-utility top navigation reducing Quick Settings traversal from 6 D-Pad inputs to 2.', url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/1.%20Nav%20bar.jpg' },
                { title: '2. Native Sponsored Content Integration', caption: 'Mitigates banner blindness by integrating promoted titles inside organic discovery rows.', url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/2.%20Sponsored.jpg' },
                { title: '3. Elevated Continue Watching Row', caption: 'Immediate playback resumption with progress indicators and episode context.', url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/3.%20cont%20watching.jpg' },
                { title: '4. Quick-Access Your Apps Strip', caption: 'High-contrast launcher row elevated for fast daily streaming access.', url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/4.%20Your%20apps.png' },
                { title: '5. Top Movies For You — Focus-State Metadata', caption: 'Instant ratings, release year, and genre pills on focus without leaving Home.', url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/5.%20Top%20movies%20for%20you.jpg' },
                { title: '6. Top Shows For You', caption: 'Structured episodic discovery with crisp typographic hierarchy.', url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/6.%20Top%20shows%20for%20you.jpg' },
                { title: '7. Browse by Genre Matrix', caption: 'Scannable spatial genre tiles calibrated for fast D-Pad traversal.', url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/7.%20Browse%20by%20genre.jpg' },
                { title: '8. Seasonal & Curated Collections', caption: 'Editorial collection rows balancing visual impact and living-room legibility.', url: 'https://raw.githubusercontent.com/Sparsh-Parwani/google-tv-redesign/main/Screens/8.%20Pride%20month%20celebration.jpg' }
            ]
        }
    }
];

/* ----------------------------------------------------------------------------
   4. DEDICATED README-INSPIRED SPANRAIL CASE STUDY BUILDER
   ---------------------------------------------------------------------------- */
function buildSpanrailCaseStudyHtml(project) {
    const links = project.links;
    const scorecard = [
        {
            pillar: 'CI & Strict Type Safety',
            result: '13/13 routes · 0 TS errors (strict) · 0 lint warnings',
            proof: 'GitHub Actions CI (tsc --noEmit + next build)'
        },
        {
            pillar: 'Route JS Footprint',
            result: '59.9 kB home (216 kB FLJS) · 1.28 kB /docs · 192 B static RSC · 136 B /404, robots, sitemap',
            proof: 'Server Component shells + post-LCP WebGL2/R3F & async LazyMotion'
        },
        {
            pillar: 'WCAG 2.2 AA & Keyboard',
            result: '>= 4.65:1 floor (18.01:1 primary · 7.26:1 secondary) · SC 2.1.4 Alt shortcuts · SC 2.4.11 scroll padding',
            proof: 'Computed contrast matrix from src/app/globals.css + PageShellEffects.tsx'
        },
        {
            pillar: 'WebGL2 / 3D Frame Hygiene',
            result: '0 per-frame heap allocs · max 1 context <768px (dpr <= 1.25) · software-WebGL & Brave safe',
            proof: 'GhostFibers.tsx (failIfMajorPerformanceCaveat + pure-JS hex) & NeuralBrain.tsx'
        },
        {
            pillar: 'Zero-CLS & Real-Device QA',
            result: '0.002 desktop / 0.008 mobile CLS · 0px button-swap shift · 44px touch targets (pointer: fine)',
            proof: 'Verified on OnePlus 12R (~3x AMOLED), 820x1180 tablet & 1920x1080 Intel Iris Xe'
        }
    ];

    const compatMatrix = [
        {
            area: 'Navigation, Docks & Toasts',
            phone: '56px bar + backdrop drawer (overscroll-contain); MobileBottomDock hides over #pricing & #demo; top-center toasts',
            tablet: 'Balanced 1fr_auto_1fr nav (px-3 links) + 44px touch targets via @media (pointer: fine)',
            desktop: 'Centered 1fr_auto_1fr nav + bottom-right toasts + Alt+M / Alt+1/2 shortcuts'
        },
        {
            area: 'WebGL & 3D Budget',
            phone: 'Max 1 WebGL context (GhostFibers skipped <768px), NeuralBrain dpr <= 1.25, 128x128 mipmap sprites & onPointerCancel',
            tablet: 'Dual-layer (GhostFibers + NeuralBrain, dpr <= 1.5)',
            desktop: 'Dual-layer native VSync + hardware GPU guard (failIfMajorPerformanceCaveat: true)'
        },
        {
            area: 'Capabilities & Code',
            phone: '2x2 all-visible selector + vertical <Pipeline> + code-header zero-shift Copy (grid-area: 1/1)',
            tablet: '2x2 all-visible selector + horizontal <Pipeline> + zero-shift Copy',
            desktop: '5/7 vertical hairline index + interactive showcase stage'
        },
        {
            area: 'Comparison & Stats',
            phone: 'Stacked vertical metric cards (PairedBars) + 2x3 tap-to-toggle StatsBand (@media (hover: hover) gated)',
            tablet: 'Full-fit horizontal PairedBars ledger + 2x3 StatsBand',
            desktop: 'Full 3-column PairedBars ledger + 3x2 StatsBand with hover/focus swap'
        },
        {
            area: 'Typography & Forms',
            phone: 'Modular mobile scale (13.5–14px leads, 12.5px cards, 11.5–12px muted AA); >=16px inputs; scroll-padding-bottom: 92px',
            tablet: 'Mid-tier scale (14px leads, 13px cards, 12px helpers)',
            desktop: 'Full editorial scale (16–17px leads, 14.5px cards, 12.5–13px helpers)'
        }
    ];

    const tokens = [
        { name: 'Canvas', hex: '#050b0f' },
        { name: 'Surface', hex: '#0c161c' },
        { name: 'Subtle', hex: '#14232b' },
        { name: 'Brand Ocean', hex: '#2ea8d1' },
        { name: 'Spark Amber', hex: '#f2994a' },
        { name: 'Pass Sage', hex: '#82d96e' },
        { name: 'Warn Crimson', hex: '#eb6a6a' },
        { name: 'Primary Ink', hex: '#f0f5f7' }
    ];

    return `
    <aside class="cs-toc-aside" aria-label="Spanrail case study index">
      <span class="eyebrow-label text-accent-blue">CASE STUDY INDEX</span>
      <a href="#cs-sec-overview" class="cs-toc-link">01. Live 60fps Walkthrough</a>
      <a href="#cs-sec-proof" class="cs-toc-link">02. Verified Proof &amp; Numbers</a>
      <a href="#cs-sec-desktop" class="cs-toc-link">03. Desktop Design Craft</a>
      <a href="#cs-sec-mobile" class="cs-toc-link">04. Mobile-Native UX (OnePlus 12R)</a>
      <a href="#cs-sec-arch" class="cs-toc-link">05. Dual-Layer Architecture</a>
    </aside>

    <div class="cs-main-article">
      <!-- 01. HERO + 1080P 60FPS WALKTHROUGH -->
      <header id="cs-sec-overview" class="cs-hero-banner">
        <div class="bento-card-top">
          <span class="pill-badge badge-mint">${project.categoryLabel}</span>
          <span class="mono-caption">2026</span>
        </div>

        <h1 id="cs-title" class="heading-section">Spanrail — Interactive AI Agent Observability &amp; Inline Guardrails</h1>
        <p class="body-copy">
          Dual-layer WebGL2 + React Three Fiber spatial stage, deterministic product-as-hero trace sandboxes, WCAG 2.2 AA dark design system, and dedicated Phone / Tablet / Desktop UX architectures built with Next.js 15, React 19, and strict TypeScript.
        </p>

        <div class="cs-quick-links-bar">
          <a href="${links.live}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Site ↗</a>
          <a href="${links.docs}" target="_blank" rel="noopener noreferrer" class="btn btn-surface btn-sm">Quickstart Docs ↗</a>
          <a href="${links.security}" target="_blank" rel="noopener noreferrer" class="btn btn-surface btn-sm">Security &amp; VPC ↗</a>
          <a href="${links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">GitHub Repo ↗</a>
        </div>

        <div class="cs-video-showcase-wrap">
          <div class="cs-video-header">
            <span class="pill-badge badge-blue">8.5s LIVE WALKTHROUGH · 1080P 60FPS</span>
            <span class="mono-caption">Frame-0 load · Guardrail toggles · 3D NeuralBrain coupling</span>
          </div>
          <video
            class="cs-benchmark-video"
            controls
            playsinline
            muted
            loop
            preload="metadata"
            poster="assets/spanrail-hero.jpg"
          >
            <source src="assets/spanrail-demo.mp4" type="video/mp4" />
            Your browser does not support HTML5 video.
          </video>
          <p class="cs-video-caption">
            Toggling Semantic Cache, Inline PII Redaction, and Loop Breaker shifts the 3D <code>NeuralBrain</code> vertex physics &amp; color state while collapsing GPU waterfall bars (<code>2,840ms -&gt; 780ms</code> · <code>$0.048 -&gt; $0.014</code>).
          </p>
        </div>

        <div class="cs-meta-strip">
          <div>
            <span class="eyebrow-label text-muted">ROLE</span>
            <p class="caption-copy" style="color: var(--text-primary);">Frontend Design Engineer</p>
          </div>
          <div>
            <span class="eyebrow-label text-muted">CORE STACK</span>
            <p class="caption-copy" style="color: var(--text-primary);">Next.js 15 · React 19 · WebGL2 · R3F</p>
          </div>
          <div>
            <span class="eyebrow-label text-muted">REAL-DEVICE QA</span>
            <p class="caption-copy" style="color: var(--text-primary);">OnePlus 12R · Tablet · Iris Xe · Brave</p>
          </div>
          <div>
            <span class="eyebrow-label text-muted">ROUTES &amp; CI</span>
            <p class="caption-copy" style="color: var(--accent-mint);">13 Routes · GitHub Actions CI</p>
          </div>
        </div>
      </header>

      <!-- 02. VERIFIED PERFORMANCE, ACCESSIBILITY & ENGINEERING PROOF -->
      <section id="cs-sec-proof" class="cs-section-card" aria-labelledby="cs-proof-heading">
        <span class="eyebrow-label text-accent-mint">02 / VERIFIED PERFORMANCE, ACCESSIBILITY &amp; PROOF</span>
        <h2 id="cs-proof-heading" class="heading-card">Production PageSpeed Proof &amp; Engineering Scorecard</h2>
        <p class="body-copy">
          Every figure below comes directly from the live Vercel deployment (<code>spanrail.vercel.app</code>), real <code>next build</code> output, and mathematical contrast verification — click either PageSpeed screenshot to inspect Google’s archived report directly.
        </p>

        <div class="cs-screen-grid-2">
          <figure class="cs-screen-card is-proof-shot">
            <a href="${links.psiDesktop}" target="_blank" rel="noopener noreferrer">
              <img src="https://raw.githubusercontent.com/Sparsh-Parwani/spanrail/main/docs/media/lighthouse-desktop.png" alt="PageSpeed Insights Desktop report for Spanrail" loading="lazy" />
            </a>
            <figcaption style="padding: 4px;">
              <strong class="heading-card-sm" style="display: block;">PageSpeed Insights — Desktop</strong>
              <span class="caption-copy">0.4s LCP · 0.002 CLS · <a href="${links.psiDesktop}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-blue);">Open live Desktop audit ↗</a></span>
            </figcaption>
          </figure>

          <figure class="cs-screen-card is-proof-shot">
            <a href="${links.psiMobile}" target="_blank" rel="noopener noreferrer">
              <img src="https://raw.githubusercontent.com/Sparsh-Parwani/spanrail/main/docs/media/lighthouse-mobile.png" alt="PageSpeed Insights Mobile report for Spanrail" loading="lazy" />
            </a>
            <figcaption style="padding: 4px;">
              <strong class="heading-card-sm" style="display: block;">PageSpeed Insights — Mobile</strong>
              <span class="caption-copy">1.0s LCP · 0.008 CLS · <a href="${links.psiMobile}" target="_blank" rel="noopener noreferrer" style="color: var(--accent-blue);">Open live Mobile audit ↗</a></span>
            </figcaption>
          </figure>
        </div>

        <div class="cs-table-wrap">
          <table class="cs-benchmark-table">
            <thead>
              <tr>
                <th>Engineering Pillar</th>
                <th>Verified Result</th>
                <th>Verifiable Proof</th>
              </tr>
            </thead>
            <tbody>
              ${scorecard
            .map(
                (row) => `
                <tr>
                  <td><strong>${row.pillar}</strong></td>
                  <td class="text-accent-blue"><strong>${row.result}</strong></td>
                  <td class="text-muted">${row.proof}</td>
                </tr>
              `
            )
            .join('')}
            </tbody>
          </table>
        </div>

        <div class="cs-mobile-benchmarks">
          ${scorecard
            .map(
                (row) => `
              <div class="cs-mob-bench-card">
                <strong style="color: var(--text-primary); font-size: 0.9rem;">${row.pillar}</strong>
                <strong class="text-accent-blue" style="font-size: 0.82rem;">${row.result}</strong>
                <span class="text-muted" style="font-size: 0.78rem;">${row.proof}</span>
              </div>
            `
            )
            .join('')}
        </div>

        <details class="cs-proof-drawer">
          <summary>Proof 1 — Production Build Manifest (Next.js 15.5.29 · 13/13 Routes)</summary>
          <pre class="cs-code-terminal"> ✓ Compiled successfully in 5.4s
 ✓ Linting and checking validity of types
 ✓ Collecting page data
 ✓ Generating static pages (13/13)

Route (app)                                 Size  First Load JS
┌ ○ /                                    59.9 kB         216 kB
├ ○ /_not-found                            136 B         103 kB
├ ƒ /api/demo-booking                      136 B         103 kB
├ ○ /docs                                1.28 kB         157 kB
├ ○ /icon.svg                                0 B            0 B
├ ○ /opengraph-image                       136 B         103 kB
├ ○ /privacy                               192 B         146 kB
├ ○ /robots.txt                            136 B         103 kB
├ ○ /security                              192 B         146 kB
├ ○ /sitemap.xml                           136 B         103 kB
└ ○ /terms                                 192 B         146 kB
+ First Load JS shared by all             103 kB</pre>
        </details>

        <details class="cs-proof-drawer">
          <summary>Proof 2 — Computed WCAG 2.2 Contrast Matrix (src/app/globals.css)</summary>
          <div style="overflow-x: auto;">
            <table class="cs-benchmark-table">
              <thead>
                <tr>
                  <th>Ink Token</th>
                  <th>Hex</th>
                  <th>On Canvas (#050b0f)</th>
                  <th>On Surface (#0c161c)</th>
                  <th>On Subtle (#14232b)</th>
                  <th>Grade</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>--ink-primary</strong></td>
                  <td class="mono-caption"><span class="cs-token-dot" style="display:inline-block;vertical-align:middle;margin-right:6px;background:#f0f5f7;"></span>#f0f5f7</td>
                  <td><strong>18.01:1</strong></td>
                  <td><strong>16.66:1</strong></td>
                  <td><strong>14.64:1</strong></td>
                  <td><span class="net-impact-badge">AAA</span></td>
                </tr>
                <tr>
                  <td><strong>--ink-secondary</strong></td>
                  <td class="mono-caption"><span class="cs-token-dot" style="display:inline-block;vertical-align:middle;margin-right:6px;background:#93a6b1;"></span>#93a6b1</td>
                  <td><strong>7.85:1</strong></td>
                  <td><strong>7.26:1</strong></td>
                  <td><strong>6.38:1</strong></td>
                  <td><span class="net-impact-badge">AAA / AA+</span></td>
                </tr>
                <tr>
                  <td><strong>--ink-muted</strong></td>
                  <td class="mono-caption"><span class="cs-token-dot" style="display:inline-block;vertical-align:middle;margin-right:6px;background:#788d99;"></span>#788d99</td>
                  <td><strong>5.72:1</strong></td>
                  <td><strong>5.29:1</strong></td>
                  <td><strong>4.65:1</strong></td>
                  <td><span class="net-impact-badge">AA (&gt;=4.5:1)</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </details>
      </section>

      <!-- 03. DESKTOP DESIGN CRAFT & INTERACTIVE UX -->
      <section id="cs-sec-desktop" class="cs-section-card" aria-labelledby="cs-desk-heading">
        <span class="eyebrow-label text-accent-purple">03 / DESIGN CRAFT &amp; INTERACTIVE PRODUCT UX (1440×900)</span>
        <h2 id="cs-desk-heading" class="heading-card">Perceptual Dark System &amp; Reconciled Telemetry Interfaces</h2>

        <div class="cs-screen-grid-2">
          <figure class="cs-screen-card">
            <img src="https://raw.githubusercontent.com/Sparsh-Parwani/spanrail/main/docs/media/desktop-capabilities.png" alt="Spanrail desktop capabilities showcase" loading="lazy" />
            <figcaption style="padding: 4px;">
              <strong class="heading-card-sm" style="display: block;">Editorial Hairline Index &amp; Interactive Stage</strong>
              <span class="caption-copy">Policy-wired 1.4ms router pipeline, SDK tabs with zero-shift Copy, Prompt v14/v15 diff, and 6-provider spend ledger.</span>
            </figcaption>
          </figure>

          <figure class="cs-screen-card">
            <img src="https://raw.githubusercontent.com/Sparsh-Parwani/spanrail/main/docs/media/desktop-pricing.png" alt="Spanrail desktop usage pricing calculator" loading="lazy" />
            <figcaption style="padding: 4px;">
              <strong class="heading-card-sm" style="display: block;">Reconciled Pricing &amp; Telemetry Ledger</strong>
              <span class="caption-copy">SSR-accurate $119/mo default, UTM-preserving URL sync on interaction only, and reconciled $275/mo vs $4,850/mo 10M trace math.</span>
            </figcaption>
          </figure>
        </div>

        <div class="cs-token-strip" aria-label="Spanrail color tokens">
          ${tokens
            .map(
                (t) => `
              <span class="cs-token-pill">
                <span class="cs-token-dot" style="background: ${t.hex};"></span>
                <span>${t.name} · ${t.hex}</span>
              </span>
            `
            )
            .join('')}
        </div>

        <ul class="cs-craft-list">
          <li><strong>Perceptual Dark Design System:</strong> 3-tier token architecture with opaque occlusion-friendly cards over WebGL, 1px hairline borders, and self-hosted variable fonts (Plus Jakarta Sans + JetBrains Mono with <code>tabular-nums</code>).</li>
          <li><strong>Product-as-Hero Interaction Coupling:</strong> Instant Frame-0 <code>opacity: 1</code> Hero. Flipping guardrails simultaneously updates simulated latency, run cost, GPU <code>x</code>+<code>scaleX</code> waterfall bars, JSON redaction highlights, opt-in Web Audio cues (<code>Alt+M</code>), and 3D <code>NeuralBrain</code> vertex physics.</li>
          <li><strong>Compositor-Only Motion Discipline:</strong> Async <code>&lt;LazyMotion features={domMax} strict&gt;</code>, zero <code>width</code>/<code>left</code> layout animations, zero <code>backdrop-filter: blur()</code> over animating WebGL, pure CSS infinite marquee, and <code>frameloop="demand"</code> for <code>prefers-reduced-motion</code>.</li>
        </ul>
      </section>

      <!-- 04. MULTI-DEVICE COMPATIBILITY & ONEPLUS 12R MOBILE-NATIVE UX -->
      <section id="cs-sec-mobile" class="cs-section-card" aria-labelledby="cs-mob-heading">
        <span class="eyebrow-label text-accent-yellow">04 / MULTI-DEVICE COMPATIBILITY &amp; MOBILE-NATIVE UX</span>
        <h2 id="cs-mob-heading" class="heading-card">Dedicated Phone, Tablet &amp; Desktop Interaction Architectures</h2>
        <p class="body-copy">
          Instead of shrinking desktop grids onto phones, every interactive widget swaps to a native touch architecture across Phone (<code>320–767px</code>, verified on OnePlus 12R), Tablet (<code>768–1023px</code>, <code>820×1180</code>), and Desktop (<code>&gt;=1024px</code>).
        </p>

        <div class="cs-screen-grid-3">
          <figure class="cs-screen-card is-mobile-shot">
            <img src="https://raw.githubusercontent.com/Sparsh-Parwani/spanrail/main/docs/media/mobile-capabilities.jpeg" alt="OnePlus 12R screenshot of 2x2 capability selector and vertical pipeline" loading="lazy" />
            <figcaption style="padding: 4px;">
              <strong class="heading-card-sm" style="display: block;">2×2 Selector + Vertical Pipeline</strong>
              <span class="caption-copy">All 4 capabilities visible with zero horizontal swipe; 4-step pipeline stacks vertically without truncating labels.</span>
            </figcaption>
          </figure>

          <figure class="cs-screen-card is-mobile-shot">
            <img src="https://raw.githubusercontent.com/Sparsh-Parwani/spanrail/main/docs/media/mobile-compare.jpeg" alt="OnePlus 12R screenshot of stacked vertical comparison metric cards" loading="lazy" />
            <figcaption style="padding: 4px;">
              <strong class="heading-card-sm" style="display: block;">Stacked Metric Cards</strong>
              <span class="caption-copy">Replaces the desktop bar-graph table so every metric and delta reads at 100% width with zero sideways scrolling.</span>
            </figcaption>
          </figure>

          <figure class="cs-screen-card is-mobile-shot">
            <img src="https://raw.githubusercontent.com/Sparsh-Parwani/spanrail/main/docs/media/mobile-pricing.jpeg" alt="OnePlus 12R screenshot of 3-column stacked retention selector and seat stepper" loading="lazy" />
            <figcaption style="padding: 4px;">
              <strong class="heading-card-sm" style="display: block;">Thumb-Ergonomic Pricing</strong>
              <span class="caption-copy">3-column stacked-sublabel retention (365 days +35% fits down to 320px) + locked 44px seat stepper bar.</span>
            </figcaption>
          </figure>
        </div>

        <div class="cs-table-wrap">
          <table class="cs-benchmark-table cs-matrix-table">
            <thead>
              <tr>
                <th>Component</th>
                <th>Phone (320–767px · OnePlus 12R)</th>
                <th>Tablet (768–1023px · 820×1180)</th>
                <th>Desktop (&gt;= 1024px)</th>
              </tr>
            </thead>
            <tbody>
              ${compatMatrix
            .map(
                (r) => `
                <tr>
                  <td><strong>${r.area}</strong></td>
                  <td>${r.phone}</td>
                  <td class="text-muted">${r.tablet}</td>
                  <td class="text-muted">${r.desktop}</td>
                </tr>
              `
            )
            .join('')}
            </tbody>
          </table>
        </div>

        <div class="cs-mobile-benchmarks">
          ${compatMatrix
            .map(
                (r) => `
              <div class="cs-mob-bench-card">
                <strong style="color: var(--text-primary); font-size: 0.9rem;">${r.area}</strong>
                <span style="font-size: 0.8rem; color: var(--accent-blue);"><strong>Phone:</strong> ${r.phone}</span>
                <span style="font-size: 0.78rem; color: var(--text-muted);"><strong>Tablet:</strong> ${r.tablet}</span>
                <span style="font-size: 0.78rem; color: var(--text-muted);"><strong>Desktop:</strong> ${r.desktop}</span>
              </div>
            `
            )
            .join('')}
        </div>
      </section>

      <!-- 05. SYSTEM & DUAL-LAYER RENDERING ARCHITECTURE -->
      <section id="cs-sec-arch" class="cs-section-card" aria-labelledby="cs-arch-heading">
        <span class="eyebrow-label text-accent-blue">05 / SYSTEM &amp; DUAL-LAYER RENDERING ARCHITECTURE</span>
        <h2 id="cs-arch-heading" class="heading-card">WebGL2 / R3F Pipeline, Production Routes &amp; Real-World Fixes</h2>

        <div class="cs-arch-frame">
          <img src="https://raw.githubusercontent.com/Sparsh-Parwani/spanrail/main/docs/assets/arch-dark.svg" alt="Spanrail dual-layer WebGL2 and Next.js 15 rendering architecture diagram" loading="lazy" />
        </div>

        <ul class="exp-bullets">
          <li><strong>Software-WebGL Protection:</strong> Passing <code>failIfMajorPerformanceCaveat: true</code> on <code>GhostFibers.tsx</code> eliminated a 32-second SwiftShader CPU main-thread stall on headless PageSpeed VMs while keeping HDR bloom at native VSync on real GPUs.</li>
          <li><strong>Brave Privacy-Browser Hardening:</strong> Replaced a 2D canvas <code>getImageData()</code> color probe (zeroed by Brave Shields) with a pure-JS hex parser and combined <code>hardwareConcurrency</code> with <code>deviceMemory &lt;= 2</code> so Brave’s spoofed 2-core farbling never hides desktop shaders.</li>
          <li><strong>Audit-Driven Accessibility &amp; CSS Fixes:</strong> Resolved 33 inline-<code>style</code> hover specificity clashes site-wide, refactored <code>StatsBand</code> to semantic <code>&lt;ul&gt;/&lt;li&gt;/&lt;button&gt;</code>, upgraded shortcuts to modifier-gated <code>Alt+M / Alt+1/2</code> (WCAG SC 2.1.4), and shipped branded <code>404</code>, <code>robots.txt</code>, and <code>sitemap.xml</code>.</li>
          <li><strong>Live Server API:</strong> <code>POST /api/demo-booking</code> runs Zod schema validation, signs a deterministic SHA-256 booking reference, and generates downloadable <code>spanrail.otel.ts</code> OpenTelemetry instrumentation configs.</li>
        </ul>

        <p class="cs-scope-callout">
          <strong>Project scope:</strong> Flagship Front-End Design Engineering case study. Telemetry traces and cost comparisons in the UI are deterministically modeled; <code>POST /api/demo-booking</code> runs live Zod validation and generates downloadable OTel starter configs ready for CRM/webhook handoff.
        </p>
      </section>
    </div>
  `;
}

/* ----------------------------------------------------------------------------
   5. STANDARD CASE STUDY BUILDER (Google TV)
   ---------------------------------------------------------------------------- */
function buildStandardCaseStudyHtml(project) {
    const cs = project.caseStudy;
    const videoMarkup =
        cs.videoSources && cs.videoSources.length > 0
            ? `
        <div class="cs-video-showcase-wrap">
          <div class="cs-video-header">
            <span class="pill-badge badge-blue">${cs.videoLabel || 'DEMO WALKTHROUGH'}</span>
            <span class="mono-caption">${cs.videoCaption || ''}</span>
          </div>
          <video class="cs-benchmark-video" controls playsinline preload="metadata" poster="${project.thumbnail || ''}">
            ${cs.videoSources.map((src) => `<source src="${src}" type="video/mp4" />`).join('')}
          </video>
        </div>
      `
            : '';

    return `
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
          <div><span class="eyebrow-label text-muted">MY ROLE</span><p class="caption-copy" style="color: var(--text-primary);">${cs.role}</p></div>
          <div><span class="eyebrow-label text-muted">TIMELINE</span><p class="caption-copy tabular-nums" style="color: var(--text-primary);">${cs.timeline}</p></div>
          <div><span class="eyebrow-label text-muted">TARGET PLATFORM</span><p class="caption-copy" style="color: var(--text-primary);">${cs.platform}</p></div>
          <div><span class="eyebrow-label text-muted">DELIVERABLES</span><p class="caption-copy" style="color: var(--accent-mint);">${cs.deliverables}</p></div>
        </div>
      </header>

      <section id="cs-sec-benchmarks" class="cs-section-card" aria-labelledby="cs-bench-heading">
        <span class="eyebrow-label text-accent-mint">02 / QUANTIFIED UX BENCHMARKS</span>
        <h2 id="cs-bench-heading" class="heading-card">Original Google TV vs. Redesign</h2>
        <div class="cs-table-wrap">
          <table class="cs-benchmark-table">
            <thead>
              <tr><th>UX Metric</th><th>Original Google TV</th><th>Redesigned Experience</th><th>Net UX Impact</th></tr>
            </thead>
            <tbody>
              ${cs.benchmarks.map((row) => `
                <tr>
                  <td><strong>${row.metric}</strong></td>
                  <td class="text-muted">${row.original}</td>
                  <td class="text-accent-blue"><strong>${row.redesign}</strong></td>
                  <td><span class="net-impact-badge">${row.impact}</span></td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="cs-mobile-benchmarks">
          ${cs.benchmarks.map((row) => `
            <div class="cs-mob-bench-card">
              <strong style="color: var(--text-primary); font-size: 0.9rem;">${row.metric}</strong>
              <span class="text-muted" style="font-size: 0.8rem;">Original: ${row.original}</span>
              <strong class="text-accent-blue" style="font-size: 0.82rem;">Redesign: ${row.redesign}</strong>
              <div><span class="net-impact-badge">${row.impact}</span></div>
            </div>`).join('')}
        </div>
        ${videoMarkup}
      </section>

      <section id="cs-sec-problem" class="cs-section-card" aria-labelledby="cs-prob-heading">
        <span class="eyebrow-label text-accent-yellow">03 / HEURISTIC AUDIT</span>
        <h2 id="cs-prob-heading" class="heading-card">Living-Room Friction Bottlenecks</h2>
        <ul class="exp-bullets">${cs.problemPoints.map((pt) => `<li>${pt}</li>`).join('')}</ul>
      </section>

      <section id="cs-sec-solutions" class="cs-section-card" aria-labelledby="cs-sol-heading">
        <span class="eyebrow-label text-accent-purple">04 / ARCHITECTURAL SOLUTIONS</span>
        <h2 id="cs-sol-heading" class="heading-card">How the 10-Foot Experience Was Rebuilt</h2>
        <div style="display: grid; gap: 16px;">
          ${cs.solutions.map((sol) => `
            <div style="padding: 16px; background: var(--bg-canvas); border: 1px solid var(--border-subtle); border-radius: 12px;">
              <h3 class="heading-card-sm text-accent-blue" style="margin-bottom: 4px;">${sol.title}</h3>
              <p class="body-copy">${sol.body}</p>
            </div>`).join('')}
        </div>
      </section>

      <section id="cs-sec-screens" class="cs-section-card" aria-labelledby="cs-gallery-heading">
        <span class="eyebrow-label text-accent-blue">05 / INTERFACE ARTIFACTS (16:9 SCREENS)</span>
        <h2 id="cs-gallery-heading" class="heading-card">Complete High-Resolution Screen Architecture</h2>
        <div class="cs-screen-showcase">
          ${cs.screens.map((scr) => `
            <figure class="cs-screen-card">
              <img src="${scr.url}" alt="${scr.title}" loading="lazy" />
              <figcaption style="padding: 4px;">
                <strong class="heading-card-sm" style="display: block;">${scr.title}</strong>
                <span class="caption-copy">${scr.caption}</span>
              </figcaption>
            </figure>`).join('')}
        </div>
      </section>
    </div>
  `;
}

/* ----------------------------------------------------------------------------
   6. INITIALIZATION & RENDERERS
   ---------------------------------------------------------------------------- */
let currentProjectFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    renderStack('all');
    renderExperience();
    renderProjects('all');
    initFilterTabs();
    initMobileNav();
    initCaseStudyRouting();
    initClipboardCopy();
    initContactFormValidation();
    initCommandPalette();
    initSmoothScrollAndBackToTop();
    initScrollReveal();
});

function renderStack(filter) {
    const container = document.getElementById('stack-grid');
    if (!container) return;

    const filtered = filter === 'all' ? STACK_DATA : STACK_DATA.filter((g) => g.id === filter);

    container.innerHTML = filtered
        .map(
            (pillar) => `
      <article class="stack-category-card" style="${filtered.length === 1 ? 'grid-column: span 12;' : ''}">
        <div class="stack-cat-header">
          <span class="pill-badge ${pillar.badgeClass}">${pillar.category}</span>
        </div>
        <div class="stack-subgroups-list">
          ${pillar.groups.map((sub) => `
            <div class="stack-subgroup">
              <span class="stack-subgroup-label">${sub.label}</span>
              <div class="stack-items-wrap" role="list">
                ${sub.items.map((item) => `
                  <span class="stack-chip" role="listitem">
                    <span class="chip-dot" style="background-color: ${item.color};"></span>
                    <span>${item.name}</span>
                  </span>`).join('')}
              </div>
            </div>`).join('')}
        </div>
      </article>`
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
          <div style="margin-top: 8px;"><span class="pill-badge badge-purple">${exp.badge}</span></div>
        </div>
        <div class="exp-body-col">
          <h4 class="heading-card">${exp.role}</h4>
          <p class="exp-description">${exp.description}</p>
        </div>
      </article>`
    ).join('');
}

function renderProjects(filter) {
    currentProjectFilter = filter;
    const container = document.getElementById('projects-grid');
    if (!container) return;

    const visiblePool = PROJECTS_DATA.filter((p) => p.visible);
    const filtered = filter === 'all' ? visiblePool : visiblePool.filter((p) => p.category === filter);

    container.innerHTML = filtered
        .map((proj) => {
            const isFeatured = proj.featured || filtered.length <= 2;

            return `
        <article class="project-card ${isFeatured ? 'featured-span-12' : ''}">
          <div class="project-media-frame">
            <img
              src="${proj.thumbnail}"
              alt="${proj.title} preview"
              class="project-thumb-img ${proj.thumbContain ? 'project-thumb-contain' : ''}"
              loading="lazy"
            />
          </div>

          <div class="project-info-body">
            <div class="bento-card-top">
              <span class="pill-badge ${proj.badgeClass}">${proj.categoryLabel}</span>
              <span class="mono-caption tabular-nums">${proj.year}</span>
            </div>

            <h3 class="heading-card">${proj.title}</h3>
            <p class="body-copy">${proj.shortSummary}</p>

            <div class="project-impact-strip">
              ${proj.metrics.map((m) => `
                <div class="impact-metric-box">
                  <div class="impact-stat-val tabular-nums">${m.value}</div>
                  <div class="impact-stat-label">${m.label}</div>
                </div>`).join('')}
            </div>

            <div class="bento-tags-row">
              ${proj.tags.map((t) => `<span class="micro-tag">${t}</span>`).join('')}
            </div>

            <div class="project-actions-row">
              <button type="button" class="btn btn-primary" data-open-case="${proj.id}">
                <span>Read Case Study</span>
                <span aria-hidden="true">→</span>
              </button>

              ${proj.links.live ? `<a href="${proj.links.live}" target="_blank" rel="noopener noreferrer" class="btn btn-surface"><span>Live Site</span><span aria-hidden="true">↗</span></a>` : ''}
              ${proj.links.prototype ? `<a href="${proj.links.prototype}" target="_blank" rel="noopener noreferrer" class="btn btn-surface"><span>Figma Prototype</span><span aria-hidden="true">↗</span></a>` : ''}
              ${proj.links.github ? `<a href="${proj.links.github}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost"><span>GitHub</span><span aria-hidden="true">↗</span></a>` : ''}
            </div>
          </div>
        </article>`;
        })
        .join('');

    bindCaseStudyButtons();
}

function initMobileNav() {
    const trigger = document.getElementById('mobile-menu-trigger');
    const drawer = document.getElementById('mobile-nav-drawer');
    const backdrop = document.getElementById('mobile-nav-backdrop');
    if (!trigger || !drawer || !backdrop) return;

    const setOpen = (open) => {
        trigger.setAttribute('aria-expanded', String(open));
        trigger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
        drawer.hidden = !open;
        backdrop.hidden = !open;
    };

    trigger.addEventListener('click', () => setOpen(trigger.getAttribute('aria-expanded') !== 'true'));
    backdrop.addEventListener('click', () => setOpen(false));

    drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            setOpen(false);
            const csView = document.getElementById('case-study-view');
            if (csView && !csView.hidden && link.getAttribute('href').startsWith('#')) {
                closeCaseStudyPage(false);
            }
        });
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !drawer.hidden) {
            setOpen(false);
            trigger.focus();
        }
    });
}

function bindCaseStudyButtons() {
    document.querySelectorAll('[data-open-case]').forEach((btn) => {
        btn.onclick = () => openCaseStudyPage(btn.getAttribute('data-open-case'));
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

    csBarActions.innerHTML = `
      ${project.links.live ? `<a href="${project.links.live}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><span>Live Site</span><span aria-hidden="true">↗</span></a>` : ''}
      ${project.links.prototype ? `<a href="${project.links.prototype}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><span>Figma Prototype</span><span aria-hidden="true">↗</span></a>` : ''}
      ${project.links.figmaCommunity ? `<a href="${project.links.figmaCommunity}" target="_blank" rel="noopener noreferrer" class="btn-icon-only" aria-label="Figma Community File" title="Open Figma Community File"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z"></path><path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z"></path><path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z"></path><path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z"></path><path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z"></path></svg></a>` : ''}
      ${project.links.github ? `<a href="${project.links.github}" target="_blank" rel="noopener noreferrer" class="btn-icon-only" aria-label="GitHub Repository" title="Open GitHub Repository"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg></a>` : ''}
    `;

    csContent.innerHTML =
        project.id === 'spanrail'
            ? buildSpanrailCaseStudyHtml(project)
            : buildStandardCaseStudyHtml(project);

    homeView.hidden = true;
    csView.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const closeBtn = document.getElementById('close-case-study-btn');
    if (closeBtn) closeBtn.focus({ preventScroll: true });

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
    if (closeBtn) closeBtn.addEventListener('click', () => closeCaseStudyPage(true));

    const brandHome = document.getElementById('nav-home-trigger');
    if (brandHome) {
        brandHome.addEventListener('click', () => {
            const csView = document.getElementById('case-study-view');
            if (csView && !csView.hidden) closeCaseStudyPage(false);
        });
    }

    document.querySelectorAll('.primary-nav .nav-link').forEach((link) => {
        link.addEventListener('click', () => {
            const csView = document.getElementById('case-study-view');
            if (csView && !csView.hidden) closeCaseStudyPage(false);
        });
    });

    window.addEventListener('popstate', handleHashCheck);
    handleHashCheck();
}

function handleHashCheck() {
    const hash = window.location.hash;
    if (hash.startsWith('#case-study/')) {
        openCaseStudyPage(hash.replace('#case-study/', ''), false);
    } else {
        closeCaseStudyPage(false);
    }
}

function initFilterTabs() {
    const stackTabs = document.querySelectorAll('[data-stack-filter]');
    stackTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            stackTabs.forEach((t) => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            renderStack(tab.getAttribute('data-stack-filter'));
        });
    });

    const projTabs = document.querySelectorAll('[data-proj-filter]');
    projTabs.forEach((tab) => {
        tab.addEventListener('click', () => {
            projTabs.forEach((t) => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');
            renderProjects(tab.getAttribute('data-proj-filter'));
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
                setTimeout(() => { btn.textContent = originalText; }, 1800);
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
    setTimeout(() => toast.remove(), 2600);
}

function initContactFormValidation() {
    const form = document.getElementById('quick-contact-form');
    if (!form) return;

    const nameInput = document.getElementById('sender-name');
    const emailInput = document.getElementById('sender-email');
    const msgInput = document.getElementById('sender-msg');
    const submitBtn = document.getElementById('contact-submit-btn');
    const copyInquiryBtn = document.getElementById('copy-inquiry-btn');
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
    ].forEach(([inp, errId]) => inp.addEventListener('input', () => clearError(inp, errId)));

    const validateForm = () => {
        let firstInvalid = null;

        if (!nameInput.value.trim()) {
            nameInput.setAttribute('aria-invalid', 'true');
            document.getElementById('name-error').textContent = 'Please enter your name or team.';
            firstInvalid = firstInvalid || nameInput;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            emailInput.setAttribute('aria-invalid', 'true');
            document.getElementById('email-error').textContent = 'Please enter a valid email address.';
            firstInvalid = firstInvalid || emailInput;
        }

        if (msgInput.value.trim().length < 10) {
            msgInput.setAttribute('aria-invalid', 'true');
            document.getElementById('msg-error').textContent = 'Please include a brief note (at least 10 characters).';
            firstInvalid = firstInvalid || msgInput;
        }

        if (firstInvalid) { firstInvalid.focus(); return false; }
        return true;
    };

    if (copyInquiryBtn) {
        copyInquiryBtn.addEventListener('click', async () => {
            if (!validateForm()) return;
            const formatted = `To: sparshparwani@gmail.com\nFrom: ${nameInput.value.trim()} (${emailInput.value.trim()})\n\n${msgInput.value.trim()}`;
            try {
                await navigator.clipboard.writeText(formatted);
                feedback.textContent = 'Copied formatted inquiry + email address to clipboard.';
                showToast('Copied inquiry & email to clipboard');
            } catch {
                feedback.textContent = 'Email directly: sparshparwani@gmail.com';
            }
        });
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        submitBtn.disabled = true;
        const label = submitBtn.querySelector('.btn-label');
        label.textContent = 'Opening Mail Draft…';

        const subject = encodeURIComponent(`Portfolio Inquiry from ${nameInput.value.trim()}`);
        const body = encodeURIComponent(`${msgInput.value.trim()}\n\n— ${nameInput.value.trim()} (${emailInput.value.trim()})`);
        window.location.href = `mailto:sparshparwani@gmail.com?subject=${subject}&body=${body}`;

        setTimeout(() => {
            submitBtn.disabled = false;
            label.textContent = 'Open Email Draft to Sparsh';
            feedback.textContent = 'Mail draft triggered — or tap "Copy Message + Email" if no local mail client opened.';
            showToast('Mail draft ready');
        }, 450);
    });
}

function initCommandPalette() {
    const dialog = document.getElementById('cmd-dialog');
    const trigger = document.getElementById('cmd-palette-trigger');
    const closeBtn = document.getElementById('cmd-close-btn');
    const input = document.getElementById('cmd-input');
    const results = document.getElementById('cmd-results');

    if (!dialog || !trigger || !input || !results) return;

    const commands = [
        { label: 'Open Case Study: Spanrail (Next.js 15 + WebGL2)', tag: 'Flagship', action: () => openCaseStudyPage('spanrail') },
        { label: 'Launch Spanrail Live Site', tag: 'Live ↗', action: () => window.open('https://spanrail.vercel.app/', '_blank', 'noopener') },
        { label: 'Open Case Study: Google TV 10-Foot UI Redesign', tag: 'UI/UX', action: () => openCaseStudyPage('google-tv-redesign') },
        { label: 'View & Download Resume', tag: 'Resume', action: () => { window.location.href = 'resume.html'; } },
        { label: 'Jump to: Selected Projects (#projects)', tag: 'Section', action: () => { closeCaseStudyPage(false); smoothScrollTo('#projects'); } },
        { label: 'Jump to: About & Workflow (#about)', tag: 'Section', action: () => { closeCaseStudyPage(false); smoothScrollTo('#about'); } },
        { label: 'Jump to: Tech Stack (#stack)', tag: 'Section', action: () => { closeCaseStudyPage(false); smoothScrollTo('#stack'); } },
        { label: 'Jump to: Experience & Leadership (#experience)', tag: 'Section', action: () => { closeCaseStudyPage(false); smoothScrollTo('#experience'); } },
        { label: 'Jump to: Contact (#contact)', tag: 'Section', action: () => { closeCaseStudyPage(false); smoothScrollTo('#contact'); } },
        { label: 'Copy Email (sparshparwani@gmail.com)', tag: 'Action', action: () => { navigator.clipboard.writeText('sparshparwani@gmail.com'); showToast('Copied email to clipboard'); } }
    ];

    const renderCmdList = (query = '') => {
        const q = query.toLowerCase().trim();
        const matched = commands.filter((c) => c.label.toLowerCase().includes(q) || c.tag.toLowerCase().includes(q));

        results.innerHTML = matched
            .map((c, idx) => `<button type="button" class="cmd-item" role="option" data-cmd-idx="${idx}"><span>${c.label}</span><span class="mono-caption">${c.tag}</span></button>`)
            .join('');

        results.querySelectorAll('.cmd-item').forEach((btn, idx) => {
            btn.addEventListener('click', () => { matched[idx].action(); dialog.close(); });
        });
    };

    trigger.addEventListener('click', () => { renderCmdList(''); input.value = ''; dialog.showModal(); input.focus(); });
    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    input.addEventListener('input', () => renderCmdList(input.value));

    window.addEventListener('keydown', (e) => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (dialog.open) dialog.close();
            else { renderCmdList(''); input.value = ''; dialog.showModal(); input.focus(); }
        } else if (e.key === 'Escape') {
            const csView = document.getElementById('case-study-view');
            if (!dialog.open && csView && !csView.hidden) closeCaseStudyPage(true);
        }
    });
}

function smoothScrollTo(targetSelector) {
    const target = document.querySelector(targetSelector);
    if (!target) return;
    const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 84;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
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
        backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    }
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
        { threshold: 0.05, rootMargin: '0px 0px -32px 0px' }
    );

    sections.forEach((sec) => observer.observe(sec));
}