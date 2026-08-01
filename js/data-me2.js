/* ============================================================
   N7 Commander Companion — ME2 data
   Tailored to: Insanity · 100% Paragon · Soldier + Barrier ·
   Liara & Tali core squad · Tali romance · MWBC modlist
   ============================================================ */

window.ME2 = {

  char: {
    title: "Character & Import Bonus",
    blocks: [
      { h: "Import from ME1", body: [
        "A completed ME1 save (level 50+, rich, high Paragon) carries over: +2 levels at start, an immediate reputation/Morality boost, and a credit/resource bonus (the MWBC 'Changes to Imported Credits' mod — 500K recommended).",
        "If you kept your ME1 choices clean (see ME1 Import Checklist), every Paragon check in ME2 is much easier."
      ]},
      { h: "Bonus power — Barrier", body: [
        "At the start you pick a bonus power. Barrier (damage reduction + stagger immunity) keeps the Insanity Soldier theme consistent from ME1. Alternative: Fortification if you want a heavier pure-defense option.",
        "ME2 power-usage achievements (Overload/Warp/Incinerate) don't need you to spec for them — squadmates earn them (see Achievements)."
      ]},
      { h: "Class — Soldier", body: [
        "Adrenaline Rush remains your best damage button. Pair it with the M-96 Mattock (semi-auto AR) for enormous DPS on Insanity. Max Adrenaline Rush + Revenant for the 'hold the trigger' phases.",
        "On Insanity, squad powers matter: keep a Warp user (Thane/Miranda) and an Overload user (Miranda/Garrus) leveled."
      ]}
    ],
    tips: [
      "Spend your early credits on weapon upgrades (Mattock first) — 'Weapon Specialist' needs one fully upgraded gun.",
      "Do the fish, the model ship, and talk to everyone on the Normandy; several crew conversations unlock the mandatory ship upgrades."
    ]
  },

  order: [
    { name: "Prologue: Awakening", when: "Start", squad: ["Jacob", "Miranda"], why: "Set-piece tutorial that establishes the stakes.", flags: [] },
    { name: "Freedom's Progress", when: "Early", squad: ["Jacob", "Miranda"], why: "First colony hit. Paragon: defend the colonists' choice. Later Tali references this mission's leak.", flags: ["Tali leak mention"] },
    { name: "Recruit Mordin", when: "Omega", squad: ["Garrus", "Zaeed"], why: "Get the Professor early — you need him (and the Horizon line) moving fast.", flags: ["Mordin recruited"] },
    { name: "Recruit Garrus", when: "Omega", squad: ["Miranda", "Jacob"], why: "The Archangel. Garrus rejoins and becomes your fireteam leader on the suicide mission.", flags: ["Garrus recruited"] },
    { name: "Recruit Zaeed & Kasumi (DLC)", when: "Omega / after", squad: ["Garrus"], why: "Two bonus squadmates = more war assets and options. Kasumi's loyalty gives the Locust SMG (best in class).", flags: ["Zaeed", "Kasumi"] },
    { name: "Horizon", when: "Post-recruits", squad: ["Miranda", "Garrus"], why: "Bring Miranda (her arc). Paragon choices here matter for the colonists. If you romanced Liara in ME1, this is where you gracefully end it.", flags: ["Horizon done", "ME1 LI status"] },
    { name: "Recruit Jack", when: "Post-Horizon", squad: ["Miranda", "Jacob"], why: "The Convict. Purgatory prison break.", flags: ["Jack recruited"] },
    { name: "Recruit Grunt", when: "Post-Horizon", squad: ["Mordin", "Garrus"], why: "The Krogan tank. His loyalty fight is a Thresher Maw (Big Game Hunter achievement).", flags: ["Grunt recruited"] },
    { name: "Recruit Samara & Thane", when: "Post-Horizon", squad: ["Garrus", "Miranda"], why: "The Justicar and the Assassin. Both give you top-tier powers for the SM.", flags: ["Samara", "Thane"] },
    { name: "Recruit Tali", when: "Post-Horizon", squad: ["Garrus", "Mordin"], why: "The Quarian — THE recruit for this run. Rescue her from the pirate cell (Paragon: resolve cleanly, keep Reegar alive).", flags: ["Tali recruited", "Kal'Reegar alive"] },
    { name: "Loyalty missions", when: "Before IFF", squad: ["See loyalty list"], why: "Do ALL of these before the Reaper IFF — except Tali and Legion, which you'll save for the post-IFF window.", flags: ["All loyalty (except Tali/Legion)"] },
    { name: "Normandy upgrades", when: "Before IFF", squad: ["Crew conversations"], why: "Silaris armor (Jacob), Cyclonic barrier (Tali), Thanix cannon (Garrus). ALL THREE are mandatory — each missing one kills a squadmate in the final cutscene.", flags: ["Silaris armor", "Cyclonic barrier", "Thanix cannon"] },
    { name: "Collector Ship", when: "Mid-game", squad: ["Garrus", "Miranda"], why: "The trigger mission after ~5 post-Horizon missions. Reaper technology temptation — Paragon: refuse.", flags: ["Collector ship done"] },
    { name: "Reaper IFF → Legion", when: "Late", squad: ["Garrus", "Miranda"], why: "Bring Legion home. Now the clock starts.", flags: ["Legion recruited"] },
    { name: "Legion loyalty + Tali loyalty", when: "Post-IFF window", squad: ["Legion on Tali's", "Tali on Legion's"], why: "You have ~2 missions before the crew is abducted — use the window for Legion's mission (A House Divided) and Tali's trial, then resolve the Tali/Legion argument with the Paragon interrupt (BOTH stay loyal).", flags: ["Legion loyal", "Tali loyal", "Argument resolved (Paragon)"] },
    { name: "Crew abduction", when: "Trigger", squad: ["—"], why: "The Collectors take the crew. GO TO THE OMEGA 4 RELAY IMMEDIATELY. Every extra mission you run after this kills crew (Kelly first).", flags: ["Crew saved"] },
    { name: "Suicide Mission", when: "Final", squad: ["See SM plan"], why: "All loyal, all upgrades, correct roles = No One Left Behind. Keep Tali in your final squad.", flags: ["No One Left Behind"] },
    { name: "DLC timing", when: "Flexible", squad: ["—"], why: "With the MWBC 'DLC Timings' mod: Lair of the Shadow Broker after the main story, Arrival dead last (it's the ME3 bridge). Overlord whenever you're levelled. Firewalker/Normandy Crash Site anytime.", flags: ["LotSB", "Overlord", "Arrival"] }
  ],

  loyaltyOrder: [
    { name: "Jacob", note: "Bring Mordin for extra dialogue. Do early — it's quick." },
    { name: "Miranda", note: "Bring Jack for the uncomfortable-but-great dialogue; leaves plot better later." },
    { name: "Mordin", note: "Bring Garrus or Tali." },
    { name: "Grunt", note: "Thresher Maw fight = Big Game Hunter. Bring Mordin for story." },
    { name: "Thane", note: "Bring Tali or Garrus for unique lines." },
    { name: "Garrus", note: "Sidonis choice — Paragon: spare him." },
    { name: "Zaeed", note: "Refinery choice — Paragon: save the workers. (The MWBC mod lets you also get Vido if you're fast.)" },
    { name: "Samara", note: "Afterlife VIP section; keep Morinth out (Paragon = Samara stays)." },
    { name: "Kasumi", note: "The vault job — unique dialogue varies with progress; the Locust is the prize." },
    { name: "Jack", note: "Bring Miranda for dialogue; do after Miranda's." },
    { name: "Tali", note: "Save for the post-IFF window so Legion can come. The trial: use the Paragon speech options to clear her name." },
    { name: "Legion", note: "A House Divided — Paragon: rewrite/stabilize the collective (you'll still destroy the heretics data)." }
  ],

  suicide: {
    intro: "Everything is survivable if every squadmate is loyal and the Normandy has all three upgrades. The only remaining variable is who you assign where.",
    upgrades: [
      "Silaris Heavy Armor — from Jacob. Missing it → Jack dies to the Oculus beams.",
      "Cyclonic Barrier — from Tali. Missing it → Tali (or Legion/Thane) dies in the engine room.",
      "Thanix Cannon — from Garrus. Missing it → Thane (or Garrus) dies in the chase."
    ],
    roles: [
      { role: "Vent / long-walk tech expert", pick: "Legion (or Tali, Kasumi)", why: "Loyal tech specialist survives the vent." },
      { role: "Fireteam leader #1", pick: "Garrus", why: "The best leader on the ship (Miranda/Jacob also work)." },
      { role: "Biotic bubble", pick: "Samara (or Jack)", why: "A loyal biotic holds the bubble against the swarm." },
      { role: "Escort the crew back", pick: "Mordin", why: "Any loyal squadmate works; Mordin is fragile in the hold-the-line phase, so this keeps him safe." },
      { role: "Fireteam leader #2", pick: "Garrus again", why: "Same reliability as before." },
      { role: "Hold the line", pick: "Everyone else (loyal)", why: "With all loyalties done the defense score is plenty — nobody falls." },
      { role: "Final squad", pick: "Tali + Garrus", why: "Keep Tali with you — she's completely safe at your side and the romance pays off here." }
    ],
    notes: [
      "Keep every squadmate loyal — that's the single biggest factor.",
      "Don't take your two tankiest defenders away from the hold-the-line squad late in the fight if you can help it; the classic safe template above avoids that entirely.",
      "After the Human-Reaper, leave no one behind: the cutscene rewards match the checklist."
    ]
  },

  romance: {
    note: "Tali's romance is THE playthrough for this run. Follow it exactly and she joins you in ME3.",
    steps: [
      "Recruit Tali (after Horizon). During the rescue keep Kal'Reegar alive (Paragon options).",
      "Complete Tali's loyalty — 'Treason'. At her trial on the Flotilla, use the Paragon speech options to clear her name (you need real Paragon built up). Do NOT take the bribe to the admiralty.",
      "After her loyalty, talk to her on the Normandy and choose the romance dialogue; she will visit your cabin.",
      "Don't romance anyone else (Miranda/Jack/Thane/Samara/Morinth). A casual Liara ME1 romance is fine — just don't lock anyone new here.",
      "Tali visits Shepard before the suicide mission. Keep her alive — put her in your FINAL squad during the SM.",
      "Resolve the Tali/Legion argument with Paragon (both loyal) so neither loses loyalty before the SM."
    ],
    tips: [
      "The trial's Paragon checks are the hardest part — bank Paragon by doing Paragon-heavy side missions and interrupts.",
      "If the trial fails the Paragon path, you can still win with Intimidate or lose Tali's loyalty — reload and stack more Paragon first."
    ]
  },

  achievements: {
    note: "Most ME2 combat achievements count squadmate power usage too — let Miranda (Overload/Warp), Mordin (Incinerate) and Thane (Warp) do the work. One-off achievements are toggles; counted ones use the +/− buttons or type a value straight into the box.",
    groups: [
      {
        title: "Trilogy-wide",
        items: [
          { name: "Insanity II", desc: "Two games on Insanity", target: 1, note: "ME1 done; this completes it." },
          { name: "Paramour II", desc: "Romance in two games", target: 1, note: "Lock Tali's ME2 romance." }
        ]
      },
      {
        title: "ME2 · Gameplay",
        items: [
          { name: "Scientist", desc: "Complete a research project", target: 1, note: "First lab project." },
          { name: "Weapon Specialist", desc: "Fully upgrade a weapon", target: 1, note: "Max the Mattock." },
          { name: "Scholar", desc: "Unlock 15 codex entries", target: 15, note: "Read everything as it unlocks." },
          { name: "Power Full", desc: "Evolve any power", target: 1, note: "Any evolved rank." }
        ]
      },
      {
        title: "ME2 · Combat",
        items: [
          { name: "Head Hunter", desc: "30 headshot kills", target: 30, note: "Mattock/Widow." },
          { name: "Incineration Specialist", desc: "Incinerate armor of 25 enemies", target: 25, note: "Mordin's Incinerate." },
          { name: "Merciless", desc: "20 enemies scream or burn", target: 20, note: "Incinerate + fire ammo." },
          { name: "Overload Specialist", desc: "Disrupt shields of 25 enemies", target: 25, note: "Miranda/Garrus Overload." },
          { name: "Warp Specialist", desc: "Warp barriers of 25 enemies", target: 25, note: "Miranda/Thane Warp." },
          { name: "Tactician", desc: "20 biotic combos", target: 20, note: "Pull/Singularity then Warp/Throw." }
        ]
      },
      {
        title: "ME2 · Exploration",
        items: [
          { name: "Operative", desc: "Complete a scan-discovered mission", target: 1, note: "First probe + mission." },
          { name: "Agent", desc: "Complete 5 scan missions", target: 5, note: "One Probe All Resources helps." },
          { name: "Galactic Explorer", desc: "100% of an unexplored cluster", target: 1, note: "Full-scan any cluster." }
        ]
      },
      {
        title: "ME2 · Story & loyalty",
        items: [
          { name: "Suicide Mission", desc: "Use the Omega 4 relay", target: 1, note: "Auto at the finale." },
          { name: "Against All Odds", desc: "Survive the suicide mission", target: 1, note: "Auto with the SM plan." },
          { name: "No One Left Behind", desc: "Everyone survives the SM", target: 1, note: "The plan above does it." },
          { name: "Treason", desc: "Gain Tali's loyalty", target: 1, note: "Tali's trial — Paragon path." },
          { name: "A House Divided", desc: "Hack a Geth collective", target: 1, note: "Legion's loyalty." },
          { name: "Big Game Hunter", desc: "Defeat the Thresher Maw", target: 1, note: "Grunt's loyalty." },
          { name: "Digital Exorcist", desc: "Defeat the Overlord VI", target: 1, note: "Overlord DLC." },
          { name: "Heart of Darkness", desc: "Defeat the Shadow Broker", target: 1, note: "LotSB DLC." }
        ]
      }
    ]
  },

  import: {
    note: "What ME2 hands ME3. Everything with ★ affects war assets or the Rannoch peace.",
    items: [
      { label: "No One Left Behind ★", why: "Every living squadmate becomes a war asset in ME3.", game: "→ ME3" },
      { label: "Tali loyal + alive + romanced ★", why: "Required for the ME3 Tali romance and the Rannoch peace.", game: "→ ME3" },
      { label: "Legion loyal + alive ★", why: "Required for the Rannoch peace.", game: "→ ME3" },
      { label: "Geth Heretics: DESTROYED ★", why: "Destroying the heretic data makes the Rannoch peace much easier to reach.", game: "→ ME3" },
      { label: "Collector base: DESTROYED", why: "Paragon choice. (Keeping it adds war assets but is the Renegade call.)", game: "→ ME3" },
      { label: "Mordin alive ★", why: "Makes the ME3 genophage arc possible to resolve the Paragon way.", game: "→ ME3" },
      { label: "Thane alive ★", why: "He saves the Salarian councilor on the Citadel.", game: "→ ME3" },
      { label: "Grunt / Jack / Zaeed / Kasumi alive", why: "Each is a war asset; Grunt appears in ME3's Rachni mission.", game: "→ ME3" },
      { label: "Samara alive (not Morinth)", why: "Samara is the Paragon-consistent asset; Morinth is a trap.", game: "→ ME3" },
      { label: "Kelly Chambers alive", why: "Post-war counseling; also a nice scene on the Citadel.", game: "→ ME3" },
      { label: "Kal'Reegar alive ★", why: "Paragon resolution in Tali's loyalty; he fights on Rannoch in ME3.", game: "→ ME3" },
      { label: "Crew rescued in time", why: "Saves Kelly and the crew; missing this kills them.", game: "→ ME3" },
      { label: "Wrex alive (from ME1)", why: "The genophage arc plays out far better with Wrex.", game: "→ ME3" },
      { label: "Lair of the Shadow Broker done", why: "Defines Liara's ME3 relationship/state.", game: "→ ME3" },
      { label: "Arrival done last", why: "Sets up the ME3 opening (Shepard detained, war declared).", game: "→ ME3" },
      { label: "Paragon bar high", why: "ME3 starts you with bonus reputation — every check is easier.", game: "→ ME3" }
    ]
  }
};
