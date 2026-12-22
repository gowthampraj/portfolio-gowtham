# Developer Portfolio: Project Plan

**Phase:** 7, SEO, Accessibility, and Performance
**Owner:** Gowtham P Raj
**Status:** Phase 7 completed

## 1. Goals and Scope

Build a polished, accessible developer portfolio for recruiters, hiring managers, and engineering peers. Position Gowtham as a Senior Software Engineer with 6+ years of experience across frontend engineering, backend systems, and distributed applications.

Target roles: Senior Software Engineer, Senior Full-Stack Developer, Backend Developer, and Angular Developer. The first release is a single-page portfolio with Home, About, Skills, Experience, Projects, Education, and Contact sections.

The site must be responsive, statically deployable to Cloudflare Pages, and usable without a backend, database, paid services, or a contact form that needs server-side processing. No package installation, Angular initialization, application code, or UI implementation is part of Phase 1.

## 2. Recommended Technology and Architecture

- **Framework:** Angular 22, the latest actively supported major as of this plan, using standalone components and strict TypeScript and template checking. Confirm the latest stable compatible release immediately before implementation; avoid preview releases.
- **Toolchain:** Angular CLI and a supported Node.js version. Angular 22 currently supports Node `^22.22.3`, `^24.15.0`, or `^26.0.0` and TypeScript `>=6.0.0 <6.1.0`. Select a supported LTS Node release and record the selected version for local and Cloudflare builds.
- **Styling:** Tailwind CSS 4 with its Angular-compatible PostCSS integration, plus a small global stylesheet for tokens, typography, and accessibility defaults. Use the current official integration instructions when implementing.
- **Rendering:** Generate a static, prerendered home page at build time using Angular's static output mode. This exposes meaningful content to search engines and visitors before JavaScript runs while requiring no runtime server or Cloudflare Functions. Confirm the generated output location against the actual Angular configuration.
- **Navigation:** Native fragment links to section IDs. Angular Router is optional and should be omitted unless real routes become necessary; no state-management library or CMS is needed.
- **Content:** Typed, local TypeScript data files supply copy and structured records to presentation components. Avoid invented metrics, dates, roles, project links, or credentials.
- **Dependencies:** Keep production dependencies lean. Use Angular's built-in capabilities and CSS for motion; add an icon library only if it provides clear value and remains lightweight.

### Proposed Structure

Illustrative only; none of these application files will be created during Phase 1.

```text
portfolio/
  PROJECT_PLAN.md
  Gowtham_photo.jpeg                 # original, kept unchanged
  public/
    images/                          # optimized portrait and approved project media
    robots.txt
    sitemap.xml                      # add once canonical domain is known
  src/
    app/
      app.component.ts               # page composition and landmark layout
      app.component.html
      app.config.ts
      content/
        profile.data.ts
        skills.data.ts
        experience.data.ts
        projects.data.ts
        education.data.ts
      models/
        portfolio.models.ts
      shared/
        section-heading/
        project-card/
        experience-item/
        skill-group/
      sections/
        header/
        hero/
        about/
        skills/
        experience/
        projects/
        education/
        contact/
        footer/
    index.html                       # baseline metadata and document language
    main.ts
    styles.css
  angular.json
  package.json
  package-lock.json
  .postcssrc.json
```

Component directories hold their standalone TypeScript, template, and optional component stylesheet. Keep sections responsible for layout, shared components responsible for repeatable presentation, and content independent of both. Introduce services or additional files only when a real need appears.

## 3. Reusable Components

| Component | Responsibility |
| --- | --- |
| Header / mobile navigation | Brand, section links, accessible menu toggle, and focus management. |
| Section heading | Consistent section title and optional short introduction. |
| Hero | Name, role, concise positioning, calls to action, and supplied portrait. |
| Skill group | Group labels and scannable technology lists, without arbitrary proficiency ratings. |
| Experience item | Employer, optional client and dates, role when confirmed, summary, highlights, and relevant technologies. |
| Project card | Project context, accurate contribution, technologies, and optional external links. |
| Contact / footer | Confirmed contact methods, GitHub, and concise closing navigation. |

About, Skills, Experience, Projects, Education, and Contact remain standalone section components. Do not create a component for every small piece of markup.

## 4. Content Model

Proposed interfaces, to be implemented only after approval. Optional fields represent information that is not yet available; they should be omitted rather than shown as fabricated placeholders.

