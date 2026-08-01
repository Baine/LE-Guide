/* ============================================================
   N7 Commander Companion — ME3 data
   Tailored to: Insanity · 100% Paragon · Soldier + Barrier ·
   Liara & Tali core squad · Tali romance · MWBC modlist
   ============================================================ */

window.ME3 = {

  char: {
    title: "Character & Import Bonus",
    blocks: [
      { h: "Import from ME2", body: [
        "Import the finished ME2 save (everyone alive, Tali romanced, Paragon maxed). ME3 starts you with reputation from ME2 and, crucially, the living squad you kept becomes war assets.",
        "The Rannoch peace (and the Tali romance) literally depends on your ME2 imports — see the Rannoch accordion."
      ]},
      { h: "Bonus power — Barrier", body: [
        "Keep the Barrier theme from ME1/ME2 for continuity. On ME3 Insanity, Soldier + Adrenaline Rush is already strong; Barrier/anti-synth flavors are gravy. Pick whatever bonus power complements how you like to fight.",
        "Garrus with the N7 Typhoon is the famous 'delete everything' squad build, but your run plan is Liara + Tali — both of whom are excellent in their own right on Insanity."
      ]},
      { h: "Class — Soldier", body: [
        "Adrenaline Rush + a high-tier AR (Harrier/Lancer) = elite damage. Keep an anti-armor and anti-shield squad power around (Liara's Warp, EDI's Overload).",
        "Weapons on Insanity matter more than powers for a Soldier — keep your gear upgraded (see Equipment)."
      ]}
    ],
    tips: [
      "Talk to everyone after every priority mission — the game hides side quests behind conversations.",
      "Scan EVERYTHING in Reaper territory early; scans close off as the story progresses (Lost and Found, Untouchable).",
      "Grissom Academy has a deadline — do it before Priority: Citadel II."
    ]
  },

  priority: [
    { name: "Priority: Earth", when: "Prologue", squad: ["James", "Liara"], why: "Opening set-piece.", note: "" },
    { name: "Priority: Mars", when: "Act 1", squad: ["Liara", "James"], why: "Virmire survivor rejoins (Ashley/Kaidan). If Liara was your ME1 romance, there's a reunion moment.", note: "" },
    { name: "Priority: Citadel I", when: "Act 1", squad: ["Liara", "James"], why: "Council business + Spectre status.", note: "" },
    { name: "From Ashes — Eden Prime", when: "Act 1 (early)", squad: ["Liara", "James"], why: "Recruit Javik (the Prothean). Big war asset + story.", note: "" },
    { name: "Priority: Palaven", when: "Act 1", squad: ["Garrus", "Liara"], why: "Bring Garrus (his world is burning).", note: "" },
    { name: "N7: Cerberus Lab", when: "Act 1", squad: ["Liara", "Garrus"], why: "First Cerberus side-N7; opens the war-asset board.", note: "" },
    { name: "Priority: Sur'Kesh", when: "Act 1", squad: ["Garrus", "Liara"], why: "Wrex reappears if alive — bring Liara for dialogue.", note: "" },
    { name: "Grissom Academy: Emergency Evacuation", when: "BEFORE Citadel II", squad: ["Garrus", "EDI"], why: "TIME-SENSITIVE — if you delay past Citadel II, the mission and Jack's war asset are lost.", note: "" },
    { name: "Citadel conversations", when: "After Sur'Kesh", squad: ["—"], why: "Talk to Thane, Liara, Kelly, Miranda (if alive) and Jondum Bau — several quests/romance beats are conversation-triggered.", note: "" },
    { name: "Citadel: Hanar Diplomat", when: "Act 1 end", squad: ["Liara", "James"], why: "Thane's arc if alive; the Hanar spectre mission.", note: "" },
    { name: "Aria: Blood Pack / Blue Suns / Eclipse", when: "Act 2 start", squad: ["Liara", "Tali"], why: "Aria's three missions → Omega DLC later.", note: "" },
    { name: "Tuchanka: Turian Platoon", when: "Before Thessia", squad: ["Garrus", "Liara"], why: "Victus + Garrus interaction.", note: "" },
    { name: "Tuchanka: Bomb", when: "Act 2", squad: ["Garrus", "Liara"], why: "TIME-LIMITED — the bomb fails after 3 other missions.", note: "" },
    { name: "Attican Traverse: Krogan Team", when: "Act 2", squad: ["Javik", "Garrus"], why: "Grunt returns if he survived ME2.", note: "" },
    { name: "N7: Cerberus Attack / Abductions / Communication Hub", when: "Act 2", squad: ["Liara", "Tali"], why: "Cerberus N7 grind for war assets.", note: "" },
    { name: "Priority: Tuchanka", when: "Act 2", squad: ["Javik", "Liara"], why: "The genophage resolution. Mordin's big scene.", note: "Wrex alive (ME1) + Mordin alive (ME2) = the Paragon path." },
    { name: "Priority: Citadel II", when: "Act 2", squad: ["Javik", "Garrus"], why: "The coup. AFTERWARD warn Miranda about Kai Leng (if alive) — critical for her ME3 survival.", note: "" },
    { name: "Citadel: Volus Ambassador", when: "Act 2", squad: ["—"], why: "Volus war asset.", note: "" },
    { name: "Citadel: Batarian Codes", when: "Act 2", squad: ["—"], why: "Balak's mission (if spared in BDTS).", note: "" },
    { name: "Mesana: Distress Signal", when: "Act 2", squad: ["Liara", "Javik"], why: "Ardat-Yakshi monastery — Samara's arc.", note: "" },
    { name: "Arrae: Ex-Cerberus Scientists", when: "Act 2", squad: ["EDI", "VS"], why: "The scientists arc.", note: "" },
    { name: "N7: Cerberus Fighter Base", when: "Act 2", squad: ["Liara", "Tali"], why: "Final pre-Rannoch N7.", note: "" },
    { name: "Omega DLC", when: "Act 2", squad: ["Liara", "Tali"], why: "Aria's revenge; strong war assets.", note: "" },
    { name: "Priority: Perseus Veil", when: "Act 3 start", squad: ["Garrus", "Tali"], why: "Admiral Koris rescue opens — do before Rannoch.", note: "" },
    { name: "Priority: Geth Dreadnought", when: "Act 3", squad: ["Tali + (Liara if ME1 romance)"], why: "ROMANCE CRITICAL — bring Tali. If you romanced Liara in ME1 and want to break it off, bring Liara here instead to close that thread cleanly.", note: "" },
    { name: "N7: Fuel Reactors", when: "Act 3", squad: ["Liara", "Tali"], why: "Quick asset + time to talk to Tali.", note: "" },
    { name: "Rannoch: Admiral Koris", when: "BEFORE Priority: Rannoch", squad: ["Tali", "EDI"], why: "Required for the peace option (saving Koris).", note: "" },
    { name: "Rannoch: Geth Fighter Squadrons", when: "BEFORE Priority: Rannoch", squad: ["Tali", "Legion"], why: "Required for the peace option.", note: "" },
    { name: "Priority: Rannoch", when: "Act 3", squad: ["Tali", "Garrus"], why: "The Quarian/Geth resolution. See the Rannoch accordion for the peace conditions. This is also where the Tali romance is firmly on track.", note: "Reaper boss — the MWBC mod removes the movement-speed penalty." },
    { name: "Priority: Citadel III", when: "Act 3", squad: ["Liara", "Tali"], why: "Post-Rannoch; finish any Citadel side quests after this.", note: "" },
    { name: "Priority: Thessia", when: "Act 3", squad: ["Javik", "Liara"], why: "Liara's homeworld. Bring Liara (heavy dialogue) + Javik.", note: "" },
    { name: "Priority: Horizon", when: "Act 3", squad: ["Liara", "Tali"], why: "Miranda's survival requires: talked 3x + warned about Kai Leng + gave her Alliance resources. Kai Leng fight.", note: "" },
    { name: "Leviathan DLC", when: "Act 3", squad: ["Liara", "Tali"], why: "Major war asset + lore. Save until after Thessia.", note: "" },
    { name: "Citadel DLC: Shore Leave", when: "LAST", squad: ["Everyone"], why: "With the Citadel Epilogue Mod (CEM), this is the game's epilogue — do it as the very last thing so the whole squad can attend the party.", note: "" },
    { name: "Priority: Cerberus Headquarters", when: "Point of no return", squad: ["Liara", "Tali"], why: "Romance should be locked before this. After this it's Earth.", note: "" },
    { name: "Priority: Earth", when: "Final", squad: ["Liara", "Tali"], why: "The final assault. Take Earth Back (mod) makes it epic.", note: "" }
  ],

  rannoch: {
    intro: "The Quarian/Geth peace is THE payoff for a 100% Paragon run — and it's what keeps Tali alive and available for the romance.",
    conditions: [
      "Tali alive + loyal (ME2)",
      "Legion alive + loyal (ME2)",
      "Tali NOT exiled (Paragon trial in ME2)",
      "Passed the Paragon/Renegade check during the Tali/Legion argument in ME2 (both stay loyal)",
      "Completed Rannoch: Admiral Koris and saved him",
      "Completed Rannoch: Geth Fighter Squadrons",
      "Four bars of reputation (high Paragon — trivial on this run)",
      "Destroyed the heretic Geth in ME2 (makes the peace much easier; with max reputation it can still work if you rewrote them)"
    ],
    outcome: "Peace → both Quarian and Geth fleets join the war effort (huge war assets), Legion is free, and Tali is on the Normandy for the rest of the game."
  },

  war: {
    intro: "Aim for the best possible EMS before the final mission.",
    tips: [
      "In LE3 the galaxy-readiness is effectively 100%; you still want maximum Total Military Strength. The threshold for the best Destroy ending (Shepard survives) is roughly 7400 EMS.",
      "Complete every side quest, every N7, every DLC, and scan every planet. War assets stack up fast if you do it all.",
      "Keep every squadmate alive from ME2 (they're assets), recruit Javik, and finish LotSB/Omega/Leviathan/Citadel.",
      "With the MWBC LE3 mods (EGM, Take Earth Back, Audemus' Happy Ending), the ending is reworked — the Happy Ending specifically requires you to have played well (loyalties, peace, assets)."
    ]
  },

  endings: {
    intro: "Your MWBC modlist changes the endgame significantly:",
    notes: [
      "Expanded Galaxy Mod (EGM) + Take Earth Back overhaul the final mission and war system.",
      "Citadel Epilogue Mod (CEM) turns the Citadel DLC into the post-game epilogue (credits roll after the party). IMPORTANT: in the EGM configuration utility set Citadel DLC to 'Disable DLC (or CEM Full)' so the DLC doesn't start early.",
      "Audemus' Happy Ending Mod reworks the ending toward a hopeful conclusion — provided you didn't 'screw up somewhere' (loyalties, Rannoch peace, war assets).",
      "Base-game knowledge: Destroy is the classic 'Shepard survives' ending at high EMS; Paragon players traditionally pick Destroy, and the mods lean into that."
    ]
  },

  romance: {
    note: "Tali's ME3 romance continues directly from ME2. It only works if her ME2 romance was locked AND she survived the suicide mission.",
    steps: [
      "Import the ME2 save with Tali's romance active (see ME2 Romance).",
      "Keep Tali loyal and alive — which on this run means achieving the Rannoch peace.",
      "On Priority: Geth Dreadnought, bring Tali. (If you romanced Liara in ME1, bring Liara instead to officially end that thread first.)",
      "After Priority: Rannoch, Tali is on the Citadel/Normandy — talk to her and choose the rekindle/romance dialogue ('I missed you' etc.).",
      "Continue the relationship through the Citadel scenes; the final romance moment locks before Priority: Cerberus Headquarters.",
      "That completes Paramour III (Liara ME1 + Tali ME2 + Tali ME3)."
    ],
    tips: [
      "Don't romance anyone else in ME3 (Liara/Ashley/Kaidan/Miranda are all temptation traps that break the Tali path).",
      "If you ever take the 'there's someone else' dialogue, you close the romance — reload if that wasn't the plan."
    ]
  },

  achievements: {
    note: "ME3 combat achievements count any source (your powers + squad + combos you trigger). Play the combo game and they mostly come for free.",
    groups: [
      {
        title: "Trilogy-wide",
        items: [
          { name: "Insanity III", desc: "All three games on Insanity", target: 1, note: "Completes the set." },
          { name: "Paramour III", desc: "Romance in all three games", target: 1, note: "Tali's ME3 romance completes it." }
        ]
      },
      {
        title: "ME3 · Gameplay",
        items: [
          { name: "Shopaholic", desc: "Visit a store on the Citadel", target: 1, note: "First Citadel visit." },
          { name: "A Personal Touch", desc: "Modify a weapon", target: 1, note: "First mod." },
          { name: "Focused", desc: "Evolve a power to rank 6", target: 1, note: "Max Adrenaline Rush." },
          { name: "Gunsmith", desc: "Upgrade a weapon to level 10", target: 1, note: "Max your Harrier/Lancer." },
          { name: "Master and Commander", desc: "Deliver most war assets", target: 1, note: "Completes with the full-clear." },
          { name: "Lost and Found", desc: "10 probes in Reaper territory", target: 10, note: "Scan early and often." },
          { name: "Untouchable", desc: "Escape a Reaper on the map", target: 1, note: "First Reaper encounter." },
          { name: "Hijacker", desc: "Hijack an Atlas mech", target: 1, note: "Take down the pilot, climb in." },
          { name: "Giant Killer", desc: "Defeat a Harvester", target: 1, note: "Tuchanka/the Rannoch area." },
          { name: "Always Prepared", desc: "Two non-customizable armor suits", target: 1, note: "Buy two named armors." },
          { name: "The One and Only", desc: "Defeat a Spectre-level squad", target: 1, note: "Costa Del Sol mission." }
        ]
      },
      {
        title: "ME3 · Combat",
        items: [
          { name: "Combined Arms", desc: "50 biotic combos / tech bursts", target: 50, note: "Liara's Warp on primed targets." },
          { name: "Shield Breaker", desc: "Overload 100 shields", target: 100, note: "EDI/Miranda." },
          { name: "Sky High", desc: "Lift 100 enemies with powers", target: 100, note: "Liara's Singularity." },
          { name: "Pyromaniac", desc: "Set 100 enemies on fire", target: 100, note: "Incendiary ammo." },
          { name: "Eye of the Hurricane", desc: "Kill a brute while it charges", target: 1, note: "Palaven/Tuchanka brutes." },
          { name: "Mail Slot", desc: "10 Guardian front-headshots", target: 10, note: "Aim through the view-slot." }
        ]
      },
      {
        title: "ME3 · Story", note: "Mission-based — check off as they pop.",
        items: [
          { name: "Driven", desc: "Return to active duty", target: 1, note: "Prologue." },
          { name: "Bringer of War", desc: "Chase down Kai Leng", target: 1, note: "Thessia." },
          { name: "Arbiter", desc: "Win the Rannoch standoff", target: 1, note: "The peace — this run's signature." },
          { name: "Liberator", desc: "Stop a Cerberus kidnapping", target: 1, note: "Grissom Academy." },
          { name: "Savior", desc: "Free Omega", target: 1, note: "Omega DLC." },
          { name: "Patriot", desc: "Make the final assault", target: 1, note: "Priority: Earth." },
          { name: "Legend", desc: "Finish the game", target: 1, note: "The end." }
        ]
      }
    ]
  }
};
