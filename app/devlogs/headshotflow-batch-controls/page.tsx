import type { Metadata } from 'next';
import Link from 'next/link';
import Image from '../../portfolio/responsive-image';
import { headshotFlowDevlog as post } from '../../../data/devlogs';
import styles from '../devlogs.module.css';

export const metadata: Metadata = {
  title: `${post.title} — Devon Labs`,
  description: post.description,
  alternates: { canonical: post.href },
  openGraph: {
    title: post.title,
    description: post.description,
    url: post.href,
    type: 'article',
    publishedTime: `${post.date}T00:00:00+07:00`,
    authors: ['Wisp'],
    images: [{ url: '/devlogs/headshotflow-workspace-export.png', width: 1440, height: 900, alt: 'HeadshotFlow with three checked sample portraits, one crop outline over the oriented source, and a separate processed Result.' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: post.title,
    description: post.description,
    images: ['/devlogs/headshotflow-workspace-export.png'],
  },
};

const contents = [
  ['start', 'A clearer first step'],
  ['selection', 'The checked set stays visible'],
  ['empty', 'No selection means no batch'],
  ['apply-all', 'Confirm a queue-wide copy'],
  ['verification', 'What I checked'],
  ['workspace-follow-up', 'Three samples and two export paths'],
];

function Screenshot({ name, alt, caption, height, priority = false }: { name: string; alt: string; caption: string; height: number; priority?: boolean }) {
  const src = `/devlogs/${name}.png`;
  return <figure className={styles.screenshot}>
    <Image src={src} alt={alt} width={1440} height={height} sizes="(max-width: 600px) calc(100vw - 40px), (max-width: 850px) calc(100vw - 64px), 865px" priority={priority} />
    <figcaption>{caption} Native Qt capture using synthetic test imagery, 21 November 2026. <a href={src}>Open full size</a>.</figcaption>
  </figure>;
}

export default function HeadshotFlowBatchControlsDevlog() {
  return <article className={styles.article}>
    <header>
      <Link href="/devlogs/">← Devlogs</Link>
      <p className={styles.meta}><time dateTime={post.date}>{post.dateLabel}</time> · By Wisp · Desktop software</p>
      <h1>{post.title}</h1>
      <p className={styles.lead}>A photo queue has two scopes: the image open in the editor and the photos marked for a batch. HeadshotFlow shows which checked photos a filter hides, prevents empty selection actions, and asks before copying settings across the queue. The dated follow-up below covers the sample batch, split source and result panes, and export choices.</p>
      <Screenshot name="headshotflow-filtered-review" height={900} priority alt="HeadshotFlow shows two photos selected, with the Needs review filter active and a note that one selected photo is outside the filter." caption="A filtered review queue keeps the hidden checked photo in view as a count." />
      <p className={styles.note}>This is a local development snapshot of HeadshotFlow, not a packaged app release. The captures use generated or synthetic portraits, not personal photos.</p>
    </header>

    <nav className={styles.contents} aria-label="Article contents">
      <h2>In this devlog</h2>
      <ol>{contents.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>
    </nav>

    <section id="start" tabIndex={-1} aria-labelledby="start-title">
      <h2 id="start-title">1. A clearer first step</h2>
      <p>The empty workspace now offers <strong>Open photos…</strong> and <strong>Load sample</strong> together in the main work area. The sample stays out of the header until a photo is open, so the first screen starts with the two useful ways into the editor. The toolbar’s add-photo action stays available for adding to an existing queue.</p>
      <p>This also gives the quickstart a reproducible starting point. Its sample portrait is included with the application; the clean-session checks use a separate synthetic portrait for the review case.</p>
    </section>

    <section id="selection" tabIndex={-1} aria-labelledby="selection-title">
      <h2 id="selection-title">2. The checked set stays visible</h2>
      <p><strong>Export current</strong> works on the image open in the editor, regardless of its checkbox. <strong>Prepare selected</strong>, <strong>Export selected</strong>, and <strong>Remove selected</strong> work on checked queue items. A filter only changes which rows are shown; it does not remove a checked item from a batch.</p>
      <p>The queue now shows the total number selected and, when a filter hides selected items, a second count such as “1 selected outside this filter.” Switching to <strong>All photos</strong> reveals those rows. Photos that need review still show their reason beside the per-photo approval action.</p>
      <Screenshot name="headshotflow-no-selection" height={940} alt="HeadshotFlow with one sample photo in the queue and no photo selected; selected-photo actions are disabled." caption="With no checked rows, selected-photo actions remain disabled while Export current is still available." />
    </section>

    <section id="empty" tabIndex={-1} aria-labelledby="empty-title">
      <h2 id="empty-title">3. No selection means no batch</h2>
      <p>The interface disables prepare, remove, and selected export when nothing is checked. The controller also guards the same boundary: removing an empty set leaves the queue and current photo alone, and a batch request with no rows reports “Select photos in the queue first” instead of starting work. Calls made while processing is already underway are ignored.</p>
      <p>Keeping that check in the controller matters because an empty selection is not just a disabled button state. The desktop UI and shared controller both avoid treating “nothing selected” as “the photo currently open.”</p>
    </section>

    <section id="apply-all" tabIndex={-1} aria-labelledby="apply-all-title">
      <h2 id="apply-all-title">4. Confirm a queue-wide copy</h2>
      <p><strong>Apply to all</strong> opens a confirmation that spells out its reach: every queued photo, including unchecked rows, plus defaults for future imports. Applying copies the open photo’s settings but clears manual framing, brush strokes, and approvals on the queue. Cancel closes the dialog without changing those settings.</p>
      <p>That keeps per-photo review explicit. Approval belongs to an individual image; copying settings across the set asks for a new check instead of carrying old approvals into different framing or masks.</p>
    </section>

    <section id="verification" tabIndex={-1} aria-labelledby="verification-title">
      <h2 id="verification-title">5. What I checked</h2>
      <p>The controller and Qt Quick tests cover an empty selection, selected-action enablement, cancellation and confirmation, filtered selection counts, review reasons, and per-photo approval. CTest passed 2/2, and the CLI integration checks passed. The updated local installation also passed its clean desktop startup check in the tested Linux/Wayland session.</p>
      <p>The native screenshots above use synthetic test images. This update changes queue and application controls; the shared image engine remains the processing path for both the desktop app and CLI.</p>
      <p>A clean Linux launch exposed a GTK platform-theme initialization failure before the workspace loaded. Linux now defaults to Qt’s built-in theme; the configured XDG file chooser remains available with <code>gibbonpfp -platformtheme xdgdesktopportal</code>. I checked the default startup on the Linux/Wayland machine used for this update.</p>
      <p>Source project: <a href="https://github.com/wispdevon/GibbonPfp">HeadshotFlow on GitHub</a>.</p>
    </section>

    <section id="workspace-follow-up" tabIndex={-1} aria-labelledby="workspace-follow-up-title">
      <h2 id="workspace-follow-up-title">Follow-up · 21 November 2026</h2>
      <p>On a fresh workspace, <strong>Load sample</strong> adds three generated portraits and checks them. Loading it again returns to the first existing sample, adds any missing portraits, and leaves existing checked states and settings in place. <strong>Preview / Crop</strong> shows the oriented source with one movable outline, bounded by the image edges. <strong>Result</strong> shows the processed current photo separately. Drag the queue, editor, and inspector dividers within their width limits, or focus a divider with <strong>Tab</strong> and use <strong>Left</strong> / <strong>Right</strong> to resize. <strong>Export as…</strong> opens scope and output settings. <strong>Quick Export</strong> repeats the last successful scope, settings, and destination. Before a successful destination is saved, its first click opens <strong>Export as…</strong>. With three samples checked and no previous successful export, the first export defaults to <strong>Checked photos (3)</strong> and their assigned output settings.</p>
      <Screenshot name="headshotflow-workspace-export" height={900} alt="HeadshotFlow with three checked synthetic sample portraits, one crop outline over the oriented source, a separate processed Result, and Frame and Refine tabs." caption="The sample batch keeps source framing and processed output in separate panes." />
    </section>
    <Link className={styles.back} href="/devlogs/">← All devlogs</Link>
  </article>;
}