```ts
export interface ExternalLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  contribution: string;
  technologies: readonly string[];
  links?: readonly ExternalLink[];
  timeframe?: string;
  image?: { src: string; alt: string };
}

export interface Experience {
  id: string;
  company: string;
  client?: string;
  role?: string;
  period?: string;
  summary: string;
  highlights: readonly string[];
  technologies: readonly string[];
}

export interface SkillGroup {
  category: string;
  skills: readonly string[];
}

export interface Education {
  qualification: string;
  institution: string;
  period?: string;
  details?: string;
}
```

Profile data can contain the name, headline, introductory copy, portrait path and alt text, confirmed contact links, and target roles. Keep public links separate from claims about responsibilities; validate URLs before launch.

### Initial Content Inventory

- **Hero / about:** Gowtham P Raj, Senior Software Engineer, 6+ years of experience. Emphasize Angular, full-stack development, and real-time distributed systems without implying unverified outcomes.
- **Generative AI positioning:** The planned About Me content may state "Exploring Generative AI & RAG Applications." Gowtham is to remain primarily positioned as a Senior Software Engineer, not an AI expert. The separate draft About Me copy should describe experience in full-stack applications, distributed systems, real-time IoT platforms, Angular, Node.js, NestJS, microservices, event-driven architecture, and hands-on RAG exploration through Askpaper.
- **Skills:** The Technical Skills inventory is structured into Frontend Development; Backend Development; Messaging and Distributed Systems; Databases; Generative AI and RAG; Cloud and DevOps; and Additional Technologies. It includes Angular, React, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Node.js, NestJS, REST APIs, OData, microservices, Kafka, MQTT, EMQX, Redis, BullMQ, AWS SQS, event-driven architecture, PostgreSQL, MongoDB, Cassandra, pgvector, RAG, LLM integration, vector embeddings, semantic search, Groq API, AI-powered applications, Docker, Git, GitLab CI/CD, AWS, Firebase, Power BI, PLC, SCADA, HMI, and Industrial IoT.
- **Experience:** Shellsquare Technologies: Senior Software Engineer, August 2026 to Present, Halliburton client for DWP in Oil & Gas, with Angular, REST APIs, OData, microservices, Kafka, PostgreSQL, and GitLab CI/CD. Zero North: Software Engineer, 2023 to July 2026, SMARTShip maritime technology, with Angular, Node.js, NestJS, Kafka, MQTT, EMQX, BullMQ, and AWS SQS. Alpha Ori Technologies: Project Engineer, 2020 to 2023, Marine IoT and industrial technology, with vessel sensor data, cloud monitoring, Power BI, PLC, SCADA, and HMI.
- **Projects:** Featured projects are SMARTShip, DWP, CSI Administration Platform, and Askpaper. SMARTShip covers enterprise maritime IoT and distributed systems; DWP covers enterprise drilling workflows and microservices; CSI Administration Platform covers an approximately 2022 Angular, NestJS, MongoDB, Angular Material, and JWT administration platform, with the verified [client repository](https://github.com/anandhuvijayank/client); Askpaper covers Next.js, React, TypeScript, PostgreSQL, pgvector, Groq, and RAG for grounded PDF question answering. Additional projects are LegaSea Maritime and Delta Lights, with their verified live URLs [legaseamaritime.com](https://legaseamaritime.com/) and [deltalightskollam.com](https://www.deltalightskollam.com/). No unverified GitHub or live URL is to be added for Askpaper or SMARTShip/DWP.
- **Education:** B.Tech, Electronics and Communication Engineering, Kerala Technological University (2015–2019); Post Graduate Diploma, Industrial Automation, SMEC Automation (2019–2020).
- **Contact:** Kerala, India; gowthampraj8@gmail.com; [LinkedIn](https://linkedin.com/in/gowtham-p-raj-4b1417181); [GitHub](https://github.com/gowthampraj). No phone number or simulated form is used.

## 5. UI Layout and Design System

### Layout

- **Header:** Compact name / wordmark with anchor navigation and a keyboard-operable mobile menu.
- **Hero:** Desktop two-column composition with name, role, brief positioning, project and contact links on the left and the supplied portrait on the right. Keep the hero compact enough to suggest the next section. On mobile, stack text and portrait in a sensible reading order without overlap.
- **About:** Short, human introduction highlighting enterprise frontend, full-stack, and distributed-systems experience.
- **Skills:** Scannable groups of technologies, not progress bars or unsupported ratings.
- **Experience:** Reverse-chronological entries when dates are confirmed, with clear employer, client, context, and contribution hierarchy.
- **Featured projects:** Responsive, consistent cards with accurate scope, contribution, technologies, and only real links. Use approved project screenshots where available; do not imply generic stock imagery depicts the products.
- **Education and contact:** Simple, accessible sections; hide missing education details and unsupported contact options until supplied.

### Portrait Requirements

- Use the supplied `Gowtham_photo.jpeg`; never substitute an AI-generated portrait or stock photograph. Keep the original file unchanged.
- Place the portrait on the right in a rounded rectangular container on desktop, with a restrained gradient border or glow. Stack responsively on mobile.
- Preserve the original image's aspect ratio and facial details; never stretch or alter the face. If a fixed frame uses `object-fit: cover`, choose a suitable focal position and verify that the face and important details remain visible at every breakpoint. Prefer an uncropped presentation where necessary.
- Create appropriately sized, compressed web derivatives from a copy during implementation, such as WebP with a JPEG fallback, only after checking visual quality. Avoid unnecessary oversized downloads.
- Specify image dimensions or an aspect ratio to prevent layout shift; use responsive `srcset` / `sizes` as appropriate. Prioritize the above-the-fold portrait instead of lazy-loading it.
- Meaningful alt text: **"Portrait of Gowtham P Raj"**. Verify contrast of the decorative frame and ensure it does not obscure the photograph.

### Visual Tokens

- **Palette:** Near-black charcoal background (`#111416`), warm off-white text (`#F2F1EC`), muted cool-gray secondary text, restrained teal (`#65CBBE`) and amber (`#E8B76A`) accents. Use subtle gradients and understated texture rather than a single-hue wash; verify actual contrast in the final UI.
- **Typography:** A distinctive, readable display face such as Space Grotesk paired with a highly legible body face such as Source Sans 3. Self-host a minimal subset when licensing permits, with practical fallbacks and `font-display: swap`. Do not scale font size directly with viewport width.
- **Spacing and shape:** Consistent 4/8px spacing scale, constrained content width, generous section separation, and project cards with at most 8px corner radius. The portrait may have its own rounded rectangular treatment.
- **Interaction and motion:** Clear hover and visible keyboard-focus states, short purposeful transitions, and restrained entrance motion. Respect `prefers-reduced-motion` and never make content dependent on animation.
- **Responsive behavior:** Mobile-first layout, readable line lengths, stable image/card dimensions, no horizontal overflow, touch-friendly controls, and breakpoint checks for small phones through wide desktop screens.

## 6. Accessibility, SEO, and Performance

- Use one descriptive H1, ordered headings, semantic `header`, `nav`, `main`, `section`, and `footer` landmarks, and a skip link. Give navigation controls accessible names and expose mobile menu state; verify keyboard operation and focus visibility.
- Meet WCAG 2.2 AA contrast and target-size expectations; test text resizing, narrow screens, and reduced motion. Do not rely on color alone to convey meaning.
- Prerender the actual page content into `index.html`; provide a descriptive title and meta description, Open Graph / social metadata, a canonical URL once the final domain is known, `robots.txt`, and a sitemap with the actual production URL. Add Person structured data only for verified facts.
- Keep the initial bundle small, avoid unnecessary libraries and animation frameworks, use optimized local assets, and lazy-load below-the-fold imagery. Set layout dimensions to limit cumulative layout shift.
- Use Lighthouse and real-browser checks as diagnostics, including mobile performance, accessibility, SEO, keyboard navigation, and reduced-motion behavior. Inspect the built HTML to verify that primary content is actually prerendered.

## 7. Cloudflare Pages Deployment

- Use a free Cloudflare Pages project connected to a Git repository, with preview deployments and a `pages.dev` address. Static asset hosting can be zero-cost within the current free-plan limits; verify current quotas and policies before launch. A purchased custom domain is optional and may incur a separate cost.
- Pin a Cloudflare-supported Node version compatible with the selected Angular release, commit the lockfile, and use a reproducible installation. Set the Pages build command to `npm run build` once that script exists.
- Publish the **actual generated browser output directory**, typically `dist/<project-name>/browser` with the modern Angular application builder; verify the configured `outputPath` and build artifact before entering it in Pages. Do not publish a server bundle or require a running Node server.
- For a single prerendered page, fragment navigation needs no server rewrites. If client-side routes are later introduced, Cloudflare Pages falls back to root `index.html` for unmatched paths only when there is no top-level `404.html`; validate deep links and intentional 404 behavior. Do not add a blanket redirect without a demonstrated need.
- Serve over HTTPS, review sensible security headers, and retain Cloudflare's default caching unless measurements justify a change. Verify deployment, assets, metadata, anchors, and preview behavior on the actual Pages URL.
- Cloudflare's current Angular guide points new users toward Workers Static Assets; this plan deliberately retains the requested Pages target. Recheck Pages availability and limits before implementation or deployment rather than silently changing platforms.

## 8. Implementation Phases

1. **Planning and architecture (current):** Agree on structure, data, design, portrait treatment, deployment approach, and outstanding facts. Stop for approval.
2. **Foundation (completed):** Initialized Angular with standalone components and strict settings; configured Tailwind, static prerendering, project structure, and production build. Verified the generated static HTML and output directory.
3. **Content and core layout:** Add typed content, accessible navigation, hero with optimized supplied portrait, About, and Skills. Verify responsive behavior, content accuracy, and image quality.
4. **Experience and projects:** Add reusable experience and project components, confirmed records, and verified external links. Add Education and Contact only with available, approved information.
5. **Polish and quality:** Complete responsive styling, motion preferences, metadata, accessibility, tests, and performance checks. Test keyboard navigation and desktop/mobile layouts, and inspect prerendered HTML.
6. **Deployment:** Configure Cloudflare Pages, publish a preview, verify static output and links, then release to `pages.dev` or an approved domain. Document repeatable build and deployment steps.

Phase 3.1 implements the header and hero. Phase 3.2 adds the About Me section. Phase 3.3 adds the Technical Skills section. Phase 4 adds the reverse-chronological Professional Experience timeline. Phase 5.1 and 5.2 add and refine six projects. Phase 6 adds confirmed Education and Contact details and enables their navigation. Phase 7 adds site metadata, social tags, robots directives, Person JSON-LD, and performance/accessibility validation without canonical or sitemap URLs until a deployment domain is known.

### Phase 7 Validation Record

- Production static build: passed; one route prerendered; output remains `dist/gowtham-portfolio/browser`.
- Static deployment size: 424,630 bytes across 7 browser output files.
- Runtime server files: 0.
- Lighthouse mobile: Performance 100, Accessibility 100, Best Practices 100, SEO 100.
- Lighthouse desktop: Performance 100, Accessibility 100, Best Practices 100, SEO 100.
- Lighthouse accessibility checks passed for color contrast, heading order, link names, and document title.
- Page metadata includes title, description, Open Graph title/type/description, Twitter summary card tags, favicon, robots directives, and verified Person JSON-LD.
- Canonical URL, `og:url`, and sitemap metadata are intentionally omitted until a deployment domain is known.
- Google Fonts remain a display-swap external resource; the deployed portrait is 58 KB and explicitly prioritized in the Hero.

### Phase 2 Foundation Record

- Angular: `22.3.4`; Angular CLI: `22.3.2`; Tailwind CSS: `4.3.5`.
- Node.js: `22.23.2`; npm: `10.9.8`. The Node version is recorded in `.nvmrc`.
- Development: `npm start`.
- Production build: `npm run build`.
- Cloudflare Pages build output directory: `dist/gowtham-portfolio/browser`.
- The build prerenders the home page and requires no runtime Node.js server. The local development server uses Node.js during development only.
- Verification: production build succeeded, one route was prerendered, and two component tests passed. No deployment has been performed.

## 9. Information to Confirm Before Publication

- Education details are confirmed for both entries: B.Tech and PG Diploma, including institutions and periods.
- Exact job titles, employment dates, ordering, and approved descriptions of individual contributions.
- Resume download: `public/resume.pdf`, attached as `Gowtham_P_Raj_Resume.pdf` in the Hero and Contact sections.
- Approved public screenshots and permissions for enterprise projects; any links for SMARTShip or DWP that can be shared publicly.
- Preferred production domain, if any, plus permission to publish the supplied photograph and professional details.

## References

- [Angular release and support schedule](https://angular.dev/reference/releases)
- [Angular version compatibility](https://angular.dev/reference/versions)
- [Angular static and hybrid rendering](https://angular.dev/guide/ssr)
- [Tailwind CSS with Angular](https://tailwindcss.com/docs/installation/framework-guides/angular)
- [Cloudflare Pages build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/)
- [Cloudflare Pages serving and SPA behavior](https://developers.cloudflare.com/pages/configuration/serving-pages/)
- [Cloudflare Angular guidance](https://developers.cloudflare.com/pages/framework-guides/deploy-an-angular-site/)