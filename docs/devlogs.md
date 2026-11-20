# Devlog publication

Posts are static pages in `app/devlogs/`. Shared post metadata lives in
`data/devlogs.ts`; reading styles are scoped to `devlogs.module.css`. Reuse the
existing site shell and navigation before adding another publishing system.

## Minecraft minigames network — 18 November 2026

- Post: [A Minecraft network that wakes up when you play](https://devonlabs.space/devlogs/minecraft-minigames-network/).
- Production with screenshots: [11c870bd](https://11c870bd.devonlabs-space.pages.dev), source commit `4cc0ebeb5a61645d83a0bf2a88c01db199403bb3`.
- Prior production retained for rollback: [ab7d4276](https://ab7d4276.devonlabs-space.pages.dev), source `a5bb097`.
- Scope: public design and progress overview; no Minecraft service changes.

The editorial sources are the MinecraftHosting project's current task queue,
network operations, instance board, reset/snapshot, hub station, CTM activation,
egg, compatibility, and Honey Clicker intake records. The queue's completed
activation record takes precedence over older prose describing that activation
as pending. The local catalog has 24 entries including staged Honey Clicker;
the recorded live baseline remains 23 registered games. Catalog length alone is
not deployment evidence.

The post is a dated snapshot. Future changes should explicitly update its date
and claims or become a new devlog. Preserve the distinction between implemented,
tested, installed, activated, and fully playtested. Do not publish private
receipts, player records, credentials, internal addresses, or map archives.

### Verification

- Node 22 and the committed lockfile; Next.js 16.4.3. Reinstalled dependencies
  after discovering an older installed version, then rebuilt the export.
- ESLint, all seven unit tests, image/media integrity, TypeScript through the
  production build, and the complete existing browser suite passed.
- Focused checks passed locally and on production: index-to-post navigation,
  canonical URL, active section navigation, all ten contents links, keyboard
  skip/focus, no-JavaScript content, four widths (320/390/768/1440), both themes,
  WCAG A/AA scans, and no browser console errors.
- Inspected desktop/mobile and diagram screenshots. Used installed Chromium
  after the in-app browser was unavailable and bundled Chromium could not open
  Axe's second page. No test assertions were removed.
- Both new pages and their checked assets match the tested export bytes. The
  homepage is transformed by the existing Cloudflare email-protection feature;
  its new navigation is present. All nine primary content routes return 200.
- An independent read-only review corrected the save wording: returning to the
  hub transfers the player; the backend saves before automatic shutdown.

### Follow-up

The dependency audit flags existing advisories, including Next.js cache
information-disclosure advisories
[GHSA-mfr8-8qww-v76h](https://github.com/advisories/GHSA-mfr8-8qww-v76h) and
[GHSA-vc7v-qv4w-wrv8](https://github.com/advisories/GHSA-vc7v-qv4w-wrv8).
The installed CLI emitted an upgrade reminder and the unchanged build passed
on its documented retry. Upgrade and verify dependencies in a separate task;
this publication does not claim a clean security audit. Production remains a
static export without a request-time Next.js server.

The next editorial practice is to recheck the current queue against actual
activation evidence before writing the next progress post. A successful server
startup still does not establish a complete map playthrough.

## Client screenshot follow-up — 18 November 2026

The user supplied five fresh, HUD-free screenshots for this post. The original
2560×1440 PNGs remain in the client; public WebP copies explicitly use sRGB,
retain the entire frame, and use the existing responsive-image pipeline.

| Capture | Public image | Subject |
| --- | --- | --- |
| `2026-11-18_07.04.07.png` | `minigames-hub-overview.webp` | Hub and empty instance board; article/social cover |
| `2026-11-18_07.04.19.png` | `minigames-spawn-plaza.webp` | Welcome text and central plaza |
| `2026-11-18_07.04.32.png` | `minigames-adventure-stations.webp` | Art of Defense and Aghanim’s Labyrinth 2 |
| `2026-11-18_07.04.43.png` | `minigames-diversity-apiary.webp` | Diversity trilogy and placed Apiary station |
| `2026-11-18_07.04.49.png` | `minigames-party-stations.webp` | Mineparty and Mario Party |

All five have captions, alt text, and full-size links. The hero loads eagerly;
the other four load lazily. Twenty responsive variants cover 320–1600px widths.
The placement status now acknowledges the visible Apiary display. The plaza
image contains the public join hostname as part of its in-game welcome signage;
no player names, chat, coordinates, or private operational details are visible.

Lint, unit/image-integrity checks, and the production build passed. Focused
browser checks verified image decoding, 16:9 proportions, mobile/desktop layout,
both themes, contents/keyboard navigation, no-JavaScript article content, and
WCAG A/AA. Visual checks compared the source colors and rendered screenshots.

The screenshot update passed the focused browser checks on production. The live
article, five full-size WebPs, and twenty responsive variants match the tested
export byte for byte. Original client PNGs were read only.

## Pelican source and setup follow-up — 18 November 2026

The article now links to the separate public
[Pelican Minigames repository](https://gitlab.com/wispd/pelican-minigames), whose
README links back to the devlog. Its
[illustrated setup guide](https://gitlab.com/wispd/pelican-minigames/-/blob/main/docs/pelican-setup.md)
contains five real Pelican 1.0.0-rc.3 screenshots; the devlog reuses the
Environment, Create Node and egg File import captures with captions, descriptive
alt text and full-size links. Twelve responsive variants use the existing image
pipeline. The original PNGs preserve screenshot text and colors.

The captures came from a separate, fresh documentation panel in the disposable
Ubuntu test environment. Example account/address values are synthetic; the
password field is masked and no node tokens appear. The screenshot panel is
stopped with its isolated data retained. No live Minecraft service was changed.
The article explicitly keeps the personal network separate from toolkit
publication and preserves pending enrollment, native plugin and authentication
gates. It does not claim that filling the node form proves Wings health.

The repository documentation passed focused independent review, local link and
secret checks and all required jobs in
[MR 5](https://gitlab.com/wispd/pelican-minigames/-/merge_requests/5), merged as
`de780ed`. Site lint, unit/image-integrity checks and the production export
passed. The existing Next.js security upgrade reminder stopped the first build
after export; its documented retry passed. No dependencies or checks were
weakened. The dependency-security follow-up above remains open.

Focused browser verification passed at desktop and mobile widths: reciprocal
repository/guide links, the setup contents anchor, three decoded screenshots,
alt text, no horizontal overflow, WCAG A/AA and no runtime errors. Setup content
and all three figures are present without JavaScript. Production publication
and byte verification are recorded after deployment.

Published as [1390f1ef](https://1390f1ef.devonlabs-space.pages.dev), source
`610dca7183b7d2e5fd91631fbace5372abc64d82`. Prior production
[11c870bd](https://11c870bd.devonlabs-space.pages.dev) remains available for
rollback. Production desktop/mobile/no-JavaScript checks passed. All three
original PNGs and twelve responsive variants match the tested export byte for
byte. The article matches after removing exactly one observed Cloudflare
analytics module and its added newline; no other HTML differences were accepted.
Both GitLab README and guide links respond anonymously. The existing site CI
run for the published source is
[44297033850](https://github.com/wispdevon/devonlabs.space/actions/runs/44297033850).

Capture lesson: wait for the selected control's actual ARIA state and finish
finite animations before taking screenshots. An immediate capture can show a
half-transitioned TLS choice or an import field before its upload widget is
ready. Check the final image itself, not only whether the screenshot call ran.

## HeadshotFlow queue controls — 21 November 2026

- Post: [Making the photo queue clearer and safer](https://devonlabs.space/devlogs/headshotflow-batch-controls/).
- Scope: clearer empty-workspace actions, filtered selection counts, guards for empty batch operations, and confirmation before copying settings across the queue. The shared image engine is unchanged.
- Verification on local source revision `0c71735`: `scripts/install-local.sh` passed, CTest passed 2/2, the CLI integration checks passed, and startup was checked in a clean Linux/Wayland session. The site post is not an app package or release announcement.
- Native captures use the synthetic review fixture and built-in sample only. `headshotflow-filtered-review.png` (1440×900, SHA-256 `217011be4317cd939ddec312d0c7a2d6c77a9c2cdbda1fa0c7667a8dfb383262`) shows a checked photo outside the active filter; `headshotflow-no-selection.png` (1440×940, SHA-256 `7a80e60755179dabb3747b7dfa974e8308170254e710c1fa3bc857a8b1a6af2f`) shows selected-photo actions disabled.
- Site lint, seven unit tests, image/media integrity checks, the Node 22 production build, and the existing headless browser suite passed. The initial build stopped at the existing Next.js security reminder; the documented retry passed without dependency changes. Focused article checks confirmed index navigation, canonical metadata, eager/lazy responsive image decoding, four viewport widths (320/390/768/1440), no horizontal overflow, no-JavaScript content, zero WCAG A/AA violations, and no console errors.
- Published as Cloudflare Pages deployment [0b9cb53b](https://0b9cb53b.devonlabs-space.pages.dev), source `b6727bf4ca01c075d9a86aa93bf78640da881805`, branch `main`. Previous production [1390f1ef](https://1390f1ef.devonlabs-space.pages.dev), source `610dca7`, remains available.
- The custom-domain index and article and the deployment URL return 200. Production browser checks matched title and canonical metadata, decoded both responsive images, found no horizontal overflow at 320/390/768/1440, rendered the article without JavaScript, and reported zero WCAG A/AA violations or console errors. The production article HTML exactly matches the tested export; both source PNGs and all eight responsive variants match their local bytes. No app release was created.

## HeadshotFlow workspace and export follow-up — 21 November 2026

- Added a dated follow-up and native screenshot to the existing [queue-controls article](https://devonlabs.space/devlogs/headshotflow-batch-controls/). The capture uses the three generated sample portraits, not personal photos. The GibbonPfp source PNG is SHA-256 `c40c66ecb585062de7bc2a0036336b39f6cb0d3e14ce8f25a291496023cb0845`.
- Site content commit: `f2018bea0b5806f9c81f1bf7a0cb81920e23bb2d`. Targeted ESLint passed under Node 22.23.3. The first production build stopped at the existing Next.js security reminder. The unchanged deployment retry completed the static build and uploaded successfully. No dependencies changed.
- Published as Cloudflare Pages deployment [6bc618d5](https://6bc618d5.devonlabs-space.pages.dev), uploaded with the production branch override `main`. The prior deployment [0b9cb53b](https://0b9cb53b.devonlabs-space.pages.dev) remains available.
- The production index and article, plus the deployment article URL, return 200. The article contains the dated follow-up, current control labels, and all four responsive image variants. The public PNG hash matches the local capture. No HeadshotFlow app release was created.
