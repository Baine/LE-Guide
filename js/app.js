/* ============================================================
   N7 Commander Companion — app.js
   Render engine, checklists, achievement counters, search,
   navigation, dashboard progress. All persisted via N7Store.
   ============================================================ */

(function () {
  "use strict";

  var INDEX = [];

  /* ---------------- helpers ---------------- */

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function parseKey(key) {
    var i = key.lastIndexOf(".");
    return { list: key.slice(0, i), idx: key.slice(i + 1) };
  }

  function tag(cls, text) {
    return '<span class="tag ' + (cls || "") + '">' + esc(text) + "</span>";
  }

  /* ---------------- reusable blocks ---------------- */

  function checkHTML(key, label, note) {
    var p = parseKey(key);
    var done = N7Store.isChecked(p.list, p.idx);
    return (
      '<label class="n7-check' + (done ? " done" : "") + '" data-key="' + key + '">' +
      '<input type="checkbox"' + (done ? " checked" : "") + ">" +
      '<span class="n7-box"></span>' +
      '<span class="n7-label">' + esc(label) +
      (note ? '<span class="n7-note">' + esc(note) + "</span>" : "") +
      "</span></label>"
    );
  }

  function tipsPanel(tips) {
    if (!tips || !tips.length) return "";
    return (
      '<div class="panel"><h3>Tips</h3>' +
      tips.map(function (t) { return '<p class="sub">• ' + esc(t) + "</p>"; }).join("") +
      "</div>"
    );
  }

  function blocksView(b) {
    var html = b.blocks.map(function (x) {
      return (
        '<div class="panel"><h3>' + esc(x.h) + "</h3>" +
        x.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        "</div>"
      );
    }).join("");
    return html + tipsPanel(b.tips);
  }

  function skillsView(skills, veteran, classic) {
    var v = veteran && skills.veteran ? skills.veteran : null;
    var html =
      '<div class="panel"><h3>Plan</h3>' +
      '<div class="plan-row"><span class="plan-label">Experience</span>' +
      '<span class="n7-plan-switch">' +
      '<button type="button" class="plan-btn' + (veteran ? "" : " on") + '" data-set="exp" data-plan="std">Standard</button>' +
      '<button type="button" class="plan-btn' + (veteran ? " on" : "") + '" data-set="exp" data-plan="vet">Veteran</button>' +
      "</span></div>" +
      '<div class="plan-row"><span class="plan-label">Level scaling</span>' +
      '<span class="n7-plan-switch">' +
      '<button type="button" class="plan-btn' + (classic ? " on" : "") + '" data-set="scale" data-plan="classic">Classic</button>' +
      '<button type="button" class="plan-btn' + (classic ? "" : " on") + '" data-set="scale" data-plan="legendary">Legendary</button>' +
      "</span></div>" +
      (v ? '<p class="sub">' + esc(v.note) + "</p>" : "") +
      "</div>";
    html += '<div class="panel"><p>' + esc(v ? v.intro : skills.intro) + "</p></div>";
    if (skills.budget) {
      html += '<div class="panel"><h3>' + esc(skills.budget.title) + "</h3>";
      if (skills.budget.modes) {
        var m = classic ? skills.budget.modes.classic : skills.budget.modes.legendary;
        html += '<p class="sub">' + esc(m.label) + "</p>" +
          m.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
        (skills.budget.shared || []).forEach(function (p) { html += "<p>" + esc(p) + "</p>"; });
      } else {
        (skills.budget.body || []).forEach(function (p) { html += "<p>" + esc(p) + "</p>"; });
      }
      html += "</div>";
    }
    var list = v ? v.list : skills.list;
    var phases = v ? v.phases : skills.phases;
    var spec = v ? v.spec : skills.spec;
    html += '<table class="n7tbl"><tr><th>Skill</th><th>Priority</th><th>Target</th><th>Unlocks</th><th>Why for this run</th></tr>';
    list.forEach(function (s) {
      html += '<tr><td><b>' + esc(s.name) + "</b></td>" +
        '<td><span class="tag ' + esc(s.tier.toLowerCase()) + '">' + esc(s.tier) + "</span></td>" +
        '<td class="dim">' + esc(s.target) + "</td>" +
        '<td class="dim">' + esc(s.unlock) + "</td>" +
        "<td>" + esc(s.why) + "</td></tr>";
    });
    html += "</table>";
    html += '<p class="sub dim">Priority key: S = max it · A = take to the listed breakpoint · B = nice-to-have · C = skip.</p>';
    html += '<table class="n7tbl"><tr><th>Levels</th><th>Focus</th><th>Notes</th></tr>';
    phases.forEach(function (p) {
      var lvl = classic && p.lvlClassic ? p.lvlClassic : p.lvl;
      html += '<tr><td class="dim">' + esc(lvl) + "</td><td><b>" +
        esc(p.focus) + "</b></td><td class=\"dim\">" + esc(p.note) + "</td></tr>";
    });
    html += "</table>";
    if (spec) {
      html += '<div class="panel spec"><h3>' + esc(spec.title) + "</h3>" +
        spec.body.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
        "</div>";
    }
    if (v && v.carry) {
      html += '<div class="panel"><h3>Trilogy carry — same character, all three games</h3>' +
        v.carry.map(function (p) { return '<p class="sub">• ' + esc(p) + "</p>"; }).join("") +
        "</div>";
    }
    if (skills.extra) html += '<div class="panel"><p>' + esc(skills.extra) + "</p></div>";
    return html + tipsPanel(skills.tips);
  }

  function squadsView(list) {
    return (
      '<div class="n7-grid">' + list.map(function (s) {
        return (
          '<div class="n7-card bio ' + s.cls + '">' +
          '<div class="bio-ico">' + esc(s.ico) + "</div>" +
          "<div>" +
          '<div class="bio-name">' + esc(s.name) + "</div>" +
          '<div class="bio-class">' + esc(s.spec) + "</div>" +
          '<div class="bio-tags">' + tag("", s.role) + (s.use ? tag("flag", s.use) : "") + "</div>" +
          '<div class="bio-powers"><b>' + esc(s.priority) + "</b></div>" +
          '<div class="bio-behavior">' + esc(s.behavior) + "</div>" +
          '<div class="bio-tactics">' + esc(s.tactics) + "</div>" +
          "</div></div>"
        );
      }).join("") + "</div>"
    );
  }

  function timelineHTML(prefix, steps) {
    var html = '<ol class="n7-tl">';
    steps.forEach(function (s, i) {
      var key = prefix + "." + i;
      var done = N7Store.isChecked(parseKey(key).list, parseKey(key).idx);
      var tags = [];
      if (s.squad && s.squad.length) tags.push(tag("squad", s.squad.join(", ")));
      if (s.when) tags.push(tag("", s.when));
      if (s.enemies && s.enemies.length) tags.push(tag("enemy", s.enemies.join(", ")));
      if (s.loot && s.loot.length) tags.push(tag("loot", s.loot.join(", ")));
      if (s.choices && s.choices.length) tags.push(tag("choice", s.choices.join(" · ")));
      if (s.flags && s.flags.length) tags.push(tag("flag", s.flags.join(" · ")));
      if (s.ach && s.ach.length) tags.push(tag("", s.ach.join(", ")));
      if (s.note) tags.push(tag("warn", s.note));
      html +=
        '<li class="n7-tl-step' + (done ? " done" : "") + '" data-key="' + key + '">' +
        '<span class="n7-tl-node">' + (i + 1) + "</span>" +
        '<div class="n7-tl-card">' +
        '<div class="n7-tl-title">' + esc(s.name) +
        (s.lvl ? '<span class="lvl">Lv ' + esc(s.lvl) + "</span>" : "") + "</div>" +
        (s.why ? '<div class="n7-tl-why">' + esc(s.why) + "</div>" : "") +
        '<div class="n7-tl-tags">' + tags.join("") + "</div>" +
        "</div></li>";
    });
    return html + "</ol>";
  }

  function sideGroupsHTML(prefix, sg) {
    var html = '<div class="panel"><p>' + esc(sg.note) + "</p></div>";
    sg.groups.forEach(function (g, gi) {
      html += '<div class="list-caption">' + esc(g.title) + "</div>";
      if (g.note) html += '<p class="sub">' + esc(g.note) + "</p>";
      html += '<div class="n7-list">' + g.items.map(function (it, i) {
        return checkHTML(prefix + "." + gi + "." + i, it.label, it.note || "");
      }).join("") + "</div>";
    });
    return html;
  }

  function dlcHTML(pin, bdts) {
    var html = '<div class="list-caption">Pinnacle Station</div>' +
      '<div class="panel"><p>' + esc(pin.note) + "</p></div>" +
      '<div class="n7-list">' + pin.items.map(function (it, i) {
        return checkHTML("me1.pinnacle." + i, it.label, it.note);
      }).join("") + "</div>";
    html += '<div class="list-caption">Bring Down the Sky</div>' +
      '<div class="panel"><p>' + esc(bdts.note) + "</p></div>" +
      '<div class="n7-list">' + bdts.items.map(function (it, i) {
        return checkHTML("me1.bdts." + i, it.label, it.note);
      }).join("") + "</div>";
    return html;
  }

  function romance1HTML(rom, paragon) {
    var html = '<div class="panel"><p>' + esc(rom.note) + "</p></div>";
    html += '<div class="n7-grid">' + rom.options.map(function (o) {
      return (
        '<div class="n7-card"><h4>' + esc(o.name) + "</h4>" +
        '<div class="card-sub">' + esc(o.tag) + "</div>" +
        '<div class="card-note">' + esc(o.desc) + "</div></div>"
      );
    }).join("") + "</div>";
    html += '<div class="panel"><h3>Locking it in</h3>' +
      rom.steps.map(function (s) { return '<p class="sub">• ' + esc(s) + "</p>"; }).join("") +
      "</div>";
    html += '<div class="panel"><p class="sub">' + esc(rom.taliNote) + "</p></div>";
    html += '<div class="list-caption">Paragon decision checklist</div><div class="n7-list">' +
      paragon.map(function (it, i) {
        return checkHTML("me1.paragon." + i, it.label, it.where + " — " + it.why);
      }).join("") + "</div>";
    return html;
  }

  function romanceStepsHTML(prefix, rom) {
    var html = '<div class="panel"><p>' + esc(rom.note || "") + "</p></div>";
    html += '<div class="n7-list">' + rom.steps.map(function (s, i) {
      return checkHTML(prefix + "." + i, s, "");
    }).join("") + "</div>";
    return html + tipsPanel(rom.tips);
  }

  function suicideHTML(sm) {
    var html = '<div class="panel"><p>' + esc(sm.intro) + "</p></div>";
    html += '<div class="list-caption">Mandatory Normandy upgrades (all three)</div>' +
      '<div class="n7-list">' + sm.upgrades.map(function (u, i) {
        return checkHTML("me2.upgrade." + i, u, "");
      }).join("") + "</div>";
    html += '<div class="list-caption">Role assignments</div>' +
      '<div class="n7-list">' + sm.roles.map(function (r, i) {
        return checkHTML("me2.role." + i, r.role + " — " + r.pick, r.why);
      }).join("") + "</div>";
    html += '<div class="panel"><h3>Notes</h3>' +
      sm.notes.map(function (n) { return '<p class="sub">• ' + esc(n) + "</p>"; }).join("") +
      "</div>";
    return html;
  }

  function loyaltyHTML(list) {
    return (
      '<div class="list-caption">Loyalty mission order</div><div class="n7-list">' +
      list.map(function (l, i) { return checkHTML("me2.loyalty." + i, l.name, l.note); }).join("") +
      "</div>"
    );
  }

  function rannochHTML(r) {
    return (
      '<div class="panel"><p>' + esc(r.intro) + "</p></div>" +
      '<div class="list-caption">Peace conditions</div><div class="n7-list">' +
      r.conditions.map(function (c, i) { return checkHTML("me3.rannoch." + i, c, ""); }).join("") +
      "</div>" +
      '<div class="panel"><h3>Outcome</h3><p>' + esc(r.outcome) + "</p></div>"
    );
  }

  function warHTML(w) {
    return (
      '<div class="panel"><p>' + esc(w.intro) + "</p></div>" +
      '<div class="list-caption">War asset checklist</div><div class="n7-list">' +
      w.tips.map(function (t, i) { return checkHTML("me3.war." + i, t, ""); }).join("") +
      "</div>"
    );
  }

  function endingsHTML(e) {
    return (
      '<div class="panel"><p>' + esc(e.intro) + "</p></div>" +
      '<div class="list-caption">Ending plan</div><div class="panel">' +
      e.notes.map(function (n) { return '<p class="sub">• ' + esc(n) + "</p>"; }).join("") +
      "</div>"
    );
  }

  function importHTML(prefix, imp) {
    var html = '<div class="panel"><p>' + esc(imp.note) + "</p></div>";
    html += '<div class="n7-list">' + imp.items.map(function (it, i) {
      var note = it.why + (it.game ? "  [" + it.game + "]" : "");
      return checkHTML(prefix + "." + i, it.label, note);
    }).join("") + "</div>";
    return html;
  }

  function achGroupsHTML(prefix, ag) {
    var html = '<div class="panel"><p>' + esc(ag.note || "") + "</p></div>";
    ag.groups.forEach(function (g, gi) {
      var cap = esc(g.title);
      if (g.note) cap += '<span style="color:var(--dim);font-weight:400;text-transform:none;letter-spacing:0;font-size:11.5px;"> — ' + esc(g.note) + "</span>";
      html += '<div class="list-caption">' + cap + "</div>";
      html += g.items.map(function (it, i) {
        var key = prefix + "." + gi + "." + i;
        var p = parseKey(key);
        var count = N7Store.getCount(p.list, p.idx);
        var target = it.target;
        var pct = Math.min(100, Math.round(count / target * 100));
        var ctrl;
        if (target === 1) {
          var tDone = count >= 1;
          ctrl = '<label class="n7-ach-toggle' + (tDone ? " done" : "") + '" data-achkey="' + key + '">' +
            '<input type="checkbox"' + (tDone ? " checked" : "") + ">" +
            '<span class="n7-box"></span>' +
            '<span class="n7-label">Completed</span>' +
            "</label>";
        } else {
          ctrl =
            '<span class="n7-stepper">' +
            '<button class="n7-step" data-key="' + key + '" data-delta="-1" title="decrease">−</button>' +
            '<button class="n7-step" data-key="' + key + '" data-delta="1" title="increase">+</button>' +
            "</span>" +
            '<input type="number" class="n7-ach-num' + (count >= target ? " done" : "") + '" data-achkey="' + key + '" value="' + count + '" min="0" max="' + target + '" step="1" title="current count">' +
            '<span class="n7-ach-target">/ ' + target + "</span>";
        }
        return (
          '<div class="n7-ach" data-key="' + key + '" data-target="' + target + '">' +
          '<div class="n7-ach-name">' + esc(it.name) + "</div>" +
          '<div class="n7-ach-desc">' + esc(it.desc) +
          (it.note ? ' — <span style="color:var(--dim2)">' + esc(it.note) + "</span>" : "") + "</div>" +
          '<div class="n7-ach-count">' + ctrl + "</div>" +
          '<div class="n7-bar"><div class="n7-bar-fill' + (count >= target ? " full" : "") + '" style="width:' + pct + '%"></div></div>' +
          "</div>"
        );
      }).join("");
    });
    return html;
  }

  function equipGridHTML(game) {
    var items = DB.equipment.filter(function (e) { return e.game === game; });
    return equipCardsHTML(items, false);
  }

  function equipCardsHTML(items, withKey) {
    return '<div class="n7-grid">' + items.map(function (e, i) {
      return (
        '<div class="n7-card" data-card="equipment"' + (withKey ? ' data-key="db.equip.' + i + '"' : "") + ">" +
        '<div class="equip-head"><span class="equip-name">' + esc(e.name) + "</span>" +
        '<span class="equip-game">' + esc(e.game) + "</span></div>" +
        '<div class="equip-type">' + esc(e.type) + "</div>" +
        (e.best ? '<div class="equip-stars">★★★★★</div>' : "") +
        '<div class="equip-where">' + esc(e.source) + "</div>" +
        '<div class="equip-note">' + esc(e.notes) + "</div>" +
        "</div>"
      );
    }).join("") + "</div>";
  }

  function enemyCardsHTML(items, withKey) {
    return '<div class="n7-grid">' + items.map(function (en, i) {
      var stars = "★".repeat(en.threat) + "☆".repeat(Math.max(0, 5 - en.threat));
      return (
        '<div class="n7-card" data-card="enemy"' + (withKey ? ' data-key="db.enemy.' + i + '"' : "") + ">" +
        "<h4>" + esc(en.name) + "</h4>" +
        '<div class="card-sub">' + esc(en.game) + "</div>" +
        '<div class="enemy-threat"><span class="lbl">Threat</span><span class="stars">' + stars + "</span></div>" +
        '<div class="enemy-weak">' + esc(en.weak) + "</div>" +
        '<div class="enemy-immune">' + esc(en.immune) + "</div>" +
        '<div class="enemy-strat"><b>Tactics:</b> ' + esc(en.strat) + "</div>" +
        "</div>"
      );
    }).join("") + "</div>";
  }

  function matchEnemy(en, filter) {
    if (filter === "all") return true;
    return String(en.game).indexOf(filter) !== -1;
  }

  /* ---------------- views ---------------- */

  function gameView(kicker, h2, intro, sections) {
    var html = '<div class="page-head"><span class="kicker">' + esc(kicker) + "</span>" +
      "<h2>" + esc(h2) + "</h2><p>" + esc(intro) + "</p></div>";
    sections.forEach(function (s) {
      var acc = document.createElement("div");
      acc.id = s.id;
      acc.className = "n7-acc";
      if (s.game) acc.dataset.game = s.game;
      var head = document.createElement("div");
      head.className = "n7-acc-head";
      head.innerHTML = '<span class="n7-acc-title">' + esc(s.title) + "</span>" +
        '<span class="n7-acc-meta"></span><span class="n7-acc-arrow">▼</span>';
      var body = document.createElement("div");
      body.className = "n7-acc-body";
      body.innerHTML = "<div><div class=\"n7-acc-inner\">" + s.html + "</div></div>";
      acc.appendChild(head);
      acc.appendChild(body);
      if (N7Store.isAccOpen(s.id)) acc.classList.add("open");
      html += acc.outerHTML;
    });
    return html;
  }

  var ME1_SECTIONS = [
    { id: "me1-char", title: "Character Creation", game: "me1", html: blocksView(ME1.char) },
    { id: "me1-skills", title: "Skill Planner", game: "me1", html: skillsView(ME1.skills, N7Store.getPref("skillsVeteran"), N7Store.getPref("skillsClassic", true)) },
    { id: "me1-squads", title: "Squad Builds", game: "me1", html: squadsView(ME1.squads) },
    { id: "me1-equip", title: "Equipment Guide", game: "me1", html: equipGridHTML("ME1") },
    { id: "me1-order", title: "Mission Order", game: "me1", html: timelineHTML("me1.order", ME1.missionOrder) },
    { id: "me1-side", title: "Side Quests", game: "me1", html: sideGroupsHTML("me1.side", ME1.sideQuests) },
    { id: "me1-dlc", title: "Pinnacle Station & Bring Down the Sky", game: "me1", html: dlcHTML(ME1.pinnacle, ME1.bdts) },
    { id: "me1-romance", title: "Romance & Morality", game: "me1", html: romance1HTML(ME1.romance, ME1.paragon) },
    { id: "me1-ach", title: "Achievements", game: "me1", html: achGroupsHTML("me1.ach", ME1.achievements) },
    { id: "me1-import", title: "Import Checklist", game: "me1", html: importHTML("me1.import", ME1.import) }
  ];

  var ME2_SECTIONS = [
    { id: "me2-char", title: "Character & Import Bonus", game: "me2", html: blocksView(ME2.char) },
    { id: "me2-order", title: "Recruit & Mission Order", game: "me2", html: timelineHTML("me2.order", ME2.order) + loyaltyHTML(ME2.loyaltyOrder) },
    { id: "me2-suicide", title: "Suicide Mission Plan", game: "me2", html: suicideHTML(ME2.suicide) },
    { id: "me2-equip", title: "Equipment", game: "me2", html: equipGridHTML("ME2") },
    { id: "me2-romance", title: "Tali Romance", game: "me2", html: romanceStepsHTML("me2.romance", ME2.romance) },
    { id: "me2-ach", title: "Achievements", game: "me2", html: achGroupsHTML("me2.ach", ME2.achievements) },
    { id: "me2-import", title: "Import Checklist", game: "me2", html: importHTML("me2.import", ME2.import) }
  ];

  var ME3_SECTIONS = [
    { id: "me3-char", title: "Character & Import Bonus", game: "me3", html: blocksView(ME3.char) },
    { id: "me3-order", title: "Priority Mission Order", game: "me3", html: timelineHTML("me3.order", ME3.priority) },
    { id: "me3-rannoch", title: "Rannoch Peace", game: "me3", html: rannochHTML(ME3.rannoch) },
    { id: "me3-war", title: "War Assets", game: "me3", html: warHTML(ME3.war) },
    { id: "me3-equip", title: "Equipment", game: "me3", html: equipGridHTML("ME3") },
    { id: "me3-romance", title: "Tali Romance", game: "me3", html: romanceStepsHTML("me3.romance", ME3.romance) },
    { id: "me3-ach", title: "Achievements", game: "me3", html: achGroupsHTML("me3.ach", ME3.achievements) },
    { id: "me3-endings", title: "Endings", game: "me3", html: endingsHTML(ME3.endings) }
  ];

  function dashboardHTML() {
    var profile = ME1.profile.map(function (p) {
      return '<div class="profile-row"><span class="k">' + esc(p.k) + "</span>" +
        '<span class="v">' + esc(p.v) + "</span></div>";
    }).join("");
    var html =
      '<div class="page-head"><span class="kicker">N7 Tactical Codex</span>' +
      "<h2>Mission Briefing</h2>" +
      "<p>Offline companion for a Mass Effect Legendary Edition trilogy run — Insanity, 100% Paragon, Liara + Tali core squad, Tali romance, Milky Way Bar Crawl modlist. Every checklist and counter saves to this browser.</p></div>";
    html += '<div class="dash-hero">' +
      '<div class="panel profile-card"><h3>Run Profile</h3>' + profile + "</div>" +
      '<div class="panel progress-card"><h3>Run Progress</h3>' +
      '<div class="prog-line"><span class="game">ME1</span><div class="n7-bar"><div class="n7-bar-fill" id="prog-me1"></div></div><span class="pct" id="pct-me1">0%</span></div>' +
      '<div class="prog-line"><span class="game">ME2</span><div class="n7-bar"><div class="n7-bar-fill" id="prog-me2"></div></div><span class="pct" id="pct-me2">0%</span></div>' +
      '<div class="prog-line"><span class="game">ME3</span><div class="n7-bar"><div class="n7-bar-fill" id="prog-me3"></div></div><span class="pct" id="pct-me3">0%</span></div>' +
      '<div class="prog-line"><span class="game">Total</span><div class="n7-bar"><div class="n7-bar-fill" id="prog-total"></div></div><span class="pct" id="pct-total">0%</span></div>' +
      "</div></div>";
    html += '<div class="stat-strip">' +
      '<div class="stat-chip"><div class="n" id="stat-checks">0/0</div><div class="l">Checklist items</div></div>' +
      '<div class="stat-chip"><div class="n" id="stat-tl">0/0</div><div class="l">Timeline steps</div></div>' +
      '<div class="stat-chip"><div class="n" id="stat-ach">0/0</div><div class="l">Achievements</div></div>' +
      '<div class="stat-chip"><div class="n" id="stat-games">0/3</div><div class="l">Games complete</div></div>' +
      "</div>";
    html += '<div class="quote">“Stand among the ashes of a trillion dead souls and ask the ghosts if honor matters. The silence is your answer.” — Javik, Mass Effect 3</div>';
    html += '<div class="panel"><h3>Quick Start</h3>' +
      '<div class="chips" style="margin-bottom:0">' +
      '<a href="#" class="chip" data-go="me1" data-acc="me1-char">Character Build</a>' +
      '<a href="#" class="chip" data-go="me1" data-acc="me1-order">ME1 Mission Order</a>' +
      '<a href="#" class="chip" data-go="me2" data-acc="me2-suicide">Suicide Mission</a>' +
      '<a href="#" class="chip" data-go="me3" data-acc="me3-rannoch">Rannoch Peace</a>' +
      '<a href="#" class="chip" data-go="equipment">Equipment Database</a>' +
      '<a href="#" class="chip" data-go="mods">MWBC Mod Notes</a>' +
      "</div></div>";
    return html;
  }

  function equipView() {
    return (
      '<div class="page-head"><span class="kicker">Armory</span><h2>Equipment Database</h2>' +
      "<p>Everything worth carrying on this Insanity run, across all three games — sources, tiers and loadout notes.</p></div>" +
      '<div class="chips" id="equipment-chips">' +
      '<button type="button" class="chip on" data-filter="all">All</button>' +
      '<button type="button" class="chip" data-filter="ME1">Mass Effect 1</button>' +
      '<button type="button" class="chip" data-filter="ME2">Mass Effect 2</button>' +
      '<button type="button" class="chip" data-filter="ME3">Mass Effect 3</button>' +
      "</div>" +
      '<div class="filterbar"><span class="count" id="equipment-count"></span></div>' +
      '<div class="n7-grid" id="equipment-grid"></div>'
    );
  }

  function enemyView() {
    return (
      '<div class="page-head"><span class="kicker">Bestiary</span><h2>Enemy Database</h2>' +
      "<p>Threat ratings, weaknesses, immunities and the Insanity tactics that take them down.</p></div>" +
      '<div class="chips" id="enemies-chips">' +
      '<button type="button" class="chip on" data-filter="all">All</button>' +
      '<button type="button" class="chip" data-filter="ME1">Mass Effect 1</button>' +
      '<button type="button" class="chip" data-filter="ME2">Mass Effect 2</button>' +
      '<button type="button" class="chip" data-filter="ME3">Mass Effect 3</button>' +
      "</div>" +
      '<div class="filterbar"><span class="count" id="enemies-count"></span></div>' +
      '<div class="n7-grid" id="enemies-grid"></div>'
    );
  }

  function galaxyView() {
    var cards = DB.galaxy.map(function (g, i) {
      return (
        '<div class="n7-card" data-card="galaxy" data-key="db.galaxy.' + i + '">' +
        "<h4>" + esc(g.game) + "</h4>" +
        '<div class="card-sub">' + esc(g.title) + "</div>" +
        '<div class="card-note">' + g.body.map(function (b) { return esc(b); }).join("<br>") + "</div>" +
        "</div>"
      );
    }).join("");
    return (
      '<div class="page-head"><span class="kicker">Navchart</span><h2>Galaxy Map</h2>' +
      "<p>How the map behaves in each game, and what the Charted Worlds / EGM mods change.</p></div>" +
      '<div class="n7-grid">' + cards + "</div>"
    );
  }

  function modsView() {
    var cards = DB.mods.games.map(function (g, i) {
      return (
        '<div class="n7-card mod-card" data-card="mod" data-key="db.mod.' + i + '">' +
        '<div class="mod-head"><span class="mod-name">' + esc(g.game) + " — " + esc(g.batch) + "</span>" +
        '<span class="mod-author">MWBC</span></div>' +
        '<div class="mod-what">' + g.notes.map(function (n) { return "• " + esc(n); }).join("<br>") + "</div>" +
        '<div class="mod-tag-row">' + tag("mod", "M3 Batch Installer") + tag("mod", "Community") + "</div>" +
        "</div>"
      );
    }).join("");
    return (
      '<div class="page-head"><span class="kicker">Modlist</span><h2>Mod Notes — Milky Way Bar Crawl</h2>' +
      "<p>" + esc(DB.mods.intro) + "</p></div>" +
      '<div class="n7-grid">' + cards + "</div>" +
      '<div class="panel mods-credits"><p class="sub">' + esc(DB.mods.credits.thanks) + "</p>" +
      '<p class="sub">' + DB.mods.credits.links.map(function (l) {
        return '<a href="' + esc(l.href) + '" target="_blank" rel="noopener">' + esc(l.text) + "</a>";
      }).join(" · ") + "</p></div>"
    );
  }

  function renderDbGrid(view, filter) {
    var grid = document.getElementById(view + "-grid");
    var countEl = document.getElementById(view + "-count");
    if (view === "equipment") {
      var items = DB.equipment.filter(function (e) { return filter === "all" || e.game === filter; });
      if (grid) grid.innerHTML = equipCardsHTML(items, true);
      if (countEl) countEl.textContent = items.length + " items";
    } else if (view === "enemies") {
      var en = DB.enemies.filter(function (x) { return matchEnemy(x, filter); });
      if (grid) grid.innerHTML = enemyCardsHTML(en, true);
      if (countEl) countEl.textContent = en.length + " entries";
    }
  }

  /* ---------------- navigation ---------------- */

  function hideSearch() {
    var sr = document.getElementById("search-results");
    if (sr) { sr.classList.remove("show"); sr.innerHTML = ""; }
  }

  function toggleAcc(acc, open) {
    var willOpen = (open === undefined) ? !acc.classList.contains("open") : open;
    acc.classList.toggle("open", willOpen);
    N7Store.setAccOpen(acc.id, willOpen);
  }

  function go(view, acc, key) {
    document.querySelectorAll(".view").forEach(function (v) { v.classList.remove("active"); });
    var v = document.querySelector('.view[data-view="' + view + '"]');
    if (v) v.classList.add("active");

    document.querySelectorAll(".nav-link[data-go], .nav-sublink").forEach(function (a) {
      a.classList.remove("active");
    });
    var top = document.querySelector('.nav-link[data-go="' + view + '"]');
    if (top) top.classList.add("active");
    var sub = document.querySelector('.nav-sublink[data-go="' + view + '"][data-acc="' + acc + '"]');
    if (sub) sub.classList.add("active");

    var groupMap = { me1: "me1", me2: "me2", me3: "me3" };
    if (groupMap[view]) {
      var head = document.querySelector('[data-navgroup="' + groupMap[view] + '"]');
      if (head) {
        head.closest(".nav-group").classList.add("open");
        N7Store.setNavOpen(groupMap[view], true);
      }
    }

    if (key && key.indexOf("db.") === 0) {
      var chipAll = document.querySelector('#' + view + '-chips .chip[data-filter="all"]');
      if (chipAll) {
        document.querySelectorAll("#" + view + "-chips .chip").forEach(function (c) {
          c.classList.remove("on");
        });
        chipAll.classList.add("on");
        renderDbGrid(view, "all");
      }
    }

    var target = null;
    if (acc) {
      var accEl = document.getElementById(acc);
      if (accEl) {
        if (!accEl.classList.contains("open")) toggleAcc(accEl, true);
        target = accEl;
      }
    }

    hideSearch();

    if (key) {
      var el = document.querySelector('[data-key="' + key + '"]');
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.classList.add("flash");
        setTimeout(function () { el.classList.remove("flash"); }, 3000);
        return;
      }
    }
    if (target) {
      setTimeout(function () { target.scrollIntoView({ behavior: "smooth", block: "start" }); }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  /* ---------------- progress ---------------- */

  function isDoneEl(el) {
    var p = parseKey(el.dataset.key);
    if (el.classList.contains("n7-ach")) {
      return N7Store.getCount(p.list, p.idx) >= (+el.dataset.target);
    }
    return N7Store.isChecked(p.list, p.idx);
  }

  function scanCount(els) {
    var d = 0;
    els.forEach(function (e) { if (isDoneEl(e)) d++; });
    return d;
  }

  function updateAchRow(row) {
    if (!row) return;
    var p = parseKey(row.dataset.key);
    var c = N7Store.getCount(p.list, p.idx);
    var target = +row.dataset.target;
    row.querySelectorAll(".n7-ach-num").forEach(function (n) {
      n.classList.toggle("done", c >= target);
      if (n.value !== String(c)) n.value = c;
    });
    var tgl = row.querySelector(".n7-ach-toggle");
    if (tgl) {
      tgl.classList.toggle("done", c >= target);
      var inp = tgl.querySelector("input");
      if (inp) inp.checked = c >= target;
    }
    var fill = row.querySelector(".n7-bar-fill");
    if (fill) {
      fill.style.width = Math.min(100, Math.round(c / target * 100)) + "%";
      fill.classList.toggle("full", c >= target);
    }
  }

  function refresh() {
    /* per-accordion meta + bar */
    document.querySelectorAll(".n7-acc").forEach(function (acc) {
      var els = acc.querySelectorAll(".n7-check, .n7-tl-step, .n7-ach");
      var meta = acc.querySelector(".n7-acc-meta");
      if (!els.length) return;
      var done = scanCount(els);
      if (meta) meta.textContent = done + "/" + els.length;
      var bar = acc.querySelector(":scope > .n7-acc-body > div > .n7-acc-inner > .accbar");
      if (!bar) {
        bar = document.createElement("div");
        bar.className = "n7-bar accbar";
        bar.style.marginBottom = "14px";
        bar.innerHTML = '<div class="n7-bar-fill"></div>';
        var inner = acc.querySelector(".n7-acc-inner");
        if (inner) inner.insertBefore(bar, inner.firstChild);
      }
      var fill = bar.querySelector(".n7-bar-fill");
      var pct = Math.round(done / els.length * 100);
      fill.style.width = pct + "%";
      fill.classList.toggle("full", done === els.length);
    });

    /* dashboard */
    var games = ["me1", "me2", "me3"];
    var tTotal = 0, tDone = 0, gamesDone = 0;
    var cTot = 0, cDone = 0, tlTot = 0, tlDone = 0, aTot = 0, aDone = 0;

    games.forEach(function (g) {
      var els = document.querySelectorAll(
        '.n7-acc[data-game="' + g + '"] .n7-check, ' +
        '.n7-acc[data-game="' + g + '"] .n7-tl-step, ' +
        '.n7-acc[data-game="' + g + '"] .n7-ach'
      );
      var done = scanCount(els);
      tTotal += els.length;
      tDone += done;
      if (els.length && done === els.length) gamesDone++;
      var bar = document.getElementById("prog-" + g);
      var pctEl = document.getElementById("pct-" + g);
      var pct = els.length ? Math.round(done / els.length * 100) : 0;
      if (bar) {
        bar.style.width = pct + "%";
        bar.classList.toggle("full", els.length > 0 && done === els.length);
      }
      if (pctEl) pctEl.textContent = pct + "%";
    });

    document.querySelectorAll('.n7-acc[data-game="me1"], .n7-acc[data-game="me2"], .n7-acc[data-game="me3"]').forEach(function (acc) {
      acc.querySelectorAll(".n7-check").forEach(function (c) { cTot++; if (isDoneEl(c)) cDone++; });
      acc.querySelectorAll(".n7-tl-step").forEach(function (s) { tlTot++; if (isDoneEl(s)) tlDone++; });
      acc.querySelectorAll(".n7-ach").forEach(function (a) { aTot++; if (isDoneEl(a)) aDone++; });
    });

    var totalBar = document.getElementById("prog-total");
    var totalPct = document.getElementById("pct-total");
    if (totalBar) {
      totalBar.style.width = (tTotal ? Math.round(tDone / tTotal * 100) : 0) + "%";
      totalBar.classList.toggle("full", tTotal > 0 && tDone === tTotal);
    }
    if (totalPct) totalPct.textContent = (tTotal ? Math.round(tDone / tTotal * 100) : 0) + "%";

    setStat("stat-checks", cDone, cTot);
    setStat("stat-tl", tlDone, tlTot);
    setStat("stat-ach", aDone, aTot);
    var sg = document.getElementById("stat-games");
    if (sg) sg.textContent = gamesDone + "/3";
  }

  function setStat(id, done, total) {
    var el = document.getElementById(id);
    if (el) el.textContent = done + "/" + total;
  }

  /* ---------------- search ---------------- */

  function buildIndex() {
    INDEX.length = 0;
    document.querySelectorAll(".view").forEach(function (view) {
      var vname = view.dataset.view;
      view.querySelectorAll(".n7-acc").forEach(function (acc) {
        var accId = acc.id;
        var titleEl = acc.querySelector(".n7-acc-title");
        var title = titleEl ? titleEl.textContent.trim() : "";
        INDEX.push({
          view: vname, acc: accId, key: null, title: title,
          meta: "section", text: title + " " + (acc.textContent || "").slice(0, 2500)
        });
        acc.querySelectorAll(".n7-check").forEach(function (c) {
          var lab = c.querySelector(".n7-label");
          var t = lab ? lab.textContent.trim() : "";
          INDEX.push({
            view: vname, acc: accId, key: c.dataset.key, title: t,
            meta: "checklist · " + title, text: t + " " + (c.textContent || "").slice(0, 300)
          });
        });
        acc.querySelectorAll(".n7-tl-step").forEach(function (s) {
          var tEl = s.querySelector(".n7-tl-title");
          var t = tEl ? tEl.textContent.trim() : "";
          INDEX.push({
            view: vname, acc: accId, key: s.dataset.key, title: t,
            meta: "timeline · " + title, text: t + " " + (s.textContent || "").slice(0, 500)
          });
        });
        acc.querySelectorAll(".n7-ach").forEach(function (a) {
          var n = a.querySelector(".n7-ach-name");
          var t = n ? n.textContent.trim() : "";
          INDEX.push({
            view: vname, acc: accId, key: a.dataset.key, title: t,
            meta: "achievement · " + title, text: t + " " + (a.textContent || "").slice(0, 250)
          });
        });
      });
      view.querySelectorAll(".n7-card[data-card]").forEach(function (card) {
        if (card.closest(".n7-acc")) return;
        var tEl = card.querySelector("h4, .equip-name, .mod-name");
        var t = tEl ? tEl.textContent.trim() : "";
        INDEX.push({
          view: vname, acc: null, key: card.dataset.key || null, title: t,
          meta: card.dataset.card || "reference", text: t + " " + (card.textContent || "").slice(0, 600)
        });
      });
    });
  }

  function highlight(text, q) {
    var i = text.toLowerCase().indexOf(q);
    if (i < 0) return esc(text);
    return esc(text.slice(0, i)) + "<b>" + esc(text.slice(i, i + q.length)) + "</b>" + esc(text.slice(i + q.length));
  }

  function onSearchInput() {
    var input = document.getElementById("search-input");
    var sr = document.getElementById("search-results");
    var q = input.value.trim().toLowerCase();
    if (!q) { sr.classList.remove("show"); sr.innerHTML = ""; return; }
    var res = INDEX.filter(function (e) {
      return (e.title + " " + (e.text || "")).toLowerCase().indexOf(q) !== -1;
    }).slice(0, 14);
    if (!res.length) {
      sr.innerHTML = '<div class="search-item"><span class="si-meta">No matches</span></div>';
    } else {
      sr.innerHTML = res.map(function (r) {
        return (
          '<div class="search-item" data-view="' + r.view + '" data-acc="' + (r.acc || "") + '" data-key="' + (r.key || "") + '">' +
          '<div class="si-title">' + highlight(r.title, q) + "</div>" +
          '<div class="si-meta">' + esc(r.meta) + "</div></div>"
        );
      }).join("");
    }
    sr.classList.add("show");
  }

  /* ---------------- events ---------------- */

  function bindUI() {
    document.addEventListener("click", function (e) {
      var t;

      t = e.target.closest(".n7-check");
      if (t) {
        e.preventDefault();
        var p = parseKey(t.dataset.key);
        var now = !N7Store.isChecked(p.list, p.idx);
        N7Store.setChecked(p.list, p.idx, now);
        t.classList.toggle("done", now);
        var inp = t.querySelector("input");
        if (inp) inp.checked = now;
        refresh();
        return;
      }

      t = e.target.closest(".n7-tl-step");
      if (t) {
        var p2 = parseKey(t.dataset.key);
        var now2 = !N7Store.isChecked(p2.list, p2.idx);
        N7Store.setChecked(p2.list, p2.idx, now2);
        t.classList.toggle("done", now2);
        refresh();
        return;
      }

      t = e.target.closest(".plan-btn");
      if (t) {
        var set = t.dataset.set;
        var val = t.dataset.plan;
        if (set === "exp") {
          N7Store.setPref("skillsVeteran", val === "vet");
        } else {
          N7Store.setPref("skillsClassic", val === "classic");
        }
        var inner = document.querySelector("#me1-skills .n7-acc-inner");
        if (inner) inner.innerHTML = skillsView(ME1.skills, N7Store.getPref("skillsVeteran"), N7Store.getPref("skillsClassic", true));
        buildIndex();
        return;
      }

      t = e.target.closest(".n7-ach-toggle");
      if (t) {
        e.preventDefault();
        var pt = parseKey(t.dataset.achkey);
        var on = N7Store.getCount(pt.list, pt.idx) >= 1 ? 0 : 1;
        N7Store.setCount(pt.list, pt.idx, on);
        var inpT = t.querySelector("input");
        if (inpT) inpT.checked = on === 1;
        t.classList.toggle("done", on === 1);
        updateAchRow(t.closest(".n7-ach"));
        refresh();
        return;
      }

      t = e.target.closest(".n7-step");
      if (t) {
        var p3 = parseKey(t.dataset.key);
        var delta = +t.dataset.delta;
        var c = N7Store.getCount(p3.list, p3.idx) + delta;
        if (c < 0) c = 0;
        N7Store.setCount(p3.list, p3.idx, c);
        updateAchRow(t.closest(".n7-ach"));
        refresh();
        return;
      }

      t = e.target.closest(".n7-acc-head");
      if (t) {
        toggleAcc(t.closest(".n7-acc"));
        return;
      }

      t = e.target.closest(".nav-head[data-navgroup]");
      if (t) {
        var grp = t.closest(".nav-group");
        var open = !grp.classList.contains("open");
        grp.classList.toggle("open", open);
        N7Store.setNavOpen(t.dataset.navgroup, open);
        return;
      }

      t = e.target.closest(".nav-sublink[data-go], .nav-link[data-go], .chip[data-go]");
      if (t) {
        e.preventDefault();
        go(t.dataset.go, t.dataset.acc || null, null);
        return;
      }

      t = e.target.closest(".search-item");
      if (t) {
        e.preventDefault();
        go(t.dataset.view, t.dataset.acc || null, t.dataset.key || null);
        return;
      }

      t = e.target.closest("#btn-reset");
      if (t) {
        if (window.confirm("Reset ALL progress? This clears every checklist, counter and open state.")) {
          N7Store.reset();
          window.location.reload();
        }
        return;
      }

      if (!e.target.closest(".searchbox")) hideSearch();
    });

    var si = document.getElementById("search-input");
    si.addEventListener("input", onSearchInput);
    si.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { hideSearch(); si.blur(); }
    });

    document.addEventListener("change", function (e) {
      var inp = e.target.closest(".n7-ach-num");
      if (inp) {
        var pc = parseKey(inp.dataset.achkey);
        var target = +inp.closest(".n7-ach").dataset.target;
        var v = Math.floor(+inp.value);
        if (isNaN(v)) v = 0;
        if (v < 0) v = 0;
        if (v > target) v = target;
        N7Store.setCount(pc.list, pc.idx, v);
        updateAchRow(inp.closest(".n7-ach"));
        refresh();
        return;
      }
    });

    ["equipment", "enemies"].forEach(function (view) {
      var chips = document.getElementById(view + "-chips");
      if (chips) {
        chips.addEventListener("click", function (e) {
          var c = e.target.closest(".chip");
          if (!c) return;
          chips.querySelectorAll(".chip").forEach(function (x) { x.classList.remove("on"); });
          c.classList.add("on");
          renderDbGrid(view, c.dataset.filter);
        });
      }
    });
  }

  function restoreNav() {
    var fresh = !localStorage.getItem("n7codex.state.v1");
    ["me1", "me2", "me3"].forEach(function (g) {
      var head = document.querySelector('[data-navgroup="' + g + '"]');
      if (!head) return;
      var grp = head.closest(".nav-group");
      if (N7Store.isNavOpen(g)) grp.classList.add("open");
      else if (fresh && g === "me1") grp.classList.add("open");
      else grp.classList.remove("open");
    });
  }

  /* ---------------- init ---------------- */

  function setView(name, html) {
    var v = document.querySelector('.view[data-view="' + name + '"]');
    if (v) v.innerHTML = html;
  }

  function init() {
    N7Store.load();
    setView("dashboard", dashboardHTML());
    setView("me1", gameView("Mass Effect 1", "The Beginning", "The foundation of the import chain. Build the Soldier + Barrier tank, lock Liara's romance, and hit every flag that pays off in ME2 and ME3.", ME1_SECTIONS));
    setView("me2", gameView("Mass Effect 2", "The Suicide Mission", "Recruit the full team, resolve every loyalty, upgrade the Normandy, and walk out of the Omega 4 relay with everyone alive and Tali romanced.", ME2_SECTIONS));
    setView("me3", gameView("Mass Effect 3", "The End of the War", "Priority by priority: Rannoch peace, the Tali romance payoff, maximum war assets, and a modded endgame worth the Insanity.", ME3_SECTIONS));
    setView("galaxy", galaxyView());
    setView("equipment", equipView());
    setView("enemies", enemyView());
    setView("mods", modsView());
    renderDbGrid("equipment", "all");
    renderDbGrid("enemies", "all");
    buildIndex();
    restoreNav();
    bindUI();
    refresh();
    go("dashboard");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
