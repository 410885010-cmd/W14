---
title: GameMap × p5.js　作業筆記

---


# GameMap × p5.js　作業筆記

:::info
🌐 **作品網站（可直接執行）**：https://410885010-cmd.github.io/W14/
💻 **GitHub 原始碼**：https://github.com/410885010-cmd/W14
📦 **程式碼壓縮檔**：https://410885010-cmd.github.io/W14/繳交/GameMap_20261217/GameMap_20261217_程式碼.zip
:::

**這次做什麼**：從 H5P 網站挑了「Game Map（遊戲地圖）」範例，用 Lumi 另存成含函數庫的 .h5p，匯入老師的萬用專案，再讓 p5.js 在右邊畫一張「迷你關卡地圖」：關卡的鎖住／開放／完成會同步，點 p5.js 的圓點可以打開 H5P 關卡，答題會跳出對錯小球並累計得分，最後可匯出 CSV。

## 詢問AI_1

> 需求卡：學習1：放入我的 H5P，請 AI 補齊函數庫｜結果：成功｜2026/12/17

:::success
```tex!
【角色】你是熟悉 p5.js、H5P 與 h5p-standalone 的網頁工程師，請用國中老師聽得懂的說法解釋你改了什麼
【目標】我從 H5P 網站挑了「Game Map」範例，用 Lumi（0.9.4.1）另存成 Game_Map.h5p，請帶我把它放進 h5p/main，並依照檢查報告補齊缺少的函數庫
【使用對象】國小高年級與國中學生，電腦、平板與手機都會使用
【內容】執行 node tools/h5p.mjs import Game_Map.h5p 之後，檢查結果是「全部通過：共需要 19 個函數庫」；其中 H5P.Components-1.0 是別的函數庫在用的共用元件
【限制】執行環境：本機用 Live Server（或提示教練的網頁預覽）開啟，最後放 GitHub Pages。H5P 播放器用資料夾內的 h5p-player/（h5p-standalone 3.x），不要改用 CDN，也不要嵌入別人網站的 iframe。所有 H5P 內容共用 h5p/libraries；函數庫資料夾名稱必須是「機器名稱-主版本.次版本」，而且要和 h5p.json 寫的版本一模一樣；content.json 用到的每一個函數庫都要列在 h5p.json 的 preloadedDependencies，否則會出現 Unable to find constructor。不要修改、也不要自己寫或猜 h5p/libraries 裡的程式碼。H5P 會放在 iframe 裡：bridge.js 已經監聽 iframe 裡的 H5P.externalDispatcher；外面網頁的 CSS 管不到 iframe，改 H5P 樣式要寫在 h5p-fix.css。這一步只能修改 h5p/main/h5p.json；請先告訴我要執行哪些指令，再根據我貼上的報告說明下一步
【驗收條件】
1. 當我開啟網頁，應該看到 Game Map 地圖，下方沒有黃色的「H5P 載入檢查」報告
2. 當我執行 node tools/h5p.mjs check，應該看到「✅ 全部通過」

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_1
::::spoiler 按下顯示_程式碼_1
:::info
**h5p/main/h5p.json**
```json=
{"embedTypes":["iframe"],"language":"en","title":"Game Map","mainLibrary":"H5P.GameMap","license":"U","preloadedDependencies":[{"machineName":"H5P.AdvancedText","majorVersion":1,"minorVersion":1},{"machineName":"H5P.MultiChoice","majorVersion":1,"minorVersion":16},{"machineName":"FontAwesome","majorVersion":4,"minorVersion":5},{"machineName":"H5P.JoubelUI","majorVersion":1,"minorVersion":3},{"machineName":"H5P.Transition","majorVersion":1,"minorVersion":0},{"machineName":"H5P.FontIcons","majorVersion":1,"minorVersion":0},{"machineName":"H5P.Question","majorVersion":1,"minorVersion":5},{"machineName":"H5P.MemoryGame","majorVersion":1,"minorVersion":3},{"machineName":"H5P.Timer","majorVersion":0,"minorVersion":4},{"machineName":"H5P.DragText","majorVersion":1,"minorVersion":10},{"machineName":"jQuery.ui","majorVersion":1,"minorVersion":10},{"machineName":"H5P.Blanks","majorVersion":1,"minorVersion":14},{"machineName":"H5P.TextUtilities","majorVersion":1,"minorVersion":3},{"machineName":"H5P.Dialogcards","majorVersion":1,"minorVersion":9},{"machineName":"H5P.Audio","majorVersion":1,"minorVersion":5},{"machineName":"H5P.SingleChoiceSet","majorVersion":1,"minorVersion":11},{"machineName":"H5P.SoundJS","majorVersion":1,"minorVersion":0},{"machineName":"H5P.GameMap","majorVersion":1,"minorVersion":5}],"defaultLanguage":"zh","extraTitle":"Game Map"}
```
:::
::::

![貼圖_1](https://410885010-cmd.github.io/W14/繳交/GameMap_20261217/images/貼圖_1_開啟網頁.png)

## 詢問AI_2

> 需求卡：學習2：H5P → p5.js（依我的題型串接）｜結果：成功｜2026/12/17

:::success
```tex!
【角色】你是熟悉 p5.js、H5P 與 h5p-standalone 的網頁工程師，請用國中老師聽得懂的說法解釋你改了什麼
【目標】H5P 進入關卡、作答、解鎖關卡時，p5.js 畫面跟著改變：地圖上每一個關卡畫成圓點（紅＝鎖住、藍＝開放、綠＝完成），答對答錯跳出綠球或紅球
【使用對象】國小高年級與國中學生，電腦、平板與手機都會使用
【互動】bridge.js 已經把題型包成 on('page')、on('answer')；Game Map 是新題型（H5P.GameMap），請在 bridge.js 的 attach() 補上：關卡名稱當作「頁」、進入關卡時發 page、並每 0.3 秒讀 iframe 裡關卡按鈕的狀態發 stages 事件；GameMap 本身要列入容器題型，避免紀錄重複
【限制】執行環境：本機用 Live Server（或提示教練的網頁預覽）開啟，最後放 GitHub Pages。H5P 播放器用資料夾內的 h5p-player/（h5p-standalone 3.x），不要改用 CDN，也不要嵌入別人網站的 iframe。所有 H5P 內容共用 h5p/libraries；函數庫資料夾名稱必須是「機器名稱-主版本.次版本」，而且要和 h5p.json 寫的版本一模一樣；content.json 用到的每一個函數庫都要列在 h5p.json 的 preloadedDependencies，否則會出現 Unable to find constructor。不要修改、也不要自己寫或猜 h5p/libraries 裡的程式碼。H5P 會放在 iframe 裡：bridge.js 已經監聽 iframe 裡的 H5P.externalDispatcher；外面網頁的 CSS 管不到 iframe，改 H5P 樣式要寫在 h5p-fix.css。只修改 index.html、sketch.js、bridge.js、style.css，請給我完整的檔案內容並註明檔名
【驗收條件】
1. 當我在 H5P 按第一個關卡，應該看到 p5.js 標題列顯示「目前關卡：Animals on Greenland」
2. 當我關閉第一關的內容，應該看到 p5.js 第一個圓點變綠、第二個圓點由紅變藍
3. 當我答錯 1 題，應該看到 p5.js 出現紅球；答對出現綠球

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_2
::::spoiler 按下顯示_程式碼_2
:::info
**bridge.js**
```javascript=
/* =========================================================
   bridge.js：任何 H5P 題型 ⇄ p5.js 的橋樑
   ---------------------------------------------------------
   index.html 載入 H5P 後會呼叫 H5PBridge.attach()，
   之後 p5.js 只要用下面這些，不需要知道是哪一種題型：

   事件（H5P → p5.js）
     H5PBridge.on("ready",    info)   載入完成 info = { library, title, kind, pages }
     H5PBridge.on("page",     p)      換頁／換章節／影片到下一段／分支換節點
                                      p = { index, total, label }
     H5PBridge.on("answer",   r)      某一題作答 r = { question, response, correct, score, max, type, id }
     H5PBridge.on("xapi",     st)     原始 xAPI（想自己處理的時候用）
     H5PBridge.on("time",     t)      只有互動影片：t = { now, duration }（每 0.25 秒）

   方法（p5.js → H5P）
     H5PBridge.goTo(i)        跳到第 i 頁／章節／書籤／節點（0 開始）
     H5PBridge.reset()        重新作答
     H5PBridge.showSolutions() 顯示答案
     H5PBridge.score()        { score, max }（同一題只算最後一次）
     H5PBridge.records        作答紀錄陣列
     H5PBridge.toCSV()        作答紀錄轉 CSV 文字
   ========================================================= */
const H5PBridge = (() => {
  const handlers = {};
  let H5P = null, inst = null, kind = "other", lib = "", pages = [];
  const records = [];
  const latest = new Map();            // subContentId → 最後一次作答
  let pageIndex = -1;

  const on = (name, fn) => (handlers[name] ||= []).push(fn);
  const emit = (name, data) => (handlers[name] || []).forEach(fn => { try { fn(data); } catch (e) { console.error(e); } });
  const strip = html => (html || "").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
  const pick = obj => (obj ? obj["zh-hant"] || obj["zh-TW"] || obj["en-US"] || Object.values(obj)[0] : "");

  // 這些題型是「容器」：它們自己發出的 answered/completed 不算一題
  const CONTAINERS = ["H5P.CoursePresentation", "H5P.InteractiveBook", "H5P.InteractiveVideo", "H5P.QuestionSet",
    "H5P.BranchingScenario", "H5P.Column", "H5P.SingleChoiceSet", "H5P.GameMap"];
  const libOf = st => {
    const c = st.context && st.context.contextActivities && st.context.contextActivities.category;
    const id = c && c[0] && c[0].id || "";
    return (/library\/(H5P\.[\w.]+)-/.exec(id) || [])[1] || "";
  };

  function setPage(i) {
    if (i === pageIndex || i == null || i < 0) return;
    pageIndex = i;
    emit("page", { index: i, total: pages.length, label: pages[i] || `第 ${i + 1} 頁` });
  }

  /* ---------- index.html 載入完成後呼叫 ---------- */
  function attach(innerH5P, instance, library, title = "") {
    H5P = innerH5P; inst = instance; lib = library;
    kind = { "H5P.CoursePresentation": "cp", "H5P.InteractiveBook": "ib", "H5P.InteractiveVideo": "iv",
             "H5P.BranchingScenario": "bs", "H5P.QuestionSet": "qs", "H5P.GameMap": "gm" }[lib] || "other";
    const p = inst.params || inst.options || {};

    /* ① 各題型的「頁」是什麼 */
    if (kind === "cp") {
      pages = (inst.slides || p.presentation && p.presentation.slides || []).map((s, i) =>
        strip(s.keywords && s.keywords[0] && s.keywords[0].main) || (i === (inst.slides || []).length - 1 && inst.showSummarySlide !== false ? "總結" : `投影片 ${i + 1}`));
      inst.on("changedSlide", e => setPage(e.data));
      setPage(inst.getCurrentSlideIndex ? inst.getCurrentSlideIndex() : 0);
    } else if (kind === "ib") {
      pages = (p.chapters || []).map((c, i) => (c.metadata && c.metadata.title) || `章節 ${i + 1}`);
      setInterval(() => setPage(inst.getActiveChapter()), 200);   // 互動書換章後才更新編號，用輪詢最穩
    } else if (kind === "iv") {
      const bm = ((p.assets || p.interactiveVideo && p.interactiveVideo.assets || {}).bookmarks || [])
        .slice().sort((a, b) => a.time - b.time);
      pages = bm.map(b => strip(b.label));
      inst._bridgeBookmarks = bm;
      setInterval(() => {
        const v = inst.video;
        if (!v || !v.getCurrentTime) return;
        const now = v.getCurrentTime() || 0, duration = v.getDuration ? v.getDuration() || 0 : 0;
        emit("time", { now, duration });
        let i = -1; bm.forEach((b, k) => { if (now >= b.time) i = k; });
        if (i >= 0) setPage(i);
      }, 250);
    } else if (kind === "bs") {
      const nodes = p.content || (p.branchingScenario && p.branchingScenario.content) || [];
      pages = nodes.map((n, i) => {
        const q = n.type && n.type.params && n.type.params.branchingQuestion;   // 選擇題節點：用題目文字
        return q ? "❓" + strip(q.question) : (n.type && n.type.metadata && n.type.metadata.title) || `節點 ${i}`;
      });
      inst.on("navigated", e => { const id = e.data && e.data.nextContentId; if (id >= 0) setPage(id); });
      inst.on("restarted", () => { pageIndex = -1; setPage(0); });
      setPage(0);
    } else if (kind === "qs") {
      // 題組的設定和「目前第幾題」都沒有公開，改看 iframe 裡的畫面
      const doc = H5P.jQuery ? H5P.jQuery("body")[0].ownerDocument : null;
      inst._bridgeDoc = doc;
      pages = doc ? [...doc.querySelectorAll(".questionset .question-container")].map((q, i) => `第 ${i + 1} 題`) : [];     // iframe 裡的 document
      setInterval(() => {
        if (!doc) return;
        const qs = [...doc.querySelectorAll(".questionset .question-container")];
        const i = qs.findIndex(el => el.offsetParent !== null);
        if (i >= 0) setPage(i);
      }, 200);
    } else if (kind === "gm") {
      // 遊戲地圖：每個「關卡」就是一頁；關卡狀態（鎖住／開放／完成）要看 iframe 裡的畫面
      const els = (p.gamemapSteps && p.gamemapSteps.gamemap && p.gamemapSteps.gamemap.elements) || [];
      const doc = H5P.jQuery ? H5P.jQuery("body")[0].ownerDocument : null;
      inst._bridgeDoc = doc;
      pages = els.map((e, i) => e.label || `關卡 ${i + 1}`);
      inst._bridgeStages = els.map((e, i) => ({
        label: pages[i], x: +e.telemetry.x, y: +e.telemetry.y, w: +e.telemetry.width, h: +e.telemetry.height,
        neighbors: (e.neighbors || []).map(Number), start: !!e.canBeStartStage, state: "locked" }));
      const stateOf = btn => {
        const c = btn.querySelector(".h5p-game-map-stage-content");
        const m = c && /h5p-game-map-stage-(\w+)/.exec(c.className.replace("h5p-game-map-stage-content", ""));
        return m ? m[1] : "locked";
      };
      let last = "";
      setInterval(() => {
        if (!doc) return;
        const btns = [...doc.querySelectorAll("button.h5p-game-map-stage")];
        btns.forEach((b, i) => { if (inst._bridgeStages[i]) inst._bridgeStages[i].state = stateOf(b); });
        const key = inst._bridgeStages.map(s => s.state).join(",");
        if (key !== last) { last = key; emit("stages", inst._bridgeStages.map(s => ({ ...s }))); }
      }, 300);
      H5P.externalDispatcher.on("xAPI", e => {            // 一進入關卡，xAPI 會送出 attempted＋關卡名稱
        const st = e.data.statement;
        if (st.verb.id.split("/").pop() !== "attempted") return;
        const nm = pick(st.object.definition && st.object.definition.name);
        const i = pages.indexOf(nm);
        if (i >= 0) setPage(i);
      });
    }

    /* ② 作答：所有題型都用 xAPI */
    H5P.externalDispatcher.on("xAPI", e => {
      const st = e.data.statement;
      emit("xapi", st);
      const verb = st.verb.id.split("/").pop();
      if (verb !== "answered") return;
      const from = libOf(st);
      if (CONTAINERS.includes(from)) return;                      // 容器的總結不算一題
      const def = st.object && st.object.definition || {};
      const s = st.result && st.result.score || {};
      const ext = st.object.definition && st.object.definition.extensions || {};
      const id = ext["http://h5p.org/x-api/h5p-subContentId"] || st.object.id;
      const r = {
        time: new Date().toLocaleTimeString("zh-TW", { hour12: false }),
        page: pageIndex + 1,
        question: strip(pick(def.description)) || strip(pick(def.name)) || from,
        response: st.result && st.result.response || "",
        correct: st.result && st.result.success != null ? !!st.result.success : s.max > 0 && s.raw === s.max,
        score: s.raw || 0, max: s.max || 0,
        type: def.interactionType || from, id
      };
      records.push(r);
      latest.set(id, r);
      emit("answer", r);
    });

    emit("ready", { library: lib, kind, title, pages });
  }

  /* ---------- p5.js → H5P ---------- */
  function goTo(i) {
    if (!inst) return;
    if (kind === "cp") inst.jumpToSlide(i);
    else if (kind === "ib") inst.trigger("newChapter", {
      h5pbookid: inst.contentId,
      chapter: "h5p-interactive-book-chapter-" + inst.params.chapters[i].subContentId, section: 0 });
    else if (kind === "iv") { const b = inst._bridgeBookmarks[i]; if (b) { inst.video.seek(b.time); inst.video.play(); } }
    else if (kind === "bs") inst.trigger("navigated", { nextContentId: i });
    else if (kind === "qs") {
      // 題組：按下方的進度點最穩；沒有進度點就用 moveQuestion（往前／往後幾題）
      const dot = inst._bridgeDoc && inst._bridgeDoc.querySelectorAll(".progress-dot")[i];
      if (dot) dot.click(); else inst.moveQuestion(i - Math.max(pageIndex, 0));
    }
    else if (kind === "gm") {
      const btn = inst._bridgeDoc && inst._bridgeDoc.querySelectorAll("button.h5p-game-map-stage")[i];
      if (btn) btn.click();                              // 鎖住的關卡 H5P 會自己跳出「關卡尚未開放」
    }
    else console.warn("這個題型沒有『頁』可以跳：", lib);
  }
  function reset() {
    if (!inst) return;
    records.length = 0; latest.clear();
    if (kind === "gm") pageIndex = -1;
    if (kind === "bs") inst.trigger("restarted");
    else if (inst.resetTask) inst.resetTask();
    emit("page", { index: Math.max(pageIndex, 0), total: pages.length, label: pages[pageIndex] || "" });
  }
  const showSolutions = () => inst && inst.showSolutions && inst.showSolutions();
  function score() {
    // 有些題型（互動書、簡報）自己會算總分；沒有就用作答紀錄加總
    let sc = 0, mx = 0;
    latest.forEach(r => { sc += r.score; mx += r.max; });
    if (inst && inst.getMaxScore && inst.getScore) {
      try { const m = inst.getMaxScore(), g = inst.getScore(); if (m && typeof g === "number") { mx = m; sc = g; } } catch (e) {}
    }
    return { score: sc, max: mx };
  }
  function toCSV() {
    const head = ["時間", "頁", "題目", "作答", "對錯", "得分", "滿分", "題型"];
    const q = v => `"${String(v).replace(/"/g, '""')}"`;
    return "﻿" + [head, ...records.map(r => [r.time, r.page, r.question, r.response, r.correct ? "對" : "錯", r.score, r.max, r.type])]
      .map(row => row.map(q).join(",")).join("\n");
  }

  return {
    on, attach, goTo, reset, showSolutions, score, toCSV, records,
    get kind() { return kind; }, get library() { return lib; }, get pages() { return pages; },
    get page() { return pageIndex; }, get instance() { return inst; }
  };
})();
```
:::
:::info
**sketch.js**
```javascript=
/* =========================================================
   sketch.js：GameMap × p5.js
   ---------------------------------------------------------
   H5P → p5.js：
     - 地圖上的每個關卡畫成一個圓點（紅＝鎖住、藍＝開放、綠＝完成），路線照 H5P 的設定連起來
     - 進入關卡時，標題列顯示目前關卡
     - 每答一題就跳出一顆球（綠＝對、紅＝錯）；得分圓環跟著增加
   p5.js → H5P：
     - 點地圖上的圓點 → H5P 打開那個關卡（鎖住的關卡 H5P 會提醒尚未開放）
     - 按鈕：重新作答、顯示答案
   ========================================================= */
