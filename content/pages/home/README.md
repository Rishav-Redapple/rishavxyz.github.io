# Hi, I'm Rishav
**Software Engineer**

<div data-links-on="html">

[Gmail](mailto:rishav.m.19.02@gmail.com) | [GitHub (Personal)](https://github.com/rishavxyz) | [GitHub (Work)](https://github.com/Rishav-Redapple) | [LinkedIn](https://linkedin.com/in/rishavxyz)

</div>

<div data-links-on="print">

[rishavxyz.github.io](https://rishavxyz.github.io/) &nbsp; | &nbsp; [rishav.m.19.02@gmail.com](mailto:rishav.m.19.02@gmail.com)

[github.com/rishavxyz (personal)](https://github.com/rishavxyz) &nbsp; | &nbsp; [github.com/Rishav-Redapple (work)](https://github.com/Rishav-Redapple) &nbsp; | &nbsp; [linkedin.com/in/rishavxyz](https://linkedin.com/in/rishavxyz)

</div>

---

I'm a software engineer with 2 years of experience building web applications and backend systems. Primarily focused on TypeScript, and Next.js, with hands-on experience in API design, database-backed systems, authentication, performance optimization, and security. Outside product work, I build developer tools and explore functional programming, parsers, and LLM workflows and token optimizations.

<!-- bloglist:first -->

## Experience

**Web Developer @ Red Apple Technologies Pvt. Ltd. | *Jan 2025 - Present***

### Bets2Win — B2B showcase for the company's games and remote gaming server

*Tech Stack: Next.js, React, Hono, Drizzle ORM, PostgreSQL, TypeScript, Zod, shadcn/ui, Sharp, Motion*

- Built a Turborepo monorepo spanning the public website, admin CMS, backend API, and shared schemas, enabling content and site-setting changes without application redeployments.
- Designed a server-rendered, content-driven CMS with reusable block layouts, end-to-end typed Hono RPC, shared Zod validation, versioned cache invalidation, and rate-limited APIs.
- Implemented structured rich-text rendering from Lexical AST nodes rather than raw string manipulation; built a content-addressed Sharp upload pipeline with LQIP and responsive image assets.
- Delivered an accessible admin experience and polished public UI; the site was indexed by Google within a month and achieved desktop Lighthouse scores of 91 Performance, 98 Accessibility, 96 Best Practices, and 92 SEO, with 0 CLS in the measured run.

### Playzhub — Gaming platform web frontend and administration

*Tech Stack: Next.js, React, SWR, JWT, JavaScript*

- Refactored a legacy, untested Next.js application by decomposing monolithic components, extracting nine header modals, and introducing lazy-loaded modules and shared request caching.
- Improved loading performance through SWR and module-level caching with TTLs, in-flight request deduplication, and image optimization; reduced CLS to 0.03, raised Lighthouse Performance from 18 to 57, and approximately halved backend load.
- Resolved recurring production issues across OTP/OAuth authentication, onboarding, persisted Redux state, and cache isolation, using defensive token gating and live API state to prevent stale UI and unnecessary unauthorized requests.
- Hardened admin password reset with two-step OTP and single-use token verification, rate-limiting safeguards, and audit visibility for suspicious activity.
- Contributed to product and release architecture, including influencer campaign attribution and payout rules, tier/points progression, three-level admin RBAC with JWT role claims, feature flags, semantic-version release tags, and a cherry-pick hotfix workflow.

### Playzhub Influencer Dashboard — Creator campaign, analytics, and payouts portal

*Tech Stack: Next.js, React, TypeScript, shadcn/ui, Zod, Sharp, JWT*

- Built the dashboard end-to-end with Next.js App Router, Server Actions, and strict TypeScript, including httpOnly JWT authentication, proxy-based route verification, campaign and referral management, tournament submissions, analytics, and profile/KYC workflows.
- Created resilient API handling with a unified `fetcher` that recognizes business failures in HTTP 200 responses, alongside component error boundaries, explicit request states, defensive input normalization, and schema validation.
- Designed payout and account-management experiences covering earnings, payment methods, tax thresholds, transaction history, and KYC states; documented temporary client-side workarounds where backend fields were not yet available.


## My projects

- **[Zero-dependency static site generator](https://github.com/rishavxyz/rishavxyz.github.io)**

  Bun-based Markdown-to-HTML generator using built-in APIs (`Glob`, `HTMLRewriter`, and async I/O); powers this website, which scores 100 across all Lighthouse categories.

- **[Lambda calculus interpreter](https://github.com/rishavxyz/lambdac)**

  TypeScript parser and evaluator built with monadic functions `Maybe` and `Either`; parse failures are represented as values with line and column information. [Includes an online playground](https://rishavxyz.github.io/lambdac).

- **[RIN (Reduced Interface Notation)](https://github.com/rishav-Redapple/rin)**

  Converts JSON to a human-readable compact schema reducing LLM token count by ~40%; designed encode JSON data for LLM prompts. It can also generate TypeScript interfaces from JSON and vice-versa.

- **[IST (Issue Tracker)](https://github.com/Rishav-Redapple/ist)**

  Local-first, project-based CLI issue tracker with async codebase scanner that discovers TODO/FIXME comments using `Bun.file` API and synchronizes them with a local SQLite database. Uses a self-contained `tasks/` directory for decentralized, project-scoped storage. Features full CRUD operations, a JQL-like query language for filtering issues.


## Skills

- **Frontend:** React, Next.js, TypeScript, JavaScript, shadcn/ui, Accessibility
- **Backend & Data:** Node.js, Bun, Hono, PostgreSQL, Drizzle ORM, Zod
- **Engineering:** API design, JWT, RBAC, caching, performance optimization, security
- **Other:** Functional programming, parsers, interpreters, Core Web Vitals, Lighthouse, Git
