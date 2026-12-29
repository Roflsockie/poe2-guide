import { decodePobCode } from "./pob.js";
import { parsePobXml } from "./build.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function renderItems(build) {
  const items = (build && build.items) || [];
  return items
    .map(function (item) {
      const mods = (item.mods || [])
        .map(function (m) {
          return "<li>" + esc(m) + "</li>";
        })
        .join("");
      return (
        '<div class="card">' +
        '<div class="card-slot">' + esc(item.slot || "") + "</div>" +
        '<div class="card-rarity">' + esc(item.rarity || "") + "</div>" +
        '<div class="card-name">' + esc(item.name || "") + "</div>" +
        '<div class="card-base">' + esc(item.baseType || "") + "</div>" +
        '<ul class="card-mods">' + mods + "</ul>" +
        "</div>"
      );
    })
    .join("");
}

export function renderSkills(build) {
  const skills = (build && build.skills) || [];
  return skills
    .filter(function (s) { return s && s.name; })
    .map(function (s) {
      const chips = (s.supports || [])
        .map(function (sup) {
          return '<span class="chip">' + esc(sup) + "</span>";
        })
        .join("");
      return (
        '<div class="card">' +
        '<div class="card-name">' + esc(s.name) + " · ур. " + esc(s.level) + "</div>" +
        '<div class="chips">' + chips + "</div>" +
        "</div>"
      );
    })
    .join("");
}

export function renderGuide(guide) {
  const title = (guide && guide.title) || "";
  const intro = (guide && guide.intro) || "";
  const sections = (guide && guide.sections) || [];
  let html = "<h2>" + title + "</h2>";
  html += '<div class="guide-intro">' + intro + "</div>";
  sections.forEach(function (sec) {
    html += "<h3>" + (sec.heading || "") + "</h3>";
    html += sec.html || "";
  });
  return html;
}

async function loadGuide() {
  if (typeof fetch === "undefined") return;
  try {
    const res = await fetch("./data/guide.json");
    const guide = await res.json();
    const guideTab = document.querySelector('.tab-panel[data-tab="guide"]');
    if (guideTab) guideTab.innerHTML = renderGuide(guide);
  } catch (e) {}
}

function r0(v) { return Math.round(Number(v) || 0); }
function r1(v) { return (Math.round((Number(v) || 0) * 10) / 10).toFixed(1); }

export function renderStats(build) {
  const s = (build && build.stats) || {};
  const nodes = (build && build.nodes) || [];
  const spiritUsed = r0((s.Spirit || 0) - (s.SpiritUnreserved || 0));
  const rows = [
    ["Здоровье", r0(s.Life)],
    ["Энергощит", r0(s.EnergyShield)],
    ["Мана", r0(s.Mana)],
    ["Дух", "занято " + spiritUsed + " из " + r0(s.Spirit)],
    ["Эффективное здоровье", r1(s.TotalEHP)],
    ["Броня", r0(s.Armour)],
    ["Уклонение", r0(s.Evasion)],
    ["Отклонение", r0(s.DeflectChance) + "%"],
    ["Блок", r0(s.EffectiveBlockChance) + "%"],
    ["Огонь", r0(s.FireResist) + "%"],
    ["Холод", r0(s.ColdResist) + "%"],
    ["Молния", r0(s.LightningResist) + "%"],
    ["Хаос", r0(s.ChaosResist) + "%"],
    ["Макс. удар: физ", r0(s.PhysicalMaximumHitTaken)],
    ["Макс. удар: огонь", r0(s.FireMaximumHitTaken)],
    ["Макс. удар: холод", r0(s.ColdMaximumHitTaken)],
    ["Макс. удар: молния", r0(s.LightningMaximumHitTaken)],
    ["Макс. удар: хаос", r0(s.ChaosMaximumHitTaken)],
    ["Скорость бега", r0((s.EffectiveMovementSpeedMod || 0) * 100) + "%"],
    ["Сила", r0(s.Str)],
    ["Ловкость", r0(s.Dex)],
    ["Интеллект", r0(s.Int)],
    ["Древо", nodes.length + " узлов"],
  ];
  return '<div class="stats">' + rows.map(function (r) {
    return '<div class="stat"><span class="stat-label">' + esc(r[0]) + ':</span> <span class="stat-value">' + esc(r[1]) + "</span></div>";
  }).join("") + "</div>";
}

