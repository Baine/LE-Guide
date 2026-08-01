/* ============================================================
   N7 Commander Companion — ME1 data
   Tailored to: Insanity · 100% Paragon · Soldier + Barrier ·
   Liara & Tali core squad · Tali romance · MWBC modlist
   ============================================================ */

window.ME1 = {

  profile: [
    { k: "Difficulty", v: "Insanity" },
    { k: "Morality", v: "100% Paragon" },
    { k: "Class", v: "Soldier · Bonus: Barrier" },
    { k: "Core squad", v: "Liara + Tali" },
    { k: "Romance", v: "Liara (ME1) → Tali (ME2/ME3)" },
    { k: "Import chain", v: "ME1 → ME2 → ME3" },
    { k: "Modlist", v: "Milky Way Bar Crawl (LE1–LE3)" }
  ],

  char: {
    title: "Character Creation",
    blocks: [
      { h: "Class — Soldier", body: [
        "Best class for a first Insanity run and the cleanest path to achievement completion. You get heavy weapons (all four weapon types), Adrenaline Rush (slow-mo burst damage) and Immunity (massive damage reduction — your survival button on Insanity).",
        "ME1 power usage achievements can all be earned through your squad (Liara's biotics, Tali's tech), so a weapons-focused Soldier loses nothing."
      ]},
      { h: "Origin — War Hero", body: [
        "Recommendation: Colonist origin + War Hero psych profile. War Hero gives you paragon-flavoured background conversations and an early Morality bonus that helps you hit the 75% Paragon check (Principled) comfortably.",
        "Spacer/Colonist and Sole Survivor/Ruthless are all fine — they only change flavour dialogue and a handful of tiny import flags."
      ]},
      { h: "Bonus power — Barrier", body: [
        "Bonus talents are granted through achievements in LE1 — Barrier Mastery (use Barrier 25 times, Liara's casts count) unlocks it; farm it on a Citadel transit terminal after recruiting her. See Skill Planner for the full budget.",
        "For a Soldier, Barrier stacks with Immunity for a nearly unkillable Shepard on Insanity — the exact strategy this run is built around. Max Immunity before Barrier; Barrier is the later-game insurance."
      ]}
    ],
    tips: [
      "Recruit all squadmates before doing heavy side content — Garrus/Wrex/Tali on the Citadel, Liara at Therum.",
      "Keep Charm maxed. Every 'impossible situation' in this guide is a Charm check you want to pass."
    ]
  },

  skills: {
    intro: "Insanity-first Soldier for the MWBC playthrough. On Insanity you take noticeably more damage and enemies soak more hits, so the build front-loads survivability — Immunity, Shield Boost and your Barrier bonus power, chained by Adrenaline Burst — while Assault Rifles carry the damage. The one exception to 'survivability first' is Charm: it rides the level cap and maxes by level 11, before Feros, so no Paragon dialogue option is ever locked. Below are all 12 talents a Soldier can actually reach, with the exact ranks that unlock each ability.",
    budget: {
      title: "Point budget — 100 points, no respecs",
      shared: [
        "Same rules in either mode: no respecs, and a talent can't exceed rank = level + 1 until level 11 (max 12 available), so early levels force you to spread points.",
        "MWBC's XP Rescale mod (Flux Fizz batch) is what makes reaching the cap in a single playthrough possible — without it LE1 simply doesn't award enough XP.",
        "Your bonus talent (Barrier): in LE1 power talents unlock via their achievements. Barrier Mastery needs 25 Barrier casts and Liara's casts count — farm it on a Citadel transit terminal once she's recruited. If your run can only assign it at character creation or on New Game+, treat it as a bonus: the core plan below stands without it."
      ],
      modes: {
        classic: {
          label: "Classic + XP Rescale — MWBC recommended, so the plan defaults to it",
          body: [
            "Shepard earns the full 100 talent points by reaching level 60 on Classic scaling — 3 points per level (1–5), 2 per level (6–35), 1 per level (36–60). The late game is slow (one point per level after 35), so the phases below stretch to 60."
          ]
        },
        legendary: {
          label: "Legendary scaling (LE default)",
          body: [
            "Shepard earns the same 100 talent points by level 30 on Legendary scaling — roughly double points per level, so talents max sooner in real terms. Same total, just a shorter level track."
          ]
        }
      }
    },
    list: [
      { name: "Fitness", tier: "S", target: "12", unlock: "Unlocks at Assault Training rank 5 · Immunity at rank 4", why: "Master Immunity (rank 12): 80% damage reduction for 20s on a 30s cooldown, plus +30% max health. Your Insanity survival button." },
      { name: "Assault Training", tier: "S", target: "12", unlock: "Adrenaline Burst at rank 3 · Advanced at 8 · Master at 12", why: "+9% global weapon damage, and Master Adrenaline Burst (45s cooldown) resets every other power — how you keep Immunity, Shield Boost and Overkill chained." },
      { name: "Assault Rifles", tier: "S", target: "12", unlock: "Overkill at rank 1 · Advanced at 8 · Master at 12", why: "+20% AR damage and Master Overkill (60% less heat). The HMWA's damage engine (see Equipment)." },
      { name: "Charm", tier: "S", target: "12", unlock: "Ranks 1–12, gated by Paragon points and Spectre status", why: "Non-negotiable for 100% Paragon — every 'impossible situation' in this guide is a Charm check, and missing one is the only thing that can derail the run. Max it first: dialogue options unlock against your Paragon score + Charm rank, the rank cap clears at level 11, and Feros' Jeong check needs 12 Charm. Rank 12 also gives 8% off every merchant." },
      { name: "Combat Armor", tier: "A", target: "7", unlock: "Shield Boost at rank 3 · heavy armor at rank 7", why: "Rank 7 unlocks heavy armor — the biggest single durability spike on Insanity — and Advanced Shield Boost (rank 8) restores 40% shields/sec if you can spare 5 more points." },
      { name: "Soldier (class talent)", tier: "A", target: "6", unlock: "Ranks 1–6; converts to Commando or Shock Trooper (7–12) after UNC: Rogue VI on Luna", why: "+health and constant regen. After Luna it converts to your advanced class — this guide picks Commando (+21% weapon damage, −25% Immunity cooldown) over Shock Trooper, see Advanced Class below. Points carry over through the conversion." },
      { name: "Barrier (bonus talent)", tier: "B", target: "12", unlock: "Barrier at rank 1 · Advanced at 7 · Master at 12", why: "A 400-absorb shield that stacks with Immunity for 'do not die' windows — the standard build's endgame cap. Rank 1 covers most of the game; push it to 7 (700 absorb) once the S-tier is done, then Master (1000 absorb) in the final phase." },
      { name: "Pistols", tier: "B", target: "3", unlock: "Marksman at rank 3", why: "Gives a burst-accuracy tool and (at rank 4) unlocks Shotguns if you ever want them. Cheap, optional." },
      { name: "First Aid", tier: "B", target: "1", unlock: "Unlocks at Combat Armor rank 6 · ability at rank 1", why: "One rank is a cheap medi-gel panic heal. On Insanity you tank rather than heal, so no more than 1." },
      { name: "Shotguns", tier: "C", target: "0", unlock: "Unlocks at Pistols rank 4 · Carnage at rank 4", why: "Skip — this build is assault-rifle focused, every point here is a point away from survivability." },
      { name: "Sniper Rifles", tier: "C", target: "0", unlock: "Unlocks at Assault Rifles rank 7 · Assassination at rank 3", why: "Skip — the HMWA covers ranged work and Liara/Tali handle everything else." },
      { name: "Intimidate", tier: "C", target: "0", unlock: "Renegade mirror of Charm", why: "Skip — 100% Paragon means Charm, never Intimidate." }
    ],
    phases: [
      { lvl: "1–6", lvlClassic: "1–12", focus: "Survival kit + Charm maxed", note: "Assault Training 5 (unlocks Fitness), Fitness 4 (Immunity), Combat Armor 3 (Shield Boost) — the Insanity kit. Charm rides the level cap beside it: pump it to rank = level + 1 every chance you get, so it lands at 12 the moment the cap clears at level 11, before Feros. Assign Barrier when it unlocks." },
      { lvl: "7–14", lvlClassic: "13–30", focus: "Heavy armor + AR damage", note: "Combat Armor → 7 (heavy armor), Assault Rifles → 12 (Master Overkill). Assault Training → 12 (Master Adrenaline Burst) and Fitness → 12 (Master Immunity) finish the tank. Charm is already maxed from phase 1 — no story check can gate you through Noveria or Virmire." },
      { lvl: "15–22", lvlClassic: "31–45", focus: "Commando online", note: "Soldier → 6, then complete UNC: Rogue VI on Luna and pick Commando (recommended — see Advanced Class) or Shock Trooper; push it to 12. Spectre Training → 12 (Unity + the late dump) as soon as it's available." },
      { lvl: "23–30", lvlClassic: "46–60", focus: "Max the Paragon build", note: "Barrier → 12, then Pistols 3 (Marksman) and First Aid 1 for polish. Only Shotguns, Snipers and Intimidate stay at 0." }
    ],
    spec: {
      title: "Advanced class (UNC: Rogue VI, Luna) — pick Commando",
      pick: "Commando",
      body: [
        "Your advanced class is a one-time choice made after completing the advanced-training mission UNC: Rogue VI on Luna. For this Insanity tank build, pick Commando.",
        "Why Commando: the build already stacks plenty of defense — Master Immunity, Barrier, heavy armor, Shield Boost and maxed Fitness — so Shock Trooper's extra health and damage protection give diminishing returns. Insanity fights drag on because enemies soak damage, and +21% all-weapon damage from a maxed Commando tree (feeding the HMWA) is what actually ends them.",
        "You give up nothing tank-wise: both advanced classes cut Immunity's cooldown by 25% at rank 9, and that Immunity rotation is where this build lives. Commando just does it while making you hit harder.",
        "Fallback — Shock Trooper: pick it only if you want the absolute immortal extreme (+14% health, +16% damage protection, and at rank 12 a −25% Adrenaline Burst cooldown that super-charges the chain). A fully viable pure-tank spec; Commando is the smarter all-rounder for this plan."
      ]
    },
    extra: "One more talent: Spectre Training appears after your Spectre induction on the Citadel. It grants Unity (squad revive) plus +health, +accuracy and stronger attacks/powers per rank — a perfect dump once the S-tier is done.",
    tips: [
      "Chain, don't stack: pop Immunity, Adrenaline Burst to refresh it, Shield Boost between, Barrier when things get spicy. With Master Adrenaline Burst something is always up.",
      "Turn off Auto-Level-Up in the options — the game's auto-assign will waste your plan.",
      "No respecs: points lock in when you close the Squad menu, and early ranks are capped at level + 1 — spread early (this plan does anyway), max late.",
      "Insanity tip: enemies hit harder and take longer to kill — outlast them with the Immunity rotation and let Liara strip defenses while you hold the line."
    ],
    veteran: {
      note: "Veteran variant — you've cleared Insanity (and the whole ME1→ME2→ME3 import chain) with vanilla LE before, so this plan drops the training wheels. Same Soldier class, same 12 talents, but sequenced damage-first.",
      intro: "Veteran Insanity Soldier for the same MWBC run. You already know how to survive, so the build stops playing it safe and plays fast: Overkill runs constantly, Adrenaline Burst turns it into burst windows, and Immunity is a panic button instead of a default state. Charm still rides the level cap to 12 by level 11 — on a 100% Paragon run there's no excuse for ever being short of a dialogue option. Because this character carries into ME2 and ME3, everything below also assumes you keep the Soldier class for all three games.",
      list: [
        { name: "Assault Rifles", tier: "S", target: "12", unlock: "Overkill at rank 1 · Advanced at 8 · Master at 12", why: "THE veteran first max. Overkill is live from character creation and stays up all game with the HMWA; Master Overkill (60% less heat) plus +20% AR damage ends Insanity fights fast and feeds the kill-count achievements while it does." },
        { name: "Fitness", tier: "S", target: "12", unlock: "Unlocks at Assault Training rank 5 · Immunity at rank 4", why: "Still the best skill on Insanity. Take Immunity at rank 4 as your panic button early, but delay Master Immunity (rank 12) until the offense engine is done — the phases say exactly when." },
        { name: "Assault Training", tier: "S", target: "12", unlock: "Adrenaline Burst at rank 3 · Advanced at 8 · Master at 12", why: "The cooldown engine. Master Adrenaline Burst (45s) is your burst trigger: Overkill → Adrenaline Burst → Overkill again, with Immunity refreshed on demand." },
        { name: "Charm", tier: "S", target: "12", unlock: "Ranks 1–12, gated by Paragon points and Spectre status", why: "Non-negotiable AND maxed first on a veteran run — the rank cap clears at level 11 and Feros' Jeong check wants 12 Charm, so don't park it in the endgame. Rank 12 still gives 8% off every merchant." },
        { name: "Soldier (class talent)", tier: "A", target: "6", unlock: "Ranks 1–6; converts to Commando or Shock Trooper (7–12) after UNC: Rogue VI on Luna", why: "Same breakpoint. After Luna it converts to your advanced class — Commando, without hesitation on a veteran run (see Advanced Class). Points carry over." },
        { name: "Combat Armor", tier: "B", target: "3", unlock: "Shield Boost at rank 3", why: "Veteran downgrade: Shield Boost at 3 covers 'shields wiped' moments and you stop there — no heavy armor, no First Aid (that's locked behind rank 6). The DR crutch is for first-timers; revisit only if one specific fight repeatedly ends you." },
        { name: "Barrier (bonus talent)", tier: "B", target: "1", unlock: "Barrier at rank 1", why: "Veteran downgrade: rank 1 feeds the Barrier Mastery achievement, and nothing more is needed. If you want the shield back in ME2, it returns as a bonus power via Jacob's loyalty mission — no need to over-invest here." },
        { name: "Pistols", tier: "B", target: "3", unlock: "Marksman at rank 3", why: "Cheap burst-accuracy tool for when Overkill is between cooldowns. Keep." },
        { name: "First Aid", tier: "C", target: "0", unlock: "Unlocks at Combat Armor rank 6 · ability at rank 1", why: "Skip — it's locked behind Combat Armor 6, which this plan deliberately stops short of. You don't need a medi-gel heal on a veteran run." },
        { name: "Shotguns", tier: "C", target: "0", unlock: "Unlocks at Pistols rank 4 · Carnage at rank 4", why: "Skip — assault-rifle build, and Carnage isn't worth the unlock chain." },
        { name: "Sniper Rifles", tier: "C", target: "0", unlock: "Unlocks at Assault Rifles rank 7 · Assassination at rank 3", why: "Skip — the HMWA covers ranged work." },
        { name: "Intimidate", tier: "C", target: "0", unlock: "Renegade mirror of Charm", why: "Skip — 100% Paragon means Charm, never Intimidate." }
      ],
      phases: [
        { lvl: "1–6", lvlClassic: "1–12", focus: "Overkill online", note: "AR 1 (Overkill) out of the gate, then Assault Training 5 (unlocks Fitness, Adrenaline Burst at 3) and Fitness 4 (Immunity). Combat Armor 3 (Shield Boost) whenever convenient. Charm rides the level cap beside all of it — 12 by level 11, so Jeong's 12-Charm check on Feros never gates you. You clear trash at speed one, where the standard plan is still assembling its survival kit." },
        { lvl: "7–14", lvlClassic: "13–30", focus: "Master the damage", note: "Assault Rifles → 12 (Master Overkill) — the core damage state. Assault Training → 8 (Advanced Adrenaline Burst). Charm is already maxed from phase 1 — no dialogue option can slip away through Noveria or Virmire." },
        { lvl: "15–22", lvlClassic: "31–45", focus: "Cooldown engine + Commando", note: "Assault Training → 12 (Master Adrenaline Burst). Soldier → 6, then UNC: Rogue VI on Luna → Commando → 12. Fitness → 12 (Master Immunity) — the panic button at full power, now that offense is set." },
        { lvl: "23–30", lvlClassic: "46–60", focus: "Max the Paragon build", note: "Spectre Training → 12, Pistols 3 (Marksman) and Barrier 1 (achievement) for polish — Charm is already maxed from phase 1. Shotguns, Snipers, Intimidate and First Aid (locked behind Combat Armor 6) all stay at 0." }
      ],
      spec: {
        title: "Advanced class (UNC: Rogue VI, Luna) — pick Commando",
        pick: "Commando",
        body: [
          "Not a contest on a veteran run: Commando. Shock Trooper's +14% health and +16% damage protection are a buffer for players who still get caught out — you don't.",
          "Commando's +21% all-weapon damage feeds the HMWA under constant Overkill and ends fights sooner, and its −25% Immunity cooldown at rank 9 keeps the panic button every bit as available as Shock Trooper's.",
          "Trilogy class — keep Soldier: the import chain lets you stay Soldier into ME2 and ME3 (you may get the chance to re-pick the class at import — ignore it). ME2's Adrenaline Rush is the same slow-motion burst this plan was built around; ME2/ME3's ammo powers plus Concussive Shot carry the weapon damage; and if you want your old safety blanket back, Barrier returns as a ME2 bonus power — unlock it via Jacob's loyalty mission ('The Gift of Greatness') and equip it at Mordin's research terminal. The muscle memory transfers one-for-one."
        ]
      },
      carry: [
        "Class — Soldier in all three games: imports lock your class (you may be offered a re-pick at import; don't take it). Nothing about this ME1 build needs unlearning in ME2 or ME3.",
        "ME1 → ME2: Adrenaline Rush replaces the Overkill + Adrenaline Burst chain; Disruptor/Incendiary/Cryo ammo plus Concussive Shot replace the raw weapon talent points; Barrier comes back as a bonus power via Jacob's loyalty mission ('The Gift of Greatness'), equipped through Advanced Training at Mordin's research terminal.",
        "ME2 → ME3: the same Soldier kit carries (Adrenaline Rush, ammo powers, Concussive Shot) with Frag Grenade added in ME3. The veteran ME1 plan is effectively a head start on the way the class plays in the later games.",
        "Payoff: killing faster feeds the kill-count and power achievements while it feeds the run — the veteran plan isn't just quicker, it's the completionist path too."
      ]
    }
  },

  squads: [
    {
      id: "liara", ico: "L", cls: "bio squad-ava",
      name: "Liara T'Soni", spec: "Adept · Bastion",
      role: "Crowd control / biotic damage",
      powers: ["Singularity", "Lift", "Warp", "Barrier", "Stasis"],
      priority: "Singularity → Lift → Warp → Barrier → Stasis",
      behavior: "Aggression 20% · Powers: Active · Range: Long",
      tactics: "Singularity every clustered group, Lift anything beefy, Warp to strip armor (Krogan, Asari) and finish armoured bosses. Stasis locks down single dangerous targets. She is the reason enemies barely shoot back.",
      use: "Core squadmate #1 — everywhere, always."
    },
    {
      id: "tali", ico: "T", cls: "bio squad-tali",
      name: "Tali'Zorah", spec: "Quarian · Engineer",
      role: "Tech / synth counter / locks",
      powers: ["Electronics", "Decryption", "AI Hacking", "Sabotage", "Damping Field"],
      priority: "Electronics → Decryption → AI Hacking → Sabotage",
      behavior: "Aggression 20% · Powers: Active · Range: Medium",
      tactics: "She is your Geth solution and your door-opener. Max Electronics + Decryption for all locks/containers (they also boost shield cooldowns). AI Hacking turns Geth against each other AND feeds the AI Hacking Specialist achievement. Sabotage softens any heavy synthetic.",
      use: "Core squadmate #2 — bring on every Geth planet."
    },
    {
      id: "garrus", ico: "G", cls: "bio squad-gar",
      name: "Garrus Vakarian", spec: "Turian · Sniper/Tech",
      role: "Sniper / tech support",
      powers: ["Electronics", "Decryption", "Overload", "Damping Field", "Sniper Rifles"],
      priority: "Electronics → Decryption → Overload",
      behavior: "Aggression 40% · Powers: Semi-active · Range: Long",
      tactics: "Rotation pick for Turian Ally (5 missions) and for sniping when Tali needs a break. His Overload helps shields. Fine as your second on non-Geth missions.",
      use: "Rotation for Ally achievement + sniper situations."
    },
    {
      id: "wrex", ico: "W", cls: "bio squad-wrex",
      name: "Urdnot Wrex", spec: "Krogan · Battlemaster",
      role: "Frontline tank / AoE",
      powers: ["Carnage", "Immunity", "Barrier", "Warp", "Throw"],
      priority: "Carnage → Immunity → Warp",
      behavior: "Aggression 70% · Powers: Aggressive · Range: Short",
      tactics: "Aggro magnet. Carnage wipes groups of husks/rachni, Immunity keeps him alive. IMPORTANT: complete his Family Armor ally mission before Virmire so you don't have to rely on the Paragon check to keep him alive.",
      use: "Krogan Ally achievement + Virmire (must be alive)."
    },
    {
      id: "ashley", ico: "A", cls: "bio squad-ash",
      name: "Ashley Williams", spec: "Human · Soldier",
      role: "Gun tank",
      powers: ["Assault Rifles", "Combat Armor", "First Aid", "Immunity"],
      priority: "Combat Armor → Assault Rifles → Immunity",
      behavior: "Aggression 60% · Powers: Passive · Range: Medium",
      tactics: "Rotate her in for the Soldier Ally achievement (5 missions). She holds up fine on Insanity but offers less CC than Liara/Tali.",
      use: "Achievement rotation (Soldier Ally)."
    },
    {
      id: "kaidan", ico: "K", cls: "bio squad-ka",
      name: "Kaidan Alenko", spec: "Human · Sentinel",
      role: "Biotic/tech hybrid",
      powers: ["Barrier", "Lift", "Neural Shock", "Overload", "Warp"],
      priority: "Barrier → Lift → Overload",
      behavior: "Aggression 30% · Powers: Active · Range: Long",
      tactics: "The only source of Neural Shock (achievement) and a spare Overload. Rotate for Sentinel Ally (5 missions). Not your core, but cheap achievement value.",
      use: "Achievement rotation (Sentinel Ally + Neural Shock)."
    }
  ],

  missionOrder: [
    {
      name: "1. Citadel — Expose Saren",
      lvl: "2+", squad: ["Garrus", "Tali", "Wrex"],
      why: "Recruit Garrus, Wrex and Tali immediately, buy early upgrades, and sweep the Citadel side quests (Conrad, Dr. Michel, the Consort, the reporter) while you're here. Kick off achievement grinding with the Chora's Den/Keeper fodder.",
      enemies: ["Krogan", "Husks", "Mercenaries"],
      loot: ["Early gear + Spectre path opens"],
      choices: ["Paragon: back Tali's innocence", "Save the Council later — that's post-Feros"],
      flags: ["Conrad Verner start", "Dr. Michel start", "Khalisah al-Jilani interview"],
      ach: ["Spectre Inductee", "Distinguished Service Medal"]
    },
    {
      name: "2. Therum — Search and Rescue",
      lvl: "5–8", squad: ["Wrex", "Garrus"],
      why: "Rescue Liara first. She is your core CC and you need the romance window open (leave Therum late and she's damaged + un-romanceable). This is the last squadmate recruitment.",
      enemies: ["Geth", "Geth Colossus", "Krogan"],
      loot: ["Liara (squadmate)", "Colossus gear drops"],
      choices: ["Paragon: reassure Liara, stay friendly"],
      flags: ["Liara recruited"],
      ach: ["Search and Rescue"]
    },
    {
      name: "3. UNC wave 1 — level up",
      lvl: "9–12", squad: ["Liara", "Tali"],
      why: "Sweep early UNC missions (Geth Incursions, Missing Marines, etc.) between story worlds. This banks levels, credits and the Lift/AI Hacking counts while the planet loot is still easy.",
      enemies: ["Geth", "Mercs", "Rachni"],
      loot: ["Credits + salvage to sell"],
      choices: [],
      flags: [],
      ach: ["Medal of Exploration I", "Lift Mastery (start)", "AI Hacking Specialist (start)"]
    },
    {
      name: "4. Feros — Geth Attack & The Thorian",
      lvl: "12–15", squad: ["Tali", "Liara"],
      why: "Geth-heavy — Tali shines. Do the colonists' water/power/food, shut down the geth communicator, and refuse the ExoGeni deal to save the colonists (import flag). The Jeong charm check wants high Charm — if you're short, do Noveria first.",
      enemies: ["Geth", "Thorian Creepers", "Thorian"],
      loot: ["Hossel's terminal data"],
      choices: ["Paragon: save the colonists / refuse ExoGeni", "Paragon: talk down Jeong (12 Charm)"],
      flags: ["Colonists saved", "Shiala spared (optional)"],
      ach: ["Medal of Heroism"]
    },
    {
      name: "5. Noveria — Matriarch Benezia",
      lvl: "15–18", squad: ["Liara", "Wrex"],
      why: "Bring Liara (her mother!) and Wrex (unique dialogue). Paragon: spare the Rachni Queen (huge ME3 consequence). 6 Charm resolves everything; Noveria is a paragon point goldmine that makes every later check easier.",
      enemies: ["Rachni", "Rachni Queen", "Asari Commandos", "Benezia"],
      loot: ["Rachni tech", "Snowblind/experimental gear"],
      choices: ["Paragon: spare the Rachni Queen", "Gianna: cooperate"],
      flags: ["Rachni Queen spared", "Benezia dealt with"],
      ach: ["Honorarium of Corporate Service"]
    },
    {
      name: "6. More UNC + Ally missions",
      lvl: "18–24", squad: ["Rotate for Ally achievements"],
      why: "Finish UNC combat/exploration and every ally mission — especially Wrex: Family Armor (needed for a safe Virmire). This is the grind phase: weapons, credits, Lift/AI Hacking farming, and your 6×5 Ally achievement rotations.",
      enemies: ["Everything"],
      loot: ["Colossus tier gear", "Rare mods"],
      choices: [],
      flags: ["Wrex: Family Armor done", "All ally missions done"],
      ach: ["All Ally achievements", "Completionist", "Archivist"]
    },
    {
      name: "7. Virmire — Saren's Plan",
      lvl: "24–28", squad: ["Liara", "Wrex"],
      why: "The point of no return. Wrex stays alive if Family Armor is done OR you pass the Paragon check (roughly 80% Paragon) — both is safest. Then the Kaidan/Ashley choice: keep one alive for ME2/ME3 (either is fine for a Tali romance run).",
      enemies: ["Geth", "Krogan", "Saren (fight)"],
      loot: ["Kirrahe's support (optional)", "High-tier drops"],
      choices: ["Paragon: calm Wrex", "Virmire survivor: Kaidan or Ashley (pick one)"],
      flags: ["Wrex alive", "Virmire survivor = ?"],
      ach: ["Council Legion of Merit", "Charismatic (if using Charm here)"]
    },
    {
      name: "8. Pinnacle Station",
      lvl: "28+", squad: ["Liara", "Tali"],
      why: "Play AFTER Virmire (per your MWBC note). Run the combat sims for gold medals — the apartment unlocks and it's superb XP + credits for your Insanity loadout. Thanks to the mod, this DLC is restored in LE1.",
      enemies: ["Simulation enemies"],
      loot: ["Pinnacle apartment", "Credits + gear"],
      choices: [],
      flags: ["Pinnacle apartment unlocked"],
      ach: ["Combat sim completions"]
    },
    {
      name: "9. Bring Down the Sky",
      lvl: "30+ (higher = better)", squad: ["Liara", "Tali"],
      why: "Save for high level — the reward (Savant X omni-tool / Colossus X) scales with your level and is a big endgame upgrade. Paragon: spare Balak (he shows up in ME3 as a war asset). Don't forget the three missing engineers.",
      enemies: ["Batarian terrorists", "Geth"],
      loot: ["Savant X / Colossus X (level-scaled)"],
      choices: ["Paragon: spare Balak"],
      flags: ["BDTS complete", "Balak alive"],
      ach: ["Colonial Savior"]
    },
    {
      name: "10. Ilos — The Conduit",
      lvl: "35+", squad: ["Liara", "Tali"],
      why: "Final mission. Before you go: finish every side quest, confirm your import checklist below, and lock the romance. After Ilos it's over — then import into ME2.",
      enemies: ["Geth", "Saren (final)", "Rachni (Chorban's)…"],
      loot: ["Final loot before import"],
      choices: ["Lock romance before leaving"],
      flags: [],
      ach: ["Meritorious Service Medal", "Medal of Honor"]
    }
  ],

  sideQuests: {
    note: "Check these off as you go. Anything with a ★ carries forward into ME2/ME3.",
    groups: [
      {
        title: "Citadel side quests", note: "Do these while you're still on the Citadel early, and revisit after each story planet for new triggers.",
        items: [
          { label: "Citadel: The Fan — Conrad Verner ★", note: "All three meetings; finish nicely (Paragon). Conrad returns in ME3." },
          { label: "Citadel: Doctor Michel ★", note: "Help Dr. Michel with the medical supplies (Paragon). She returns in ME3." },
          { label: "Citadel: The Consort", note: "Complete Sha'ira's request; Paragon resolution. Talitha's fate flags ME3." },
          { label: "Citadel: The Interview — al-Jilani ★", note: "Khalisah al-Jilani appears in ME2/ME3. Paragon: keep your cool." },
          { label: "Citadel: Harkin", note: "Informant errand for Garrus." },
          { label: "Citadel: Fist ★", note: "Down with Fist — after the attack at Chora's Den." },
          { label: "Citadel: Scan the Keepers", note: "Presidium keepers scan (ties into the Archivist codex grind)." },
          { label: "Citadel: Asari Diplomat", note: "Armali office side errand." }
        ]
      },
      {
        title: "Ally missions", note: "Required for the six Ally achievements (5 missions each with that squadmate) and critical flags. Wrex's is mandatory-before-Virmire.",
        items: [
          { label: "Wrex: Family Armor ★", note: "MANDATORY before Virmire — makes keeping Wrex alive trivial." },
          { label: "Liara: The Prothean Sphere", note: "Citadel. Also advances the Liara romance." },
          { label: "Garrus: Family Matter", note: "Citadel — the corrupted C-Sec investigation." },
          { label: "Tali: Geth investigation", note: "Citadel — the Geth data mystery." },
          { label: "Kaidan's ally mission", note: "Citadel. Also feeds Sentinel Ally." },
          { label: "Ashley's ally mission", note: "Citadel. Also feeds Soldier Ally." }
        ]
      },
      {
        title: "UNC — combat & investigation", note: "These unlock after story planets. Kill-count farming happens here (Lift/AI Hacking/weapons).",
        items: [
          { label: "UNC: Rogue VI ★", note: "Cerberus lab VI — ties into EDI in ME2/ME3. Don't skip." },
          { label: "UNC: Cerberus ★", note: "Citadel — the Cerberus angle that pays off in ME2." },
          { label: "UNC: Besieged Base", note: "Hades Gamma / Cacus / Chohe — needs 80% Paragon (you'll have it)." },
          { label: "UNC: Hostage", note: "Hades Gamma / Farinata (MSV Ontario) — timed, save first." },
          { label: "UNC: Espionage Probe", note: "Voyager / Amazon / Agebinium." },
          { label: "UNC: Geth Incursions", note: "Hunt the Geth strongpoints." },
          { label: "UNC: Missing Marines", note: "Multiple locations." },
          { label: "UNC: Missing Survey Team", note: "Find the survey team." },
          { label: "UNC: Lost Freighter", note: "Board the derelict." },
          { label: "UNC: ExoGeni Facility", note: "Charted Worlds will mark the entrance." },
          { label: "UNC: Colony of the Dead", note: "Rachni-infested colony." },
          { label: "UNC: Dead Scientists", note: "The science lab mystery." },
          { label: "UNC: Hostile Takeover", note: "Citadel — weapons dealer sting." },
          { label: "UNC: Asari Diplomacy", note: "Citadel — Serrice Council matter." },
          { label: "UNC: Privateers", note: "Pirate freighter." },
          { label: "UNC: Distress Call", note: "Answer the signal." },
          { label: "UNC: Hades' Dogs", note: "Bounty mission." },
          { label: "UNC: Major Kyle", note: "The merc commander." },
          { label: "UNC: Listening Post Alpha", note: "Salarian listening post." },
          { label: "UNC: Predator", note: "Elcor poet escort." },
          { label: "UNC: Missing Scientists", note: "Cerberus cover-up." },
          { label: "UNC: Smuggling", note: "Citadel — smuggler sting." },
          { label: "UNC: Theta", note: "Borealis cluster oddity." }
        ]
      },
      {
        title: "UNC — exploration & surveys", note: "These are the 'drive the Mako' missions. Charted Worlds mod marks everything on the map.",
        items: [
          { label: "UNC: Valuable Minerals", note: "Survey & mine." },
          { label: "UNC: Strange Signals", note: "Chase the pings." },
          { label: "UNC: Rogue Geth", note: "Geth rover fight." },
          { label: "UNC: Lost Module", note: "Maroon Sea." },
          { label: "UNC: Geth in the Attic", note: "Geth base — great AI Hacking farm." },
          { label: "UNC: Medallion", note: "Nepheron." },
          { label: "UNC: Prothean Ruins", note: "Eletania — the Prothean sphere." },
          { label: "UNC: Mysterious Signal", note: "Follow the transmission." },
          { label: "UNC: Missing Person", note: "Find the miner." },
          { label: "UNC: Negotiation", note: "Charter negotiation." },
          { label: "UNC: Moon Survey", note: "Nepheron." },
          { label: "Survey: Vargras / Jartar / Trebin", note: "Map completion fodder." }
        ]
      }
    ]
  },

  pinnacle: {
    note: "Restored by the MWBC 'Pinnacle Station DLC' mod (Mgamerz). Play it AFTER Virmire. Combat sims scale — gold medals on every scenario unlock the apartment (which the mod makes usable). Bring Liara + Tali and rotate for ally counts.",
    items: [
      { label: "Complete Vindicators (Gold)", note: "Hunt the target enemies." },
      { label: "Complete Exhumer (Gold)", note: "Defend/search the sim." },
      { label: "Complete Sentinel (Gold)", note: "Survive the waves." },
      { label: "Earn the Pinnacle apartment ★", note: "Big import-visible reward." },
      { label: "Ahern's respect", note: "Flavour + dialogue." }
    ]
  },

  bdts: {
    note: "Bring Down the Sky (restored in LE1). Save it until you're high level so the end reward (Savant X omni-tool or Colossus X armor) scales. Rescue all three missing engineers. Paragon playthrough: spare Balak at the end — he becomes a war asset in ME3.",
    items: [
      { label: "Rescue all three missing engineers", note: "Scattered on the asteroid." },
      { label: "Free the hostages in the bunkers", note: "Check every room." },
      { label: "Stop the asteroid (don't destroy the reactor early)", note: "Beat the timer properly." },
      { label: "Paragon: spare Balak ★", note: "ME3 consequence — Balak helps the war effort." },
      { label: "Collect the Savant X / Colossus X reward", note: "Level-scaled — do this late." }
    ]
  },

  romance: {
    note: "Tali is NOT romanceable in ME1. For a Tali playthrough there are two clean paths:",
    options: [
      { name: "Option A — Liara in ME1 (recommended)", tag: "for Paramour III + story", desc: "Romance Liara in ME1 (lock it before Ilos). In ME2 you pivot to Tali, and in ME3 you politely end things with Liara at the right conversation. This unlocks the trilogy-wide Paramour III achievement (a romance in all three games)." },
      { name: "Option B — No ME1 romance", tag: "lore-pure Tali", desc: "Skip romance entirely in ME1 (or keep Liara strictly friendly). Slightly more 'clean' narratively, but you miss Paramour I for ME1 and the trilogy achievement requires more work later." }
    ],
    steps: [
      "Recruit Liara at Therum and take her on Noveria (mother/daughter arc) — best romance pacing.",
      "Keep choosing Paragon/friendly dialogue; the lock-in conversation happens before Ilos (after Virmire / post-Pinnacle is typical).",
      "Do NOT lock in with anyone else if you picked Option A, and complete her ally mission."
    ],
    taliNote: "ME2 is where the Tali romance actually begins — see the ME2 section for the full path."
  },

  paragon: [
    { label: "Calm Wrex on Virmire", where: "Virmire", why: "Keeps Wrex alive → huge ME2/ME3 payoff. (Family Armor + Paragon check = guaranteed.)" },
    { label: "Spare the Rachni Queen", where: "Noveria", why: "ME3 war asset + the Rachni decision. Paragon canonical." },
    { label: "Save the Council", where: "Citadel (post-Feros)", why: "Council survives → ME3 council support + Anderson as Councilor (best path)." },
    { label: "Anderson, not Udina", where: "Citadel", why: "Udina as Councilor poisons ME3's Citadel coup. Anderson is the Paragon choice." },
    { label: "Save the Feros colonists", where: "Feros", why: "Refuse the ExoGeni payoff; complete colony tasks. Import flag." },
    { label: "Spare Balak", where: "Bring Down the Sky", why: "ME3 war asset; Paragon consistency." },
    { label: "Help Dr. Michel & Conrad", where: "Citadel", why: "Both pay off in ME3 with cameos + assets." },
    { label: "Keep the Geth data (Tali)", where: "Citadel", why: "Trust Tali; feeds her arc in ME2." },
    { label: "First Aid the colonists / free Talitha", where: "Citadel / Feros", why: "Small flags; Paragon flavour." }
  ],

  achievements: {
    note: "LE reworked ME1 achievements: weapon-kill (150) and class-completion achievements are GONE, so full achievement completion is achievable in this single Insanity run. One-off achievements are toggles; counted ones use the +/− buttons or type a value straight into the box.",
    groups: [
      {
        title: "Trilogy-wide", note: "Tracked across all three games.",
        items: [
          { name: "Insanity I", desc: "Complete ME1/2 or 3 on Insanity", target: 1, note: "This run's whole premise — 1 game done here." },
          { name: "Insanity II", desc: "Two games on Insanity", target: 1, note: "Completes when ME2 is done." },
          { name: "Insanity III", desc: "All three games on Insanity", target: 1, note: "Completes after ME3." },
          { name: "Paramour I", desc: "Romance in any game", target: 1, note: "Lock Liara's ME1 romance." },
          { name: "Paramour II", desc: "Romance in two games", target: 1, note: "Liara (ME1) + Tali (ME2)." },
          { name: "Paramour III", desc: "Romance in all three games", target: 1, note: "ME1 Liara + ME2/ME3 Tali = all three." },
          { name: "Long Service Medal", desc: "Finish all three with the same character", target: 1, note: "Auto via the import chain." },
          { name: "Recruit", desc: "250 kills", target: 250, note: "Automatic early on." },
          { name: "Soldier", desc: "1,000 kills", target: 1000, note: "Comes naturally on Insanity." },
          { name: "Veteran", desc: "2,000 kills", target: 2000, note: "By the end of the trilogy." },
          { name: "Bruiser", desc: "100 melee kills", target: 100, note: "Melee early enemies (husks) deliberately." }
        ]
      },
      {
        title: "ME1 · Gameplay",
        items: [
          { name: "Medal of Honor", desc: "Complete the game on any difficulty", target: 1, note: "Auto at Ilos." },
          { name: "Completionist", desc: "Complete the majority of the game", target: 1, note: "Do all main + side quests." },
          { name: "Soldier Ally", desc: "5 missions with Ashley", target: 5, note: "Rotate her in during UNC grind." },
          { name: "Sentinel Ally", desc: "5 missions with Kaidan", target: 5, note: "Rotate Kaidan in." },
          { name: "Krogan Ally", desc: "5 missions with Wrex", target: 5, note: "Wrex is a natural pick on Virmire." },
          { name: "Turian Ally", desc: "5 missions with Garrus", target: 5, note: "Rotate Garrus in." },
          { name: "Quarian Ally", desc: "5 missions with Tali", target: 5, note: "Core squad — auto." },
          { name: "Asari Ally", desc: "5 missions with Liara", target: 5, note: "Core squad — auto." },
          { name: "Principled", desc: "75% of total Paragon or Renegade", target: 1, note: "Trivially met on this run." },
          { name: "Charismatic", desc: "Use Charm/Intimidate on an impossible situation", target: 1, note: "Wrex on Virmire or Jeong on Feros." }
        ]
      },
      {
        title: "ME1 · Combat", note: "Squad power usage counts — let Liara/Tali do the work.",
        items: [
          { name: "Lift Mastery", desc: "Use biotic Lift 25 times", target: 25, note: "Liara spams Lift; farm soft targets (rachni workers, mercs)." },
          { name: "Throw Mastery", desc: "Use biotic Throw 25 times", target: 25, note: "Liara/Wrex." },
          { name: "Warp Mastery", desc: "Use biotic Warp 25 times", target: 25, note: "Liara on armoured enemies." },
          { name: "Singularity Mastery", desc: "Use Singularity 25 times", target: 25, note: "Liara — every crowd." },
          { name: "Barrier Mastery", desc: "Use Barrier 25 times", target: 25, note: "Wrex/Ashley/your own Barrier." },
          { name: "Stasis Mastery", desc: "Use Stasis 25 times", target: 25, note: "Liara on single targets." },
          { name: "AI Hacking Specialist", desc: "Use AI Hacking 25 times", target: 25, note: "Tali on Geth — UNC Geth farms." },
          { name: "Overload Specialist", desc: "Use Overload 25 times", target: 25, note: "Tali/Garrus/Kaidan." },
          { name: "Damping Specialist", desc: "Use Damping Field 25 times", target: 25, note: "Tali." },
          { name: "Sabotage Specialist", desc: "Use Sabotage 25 times", target: 25, note: "Tali on synthetics." },
          { name: "Neural Shock Specialist", desc: "Use Neural Shock 25 times", target: 25, note: "Kaidan-only — rotate him in." },
          { name: "First Aid Specialist", desc: "Use Medi-gel 50 times", target: 50, note: "Use it liberally (Skip Minigames makes bypassing free, but first aid is separate)." }
        ]
      },
      {
        title: "ME1 · Exploration",
        items: [
          { name: "Medal of Exploration I", desc: "Land on an uncharted world", target: 1, note: "First UNC landing." },
          { name: "Medal of Exploration II", desc: "Land on 4 uncharted worlds", target: 4, note: "Charted Worlds mod shows everything." },
          { name: "Medal of Exploration III", desc: "Land on 8 uncharted worlds", target: 8, note: "Comes with the UNC grind." },
          { name: "Archivist", desc: "All primary codex entries", target: 1, note: "Read every codex as it unlocks; scan keepers; finish collections. Skip Minigames makes the scanning painless." }
        ]
      },
      {
        title: "ME1 · Story",
        items: [
          { name: "Distinguished Service Medal", desc: "Complete Eden Prime", target: 1, note: "Prologue auto." },
          { name: "Spectre Inductee", desc: "Become a Spectre", target: 1, note: "Post-Citadel auto." },
          { name: "Search and Rescue", desc: "Find Liara on Therum", target: 1, note: "Therum." },
          { name: "Medal of Heroism", desc: "Complete Feros", target: 1, note: "Feros." },
          { name: "Honorarium of Corporate Service", desc: "Complete Noveria", target: 1, note: "Noveria." },
          { name: "Council Legion of Merit", desc: "Complete Virmire", target: 1, note: "Virmire." },
          { name: "Colonial Savior", desc: "Complete Bring Down the Sky", target: 1, note: "BDTS DLC." },
          { name: "Meritorious Service Medal", desc: "Complete Ilos", target: 1, note: "Ilos — end of ME1." }
        ]
      }
    ]
  },

  import: {
    note: "Run through this list BEFORE leaving for Ilos. Every ★ decision carries into ME2/ME3 and changes your war assets there.",
    items: [
      { label: "Wrex alive", why: "ME3 genophage arc (Wreav instead = no cure). Talk him down on Virmire.", game: "→ ME3" },
      { label: "Council saved + Anderson chosen", why: "Council backs the war effort; Anderson > Udina for the ME3 coup.", game: "→ ME2/ME3" },
      { label: "Conrad Verner completed (all meetings)", why: "Paragon resolution pays off in ME3 with a cameo + war asset.", game: "→ ME3" },
      { label: "Dr. Michel helped", why: "She appears in ME3 and contributes to the medical war asset.", game: "→ ME3" },
      { label: "Feros colonists saved", why: "Colonial assets + Gavin Hossel payoff in ME2.", game: "→ ME2/ME3" },
      { label: "Rachni Queen spared", why: "ME3 Rachni war asset + the Arcee decision.", game: "→ ME3" },
      { label: "Bring Down the Sky complete, Balak spared", why: "Balak returns as a war asset in ME3.", game: "→ ME3" },
      { label: "Pinnacle Station complete (apartment)", why: "Apartment usable in ME2 (mod) and ME3.", game: "→ ME2/ME3" },
      { label: "UNC: Rogue VI destroyed", why: "The Cerberus VI ties into EDI's origin.", game: "→ ME2/ME3" },
      { label: "UNC: Cerberus complete", why: "Sets the Cerberus intrigue.", game: "→ ME2" },
      { label: "Khalisah al-Jilani interview (Paragon)", why: "Reporter cameos in ME2/ME3.", game: "→ ME2/ME3" },
      { label: "Talitha rescued (Consort)", why: "Small ME3 flag.", game: "→ ME3" },
      { label: "Level 50+ before Ilos", why: "ME2 import: +2 levels and a credit/resource bonus. XP Rescale helps.", game: "→ ME2" },
      { label: "Rich: 1,000,000 credits banked", why: "Unlocks Spectre gear in ME1; the ME2 import credit bonus scales with wealth (500K mod recommended).", game: "→ ME2" },
      { label: "Paragon bar at/near max", why: "Import converts part of your Morality into ME2 reputation — makes the hard Paragon checks there easier.", game: "→ ME2" }
    ]
  }
};
