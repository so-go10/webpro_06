"use strict";

const express = require("express");
const app = express();

// 1回ごとの抽選履歴（サーバー再起動で消える）
let encounters = [];
let lastPokemon = "";
let latestDraw = null;

// 遊んだゲームの記録（サーバー再起動で初期状態に戻る）
const initialGameDate = new Date().toLocaleString("ja-JP");
let gameRecords = [
  { id: 1, title: "GTA 6", platform: "未記入", impression: "", date: initialGameDate },
  { id: 2, title: "時のオカリナリメイク", platform: "未記入", impression: "", date: initialGameDate },
  { id: 3, title: "進撃の巨人3", platform: "未記入", impression: "", date: initialGameDate }
];
let nextGameId = 4;

app.set("view engine", "ejs");
app.set("view cache", false);
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => res.redirect("/iro"));

// 遊んだゲームの一覧
app.get("/game", (req, res) => {
  res.render("game", { data: [...gameRecords].reverse() });
});

app.get("/game/new", (req, res) => {
  res.render("game_form", {
    data: { title: "", platform: "", impression: "" },
    action: "/game",
    heading: "ゲームを記録する",
    buttonText: "記録を追加"
  });
});

app.post("/game", (req, res) => {
  const title = (req.body.title || "").trim();
  const platform = (req.body.platform || "").trim();
  const impression = (req.body.impression || "").trim();
  if (!title || !platform || title.length > 60 || platform.length > 40 || impression.length > 300) {
    return res.status(400).send("入力内容を確認してください。<a href='/game/new'>戻る</a>");
  }
  gameRecords.push({ id: nextGameId++, title, platform, impression, date: new Date().toLocaleString("ja-JP") });
  res.redirect("/game");
});

