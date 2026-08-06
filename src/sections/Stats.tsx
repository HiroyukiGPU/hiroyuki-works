import { stats } from '../utils/works'
const items = [{ label: '公開中のアプリ', value: stats.published, suffix: '件' }, { label: 'Reactを使用', value: stats.react, suffix: '件' }, { label: '使用した技術', value: stats.technologies, suffix: '種' }, { label: '制作カテゴリ', value: stats.categories, suffix: '種' }]
export function Stats() { return <section className="stats section-shell" aria-label="制作実績の集計">{items.map((item) => <div key={item.label}><strong>{item.value}<small>{item.suffix}</small></strong><span>{item.label}</span></div>)}</section> }
