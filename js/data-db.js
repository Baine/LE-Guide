/* ============================================================
   N7 Commander Companion — Reference database
   Equipment · Enemies · Galaxy · MWBC mod notes
   ============================================================ */

window.DB = {

  /* ---------------- EQUIPMENT ---------------- */
  equipment: [
    { name: "HMWA Master X", game: "ME1", type: "Assault Rifle", source: "Spectre Requisitions (C-Sec / Normandy) — 1M+ credits, level 36+ (19 on LE)", best: true, notes: "Hahne-Kedar. Best rifle on Insanity: Scram Rail X + Frictionless Materials X. Standard loadout for the entire run." },
    { name: "Scram Rail X", game: "ME1", type: "Weapon Mod", source: "Pinnacle Station convoy (rerollable) / high-level vendors", best: true, notes: "Damage stacking — pair with Frictionless." },
    { name: "Frictionless Materials X", game: "ME1", type: "Weapon Mod", source: "Pinnacle Station convoy (rerollable) / high-level vendors", best: true, notes: "No overheat; effectively infinite fire." },
    { name: "Savant X", game: "ME1", type: "Omni-Tool / Biotic Amp", source: "Bring Down the Sky reward (level-scaled) / high-level loot", best: true, notes: "Best omni-tool and best biotic amp from tier 7+ (see ME1 mission timeline — save BDTS for late so the reward scales)." },
    { name: "HMWSG Master X", game: "ME1", type: "Shotgun", source: "Spectre Requisitions (C-Sec / Normandy) — 1M+ credits, level 36+ (19 on LE)", best: true, notes: "Best LE1 shotgun; on Insanity soldiers often prefer the AR anyway." },
    { name: "Colossus Heavy Armor X", game: "ME1", type: "Armor", source: "Pinnacle Station convoy / BDTS reward / random loot", best: true, notes: "Best defensive rating; shields + health mods." },
    { name: "HMWSR Master X", game: "ME1", type: "Sniper Rifle", source: "Spectre Requisitions (C-Sec / Normandy) — 1M+ credits, level 36+ (19 on LE)", best: true, notes: "Best LE1 sniper (336 dmg / 86 acc); optional for Soldier — the HMWA covers ranged work." },
    { name: "Revenant", game: "ME2", type: "Assault Rifle", source: "Collector Ship (Soldier pick)", best: true, notes: "The LE2 Insanity workhorse — 60 rounds, 550 rounds reserve, upgrade to V." },
    { name: "M-96 Mattock", game: "ME2", type: "Assault Rifle", source: "Firepower Pack DLC (armor locker) — free", best: true, notes: "Semi-auto precision AR; the LE2 Insanity DPS pick. Pair with Adrenaline Rush, upgrade first (see ME2 skills)." },
    { name: "M-920 Cain", game: "ME2", type: "Heavy Weapon", source: "Normandy research — 25,000 iridium (after Heavy Weapon Ammo ×4)", best: true, notes: "Nuclear option for Bosses/Collector platforms." },
    { name: "Widow + Disruptor/Squad Disruptor ammo", game: "ME2", type: "Sniper Rifle", source: "Collector Ship choice (Soldier takes the Revenant instead)", best: false, notes: "You'll replace it; Revenant is the Soldier's mainstay." },
    { name: "Cerberus Harrier", game: "ME3", type: "Assault Rifle", source: "Spectre Requisitions (Citadel Embassies) — 150K credits", best: true, notes: "The ME3 Insanity AR king. Fully upgraded + Extended Mag." },
    { name: "M-7 Lancer", game: "ME3", type: "Assault Rifle", source: "Citadel DLC — Archives vault (Citadel Archives: Escape)", best: true, notes: "Infinite ammo, no heat clips; the classic endgame pick. Harrier still wins for raw DPS." },
    { name: "N7 Typhoon", game: "ME3", type: "Assault Rifle", source: "Spectre Requisitions (Citadel Embassies) — 150K credits", best: true, notes: "The 'give it to Garrus' meme gun. If you ever swap off Liara+Tali, this on Garrus deletes everything." },
    { name: "Black Widow", game: "ME3", type: "Sniper Rifle", source: "Spectre Requisitions (Citadel Embassies) — 250K (125K in LE)", best: true, notes: "Best ME3 sniper for a Soldier wanting range." },
    { name: "Kassa Fabrication / Rosenkov / Armax Arsenal pieces", game: "ME3", type: "Armor", source: "Spectre Requisitions (Citadel Embassies)", best: true, notes: "Heavy + shield boost; the Insanity default." }
  ],

  /* ---------------- ENEMIES ---------------- */
  enemies: [
    { name: "Krogan", game: "All", threat: 2, weak: "Headshots, Warp/Warp ammo vs armor", immune: "—", strat: "Insanity krogans are HP sponges with heavy armor. Headshot during charge, let Liara strip armor, then Adrenaline Rush + fire." },
    { name: "Geth", game: "ME1", threat: 2, weak: "Tech powers (Overload/Sabotage), shield stripping", immune: "none (some resistances)", strat: "Shields/tech shields die to Overload; Legion and Tali excel. Watch for Geth Rocket Troopers." },
    { name: "Rachni", game: "ME1", threat: 2, weak: "Incineration/Concussive Shot; headshots", immune: "—", strat: "Workers swarm — keep distance, Soldier burst-fire; Warriors are the dangerous melee." },
    { name: "Husks", game: "ME2/ME3", threat: 1, weak: "Fire, headshots, powers that stop charges", immune: "—", strat: "ME2 husks in hoards — crowd control with the Revenant. ME3 husks flash red before melee; take them at range." },
    { name: "Collectors", game: "ME2", threat: 3, weak: "Warp vs armor, Disruptor ammo vs shields", immune: "—", strat: "Harbinger-boosted Collectors hit hard. Prioritize: Harbinger → Scions → Praetorian. Keep cover discipline." },
    { name: "Scion", game: "ME2", threat: 3, weak: "Warp (armor), heavy weapons", immune: "—", strat: "Kill from cover; its cluster attack one-shots on Insanity. Heavy ammo box → Cain if you're feeling generous." },
    { name: "Praetorian", game: "ME2", threat: 4, weak: "Warp + armored barriers; heavy weapons", immune: "—", strat: "Big boss. Strip barriers with squad powers, use Cain/Widow. Do not face-tank the beam." },
    { name: "Thresher Maw", game: "ME2/ME3", threat: 3, weak: "—", immune: "Immune to some powers", strat: "This is a boss; on ME2 use the platform's big gun + evade. On ME3, Grunt/Kalros fights it — enjoy." },
    { name: "Banshee", game: "ME3", threat: 4, weak: "Warp/Warp ammo, high DPS", immune: "Biotics (Singularity does nothing)", strat: "Fast, armored, teleporting. Focus fire + Liara's Warp, then unload. Never let one get close in a corridor." },
    { name: "Brute", game: "ME3", threat: 3, weak: "Fire + armor stripping; headshots", immune: "Biotics (cannot be lifted)", strat: "Ranged headshots + Incendiary; they run at you — kiting is legit. Eye of the Hurricane kills one mid-charge." },
    { name: "Atlas Mech", game: "ME3", threat: 3, weak: "Cockpit (pilot) after armor broken", immune: "—", strat: "Break armor, then the pilot is exposed — headshot for a Hijacker achievement." },
    { name: "Cerberus Trooper / Centurion / Nemesis", game: "ME3", threat: 2, weak: "Shields → Overload; headshots", immune: "—", strat: "Standard Insanity dance: strip shields, burst head. Nemesis snipers punish open movement — relocate constantly." }
  ],

  /* ---------------- GALAXY MAP ---------------- */
  galaxy: [
    {
      game: "ME1",
      title: "Galaxy Map (ME1)",
      body: [
        "The Citadel clusters hold most side quests. UNC assignments come from planet scanning and pickups.",
        "The MWBC Charted Worlds mod changes survey/planet data — scan freely, it's all just flavor text now.",
        "Therum → Feros → Noveria → Virmire (see ME1 mission timeline). Pinnacle Station is visited from the Citadel whenever you want after level ~20."
      ]
    },
    {
      game: "ME2",
      title: "Galaxy Map (ME2)",
      body: [
        "The base game has 45 planets with ME2 scans; LotSB and the other DLC add more.",
        "Scan everything once — Normandy upgrades (Silaris Armor, Thanix Cannon) are on the techs tab before the IFF.",
        "Mass Relays cluster the map; Omega-4 relay unlocks after the IFF and the crew abduction triggers a timer."
      ]
    },
    {
      game: "ME3",
      title: "War Map (ME3)",
      body: [
        "Reaper territory blocks scans after the war escalates — scan every system early for Lost and Found / Untouchable.",
        "War assets come from: story, side missions, conversations, and the DLCs. Full-clear is a requirement for the 7400 EMS Destroy ending.",
        "EGM (mod) reworks the war map and asset economy — see Mod Notes."
      ]
    }
  ],

  /* ---------------- MWBC MOD NOTES ---------------- */
  mods: {
    intro: "The Milky Way Bar Crawl (MWBC) is a curated LE trilogy modlist, installed via the M3 Batch Mod Installer. Current: v2.0 (July 2026).",
    games: [
      {
        game: "LE1",
        batch: "Flux Fizz",
        notes: [
          "Community Patch fixes + QoL; the LE1 Diversification Project rebalances weapons.",
          "Pinnacle Station restoration (Mgamerz) — REQUIRED for your run: restores the DLC with its sims, the rerollable convoy vendors (top-tier X gear/mods) and the apartment reward (import-visible; usable in ME2/ME3 via mod).",
          "Charted Worlds changes planet surveys and adds flavor; also includes a XP rescale (see ME1 Skills).",
          "Install everything in the batch — the list is curated so all parts work together."
        ]
      },
      {
        game: "LE2",
        batch: "Omega Sling",
        notes: [
          "Community patch + QoL + texture fixes.",
          "Keep the default gameplay feel; your Revenant strategy is unchanged.",
          "Same install rule: apply the whole batch."
        ]
      },
      {
        game: "LE3",
        batch: "Purgatory on the Rocks",
        notes: [
          "Expanded Galaxy Mod (EGM) + Take Earth Back + Audemus' Happy Ending + Citadel Epilogue Mod (CEM) + Community patch.",
          "EGM CONFIG: set Citadel DLC to 'Disable DLC (or CEM Full)' — otherwise the Citadel DLC fires early and breaks the epilogue placement.",
          "The reworked ending rewards good play: loyalties, Rannoch peace, and high war assets.",
          "Rannoch boss: the movement-speed penalty is removed by the modlist — makes the fight dramatically more forgiving."
        ]
      }
    ],
    credits: {
      thanks: "A huge thanks to Varkorax and the Milky Way Bar Crawl team for curating and maintaining this LE trilogy modlist — and to every mod author whose work makes this run possible. The guide wouldn't be half as much fun without them.",
      links: [
        { text: "Milky Way Bar Crawl — official site", href: "https://milkywaybarcrawl.github.io/" },
        { text: "GitHub — MilkyWayBarCrawl", href: "https://github.com/MilkyWayBarCrawl" }
      ]
    }
  }
};
