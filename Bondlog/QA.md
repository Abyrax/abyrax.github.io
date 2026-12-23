# BondLog website — QA note

## 23 December 2026 — Big hero rope logo (CSS v36, JS v23)

- Replaced the hero chip (“BondLog · private relationship journal”) on `Website/index.html` with a standalone large brand mark: the transparent lime rope logo in Dark and the square app icon in Light (existing brand-swap behavior), sized `clamp(116px, 15vw, 180px)` on desktop and `clamp(112px, 30vw, 148px)` centered below 900px. The large 192×192 asset is used at full resolution (no blur), with a soft violet/charcoal drop shadow. The chip markup and CSS were removed; the logo joins the hero rise animation; no other hero copy, CTA, phone demo, or layout changed.
- Cache key updated to `styles.css?v=36` on all four pages; `app.js` remains `app.js?v=23`.
- Verification: `node --check Website/app.js`; the website QA harness (temporary copy writing to new `Website/qa/review-2026-12-23-hero-logo/`) passed at 320/375/390/834/1024/1440 px with no horizontal overflow, broken anchors, missing alt text, unnamed links, or JS exceptions. Inspected Dark 1440/1024 and mobile 390/320, plus Light 1440/390/320 hero captures; no clipping, overlap, or unexplained whitespace. No app source, localization, widget, purchase, data, version/build, historical artifact, or external backup changed; live site is not republished (CSS v36 is local only).
- Evidence: [Hero Dark 1440](qa/review-2026-12-23-hero-logo/desktop-hero.png), [Hero Light 1440](qa/review-2026-12-23-hero-logo/hero-light-1440.png), [Hero Dark 1024](qa/review-2026-12-23-hero-logo/hero-dark-1024.png), [Hero Dark 390](qa/review-2026-12-23-hero-logo/mobile-hero.png), [Hero Light 390](qa/review-2026-12-23-hero-logo/hero-light-390.png), [Hero Dark 320](qa/review-2026-12-23-hero-logo/width-320.png), [Hero Light 320](qa/review-2026-12-23-hero-logo/hero-light-320.png).

## 23 December 2026 — App-sync copy and demo polish (CSS v35, JS v23)

- Audited the live site against the current iOS workspace and refinement records, then updated the local source (not yet republished). This supersedes the stale deployment status in the 11 December entry: the live site is serving the 11 December iOS 18/26/27 copy; the new polish source is local only. No Git operations were performed.
- Copy accuracy: replaced obsolete **memory cues** with **Notes** across landing JSON-LD, the Dates and notes card, FAQ, Support, and Privacy Policy; updated the Privacy Policy date to 23 December 2026 and aligned `Release/PRIVACY_POLICY.md`. Replaced “Calculated on this iPhone” with “Calculated on this device” in the landing demo, rotating insight card, feature vignette, and `app.js` titles. Clarified the Free plan’s two-category total including starter Family and Friends, the actual Free day-based Keep in Touch modes plus one-time reminders, the Language row opening system language settings, the sparse-data “Not enough data yet” behavior, Plus’s 90-day and one-year ranges, Gaps lens, typical-gap chart, period comparisons, channel trends, and Weekly review. Aligned `Release/SUPPORT.md`.
- Demo/visual sync: Reach out now shows **Weekly review**, **Log** + **Later**, a Reminder due reason, and a card chevron; removed the legacy Open Person button, inline snooze chips, and visible Remind Me Later row button. People copy now says List or Gallery and card or row, the invented Add Person subtitle is gone, and Gallery/List pickers are icon-only. The initiator question is semibold primary; General stats uses **You reached out** / **They reached out**; insight examples use current titles/bodies and device-neutral footers; Contact rhythm shows Activity/Calendar/When lenses and “Days with logged contact.” The 23 November native People List capture was reviewed and retained because List remains a supported, representative current layout.
- Cache keys updated to `styles.css?v=35` and `app.js?v=23` on all four pages; `sitemap.xml` comment updated to production paths.
- Verification: `node --check Website/app.js`; JSON-LD parses; local links and anchors valid; the existing website QA harness, run from a temporary copy with output redirected to `Website/qa/review-2026-12-23-polish/` so historical evidence was not overwritten, passed at 320/375/390/834/1024/1440 px with no horizontal overflow, broken anchors, missing alt text, unnamed links, or JavaScript exceptions. Focused CDP checks passed for filters, both initiators → channel → Undo, tabs, stats range updates, insight rotation, and icon layout pickers with zero JS exceptions. Visually inspected Dark and Light desktop features/People, 320/390 feature cards, 390 Support, and Light phone Reach out/General stats/People.
- Evidence: [Features Dark 1440](qa/review-2026-12-23-polish/desktop-features.png), [Features Light 1440](qa/review-2026-12-23-polish/polish-features-1440-light.png), [People Light 1440](qa/review-2026-12-23-polish/polish-people-1440-light.png), [Features Dark 390](qa/review-2026-12-23-polish/polish-features-390-dark.png), [Features Light 320](qa/review-2026-12-23-polish/polish-features-320-light.png), [People Dark 390](qa/review-2026-12-23-polish/polish-people-390-dark.png), [Reach out card Dark 1440](qa/review-2026-12-23-polish/polish-reachout-1440-dark.png), [Reach out phone Dark](qa/review-2026-12-23-polish/phone-reachout.png), [Reach out phone Light](qa/review-2026-12-23-polish/polish-phone-reachout-1440-light.png), [Stats phone Light](qa/review-2026-12-23-polish/polish-phone-stats-1440-light.png), [Initiator question phone](qa/review-2026-12-23-polish/phone-select.png), [Support Dark 390](qa/review-2026-12-23-polish/polish-support-390-dark.png), [Support Dark 1440](qa/review-2026-12-23-polish/page-support.png).
- Not verified: republication and deployed-page verification for this polish pass, other browser engines, physical touch/VoiceOver, full accessibility appearance modes, and localized website copy (the site remains English-only). Website-only change; no app source, localization catalog, widget, purchase, data, version/build, historical artifact, or external backup changed.

## 11 December 2026 — Explicit iOS/iPadOS 18, 26, and 27 support

