(function (global) {
  "use strict";

  const SAVE_KEY = "stickman_10_tier_arsenal_save_v2";
  const Wardrobe = global.StickmanApp && global.StickmanApp.Wardrobe;

  const DEFAULT_HUD_POSITIONS = {
    analog: { x: 13, y: 77 },
    dpad: { x: 16, y: 79 },
    potion: { x: 66, y: 84 },
    apple: { x: 74, y: 84 },
    dash: { x: 78, y: 69 },
    special: { x: 90, y: 55 },
    ultimate: { x: 78, y: 52 },
    attack: { x: 89, y: 81 }
  };

  function cloneDefaultPositions() {
    return JSON.parse(JSON.stringify(DEFAULT_HUD_POSITIONS));
  }

  function createDefaultSave() {
    return {
      highestUnlockedLevel: 1,
      clearedLevels: [],
      selectedLevel: 1,
      newlyUnlockedLevel: null,
      coins: 0,
      evoCores: 0,
      weaponLevel: 1,
      equippedTier: 1,
      forcedTierOverride: 0,
      potions: 3,
      apples: 1,
      upgrades: {
        damage: 0,
        speed: 0,
        crit: 0,
        special: 0
      },
      devUnlocked: false,
      devActive: false,
      godMode: false,
      devInfiniteCoins: false,
      devFullset: false,
      devResumeCheats: null,
      devPrevEquipped: null,
      outfits: {
        owned: (Wardrobe ? Wardrobe.DEFAULT_OWNED : ["head_none", "top_basic", "pants_basic", "acc_scarf", "acc_none"]).slice(),
        equipped: Object.assign({}, Wardrobe ? Wardrobe.DEFAULT_EQUIPPED : {
          head: "head_none",
          top: "top_basic",
          pants: "pants_basic",
          accessory: "acc_scarf"
        }),
        colors: { outfit: "", accessory: "", trim: "" },
        ownedColors: Wardrobe ? Wardrobe.defaultOwnedColors() : {
          outfit: ["", "#38e8ff", "#ff5c7a", "#ffd166"],
          accessory: ["", "#ff3b5c", "#38e8ff", "#ffd166"],
          trim: ["", "#38e8ff", "#ffd166", "#34e89e"]
        }
      },
      settings: {
        bgmVolume: 0.65,
        sfxVolume: 0.80,
        muted: false,
        language: "en",
        weatherEnabled: true,
        controlMode: "analog",
        hudScale: 1.0,
        hudOpacity: 0.85,
        hudPositions: cloneDefaultPositions()
      }
    };
  }

  function loadSave() {
    try {
      const raw = global.localStorage.getItem(SAVE_KEY);
      if (!raw) return createDefaultSave();
      const p = JSON.parse(raw);
      const def = createDefaultSave();
      const s = p.settings || {};
      const mergedPos = Object.assign(cloneDefaultPositions(), s.hudPositions || {});
      const devUnlocked = Boolean(p.devUnlocked);
      const devActive = devUnlocked && Boolean(p.devActive);

      const rawOutfits = p.outfits || {};
      const ownedSet = new Set(def.outfits.owned);
      if (Array.isArray(rawOutfits.owned)) {
        rawOutfits.owned.forEach((id) => {
          if (typeof id === "string") ownedSet.add(id);
        });
      }
      const equipped = {};
      const rawEquipped = rawOutfits.equipped || {};
      ["head", "top", "pants", "accessory"].forEach((slot) => {
        let id = typeof rawEquipped[slot] === "string" ? rawEquipped[slot] : def.outfits.equipped[slot];
        const item = Wardrobe ? Wardrobe.getItem(slot, id) : null;
        const isDevItem = (item && item.devOnly) || id.slice(-4) === "_dev";
        if (!devActive && isDevItem) id = def.outfits.equipped[slot];
        equipped[slot] = id;
      });
      const rawColors = rawOutfits.colors || {};
      const colors = {
        outfit: typeof rawColors.outfit === "string" ? rawColors.outfit : "",
        accessory: typeof rawColors.accessory === "string" ? rawColors.accessory : "",
        trim: typeof rawColors.trim === "string" ? rawColors.trim : ""
      };
      const rawOwnedColors = rawOutfits.ownedColors || {};
      const ownedColors = {};
      ["outfit", "accessory", "trim"].forEach((cat) => {
        const set = new Set(def.outfits.ownedColors[cat] || []);
        if (Array.isArray(rawOwnedColors[cat])) {
          rawOwnedColors[cat].forEach((hex) => {
            if (typeof hex === "string") set.add(hex);
          });
        }
        ownedColors[cat] = Array.from(set);
      });

      return {
        highestUnlockedLevel: Math.max(1, Math.min(50, Number(p.highestUnlockedLevel) || 1)),
        clearedLevels: Array.isArray(p.clearedLevels) ? p.clearedLevels.slice() : [],
        selectedLevel: Math.max(1, Math.min(50, Number(p.selectedLevel) || 1)),
        newlyUnlockedLevel: p.newlyUnlockedLevel ? Number(p.newlyUnlockedLevel) : null,
        coins: Math.max(0, Number(p.coins) || 0),
        evoCores: Math.max(0, Number(p.evoCores) || 0),
        weaponLevel: Math.max(1, Number(p.weaponLevel) || 1),
        equippedTier: Math.max(1, Math.min(5, Number(p.equippedTier) || 1)),
        forcedTierOverride: Math.max(0, Math.min(5, Number(p.forcedTierOverride) || 0)),
        potions: p.potions !== undefined ? Math.max(0, Number(p.potions)) : 3,
        apples: p.apples !== undefined ? Math.max(0, Number(p.apples)) : 1,
        upgrades: {
          damage: Math.max(0, Number(p.upgrades && p.upgrades.damage) || 0),
          speed: Math.max(0, Number(p.upgrades && p.upgrades.speed) || 0),
          crit: Math.max(0, Number(p.upgrades && p.upgrades.crit) || 0),
          special: Math.max(0, Number(p.upgrades && p.upgrades.special) || 0)
        },
        devUnlocked: devUnlocked,
        devActive: devActive,
        godMode: devActive && Boolean(p.godMode),
        devInfiniteCoins: devActive && Boolean(p.devInfiniteCoins),
        devFullset: devActive && Boolean(p.devFullset),
        devResumeCheats: p.devResumeCheats && typeof p.devResumeCheats === "object"
          ? {
              godMode: Boolean(p.devResumeCheats.godMode),
              devInfiniteCoins: Boolean(p.devResumeCheats.devInfiniteCoins)
            }
          : null,
        devPrevEquipped: p.devPrevEquipped && typeof p.devPrevEquipped === "object"
          ? {
              head: typeof p.devPrevEquipped.head === "string" ? p.devPrevEquipped.head : null,
              top: typeof p.devPrevEquipped.top === "string" ? p.devPrevEquipped.top : null,
              pants: typeof p.devPrevEquipped.pants === "string" ? p.devPrevEquipped.pants : null,
              accessory: typeof p.devPrevEquipped.accessory === "string" ? p.devPrevEquipped.accessory : null
            }
          : null,
        outfits: {
          owned: Array.from(ownedSet),
          equipped: equipped,
          colors: colors,
          ownedColors: ownedColors
        },
        settings: {
          bgmVolume: s.bgmVolume !== undefined ? Math.max(0, Math.min(1, Number(s.bgmVolume))) : def.settings.bgmVolume,
          sfxVolume: s.sfxVolume !== undefined ? Math.max(0, Math.min(1, Number(s.sfxVolume))) : def.settings.sfxVolume,
          muted: Boolean(s.muted),
          language: s.language === "id" ? "id" : "en",
          weatherEnabled: s.weatherEnabled !== undefined ? Boolean(s.weatherEnabled) : true,
          controlMode: s.controlMode === "dpad" ? "dpad" : "analog",
          hudScale: s.hudScale !== undefined ? Math.max(0.7, Math.min(1.4, Number(s.hudScale))) : 1.0,
          hudOpacity: s.hudOpacity !== undefined ? Math.max(0.3, Math.min(1.0, Number(s.hudOpacity))) : 0.85,
          hudPositions: mergedPos
        }
      };
    } catch (err) {
      return createDefaultSave();
    }
  }

  function writeSave(state) {
    try {
      global.localStorage.setItem(SAVE_KEY, JSON.stringify(state));
    } catch (err) {
      // Ignore storage quota errors
    }
  }

  function resetSave() {
    const fresh = createDefaultSave();
    writeSave(fresh);
    return fresh;
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.Storage = {
    DEFAULT_HUD_POSITIONS,
    cloneDefaultPositions,
    createDefaultSave,
    loadSave,
    writeSave,
    resetSave
  };
})(window);
