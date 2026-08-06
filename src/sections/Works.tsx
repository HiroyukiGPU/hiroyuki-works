import { WorkCard } from '../components/WorkCard'
import { WorksExplorer } from '../components/WorksExplorer'
import { featuredWorks } from '../utils/works'
export function Works() { return <><section id="works" data-nav="Works" className="section section-shell"><div className="section-heading"><div><p className="kicker"><span/>Featured Works</p><h2>まず見てほしい制作実績</h2></div><p>アイデアの整理から実装・公開まで行った作品の一部です。</p></div><div className="works-grid featured-grid">{featuredWorks.map((work) => <WorkCard work={work} featured key={work.id} />)}</div></section><section className="section all-works section-shell"><div className="section-heading"><div><p className="kicker"><span/>All Works</p><h2>公開中の作品</h2></div><p>CSVの登録データから、公開中の作品だけを表示しています。</p></div><WorksExplorer /></section></> }
