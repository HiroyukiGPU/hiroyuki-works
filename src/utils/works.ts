import csvText from '../data/works.csv?raw'
import { categoryOverrides } from '../data/categoryOverrides'
import { featuredInfo, featuredOrder } from '../data/featuredWorks'
import type { AppWork, WorkCategory } from '../types/work'

const techNames: Record<string, string> = { react: 'React', typescript: 'TypeScript', javascript: 'JavaScript', firebase: 'Firebase', 'next.js': 'Next.js', nextjs: 'Next.js', python: 'Python', go: 'Go', electron: 'Electron', 'node.js': 'Node.js', nodejs: 'Node.js' }
const normalizeTech = (value: string) => techNames[value.trim().toLowerCase()] || value.trim()

function parseLine(line: string) {
  const result: string[] = []
  let current = '', quoted = false
  for (let i = 0; i < line.length; i++) {
    const char = line[i]
    if (char === '"') quoted = !quoted
    else if (char === ',' && !quoted) { result.push(current); current = '' }
    else current += char
  }
  result.push(current)
  return result.map((cell) => cell.trim())
}

function inferCategory(name: string, tech: string[]): WorkCategory {
  const text = `${name} ${tech.join(' ')}`.toLowerCase()
  if (/ゲーム|game/.test(text)) return 'ゲーム'
  if (/管理|crm|kanban|業務/.test(text)) return '業務ツール'
  if (/学習|quiz|study/.test(text)) return '学習ツール'
  if (/cli|command/.test(text)) return 'CLI'
  if (/developer|開発者|tool/.test(text)) return '開発者ツール'
  if (/react|next|firebase|web/.test(text)) return 'Webアプリ'
  return 'その他'
}

const rows = csvText.replace(/^\uFEFF/, '').trim().split(/\r?\n/).slice(1).map(parseLine)
const parsed = rows.map((row, index): AppWork => {
  const [name, status, releaseDate, developer, url, businessPotential, techText] = row
  const technologies = [...new Map(techText.split(/\s*[,\/、;]\s*/).filter(Boolean).map(normalizeTech).map((t) => [t.toLowerCase(), t])).values()]
  const extra = featuredInfo[name]
  return { id: `${name}-${index}`, name, status, releaseDate, developer, url, businessPotential, technologies, category: categoryOverrides[name] || inferCategory(name, technologies), featured: featuredOrder.includes(name), ...extra }
})

export const works = [...new Map(parsed.map((work) => [`${work.name.toLowerCase()}|${work.url?.toLowerCase()}`, work])).values()]
export const publishedWorks = works.filter((work) => work.status === '公開中' && work.url)
export const featuredWorks = featuredOrder.map((name) => publishedWorks.find((work) => work.name === name)).filter((work): work is AppWork => Boolean(work))
export const technologies = [...new Map(publishedWorks.flatMap((work) => work.technologies).map((tech) => [tech.toLowerCase(), tech])).values()].sort()
export const categories = [...new Set(publishedWorks.map((work) => work.category))]
export const stats = { published: publishedWorks.length, react: publishedWorks.filter((work) => work.technologies.some((tech) => tech.toLowerCase() === 'react')).length, technologies: technologies.length, categories: categories.length }