- The landing structured data, **At a glance** panel, landing FAQ, and Support page now name iOS and iPadOS 18, 26, and 27 instead of only the iOS 18+ floor. This matches the app’s 18.0 deployment target, the live App Store 1.1 listing (minimum iOS 18.0), and current 26/27 support; `Release/SUPPORT.md` carries the same answer. No layout, feature, pricing, privacy, URL, CSS, or JavaScript changes.
- `node Scripts/website_qa.mjs` passed at 320/375/390/834/1024/1440 px: one `h1` per page, no missing alt text, unnamed links, broken anchors, horizontal overflow, or JavaScript exceptions. The Support page still fits 320 px.
- Inspected the refreshed Dark desktop full page, 390 px full page, 320 px viewport, and Support page. The longer At a glance detail wraps cleanly with no overflow.
- Evidence: [At a glance 1440](qa/review-2026-12-11-ios-versions/01-glance-1440-dark.png), [At a glance 390](qa/review-2026-12-11-ios-versions/02-glance-390-dark.png), [At a glance 320](qa/review-2026-12-11-ios-versions/03-glance-320-dark.png), [FAQ 1440](qa/review-2026-12-11-ios-versions/04-faq-1440-dark.png), [FAQ 390](qa/review-2026-12-11-ios-versions/05-faq-390-dark.png), [Support 320](qa/review-2026-12-11-ios-versions/06-support-320-dark.png), [Support 1440](qa/review-2026-12-11-ios-versions/07-support-1440-dark.png).
- The two changed pages are committed in the local production Pages checkout (`Desktop2/Github/abyrax.github.io`) as `c1f37f6`; the push failed because this environment has no GitHub credentials. The live site still serves the iOS 27 copy.
- Not verified: publication, deployed responses, other browser engines, physical touch/VoiceOver, or live App Store destination. Website-only change; no app build/install, localization, widget, purchase, or data change. Cache keys are unchanged because only copy changed.

## 2 December 2026 — Feature card polish and capability review

- The feature previews follow their copy at a consistent gap. The archive and Settings previews share an inset layout, and the archive action moves below the name on narrow screens. The older website captures show the previous card spacing and copy.
- Compared the landing page and Support with the app source and live App Store listing. The site now covers iPad, logging and Undo on every Home Screen widget size, editing or deleting past interactions, Log with Reminder, yearly date alerts, reminder defaults, and category reassignment.
- The existing Chrome checks passed at 320, 375, 390, 834, 1024, and 1440 px. Inspected the final card pair in Light and Dark at 1440 px and in Dark at 320 and 390 px. Verified the archive example’s Unarchive and Undo, local links and anchors, and all three App Store links. Other browsers and assistive technologies were outside this check.

## 23 November 2026 — Worldwide launch URL and support retention

- The canonical route is `https://abyrax.com/Bondlog/`. The staged ZIP contains the case-sensitive `Bondlog/` folder. In-app Privacy and Terms links, the metadata draft, sitemap, and canonical tags match.
- Verified the 17 packaged files and checked Privacy, Terms, and Support in Chrome on 320px, 390px, and 1440px layouts in both themes. Earlier screenshots predate the retention and privacy-rights copy.
- The Privacy draft uses a proposed 90-day period for routine closed support requests in the active mailbox. Confirm the operational policy and Zoho archive or forwarding settings before publishing. All four public URLs returned HTTP 404.

## 23 November 2026 — Legal review follow-up

- Updated the Terms, Privacy and Support pages for Apple’s renewal billing window, notification cleanup on reset, GitHub Pages security logging, Zoho Mail routing and Apple diagnostics.
- The site was staged under `bondlog/` in a temporary checkout of the production GitHub Pages repository. Chrome passed local links, Support anchor placement and overflow checks in Light and Dark at 320px, 390px and 1440px.
- Ahmet Burak Yuksel is confirmed as BondLog’s individual operator. The staged pages and website package name him. GitHub write access and confirmation of launch markets and mailbox retention are pending. Earlier page screenshots show the previous copy.

## 23 November 2026 — Privacy, Terms, and Support (CSS v32)

- Rewrote the three page bodies and aligned the landing-page answers about offline use, backups, and troubleshooting. Support has links to its task headings.
- The existing Chrome harness completed. Focused checks verified local links, one main heading, no horizontal overflow, and unobstructed support anchor targets at 320px, 390px, and 1440px in Light and Dark. Screenshots are in `/tmp/BondLog-Policies-20261123/website/`. The previous policy and support screenshots are historical.
- The planned public overview, Privacy, Terms, and Support URLs all returned HTTP 404. Production hosting, logging settings, and deployed-page verification remain open.

## 23 November 2026 — App UI sync and frontend/UX polish (CSS v31)

Audited the current iOS source against the page and updated the copy and interactive demo for the 21–22 November changes. The former 2×2 People action grid is no longer shown anywhere on the site.

