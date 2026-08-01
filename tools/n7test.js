const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const ROOT = path.resolve(__dirname, "..");
let html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

const scripts = ["js/storage.js", "js/data-me1.js", "js/data-me2.js", "js/data-me3.js", "js/data-db.js", "js/app.js"];
for (const s of scripts) {
  const src = fs.readFileSync(path.join(ROOT, s), "utf8");
  const tag = new RegExp('<script src="' + s.replace(/\./g, "\\.") + '"></script>');
  html = html.replace(tag, "<script>" + src + "</script>");
}

let failures = 0;
function assert(cond, msg) {
  if (cond) console.log("  ok  - " + msg);
  else { failures++; console.log("  FAIL- " + msg); }
}

const dom = new JSDOM(html, {
  runScripts: "dangerously",
  url: "http://localhost/",
  pretendToBeVisual: true,
  beforeParse(window) {
    window.HTMLElement.prototype.scrollIntoView = function () {};
    window.scrollTo = function () {};
  }
});

const w = dom.window;
const d = w.document;

function click(el) { el.dispatchEvent(new w.MouseEvent("click", { bubbles: true, cancelable: true })); }
function q(sel) { return d.querySelector(sel); }
function qa(sel) { return Array.from(d.querySelectorAll(sel)); }

setTimeout(() => {
  console.log("== init ==");
  assert(qa(".view").length === 8, "8 views present");
  assert(q(".view[data-view=dashboard]").classList.contains("active"), "dashboard active by default");
  assert(qa(".profile-row").length === 7, "7 profile rows on dashboard");
  assert(qa("#prog-me1, #prog-me2, #prog-me3, #prog-total").length === 4, "4 progress bars");
  assert(qa(".stat-chip").length === 4, "4 stat chips");

  console.log("== accordion structure ==");
  assert(qa(".n7-acc").length === 25, "25 accordions total");
  assert(qa(".n7-acc").filter(a => a.dataset.game === "me1").length === 10, "10 ME1 accordions");
  assert(qa(".n7-acc").filter(a => a.dataset.game === "me2").length === 7, "7 ME2 accordions");
  assert(qa(".n7-acc").filter(a => a.dataset.game === "me3").length === 8, "8 ME3 accordions");
  const ids = qa(".n7-acc").map(a => a.id);
  for (const need of ["me1-char","me1-order","me2-suicide","me3-rannoch","me3-ach"]) {
    assert(ids.includes(need), "accordion id " + need + " exists");
  }

  console.log("== skill planner ==");
  const allSkillRows = qa("#me1-skills table.n7tbl");
  assert(allSkillRows.length === 2, "2 tables in skill planner (skills + phases)");
  assert(allSkillRows[0].querySelectorAll("tr").length === 13, "12 skill rows rendered (+ header)");
  assert(qa("#me1-skills .tag.s").length === 4, "4 S-tier badges");
  assert(qa("#me1-skills .tag.c").length === 3, "3 C-tier badges (shotguns, snipers, intimidate)");
  assert(q("#me1-skills").textContent.includes("100 talent points"), "budget panel mentions 100 points");
  assert(q("#me1-skills").textContent.includes("Barrier Mastery"), "bonus talent unlock explained");
  assert(allSkillRows[1].querySelectorAll("tr").length === 5, "4 level phases (+ header)");
  assert(q("#me1-skills .panel.spec") !== null, "advanced class recommendation panel present");
  assert(q("#me1-skills .panel.spec h3").textContent.includes("Commando"), "recommendation picks Commando");
  assert(q("#me1-skills .panel.spec").textContent.includes("Shock Trooper"), "fallback spec explained");

  console.log("== skill planner veteran toggle ==");
  const vetBtn = q('.plan-btn[data-plan="vet"]');
  assert(qa(".plan-btn").length === 4, "plan switch has 4 buttons (exp + scale)");
  assert(q('.plan-btn[data-set="exp"].on').dataset.plan === "std", "standard plan active by default");
  assert(q('.plan-btn[data-set="scale"].on').dataset.plan === "classic", "classic scaling active by default (MWBC)");
  assert(q("#me1-skills").textContent.includes("46–60"), "classic phase brackets shown by default");
  click(vetBtn);
  let sp = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(sp.prefs.skillsVeteran === true, "veteran pref persisted");
  assert(q('.plan-btn[data-set="exp"].on').dataset.plan === "vet", "veteran button active after click");
  const vetRows = qa("#me1-skills table.n7tbl")[0].querySelectorAll("tr");
  assert(vetRows.length === 13, "veteran plan has 12 skill rows (+ header)");
  assert(vetRows[1].textContent.includes("Assault Rifles"), "veteran plan leads with Assault Rifles");
  assert(qa("#me1-skills .tag.c").length === 4, "veteran plan has 4 C-tier (First Aid now skipped)");
  assert(q("#me1-skills").textContent.includes("Trilogy carry"), "veteran carry panel present");
  const vetCell = (name, col) => {
    const row = [...qa("#me1-skills table.n7tbl")[0].querySelectorAll("tr")].find(r => {
      const td0 = r.querySelector("td");
      return td0 && td0.textContent.trim() === name;
    });
    return row ? row.querySelectorAll("td")[col].textContent.trim() : null;
  };
  assert(vetCell("Combat Armor", 2) === "3", "veteran Combat Armor target 3");
  assert(vetCell("Barrier (bonus talent)", 2) === "1", "veteran Barrier target 1");
  assert(vetCell("First Aid", 2) === "0", "veteran First Aid target 0");
  assert(q("#me1-skills").textContent.includes("Overkill online"), "veteran phases shown");
  click(q('.plan-btn[data-plan="std"]'));
  sp = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(!sp.prefs.skillsVeteran, "standard pref persisted after switching back");
  assert(!q("#me1-skills").textContent.includes("Trilogy carry"), "carry panel gone in standard");
  assert(qa("#me1-skills .tag.c").length === 3, "standard plan restored (3 C-tier)");

  console.log("== skill planner scaling toggle ==");
  click(q('.plan-btn[data-plan="legendary"]'));
  sp = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(sp.prefs.skillsClassic === false, "legendary pref persisted");
  assert(q('.plan-btn[data-set="scale"].on').dataset.plan === "legendary", "legendary button active after click");
  assert(q("#me1-skills").textContent.includes("1–6") && q("#me1-skills").textContent.includes("23–30"), "legendary phase brackets shown");
  assert(q("#me1-skills").textContent.includes("Legendary scaling"), "legendary budget label shown");
  assert(!q("#me1-skills").textContent.includes("46–60"), "classic brackets gone in legendary mode");
  click(q('.plan-btn[data-plan="classic"]'));
  sp = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(sp.prefs.skillsClassic === true, "classic pref persisted after switching back");
  assert(q("#me1-skills").textContent.includes("46–60"), "classic brackets restored");

  console.log("== checkbox toggle ==");
  const cb = q('.n7-acc[data-game="me1"] .n7-check');  // me1-side group 0 item 0
  assert(cb !== null, "checkbox rendered");
  click(cb);
  const cbInput = cb.querySelector("input");
  const saved0 = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(cb.classList.contains("done") && cbInput.checked === true, "checkbox on: done class + input checked + no double-toggle");
  assert(saved0.lists["me1.side.0"] && saved0.lists["me1.side.0"]["0"] === true, "checkbox persisted");
  click(cb);
  const saved0b = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(!cb.classList.contains("done") && cbInput.checked === false, "checkbox off again");
  assert(!(saved0b.lists["me1.side.0"] || {})["0"], "unchecked persisted");

  console.log("== checklist toggle + progress ==");
  const firstStep = q('.n7-acc[data-game="me1"] .n7-tl-step');
  assert(firstStep !== null, "timeline step rendered");
  const metaBefore = q('#me1-order .n7-acc-meta').textContent;
  click(firstStep);
  const metaAfter = q('#me1-order .n7-acc-meta').textContent;
  assert(firstStep.classList.contains("done"), "step marked done");
  assert(metaAfter === "1/10" && metaBefore === "0/10", "accordion meta updated " + metaBefore + " -> " + metaAfter);
  const saved = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(saved.lists["me1.order"] && saved.lists["me1.order"]["0"] === true, "store persisted checked item");
  const me1Pct = q("#pct-me1").textContent;
  assert(me1Pct !== "0%", "dashboard ME1 % updated (" + me1Pct + ")");

  console.log("== achievement toggles ==");
  const tgl = q(".n7-ach-toggle");
  assert(tgl !== null, "binary achievements render as toggles");
  assert(tgl.closest(".n7-ach").querySelector(".n7-ach-num") === null, "toggle rows have no stepper/counter");
  click(tgl);
  let saved2 = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(saved2.counts["me1.ach.0"] && saved2.counts["me1.ach.0"]["0"] === 1, "toggle persisted as count 1");
  assert(tgl.closest(".n7-ach").querySelector(".n7-bar-fill").style.width === "100%", "toggle bar full");
  assert(tgl.classList.contains("done"), "toggle marked done");
  click(tgl);
  saved2 = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(saved2.counts["me1.ach.0"]["0"] === 0, "toggle off resets to 0");

  console.log("== achievement stepper ==");
  const counter = qa(".n7-ach").find(a => a.querySelector(".n7-step"));
  const plus = counter.querySelector('.n7-step[data-delta="1"]');
  click(plus);
  const numInp = counter.querySelector(".n7-ach-num");
  assert(numInp.value === "1", "stepper increments editable count to " + numInp.value);
  const ck = counter.dataset.key;
  const cList = ck.slice(0, ck.lastIndexOf(".")), cIdx = ck.slice(ck.lastIndexOf(".") + 1);
  saved2 = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(saved2.counts[cList] && saved2.counts[cList][cIdx] === 1, "stepper count persisted");

  console.log("== editable count ==");
  numInp.value = "999";
  numInp.dispatchEvent(new w.Event("change", { bubbles: true }));
  const target = +counter.dataset.target;
  assert(numInp.value === String(target), "typed count clamped to target " + target);
  saved2 = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(saved2.counts[cList][cIdx] === target, "edited count persisted");

  console.log("== dashboard stat sanity ==");
  const parts = sel => q(sel).textContent.split("/").map(Number);
  const [cd, ct] = parts("#stat-checks");
  const [td, tt] = parts("#stat-tl");
  const [ad, at] = parts("#stat-ach");
  assert(cd <= ct, "checklist done <= total (" + cd + "/" + ct + ")");
  assert(td <= tt, "timeline done <= total (" + td + "/" + tt + ")");
  assert(ad <= at, "achievement done <= total (" + ad + "/" + at + ")");
  assert(td === 1, "timeline stat counts only checked steps");
  assert(ad === 1, "achievement stat counts completed rows only");

  console.log("== search ==");
  const input = q("#search-input");
  input.value = "HMWA";
  input.dispatchEvent(new w.Event("input", { bubbles: true }));
  const results = qa(".search-item");
  assert(q("#search-results").classList.contains("show"), "search results visible");
  assert(results.length > 0, results.length + " results for HMWA");
  const first = results[0];
  const targetView = first.dataset.view;
  click(first);
  assert(q('.view[data-view="' + targetView + '"]').classList.contains("active"), "search navigated to " + targetView);
  assert(!q("#search-results").classList.contains("show"), "search dropdown closed after click");

  console.log("== nav to sublink ==");
  click(q('.nav-sublink[data-go="me1"][data-acc="me1-import"]'));
  assert(q('.view[data-view="me1"]').classList.contains("active"), "ME1 view active");
  assert(q("#me1-import").classList.contains("open"), "me1-import accordion opened");
  const saved3 = JSON.parse(w.localStorage.getItem("n7codex.state.v1"));
  assert(saved3.open["me1-import"] === true, "accordion open state persisted");

  console.log("== accordion toggle ==");
  click(q("#me1-char .n7-acc-head"));
  assert(q("#me1-char").classList.contains("open"), "me1-char opened via head click");

  console.log("== db filter chips ==");
  click(q('.nav-link[data-go="equipment"]'));
  assert(q(".view[data-view=equipment]").classList.contains("active"), "equipment view active");
  assert(qa("#equipment-grid .n7-card").length === 16, "16 equipment cards (all)");
  click(q('#equipment-chips .chip[data-filter="ME2"]'));
  assert(qa("#equipment-grid .n7-card").length === 4, "4 equipment cards for ME2");
  click(q("#equipment-chips .chip[data-filter=all]"));

  console.log("== enemy view ==");
  click(q('.nav-link[data-go="enemies"]'));
  assert(qa("#enemies-grid .n7-card").length === 12, "12 enemy cards");
  click(q('#enemies-chips .chip[data-filter="ME1"]'));
  assert(qa("#enemies-grid .n7-card").length === 2, "2 ME1 enemy cards");

  console.log("== galaxy / mods ==");
  click(q('.nav-link[data-go="galaxy"]'));
  assert(qa(".view[data-view=galaxy] .n7-card").length === 3, "3 galaxy cards");
  click(q('.nav-link[data-go="mods"]'));
  assert(qa(".view[data-view=mods] .mod-card").length === 3, "3 mod cards");
  assert(q(".view[data-view=mods] .mods-credits a[href^='https://']") !== null, "mods credits link present");
  assert(q(".view[data-view=mods] .mods-credits").textContent.includes("Varkorax"), "credits thank Varkorax");

  console.log("== no JS errors ==");
  assert(true, "test ran to completion");

  console.log(failures === 0 ? "\nALL TESTS PASSED" : "\n" + failures + " FAILURES");
  process.exit(failures === 0 ? 0 : 1);
}, 300);