app.get("/game/:id/edit", (req, res) => {
  const record = findGame(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/game'>一覧へ戻る</a>");
  res.render("game_form", {
    data: record,
    action: "/game/" + record.id + "/update",
    heading: "ゲーム記録を編集",
    buttonText: "変更を保存"
  });
});

app.post("/game/:id/update", (req, res) => {
  const record = findGame(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/game'>一覧へ戻る</a>");
  const title = (req.body.title || "").trim();
  const platform = (req.body.platform || "").trim();
  const impression = (req.body.impression || "").trim();
  if (!title || !platform || title.length > 60 || platform.length > 40 || impression.length > 300) {
    return res.status(400).send("入力内容を確認してください。<a href='/game/" + record.id + "/edit'>戻る</a>");
  }
  record.title = title;
  record.platform = platform;
  record.impression = impression;
  res.redirect("/game/" + record.id);
});

app.post("/game/:id/delete", (req, res) => {
  const index = gameRecords.findIndex((row) => row.id === Number(req.params.id));
  if (index === -1) return res.status(404).send("記録が見つかりません。<a href='/game'>一覧へ戻る</a>");
  gameRecords.splice(index, 1);
  res.redirect("/game");
});

app.get("/game/:id", (req, res) => {
  const record = findGame(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/game'>一覧へ戻る</a>");
  res.render("game_detail", { data: record });
});

// かぐら・あずきのご飯と体重の記録（サーバー再起動で初期状態に戻る）
const cats = [
  { name: "かぐら", image: "/public/kagu.jpg" },
  { name: "あずき", image: "/public/azu.jpg" }
];
let catRecords = [];
let nextCatRecordId = 1;

app.get("/cat", (req, res) => {
  res.render("cat", {
    cats,
    records: [...catRecords].sort((a, b) => b.id - a.id)
  });
});

app.get("/cat/new", (req, res) => {
  res.render("cat_form", {
    data: { catName: "かぐら", type: "ご飯", date: new Date().toISOString().slice(0, 10), foodName: "", amountGrams: "", weightKg: "", note: "" },
    action: "/cat",
    heading: "記録を追加",
    buttonText: "追加する"
  });
});

app.post("/cat", (req, res) => {
  const record = readCatRecord(req.body);
  if (!record) return res.status(400).send("入力内容を確認してください。<a href='/cat/new'>戻る</a>");
  catRecords.push({ id: nextCatRecordId++, ...record });
  res.redirect("/cat");
});

app.get("/cat/:id/edit", (req, res) => {
  const record = findCatRecord(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/cat'>一覧へ戻る</a>");
  res.render("cat_form", {
    data: record,
    action: "/cat/" + record.id + "/update",
    heading: "記録を編集",
    buttonText: "変更を保存"
  });
});

app.post("/cat/:id/update", (req, res) => {
  const existing = findCatRecord(req.params.id);
  if (!existing) return res.status(404).send("記録が見つかりません。<a href='/cat'>一覧へ戻る</a>");
  const updated = readCatRecord(req.body);
  if (!updated) return res.status(400).send("入力内容を確認してください。<a href='/cat/" + existing.id + "/edit'>戻る</a>");
  Object.assign(existing, updated);
  res.redirect("/cat/" + existing.id);
});

app.post("/cat/:id/delete", (req, res) => {
  const index = catRecords.findIndex((row) => row.id === Number(req.params.id));
  if (index === -1) return res.status(404).send("記録が見つかりません。<a href='/cat'>一覧へ戻る</a>");
  catRecords.splice(index, 1);
  res.redirect("/cat");
});

app.get("/cat/:id", (req, res) => {
  const record = findCatRecord(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/cat'>一覧へ戻る</a>");
  const cat = cats.find((item) => item.name === record.catName);
  res.render("cat_detail", { data: record, cat });
});

function readCatRecord(body) {
  const catName = (body.catName || "").trim();
  const type = body.type;
  const date = (body.date || "").trim();
  const note = (body.note || "").trim();
  if (!cats.some((item) => item.name === catName) || !["ご飯", "体重"].includes(type) || !date || note.length > 200) return null;

  const record = { catName, type, date, note };
  if (type === "ご飯") {
    const foodName = (body.foodName || "").trim();
    const amountGrams = Number(body.amountGrams);
    if (!foodName || foodName.length > 60 || !Number.isFinite(amountGrams) || amountGrams <= 0 || amountGrams > 10000) return null;
    record.foodName = foodName;
    record.amountGrams = amountGrams;
    record.weightKg = "";
  } else {
    const weightKg = Number(body.weightKg);
    if (!Number.isFinite(weightKg) || weightKg < 0.1 || weightKg > 100) return null;
    record.foodName = "";
    record.amountGrams = "";
    record.weightKg = weightKg;
  }
  return record;
}

function findCatRecord(id) {
  return catRecords.find((row) => row.id === Number(id));
}

// 履歴一覧と集計
app.get("/iro", (req, res) => {
  const shinyCount = encounters.filter((row) => row.result === "色違い").length;
  const total = encounters.length;
  const observedRate = total === 0 ? 0 : (shinyCount / total) * 100;

  res.render("iro", {
    data: [...encounters].reverse(),
    lastPokemon,
    latestDraw,
    total,
    shinyCount,
    observedRate
  });
});

// 厳選結果の分析ページ
app.get("/iro/stats", (req, res) => {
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

  res.render("iro_stats", {
    total: ordered.length,
    shinyCount: shinyRows.length,
    firstShiny: shinyRows[0] || null,
    bins,
    hits,
    maxBin
  });
});

// 1回分を抽選して記録
app.post("/iro", (req, res) => {
  const pokemon = (req.body.pokemon || "").trim();
  if (!pokemon || pokemon.length > 40) {
    return res.status(400).send("ポケモン名を確認してください。<a href='/iro'>戻る</a>");
  }

  const result = Math.random() < 1 / 32 ? "色違い" : "通常";
  const id = encounters.length === 0
    ? 1
    : Math.max(...encounters.map((row) => row.id)) + 1;
  const record = { id, pokemon, result, date: new Date().toLocaleString("ja-JP") };
  encounters.push(record);
  lastPokemon = pokemon;
  latestDraw = record;
  res.redirect("/iro");
});

// 1回分の詳細
app.get("/iro/:id", (req, res) => {
  const record = findEncounter(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/iro'>一覧へ戻る</a>");
  res.render("iro_detail", { data: record });
});

// 結果の編集フォーム
app.get("/iro/:id/edit", (req, res) => {
  const record = findEncounter(req.params.id);
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/iro'>一覧へ戻る</a>");
  res.render("iro_edit", { data: record });
});

// 記録を更新
app.post("/iro/:id/update", (req, res) => {
  const record = findEncounter(req.params.id);
  const pokemon = (req.body.pokemon || "").trim();
  const result = req.body.result;
  if (!record) return res.status(404).send("記録が見つかりません。<a href='/iro'>一覧へ戻る</a>");
  if (!pokemon || pokemon.length > 40 || !["通常", "色違い"].includes(result)) {
    return res.status(400).send("ポケモン名と結果を確認してください。<a href='/iro/" + record.id + "/edit'>戻る</a>");
  }
  record.pokemon = pokemon;
  record.result = result;
  res.redirect("/iro/" + record.id);
});

// 記録を削除
app.post("/iro/:id/delete", (req, res) => {
  const index = encounters.findIndex((row) => row.id === Number(req.params.id));
  if (index === -1) return res.status(404).send("記録が見つかりません。<a href='/iro'>一覧へ戻る</a>");
  encounters.splice(index, 1);
  res.redirect("/iro");
});

function findEncounter(id) {
  return encounters.find((row) => row.id === Number(id));
}

function findGame(id) {
  return gameRecords.find((row) => row.id === Number(id));
}

app.listen(8080, () => {
  console.log("Weblast server listening on http://localhost:8080");
});
