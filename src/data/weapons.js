(function (global) {
  "use strict";

  const WEAPON_TIERS = [
    {
      tier: 1,
      minLevel: 1,
      maxLevel: 10,
      nextMilestone: 11,
      name: "Iron-Bound Bo Staff",
      nameId: "Tongkat Bo Berikat Besi",
      shortName: "BO STAFF",
      shortNameId: "TONGKAT BO",
      desc: "Rusty iron pipe & wooden bo staff. Crisp 3-hit combo strikes.",
      descId: "Pipa besi tua dan tongkat bo kayu. Kombo tiga pukulan yang renyah.",
      perk: "Balanced 3-hit melee combo",
      perkId: "Kombo mele tiga pukulan seimbang",
      specialName: "WHIRLWIND",
      specialNameId: "BADAI PUTAR",
      specialDesc: "360-degree spinning sweep knocking back nearby foes.",
      specialDescId: "Sabetan berputar 360° yang melempar musuh di sekitar.",
      ultimate: {
        name: "CRUSHING SEISMIC SLAM",
        nameId: "HANTAMAN SEISMIK",
        shortLabel: "SEISMIC",
        desc: "Leap-slam the ground for a 360° quake that stuns every nearby enemy.",
        descId: "Lompat lalu hantam tanah: gempa 360° menstun semua musuh di sekitar.",
        cooldown: 5.0,
        duration: 1.05,
        hitAt: 0.42
      },
      trailColor: "#d9e4ff",
      glowColor: "#7aa7ff",
      baseDamage: 20,
      baseReach: 82,
      attackRate: 1.0,
      critBase: 0.10,
      piercesShield: false,
      shootsWave: false
    },
    {
      tier: 2,
      minLevel: 11,
      maxLevel: 20,
      nextMilestone: 21,
      name: "Shadow Steel Katana",
      nameId: "Katana Baja Bayangan",
      shortName: "STEEL KATANA",
      shortNameId: "KATANA BAJA",
      desc: "Steel Katana & Twin Street Tonfas. Fast slashes, dash-strike & crit sparks.",
      descId: "Katana baja dan tonfa jalanan kembar. Tebasan cepat, serangan dash, dan percikan kritikal.",
      perk: "Faster slashes, dash-strike & crit sparks",
      perkId: "Tebasan lebih cepat, serangan dash & percikan kritikal",
      specialName: "IAIDO FLASH",
      specialNameId: "KILAT IAIDO",
      specialDesc: "High-speed piercing dash slash slicing through enemies in line.",
      specialDescId: "Tebasan dash menusuk berkecepatan tinggi yang membelah musuh dalam satu garis.",
      ultimate: {
        name: "PHANTOM SLASH FLURRY",
        nameId: "BADAI TEBASAN FANTUM",
        shortLabel: "PHANTOM",
        desc: "Blink through every nearby foe in a storm of phantom katana slashes.",
        descId: "Bergegas melewati setiap musuh di sekitar dalam badai tebasan katana fantum.",
        cooldown: 5.0,
        duration: 1.0,
        hitAt: 0.40
      },
      trailColor: "#6bf2ff",
      glowColor: "#25c7ff",
      baseDamage: 36,
      baseReach: 98,
      attackRate: 1.24,
      critBase: 0.18,
      piercesShield: false,
      shootsWave: false
    },
    {
      tier: 3,
      minLevel: 21,
      maxLevel: 30,
      nextMilestone: 31,
      name: "Crimson Great Cleaver",
      nameId: "Golok Raksasa Merah",
      shortName: "GREAT CLEAVER",
      shortNameId: "GOLOK MERAH",
      desc: "Heavy Great Cleaver & Dual Chain Blades. Wide cleave arcs and mid-range pull.",
      descId: "Golok raksasa dan bilah rantai kembar. Tebasan lebar dan tarikan jarak menengah.",
      perk: "Wide cleave arc & mid-range chain pull",
      perkId: "Busur tebasan lebar & tarikan rantai jarak menengah",
      specialName: "ABYSS PULL",
      specialNameId: "TARIKAN JURANG",
      specialDesc: "Yanks distant enemies inward before unleashing a heavy cleave.",
      specialDescId: "Menyeret musuh jauh ke dalam sebelum melepaskan tebasan berat.",
      ultimate: {
        name: "TEMPEST CLEAVE & PULL",
        nameId: "TEMPEST: TEBAS & TARIK",
        shortLabel: "TEMPEST",
        desc: "Chain-hook a vortex that drags all foes in, then rend them with triple cleaves.",
        descId: "Kait rantai membentuk pusaran yang menyeret semua musuh, lalu tiga tebasan membelah mereka.",
        cooldown: 5.2,
        duration: 1.15,
        hitAt: 0.44
      },
      trailColor: "#ff6978",
      glowColor: "#ff294f",
      baseDamage: 58,
      baseReach: 120,
      attackRate: 1.12,
      critBase: 0.22,
      piercesShield: false,
      shootsWave: false
    },
    {
      tier: 4,
      minLevel: 31,
      maxLevel: 40,
      nextMilestone: 41,
      name: "Arc Plasma Halberd",
      nameId: "Halberd Plasma Busur",
      shortName: "PLASMA HALBERD",
      shortNameId: "HALBERD PLASMA",
      desc: "Plasma/Arc Halberd & Riot Shotgun-Blade. Fires shockwaves, breaks shields & AoE bursts.",
      descId: "Halberd plasma dan pedang-senapan anti-rusuh. Menembak gelombang kejut, pecah perisai, dan ledakan AoE.",
      perk: "Shockwave projectiles, shield break & AoE burst",
      perkId: "Proyektil gelombang kejut, pecah perisai & ledakan AoE",
      specialName: "PLASMA SURGE",
      specialNameId: "LONJAKAN PLASMA",
      specialDesc: "Fires dual piercing plasma shockwaves and an armor-shattering detonation.",
      specialDescId: "Menembakkan dua gelombang plasma menusuk dan detonasi penghancur zirah.",
      ultimate: {
        name: "VOLT-ARC OVERDRIVE",
        nameId: "OVERDRIVE VOLT-ARC",
        shortLabel: "VOLT-ARC",
        desc: "Overcharge the halberd: chain lightning storm plus twin plasma shockwaves.",
        descId: "Halberd overcharge: badai petir berantai plus dua gelombang plasma.",
        cooldown: 5.2,
        duration: 1.1,
        hitAt: 0.42
      },
      trailColor: "#c58aff",
      glowColor: "#9c4dff",
      baseDamage: 88,
      baseReach: 138,
      attackRate: 1.24,
      critBase: 0.28,
      piercesShield: true,
      shootsWave: true
    },
    {
      tier: 5,
      minLevel: 41,
      maxLevel: 50,
      nextMilestone: null,
      name: "Mythic Railblade",
      nameId: "Railblade Mitos",
      shortName: "RAILBLADE",
      shortNameId: "RAILBLADE",
      desc: "Mythic Railblade & Overdrive Gauntlets. Hypersonic rail slashes and eclipse judgment beams.",
      descId: "Railblade mitos dan Gauntlet Overdrive. Tebasan rel hipersonik dan sinar penghakiman gerhana.",
      perk: "Hypersonic slashes, eclipse beam & gauntlet blast",
      perkId: "Tebasan hipersonik, sinar gerhana & ledakan gauntlet",
      specialName: "RAIL OVERDRIVE",
      specialNameId: "OVERDRIVE REL",
      specialDesc: "Blink-slashes through foes and detonates an overdrive gauntlet burst.",
      specialDescId: "Tebas-bergegas menembus musuh lalu meledakkan burst gauntlet overdrive.",
      ultimate: {
        name: "ECLIPSE JUDGMENT BURST",
        nameId: "PENGHUKUMAN GERHANA",
        shortLabel: "ECLIPSE",
        desc: "Call down a total eclipse and fire judgment rail beams across the battlefield.",
        descId: "Memanggil gerhana total dan menembakkan sinar rel penghakiman ke seluruh medan.",
        cooldown: 5.4,
        duration: 1.25,
        hitAt: 0.46
      },
      trailColor: "#ffe066",
      glowColor: "#ffb703",
      baseDamage: 125,
      baseReach: 150,
      attackRate: 1.32,
      critBase: 0.30,
      piercesShield: true,
      shootsWave: true
    }
  ];

  const UPGRADE_DEFS = [
    {
      key: "damage",
      title: "Edge Tempering",
      titleId: "Tempa Mata Pisau",
      desc: "+10% Base Attack & Skill Damage per rank.",
      descId: "+10% Serangan Dasar & Skill per rank.",
      maxRank: 15,
      baseCost: 50,
      costGrowth: 1.32
    },
    {
      key: "speed",
      title: "Kinetic Reflex",
      titleId: "Refleks Kinetik",
      desc: "+5% Attack Speed & Dash Recovery.",
      descId: "+5% Kecepatan Serang & Pemulihan Dash.",
      maxRank: 12,
      baseCost: 55,
      costGrowth: 1.35
    },
    {
      key: "crit",
      title: "Lethal Precision",
      titleId: "Presisi Mematikan",
      desc: "+3.5% Critical Strike Chance & Crit Power.",
      descId: "+3,5% Peluang Kritikal & Daya Kritikal.",
      maxRank: 12,
      baseCost: 60,
      costGrowth: 1.34
    },
    {
      key: "special",
      title: "Core Resonance",
      titleId: "Resonansi Inti",
      desc: "+14% Special & Ultimate Power, +8 Max Energy.",
      descId: "+14% Daya Special & Ultimate, +8 Energi Maks.",
      maxRank: 12,
      baseCost: 65,
      costGrowth: 1.36
    }
  ];

  const MAX_WEAPON_TIER = WEAPON_TIERS.length;

  function getMaxUnlockedTier(save) {
    return getTierForWeaponLevel(save ? save.weaponLevel : 1).tier;
  }

  function getEffectiveTierNumber(save) {
    if (save && save.devUnlocked && save.devActive && save.forcedTierOverride > 0) {
      return Math.min(MAX_WEAPON_TIER, save.forcedTierOverride);
    }
    const maxTier = getMaxUnlockedTier(save);
    const equipped = Math.round(Number(save && save.equippedTier) || 0);
    if (equipped >= 1 && equipped <= maxTier) return equipped;
    return maxTier;
  }

  function getTierForWeaponLevel(weaponLevel) {
    const lv = Math.max(1, Number(weaponLevel) || 1);
    for (let i = WEAPON_TIERS.length - 1; i >= 0; i--) {
      if (lv >= WEAPON_TIERS[i].minLevel) return WEAPON_TIERS[i];
    }
    return WEAPON_TIERS[0];
  }

  function getTierByNumber(tierNum) {
    return WEAPON_TIERS.find((t) => t.tier === tierNum) || WEAPON_TIERS[0];
  }

  function getNextTier(currentTierNum) {
    return WEAPON_TIERS.find((t) => t.tier === currentTierNum + 1) || null;
  }

  function getWeaponLevelUpCost(weaponLevel) {
    return Math.round(55 * Math.pow(1.16, Math.max(0, weaponLevel - 1)));
  }

  function getUpgradeCost(def, rank) {
    return Math.round(def.baseCost * Math.pow(def.costGrowth, rank));
  }

  function computePlayerWeaponStats(save) {
    const effTierNum = getEffectiveTierNumber(save);
    const tierDef = getTierByNumber(effTierNum);
    const globalLevel = Math.max(1, Number(save.weaponLevel) || 1);
    // Damage scales within the equipped tier's own level band so lower-tier
    // weapons remain sidegrades instead of silently outscaling higher tiers.
    const damageLevel = Math.max(tierDef.minLevel, Math.min(tierDef.maxLevel, globalLevel));
    const up = save.upgrades || { damage: 0, speed: 0, crit: 0, special: 0 };
    const levelScale = 1 + (damageLevel - 1) * 0.085;
    const damage = Math.round(tierDef.baseDamage * levelScale * (1 + up.damage * 0.1));
    const attackRate = tierDef.attackRate * (1 + up.speed * 0.05);
    const critChance = Math.min(0.85, tierDef.critBase + up.crit * 0.035);
    const critMult = 1.65 + up.crit * 0.06;
    const specialMult = 1 + up.special * 0.14;
    const maxHp = 120 + (globalLevel - 1) * 6;
    const maxEnergy = 100 + up.special * 8;

    // Balanced Cooldowns per spec:
    // Dash ~1.8s–2.2s | Special ~5.5s–7.5s | Potion ~9s | Enchanted Apple ~22s
    const dashCooldown = Math.max(1.75, 2.05 * Math.pow(0.98, up.speed));
    const specialCooldown = Math.max(5.5, 6.6 * Math.pow(0.98, up.special));

    return {
      tierDef,
      weaponLevel: globalLevel,
      damage,
      reach: tierDef.baseReach,
      attackRate,
      critChance,
      critMult,
      specialMult,
      maxHp,
      maxEnergy,
      dashCooldown,
      specialCooldown,
      potionCooldown: 9.0,
      appleCooldown: 22.0,
      piercesShield: tierDef.piercesShield,
      shootsWave: tierDef.shootsWave,
      ultimateName: tierDef.ultimate.name,
      ultimateShortLabel: tierDef.ultimate.shortLabel,
      ultimateDesc: tierDef.ultimate.desc,
      ultimateCooldown: tierDef.ultimate.cooldown,
      ultimateDuration: tierDef.ultimate.duration,
      ultimateHitAt: tierDef.ultimate.hitAt
    };
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.Weapons = {
    WEAPON_TIERS,
    UPGRADE_DEFS,
    MAX_WEAPON_TIER,
    getMaxUnlockedTier,
    getEffectiveTierNumber,
    getTierForWeaponLevel,
    getTierByNumber,
    getNextTier,
    getWeaponLevelUpCost,
    getUpgradeCost,
    computePlayerWeaponStats
  };
})(window);