- People: tapping a row now opens the full-width swipe panel with a lime outline; tapping the row again closes it, and the profile chevron opens the person page. The demo uses List view: a row opens an attached swipe panel, with no action tiles, close button, or footer; the Gallery layout is not shown. Emoji avatars replace initials. Filtering Friends hides Maya’s row and panel, and All restores them. The profile keeps Log Interaction, Reminders, Special Dates, and Notes.
- Feature order: the grid now has ten cards in a logging → follow-up → context → understanding → manage → customize order — Log it in a swipe, Log from your Home Screen, Reach out, Reminders, Dates/notes, See where you stand, Facts, The bigger picture, Organize, Make it yours. The In Person/Call/Message/Video choices moved into the Log card, so the separate Four ways card was removed. The widget card now names small, medium, and large sizes and says you don’t need to open the app every time. Visible iPad references were removed; the site now presents iPhone only.
- People and layout: rebuilt the People section as a two-column split — copy plus three proof points on the left, the current 340px List capture on the right — and simplified the ten-card feature grid to two equal columns. The Log card now shows the complete slide → channel sequence, the widget card is second, and the separate Four ways card is gone.
- Accessibility/UX: added skip links to Privacy, Terms, and Support with focusable main targets, made the landing skip link fixed so it appears without scrolling, and added a polite live region that announces the demo’s channel choices, Undo, filters, and screen changes. The mobile menu summary is now named “Menu.” Axe-core 4.10.2 reports zero violations on all four pages at 1440 and 390px in both themes; Lighthouse 13.6 scores 98 Performance, 100 Accessibility, 100 Best Practices, and 100 SEO. These automated checks do not replace physical VoiceOver testing.
- Performance: the People capture ships as a 30 KB AVIF with a 104 KB JPEG fallback; the 1.9 MB source PNG was moved out of the web root and remains in the design folder.
- Feature copy now covers Contact rhythm (range selector, week/month taps, Recent History, free 7/30 days, Plus 90 days, monthly heatmap for the year, all time, typical-gap chart, and period comparisons); Basic and Plus Insights (typical-gap and two-period channel comparisons, one matching preview free, photo-row filter); dated notes on profiles and People cards; reminder status, test notifications, and Hide names in reminders; Language and Default channel; Mark done and the Plus Weekly review; subscription management; and Troubleshooting. A new FAQ explains where Troubleshooting lives, and the JSON-LD feature list was refreshed.
- Support and Privacy now match: the People question describes the swipe panel and chevron, the reminders answer covers notification status, tests, and name hiding, the insights answer separates Basic and Plus, and the purchase answer points to Settings → BondLog Plus for Manage Subscription and Restore Purchases. The privacy fine print mentions hiding names in alerts.
- Replaced the 19 November app captures with a current 1206×2622 simulator capture: People in List in Light with Maya selected and Priya below her. Emoji avatars replace initials. The capture used the in-memory `-uiTesting` store, one logged call, and fictional people; the capture helper was removed after the run. The page uses a 720×1565 AVIF with a JPEG fallback, displayed at ≤340px. The full-resolution copy and provenance are in [`Release/Design/20261123/website-refresh`](../Release/Design/20261123/website-refresh/README.md); the 19 November action-grid captures are historical.
- `node --check Website/app.js` and `node Scripts/website_qa.mjs` pass with 24 captures: one `h1` per page, no missing alt text, unnamed links, broken anchors, horizontal overflow, or JS exceptions at 320/375/390/834/1024/1440px. Both themes were inspected at 1440, 390, and 320px. Demo checks pass for filter → panel visibility, You/Them selection, Call confirmation, Undo/focus return, and Settings/People tabs. CSS cache key is `styles.css?v=31`; JavaScript is `app.js?v=21`.
- Evidence: [People Dark 1440](qa/review-2026-11-23-app-sync/01-people-1440-dark.png), [People Light 1440](qa/review-2026-11-23-app-sync/01-people-1440-light.png), [demo Light 1440](qa/review-2026-11-23-app-sync/02-demo-1440-light.png), [features Light 1440](qa/review-2026-11-23-app-sync/03-features-1440-light.png), [features Dark 1440](qa/review-2026-11-23-app-sync/03-features-1440-dark.png), [open troubleshooting FAQ](qa/review-2026-11-23-app-sync/04-faq-troubleshooting-1440-dark.png), [demo 390 Light](qa/review-2026-11-23-app-sync/05-demo-390-light.png), [Settings demo 390 Light](qa/review-2026-11-23-app-sync/06-demo-settings-390-light.png), [Friends filter 390](qa/review-2026-11-23-app-sync/07-demo-filter-friends-390.png), [demo 320](qa/review-2026-11-23-app-sync/08-demo-320-dark.png), [People 320](qa/review-2026-11-23-app-sync/09-people-320-dark.png), [skip link 390](qa/review-2026-11-23-app-sync/10-skip-link-390.png), [People 390](qa/review-2026-11-23-app-sync/11-people-390.png), [Support page](qa/page-support.png).
- Not verified: deployment and response headers, other browser engines, physical touch/VoiceOver, full accessibility appearance modes, localized website copy (the site remains English-only), and the live App Store destination. The capture run and the existing People UI test passed on the simulator; physical-device rendering of these exact frames was not checked. Website-only change: no app code, string catalog, widget, purchase, or owner data changes.

## 22 November 2026 — Page polish: short-version panel, lighter captures, copy passes (CSS v23)

Added one compact **At a glance** panel between the demo and People instead of another full section. It reads “The short version / A quiet system for staying close.” and carries four verified facts: iPhone & iPad on iOS 18 or later; 30 languages with Dynamic Type and VoiceOver; four logging channels; on-device privacy with no account, sync, or ads. Every claim already appears elsewhere on the page; no pricing section was added because the FAQ still owns the Free vs Plus answer.

- Panel layout: two columns above 960px, stacked at ≤960px, facts 2×2 until 520px and one column at ≤520px. Fact details use `text-wrap: pretty` to avoid short last lines at tablet widths. The 1024px two-column minimum was rechecked after the first breakpoint (860px) left 193px fact cards with wrapped labels; 960px now stacks cleanly.
- At ≤360px the large CTA drops to 17px with 18px side padding, so “Coming soon to the App Store” stays on one line at 320px (52px tall instead of 77px). Larger widths keep the 19px button.
- Replaced the two 1206×2622 PNG app captures with 720×1565 JPEG derivatives from the same frames, displayed at ≤280px (2.5× headroom). Combined weight drops from 3.4 MB to about 217 KB; the PNG originals stay in `assets/app/` and `Release/Design/20261119/website-palette/`. Provenance and the `ffmpeg -q:v 3` command are in [`assets/app/README.md`](assets/app/README.md).
- Copy: the journey lede now says one setup plus two repeated steps; the Insights card sentence no longer comma-splices; the “Is it free?” FAQ answer is split into two paragraphs for scanning; the panel lede and the Four channels detail were tightened to fit the compact layout.
- `node --check Website/app.js` and `node Scripts/website_qa.mjs` pass: one `h1` per page, no missing alt text, unnamed links, broken anchors, horizontal overflow, or JS errors at 320/375/390/834/1024/1440px. Both themes were also checked at 1024, 960, 390, and 320px, and the panel was inspected at 1440px in both themes. CSS cache key is `styles.css?v=23`; JavaScript stays at `app.js?v=19` from the Video Sharing pass.
- Evidence: [Dark hero and panel context](qa/review-2026-11-22-polish/01-top-1440-dark.png), [Light context](qa/review-2026-11-22-polish/01-top-1440-light.png), [panel Dark 1440](qa/review-2026-11-22-polish/02-glance-1440-dark.png), [panel Light 1440](qa/review-2026-11-22-polish/02-glance-1440-light.png), [panel Light 1024](qa/review-2026-11-22-polish/03-glance-1024-light.png), [panel Dark 960 stacked](qa/review-2026-11-22-polish/04-glance-960-stacked-dark.png), [panel Light 390](qa/review-2026-11-22-polish/05-glance-390-light.png), [panel Dark 320](qa/review-2026-11-22-polish/05-glance-320-dark.png), [People and app captures 390](qa/review-2026-11-22-polish/06-people-390-dark.png), [open FAQ answer](qa/review-2026-11-22-polish/07-faq-open-1440.png), [journey](qa/review-2026-11-22-polish/08-journey-1440.png), [320px CTA](qa/review-2026-11-22-polish/09-cta-320.png).
- The dark profile capture shows the in-app Pro teaser through the floating tab bar’s glass as a lime smear. It is the app’s real rendering, not a JPEG artifact; the derivative was left unretouched and the copy still says “matching glass actions.” Superseded 23 November: the showcase is now a single List capture with emoji avatars.
- Both app captures predate the 22 November People card/slider changes, so the Light frame still shows the former 2×2 action grid. The interactive demo and the Support FAQ (“compact glass panel gives you Log Interaction, Reminders…”) also describe that former panel. Superseded 23 November: captures, demo, and Support copy were synced to the current flow.
- Not verified: deployment and response headers, other browser engines, physical touch/VoiceOver, forced-colors/print styles, and the live App Store destination. Website-only change: no app build/install, localization, widget, purchase, or data change.

