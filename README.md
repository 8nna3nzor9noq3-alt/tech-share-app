# Tech Share

## アプリの概要
技術情報を投稿・共有するためのナレッジ共有Webアプリです。
Markdownで記事を書き、一覧・検索・詳細表示ができます。

## 技術スタックと選んだ理由
フロントエンドとバックエンドの両方をJavaScriptで統一でき、開発効率
に優れているため選択しました。
- フロントエンド：React
- バックエンド：Node.js
- データベース：json server によるDBの簡易な実現

## 工夫した点、・難しかった点
～工夫～
・ページネーションの追加
～難点～
・処理が流れる手順を理解するのが大変

## デモURL
- Render
https://tech-share-app-k8t7.onrender.com
- Vercel
https://tech-share-app-mu.vercel.app

## ローカルでの起動手順
- １）src/api.jsの1行目に”localhost:3000”を追記。
const BASE = import.meta.env.VITE_API_URL || 'localhost:3000'
- コマンドプロンプトで/tech-shar-appへ移動し、”npx json-erver db.json”を実行。
”localhost:3000 /articles”を開くと”db.json”の内容が確認できる。
- もう一つコマンドプロンプトを開き/tech-shar-appへ移動、”npm run dev”を実行。
”localhost:5173"を開くとホープ画面が表示される。

