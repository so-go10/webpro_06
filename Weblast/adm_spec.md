# 管理者向け仕様書
本書では、システムの動作環境、起動方法、データの管理方法について説明します。

## 動作環境

- Node.js
- npm
- ExpressとEJS（`package.json` からインストール）
- ポート番号：8080

## インストール

GitHubから取得したリポジトリでは、`webpro_06` の中にプロジェクト `Weblast` がある。ターミナルでリポジトリのルートから `Weblast` に移動して、次を実行する。

```sh
cd Weblast
npm install
```

## 起動

`Weblast` ディレクトリにいる状態で、同じターミナルから次を実行する。

```sh
node app10.js
```

起動すると、`Weblast server listening on http://localhost:8080` と表示される。ブラウザでは各システムを次のURLで開く。

- `http://localhost:8080/iro`
- `http://localhost:8080/game`
- `http://localhost:8080/cat`

3つのシステムは、1つの `app10.js` と1つのサーバープロセスで動作する。サーバーは1回だけ起動する。

## 終了

起動したターミナルを選択して `Ctrl+C` を押す。

## 起動できない場合

### `Cannot find module 'express'` と表示される

`webpro_06/Weblast` に移動して `npm install` を実行してから、`node app10.js` を実行する。

### `EADDRINUSE` と表示される

8080番ポートを別のサーバーが使用している。以前起動したターミナルがあれば、そこで `Ctrl+C` を押して停止する。停止を確認してから `node app10.js` を1回だけ実行する。

### ページが見つからない、画面が表示されない

VS Codeで `webpro_06` 内の `Weblast` フォルダを開いていることを確認する。画面は `views`、CSSと写真は `public` に置く。ファイル変更後は、サーバーを `Ctrl+C` で止めてから起動し直す。

## データと既知の制限

- データベースは使わず、記録は `app10.js` 内の配列に保存する。
- サーバーを再起動すると、厳選履歴と猫の記録は消える。ゲーム記録はサンプル状態に戻る。
- ログイン機能はない。ローカルでの課題確認を想定している。
- 猫の写真は `public/azu.jpg` と `public/kagu.jpg` を参照する。
