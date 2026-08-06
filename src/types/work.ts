export type WorkCategory = 'Webアプリ' | '業務ツール' | 'ゲーム' | '開発者ツール' | '学習ツール' | 'CLI' | 'その他'

export type AppWork = {
  id: string
  name: string
  status: string
  releaseDate?: string
  developer?: string
  url?: string
  businessPotential?: string
  technologies: string[]
  category: WorkCategory
  featured: boolean
  description?: string
  purpose?: string
  features?: string[]
  thumbnail?: string
}