export function computeTreeView(treeData, build) {
  const nodes = (treeData && treeData.nodes) || {};
  const allocated = new Set((build && build.nodes) || []);
  const allocatedKeys = new Set();
  Object.keys(nodes).forEach(function (key) {
    const n = nodes[key];
    if (allocated.has(key) || allocated.has(String(n.id)) || allocated.has(String(n.skill))) {
      allocatedKeys.add(key);
    }
  });
  const points = Object.keys(nodes).map(function (key) {
    const n = nodes[key];
    const kind = n.isKeystone ? "keystone" : n.isNotable ? "notable" : "normal";
    return { x: n.x, y: n.y, alloc: allocatedKeys.has(key), kind: kind };
  });
  const seen = new Set();
  const edges = [];
  Object.keys(nodes).forEach(function (key) {
    const n = nodes[key];
    const outs = n.out || [];
    outs.forEach(function (outId) {
      const target = nodes[outId] || (function () {
        // search by id or skill
        for (const k in nodes) {
          if (String(nodes[k].id) === String(outId) || String(nodes[k].skill) === String(outId)) return nodes[k];
        }
        return null;
      })();
      if (!target) return;
      const pairKey = String(key) < String(outId) ? String(key) + "|" + String(outId) : String(outId) + "|" + String(key);
      if (seen.has(pairKey)) return;
      seen.add(pairKey);
      edges.push([n.x, n.y, target.x, target.y]);
    });
  });
  const allocatedNotables = [];
  Object.keys(nodes).forEach(function (key) {
    const n = nodes[key];
    if (!allocatedKeys.has(key)) return;
    if ((n.isNotable || n.isKeystone) && n.name) allocatedNotables.push(n.name);
  });
  return { points: points, edges: edges, allocatedNotables: allocatedNotables };
}

export function extractMaxrollId(url) {
  const m = String(url).match(/maxroll\.gg\/poe2\/pob\/([A-Za-z0-9_-]+)/i);
  return m ? m[1] : null;
}

export function extractPobbId(url) {
  const m = String(url).match(/pobb\.in\/([A-Za-z0-9_-]+)/i);
  return m ? m[1] : null;
}