let info = { kind: "", library: "等待 H5P 載入…", title: "", pages: [] };
let page = { index: -1, total: 0, label: "" };
let stages = [];          // 每個關卡 { label, x, y, neighbors, state }
let balls = [];
let buttons = [];
let hoverStage = -1;
const MAP_ASPECT = 3000 / 1737;      // 背景地圖圖片的長寬比，p5.js 地圖才會和 H5P 的位置一致
const COLORS = { locked: [153, 0, 0], open: [0, 75, 252], unlocked: [0, 75, 252], completed: [0, 130, 0], cleared: [0, 130, 0] };

function setup() {
  const holder = document.getElementById("p5-holder");
  createCanvas(holder.clientWidth || 400, 500).parent(holder);
  textFont("sans-serif");
  H5PBridge.on("ready", d => { info = d; });
  H5PBridge.on("page", p => { page = p; });
  H5PBridge.on("stages", s => { stages = s; });
  H5PBridge.on("answer", r => {
    balls.push({ x: random(40, width - 40), y: height - 120, vy: random(-3, -1), r: 18, ok: r.correct, label: r.correct ? "✔" : "✘" });
    if (balls.length > 20) balls.shift();
  });
}

function windowResized() {
  const holder = document.getElementById("p5-holder");
  resizeCanvas(holder.clientWidth || 400, 500);
}

