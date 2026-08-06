import { useMemo, useState } from 'react'
import { categories, publishedWorks, technologies } from '../utils/works'
import { WorkCard } from './WorkCard'

export function WorksExplorer() {
  const [query, setQuery] = useState(''), [category, setCategory] = useState('すべて'), [tech, setTech] = useState('すべて')
  const filtered = useMemo(() => publishedWorks.filter((work) => {
    const text = `${work.name} ${work.category} ${work.technologies.join(' ')}`.toLowerCase()
    return text.includes(query.trim().toLowerCase()) && (category === 'すべて' || work.category === category) && (tech === 'すべて' || work.technologies.some((item) => item.toLowerCase() === tech.toLowerCase()))
  }), [query, category, tech])
  const reset = () => { setQuery(''); setCategory('すべて'); setTech('すべて') }
  return <><div className="filters"><label className="search"><span className="sr-only">作品を検索</span><span aria-hidden="true">⌕</span><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="アプリ名・技術・カテゴリから検索" /></label><label><span>カテゴリ</span><select value={category} onChange={(e) => setCategory(e.target.value)}><option>すべて</option>{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label><span>技術</span><select value={tech} onChange={(e) => setTech(e.target.value)}><option>すべて</option>{technologies.map((item) => <option key={item}>{item}</option>)}</select></label></div><div className="result-bar"><span>{filtered.length} works</span>{(query || category !== 'すべて' || tech !== 'すべて') && <button onClick={reset}>条件をリセット</button>}</div>{filtered.length ? <div className="works-grid compact">{filtered.map((work) => <WorkCard work={work} key={work.id} />)}</div> : <div className="empty"><strong>該当する作品がありません</strong><p>検索条件を変えて、もう一度お試しください。</p><button className="button secondary" onClick={reset}>すべて表示する</button></div>}</>
}