## 21 November 2026 — Dark theme by default with a Light switch (CSS v21)

BondLog now opens in Dark and offers a Light/Dark switch in the upper dock on every page. Both themes use only the app’s four base colors — Deep Charcoal `#18181C`, Electric Violet `#723BFA`, Acid Lime `#B9F500`, WhiteSmoke `#F5F5F5` — with derived tints. Light keeps the previous look, layout, copy, and behavior.

- Dark canvas and surfaces are violet-tinted charcoal; body text is WhiteSmoke; secondary text and links use derived white/violet tones. Cards, charts, the phone glass, FAQ rows, comparisons, and form controls follow the active theme. The privacy band, widget vignette, and footer stay charcoal in both themes with subtle borders. Marketing chart bars are Violet on Light and Lime on Dark. Navigation, hero badge, and doc bars use the transparent lime rope mark in Dark; Light keeps the square app icon.
- The dock control is a `role="switch"` button named “Dark mode” with `aria-checked` and a title that names the next appearance. Desktop shows the current mode label and a sun/moon icon; at ≤640px only the icon remains. A saved `bondlog-theme` value is applied by a pre-paint head snippet, so a Light preference does not flash Dark on load or navigation. First-time visitors get Dark regardless of device appearance; the site does not follow `prefers-color-scheme`. `meta[name=theme-color]` follows the theme and Dark declares `color-scheme: dark`.
- `node --check Website/app.js` and `node Scripts/website_qa.mjs` pass in the new default Dark mode: one `h1` per page, no missing alt text, unnamed links, broken anchors, horizontal overflow, or JS errors. The harness captures in `Website/qa/` are now Dark and supersede the earlier Light captures there. The harness now forces reveal/lazy state for full-page captures and treats a shot without a selector as the visible viewport, so `mobile-hero` and `width-320` are fold-sized.
- Both themes were checked at 320, 360, 390, 640, 641, 760, 761, 834, 1024, and 1440px with no page overflow, and the dock stays on one row at every width, including the 760→761px breakpoint. Adding the switch crowded the 320px dock, so its gaps and CTA were tightened and the Support “Back to overview” label shortens to “‹ Back” at ≤360px; rechecked at 320px. The mobile menu, keyboard focus outlines, and 320px Support/Privacy/Terms layouts pass.
- Toggle checks through CDP: default Dark with no stored key (even when `prefers-color-scheme: light` is emulated); switching to Light writes `bondlog-theme=light` and updates `aria-checked`, title, label, and the meta theme color; reload and cross-page navigation keep Light; switching back stores Dark. Enter and Space both activate the focused switch. No console errors.
- Token contrast meets WCAG AA for normal text in both themes: body ink/canvas 15.8:1, secondary ink/surface 8.2:1, violet link/surface 6.3:1, lime on the dark surface 12.7:1, and WhiteSmoke on violet buttons 5.2:1.
- Visually inspected: Dark and Light desktop hero, feature grid (including the Violet/Lime chart swap), phone demo, privacy band, footer, Support and Privacy pages, 390px hero and open menu, and 320px hero and docs.
- Evidence: [Dark desktop hero](qa/review-2026-11-20-theme/dark-hero-1440.png), [Light desktop hero](qa/review-2026-11-20-theme/light-hero-1440.png), [Dark features](qa/review-2026-11-20-theme/dark-features-1440.png), [Light features](qa/review-2026-11-20-theme/light-features-1440.png), [Dark phone demo](qa/review-2026-11-20-theme/dark-demo-1440.png), [Dark privacy band](qa/review-2026-11-20-theme/dark-privacy-1440.png), [Dark 390px](qa/review-2026-11-20-theme/dark-hero-390.png), [Light 390px](qa/review-2026-11-20-theme/light-hero-390.png), [Dark menu](qa/review-2026-11-20-theme/dark-menu-390.png), [Dark 320px](qa/review-2026-11-20-theme/dark-hero-320.png), [Dark Support](qa/review-2026-11-20-theme/dark-support-1440.png), [Light Support](qa/review-2026-11-20-theme/light-support-1440.png), [Dark Privacy Policy](qa/review-2026-11-20-theme/dark-privacy-page-1440.png).
- Not verified: deployment and response headers, other browser engines, physical touch/VoiceOver, and forced-colors/print styles. Website-only change: no app build/install, localization, widget, purchase, or data change. The `review-2026-11-20/` captures remain valid Light evidence for the previous feature pass, but they do not show the new switch.

## 22 November 2026 — Video Sharing demo

- The phone demo, channel examples, and support copy use **Video Sharing** with a play icon. The demo confirmation identifies who sent the video. JavaScript cache key is `app.js?v=19`.
- JavaScript syntax and both demo directions passed local browser checks at 320, 390, and 1440 pixels without horizontal page overflow.
- Follow-up restored the Video label and camera icon. Both confirmations still describe who sent the clip and passed the same three viewport checks.

## 20 November 2026 — Insights charts and settings coverage (CSS v20)

Audited the current app against the site and added the app behavior the page was missing. The feature grid now has eleven cards: **See where you stand** gained a Pro-only activity chart (eight weeks of bars, a “This week” highlight, and last contact / last 30 days / average interval / next reminder rows); **Facts, not feelings** has ranked insight rows; new **The bigger picture** and **Make it yours** cards show General stats and the current Settings contents. Lock Screen accessory copy was added to the widget card. The interactive demo’s Insights tab now switches between the insights feed and General stats, with working 30-day/all-time range buttons; demo Settings shows the weekly check-in schedule and last backup date. FAQ, privacy copy, the JSON-LD feature list, and `support.html` cover General stats, check-in scheduling, backup dates, and Help & About. Cache keys are `styles.css?v=20` and `app.js?v=17`.

The native Insights capture from `InsightsStatesUITests/testInsightsOpensTheFeedAndSwitchesToGeneralStats` was reviewed but not published: its fixture data is all messages and 100% “You”, so the site uses CSS mocks with a mixed channel/initiator breakdown instead.

