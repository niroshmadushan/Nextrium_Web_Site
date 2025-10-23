# NEXTRIUM (Pvt) Ltd — Website Technical Requirements & Content Blueprint
**Version:** 1.0  
**Date:** 2025-10-18  
**Prepared by:** ChatGPT (GPT‑5 Thinking)

---

## 0) Executive Summary
NEXTRIUM (Pvt) Ltd is a Business Technology Consulting & Digital Solutions company that helps organizations solve operational and strategic problems using IT systems, automation, and digital transformation. This document provides a **complete, developer‑ready specification** for a futuristic marketing website with a scalable content system, strong SEO, robust security, and production‑grade DevOps.

**Primary Goals**
- Convert consulting inquiries via clear value proposition and persuasive CTAs.
- Demonstrate credibility with case studies, industries, and productized solutions.
- Support a scalable blog/insights engine for SEO growth.
- Offer easy editing via headless CMS.

**Core Stack (recommended)**
- **Frontend:** Next.js 14 (App Router) + TypeScript, Tailwind CSS, shadcn/ui, Framer Motion.
- **CMS:** Sanity (hosted) or Strapi (self‑hosted). _Default: Sanity for speed & uptime._
- **Hosting/CDN:** Vercel (front end), Cloudflare DNS/WAF, Sanity managed.
- **Database (optional forms/logs):** PlanetScale (MySQL) or Supabase (Postgres).
- **Analytics:** Google Analytics 4 + Google Tag Manager; optional Meta Pixel & LinkedIn Insight Tag.
- **Email/CRM:** Form submissions to email + optional HubSpot/Pipedrive integration.
- **Monitoring:** Vercel Analytics + Sentry (frontend) + UptimeRobot.

**Non‑Functional Targets**
- **Performance:** Lighthouse ≥ 90 (Mobile), LCP < 2.5s, CLS < 0.1, TBT < 200ms.
- **Accessibility:** WCAG 2.2 AA, semantic structure, keyboard navigation.
- **Security:** TLS, strict CSP (nonce‑based), HSTS, security headers, bot/DoS protection via Cloudflare.
- **SEO:** Structured data (JSON‑LD), clean URLs, sitemaps, redirects, canonical tags, OpenGraph/Twitter cards.
- **Localization (Phase 2):** i18n ready; initial language: English.

---

## 1) Brand, Tone, and Visual Direction
**Tagline:** _“Transforming Businesses Through Intelligent Innovation.”_  
**Tone:** Professional, futuristic, confident.  
**Palette (Dark Futuristic):**
- Primary: #081226 (Deep Navy), Secondary: #101B3A
- Accent: #00E5FF (Neon Cyan), #7AA9FF (Electric Blue), #6EF3A5 (Mint)
- Surface: #0B0F1A (Near Black), Card: rgba(255,255,255,0.06)
**Typography:** Inter or Poppins for UI; Bebas Neue for big numeric/hero headlines (optional).  
**Motifs:** Glassmorphism cards, soft glows, subtle grid, geometric lines, particle/nebula background.  
**Imagery:** Abstract tech, isometric systems, business teams, dashboards, automation/AI visuals.  
**Motion:** Micro‑interactions; parallax hero; section reveal (Framer Motion).

---

## 2) Information Architecture (Sitemap)
- Home
- About
- Services
  - Business Consulting
  - Digital Transformation
  - Custom Software Development
  - Automation & RPA
  - Cloud & Infrastructure
  - Cybersecurity
- Products
  - NextriFlow (Workflow Automation)
  - NextriDesk (Helpdesk)
  - NextriERP (Modular ERP)
  - NextriHRM (HR Suite)
  - NextriPOS (Retail POS)
- Industries
- Case Studies
- Blog / Insights
- Careers
- Contact

**Utilities:** Privacy Policy, Terms, Cookies, Sitemap.xml, 404/500 pages.

---

