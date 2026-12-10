import Link from 'next/link';
import { pageMetadata } from '../portfolio/page-metadata';
import { culltivateDevlog, headshotFlowDevlog, immichAutoStackDevlog, minigamesDevlog } from '../../data/devlogs';
import styles from './devlogs.module.css';

export const metadata = pageMetadata('devlogs', 'Development notes from Devon Labs: decisions, experiments, and lessons from building software.');

const posts = [
  { post: immichAutoStackDevlog, category: 'Immich Auto Stack' },
  { post: culltivateDevlog, category: 'Culltivate' },
  { post: headshotFlowDevlog, category: 'Desktop software' },
  { post: minigamesDevlog, category: 'Minecraft' },
];

export default function DevlogsPage() {
  return <>
    <div className="page-heading"><h1>Devlogs</h1><div className="heading-summary"><div><h2>Notes from the build.</h2><p>What I’m making, why it works this way, and what still needs testing.</p></div></div></div>
    {posts.map(({ post, category }) => <article className={styles.entry} key={post.href}>
      <p className="mono"><time dateTime={post.date}>{post.dateLabel}</time> · {category}</p>
      <h2><Link href={post.href}>{post.title}</Link></h2>
      <p>{post.description}</p>
      <Link className="text-link" href={post.href}>Read the devlog <span aria-hidden="true">→</span></Link>
    </article>)}
  </>;
}
