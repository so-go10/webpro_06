# Webプログラミング最終課題

24G1027 江戸颯冴

ソースコード：[GitHubリポジトリ](https://github.com/so-go10/webpro_06) ／ [Weblastフォルダ](https://github.com/so-go10/webpro_06/tree/main/Weblast)

最終課題のプログラムと仕様書は `Weblast/` にまとめています。

## 作成したシステム

- 色違い厳選の記録：`/iro`
- ゲーム感想の記録：`/game`
- かぐらとあずきのご飯・体重の記録：`/cat`

3つのシステムは同じサーバーで動作します。

## 起動方法

リポジトリのルートで、次を実行します。

```sh
cd Weblast
npm install
node app10.js
```

起動後、ブラウザで次のいずれかを開きます。

- `http://localhost:8080/iro`
- `http://localhost:8080/game`
- `http://localhost:8080/cat`

終了するときは、起動したターミナルで `Ctrl+C` を押します。

## 仕様書

- [利用者向け](Weblast/user_spec.md)
- [管理者向け](Weblast/adm_spec.md)
- 開発者向け：[色違い厳選](Weblast/dev_spec_iro.md)・[ゲーム感想](Weblast/dev_spec_game.md)・[猫の記録](Weblast/dev_spec_cat.md)

## データについて

記録は `Weblast/app10.js` 内の配列に保存しています。データベースは使用していません。サーバーを再起動すると、追加・変更した記録は消えます。

## 開発時のAI利用

今回のWebプログラミングの授業では扱っていないCSSは、クリティカルコンピューティングで学んだ内容を使いました。AIにはコード案の相談や不明点の説明を依頼し、VS Code上で実装を確認して必要に応じて調整しました。