export async function resolvePobInput(text) {
  const t = String(text == null ? "" : text).trim();
  if (!t) throw new Error("Не понял ссылку или код");
  if (t.startsWith("<")) return t;
  if (!/\s/.test(t) && !/https?:\/\//i.test(t)) return t;
  const maxId = extractMaxrollId(t);
  if (maxId) {
    const res = await fetch("https://planners.maxroll.gg/profiles/load/poe2/" + maxId);
    const json = await res.json();
    const data = typeof json.data === "string" ? JSON.parse(json.data) : json.data;
    if (!data || !data.pobCode) throw new Error("Не понял ссылку или код");
    return data.pobCode;
  }
  const pobbId = extractPobbId(t);
  if (pobbId) {
    const res = await fetch("https://pobb.in/" + pobbId + "/raw");
    const txt = await res.text();
    return String(txt).trim();
  }
  throw new Error("Не понял ссылку или код");
}

export function renderAll(build) {
  if (typeof document === "undefined") return;
  var itemsTab = document.querySelector('.tab-panel[data-tab="items"]');
  var gemsTab = document.querySelector('.tab-panel[data-tab="gems"]');
  if (itemsTab) itemsTab.innerHTML = renderItems(build);
  if (gemsTab) gemsTab.innerHTML = renderSkills(build);
  var statsTab = document.querySelector('.tab-panel[data-tab="stats"]');
  if (statsTab) statsTab.innerHTML = renderStats(build);
}

function selectTab(name) {
  var buttons = document.querySelectorAll(".tab-btn");
  var panels = document.querySelectorAll(".tab-panel");
  buttons.forEach(function (btn) {
    btn.setAttribute("aria-selected", btn.dataset.tab === name ? "true" : "false");
  });
  panels.forEach(function (panel) {
    panel.hidden = panel.dataset.tab !== name;
  });
}

var currentBuild = null;
var treeData = null;
var treeView = null;
var treeTransform = { scale: 1, x: 0, y: 0 };
var treeDragging = false;
var treeDragStart = null;

function zoomAtCenter(canvas, factor) {
  if (!canvas) return;
  const cx = canvas.width / 2;
  const cy = canvas.height / 2;
  const newScale = treeTransform.scale * factor;
  treeTransform.x = cx - (cx - treeTransform.x) * (newScale / treeTransform.scale);
  treeTransform.y = cy - (cy - treeTransform.y) * (newScale / treeTransform.scale);
  treeTransform.scale = newScale;
  updateTreeUI();
}

function fitTreeView(canvas, view) {
  const pts = view.points.filter(function (p) { return p.alloc; });
  const source = pts.length ? pts : view.points;
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  source.forEach(function (p) {
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
  });
  const pad = 40;
  const bw = (maxX - minX) || 1;
  const bh = (maxY - minY) || 1;
  const scale = Math.min((canvas.width - pad * 2) / bw, (canvas.height - pad * 2) / bh);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  treeTransform.scale = scale;
  treeTransform.x = canvas.width / 2 - cx * scale;
  treeTransform.y = canvas.height / 2 - cy * scale;
}

function drawTree(canvas, view, transform) {
  if (!canvas || !view) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width, h = canvas.height;
  ctx.fillStyle = "#12100e";
  ctx.fillRect(0, 0, w, h);
  ctx.save();
  ctx.translate(transform.x, transform.y);
  ctx.scale(transform.scale, transform.scale);
  var s = transform.scale || 1;
  ctx.strokeStyle = "#332c23";
  ctx.lineWidth = 1 / s;
  view.edges.forEach(function (e) {
    ctx.beginPath();
    ctx.moveTo(e[0], e[1]);
    ctx.lineTo(e[2], e[3]);
    ctx.stroke();
  });
  view.points.forEach(function (p) {
    var r = (p.alloc ? (p.kind === "keystone" ? 6 : p.kind === "notable" ? 4.5 : 3) : 1.6) / s;
    ctx.beginPath();
    ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
    if (p.alloc) {
      ctx.fillStyle = "#e6c169";
      ctx.fill();
      if (p.kind === "notable" || p.kind === "keystone") {
        ctx.strokeStyle = "#fff2cc";
        ctx.lineWidth = 1.2 / s;
        ctx.stroke();
      }
    } else {
      ctx.fillStyle = "#6b6255";
      ctx.fill();
    }
  });
  ctx.restore();
}

function updateTreeUI() {
  const canvas = document.getElementById("treeCanvas");
  const info = document.getElementById("treeInfo");
  const notables = document.getElementById("treeNotables");
  if (!treeView) return;
  const allocCount = treeView.points.filter(function (p) { return p.alloc; }).length;
  if (info) info.textContent = "Узлов взято: " + allocCount + " из " + treeView.points.length;
  if (notables) notables.textContent = treeView.allocatedNotables.join(", ");
  if (canvas) drawTree(canvas, treeView, treeTransform);
}

async function loadTree() {
  if (typeof fetch === "undefined") return;
  try {
    const res = await fetch("./data/tree.json");
    treeData = await res.json();
    if (currentBuild) {
      treeView = computeTreeView(treeData, currentBuild);
      const canvas = document.getElementById("treeCanvas");
      if (canvas) fitTreeView(canvas, treeView);
      updateTreeUI();
    }
  } catch (e) {}
}


function fetchDefaultBuild(itemsTab) {
  if (!itemsTab || currentBuild) return;
  fetch("./data/default-build.json").then(function (r) {
    return r.ok ? r.json() : null;
  }).then(function (b) {
    if (b && !currentBuild) openBuild(b);
  }).catch(function () {});
}

function init() {
  var buttons = document.querySelectorAll(".tab-btn");
  var panels = document.querySelectorAll(".tab-panel");
  var importBtn = document.getElementById("importBtn");
  var panel = document.getElementById("importPanel");
  var loadBtn = document.getElementById("pobLoad");
  var input = document.getElementById("pobInput");
  var itemsTab = document.querySelector('.tab-panel[data-tab="items"]');

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectTab(btn.dataset.tab);
    });
  });

  if (importBtn && panel) {
    importBtn.addEventListener("click", function () {
      panel.hidden = !panel.hidden;
    });
  }

  var status = document.getElementById("importStatus");
  if (loadBtn && input && itemsTab) {
    loadBtn.addEventListener("click", async function () {
      if (status) { status.textContent = ""; status.style.color = ""; }
      try {
        var code = await resolvePobInput(input.value);
        var xml = await decodePobCode(code);
        var build = parsePobXml(xml);
        currentBuild = build;
        try { localStorage.setItem("poe2buffy_last", JSON.stringify(build)); } catch (e) {}
        renderAll(build);
        if (treeData) {
          treeView = computeTreeView(treeData, build);
          const c = document.getElementById("treeCanvas");
          if (c) fitTreeView(c, treeView);
          updateTreeUI();
        }
        loadGuide();
        saveBuild(build);
        renderSaves();
        selectTab("items");
      } catch (e) {
        if (status) { status.textContent = (e && e.message) ? e.message : "Ошибка"; status.style.color = "#ff6b6b"; }
      }
    });
  }

  try {
    var saved = localStorage.getItem("poe2buffy_last");
    if (saved && itemsTab) {
      var build = JSON.parse(saved);
      currentBuild = build;
      renderAll(build);
      if (treeData) {
        treeView = computeTreeView(treeData, build);
        var c0 = document.getElementById("treeCanvas");
        if (c0) fitTreeView(c0, treeView);
        updateTreeUI();
      }
      loadGuide();
    }
  } catch (e) {}
  fetchDefaultBuild(itemsTab);

  var canvas = document.getElementById("treeCanvas");
  if (canvas) {
    canvas.addEventListener("pointerdown", function (e) {
      treeDragging = true;
      treeDragStart = { x: e.clientX, y: e.clientY, tx: treeTransform.x, ty: treeTransform.y };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
    });
    canvas.addEventListener("pointermove", function (e) {
      if (!treeDragging || !treeDragStart) return;
      treeTransform.x = treeDragStart.tx + (e.clientX - treeDragStart.x);
      treeTransform.y = treeDragStart.ty + (e.clientY - treeDragStart.y);
      updateTreeUI();
    });
    canvas.addEventListener("pointerup", function () {
      treeDragging = false;
      treeDragStart = null;
    });
    canvas.addEventListener("wheel", function (e) {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.1 : 0.9;
      zoomAtCenter(canvas, factor);
    }, { passive: false });
  }
  var zi = document.getElementById("treeZoomIn");
  var zo = document.getElementById("treeZoomOut");
  if (zi) zi.addEventListener("click", function () { zoomAtCenter(canvas, 1.2); });
  if (zo) zo.addEventListener("click", function () { zoomAtCenter(canvas, 1 / 1.2); });

  loadGuide();
  loadTree();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    });
  }
}



