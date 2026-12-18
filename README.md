# Tech Share

技術情報を投稿・共有するためのナレッジ共有Webアプリです。Markdownで記事を書き、一覧・検索・詳細表示ができます。React（JavaScript）の学習を目的とした個人開発です。

- フロントエンド: https://（VercelのURL）
- API（json-server）: https://tech-share-app-k8t7.onrender.com/articles


## 主な機能

| 機能 | 内容 |
|---|---|
| 記事一覧 | 3列×3段のカード表示、ページネーション、新しい順の並び替え |
| 記事検索 | タイトル・本文を対象に、入力と同時に絞り込み（大文字・小文字を区別しない） |
| 記事詳細 | Markdown（GFM対応）を読みやすく表示 |
| 記事の作成・編集 | 1つのコンポーネントで兼用。入力中にリアルタイムでプレビュー表示 |
| 記事の削除 | 確認ダイアログのあとに削除し、トップページへ戻る |
| 認証 | 新規登録、名前とパスワードでのログイン・ログアウト |
| マイページ | ログイン中の本人の情報と、投稿した記事の一覧 |
| アクセス制御 | 未ログイン時は記事の作成・編集・マイページを開けない。編集・削除は投稿者本人にだけ表示 |

## 使用技術

- **React** + **Vite**（JavaScript）
- **React Router**: ルーティング、ログイン必須ページの制御
- **Tailwind CSS**（v4）+ `@tailwindcss/typography`: スタイリング
- **react-markdown** + **remark-gfm**: Markdownの描画
- **json-server**: 開発・検証用のREST API
- **Vercel**（フロントエンド）/ **Render**（API）: デプロイ

## 設計のポイント

- **Atomic Designによるコンポーネント分割**: `atoms` → `molecules` → `organism` → `templates` → `pages` の階層で、再利用しやすい構成にしています。
- **Context APIによる認証状態の管理**: `AuthContext`で`user`、`login`、`logout`などを提供し、`useAuth()`フックで各コンポーネントから参照します。
- **検索ロジックのカスタムフック化**: `useSearch`に切り出し、`useMemo`で記事または検索ワードが変わったときだけ再計算します。
- **一覧表示の共通化**: トップページとマイページで、同じ`ArticleGrid`コンポーネントを使っています。
- **APIの接続先を環境変数で切り替え**: `VITE_API_URL`により、ローカルと本番で接続先を変えられます。

## ディレクトリ構成

```text
src/
├─ main.jsx
├─ App.jsx                 ルーティングの定義
├─ api.js                  API呼び出しの共通処理
├─ components/
│  ├─ atoms/               Button, Logo
│  ├─ molecules/           ArticleCard, Pagination, MarkdownView, UserMenu, ActionBar
│  ├─ organism/            Header, ArticleGrid
│  └─ templates/           Layout, ProtectedRoute
├─ contexts/               AuthContext
├─ hooks/                  useSearch
└─ pages/                  Home, Article, Editor, Login, Register, MyPage
```

## 既知の制限

学習用のため、次の点は本番運用には向きません。

- 認証はブラウザの`localStorage`を使った簡易的なものです。パスワードはハッシュ化して保存していますが、サーバー側での認証・権限確認はありません。
- 編集・削除の権限確認は画面側のみで、APIを直接呼び出せば他人の記事も操作できます。
- json-serverのデータは、再デプロイや再起動で元に戻る場合があります。

## 今後の改善案

- バックエンドでの認証（JWTなど）と、サーバー側の権限チェック
- データベースへの移行（Supabase、Firebaseなど）
- 記事へのタグ付け、画像の添付
- テストの追加（Vitest、React Testing Library）