- Static/responsive: `node --check Website/app.js` and `node Scripts/website_qa.mjs` pass with one `h1` per page, no missing alt text, unnamed links, broken anchors, horizontal overflow, or JS errors at 320/375/390/834/1024/1440px; Privacy, Terms, and Support still fit 320px. The first 320px pass wrapped the stats title and Settings rows awkwardly, so the header and row layouts were made wrap-safe and rechecked.
- Demo behavior: switching to General stats keeps the range buttons and bars in sync. 30 days reads 18 interactions / 6 people / 11 You / 7 Them (Message 9, Call 5, In Person 3, Video 1); All time reads 64 / 9 / 37 / 27 (31 / 16 / 11 / 6). Zero console errors. The existing feed, You/Them logging, Undo, filter, and tab checks still pass.
- Visually inspected: desktop feature grid and the new chart/stats/settings cards, 390px cards and phone feed/stats/Settings, 320px stacked cards, and the updated Support page.
- Evidence: [desktop features](qa/review-2026-11-20/desktop-features.png), [390px full page](qa/review-2026-11-20/mobile-full.png), [phone feed](qa/review-2026-11-20/phone-insights-feed-390.png), [phone General stats](qa/review-2026-11-20/phone-insights-stats-390.png), [phone Settings](qa/review-2026-11-20/phone-settings-390.png), [Support page](qa/review-2026-11-20/page-support.png).
- Not verified: deployment and headers, other browser engines, physical touch/VoiceOver, full accessibility appearance modes, and the live App Store destination. Website-only change: no app build/install, localization, widget, purchase, or data change. The 19 November captures remain valid for the palette itself but predate these cards.

## 19 November 2026 — Four-color palette (CSS v19)

Rebuilt the local site around the app’s four base colors — Deep Charcoal `#18181C`, Electric Violet `#723BFA`, Acid Lime `#B9F500`, and WhiteSmoke `#F5F5F5`. Neutral canvas, cards, and fine print are mixed from charcoal and WhiteSmoke; actions, links, selected states, and section tints use violet; the privacy band, widget, footer, and phone canvas use charcoal/violet; lime marks the headline period and selected/highlight details on dark surfaces. The old lavender neutrals, blue links, and pastel avatar gradients are gone. `theme-color` is now `#F5F5F5` and the stylesheet cache key is `styles.css?v=19`; JavaScript is `app.js?v=16`.

The hero phone now follows the current app: deep violet rope canvas, centered BondLog brand, light status icons, translucent glass chips/cards/quick-log panel and swipe bar, and the lime selected People dock icon and label. The headline gains a lime period, and the demo’s People, Insights, Reach out, and Settings screens use the same tokens.

The two native app captures used by the People section were refreshed from the current build so the page no longer shows the old lavender Light canvas. Captures came from the existing `testGalleryAndListShowNoteAndFollowUp` (People/action grid) and `testPersonDetailSectionSwitcherAndRoundActions` (profile/summary) UI cases; both passed on the iPhone 17 Pro simulator. Source copies and provenance are in [`Release/Design/20261119/website-palette`](../Release/Design/20261119/website-palette/README.md) and [`assets/app/README.md`](assets/app/README.md).

- Responsive checks at 320/375/390/834/1024/1440px pass with no horizontal overflow, broken images or anchors, unnamed links, missing alt text, or multiple `h1`s. Support, Privacy, and Terms pages use the same palette and fit 320px.
- Demo checks pass for You/Them selection, Call and Message confirmations, Undo focus return, Friends filtering (panel hidden), All reset, and the People/Insights/Settings tabs. `node --check Website/app.js` passes. Desktop and phone captures were visually inspected, including the updated app showcase and the 320px chip fallback.
- Evidence: [desktop hero](qa/review-2026-11-19/desktop.png), [390px hero](qa/review-2026-11-19/mobile.png), [320px hero](qa/review-2026-11-19/mobile-320.png), [native captures section](qa/review-2026-11-19/people.png), [privacy band](qa/review-2026-11-19/privacy.png), [phone Settings](qa/review-2026-11-19/phone-settings.png).
- Earlier lavender/blue website screenshots and the prior app-capture copies are historical. Not verified: deployment/headers, other browser engines, physical touch/VoiceOver, full accessibility appearance modes, and the live App Store destination. No publication; no app localization, widget, purchase, data, or production app-code changes.

## 7 November 2026 — Logo follows the background (CSS v18)

Restored the square icon on light website navigation/hero/demo/supporting pages; dark privacy/widget sections retain the transparent PNG. Dark social previews, all logo/icon artwork, app/browser icons, copy, JavaScript and page layout remain unchanged. The native app now selects the same treatments by Light/Dark appearance and onboarding reuses that shared mark.

- Final responsive/image/anchor/demo checks pass at 320/390/834/1440px; supporting pages fit 320px. Current native captures show the Light square icon and Dark transparent rope. Native comparison and dark privacy section inspected. Two existing iOS UI cases, iOS/Mac builds, signed-device install-over/normal launch and Pro preservation pass; [verification and limits](../Release/Design/20261107/adaptive-logo/README.md).
- Evidence: [desktop](qa/review-2026-11-07-adaptive-logo/desktop.png), [mobile](qa/review-2026-11-07-adaptive-logo/mobile.png), [native Light/Dark comparison](qa/review-2026-11-07-adaptive-logo/app-captures.png), [dark privacy](qa/review-2026-11-07-adaptive-logo/privacy.png).
- Earlier screenshots with transparent lime branding on Light surfaces are historical. No new tests/dependencies, logo generation or publication; broader appearance/accessibility/deployed checks remain open.

## 7 November 2026 — Transparent rope page branding (CSS v17)

Website navigation, hero badge, phone demo, widget vignette, privacy mark and social cards now use the approved transparent rope PNG. Removed rounded image clipping. Native app captures were refreshed from verified transparent-header builds. Frames, wordmarks, copy, behavior, app/browser icons and JavaScript remain unchanged; no publication.

- Final responsive/image/anchor/demo checks at 320/390/834/1440px pass with the new native captures; supporting pages fit 320px. Desktop/mobile/native-capture/social previews inspected. Three existing iOS UI cases and iOS/shared Mac builds pass; signed-device verification is tracked in [the current notes](../Release/Design/20261107/transparent-logo/README.md).
- Current evidence: [desktop](qa/review-2026-11-07-transparent-logo/desktop.png), [mobile](qa/review-2026-11-07-transparent-logo/mobile.png), [native app captures](qa/review-2026-11-07-transparent-logo/app-captures.png).
- Earlier tiled page-logo screenshots are historical. Broader accessibility, widget and deployed checks from the earlier palette review remain open. No new tests/dependencies, logo generation or new product copy.

