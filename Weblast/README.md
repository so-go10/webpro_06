# Webプログラミング最終課題

Webプログラミングの最終課題として、Expressを使った3つの記録システムを作成した。

24G1027 江戸颯冴

ソースコード：[GitHubリポジトリ](https://github.com/so-go10/webpro_06) ／ [Weblastフォルダ](https://github.com/so-go10/webpro_06/tree/main/Weblast)

## システム

- 色違い厳選の記録：`/iro`
- ゲーム感想の記録：`/game`
- かぐらとあずきのご飯・体重の記録：`/cat`

3つは同じサーバー上で動く。ブラウザのURL欄にそれぞれのパスを入力して開く。

## 起動方法

```sh
npm install
node app10.js
```

起動後、例えば `http://localhost:8080/iro` を開く。終了するときは、起動したターミナルで `Ctrl+C` を押す。

## 仕様書

- 利用者向け：[user_spec.md](user_spec.md)
- 管理者向け：[adm_spec.md](adm_spec.md)
- 開発者向け：[spec.md](spec.md)
  - 色違い厳選：[dev_spec_iro.md](dev_spec_iro.md)
  - ゲーム感想：[dev_spec_game.md](dev_spec_game.md)
  - 猫の記録：[dev_spec_cat.md](dev_spec_cat.md)


## ファイル構成

- `app10.js`：Expressの設定、ページ処理、データの記録
- `views/`：EJSで作った画面
- `public/`：CSSと猫の写真
- `images/`：利用者向け仕様書に載せる画面写真

記録データはプログラム内の配列に保存している。サーバーを終了または再起動すると、追加・変更した記録は消える。

## 開発時のAI利用

今回のWebプログラミングの授業では扱っていないCSSは、クリティカルコンピューティングで学んだ内容を使った。CSSで色や配置を整え、画面を読みやすくするために取り入れた。
AIにはコード案の相談や、不明点の説明を依頼した。
提示された内容はvscode上の実装を確認しながら取り入れ、必要に応じて調整した。