var SAVES_KEY = "poe2buffy_saves";
function getSaves() {
  try { return JSON.parse(localStorage.getItem(SAVES_KEY) || "[]"); } catch (e) { return []; }
}
function putSaves(list) {
  try { localStorage.setItem(SAVES_KEY, JSON.stringify(list.slice(0, 20))); } catch (e) {}
}
function buildName(b) {
  var parts = [b.className, b.ascendancyName].filter(Boolean);
  return (parts.join(" · ") || "Билд") + (b.level ? " · ур. " + b.level : "");
}
function saveBuild(b) {
  var list = getSaves();
  var name = buildName(b);
  list = list.filter(function (x) { return x.name !== name; });
  list.unshift({ name: name, at: Date.now(), build: b });
  putSaves(list);
}
function openBuild(b) {
  currentBuild = b;
  renderAll(b);
  if (treeData) {
    treeView = computeTreeView(treeData, b);
    var c = document.getElementById("treeCanvas");
    if (c) fitTreeView(c, treeView);
    updateTreeUI();
  }
  loadGuide();
  selectTab("items");
}
function renderSaves() {
  var box = document.getElementById("savesBox");
  if (!box) return;
  var list = getSaves();
  if (!list.length) { box.innerHTML = ""; return; }
  box.innerHTML = '<div class="saves-title">Мои билды</div>' + list.map(function (s, i) {
    return '<div class="save-row"><span class="save-name">' + esc(s.name) + '</span>' +
      '<span class="save-btns"><button class="load-btn save-open" data-i="' + i + '">Открыть</button>' +
      '<button class="load-btn save-del" data-i="' + i + '">Удалить</button></span></div>';
  }).join("");
}
function initSaves() {
  var panel = document.getElementById("importPanel");
  if (!panel) return;
  if (!document.getElementById("savesBox")) {
    var box = document.createElement("div");
    box.id = "savesBox";
    panel.appendChild(box);
  }
  var boxEl = document.getElementById("savesBox");
  boxEl.addEventListener("click", function (e) {
    var t = e.target;
    if (!t || !t.classList) return;
    var i = Number(t.dataset.i);
    if (t.classList.contains("save-open")) {
      var s = getSaves()[i];
      if (s) openBuild(s.build);
    } else if (t.classList.contains("save-del")) {
      var l = getSaves();
      l.splice(i, 1);
      putSaves(l);
      renderSaves();
    }
  });
  renderSaves();
}