## 7 November 2026 — Selected white-rim icon A

Applied the owner-selected first preview to the existing website icons and social previews, and refreshed both native app captures from current Light/Dark simulator checks. No HTML, CSS, JavaScript, layout, copy or URL changes in this follow-up; no publication.

- Image loading and responsive/anchor checks pass at 320/390/834/1440px. Existing both-initiator demo logging, Undo, Cancel, filter, Settings and Replay checks pass. Supporting pages fit 320px. Desktop, native capture section, 192px icon and social preview inspected.
- [Desktop](qa/review-2026-11-07-icon-a/desktop.png), [mobile](qa/review-2026-11-07-icon-a/mobile.png), [native captures](qa/review-2026-11-07-icon-a/app-captures.png). Earlier captures remain historical for the smooth-rope icon. [Selected asset provenance and verification](../Release/Design/20261107/icon-a/README.md).
- Broader palette/device/accessibility/deployed checks below remain unchanged; this follow-up adds no new test cases or dependencies.

## 7 November 2026 — Charcoal, violet and lime palette (CSS v16)

Updated the existing local site to Deep Charcoal `#18181C`, Electric Violet `#723BFA` and Acid Lime `#B9F500`: neutral Light surfaces, violet actions/selections, charcoal privacy/widget sections, lime brand mark/highlights. Replaced icons and both social previews; refreshed the two native app captures from verified synthetic simulator tests. Selected text uses deeper violet over tinted fills. Layout, product copy, URLs and JavaScript remain; palette caption/alt text now describes neutral/charcoal. Availability remains Coming soon; no publication.

- Responsive checks at 320/390/834/1440px pass with no page overflow or broken images/anchors. Heading/unique-ID/alt/local-reference checks and JS syntax pass. Support/Privacy/Terms fit 320px.
- Both-initiator logging, Undo/focus, channel Cancel, Friends filtering, Settings tab and Replay pass. Existing full harness also completed across six widths; focused final checks use the corrected phone background and current app captures.
- Desktop/mobile hero, demo, native app capture section and privacy-band screenshots inspected. Social previews checked after correcting a text/button overlap. Native screenshot provenance: [assets/app/README.md](assets/app/README.md).
- iOS/Mac builds and eight existing iOS UI executions pass. Final signed app/extension installed over existing app on authorized iPhone 13 Pro; normal launch/later running check and development Pro preserved. Full evidence/limits: [palette notes](../Release/Design/20261107/palette/README.md).

Current local evidence: [desktop](qa/review-2026-11-07/desktop.png), [390px hero](qa/review-2026-11-07/mobile.png), [channel picker](qa/review-2026-11-07/mobile-demo.png), [native captures](qa/review-2026-11-07/app-captures.png), [privacy band](qa/review-2026-11-07/privacy.png).

Not verified: publication/deployed headers, other engines, physical touch/VoiceOver, full accessibility appearance modes, all widget modes and final App Store artwork. Historical website screenshots remain unchanged and are stale for these colors.

## 27 October 2026 — Current iOS UI and feature sync (assets v15)

Updated the existing local site to the current app: soft-blue canvas, navy privacy band, rounded headings, full-color app mark and glass controls with outlined/tinted selections. The interactive People demo now has a gallery and a separate content-fitting bottom panel, including channel Cancel; its existing logging, filters, tabs, Replay and Undo remain. Fixed the phone stage's intrinsic minimum width so it fits 320px, and prevented first autoplay from resetting a manual choice when the phone enters view.

Replaced the old illustrative roster with two unretouched native app captures: current Light People menu and Dark profile with four matching glass actions. The demo/vignettes remain explicitly illustrative. Screenshot provenance is in [assets/app/README.md](assets/app/README.md). Updated free active-person/recovery copy, tap-before-slide instructions, backup/privacy wording and the confirmed contact `contact@abyrax.com`. Canonicals, sitemap and robots use the intended `https://abyrax.com/bondlog/` base; this is not deployment verification. App Store CTAs remain Coming soon with no invented URL or price.

Verification:
- JavaScript syntax, valid JSON-LD, unique IDs, one h1 per page, image alt attributes, local files and fragment targets pass.
- In-app browser: no page overflow at 320, 390, 834 and 1440px; the demo phone itself stays within the viewport. Both native screenshot assets load.
- Keyboard contact-initiated Video and user-initiated Call confirmations pass; Undo returns to idle/Log focus. Channel Cancel, Friends filtering with panel hiding, Settings/Insights/Reach out tabs and Replay's All/People reset pass. The manual-choice/first-autoplay race was reproduced and its fix verified. At 320px, menu open/Escape/focus and no overflow pass.
- Support/Privacy/Terms fit 320px and expose the approved email links. No warning/error logs observed during final demo checks. Screenshots below were saved and visually inspected.
- App code, localization catalog, widget and purchases are unchanged. No new dependencies, test cases or framework; no Xcode build/install needed for website-only work.

Current evidence:
- [Desktop hero](qa/review-2026-10-27/desktop.png)
- [Current app captures section](qa/review-2026-10-27/app-captures.png)
- [390px hero](qa/review-2026-10-27/mobile.png)
- [390px channel picker](qa/review-2026-10-27/mobile-demo.png)

Not verified: deployment/domain responses, live App Store link, other browser engines, physical touch, VoiceOver, reduced-motion emulation, final social/App Store artwork or localized website copy. No publication. Prior website screenshots and the historical launch checklists below are superseded for the updated UI/contact/domain fields; the remaining launch steps are real store URL, final artwork approval, deployment and deployed checks.

## Historical reviews

## 23 October 2026 — Weekly check-in copy

The notification FAQ now describes an optional Monday check-in to review bonds,
matching the app's recurring generic notification instead of promising a due
count. One sentence changed; scripts, styles, assets and launch configuration
are unchanged. Source copy reviewed; no new browser/layout evidence or
deployment. Existing screenshots remain historical.

## 11 October 2026 — focused website review (assets v14)

Scope: local website code, content, keyboard demo, responsive layout and navigation.
Preserved the visual design, existing assets, app code, product flows and prelaunch state.
No dependencies, deployment or device installation.