## 3) Content Blueprint (Page‑by‑Page)
### 3.1 Home
**Hero (value + proof + CTA)**
- Headline: “Empowering Businesses Through Smart Technology”
- Sub: “We analyze your business challenges and design digital systems that drive growth, efficiency, and profitability.”
- Primary CTA: **Book a Strategy Call**; Secondary: Explore Services
- Visual: Animated gradient/particles + subtle 3D system line art or Lottie animation

**Credibility Bar**
- Client logos or “As trusted by leaders in finance, retail, manufacturing, and tech.”

**Service Highlights (Cards)**
- Strategy & Process | Digital Transformation | Software Engineering | Automation & RPA | Cloud & Infra | Cybersecurity

**Selected Case Results (Carousel)**
- “Reduced order processing time by 40% via workflow automation.”
- “Cut support backlog by 55% using NextriDesk.”

**Tech Stack Strip**
- AWS, Azure, GCP, React, Next.js, Django, Node.js, Python, Flutter, MySQL/Postgres

**CTA Band**
- “Ready to transform?” Button + WhatsApp quick‑chat.

### 3.2 Services (Overview + Details)
- Overview grid with filters (industry tag, complexity).
- Each service detail page includes: Problem statements, Approach, Deliverables, Tools, Timelines, KPIs, FAQs, CTA.

### 3.3 Products (Overview + Product Pages)
- Overview with compare table.
- **Product template fields:** Value prop, core features, modules, integrations, pricing model, demo booking, screenshots, roadmap, security posture, FAQs.

### 3.4 Case Studies
- Filterable by industry, solution type, impact KPI.
- Detail layout: Client, Problem, Solution, Architecture, Screens, Results (metrics), Testimonial, CTA.

### 3.5 Industries
- Vertical pages: Retail, Manufacturing, Distribution, Finance, Healthcare, Education, Public Sector.
- Each includes: Pain points, tailored solutions, sample KPIs, relevant case studies/products.

### 3.6 Blog / Insights
- Categories: Transformation, Automation, Data/AI, Security, Engineering, Leadership.
- Features: Reading time, author bios, related posts, schema.org Article.

### 3.7 About
- Mission, values, leadership bios, certifications/partnerships, culture photos, timeline.

### 3.8 Careers
- Open roles, benefits, simple application form, ATS webhook (optional).

### 3.9 Contact
- Multi‑step form (reCAPTCHA), WhatsApp, calendar embed (Calendly), office locations, map.

---

## 4) Component Library (UI System)
- Header (transparent-to-solid on scroll), Mega Menu (Services/Products), Mobile drawer.
- Hero variants (solid, split, with image/3D, with code mock).
- Cards: Feature, Service, Product, Case Study, Testimonial.
- CTAs: Primary, Secondary, Ghost, Icon Buttons, Floating Action WhatsApp.
- Forms: Input, Select, Multi‑step, File upload, reCAPTCHA v3.
- Content blocks: FAQ accordion, Pricing tables, Comparison table, KPI meters, Timeline, Logo wall, Team grid.
- Footers: Compact & Extended with legal links and social icons.
- System pages: 404, 500, Maintenance, Cookie banner.

---

## 5) Functional Requirements
**FR‑1 Navigation & Routing**: Next.js App Router, file‑based routes; 301 redirects for legacy paths.  
**FR‑2 CMS Editing**: Sanity schemas with role‑based permissions; live preview; drafts.  
**FR‑3 Forms**: Contact, demo request, career apply; serverless API routes; validation (zod); email via SMTP/API; optional CRM push (HubSpot/Pipedrive).  
**FR‑4 Search**: Client‑side fuse.js (Phase 1) → Algolia/Typesense (Phase 2).  
**FR‑5 Media**: Sanity DAM, next/image optimization, WebP/AVIF.  
**FR‑6 Blog**: MDX support, code blocks, TOC, SEO fields.  
**FR‑7 Case Studies**: Filterable; related content.  
**FR‑8 Products**: Compare, feature matrix, demo booking, lead form.  
**FR‑9 Analytics**: GA4, GTM; events for CTA clicks, scroll depth, form submissions.  
**FR‑10 Accessibility**: Skip links, focus styles, aria‑labels, keyboard‑only flows.  
**FR‑11 Internationalization Ready**: next‑intl scaffold; EN initially.  
**FR‑12 Structured Data**: Organization, WebSite, Product, Article, BreadcrumbList JSON‑LD.  
**FR‑13 Social Cards**: Automatic OG/Twitter cards per page.  
**FR‑14 Error Handling**: 404/500 custom; graceful fallbacks; Sentry capture.  
**FR‑15 Caching**: ISR/SSG for static; SSR only where needed (forms, previews).

