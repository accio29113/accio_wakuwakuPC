# わくわく！パソコンれんしゅう

12種類のゲームを収録した、GitHub Pages向けの一般公開用フォルダです。
ビルドやnpmのインストールは不要です。

## VS Codeで確認する

1. ZIPを右クリックして「すべて展開」します。
2. VS Codeで「ファイル」→「フォルダーを開く」から、index.htmlが入った accio-wakuwaku-pc フォルダを開きます。
3. 拡張機能「Live Server」をインストールします。
4. index.htmlを開き、右下の「Go Live」を押します。
5. ブラウザでゲームを確認します。

## GitHub Pagesで公開する

1. GitHubで新しいリポジトリを作ります。
2. 「Add file」→「Upload files」で、このフォルダの中身をアップロードします。
   index.htmlがリポジトリの一番上に置かれるようにしてください。
   ZIPのままアップロードするとゲームを公開できません。
3. 「Commit changes」で保存します。
4. 「Settings」→「Pages」を開きます。
5. 「Deploy from a branch」を選び、ブランチ「main」、フォルダ「/(root)」を選んで「Save」を押します。
6. 公開処理が終わったら、Pagesに表示されるURLを開きます。

アップロード時に .nojekyll が表示されなくても、今回のHTML・CSS・JavaScriptの構成はそのまま公開できます。
サブフォルダ付きのGitHub Pagesでも動く相対パスにしています。

## 保存について

得点は、使っているブラウザのプロファイル内に保存します。
Sites版からGitHub Pages版へ得点や設定は自動で引き継がれません。
GitHub Pages版の得点と、VS CodeのLive Serverで遊んだ得点も別になります。
ブラウザのサイトデータを削除すると記録も消えます。

## 先生用の機能について

このフォルダは一般利用者がゲームを遊ぶためのプレイ版です。
Sites版の先生用ログイン・設定画面・得点リセット画面は含めていません。
Sites版はサーバー側で管理者を確認していますが、GitHub Pagesは静的ファイルの配信です。
同じ管理者限定機能を追加するには、別途認証とサーバーの仕組みが必要です。

元のSites版は https://accio-wakuwaku-pc.convivialcamel1.chatgpt.site/ です。
今回の書き出しで元のサイトの公開設定や内容は変更していません。

## ファイル

- index.html — ページ本体
- style.css — 配色・レイアウト
- game.js — 共通機能と初期3ゲーム
- editing-games.js — ドラッグ・選択削除・コピー
- mouse-games.js — ダブルクリック・スクロール
- shopping-game.js — おかいもの
- resize-game.js — サイズ変更
- text-games.js — 元に戻す・文字修正
- accio-logo.png — アクシオのロゴ
- yusei-magic.woff — 日本語フォント
- Yusei-Magic-OFL.txt — フォントライセンス

物理キーボード・マウスを使うPCでの練習を想定しています。
書き出し時にファイル参照とJavaScript構文を確認しています。
全12ゲームを実ブラウザで通して遊ぶ確認は未実施です。

## イラストについて

- art.js — かわいいイラスト（どうぶつ・たべもの・かたち・ゲームのアイコン）をまとめたファイル
- avatars/ — トップ画面とけっか画面に出てくるアバター画像
