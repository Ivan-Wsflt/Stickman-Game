(function (global) {
  "use strict";

  const DICT = {
    en: {
      "title.badge": "2D ACTION COMBAT // 5 CHAPTERS • LEVELS 1–50",
      "title.settings": "⚙ SETTINGS",
      "title.kicker": "10-LEVEL WEAPON EVOLUTION",
      "title.sub": "10 by Ivan",
      "title.startSub": "TAP TO ENTER CAMPAIGN",
      "title.audioOn": "AUDIO: ON",
      "title.audioOff": "AUDIO: OFF",
      "title.controls": "MOBILE: ANALOG / D-PAD + ATK/DASH/SKILL/ULT | PC: WASD + J/K/L/R + Q/E + B/ESC",
      "title.wardrobe": "👕 WARDROBE",

      "levels.back": "◀ TITLE",
      "levels.heading": "CAMPAIGN MAP (LV. 1–50)",
      "levels.armory": "⚔ ARMORY",
      "levels.wardrobe": "👕 WARDROBE",
      "levels.dungeon": "⚔ DUNGEON",
      "levels.enter": "ENTER STAGE ▶",
      "levels.reset": "RESET SAVE",
      "levels.locked": "LOCKED",
      "levels.stage": "STAGE {n}",
      "levels.boss": "GIANT BOSS",
      "levels.finalBoss": "FINAL BOSS",
      "levels.chapter": "CH. {id} — {name}",
      "levels.evoStatus": "Weapon Lv. {lv} ({tier}) — Evolves at Lv. {next} → {nextName}",
      "levels.evoMax": "Weapon Lv. {lv} ({tier}) — MAX EVOLUTION TIER",
      "levels.weaponBadge": "T{tier} • LV. {lv}",

      "armory.back": "◀ MAP",
      "armory.heading": "ARSENAL & SUPPLY FORGE",
      "armory.currentTier": "TIER {tier}",
      "armory.level": "LV. {lv}",
      "armory.forge": "FORGE WEAPON LV.+1 ({cost}G)",
      "armory.maxForTier": "MAX FOR TIER {tier} — READY TO EVOLVE!",
      "armory.nextForm": "NEXT FORM • TIER {tier}",
      "armory.evolvesAt": "Evolves at Lv. {lv}",
      "armory.potionTitle": "Healing Potion ({stock})",
      "armory.potionDesc": "Restores ~45% Max HP instantly (9s CD)",
      "armory.appleTitle": "Enchanted Apple ({stock})",
      "armory.appleDesc": "10s Shield + HP Regen + 35% DMG Reduction",
      "armory.buyPotion": "BUY +1 • 35G",
      "armory.buyApple": "BUY +1 • 90G",
      "armory.evoTitle": "EVOLVE TO TIER {tier}: {name}",
      "armory.evoCore": "Evolution Core ready! Trigger instant evolution to Lv. {lv}.",
      "armory.evoLevel": "Weapon at Lv. {lv}! Evolve into Tier {tier} for {cost}G.",
      "armory.evoLocked": "Defeat the Lv. {lv} Giant Boss & enter the Royal Grand Gate, or forge to Lv. {next}.",
      "armory.evoButtonCore": "EVOLVE (1 ◆ CORE)",
      "armory.evoButtonCoin": "EVOLVE ({cost}G)",
      "armory.evoButtonLocked": "LOCKED (LV. {next})",
      "armory.maxTier": "MAX TIER",
      "armory.apexTitle": "APEX TIER 5 ACHIEVED",
      "armory.apexSub": "Mythic Railblade & Overdrive Gauntlets unlocked! Eclipse Judgment Burst is yours — switch freely from the Backpack.",

      "hud.stage": "STAGE {n} • {name}",
      "hud.weaponChip": "T{tier} • {short} LV.{lv}",
      "hud.hpFull": "HP FULL",
      "warning.kicker": "⚠ COLOSSAL THREAT DETECTED ⚠",
      "warning.title": "WARNING: GIANT BOSS",
      "toast.stageClear": "STAGE CLEAR — ENTER THE EXIT DOOR ON THE RIGHT!",
      "toast.royal": "GIANT BOSS VANQUISHED — ENTER THE ROYAL GRAND GATE!",
      "toast.dungeonGroup": "GROUP {label} — CLEAR THE AREA!",
      "toast.dungeonClear": "DUNGEON CLEARED — LOOT SECURED!",
      "toast.dungeonBoss": "DUNGEON BOSS AWAKENS — FINISH IT!",

      "settings.title": "⚙ SETTINGS & HUD",
      "settings.audio": "AUDIO MIXER",
      "settings.music": "Music (BGM)",
      "settings.sfx": "Effects (SFX)",
      "settings.controls": "CONTROLS & HUD LAYOUT",
      "settings.analog": "🕹 ANALOG STICK",
      "settings.dpad": "✚ D-PAD BUTTONS",
      "settings.scale": "Control Scale",
      "settings.opacity": "Control Opacity",
      "settings.weatherOn": "🌧 WEATHER FX: ON",
      "settings.weatherOff": "🌧 WEATHER FX: OFF",
      "settings.resetHud": "RESET HUD",
      "settings.dragLayout": "✥ DRAG-AND-DROP LAYOUT",
      "settings.language": "LANGUAGE",
      "settings.devAccess": "DEVELOPER ACCESS",
      "settings.devName": "Developer Name",
      "settings.devPass": "Password",
      "settings.unlockDev": "UNLOCK DEV",
      "settings.devAuthed": "★ DEVELOPER AUTHENTICATED — IVAN",
      "settings.devStatusOn": "● DEV ON — CHEATS & FULLSET LIVE",
      "settings.devStatusOff": "○ DEV OFF — CLEAN TEST MODE",
      "settings.devToggleOn": "DEV ON",
      "settings.devToggleOff": "DEV OFF",
      "settings.devOnHint": "All developer tools are live.",
      "settings.devOffHint": "Cheats disabled. Flip DEV ON to re-enable tools and the dev fullset.",
      "settings.jumpLevel": "Jump Level:",
      "settings.go": "GO",
      "settings.jumpFinal": "☠ JUMP TO FINAL LEVEL (LV. 50)",
      "settings.equipTier": "Equip Tier:",
      "settings.quick": "QUICK CHEATS",
      "settings.coins": "+2000 COINS",
      "settings.supplies": "REFILL POTION/APPLE",
      "settings.unlockAll": "UNLOCK LV 1–50",
      "settings.godOff": "GOD MODE: OFF",
      "settings.godOn": "GOD MODE: ON",
      "settings.heal": "FULL HEAL IN STAGE",
      "settings.unlockEverything": "★ UNLOCK EVERYTHING",
      "settings.infiniteOff": "INFINITE COINS: OFF",
      "settings.infiniteOn": "INFINITE COINS: ON",
      "settings.devFullsetOff": "DEV FULLSET: OFF",
      "settings.devFullsetOn": "DEV FULLSET: ON",
      "settings.guideTitle": "🎮 CONTROLS & BUTTON GUIDE",
      "settings.guideKeyboard": "💻 LAPTOP KEYBOARD",
      "settings.guideMobile": "📱 MOBILE TOUCH",
      "settings.guideFootnote": "Analog stick: drag anywhere on the pad — up = jump, down = fast-fall. D-pad mode swaps movement for ◀ ▶ + JUMP. Use DRAG-AND-DROP LAYOUT to reposition any button, plus Control Scale / Opacity to resize the HUD.",

      "pause.title": "GAME PAUSED",
      "pause.stage": "Stage {n} — {name}",
      "pause.resume": "RESUME",
      "pause.backpack": "🎒 BACKPACK & WEAPON SWITCH",
      "pause.settings": "⚙ CONTROLS & SETTINGS",
      "pause.restart": "RESTART STAGE",
      "pause.armory": "ARMORY",
      "pause.map": "EXIT TO MAP",
      "pause.dungeon": "⚔ DUNGEON TRAINING",

      "backpack.title": "🎒 BACKPACK",
      "backpack.close": "✕ CLOSE",
      "backpack.note": "Combat is paused while the backpack is open. Equip any unlocked weapon — older weapons are never lost.",
      "backpack.section": "WEAPON ARSENAL",
      "backpack.sectionSub": "(unlocked tiers can be switched anytime)",
      "backpack.potions": "🧪 Healing Potions",
      "backpack.apples": "🍎 Enchanted Apples",
      "backpack.hint": "Restock consumables in the ARMORY.",
      "backpack.equip": "EQUIP",
      "backpack.equipped": "EQUIPPED",
      "backpack.locked": "🔒 LOCKED",

      "victory.crownChapter": "👑 ROYAL CHAPTER CLEARED 👑",
      "victory.crownFinal": "👑 CAMPAIGN COMPLETE — FINAL VICTORY 👑",
      "victory.crownDungeon": "🏆 DUNGEON CLEARED 🏆",
      "victory.stage": "STAGE {n} CLEARED!",
      "victory.chapter": "CHAPTER {n} CONQUERED!",
      "victory.finalTitle": "ECLIPSE SOVEREIGN VANQUISHED!",
      "victory.finalSub": "You conquered all 50 Stages across 5 Chapters and mastered every Tier Ultimate! Replay any stage or race the Arsenal in Free-Play.",
      "victory.dungeonTitle": "VAULT RUN COMPLETE!",
      "victory.dungeonSub": "Loot secured. Run it again anytime to sharpen combos and farm coins.",
      "victory.nextUnlocked": "Stage {n} is now unlocked on the Campaign Map.",
      "victory.coins": "COINS EARNED",
      "victory.cores": "EVO CORES",
      "victory.combo": "MAX COMBO",
      "victory.evoBadge": "★ WEAPON EVOLVED ★",
      "victory.evoDesc": "Royal Grand Gate Resonance evolved your weapon to Lv. {lv}!",
      "victory.map": "CAMPAIGN MAP",
      "victory.armory": "ARMORY",
      "victory.next": "NEXT STAGE ▶",
      "victory.again": "RUN AGAIN ↻",

      "defeat.title": "DEFEATED",
      "defeat.sub": "Upgrade your weapon or stock Potions & Enchanted Apples in the Armory!",
      "defeat.map": "CAMPAIGN MAP",
      "defeat.armory": "ARMORY",
      "defeat.retry": "RETRY ↻",

      "wardrobe.heading": "WARDROBE & STYLE",
      "wardrobe.back": "◀ MAP",
      "wardrobe.title": "👕 WARDROBE",
      "wardrobe.preview": "LIVE PREVIEW",
      "wardrobe.baseFighter": "THE FIGHTER",
      "wardrobe.devForm": "THE ARCHITECT / SOVEREIGN DEV",
      "wardrobe.slots": "GEAR SLOTS",
      "wardrobe.colors": "COLOR DYE",
      "wardrobe.colorOutfit": "Outfit Color",
      "wardrobe.colorAccessory": "Accessory Color",
      "wardrobe.colorTrim": "Trim Glow",
      "wardrobe.buy": "BUY • {cost}G",
      "wardrobe.ownedBtn": "OWNED",
      "wardrobe.equip": "EQUIP",
      "wardrobe.equipped": "EQUIPPED",
      "wardrobe.free": "FREE",
      "wardrobe.devOnly": "DEVELOPER ONLY",
      "wardrobe.devSetLocked": "DEV MODE IS OFF",
      "wardrobe.devLocked": "DEVELOPER ONLY",
      "wardrobe.devLockNote": "Exclusive to Ivan. Log in via Settings → Developer Access, then flip DEV ON.",
      "wardrobe.devOffNote": "DEV is OFF. Turn DEV ON in Settings to equip this fullset.",
      "wardrobe.note": "Coins come from stages and the repeatable Dungeon. Starter gear is free; rare sets cost more but never lock older looks.",
      "wardrobe.devSetTitle": "Developer Exclusive Fullset",
      "wardrobe.devSetDesc": "The Architect / Sovereign Dev: celestial aura, glowing eyes, energy cloak, custom dash afterimages, and the Eden Relic weapon.",
      "wardrobe.devSetOn": "REMOVE DEV FULLSET",
      "wardrobe.devSetOff": "EQUIP DEV FULLSET",

      "dungeon.button": "⚔ DUNGEON",
      "dungeon.heading": "ETERNAL DUNGEON",
      "dungeon.subtitle": "REPEATABLE VAULT RUN",
      "dungeon.map": "VAULT MAP",
      "dungeon.objective": "OBJECTIVE: GROUP {label} →",
      "dungeon.objectiveBoss": "OBJECTIVE: DUNGEON BOSS →",
      "dungeon.clear": "DUNGEON CLEARED",
      "dungeon.start": "START RUN ▶",
      "dungeon.again": "RUN AGAIN ↻",
      "dungeon.back": "RETURN TO MAP",
      "dungeon.training": "TRAINING DUMMIES",
      "dungeon.note": "Unlimited replays. Warm up on the dummies, then clear Groups A → B → C and the Vault Boss for coins.",
      "dungeon.runTitle": "VAULT RUN",
      "dungeon.objA": "Brawlers & runners",
      "dungeon.objB": "Mixed squad + shields",
      "dungeon.objC": "Elite guard line",
      "dungeon.objBoss": "Vault Overseer",
      "dungeon.legendA": "GROUP A",
      "dungeon.legendB": "GROUP B",
      "dungeon.legendC": "GROUP C",
      "dungeon.legendBoss": "BOSS",
      "dungeon.mapDummies": "DUMMIES",
      "dungeon.mapGroup": "GROUP",
      "dungeon.mapBoss": "BOSS",
      "dungeon.mapStart": "START",

      "guide.move": "Move",
      "guide.jump": "Jump / Double Jump",
      "guide.fall": "Fast-Fall",
      "guide.attack": "ATK Combo",
      "guide.dash": "Dash / Dodge",
      "guide.skill": "Weapon Skill",
      "guide.ultimate": "Ultimate",
      "guide.potion": "Use Potion",
      "guide.apple": "Enchanted Apple",
      "guide.backpack": "Backpack",
      "guide.pause": "Pause",

      "common.coins": "GOLD COINS",
      "common.cores": "EVOLUTION CORES",
      "common.close": "✕ CLOSE"
    },

    id: {
      "title.badge": "AKSI 2D // 5 BABAK • LEVEL 1–50",
      "title.settings": "⚙ PENGATURAN",
      "title.kicker": "EVOLUSI SENJATA 10 LEVEL",
      "title.sub": "10 oleh Ivan",
      "title.startSub": "KETUK UNTUK MASUK",
      "title.audioOn": "SUARA: AKTIF",
      "title.audioOff": "SUARA: MATI",
      "title.controls": "MOBILE: ANALOG / D-PAD + SERANG/DASH/SKILL/ULT | PC: WASD + J/K/L/R + Q/E + B/ESC",
      "title.wardrobe": "👕 LEMARI",

      "levels.back": "◀ JUDUL",
      "levels.heading": "PETA KAMPANYE (LV. 1–50)",
      "levels.armory": "⚔ ARSENAL",
      "levels.wardrobe": "👕 LEMARI",
      "levels.dungeon": "⚔ DUNGEON",
      "levels.enter": "MASUK TAHAP ▶",
      "levels.reset": "RESET DATA",
      "levels.locked": "TERKUNCI",
      "levels.stage": "TAHAP {n}",
      "levels.boss": "BOS RAKSASA",
      "levels.finalBoss": "BOS FINAL",
      "levels.chapter": "BAB {id} — {name}",
      "levels.evoStatus": "Senjata Lv. {lv} ({tier}) — Berevolusi di Lv. {next} → {nextName}",
      "levels.evoMax": "Senjata Lv. {lv} ({tier}) — EVOLUSI MAKSIMAL",
      "levels.weaponBadge": "T{tier} • LV. {lv}",

      "armory.back": "◀ PETA",
      "armory.heading": "ARSENAL & TEMPA PERLENGKAPAN",
      "armory.currentTier": "TIER {tier}",
      "armory.level": "LV. {lv}",
      "armory.forge": "TEMPA SENJATA LV.+1 ({cost}G)",
      "armory.maxForTier": "MAKS TIER {tier} — SIAP EVOLUSI!",
      "armory.nextForm": "BENTUK BERIKUT • TIER {tier}",
      "armory.evolvesAt": "Berevolusi di Lv. {lv}",
      "armory.potionTitle": "Ramuan Penyembuh ({stock})",
      "armory.potionDesc": "Memulihkan ~45% HP maksimal seketika (CD 9 dtk)",
      "armory.appleTitle": "Apel Terpesona ({stock})",
      "armory.appleDesc": "Perisai 10 dtk + regen HP + kurangi damage 35%",
      "armory.buyPotion": "BELI +1 • 35G",
      "armory.buyApple": "BELI +1 • 90G",
      "armory.evoTitle": "EVOLUSI KE TIER {tier}: {name}",
      "armory.evoCore": "Inti Evolusi siap! Picu evolusi instan ke Lv. {lv}.",
      "armory.evoLevel": "Senjata di Lv. {lv}! Berevolusi ke Tier {tier} dengan {cost}G.",
      "armory.evoLocked": "Kalahkan Bos Raksasa Lv. {lv} & masuk Gerbang Agung, atau tempa sampai Lv. {next}.",
      "armory.evoButtonCore": "EVOLUSI (1 ◆ INTI)",
      "armory.evoButtonCoin": "EVOLUSI ({cost}G)",
      "armory.evoButtonLocked": "TERKUNCI (LV. {next})",
      "armory.maxTier": "TIER MAKS",
      "armory.apexTitle": "TIER 5 PUNCAK TERCAPAI",
      "armory.apexSub": "Railblade Mitos & Gauntlet Overdrive terbuka! Ledakan Gerhana jadi milikmu — ganti bebas dari Tas Punggung.",

      "hud.stage": "TAHAP {n} • {name}",
      "hud.weaponChip": "T{tier} • {short} LV.{lv}",
      "hud.hpFull": "HP PENUH",
      "warning.kicker": "⚠ ANCAMAN KOLOSAL TERDETEKSI ⚠",
      "warning.title": "AWAS: BOS RAKSASA",
      "toast.stageClear": "TAHAP SELESAI — MASUKI PINTU KELUAR DI KANAN!",
      "toast.royal": "BOS RAKSASA TUMBANG — MASUKI GERBANG AGUNG!",
      "toast.dungeonGroup": "GRUP {label} — BERSIHKAN AREA!",
      "toast.dungeonClear": "DUNGEON SELESAI — LOOT AMAN!",
      "toast.dungeonBoss": "BOS DUNGEON BANGUN — HABISI!",

      "settings.title": "⚙ PENGATURAN & HUD",
      "settings.audio": "PENGATURAN SUARA",
      "settings.music": "Musik (BGM)",
      "settings.sfx": "Efek (SFX)",
      "settings.controls": "KONTROL & TATA LETAK HUD",
      "settings.analog": "🕹 STIK ANALOG",
      "settings.dpad": "✚ TOMBOL D-PAD",
      "settings.scale": "Skala Kontrol",
      "settings.opacity": "Opasitas Kontrol",
      "settings.weatherOn": "🌧 EFEK CUACA: AKTIF",
      "settings.weatherOff": "🌧 EFEK CUACA: MATI",
      "settings.resetHud": "RESET HUD",
      "settings.dragLayout": "✥ ATUR TATA LETAK SERET",
      "settings.language": "BAHASA",
      "settings.devAccess": "AKSES DEVELOPER",
      "settings.devName": "Nama Developer",
      "settings.devPass": "Kata Sandi",
      "settings.unlockDev": "BUKA DEV",
      "settings.devAuthed": "★ DEVELOPER TERAUTENTIKASI — IVAN",
      "settings.devStatusOn": "● DEV ON — CHEAT & FULLSET AKTIF",
      "settings.devStatusOff": "○ DEV OFF — MODE TES BERSIH",
      "settings.devToggleOn": "DEV ON",
      "settings.devToggleOff": "DEV OFF",
      "settings.devOnHint": "Semua alat developer aktif.",
      "settings.devOffHint": "Cheat nonaktif. Nyalakan DEV ON untuk mengaktifkan alat & fullset dev.",
      "settings.jumpLevel": "Lompat Level:",
      "settings.go": "JALAN",
      "settings.jumpFinal": "☠ LOMPAT KE LEVEL FINAL (LV. 50)",
      "settings.equipTier": "Pakai Tier:",
      "settings.quick": "CHEAT CEPAT",
      "settings.coins": "+2000 KOIN",
      "settings.supplies": "ISI ULANG RAMUAN/APEL",
      "settings.unlockAll": "BUKA LV 1–50",
      "settings.godOff": "MODE DEWA: MATI",
      "settings.godOn": "MODE DEWA: AKTIF",
      "settings.heal": "PULIHKAN PENUH DI TAHAP",
      "settings.unlockEverything": "★ BUKA SEMUANYA",
      "settings.infiniteOff": "KOIN TAK TERBATAS: MATI",
      "settings.infiniteOn": "KOIN TAK TERBATAS: AKTIF",
      "settings.devFullsetOff": "FULLSET DEV: MATI",
      "settings.devFullsetOn": "FULLSET DEV: AKTIF",
      "settings.guideTitle": "🎮 PANDUAN KONTROL & TOMBOL",
      "settings.guideKeyboard": "💻 KEYBOARD LAPTOP",
      "settings.guideMobile": "📱 SENTUHAN MOBILE",
      "settings.guideFootnote": "Stik analog: seret di mana saja pada pad — atas = lompat, bawah = jatuh cepat. Mode D-pad mengganti gerak jadi ◀ ▶ + JUMP. Pakai ATUR TATA LETAK SERET untuk memindah tombol, plus Skala / Opasitas Kontrol untuk mengatur HUD.",

      "pause.title": "PERMAINAN DIJEDA",
      "pause.stage": "Tahap {n} — {name}",
      "pause.resume": "LANJUTKAN",
      "pause.backpack": "🎒 TAS & GANTI SENJATA",
      "pause.settings": "⚙ KONTROL & PENGATURAN",
      "pause.restart": "ULANGI TAHAP",
      "pause.armory": "ARSENAL",
      "pause.map": "KELUAR KE PETA",
      "pause.dungeon": "⚔ LATIHAN DUNGEON",

      "backpack.title": "🎒 TAS PUNGGUNG",
      "backpack.close": "✕ TUTUP",
      "backpack.note": "Pertarungan dijeda saat tas terbuka. Pakai senjata apa pun yang sudah terbuka — senjata lama tidak pernah hilang.",
      "backpack.section": "ARSENAL SENJATA",
      "backpack.sectionSub": "(tier terbuka bisa diganti kapan saja)",
      "backpack.potions": "🧪 Ramuan Penyembuh",
      "backpack.apples": "🍎 Apel Terpesona",
      "backpack.hint": "Isi ulang ramuan di ARSENAL.",
      "backpack.equip": "PAKAI",
      "backpack.equipped": "DIPAKAI",
      "backpack.locked": "🔒 TERKUNCI",

      "victory.crownChapter": "👑 BABAK ROYAL SELESAI 👑",
      "victory.crownFinal": "👑 KAMPANYE TUNTAS — KEMENANGAN AKHIR 👑",
      "victory.crownDungeon": "🏆 DUNGEON DIBERSIHKAN 🏆",
      "victory.stage": "TAHAP {n} SELESAI!",
      "victory.chapter": "BABAK {n} DITAKLUKKAN!",
      "victory.finalTitle": "PENGGUASA GERHANA TUMBANG!",
      "victory.finalSub": "Kamu menaklukkan 50 tahap di 5 babak dan menguasai semua Ultimate Tier! Ulangi tahap mana pun atau asah Arsenal di mode bebas.",
      "victory.dungeonTitle": "PUTARAN VAULT SELESAI!",
      "victory.dungeonSub": "Loot aman. Ulangi kapan saja untuk mengasah kombo dan mengumpulkan koin.",
      "victory.nextUnlocked": "Tahap {n} terbuka di Peta Kampanye.",
      "victory.coins": "KOIN DIDAPAT",
      "victory.cores": "INTI EVO",
      "victory.combo": "KOMBO MAKS",
      "victory.evoBadge": "★ SENJATA BER-EVOLUSI ★",
      "victory.evoDesc": "Resonansi Gerbang Agung mengevolusikan senjatamu ke Lv. {lv}!",
      "victory.map": "PETA KAMPANYE",
      "victory.armory": "ARSENAL",
      "victory.next": "TAHAP BERIKUT ▶",
      "victory.again": "ULANGI RUN ↻",

      "defeat.title": "KALAH",
      "defeat.sub": "Tempa senjata atau isi Ramuan & Apel Terpesona di Arsenal!",
      "defeat.map": "PETA KAMPANYE",
      "defeat.armory": "ARSENAL",
      "defeat.retry": "COBA LAGI ↻",

      "wardrobe.heading": "LEMARI & GAYA",
      "wardrobe.back": "◀ PETA",
      "wardrobe.title": "👕 LEMARI",
      "wardrobe.preview": "PRATINJAU LANGSUNG",
      "wardrobe.baseFighter": "SANG PETARUNG",
      "wardrobe.devForm": "THE ARCHITECT / SOVEREIGN DEV",
      "wardrobe.slots": "SLOT PERLENGKAPAN",
      "wardrobe.colors": "PEWARNAAN",
      "wardrobe.colorOutfit": "Warna Pakaian",
      "wardrobe.colorAccessory": "Warna Aksesori",
      "wardrobe.colorTrim": "Kilau Trim",
      "wardrobe.buy": "BELI • {cost}G",
      "wardrobe.ownedBtn": "DIMILIKI",
      "wardrobe.equip": "PAKAI",
      "wardrobe.equipped": "DIPAKAI",
      "wardrobe.free": "GRATIS",
      "wardrobe.devOnly": "KHUSUS DEVELOPER",
      "wardrobe.devSetLocked": "MODE DEV MATI",
      "wardrobe.devLocked": "KHUSUS DEVELOPER",
      "wardrobe.devLockNote": "Eksklusif Ivan. Masuk lewat Pengaturan → Akses Developer, lalu nyalakan DEV ON.",
      "wardrobe.devOffNote": "DEV MATI. Nyalakan DEV ON di Pengaturan untuk memakai fullset ini.",
      "wardrobe.note": "Koin didapat dari tahap dan Dungeon yang bisa diulang. Perlengkapan pemula gratis; set langka lebih mahal tapi tidak pernah menghapus gaya lama.",
      "wardrobe.devSetTitle": "Fullset Eksklusif Developer",
      "wardrobe.devSetDesc": "The Architect / Sovereign Dev: aura surgawi, mata menyala, jubah energi, bayangan dash khusus, dan senjata Relik Eden.",
      "wardrobe.devSetOn": "LEPAS FULLSET DEV",
      "wardrobe.devSetOff": "PAKAI FULLSET DEV",

      "dungeon.button": "⚔ DUNGEON",
      "dungeon.heading": "DUNGEON ABADI",
      "dungeon.subtitle": "PUTARAN VAULT YANG BISA DIULANG",
      "dungeon.map": "PETA VAULT",
      "dungeon.objective": "TUJUAN: GRUP {label} →",
      "dungeon.objectiveBoss": "TUJUAN: BOS DUNGEON →",
      "dungeon.clear": "DUNGEON SELESAI",
      "dungeon.start": "MULAI RUN ▶",
      "dungeon.again": "ULANGI RUN ↻",
      "dungeon.back": "KEMBALI KE PETA",
      "dungeon.training": "BONEKA LATIHAN",
      "dungeon.note": "Bisa diulang tanpa batas. Pemanasan di boneka, lalu bersihkan Grup A → B → C dan Bos Vault demi koin.",
      "dungeon.runTitle": "PUTARAN VAULT",
      "dungeon.objA": "Penyerang & pelari",
      "dungeon.objB": "Pasukan campuran + perisai",
      "dungeon.objC": "Garis pengawal elit",
      "dungeon.objBoss": "Pengawas Vault",
      "dungeon.legendA": "GRUP A",
      "dungeon.legendB": "GRUP B",
      "dungeon.legendC": "GRUP C",
      "dungeon.legendBoss": "BOS",
      "dungeon.mapDummies": "BONEKA",
      "dungeon.mapGroup": "GRUP",
      "dungeon.mapBoss": "BOS",
      "dungeon.mapStart": "MULAI",

      "guide.move": "Gerak",
      "guide.jump": "Lompat / Lompat Ganda",
      "guide.fall": "Jatuh Cepat",
      "guide.attack": "Kombo Serang",
      "guide.dash": "Dash / Mengelak",
      "guide.skill": "Skill Senjata",
      "guide.ultimate": "Ultimate",
      "guide.potion": "Pakai Ramuan",
      "guide.apple": "Apel Terpesona",
      "guide.backpack": "Tas Punggung",
      "guide.pause": "Jeda",

      "common.coins": "KOIN EMAS",
      "common.cores": "INTI EVOLUSI",
      "common.close": "✕ TUTUP"
    }
  };

  const GUIDE = {
    en: {
      keyboard: [
        ["guide.move", "<kbd>A</kbd><kbd>D</kbd> or <kbd>←</kbd><kbd>→</kbd>"],
        ["guide.jump", "<kbd>W</kbd> or <kbd>Space</kbd> (tap twice)"],
        ["guide.fall", "<kbd>S</kbd> / <kbd>↓</kbd> while airborne"],
        ["guide.attack", "<kbd>J</kbd> / <kbd>Z</kbd> — 3-hit chain"],
        ["guide.dash", "<kbd>K</kbd> / <kbd>X</kbd> / <kbd>Shift</kbd>"],
        ["guide.skill", "<kbd>L</kbd> / <kbd>C</kbd> — Whirlwind & tier skills"],
        ["guide.ultimate", "<kbd>R</kbd> — when the gold gauge is full"],
        ["guide.potion", "<kbd>Q</kbd> / <kbd>1</kbd>"],
        ["guide.apple", "<kbd>E</kbd> / <kbd>2</kbd>"],
        ["guide.backpack", "<kbd>B</kbd> — pauses combat"],
        ["guide.pause", "<kbd>Esc</kbd> / <kbd>P</kbd>"]
      ],
      mobile: [
        ["guide.move", "Drag the analog stick, or hold ◀ ▶ in D-pad mode"],
        ["guide.jump", "Push the stick ▲ (or tap JUMP) twice"],
        ["guide.fall", "Push the stick ▼ while airborne"],
        ["guide.attack", "Tap ATK repeatedly — 3-hit chain"],
        ["guide.dash", "Tap ⚡ DASH — brief invincibility"],
        ["guide.skill", "Tap ✦ SKILL (Whirlwind at Tier 1)"],
        ["guide.ultimate", "Tap ☄ ULT when the gold gauge is full"],
        ["guide.potion", "Tap 🧪 POTION"],
        ["guide.apple", "Tap 🍎 APPLE"],
        ["guide.backpack", "Tap 🎒 in the top bar (pauses combat)"],
        ["guide.pause", "Tap ⏸ in the top bar"]
      ]
    },
    id: {
      keyboard: [
        ["guide.move", "<kbd>A</kbd><kbd>D</kbd> atau <kbd>←</kbd><kbd>→</kbd>"],
        ["guide.jump", "<kbd>W</kbd> atau <kbd>Space</kbd> (dua kali)"],
        ["guide.fall", "<kbd>S</kbd> / <kbd>↓</kbd> saat di udara"],
        ["guide.attack", "<kbd>J</kbd> / <kbd>Z</kbd> — kombo 3 pukulan"],
        ["guide.dash", "<kbd>K</kbd> / <kbd>X</kbd> / <kbd>Shift</kbd>"],
        ["guide.skill", "<kbd>L</kbd> / <kbd>C</kbd> — Badai Putar & skill tier"],
        ["guide.ultimate", "<kbd>R</kbd> — saat meter emas penuh"],
        ["guide.potion", "<kbd>Q</kbd> / <kbd>1</kbd>"],
        ["guide.apple", "<kbd>E</kbd> / <kbd>2</kbd>"],
        ["guide.backpack", "<kbd>B</kbd> — menjeda pertarungan"],
        ["guide.pause", "<kbd>Esc</kbd> / <kbd>P</kbd>"]
      ],
      mobile: [
        ["guide.move", "Seret stik analog, atau tahan ◀ ▶ di mode D-pad"],
        ["guide.jump", "Dorong stik ▲ (atau ketuk JUMP) dua kali"],
        ["guide.fall", "Dorong stik ▼ saat di udara"],
        ["guide.attack", "Ketuk ATK berulang — kombo 3 pukulan"],
        ["guide.dash", "Ketuk ⚡ DASH — kebal sebentar"],
        ["guide.skill", "Ketuk ✦ SKILL (Badai Putar di Tier 1)"],
        ["guide.ultimate", "Ketuk ☄ ULT saat meter emas penuh"],
        ["guide.potion", "Ketuk 🧪 POTION"],
        ["guide.apple", "Ketuk 🍎 APPLE"],
        ["guide.backpack", "Ketuk 🎒 di bilah atas (jeda pertarungan)"],
        ["guide.pause", "Ketuk ⏸ di bilah atas"]
      ]
    }
  };

  let currentLang = "en";

  function normalizeLang(lang) {
    return lang === "id" ? "id" : "en";
  }

  function setLanguage(lang) {
    currentLang = normalizeLang(lang);
    return currentLang;
  }

  function getLanguage() {
    return currentLang;
  }

  function t(key, params) {
    const table = DICT[currentLang] || DICT.en;
    let str = table[key];
    if (str === undefined) str = DICT.en[key];
    if (str === undefined) str = key;
    if (params) {
      str = str.replace(/\{(\w+)\}/g, (match, name) =>
        params[name] !== undefined ? String(params[name]) : match
      );
    }
    return str;
  }

  function pick(en, id) {
    if (currentLang === "id" && id) return id;
    return en;
  }

  function applyStatic(root) {
    const scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const text = t(key);
      if (el.hasAttribute("data-i18n-html")) el.innerHTML = text;
      else el.textContent = text;
    });
    scope.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
    });
    document.documentElement.lang = currentLang;
  }

  function guide(lang) {
    return GUIDE[normalizeLang(lang || currentLang)] || GUIDE.en;
  }

  function chapterName(chapter) {
    return chapter ? pick(chapter.name, chapter.nameId) : "";
  }

  function bossName(boss) {
    return boss ? pick(boss.name, boss.nameId) : "";
  }

  function bossTitle(boss) {
    return boss ? pick(boss.title, boss.titleId) : "";
  }

  function weaponName(tierDef) {
    return tierDef ? pick(tierDef.name, tierDef.nameId) : "";
  }
  function weaponShort(tierDef) {
    return tierDef ? pick(tierDef.shortName, tierDef.shortNameId) : "";
  }
  function weaponDesc(tierDef) {
    return tierDef ? pick(tierDef.desc, tierDef.descId) : "";
  }
  function weaponPerk(tierDef) {
    return tierDef ? pick(tierDef.perk, tierDef.perkId) : "";
  }
  function specialName(tierDef) {
    return tierDef ? pick(tierDef.specialName, tierDef.specialNameId) : "";
  }
  function ultimateName(tierDef) {
    return tierDef ? pick(tierDef.ultimate.name, tierDef.ultimate.nameId) : "";
  }
  function ultimateDesc(tierDef) {
    return tierDef ? pick(tierDef.ultimate.desc, tierDef.ultimate.descId) : "";
  }
  function upgradeTitle(def) {
    return def ? pick(def.title, def.titleId) : "";
  }
  function upgradeDesc(def) {
    return def ? pick(def.desc, def.descId) : "";
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.I18n = {
    setLanguage,
    getLanguage,
    normalizeLang,
    t,
    pick,
    applyStatic,
    guide,
    chapterName,
    bossName,
    bossTitle,
    weaponName,
    weaponShort,
    weaponDesc,
    weaponPerk,
    specialName,
    ultimateName,
    ultimateDesc,
    upgradeTitle,
    upgradeDesc
  };
})(window);