function mapRect() {
  const w = width - 20, h = w / MAP_ASPECT;
  return { x: 10, y: 64, w, h };
}

function draw() {
  background(250, 251, 255);
  drawHeader();
  drawMap();
  drawBalls();
  drawScore();
  drawButtons();
}

function drawHeader() {
  noStroke(); fill(31, 59, 87); rect(0, 0, width, 54);
  fill(255); textSize(16); textAlign(LEFT, CENTER);
  text(info.title ? `🗺 ${info.title}` : info.library, 14, 18);
  fill(190, 210, 230); textSize(13);
  text(page.index >= 0 ? `目前關卡：${fitText(page.label, width - 110)}` : "點地圖上的圓點，或在左邊按起點", 14, 38);
}

function drawMap() {
  const m = mapRect();
  noStroke(); fill(222, 238, 250); rect(m.x, m.y, m.w, m.h, 8);
  if (!stages.length) return;
  const P = s => ({ x: m.x + (s.x + s.w / 2) / 100 * m.w, y: m.y + (s.y + s.h / 2) / 100 * m.h });
  // 路線：兩端都完成才畫綠色
  stroke(120); strokeWeight(2);
  stages.forEach((s, i) => s.neighbors.forEach(j => {
    if (j <= i || !stages[j]) return;
    const a = P(s), b = P(stages[j]);
    const done = isDone(s) && isDone(stages[j]);
    stroke(done ? color(0, 130, 0) : color(120)); drawingContext.setLineDash(done ? [] : [4, 6]);
    line(a.x, a.y, b.x, b.y);
  }));
  drawingContext.setLineDash([]);
  hoverStage = -1;
  stages.forEach((s, i) => {
    const p = P(s), r = 13;
    if (dist(mouseX, mouseY, p.x, p.y) < r + 3) hoverStage = i;
    const c = COLORS[s.state] || COLORS.locked;
    noStroke(); fill(c[0], c[1], c[2], 220); circle(p.x, p.y, r * 2);
    if (i === page.index) { noFill(); stroke(255, 176, 32); strokeWeight(3); circle(p.x, p.y, r * 2 + 8); }
    noStroke(); fill(255); textSize(12); textAlign(CENTER, CENTER);
    text(s.state === "locked" ? "🔒" : isDone(s) ? "✔" : i + 1, p.x, p.y + 1);
  });
  if (hoverStage >= 0) {          // 滑過圓點顯示關卡名稱
    const s = stages[hoverStage], p = P(s);
    textSize(12); const w = textWidth(s.label) + 14;
    const tx = constrain(p.x - w / 2, m.x, m.x + m.w - w);
    noStroke(); fill(30, 30, 30, 230); rect(tx, p.y - 40, w, 22, 5);
    fill(255); textAlign(LEFT, CENTER); text(s.label, tx + 7, p.y - 29);
  }
}
const isDone = s => s.state === "cleared" || s.state === "completed";

