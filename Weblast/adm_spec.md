# 管理者向け仕様書
本書では、システムの動作環境、起動方法、データの管理方法について説明します。

## 動作環境

- Node.js
- npm
- ExpressとEJS（`package.json` からインストール）
- ポート番号：8080

## インストール

GitHubから取得したリポジトリでは、`webpro_06` の中にプロジェクト `Weblast` があります。ターミナルでリポジトリのルートから `Weblast` に移動して、次を実行します。

```sh
cd Weblast
npm install
```

## 起動

`Weblast` ディレクトリにいる状態で、同じターミナルから次を実行します。

```sh
node app10.js
```

起動すると、`Weblast server listening on http://localhost:8080` と表示されます。ブラウザでは各システムを次のURLで開きます。

- `http://localhost:8080/iro`
- `http://localhost:8080/game`
- `http://localhost:8080/cat`

3つのシステムは、1つの `app10.js` と1つのサーバープロセスで動作します。サーバーは1回だけ起動します。

## 終了

起動したターミナルを選択して `Ctrl+C` を押します。

## 起動できない場合

### `Cannot find module 'express'` と表示される

`webpro_06/Weblast` に移動して `npm install` を実行してから、`node app10.js` を実行します。

### `EADDRINUSE` と表示される

8080番ポートを別のサーバーが使用しています。以前起動したターミナルがあれば、そこで `Ctrl+C` を押して停止します。停止を確認してから `node app10.js` を1回だけ実行します。

### ページが見つからない、画面が表示されない

VS Codeで `webpro_06` 内の `Weblast` フォルダを開いていることを確認します。画面は `views`、CSSと写真は `public` に置きます。ファイルを変更した後は、サーバーを `Ctrl+C` で止めてから起動し直します。

## データと既知の制限

- データベースは使わず、記録は `app10.js` 内の配列に保存します。
- サーバーを再起動すると、厳選履歴と猫の記録は初期状態に戻ります。ゲーム記録はサンプル状態に戻ります。
- ログイン機能はありません。ローカルでの課題確認を想定しています。
- 猫の写真は `public/azu.jpg` と `public/kagu.jpg` を参照します。
