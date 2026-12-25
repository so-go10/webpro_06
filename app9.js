"use strict";

const express = require("express");
const app = express();

// 1回ごとの抽選履歴（サーバー再起動で消える）
let encounters = [];
let lastPokemon = "";
let latestDraw = null;

// 遊んだゲームの記録（サーバー再起動で消える）
let gameRecords = [
  { id: 1, title: "GTA 6", platform: "未記入", impression: "", date: new Date().toLocaleString("ja-JP") },
  { id: 2, title: "時のオカリナリメイク", platform: "未記入", impression: "", date: new Date().toLocaleString("ja-JP") },
  { id: 3, title: "進撃の巨人3", platform: "未記入", impression: "", date: new Date().toLocaleString("ja-JP") }
];
let nextGameId = 4;

app.set("view engine", "ejs");
// EJSの変更を次のページ表示から読み込む
app.set("view cache", false);
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => res.redirect("/shiny"));

// 遊んだゲームの一覧
app.get("/games", (req, res) => {
  res.render("games", { data: [...gameRecords].reverse() });
});

// 新しいゲームの入力フォーム
app.get("/games/new", (req, res) => {
  res.render("game_form", {
    data: { title: "", platform: "", impression: "" },
    action: "/games",
    heading: "ゲームを記録する",
    buttonText: "記録を追加"
  });
});

// ゲーム記録を追加
app.post("/games", (req, res) => {
  const title = (req.body.title || "").trim();
  const platform = (req.body.platform || "").trim();
  const impression = (req.body.impression || "").trim();
  if (!title || !platform || title.length > 60 || platform.length > 40 || impression.length > 300) {
    return res.status(400).send("入力内容を確認してください。<a href='/games/new'>戻る</a>");
  }
  gameRecords.push({
    id: nextGameId++,
    title,
    platform,
    impression,
    date: new Date().toLocaleString("ja-JP")
  });
  res.redirect("/games");
});

// ゲーム記録の詳細
app.get("/games/:id", (req, res) => {
  const record = findGame(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/games'>一覧へ戻る</a>");
  res.render("game_detail", { data: record });
});

// ゲーム記録の編集フォーム
app.get("/games/:id/edit", (req, res) => {
  const record = findGame(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/games'>一覧へ戻る</a>");
  res.render("game_form", {
    data: record,
    action: "/games/" + record.id + "/update",
    heading: "ゲーム記録を編集",
    buttonText: "変更を保存"
  });
});

// ゲーム記録を更新
app.post("/games/:id/update", (req, res) => {
  const record = findGame(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/games'>一覧へ戻る</a>");
  const title = (req.body.title || "").trim();
  const platform = (req.body.platform || "").trim();
  const impression = (req.body.impression || "").trim();
  if (!title || !platform || title.length > 60 || platform.length > 40 || impression.length > 300) {
    return res.status(400).send("入力内容を確認してください。<a href='/games/" + record.id + "/edit'>戻る</a>");
  }
  record.title = title;
  record.platform = platform;
  record.impression = impression;
  res.redirect("/games/" + record.id);
});

// ゲーム記録を削除
app.post("/games/:id/delete", (req, res) => {
  const index = gameRecords.findIndex((row) => row.id === Number(req.params.id));
  if (index === -1) return res.status(404).send("記録が見つかりません。<a href='/games'>一覧へ戻る</a>");
  gameRecords.splice(index, 1);
  res.redirect("/games");
});

// 履歴一覧と集計
app.get("/shiny", (req, res) => {
  const shinyCount = encounters.filter((row) => row.result === "色違い").length;
  const total = encounters.length;
  const observedRate = total === 0 ? 0 : (shinyCount / total) * 100;

  res.render("shiny", {
    data: [...encounters].reverse(),
    lastPokemon,
    latestDraw,
    total,
    shinyCount,
    observedRate
  });
});

// 厳選結果の分析ページ
app.get("/shiny/stats", (req, res) => {
  const ordered = [...encounters].sort((a, b) => a.id - b.id);
  const shinyRows = ordered.filter((row) => row.result === "色違い");
  const lastAttempt = ordered.length === 0 ? 0 : ordered[ordered.length - 1].id;
  const bins = [];

  for (let first = 1; first <= lastAttempt; first += 10) {
    const end = first + 9;
    const inRange = ordered.filter((row) => row.id >= first && row.id <= end);
    bins.push({
      label: first + "–" + Math.min(end, lastAttempt),
      first,
      shinyCount: inRange.filter((row) => row.result === "色違い").length
    });
  }

  const hits = shinyRows.map((row, index) => ({
    ...row,
    gap: index === 0 ? row.id : row.id - shinyRows[index - 1].id
  }));
  const maxBin = Math.max(1, ...bins.map((bin) => bin.shinyCount));

  res.render("shiny_stats", {
    total: ordered.length,
    shinyCount: shinyRows.length,
    firstShiny: shinyRows[0] || null,
    bins,
    hits,
    maxBin
  });
});

// 1回分を抽選して記録
app.post("/shiny", (req, res) => {
  const pokemon = (req.body.pokemon || "").trim();
  if (!pokemon || pokemon.length > 40) {
    return res.status(400).send("ポケモン名を確認してください。<a href='/shiny'>戻る</a>");
  }

  const result = Math.random() < 1 / 32 ? "色違い" : "通常";
  const id = encounters.length === 0
    ? 1
    : Math.max(...encounters.map((row) => row.id)) + 1;
  const record = { id, pokemon, result, date: new Date().toLocaleString("ja-JP") };
  encounters.push(record);
  lastPokemon = pokemon;
  latestDraw = record;
  res.redirect("/shiny");
});

// 1回分の詳細
app.get("/shiny/:id", (req, res) => {
  const record = findEncounter(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/shiny'>一覧へ戻る</a>");
  res.render("shiny_detail", { data: record });
});

// 結果の編集フォーム
app.get("/shiny/:id/edit", (req, res) => {
  const record = findEncounter(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/shiny'>一覧へ戻る</a>");
  res.render("shiny_edit", { data: record });
});

// 記録を更新
app.post("/shiny/:id/update", (req, res) => {
  const record = findEncounter(req.params.id);
  const pokemon = (req.body.pokemon || "").trim();
  const result = req.body.result;
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/shiny'>一覧へ戻る</a>");
  if (!pokemon || pokemon.length > 40 || !["通常", "色違い"].includes(result)) {
    return res.status(400).send("ポケモン名と結果を確認してください。<a href='/shiny/" + record.id + "/edit'>戻る</a>");
  }
  record.pokemon = pokemon;
  record.result = result;
  res.redirect("/shiny/" + record.id);
});

// 記録を削除
app.post("/shiny/:id/delete", (req, res) => {
  const index = encounters.findIndex((row) => row.id === Number(req.params.id));
  if (index === -1) return res.status(404).send("記録が見つかりません。<a href='/shiny'>一覧へ戻る</a>");
  encounters.splice(index, 1);
  res.redirect("/shiny");
});

function findEncounter(id) {
  return encounters.find((row) => row.id === Number(id));
}

function findGame(id) {
  return gameRecords.find((row) => row.id === Number(id));
}

app.listen(8080, () => {
  console.log("Shiny encounter log listening on port 8080!");
});