1. **Hero and mobile navigation — healthy in checked layouts.** Inspected before/after screenshots; no page overflow at 320, 390, 834 and 1440 pixels. Escape closes the mobile menu and returns focus to its summary.
2. **Interactive demo — fixed.** Native buttons replace hidden clickable spans for filters, logging, channel selection, Undo and screen switching. Both initiators are keyboard-accessible; inactive panes are inert and filtered people are hidden. Undo cancels pending playback and returns focus to Log Interaction. Replay resets the screen and filter. Video confirmation describes a call. Removed the competing whole-phone replay click handler and prevented pointer cancellation from committing a swipe.
3. **Product explanation — corrected.** People ordering is manual; multiple labeled dates are supported; memory cues are not shown in the logging sheet; small widgets are read-only; notification Log opens the app. Other mock controls are explicitly described as illustrative.
4. **Supporting pages and availability — healthy locally, launch setup pending.** Local files, anchor targets and unique IDs pass a parser check. Support, Privacy and Terms fit 320 pixels. Existing App Store/domain/support configuration remains a launch prerequisite; no invented links or publication.

Verification: `node --check Website/app.js`; browser keyboard Video and contact-initiated Call, Undo, filtered People → Settings → Replay, menu Escape/focus, responsive widths and supporting-page checks. No warning/error logs observed. Screenshots below were opened and visually inspected. Reduced-motion guards were reviewed in code but not emulated; VoiceOver, physical touch/swipes, other browser engines, and deployed hosting/headers were not tested. This is not a full accessibility certification. No app tests needed for website-only changes.

Current evidence:
- [Desktop hero](qa/review-2026-10-11/desktop.png)
- [320px hero](qa/review-2026-10-11/mobile.png)
- [390px keyboard demo confirmation](qa/review-2026-10-11/mobile-demo.png)

Older screenshots and the historical notes below predate these controls and copy.


