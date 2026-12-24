# Building Bets2win: A CMS-First iGaming Showcase

When I set out to build [**Bets2win**](https://bets2win.in/), I knew early on that the hardest part of an iGaming showcase website is not launching it once—it is keeping it fresh. New games go live every month, product pages evolve, legal links shift, and sales campaigns need updated headlines and calls to action right away.

Instead of hardcoding every page and forcing content updates through a developer, I built Bets2win around a custom, structured **Content Management System (CMS)**. The public website is intentionally a reflection of what editors assemble inside the admin dashboard.

This post walks through how Bets2win is put together—focusing on the editing experience, layout system, game catalog, safety rails, and how every piece shows up on the live site.

---

## 1. One Control Room for Platform and Content

From the start, I split the admin dashboard into two clear groups in the sidebar:

- **Platform:** Analytics & Overview, Categories, Games Catalog, Enquiries, and Admin Team.
- **CMS:** Pages, Hero Carousel, Site settings, and Footer.

That separation keeps daily operations simple. Anyone checking how games are performing sits right beside the tools to update a landing page, swap a hero banner, or adjust a footer link—no bouncing between disconnected tools.

![Bets2win admin dashboard overview showing traffic metrics, top played games, visited routes, and sidebar navigation](./images/b2w-admin-home.webp)

The landing overview brings live signals together at a glance: total game plays, total page views, published games versus drafts, and category counts. Below that sit leaderboards for top played titles, top visited routes, and category distribution, so content decisions can follow what visitors actually click and play.

---

## 2. Leading With the Hero Carousel

The first thing visitors see on Bets2win is a full-bleed hero showcase designed to highlight flagship solutions—like the RGS architecture, game portfolio, or turnkey casino platform.

![Live Bets2win homepage hero section showcasing complete iGaming platform solutions](./images/b2w-web-hero-igaming.webp)

Every headline, accent color, bullet card, background visual, and CTA button in that hero comes straight from the CMS. Editors can turn slides on or off, adjust their order, and update messaging for campaigns without waiting for a release cycle.

---

## 3. Composing Pages Like Building Blocks

Rather than giving editors a giant blank document where spacing and typography easily drift off-brand, Bets2win treats every page as an ordered stack of **layouts**.

Opening any page—such as **RGS Solutions** (`/rgs-solutions`)—presents two straightforward areas:

1. **Page settings:** Title, URL slug, SEO description, and a single **Published** toggle.
2. **Layouts:** The vertical stack of sections that make up the page, complete with drag handles to reorder, an **Active** status badge, quick edit and delete buttons, and an **Add new layout** slot at the bottom.

![Bets2win page editor for the RGS Solutions page showing page settings and the ordered list of layout sections](./images/b2w-admin-editing-a-page.webp)

This makes page redesigns low-risk. Need to move a features band above a rich-text breakdown? Drag it up. Need to temporarily hide a section while copy is under review? Toggle it inactive without deleting your work.

### Picking the Right Layout Visually

When an editor clicks **Add layout**, they do not have to guess what a layout name means. A visual picker displays simplified previews of every available page block so the structure is obvious before a single word is typed:

- **Feature Card:** Present capabilities as an ordered set of cards.
- **Gamelist:** Select catalog categories and display live games automatically.
- **Features:** Present value propositions with concise icons and descriptions.
- **Rich Text:** Write formatted long-form content.
- **Hero:** Pair headlines, supporting copy, and visuals with clear CTAs.
- **Grid:** Show concise strengths or stats in a clean multi-column layout.

![Add a layout modal in the Bets2win admin showing visual previews for Feature Card, Gamelist, Features, Rich Text, Hero, and Grid](./images/b2w-admin-pick-a-layout.webp)

Because the picker only offers layouts designed for the Bets2win visual system, every new page automatically matches the brand's dark theme, contrast, and spacing.

---

## 4. Deep Editing Without Breaking the Design

Good CMS forms balance freedom with guardrails. Inside a layout editor—here, the **Hero** section for RGS Solutions—editors can shape every meaningful detail while the website handles alignment, sizing, and responsiveness.

### Rich Copy and Smart Anchors

At the top of the editor sit the controls that keep content organized across the site:

- An **Active** switch to publish or pause the section independently of the whole page.
- A **Section name** that doubles as a readable label inside the page list and powers jump-links to that exact spot.
- An **Update anchor ID** toggle so renaming a label never accidentally breaks links pointing to the section unless you choose to update it.
- Rich-text editors for **Heading**, **Sub-heading**, and **Description**—including inline color accents (like highlighting key words in lime green) so headlines keep the brand's signature look.

![Top half of the Hero layout editor showing active state, section name, anchor ID toggle, and rich-text editors for heading, sub-heading, and description](./images/b2w-admin-edit-a-layout-1.webp)

### Responsive Backgrounds and Context-Aware CTAs

Scrolling further down the same editor reveals visual presentation and navigation controls:

- **Alignment:** Choose left, center, or right layout alignment.
- **Background:** Switch between a solid color **Fill** or an **Image**, with separate **Desktop** and **Mobile** tabs so artwork frames cleanly on every screen size.
- **Call to action:** Add up to two buttons, each styled from approved button themes (`Primary`, `Primary invert`, `Secondary`, `Secondary invert`, `Outline`, `Transparent`).

![Bottom half of the Hero layout editor showing alignment, desktop and mobile background images, and call-to-action destination picker](./images/b2w-admin-edit-a-layout-2.webp)

The small detail that saves the most headaches is the **Destination** picker. Instead of asking editors to type fragile URLs or remember `#enquiry-form`, buttons can point directly to a **Page**, a specific **Section** (even straight to `Footer → Enquiry form`), a website, email, WhatsApp, Telegram, or phone number.

---

## 5. Safety Rails When Things Change

In a connected CMS, deleting a page isn't an isolated action—that page might be linked in the footer or attached to a CTA button on another landing page. Broken links quietly hurt trust and conversions.

To prevent dead ends, Bets2win checks references before deleting a page. If a page like **Privacy Policy** is currently linked in the footer or referenced by a CTA, the admin stops and explains the exact impact:

![Delete confirmation modal warning that Privacy Policy is referenced by a footer link and offering Delete & cascade](./images/b2w-admin-delete-cascade.webp)

Editors get a clear choice: **Cancel** to rethink the change, or **Delete & cascade** to remove the page and automatically clean up the footer links and CTAs pointing to it. No ghost links left behind.

---

## 6. A Live Game Catalog Wired Into the CMS

Because Bets2win is an iGaming showcase, games are first-class content. The **Games Catalog** in the admin organizes every title with workflow tabs—**All**, **Published**, **Drafts**, **Featured**, and **Coming Soon**—alongside category filters and instant search.

![Bets2win admin Games Catalog showing filter tabs, published titles, and the hoverable game metadata popover](./images/b2w-admin-gamelist.webp)

Hovering over a game's metadata reveals the numbers operators care about—RTP, volatility, reels, paylines, rating, and category—without cluttering the table view.

### One Source of Truth on the Web

Because the **Gamelist** layout pulls directly from this catalog, editors never have to rebuild game cards manually when a new title ships. Flipping a game from Draft to Published automatically surfaces it in the **Our Game Portfolio** section with working category filters (`All`, `Video Slots`, `Instant Win`, `Crash`).

![Public Bets2win game portfolio showing category tabs and published game cards](./images/b2w-web-gamelist.webp)

Each title also opens a dedicated **Game Detail** page across desktop and mobile. The hero banner, **Trailer** and **Play Demo** actions, **Game Specification** cards, screenshot carousel, and **Overview** copy all come together using the same CMS-backed layout approach—so every game looks rich and consistent without custom one-off page coding.

![Bets2win Festive Bonanza game detail page across desktop and mobile views showing specifications, trailer and demo buttons, and overview carousel](./images/b2w-web-game-detail.webp)

---

## 7. Global Branding, Compliance, and the Footer

Some content belongs to the whole website rather than a single page. The **Site settings** screen centralizes global identity and fallback metadata:

- **Site title**, **Title template** (for example, `%s | Bets2win`), and **Default Site description** for search engines.
- Upload slots for the shared **Logo**, **Favicon**, and **Default OG Image**.
- Compliance controls, including where the **age verification popup** should trigger (such as right before clicking **Play demo**).
- A rich-text **Credits** line displayed at the bottom of the footer.

![Bets2win admin Site settings page covering branding, SEO defaults, logo uploads, age verification trigger, and footer credits](./images/b2w-admin-site-settings.webp)

---

## 8. Performance & Lighthouse Scores

A CMS-driven site only feels great if the public frontend stays fast as content grows. Here are the Google PageSpeed Insights (Lighthouse) results for [bets2win.in](https://bets2win.in/), captured right after release—so these aren't the final, fully tuned numbers yet:

- **Desktop:** **91** Performance, **98** Accessibility, **96** Best Practices, **92** SEO (`0.3 s` FCP, `0` CLS).
- **Mobile:** **84** Performance, **93** Accessibility, **96** Best Practices, **92** SEO (`1.1 s` FCP, `0` CLS).

![Side-by-side Google PageSpeed Insights reports for bets2win.in showing Desktop (91 Performance, 98 Accessibility, 96 Best Practices, 92 SEO) and Mobile (84 Performance, 93 Accessibility, 96 Best Practices, 92 SEO)](./images/b2w-web-lighthouse-score.webp)

---

## 9. What Made This Approach Work

Looking back at building Bets2win, a few product choices mattered far more than any single piece of technology behind the scenes:

- **Structured blocks beat blank canvases:** Editors move faster when layouts already look right on desktop and mobile.
- **Visual pickers reduce onboarding:** Seeing a layout thumbnail removes guesswork for non-technical teammates.
- **Shared destinations prevent broken links:** Linking by page or section—and cascading cleanups on delete—keeps navigation trustworthy over time.
- **Live catalog integration cuts duplicate work:** Managing a game once keeps the admin table, portfolio grid, and detail pages permanently in sync.
- **Global settings keep branding effortless:** One screen governs SEO fallbacks, logos, compliance gates, and footer credits.

---

## 10. Summary

- Bets2win pairs an **admin control room** (Platform + CMS) with a sleek public showcase driven almost entirely by structured content.
- Pages are built from **ordered, toggleable layouts**—Feature Card, Gamelist, Features, Rich Text, Hero, and Grid—picked visually and rearranged with drag and drop.
- Individual editors balance **creative control** (inline accent colors, desktop/mobile backgrounds, button themes) with **built-in guardrails** (anchor protection and destination pickers).
- **Cascade delete warnings** protect the site from dangling footer links and dead CTA buttons when referenced pages are removed.
- The **Games Catalog** feeds both the live portfolio grid and multi-device **Game Detail** pages automatically.
- **Site settings** and the **CMS-driven footer** centralize branding, SEO defaults, age verification triggers, legal navigation, and lead enquiries.

---

## 11. Conclusion

Building Bets2win taught me that the best CMS is not the one with the most knobs—it is the one that makes the right layout the easiest choice. By giving teams visual building blocks, smart links, safe deletion, and a single source of truth for games and branding, the site stays fast to update long after launch day.
