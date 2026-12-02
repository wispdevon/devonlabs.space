import type { Metadata } from 'next';
import Link from 'next/link';
import { culltivateDevlog as post } from '../../../data/devlogs';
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
  },
};

export default function CulltivateDevlog() {
  return <article className={styles.article}>
    <header>
      <Link href="/devlogs/">← Devlogs</Link>
      <p className={styles.meta}><time dateTime={post.date}>{post.dateLabel}</time> · By Wisp · Culltivate 0.8.0–0.8.2</p>
      <h1>{post.title}</h1>
      <p className={styles.lead}>Two frames can look equally sharp and still differ in exposure or colour. Once I pick one, where the photos live determines what happens next. Across three Culltivate releases, I added tools for reading the frame and built out Ship so the decisions carry through to an editor or an imported Immich album.</p>
    </header>

    <section>
      <h2>Read the frame while you cull</h2>
      <p>Culltivate is an offline desktop app for choosing keepers. In 0.8.2 the RGB waveform plots channel levels from the displayed preview and keeps their horizontal position. A bright patch on the left shows up on the left of the plot. The sampling follows the preview’s crop, rotation and mirroring, so a region outside the crop drops out of the plot. <a href="https://github.com/wispdevon/Culltivate/blob/v0.8.2/src/lib/photo-scopes.ts">Scope sampling in 0.8.2</a>.</p>
      <p>One vectorscope shows the visible image and a second plots the pixels inside detected face boxes. That second view helps when a colourful backdrop dominates the scene. The boxes can also catch hair or background, so the BT.709 targets and approximate skin-tone line are guides for reading the distribution. The waveform and vectorscope pair have independent switches under <strong>Settings → Culling</strong>. Both start off.</p>
      <p>The optional RapidRAW-inspired workspace gives the bottom filmstrip the full window width and keeps camera details compact. Face zoom centres higher to bring the eyes into view, and the configurable <strong>Zoom to edge</strong> shortcut inspects the edge nearest the pointer. <a href="https://github.com/wispdevon/Culltivate/blob/v0.8.2/docs/releases/0.8.2.md">Culltivate 0.8.2 source notes</a>.</p>
    </section>

    <section>
      <h2>Hand the keepers to RapidRAW</h2>
      <p>Ship asks where the files should go before it asks which editor to open. Copy leaves the originals in place. A move asks you to confirm the image count and destination before removing the originals. RapidRAW opens the first shipped RAW or, if there are no RAWs, the first shipped JPEG. Start with an empty destination to see just your keepers in its filmstrip.</p>
      <p>That handoff arrived in 0.8.0. On Linux, Culltivate’s renderer overrides could carry over into RapidRAW and leave its preview blank. Version 0.8.1 launches the editor with the original desktop graphics settings. <a href="https://github.com/wispdevon/Culltivate/blob/v0.8.1/docs/releases/0.8.1.md">Culltivate 0.8.1 release notes</a>.</p>
    </section>

    <section>
      <h2>Carry labels and crops back to Immich</h2>
      <p>When an album comes in through Immicull’s local bridge, it carries a mapping to its Immich assets. Ship uses that mapping to send the selected photos’ saved colour labels and XMP crops for review and application in your signed-in Immich browser session. A red label becomes the tag <code>Culltivate/Red</code>, and a supported crop becomes a nondestructive edit.</p>
      <p>Existing independent Immich edits are preserved. The integration reports straightening and extra rotation it cannot represent. Ratings, flags and trash stay outside this handoff. The bridge must be running and configured to trust your Immich origin. <a href="https://github.com/wispdevon/Culltivate/blob/v0.8.0/docs/releases/0.8.0.md">Culltivate 0.8.0 release notes</a> · <a href="https://github.com/wispdevon/Culltivate/blob/v0.8.2/README.md#ship-to-an-editor-or-photo-library">Ship workflow guide</a>.</p>
    </section>

    <section>
      <h2>What the release checks covered</h2>
      <p>The 0.8.1 checks recorded a shipped RAW rendering in RapidRAW on an isolated Linux display and confirmed that cancelling a move preserved the source. The authenticated Immich workflow was still awaiting end-to-end validation in those notes. For 0.8.2, Linux checks covered all four scope-switch combinations, keyboard activation, migration and settings persistence. A Linux debug desktop build rendered all three plots from a local JPEG. The 0.8.2 release offers Linux x86-64 packages. The source notes still list macOS and Windows runtime checks as pending. <a href="https://github.com/wispdevon/Culltivate/blob/v0.8.2/docs/releases/0.8.2.md#validation">0.8.2 validation record</a> · <a href="https://github.com/wispdevon/Culltivate/releases/tag/v0.8.2">0.8.2 downloads</a>.</p>
    </section>
  </article>;
}