---

## 6) Non‑Functional Requirements
**Performance**:  
- Image optimization; font subsetting; route‑level code‑splitting; use of Edge functions where beneficial.  
- Target: LCP < 2.5s (mobile), CLS < 0.1, TTI < 3.5s.

**Security**:  
- HTTPS everywhere; HSTS; TLS 1.2+.  
- **CSP (nonce‑based)**; remove `unsafe-inline`; use hashed/nonce scripts; deny framing (or only same‑origin).  
- Security headers: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` (or CSP frame-ancestors), `X-XSS-Protection` (legacy).  
- Rate-limit form endpoints; CAPTCHA; Cloudflare WAF; bot mitigation.  
- Secrets via Vercel env vars; no secrets in client bundle.

**Reliability/Observability**:  
- Uptime ≥ 99.9%; SLOs for pages (home/services/products).  
- Sentry error tracking; UptimeRobot; Vercel status checks.  
- Alerting: Email/Slack webhook on deploy & errors.

**Compliance**:  
- GDPR‑ready (Cookie consent, DPA with vendors, data subject rights).  
- Privacy Policy/Terms pages; data retention policy.

---

## 7) CMS Schema (Sanity) — Core Types
- **SiteSettings**: title, description, logo, contact, social, defaultOG.  
- **Page**: slug, hero, sections[], SEO.  
- **Service**: title, slug, summary, problems[], approach[], deliverables[], tools[], timeline, KPIs[], FAQs[], heroMedia.  
- **Product**: title, slug, valueProp, features[], modules[], pricingModel, integrations[], screenshots[], roadmap[], security, FAQs[].  
- **CaseStudy**: client, industry, problem, solution, architectureImage, results(KPIs), testimonial, gallery[], related[].  
- **BlogPost**: title, slug, author, category, body(MDX), coverImage, readingTime, SEO.  
- **Industry**: title, painPoints[], tailoredSolutions[], relatedProducts[], caseStudies[].  
- **TeamMember**: name, role, bio, photo, socials.  
- **Testimonial**: quote, author, role, org, avatar.  
- **FAQ**: question, answer, category.  
- **FormSubmission** (optional DB): name, email, phone, company, msg, source, createdAt.

---

## 8) SEO Architecture
- Semantic HTML, clean URLs, meta tags per page; canonical; robots meta.  
- **Sitemap.xml** via Next.js route; **robots.txt**.  
- JSON‑LD per template (Organization, Product, Article, Breadcrumb).  
- Redirect map for future migrations.  
- Content plan: 2–3 blogs/week; pillar pages for “Business Process Automation”, “Digital Transformation Sri Lanka”, etc.

---

## 9) Accessibility Checklist (AA)
Headings order; alt text policy; 44px hit targets; color contrast ≥ 4.5:1; focus outline; reduced motion preference; aria for interactive components; visible skip‑link.

---

## 10) Dev Architecture & Environments
- **Envs:** dev → preview → production.  
- **CI/CD:** Vercel auto‑previews from PRs; required checks.  
- **Branching:** trunk‑based with feature branches; PR reviews mandatory.  
- **Testing:** Playwright (E2E), Vitest/React Testing Library (unit), Axe CI (a11y).  
- **Code Quality:** ESLint, Prettier, TypeScript strict mode.  
- **Secrets:** Vercel env; restricted access; rotation every 90 days.

---

## 11) Security & Headers (Next.js + Express Edge Middleware)
- CSP (nonce) example skeleton; strict `frame-ancestors 'none'`; `referrer-policy: strict-origin-when-cross-origin`; `permissions-policy` minimal.  
- CSRF on forms; validate origin/referer; double‑submit cookie (if needed).

---

## 12) Page Templates & Acceptance Criteria (Samples)
**Home (AC‑HOME)**  
- Displays hero with CTA; lazy loads heavy visuals; all links keyboard‑accessible; Lighthouse ≥ 90 mobile.

**Service Detail (AC‑SRV‑DETAIL)**  
- Renders structured sections (Problems, Approach, Deliverables) from CMS; FAQ accordions; inquiry CTA posts to /api/contact.

**Product Detail (AC‑PRD‑DETAIL)**  
- Feature list, screenshots, demo form; JSON‑LD Product; compare table renders from CMS.

**Case Study (AC‑CS)**  
- KPI metrics visible; related content; testimonial block; social share meta present.

**Blog Post (AC‑BLOG)**  
- MDX content with code/quotes; SEO fields; prev/next; estimated reading time.

---

## 13) Forms & Data Flow
- `/api/contact`: Validate (zod), reCAPTCHA v3, anti‑spam (honeypot), send mail (SMTP/API), optional CRM push, store minimal logs (90 days).  
- `/api/demo`: Same pattern; schedule link (Calendly).  
- `/api/careers/apply`: Accepts CV (PDF, ≤ 5MB), virus scan (optional), email HR, store metadata only.

---

## 14) Deployment & Hosting
- **Frontend:** Vercel (Edge Network, ISR), regions auto.  
- **Assets:** Sanity CDN; next/image.  
- **Domains:** Cloudflare DNS; apex + www; HSTS preload (after validation).

---

## 15) Monitoring & Ops
- Sentry DSN; performance traces; release tagging.  
- UptimeRobot monitors: `/` and `/api/contact` (HEAD/GET).  
- Log retention: 30–90 days; PII redaction.

---

## 16) Project Plan (Indicative)
- Week 1–2: UX wireframes, CMS schema, content inventory.  
- Week 3–4: Frontend build (Home, Services, Products), CMS integration.  
- Week 5: Case Studies, Blog, Careers, Contact, forms.  
- Week 6: SEO/a11y/perf hardening; QA; UAT; training; launch.

**Team & RACI**
- Product Owner (You) – Approvals, content.  
- UX/UI – Wireframes, visual design.  
- Frontend Dev – Next.js build.  
- CMS Dev – Sanity schemas, content studio.  
- DevOps – DNS, CI/CD, security headers.  
- QA – Test plan, UAT coordination.

---

## 17) Risks & Mitigations
- Content delays → Early content templates, interim placeholders.  
- SEO underperformance → Pillar/cluster plan, internal links, technical hygiene.  
- Scope creep → Change control; MoSCoW prioritization.

---

## 18) Handover
- Admin access to CMS/Vercel/Sentry.  
- Runbooks: deploy, rollback, env vars, backups.  
- Design tokens & component library docs.  
- Editor training video (optional).

---

## 19) Appendices
- **A. Field Lists (Schemas):** detailed properties/validation for each type.  
- **B. Header Policy Examples** (CSP skeletons).  
- **C. Component inventory with usage notes.**

---

### Appendix A — Example Field Definitions (Excerpt)
**Service**
- title (string, required, unique)
- slug (slug from title, unique)
- summary (text, 280–400 chars)
- problems (array of text)
- approach (array of rich text/blocks)
- deliverables (array of text)
- tools (array of string from controlled list)
- timeline (string, e.g., “4–8 weeks”)
- KPIs (array of {label, value, unit})
- FAQs (array of {q, a})

**Product**
- title, slug, valueProp (text)
- features (array of {title, desc})
- modules (array of string)
- pricingModel (enum: subscription, perpetual, custom)
- integrations (array of string)
- screenshots (image[])
- roadmap (array of {quarter, item})
- security (rich text)
- FAQs (array of {q,a})

---

## End of Document
