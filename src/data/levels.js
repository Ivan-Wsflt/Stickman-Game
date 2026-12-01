(function (global) {
  "use strict";

  const MAX_CAMPAIGN_LEVEL = 50;

  const CHAPTERS = [
    {
      id: 1,
      name: "URBAN ROOFTOPS & NIGHT CITY",
      nameId: "ATAP KOTA & KOTA MALAM",
      levelRange: [1, 10],
      skyTop: "#111d3e",
      skyBottom: "#3a2a55",
      horizonGlow: "#ff7a4a",
      accentColor: "#ff8c42",
      floorColor: "#1f2740",
      floorTrim: "#596d98",
      bossName: "IRON JUGGERNAUT",
      bossNameId: "JUGGERNAUT BESI",
      bossTitle: "ROOFTOP SIEGE TITAN",
      bossTitleId: "TITAN PENGEPUNG ATAP",
      bossColor: "#ff5a36",
      bossCore: "#ffe169"
    },
    {
      id: 2,
      name: "INDUSTRIAL RAIN & NEON DISTRICT",
      nameId: "DISTRIK NEON & HUJAN INDUSTRI",
      levelRange: [11, 20],
      skyTop: "#081c28",
      skyBottom: "#17414f",
      horizonGlow: "#37e0d0",
      accentColor: "#38e8ff",
      floorColor: "#1a2733",
      floorTrim: "#3f6e7d",
      bossName: "FURNACE TITAN",
      bossNameId: "TITAN TUNGKU",
      bossTitle: "SMELTER OVERLORD",
      bossTitleId: "PENGGUASA PELEBUR",
      bossColor: "#38e8ff",
      bossCore: "#ff9f1c"
    },
    {
      id: 3,
      name: "SUNKEN RUINS & MIST CANYON",
      nameId: "RERUNTUHAN TENGGELAM & KANON KABUT",
      levelRange: [21, 30],
      skyTop: "#082a2c",
      skyBottom: "#1c4b46",
      horizonGlow: "#7cf2c8",
      accentColor: "#4ade9e",
      floorColor: "#16282a",
      floorTrim: "#3d6a60",
      bossName: "ABYSS WARDEN",
      bossNameId: "PENJAGA JURANG",
      bossTitle: "DROWNED TITAN OF THE MIST",
      bossTitleId: "TITAN KABUT YANG TENGGELAM",
      bossColor: "#3ce0b0",
      bossCore: "#b9ffd9"
    },
    {
      id: 4,
      name: "CYBER CITADEL & ASH STORM",
      nameId: "BENTENG SIBER & BADAI ABU",
      levelRange: [31, 40],
      skyTop: "#2a1008",
      skyBottom: "#5c2410",
      horizonGlow: "#ff9548",
      accentColor: "#ff9f1c",
      floorColor: "#261a17",
      floorTrim: "#7a4a33",
      bossName: "CYBER COLOSSUS",
      bossNameId: "KOLOSUS SIBER",
      bossTitle: "OMEGA WARFRAME OVERLORD",
      bossTitleId: "OVERLORD PERANG OMEGA",
      bossColor: "#ff7a2e",
      bossCore: "#ffe9a8"
    },
    {
      id: 5,
      name: "SKY SANCTUM & ECLIPSE TEMPEST",
      nameId: "SUAKA LANGIT & BADAI GERHANA",
      levelRange: [41, 50],
      skyTop: "#150a2e",
      skyBottom: "#3a1a56",
      horizonGlow: "#ffd166",
      accentColor: "#ffbe3b",
      floorColor: "#221636",
      floorTrim: "#8a6bb0",
      bossName: "ECLIPSE SOVEREIGN",
      bossNameId: "PENGGUASA GERHANA",
      bossTitle: "FINAL COLOSSUS OF THE ARSENAL",
      bossTitleId: "KOLOSUS AKHIR ARSENAL",
      bossColor: "#ffbe3b",
      bossCore: "#ff3b5c"
    }
  ];

  function getChapterForLevel(level) {
    const idx = Math.min(CHAPTERS.length - 1, Math.floor((Math.max(1, level) - 1) / 10));
    return CHAPTERS[idx];
  }

  function isBossLevel(level) {
    return level > 0 && level % 10 === 0;
  }

  function buildStageConfig(level) {
    const lv = Math.max(1, Math.min(MAX_CAMPAIGN_LEVEL, level));
    const chapter = getChapterForLevel(lv);
    const bossStage = isBossLevel(lv);
    const stageWidth = bossStage ? 1850 : 2300 + (lv % 10) * 100;
    const scale = 1 + (lv - 1) * 0.14;

    if (bossStage) {
      return {
        level: lv,
        chapter,
        isBossLevel: true,
        isFinalLevel: lv === MAX_CAMPAIGN_LEVEL,
        stageWidth,
        waves: [
          {
            triggerX: 0, // Immediately visible & active at stage start
            isBossWave: true,
            boss: {
              name: chapter.bossName,
              nameId: chapter.bossNameId,
              title: chapter.bossTitle,
              titleId: chapter.bossTitleId,
              hp: Math.round(960 * Math.pow(1.48, chapter.id - 1)),
              damage: Math.round(22 * Math.pow(1.3, chapter.id - 1)),
              color: chapter.bossColor,
              coreColor: chapter.bossCore,
              scaleHeight: Math.min(4.5, 3.8 + (chapter.id - 1) * 0.22)
            }
          }
        ],
        rewardCoins: Math.round(320 * Math.pow(1.42, chapter.id - 1)),
        rewardCores: 1
      };
    }

    const posInChap = ((lv - 1) % 10) + 1;
    const waveCount = posInChap <= 3 ? 2 : 3;
    const waves = [];

    for (let w = 0; w < waveCount; w++) {
      // Wave 0 starts immediately at triggerX = 0 so enemies appear right away!
      const triggerX = w === 0 ? 0 : 320 + w * Math.floor((stageWidth - 820) / waveCount);
      const enemies = [];
      const brawlerCount = 2 + Math.floor((posInChap + w) / 3);
      enemies.push({ type: "brawler", count: brawlerCount });

      if (lv >= 2 || w >= 1) {
        enemies.push({ type: "runner", count: 1 + Math.floor((posInChap + w) / 4) });
      }
      if (lv >= 3 && (w >= 1 || posInChap >= 4)) {
        enemies.push({ type: "ranged", count: 1 + Math.floor(posInChap / 5) });
      }
      if (lv >= 4 && (w >= 1 || posInChap >= 5)) {
        enemies.push({ type: "shield", count: 1 + Math.floor(posInChap / 6) });
      }

      waves.push({
        triggerX,
        enemies
      });
    }

    return {
      level: lv,
      chapter,
      isBossLevel: false,
      isFinalLevel: false,
      stageWidth,
      scale,
      waves,
      rewardCoins: Math.round(65 * (1 + lv * 0.22)),
      rewardCores: 0
    };
  }

  function buildDungeonConfig(save) {
    const progress = Math.max(1, Math.min(MAX_CAMPAIGN_LEVEL, Number(save && save.highestUnlockedLevel) || 1));
    const chapterIndex = Math.min(CHAPTERS.length - 1, Math.floor((progress - 1) / 10));
    const baseChapter = CHAPTERS[chapterIndex];
    const chapter = Object.assign({}, baseChapter, {
      name: "ETERNAL DUNGEON",
      nameId: "DUNGEON ABADI"
    });
    const stageWidth = 4300;
    const scale = 1 + (progress - 1) * 0.13;

    const groups = [
      { label: "A", x: 1000 },
      { label: "B", x: 2120 },
      { label: "C", x: 3240 },
      { label: "BOSS", x: 3880 }
    ];

    const waves = [
      {
        triggerX: groups[0].x,
        groupLabel: "A",
        enemies: [
          { type: "brawler", count: 4 },
          { type: "runner", count: 2 },
          { type: "ranged", count: progress >= 11 ? 1 : 0 }
        ].filter((g) => g.count > 0)
      },
      {
        triggerX: groups[1].x,
        groupLabel: "B",
        enemies: [
          { type: "brawler", count: 3 },
          { type: "runner", count: 3 },
          { type: "shield", count: progress >= 4 ? 1 : 0 },
          { type: "ranged", count: progress >= 21 ? 2 : 1 }
        ].filter((g) => g.count > 0)
      },
      {
        triggerX: groups[2].x,
        groupLabel: "C",
        enemies: [
          { type: "brawler", count: 3 },
          { type: "runner", count: 3 },
          { type: "shield", count: 2 },
          { type: "ranged", count: 2 }
        ]
      },
      {
        triggerX: groups[3].x,
        groupLabel: "BOSS",
        isBossWave: true,
        boss: {
          name: "VAULT OVERSEER",
          nameId: "PENGAWAS VAULT",
          title: "DUNGEON COLOSSUS",
          titleId: "KOLOSUS DUNGEON",
          hp: Math.round(820 * Math.pow(1.42, chapterIndex) * (1 + progress * 0.045)),
          damage: Math.round(17 * Math.pow(1.28, chapterIndex) * (1 + progress * 0.012)),
          color: "#c56cf0",
          coreColor: "#5ef2ff",
          scaleHeight: Math.min(4.4, 3.9 + chapterIndex * 0.14)
        }
      }
    ];

    return {
      isDungeon: true,
      dungeonName: "ETERNAL DUNGEON",
      dungeonNameId: "DUNGEON ABADI",
      level: 0,
      chapter,
      isBossLevel: false,
      isFinalLevel: false,
      stageWidth,
      scale,
      waves,
      groups,
      dummies: [
        { x: 560, variant: 0 },
        { x: 720, variant: 1 }
      ],
      rewardCoins: Math.round(220 + progress * 12),
      rewardCores: 0,
      difficultyLevel: progress
    };
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.Levels = {
    MAX_CAMPAIGN_LEVEL,
    CHAPTERS,
    getChapterForLevel,
    isBossLevel,
    buildStageConfig,
    buildDungeonConfig
  };
})(window);
