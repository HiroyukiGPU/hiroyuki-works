import type { AppWork } from '../types/work'

export function WorkCard({ work, featured = false }: { work: AppWork; featured?: boolean }) {
  const github = work.url?.includes('github.com')
  return <article className={featured ? 'work-card featured-card' : 'work-card'}>
    <div className="work-visual" role="img" aria-label={`${work.name}のサムネイル`}><span className="visual-symbol">{'{ }'}</span><strong>{work.name}</strong><small>{work.technologies.slice(0, 2).join(' + ')}</small></div>
    <div className="work-body"><div className="eyebrow-row"><span className="category">{work.category}</span>{work.releaseDate && <time dateTime={work.releaseDate}>{work.releaseDate.replaceAll('-', '.')}</time>}</div><h3>{work.name}</h3>{work.description && <p>{work.description}</p>}<div className="tags">{work.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>{featured && <div className="work-details"><p><b>制作の目的</b>{work.purpose}</p><p><b>主な機能</b>{work.features?.join('・')}</p></div>}<div className="card-actions"><a href={work.url} target="_blank" rel="noopener noreferrer">{github ? 'GitHubを見る' : 'アプリを開く'} <span aria-hidden="true">↗</span></a><a href={work.url} target="_blank" rel="noopener noreferrer" className="text-link">詳細を見る</a></div></div>
  </article>
}
