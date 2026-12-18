Tech Share

技術情報を投稿・共有するためのナレッジ共有Webアプリです。Markdownで記事を書き、一覧・検索・詳細表示ができます。React（JavaScript）の学習を目的とした個人開発です。

フロントエンド: https://（VercelのURL）
API（json-server）: https://tech-share-app-k8t7.onrender.com/articles

API側は無料プランのため、しばらくアクセスがないと停止します。初回の表示に1分ほどかかることがあります。

主な機能
機能	内容
記事一覧	3列×3段のカード表示、ページネーション、新しい順の並び替え
記事検索	タイトル・本文を対象に、入力と同時に絞り込み（大文字・小文字を区別しない）
記事詳細	Markdown（GFM対応）を読みやすく表示
記事の作成・編集	1つのコンポーネントで兼用。入力中にリアルタイムでプレビュー表示
記事の削除	確認ダイアログのあとに削除し、トップページへ戻る
認証	新規登録、名前とパスワードでのログイン・ログアウト
マイページ	ログイン中の本人の情報と、投稿した記事の一覧
アクセス制御	未ログイン時は記事の作成・編集・マイページを開けない。編集・削除は投稿者本人にだけ表示
使用技術
React + Vite（JavaScript）
React Router: ルーティング、ログイン必須ページの制御
Tailwind CSS（v4）+ @tailwindcss/typography: スタイリング
react-markdown + remark-gfm: Markdownの描画
json-server: 開発・検証用のREST API
Vercel（フロントエンド）/ Render（API）: デプロイ
設計のポイント
Atomic Designによるコンポーネント分割: atoms → molecules → organism → templates → pages の階層で、再利用しやすい構成にしています。
Context APIによる認証状態の管理: AuthContextでuser、login、logoutなどを提供し、useAuth()フックで各コンポーネントから参照します。
検索ロジックのカスタムフック化: useSearchに切り出し、useMemoで記事または検索ワードが変わったときだけ再計算します。
一覧表示の共通化: トップページとマイページで、同じArticleGridコンポーネントを使っています。
APIの接続先を環境変数で切り替え: VITE_API_URLにより、ローカルと本番で接続先を変えられます。