**Date:** October 4, 2026 (site synced to the app's current feature set)
**Scope:** `Website/` (static page + privacy/terms/support pages)
**Reference:** [sidehoe.chat](https://www.sidehoe.chat/), inspected September 25, 2026

## How this was verified

Headless Chrome driven over the DevTools Protocol against the local files, with two
media states: `prefers-reduced-motion: reduce` (static pass) and normal motion
(animation pass). Automated checks plus stored screenshots in `Website/qa/`.
The harness lives at `Scripts/website_qa.mjs` (run `node Scripts/website_qa.mjs`);
it prints the audit report and refreshes every screenshot.

Widths tested: **1440, 1024, 834, 390, 375, 320** px (desktop, tablet, phone, narrow phone).

### Automated results

| Check | Result |
| --- | --- |
| Horizontal overflow (`scrollWidth > clientWidth`) | None at any tested width; 320 px nav, phone stage, and open mobile menu all fit |
| Anchor offset under sticky header | Section targets land below the 56 px sticky nav |
| Heading structure | One `h1`; section `h2`s with `h3` subheads; phone mockup is `role="img"` + `aria-hidden` internals |
| Images | Every `img` has `alt` (decorative marks use `alt=""`) |
| Links/buttons | No unnamed controls; no broken in-page anchors; all local hrefs resolve |
| Reduced motion | Ambient drift, hero load-in, reveals, and the orbit are disabled; the phone demo shows its final logged state and pointer affordances are removed |
| Orbit behavior | Emojis orbit on a natural ellipse and pass in front of the phone, keeping their name · recency tags visible while crossing it (front heads z 200, phone z 100). The tab bar (z 150) can be briefly overlapped by a front emoji — the intended reference-style layering — and the ring has `pointer-events: none`, so the tabs stay clickable throughout |
| Phone mock tabs | Four app tabs — Insights · Reach out (badge) · People · Settings — switch real screens with no JS exceptions; the People screen shows the 2×2 labeled action panel with the swipe demo, Reach out shows Due now / Upcoming glass cards with quick snooze chips, Insights shows a “New” badge, Settings shows appearance, digest, and data rows |
| Demo interactions | Drag the swipe bar left/right to pick who reached out, then tap a channel (sentences switch direction: `You called Maya` / `Maya called you`); the panel’s Log opens the channel picker; category chips filter the demo list; tapping the phone replays; a keyboard-accessible “Replay demo” button remains. Log, tabs, and filters also work under reduced motion (they cause no animation) |
| Vignette interactions | Channel tiles toggle; the insight card cycles three real rule-based patterns (streak, longest gap, quiet channel) on click with dot indicators; the organize card’s category chips toggle, and Unarchive removes Sofia’s row to a “moved back to your list” state with an Undo that restores it (verified both ways) |
| CTA state | Hero pill links to the availability section; the Download pill is a real button that highlights the availability note; both become App Store links when `APP_STORE_URL` is set |
| Stale-cache safety | Screen views ship with native `hidden` attributes (toggled by JS), so they can never stack under the People list even with an old stylesheet cached. `styles.css` and `app.js` are versioned (`?v=10`) — bump the query when editing them |
| Structured data & SEO | JSON-LD `SoftwareApplication` (no price or rating claims), `robots.txt`, placeholder `sitemap.xml`, footnote refs (3) resolving to footer notes, FAQ built on native `<details>` |
| No-JS fallback | Nav (native `<details>` menu), anchors, and the “Coming soon” CTA state all work without `app.js` |

## Visual comparison with the reference

| Reference device | BondLog equivalent |
| --- | --- |
| Translucent sticky bar; logo left, links centered, blue pill CTA right | Same structure; rope mark on a dark disc + BondLog wordmark; links to Your people / Features / Privacy / How it works; pill CTA anchors to the download state |
| Split hero: copy left, phone right on desktop; centered stack on phones | Same two-column composition — badge, headline, lede, and CTAs left, phone right — collapsing to a centered single column with an emoji facepile under 900 px |
| Soft pink/peach/lilac glow | Ambient glow uses the BondLog app-icon palette instead: green `#02a564`, teal `#01a5b1`/`#01c8bc`, blue `#0083f5`/`#0142cb`, navy `#001ca4`, with a near-white base and rope-cream `#f4efed` accents; the CTA/link accent is the logo blue `#0142cb` |
| Orbiting avatars around the phone, reacting to the pointer | Orbiting emoji people with name · recency tags, depth scaling, pointer parallax, slow drift, and a static state under reduced motion |
| Large iPhone mockup with animated in-app content | 340×700 frame scaled to fit (desktop also height-capped); four-tab app mock showing the People quick-log panel, animated swipe → channel → confirmation flow, plus Reach out and Settings screens |
| Tinted band with one large rounded roster card | Same; the orbiting emoji cast reappears as row avatars with category, last channel, average interval, and recency pills, plus an explicit “illustrative example” caption |
| Bento of stacked white cards with bold subheads and UI vignettes | Same bento rhythm (7/5, 4/4/4, 6/6, 6/6), now nine cards covering swipe logging, Reach out, one-time + keep-in-touch reminders, dates and notes, channels, the summary, insights, Gallery/List organization, and the widget; icons are SF-style inline SVGs |
| Full-width black privacy band with three columns | Same; three truthful promises shown as concrete dark UI mocks: “Stored on this iPhone”, “Not signed in”, and the real Settings rows “Export My Data” / “Restore from Backup” / “Delete All My Data” |
| Pastel three-column comparison with horizontal rules | Same grid/subgrid treatment reframed as the user journey: Add people → Log moments → Stay in touch (no invented pricing) |
| Closing CTA + fine-print footer | Same; honest prelaunch state plus Privacy, Terms, and Support links |

Deliberate differences: original BondLog identity and copy; a real (not parody)
product voice; no simulated integrations, no pricing claims, and no invented
launch date. BondLog also adds a compact FAQ, footnotes, and structured data —
grounded in the release docs — rather than the reference’s parody footnotes.

## Claim review (each visible claim vs. source)

| Claim on page | Source |
| --- | --- |
| Swipe right = you, left = them; then In Person, Call, Message, Video | `SwipeInteractionRow.swift`, `LogInteractionView.swift`, `InteractionPresentation.swift` |
| Backdate an interaction (date picker limited to the past) | `LogInteractionView.swift` |
| Reach out tab: inset glass cards for Due now / Upcoming, person header opens details, grouped Log / Remind Me Later / Open Person, separate Mark done | `ReachOutView.swift`, `ReachOutPlanner.swift`, `RELEASE_CHECKLIST.md` (“Reach out glass cards” / “Release operations”, 4 Oct) |
| Remind Me Later quick choices: 15 min, 30 min, 1 h, 3 h, 6 h, Tomorrow, In 3 Days, Next Week, custom date — no frequency change, no Pro gate | `RELEASE_CHECKLIST.md` (“Circular Remind Me Later”), `APP_REVIEW_NOTES.md` |
| People quick-log panel: photo/name header, close, four labeled Liquid Glass cards in a 2×2 grid, shared bounded panel with inline editors | `PeopleView.swift`, `RELEASE_CHECKLIST.md` (“Shared-size People menu and compact editors”) |
| One-time reminder with hour/minute wheels or custom date, optional note; separate keep-in-touch schedule weekly → custom | `ReminderSettingsView.swift`, `OneTimeReminderEditView.swift`, `APP_REVIEW_NOTES.md` |
| Smart and minute/hour frequencies are part of Plus. Day/week fixed and one-time reminders are free. | `APP_REVIEW_NOTES.md` (“Free vs Plus”) |
| Notification actions (Log, Snooze, Complete) and the opt-in weekly digest | `MainTabView.swift`, `SettingsView.swift`, `RELEASE_CHECKLIST.md` |
| Birthdays, labeled special dates, and memory cues surfaced in Reach out and while logging | `ImportantDatesEditView.swift`, `MemoryCueEditView.swift`, `ReachOutView.swift` |
| Insights: ranked feed (distinct people/scopes first, five-card limit), category cards, gaps / daypart / quiet channel / reconnection patterns, new badge, hide with Undo and show again, person/type preferences, no reply-latency inference, free | `InsightsView.swift`, `RELEASE_CHECKLIST.md` (“Insights improvements”), `APP_REVIEW_NOTES.md` |
| Gallery and List layouts with drag reordering | `PeopleView.swift` |
| Bottom quick-log panel with Log Interaction / Reminders / Special Dates / Notes | `PeopleView.swift`, `APP_REVIEW_NOTES.md` |
| Widget: small / medium / large, up to twelve people, tap-to-log with Undo, no Pro gate | `WIDGET.md` |
| Photo-inclusive export and merge restore | `SettingsView.swift`, `DataImportService`, `PRIVACY_POLICY.md` |
| Appearance: System / Light / Dark picker | `SettingsView.swift`, `RELEASE_CHECKLIST.md` |
| Free tier: five active people, two categories, unlimited logging, 30-day list history, and Insights. Plus adds Weekly review in Reach out. | `APP_REVIEW_NOTES.md` (“Free vs Plus”) |
| Relationship data stays on device; no account, ads, or tracking; Apple handles purchases and BondLog checks Plus access on device | `PRIVACY_POLICY.md` (21 Nov 2026), `APP_REVIEW_NOTES.md`, `PrivacyInfo.xcprivacy` |
| iOS and iPadOS 18, 26, and 27; iPhone portrait-only, iPad all orientations; 30 languages; System / Light / Dark | `DEVICE_MATRIX.md`, `APP_REVIEW_NOTES.md`, `RELEASE_CHECKLIST.md` |
| “Coming soon”; BondLog not yet listed | App Store URL is not configured yet |

## Before publishing (blockers from the roadmap)

1. Set the real App Store URL in `Website/app.js` (`APP_STORE_URL`); the CTAs
   automatically become “Download on the App Store” links.
2. Replace the prelaunch support wording in `support.html`, `privacy.html`, and
   `terms.html` with the approved support address.
3. Add `<link rel="canonical">` and `og:url` with the final domain, and replace
   `REPLACE-WITH-DOMAIN` in `sitemap.xml` (plus the sitemap line in `robots.txt`).
4. Verify the BondLog name and the current icon in the final signed App Store build.
5. Re-capture App Store screenshots after launch; the website’s phone mock is
   illustrative and intentionally simplified.

## Screenshot index (`Website/qa/`)

The current harness output uses the default Dark theme. Light equivalents for this
pass are in `qa/review-2026-11-20-theme/`; `qa/review-2026-11-20/` remains Light
evidence from the previous feature pass, `qa/review-2026-11-22-polish/` holds the
short-version panel evidence, and `qa/review-2026-11-23-app-sync/` holds the
current People, demo, and feature evidence in both themes.

- `desktop-hero.png`, `hero-motion-a.png` / `hero-motion-b.png` (two timed frames
  ~3.5 s apart proving the orbit moves), `desktop-full.png`
- `desktop-people.png`, `desktop-features.png`, `desktop-privacy.png`,
  `desktop-journey.png`, `desktop-faq.png`, `desktop-download.png`
- `phone-swipe.png`, `phone-select.png`, `phone-confirm.png` (logging demo phases)
- `phone-insights.png`, `phone-reachout.png`, `phone-settings.png` (app tabs)
- `mobile-hero.png`, `mobile-full.png` (390 px), `mobile-menu.png` (open navigation)
- `width-320.png`, `width-320-menu.png` (narrow phone)
- `page-privacy.png`, `page-terms.png`, `page-support.png`
- `assets/og-image.png` (1200×630) and `assets/og-square.png` (1200×1200) social previews