var NEVER_SINK_BASE = "https://raw.githubusercontent.com/NeverSinkDev/NeverSink-Filter-for-PoE2/main/";
var FILTER_PRESETS = [
  { file: "NeverSink's filter 2 - 0-SOFT.filter", label: "0 · SOFT", note: "Почти всё видно. Для самого старта, пока нет экипировки." },
  { file: "NeverSink's filter 2 - 1-REGULAR.filter", label: "1 · REGULAR", note: "Стандартный баланс. Показывает нужное, прячет мусор." },
  { file: "NeverSink's filter 2 - 2-SEMI-STRICT.filter", label: "2 · SEMI-STRICT", note: "Строже. Меньше лишнего на экране в кампании." },
  { file: "NeverSink's filter 2 - 3-STRICT.filter", label: "3 · STRICT", note: "Для карт: остаются ценные вещи и валюта." },
  { file: "NeverSink's filter 2 - 4-VERY-STRICT.filter", label: "4 · VERY-STRICT", note: "Только ценное и полезное." },
  { file: "NeverSink's filter 2 - 5-UBER-STRICT.filter", label: "5 · UBER-STRICT", note: "Только дорогое. Для быстрых забегов." },
  { file: "NeverSink's filter 2 - 6-UBER-PLUS-STRICT.filter", label: "6 · UBER-PLUS-STRICT", note: "Самое строгое. Прячет почти всё." }
];

function buildFilterHtml() {
  var rows = FILTER_PRESETS.map(function (f, i) {
    return '<div class="card">' +
      '<div class="filter-name">' + esc(f.label) + '</div>' +
      '<div class="filter-note">' + esc(f.note) + '</div>' +
      '<button class="load-btn filter-dl" data-index="' + i + '">Скачать .filter</button>' +
      '</div>';
  }).join("");
  return '<h2>Лут-фильтр</h2>' +
    '<div class="box">Фильтр NeverSink для Path of Exile 2, версия 1.0.3b, лицензия MIT. ' +
    'Выбери строгость, скачай файл и положи его в папку фильтров игры. В игре: Настройки → Игра → Фильтр предметов, там выбери скачанный файл.</div>' +
    '<div class="box"><a href="https://github.com/NeverSinkDev/NeverSink-Filter-for-PoE2" target="_blank" rel="noopener">github.com/NeverSinkDev/NeverSink-Filter-for-PoE2</a></div>' +
    '<div id="filterStatus" class="import-status"></div>' + rows;
}

function initFilter() {
  var tab = document.querySelector('.tab-panel[data-tab="filter"]');
  if (!tab) return;
  tab.innerHTML = buildFilterHtml();
  var status = document.getElementById("filterStatus");
  tab.querySelectorAll(".filter-dl").forEach(function (btn) {
    btn.addEventListener("click", async function () {
      var f = FILTER_PRESETS[Number(btn.dataset.index)];
      btn.disabled = true;
      if (status) { status.style.color = ""; status.textContent = "Скачиваю " + f.label + "..."; }
      try {
        var res = await fetch(NEVER_SINK_BASE + encodeURIComponent(f.file));
        if (!res.ok) throw new Error("Сервер отдал " + res.status);
        var text = await res.text();
        var blob = new Blob([text], { type: "text/plain" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = f.file;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
        if (status) { status.style.color = "#7ad07a"; status.textContent = "Готово: " + f.file + " скачан (" + Math.round(text.length / 1024) + " КБ)"; }
      } catch (e) {
        if (status) { status.style.color = "#ff6b6b"; status.textContent = (e && e.message) ? e.message : "Ошибка скачивания"; }
      }
      btn.disabled = false;
    });
  });
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { init(); initFilter(); initSaves(); });
  } else {
    init();
    initFilter();
    initSaves();
  }
}
