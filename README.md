# Hiroyuki Works

React / TypeScript / Viteで制作した、個人開発アプリのポートフォリオサイトです。作品CSVを読み込み、公開中の作品数・使用技術・カテゴリを自動集計します。

## 起動方法

```bash
npm install
npm run dev
```

本番ビルドは `npm run build`、ローカル確認は `npm run preview` です。

## 作品データの更新

`src/data/works.csv` をUTF-8で編集してください。列は「アプリ名, 状態, リリース日, 開発者, アプリ公開URL, 事業化の可能性, 使った技術, 数式」です。技術は `/`、`、`、`;` のいずれかで区切れます。

- 一覧には「公開中」かつURLがある作品だけが表示されます。
- 同一名称・同一URLは自動的に1件へまとめます。
- 技術名の大文字・小文字と代表的な表記揺れを正規化します。
- Featured作品の説明は `src/data/featuredWorks.ts` で編集します。
- カテゴリの誤分類は `src/data/categoryOverrides.ts` で上書きできます。

## GitHub Pagesへの公開

`main` ブランチへpushすると、GitHub ActionsがビルドしてGitHub Pagesへ自動公開します。

公開URL: https://hiroyukigpu.github.io/hiroyuki-works/

## 仮設定・TODO

作品データには、提供された本人用CSVを反映しています。Featured作品の説明文は作品名から分かる範囲の補足データです。

問い合わせはFirestoreへ直接保存せず、入力を検証してXのDM文面を生成します。XのDM URLはアカウントのrecipient IDが確定後に設定してください。

XのDM recipient IDは未設定です。必要に応じて `src/sections/Contact.tsx` のDM URLへ追加してください。
