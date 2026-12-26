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
- [開発者向け仕様書の一覧](Weblast/spec.md)
  - [色違い厳選](Weblast/dev_spec_iro.md)・[ゲーム感想](Weblast/dev_spec_game.md)・[猫の記録](Weblast/dev_spec_cat.md)

## データについて

記録は `Weblast/app10.js` 内の配列で管理しており、データベースには保存していません。そのため、サーバーを再起動すると、色違い厳選と猫の記録は初期状態に戻り、ゲーム感想は最初のサンプル記録に戻ります。

## 開発時のAI利用

画面の色や配置には、クリティカルコンピューティングで学んだCSSを使いました。コードで迷ったときはAIに案や考え方を聞き、VS Code上で確認しながら自分で調整しました。