function drawBalls() {
  const floor = height - 62;
  for (const b of balls) {
    b.vy += 0.25; b.y += b.vy;
    if (b.y > floor - b.r) { b.y = floor - b.r; b.vy *= -0.55; }
    noStroke(); fill(b.ok ? color(46, 170, 100) : color(230, 70, 90));
    circle(b.x, b.y, b.r * 2);
    fill(255); textSize(15); textAlign(CENTER, CENTER); text(b.label, b.x, b.y + 1);
  }
}

function drawScore() {
  const s = H5PBridge.score();
  const done = stages.filter(isDone).length;
  const m = mapRect(), y = m.y + m.h + 14;
  fill(40); noStroke(); textSize(14); textAlign(LEFT, CENTER);
  text(`得分 ${s.score} / ${s.max}　　完成關卡 ${done} / ${stages.length}`, 14, y + 8);
  noStroke(); fill(225); rect(14, y + 24, width - 28, 10, 5);
  if (stages.length) { fill(0, 150, 80); rect(14, y + 24, (width - 28) * done / stages.length, 10, 5); }
}

function drawButtons() {
  buttons = [
    { label: "重新作答", fn: () => { H5PBridge.reset(); balls = []; } },
    { label: "顯示答案", fn: () => H5PBridge.showSolutions() }
  ];
  buttons.forEach((b, i) => {
    b.x = 14 + i * 110; b.y = height - 50; b.w = 100; b.h = 36;
    const hover = mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h;
    noStroke(); fill(hover ? color(45, 85, 125) : color(31, 59, 87)); rect(b.x, b.y, b.w, b.h, 8);
    fill(255); textSize(14); textAlign(CENTER, CENTER); text(b.label, b.x + b.w / 2, b.y + b.h / 2);
  });
}

