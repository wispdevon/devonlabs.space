import type { Metadata } from 'next';
import Link from 'next/link';
import { immichAutoStackDevlog as post } from '../../../data/devlogs';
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

export default function ImmichAutoStackDevlog() {
  return <article className={styles.article}>
    <header>
      <Link href="/devlogs/">← Devlogs</Link>
      <p className={styles.meta}><time dateTime={post.date}>{post.dateLabel}</time> · By Wisp · Immich Auto Stack</p>
      <h1>{post.title}</h1>
      <p className={styles.lead}>Immich already groups visually similar photos through Duplicate Detection. I added a way for Auto Stack to use those groups directly, with a time-window check to avoid combining photos taken far apart.</p>
    </header>

    <section>
      <h2>Use Immich’s duplicate groups</h2>
      <p>The existing metadata mode remains available. It groups assets by the configured criteria, which by default compare the filename before the first dot and the local capture time. The new <code>clip</code> mode reads image groups from Immich’s <a href="https://docs.immich.app/features/duplicates-utility/">Duplicate Detection</a>. It reuses Immich’s model results through the API, with model processing handled by Immich.</p>
      <p>In <code>both</code> mode, metadata candidates are processed first, then CLIP candidates. This lets the existing RAW-and-JPEG rule claim a pair before a broader visual-similarity group can overlap it. <code>metadata</code> remains the default mode.</p>
    </section>

    <section>
      <h2>Keep candidate groups conservative</h2>
      <p>CLIP candidates must contain only images, have valid timezone-aware capture times, and fit inside a configurable capture-time window. The default window is ten seconds. Groups with any already-stacked member are skipped, and a group that overlaps a stack selected earlier in the same run is skipped too. Original files stay in Immich; the script creates stacks through the Immich API.</p>
      <p>A scoped API key needs permission to read assets and duplicate groups and to create stacks. Dry-run mode reports proposed groups without writing them. This makes it possible to review the candidates before enabling stack creation.</p>
    </section>

    <section>
      <h2>What the checks cover</h2>
      <p>The fork passed 85 tests under Python 3.12. Cases cover capture-time limits and timezone handling, non-image and missing-time exclusions, overlaps between modes, existing stacks, dry-run writes, and failures to read duplicate groups. The live duplicate-groups API was also read successfully.</p>
      <p>The reviewed code was built into a pinned ARM64 image and deployed to the existing Immich stack. An authenticated dry run found CLIP candidates without writing. The live run created stacks, and the Immich API responded after the run. A follow-up dry run proposed no metadata or CLIP candidates, confirming the same groups were not submitted again. The four existing Immich containers kept their original IDs throughout.</p>
    </section>
  </article>;
}
