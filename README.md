# かたち e-商店

## はじめに

このリポジトリは、架空のネットショッピングサービス「かたち e-商店」のコーポレートサイトです。HTML・CSSと基本的なJavaScriptを学んだ方が、模写コーディングに取り組む教材として使えます。

デモサイトは[こちら](https://y-tsuda-katachi.github.io/katachi-proj-e-shop/)

## ファイル構成

トップページはルートに置き、下層ページとCSS・JavaScriptは用途ごとのディレクトリに分けています。

- `index.html`：トップページ
- `src/service.html`：サービス
- `src/about.html`：私たちについて
- `src/access.html`：アクセス
- `src/inquiry.html`：お問い合わせ
- `css/style.css`：全ページ共通のスタイル
- `css/index.css`、`css/service.css`、`css/about.css`、`css/access.css`、`css/inquiry.css`：各ページのスタイル
- `js/script.js`：全ページ共通のJavaScript
- `js/inquiry.js`：お問い合わせフォームの入力確認
- `img/`：ロゴ、メインビジュアル、背景画像、favicon

## 模写コーディングの進め方

一度に全ページを作らず、次の順番で進めます。各段階でブラウザーを確認してから、次へ進んでください。

1. **トップページの骨組みを作る**  
   `index.html` にヘッダー、メインビジュアル、各セクション、フッターを配置します。文章や見出しはJavaScriptで表示する仮の文字を使います。見出しやリンクの順番が分かる状態を目指します。
2. **共通部分のスタイルを整える**  
   `css/style.css` でヘッダー、ナビゲーション、ボタン、フッターを整えます。続けて `css/index.css` でトップページの各セクションを仕上げます。まずパソコン幅で、内容の順番や余白が見本に近いかを確認します。
3. **残りのページを作る**  
   `src/service.html`、`src/about.html`、`src/access.html`、`src/inquiry.html` の順に進めます。共通のヘッダーとフッターはトップページのHTMLやCSSを参考にし、ページ間のリンクも確認します。
4. **スマートフォン表示に対応する**  
   `css/style.css` のメディアクエリで、画面幅が狭いときのナビゲーションや余白を調整します。パソコンとスマートフォンの幅で、文字やボタンが重ならずに読めるかを確認します。
5. **JavaScriptを確認する**  
   `js/script.js` でメニューの開閉と仮の文章の表示を確認します。最後に `js/inquiry.js` のフォーム入力チェックを確認します。このフォームは入力確認用のデモで、実際には送信されません。

途中で詰まったら、いったんその段階で止め、HTMLの要素、対応するCSS、必要なJavaScriptの順に確認してください。