function mousePressed() {
  for (const b of buttons) if (inside(b)) return b.fn();
  if (hoverStage >= 0) H5PBridge.goTo(hoverStage);
}
const inside = r => mouseX > r.x && mouseX < r.x + r.w && mouseY > r.y && mouseY < r.y + r.h;

function fitText(s, w) {
  s = String(s || "");
  if (textWidth(s) <= w) return s;
  while (s.length > 1 && textWidth(s + "…") > w) s = s.slice(0, -1);
  return s + "…";
}
```
:::
::::

![貼圖_2](https://410885010-cmd.github.io/W14/繳交/GameMap_20261217/images/貼圖_2_p5點關卡_H5P開啟.png)

![貼圖_3](https://410885010-cmd.github.io/W14/繳交/GameMap_20261217/images/貼圖_3_答對_得分.png)

## 詢問AI_3

> 需求卡：學習3：p5.js → H5P（按 p5.js 控制 H5P）｜結果：成功｜2026/12/17

:::success
```tex!
【角色】你是熟悉 p5.js、H5P 與 h5p-standalone 的網頁工程師，請用國中老師聽得懂的說法解釋你改了什麼
【目標】p5.js 地圖上的圓點與按鈕可以控制 H5P：點圓點打開那個關卡、重新作答、顯示答案
【使用對象】國小高年級與國中學生，電腦、平板與手機都會使用
【互動】用 H5PBridge.goTo(i)、reset()、showSolutions()；p5.js 不需要知道是哪一種題型。Game Map 的 goTo 請在 bridge.js 找到 iframe 裡第 i 個關卡按鈕並 click()，鎖住的關卡讓 H5P 自己提醒
【限制】執行環境：本機用 Live Server（或提示教練的網頁預覽）開啟，最後放 GitHub Pages。H5P 播放器用資料夾內的 h5p-player/（h5p-standalone 3.x），不要改用 CDN，也不要嵌入別人網站的 iframe。所有 H5P 內容共用 h5p/libraries；函數庫資料夾名稱必須是「機器名稱-主版本.次版本」，而且要和 h5p.json 寫的版本一模一樣；content.json 用到的每一個函數庫都要列在 h5p.json 的 preloadedDependencies，否則會出現 Unable to find constructor。不要修改、也不要自己寫或猜 h5p/libraries 裡的程式碼。H5P 會放在 iframe 裡：bridge.js 已經監聽 iframe 裡的 H5P.externalDispatcher；外面網頁的 CSS 管不到 iframe，改 H5P 樣式要寫在 h5p-fix.css。只修改 index.html、sketch.js、bridge.js、style.css，請給我完整的檔案內容並註明檔名
【驗收條件】
1. 當我點 p5.js 的第 1 個圓點，應該看到 H5P 打開第 1 個關卡
2. 當我點 p5.js 還是鎖住的圓點，應該看到 H5P 的關卡沒有被打開
3. 當我按「重新作答」，應該看到 H5P 與得分都歸零、關卡回到只有第 1 關開放

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_3
::::spoiler 按下顯示_程式碼_3
:::info
**sketch.js**
```javascript=
/* =========================================================
   sketch.js：GameMap × p5.js
   ---------------------------------------------------------
   H5P → p5.js：
     - 地圖上的每個關卡畫成一個圓點（紅＝鎖住、藍＝開放、綠＝完成），路線照 H5P 的設定連起來
     - 進入關卡時，標題列顯示目前關卡
     - 每答一題就跳出一顆球（綠＝對、紅＝錯）；得分圓環跟著增加
   p5.js → H5P：
     - 點地圖上的圓點 → H5P 打開那個關卡（鎖住的關卡 H5P 會提醒尚未開放）
     - 按鈕：重新作答、顯示答案
   ========================================================= */
let info = { kind: "", library: "等待 H5P 載入…", title: "", pages: [] };
let page = { index: -1, total: 0, label: "" };
let stages = [];          // 每個關卡 { label, x, y, neighbors, state }
let balls = [];
let buttons = [];
let hoverStage = -1;
const MAP_ASPECT = 3000 / 1737;      // 背景地圖圖片的長寬比，p5.js 地圖才會和 H5P 的位置一致
const COLORS = { locked: [153, 0, 0], open: [0, 75, 252], unlocked: [0, 75, 252], completed: [0, 130, 0], cleared: [0, 130, 0] };

function setup() {
  const holder = document.getElementById("p5-holder");
  createCanvas(holder.clientWidth || 400, 500).parent(holder);
  textFont("sans-serif");
  H5PBridge.on("ready", d => { info = d; });
  H5PBridge.on("page", p => { page = p; });
  H5PBridge.on("stages", s => { stages = s; });
  H5PBridge.on("answer", r => {
    balls.push({ x: random(40, width - 40), y: height - 120, vy: random(-3, -1), r: 18, ok: r.correct, label: r.correct ? "✔" : "✘" });
    if (balls.length > 20) balls.shift();
  });
}

function windowResized() {
  const holder = document.getElementById("p5-holder");
  resizeCanvas(holder.clientWidth || 400, 500);
}

function mapRect() {
  const w = width - 20, h = w / MAP_ASPECT;
  return { x: 10, y: 64, w, h };
}

function draw() {
  background(250, 251, 255);
  drawHeader();
  drawMap();
  drawBalls();
  drawScore();
  drawButtons();
}

function drawHeader() {
  noStroke(); fill(31, 59, 87); rect(0, 0, width, 54);
  fill(255); textSize(16); textAlign(LEFT, CENTER);
  text(info.title ? `🗺 ${info.title}` : info.library, 14, 18);
  fill(190, 210, 230); textSize(13);
  text(page.index >= 0 ? `目前關卡：${fitText(page.label, width - 110)}` : "點地圖上的圓點，或在左邊按起點", 14, 38);
}

function drawMap() {
  const m = mapRect();
  noStroke(); fill(222, 238, 250); rect(m.x, m.y, m.w, m.h, 8);
  if (!stages.length) return;
  const P = s => ({ x: m.x + (s.x + s.w / 2) / 100 * m.w, y: m.y + (s.y + s.h / 2) / 100 * m.h });
  // 路線：兩端都完成才畫綠色
  stroke(120); strokeWeight(2);
  stages.forEach((s, i) => s.neighbors.forEach(j => {
    if (j <= i || !stages[j]) return;
    const a = P(s), b = P(stages[j]);
    const done = isDone(s) && isDone(stages[j]);
    stroke(done ? color(0, 130, 0) : color(120)); drawingContext.setLineDash(done ? [] : [4, 6]);
    line(a.x, a.y, b.x, b.y);
  }));
  drawingContext.setLineDash([]);
  hoverStage = -1;
  stages.forEach((s, i) => {
    const p = P(s), r = 13;
    if (dist(mouseX, mouseY, p.x, p.y) < r + 3) hoverStage = i;
    const c = COLORS[s.state] || COLORS.locked;
    noStroke(); fill(c[0], c[1], c[2], 220); circle(p.x, p.y, r * 2);
    if (i === page.index) { noFill(); stroke(255, 176, 32); strokeWeight(3); circle(p.x, p.y, r * 2 + 8); }
    noStroke(); fill(255); textSize(12); textAlign(CENTER, CENTER);
    text(s.state === "locked" ? "🔒" : isDone(s) ? "✔" : i + 1, p.x, p.y + 1);
  });
  if (hoverStage >= 0) {          // 滑過圓點顯示關卡名稱
    const s = stages[hoverStage], p = P(s);
    textSize(12); const w = textWidth(s.label) + 14;
    const tx = constrain(p.x - w / 2, m.x, m.x + m.w - w);
    noStroke(); fill(30, 30, 30, 230); rect(tx, p.y - 40, w, 22, 5);
    fill(255); textAlign(LEFT, CENTER); text(s.label, tx + 7, p.y - 29);
  }
}
const isDone = s => s.state === "cleared" || s.state === "completed";

function drawBalls() {
  const floor = height - 62;
  for (const b of balls) {
    b.vy += 0.25; b.y += b.vy;
    if (b.y > floor - b.r) { b.y = floor - b.r; b.vy *= -0.55; }
    noStroke(); fill(b.ok ? color(46, 170, 100) : color(230, 70, 90));
    circle(b.x, b.y, b.r * 2);
    fill(255); textSize(15); textAlign(CENTER, CENTER); text(b.label, b.x, b.y + 1);
  }
}

function drawScore() {
  const s = H5PBridge.score();
  const done = stages.filter(isDone).length;
  const m = mapRect(), y = m.y + m.h + 14;
  fill(40); noStroke(); textSize(14); textAlign(LEFT, CENTER);
  text(`得分 ${s.score} / ${s.max}　　完成關卡 ${done} / ${stages.length}`, 14, y + 8);
  noStroke(); fill(225); rect(14, y + 24, width - 28, 10, 5);
  if (stages.length) { fill(0, 150, 80); rect(14, y + 24, (width - 28) * done / stages.length, 10, 5); }
}

function drawButtons() {
  buttons = [
    { label: "重新作答", fn: () => { H5PBridge.reset(); balls = []; } },
    { label: "顯示答案", fn: () => H5PBridge.showSolutions() }
  ];
  buttons.forEach((b, i) => {
    b.x = 14 + i * 110; b.y = height - 50; b.w = 100; b.h = 36;
    const hover = mouseX > b.x && mouseX < b.x + b.w && mouseY > b.y && mouseY < b.y + b.h;
    noStroke(); fill(hover ? color(45, 85, 125) : color(31, 59, 87)); rect(b.x, b.y, b.w, b.h, 8);
    fill(255); textSize(14); textAlign(CENTER, CENTER); text(b.label, b.x + b.w / 2, b.y + b.h / 2);
  });
}

function mousePressed() {
  for (const b of buttons) if (inside(b)) return b.fn();
  if (hoverStage >= 0) H5PBridge.goTo(hoverStage);
}
const inside = r => mouseX > r.x && mouseX < r.x + r.w && mouseY > r.y && mouseY < r.y + r.h;

function fitText(s, w) {
  s = String(s || "");
  if (textWidth(s) <= w) return s;
  while (s.length > 1 && textWidth(s + "…") > w) s = s.slice(0, -1);
  return s + "…";
}
```
:::
::::

