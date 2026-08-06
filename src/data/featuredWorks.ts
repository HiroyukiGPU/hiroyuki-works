type FeaturedInfo = { description: string; purpose: string; features: string[] }

export const featuredOrder = ['おとアテ！', '自分の興味に合わせて毎朝の技術ニュースを自動で届ける、個人向けニュース朝刊サイト', '顧客管理（CRM）', 'Kanbanボード', '投票作成', 'ストラテジーオンラインゲーム']

export const featuredInfo: Record<string, FeaturedInfo> = {
  'おとアテ！': { description: '音をテーマにしたWebアプリです。', purpose: 'アイデアを実際に操作できる形へ落とし込むために制作。', features: ['ブラウザで操作', 'データの保存'] },
  '技術ニュース朝刊': { description: '技術情報をチェックするためのWebアプリです。', purpose: '日々の情報収集を分かりやすくするために制作。', features: ['情報の一覧表示', 'レスポンシブ対応'] },
  '自分の興味に合わせて毎朝の技術ニュースを自動で届ける、個人向けニュース朝刊サイト': { description: '興味に合わせた技術ニュースを毎朝確認できるWebアプリです。', purpose: '日々の技術情報を継続して収集しやすくするために制作。', features: ['ニュースの一覧表示', 'レスポンシブ対応'] },
  '顧客管理（CRM）': { description: '顧客情報を管理する業務ツールです。', purpose: '業務情報をひとつの画面で扱うために制作。', features: ['顧客情報の管理', 'データの絞り込み'] },
  'Kanbanボード': { description: 'タスクを視覚的に整理するWebアプリです。', purpose: '作業状況を見渡しやすくするために制作。', features: ['タスクの整理', 'ステータス管理'] },
  '投票作成': { description: '投票を作成・共有するWebアプリです。', purpose: '意見を手軽に集められる形にするために制作。', features: ['投票の作成', '結果の表示'] },
  'ストラテジーオンラインゲーム': { description: 'ブラウザで遊べる戦略ゲームです。', purpose: 'ゲームのルールと画面操作をWeb上で形にするために制作。', features: ['ゲーム画面', '状態の管理'] },
}
