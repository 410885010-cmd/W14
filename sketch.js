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