![貼圖_4](https://410885010-cmd.github.io/W14/繳交/GameMap_20261217/images/貼圖_4_地圖解鎖.png)

![貼圖_5](https://410885010-cmd.github.io/W14/繳交/GameMap_20261217/images/貼圖_5_重新作答歸零.png)

## 詢問AI_4

> 需求卡：學習4：作答紀錄、總分與 CSV｜結果：成功｜2026/12/17

:::success
```tex!
【角色】你是熟悉 p5.js、H5P 與 h5p-standalone 的網頁工程師，請用國中老師聽得懂的說法解釋你改了什麼
【目標】作答紀錄放在下方，同一題只算最後一次，顯示總分與完成關卡數，可以匯出 CSV
【使用對象】國小高年級與國中學生，電腦、平板與手機都會使用
【內容】容器題型（含 Game Map）自己也會發出完成紀錄，只處理真正的題目，避免紀錄重複
【限制】執行環境：本機用 Live Server（或提示教練的網頁預覽）開啟，最後放 GitHub Pages。H5P 播放器用資料夾內的 h5p-player/（h5p-standalone 3.x），不要改用 CDN，也不要嵌入別人網站的 iframe。所有 H5P 內容共用 h5p/libraries；函數庫資料夾名稱必須是「機器名稱-主版本.次版本」，而且要和 h5p.json 寫的版本一模一樣；content.json 用到的每一個函數庫都要列在 h5p.json 的 preloadedDependencies，否則會出現 Unable to find constructor。不要修改、也不要自己寫或猜 h5p/libraries 裡的程式碼。H5P 會放在 iframe 裡：bridge.js 已經監聽 iframe 裡的 H5P.externalDispatcher；外面網頁的 CSS 管不到 iframe，改 H5P 樣式要寫在 h5p-fix.css。只修改 index.html、sketch.js、bridge.js、style.css，請給我完整的檔案內容並註明檔名
【驗收條件】
1. 當我同一題答兩次，應該看到總分只算最後一次
2. 當我按匯出，應該下載 CSV，用 Excel 打開中文不會亂碼
3. 當我用手機寬度開啟，頁面不會左右捲動

【回覆方式】
請提供修改後「完整」的檔案內容（不要只給片段），並註明檔名；最後用繁體中文三行以內說明你改了什麼。
```
:::

## 詢問後_程式碼_4
::::spoiler 按下顯示_程式碼_4
:::info
**index.html**
```html=
<!DOCTYPE html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>GameMap × p5.js</title>
  <link rel="icon" href="data:,">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1 id="page-title">GameMap × p5.js</h1>
    <!-- 切換內容：網址加 ?c=examples/branching 也可以 -->
    <label class="switch">內容
      <select id="content-select">
        <option value="main">我的內容（h5p/main）</option>
      </select>
    </label>
  </header>

  <main>
    <!-- 左：H5P（iframe 會放在這裡） -->
    <section id="h5p-area">
      <div id="h5p-container"></div>
    </section>

    <!-- 右：p5.js 畫布 -->
    <section id="p5-area">
      <div id="p5-holder"></div>
    </section>

    <!-- 下：作答紀錄 -->
    <section id="log-area">
      <div class="log-head">
        <h2>作答紀錄</h2>
        <button id="btn-csv" type="button">匯出 CSV</button>
      </div>
      <table id="log"><thead><tr><th>時間</th><th>頁</th><th>題目</th><th>作答</th><th>對錯</th><th>得分</th></tr></thead><tbody></tbody></table>
    </section>

    <!-- 檢查報告：有問題時才會出現 -->
    <section id="check-area" hidden>
      <h2>H5P 載入檢查</h2>
      <pre id="check-report"></pre>
      <button id="btn-copy" type="button">複製報告給 AI</button>
    </section>
  </main>

  <script src="h5p-player/main.bundle.js"></script>
  <script src="h5p-check.js"></script>
  <script src="bridge.js"></script>
  <script src="lib/p5.min.js"></script>
  <script src="sketch.js"></script>
  <script>
  /* =========================================================
     H5P 載入（老師已寫好；換內容只要改 H5P_CONTENT 或用上面的選單）
     ========================================================= */
  const H5P_ROOT = "h5p";
  const LIBRARIES = H5P_ROOT + "/libraries";          // ★ 所有內容共用同一個函數庫資料夾
  const Standalone = window.H5PStandalone;            // ★ 先存起來：載入後全域變數會被換掉

  const params = new URLSearchParams(location.search);
  const H5P_CONTENT = params.get("c") || "main";
  const select = document.getElementById("content-select");
  select.value = H5P_CONTENT;
  if (select.value !== H5P_CONTENT) select.add(new Option(H5P_CONTENT, H5P_CONTENT, true, true));
  select.onchange = () => { location.search = "?c=" + encodeURIComponent(select.value); };

  function showCheck(text) {
    document.getElementById("check-area").hidden = false;
    document.getElementById("check-report").textContent = text;
  }
  document.getElementById("btn-copy").onclick = () =>
    navigator.clipboard.writeText(document.getElementById("check-report").textContent);

  async function loadH5P() {
    const path = `${H5P_ROOT}/${H5P_CONTENT}`;
    // ① 先檢查：缺函數庫、h5p.json 沒列齊、影片找不到，都在這裡說清楚
    const check = await H5PCheck.run(path, LIBRARIES);
    if (!check.ok) { showCheck(check.report); if (!check.h5p) return; }
    else if (check.warnings.length) showCheck(check.report);
    document.getElementById("page-title").textContent = check.h5p.title;

    // ② 載入（h5p-standalone 3.x）
    const el = document.getElementById("h5p-container");
    try {
      await new Standalone.H5P(el, {
        h5pJsonPath: new URL(path, location.href).href,   // ★ 用完整網址：影片才不會變成 http://主機h5p/...（少一個 /）
        librariesPath: LIBRARIES,                        // ★ 一定要寫，否則會去 path 底下找 → 404
        frameJs: "h5p-player/frame.bundle.js",
        frameCss: "h5p-player/styles/h5p.css",
        customCss: "h5p-fix.css"                         // ★ 改 iframe 裡的樣式只能用這個
      });
    } catch (e) {
      showCheck(check.report + "\n❌ H5P 載入失敗：" + e.message);
      return;
    }
    // ③ 等 iframe 裡的 H5P 真的建好
    const iframe = el.querySelector("iframe");
    const inner = await new Promise((resolve, reject) => {
      const t0 = Date.now();
      const t = setInterval(() => {
        const w = iframe && iframe.contentWindow;
        if (w && w.H5P && w.H5P.instances && w.H5P.instances.length) { clearInterval(t); resolve(w.H5P); }
        else if (Date.now() - t0 > 15000) { clearInterval(t); reject(new Error("15 秒內沒有建立題目，請按 F12 看 Console 的錯誤")); }
      }, 50);
    }).catch(e => { showCheck(check.report + "\n❌ " + e.message); });
    if (!inner) return;
    // ④ 交給 bridge.js
    H5PBridge.attach(inner, inner.instances[0], check.h5p.mainLibrary, check.h5p.title);
  }
  loadH5P();

  /* 作答紀錄表格與 CSV（學習4 可以請 AI 改） */
  H5PBridge.on("answer", r => {
    const tr = document.createElement("tr");
    tr.className = r.correct ? "ok" : "ng";
    [r.time, r.page, r.question, r.response, r.correct ? "✔" : "✘", `${r.score}/${r.max}`].forEach(v => {
      const td = document.createElement("td"); td.textContent = v; tr.appendChild(td);
    });
    document.querySelector("#log tbody").prepend(tr);
  });
  document.getElementById("btn-csv").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([H5PBridge.toCSV()], { type: "text/csv" }));
    a.download = "作答紀錄.csv"; a.click();
  };
  </script>
</body>
</html>
```
:::
:::info
**style.css**
```css=
* { box-sizing: border-box; }
body { margin: 0; font-family: "Noto Sans TC", "Microsoft JhengHei", sans-serif; background: #f5f7fa; color: #222; }
header { background: #1f3b57; color: #fff; padding: 10px 16px; display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; }
header h1 { margin: 0; font-size: 1.15rem; }
.switch { font-size: .9rem; }
.switch select { margin-left: 6px; padding: 4px 6px; border-radius: 6px; border: 0; }

/* 版面：左 H5P、右 p5.js；下方作答紀錄（手機自動變成上下排） */
main { max-width: 1280px; margin: 0 auto; padding: 12px; display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 12px; }
#h5p-area, #p5-area, #log-area, #check-area { background: #fff; border-radius: 10px; padding: 8px; box-shadow: 0 1px 4px rgba(0,0,0,.08); min-width: 0; }
#h5p-container iframe { width: 100%; border: 0; }
#p5-holder canvas { display: block; max-width: 100%; border-radius: 8px; }
#log-area, #check-area { grid-column: 1 / -1; }
@media (max-width: 860px) { main { grid-template-columns: 1fr; } }

.log-head { display: flex; justify-content: space-between; align-items: center; }
.log-head h2, #check-area h2 { font-size: 1rem; margin: 4px 6px; }
button { background: #1f3b57; color: #fff; border: 0; border-radius: 6px; padding: 6px 12px; cursor: pointer; font-size: .9rem; }
button:hover { background: #2d557d; }
#log { width: 100%; border-collapse: collapse; font-size: .88rem; }
#log th, #log td { border-bottom: 1px solid #e5e8ef; padding: 6px; text-align: left; vertical-align: top; }
#log tr.ok td:nth-child(5) { color: #1e8a50; font-weight: bold; }
#log tr.ng td:nth-child(5) { color: #c8283c; font-weight: bold; }
#log-area { overflow-x: auto; }

#check-area { border-left: 6px solid #e0a020; }
#check-report { white-space: pre-wrap; word-break: break-all; background: #fffaf0; padding: 10px; border-radius: 6px; font-size: .85rem; line-height: 1.6; }
```
:::
::::

![貼圖_6](https://410885010-cmd.github.io/W14/繳交/GameMap_20261217/images/貼圖_6_手機寬度.png)

## 修正：遇到的問題與處理

- **關卡一直是「鎖住」？** 完成關卡後 H5P 有解鎖動畫，約 2～4 秒後狀態才會變成「開放」，p5.js 用輪詢讀按鈕的 class，所以圓點的顏色會慢一點才變。
- **H5P.Components-1.0 是什麼？** 檢查報告第一次說缺這個函數庫，它不是 content.json 直接用到，而是別的函數庫的共用元件；匯入時要保留。
- **GitHub 一次只能傳不到 100 個檔案**：萬用專案原本約 1500 個檔案，我只留 Game Map 需要的 19 個函數庫，並移除說明文件與用不到的語言檔，降到約 250 個檔案，分 3 批上傳。

## 驗收總結

- 11 項自動測試全部通過：關卡開放／鎖住、點 p5 打開關卡、解鎖、答對得分、紀錄、CSV、顯示答案、重新作答、手機寬度、沒有 JS 錯誤。
- 這份筆記的程式碼是最後完成的版本。
