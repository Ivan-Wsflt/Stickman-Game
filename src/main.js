(function (global) {
  "use strict";

  const Storage = global.StickmanApp.Storage;
  const Audio = global.StickmanApp.Audio;
  const Input = global.StickmanApp.Input;
  const Weapons = global.StickmanApp.Weapons;
  const { MAX_CAMPAIGN_LEVEL } = global.StickmanApp.Levels;
  const GameWorld = global.StickmanApp.GameWorld;
  const TitleScene = global.StickmanApp.TitleScene;
  const UIController = global.StickmanApp.UIController;
  const I18n = global.StickmanApp.I18n;
  const Wardrobe = global.StickmanApp.Wardrobe;

  class StickmanGameApp {
    constructor() {
      this.stageFrame = document.getElementById("stage-frame");
      this.canvas = document.getElementById("game-canvas");
      this.ctx = this.canvas.getContext("2d");
      this.save = Storage.loadSave();
      I18n.setLanguage(this.save.settings.language);
      I18n.applyStatic();

      this.audio = Audio;
      try {
        this.audio.setMuted(this.save.settings.muted);
        this.audio.setBgmVolume(this.save.settings.bgmVolume);
        this.audio.setSfxVolume(this.save.settings.sfxVolume);
      } catch (e) {}

      this.currentLevel = this.save.selectedLevel || 1;
      this.titleScene = new TitleScene();

      this.ui = new UIController(this);
      this.world = new GameWorld(this.audio, {
        onStageStart: (cfg, stats) => this.ui.onStageStart(cfg, stats),
        onBossIntro: (boss) => this.ui.onBossIntro(boss),
        onBossDefeated: () => this.ui.onBossDefeated(),
        onDoorSpawned: (isRoyal) => this.ui.onDoorSpawned(isRoyal),
        onConsumableUsed: () => this.persistSave(),
        onHudUpdate: (p, b, c) => this.ui.updateGameplayHud(p, b, c),
        onDungeonGroup: (label) => this.ui.onDungeonGroup(label),
        onDungeonHud: (data) => this.ui.updateDungeonMap(data),
        onStageVictory: (summary) => this._handleStageVictory(summary),
        onDefeat: () => this._handleDefeat()
      });

      this._bindInput();
      this._bindResize();
      this.ui.syncMuteButtons();
      this.ui.applyHudSettings();
      this.ui.showScreen("title");

      this._lastTime = performance.now();
      this._rafId = requestAnimationFrame((ts) => this._loop(ts));
    }

    _syncCanvasSize() {
      const vw = Math.max(320, global.innerWidth || document.documentElement.clientWidth || 1280);
      const vh = Math.max(180, global.innerHeight || document.documentElement.clientHeight || 720);
      let targetW = vw;
      let targetH = Math.round(vw * (9 / 16));
      if (targetH > vh) {
        targetH = vh;
        targetW = Math.round(vh * (16 / 9));
      }

      this.stageFrame.style.width = targetW + "px";
      this.stageFrame.style.height = targetH + "px";

      const dpr = Math.min(2.5, global.devicePixelRatio || 1);
      const backingW = Math.max(640, Math.round(targetW * dpr));
      const backingH = Math.max(360, Math.round(targetH * dpr));
      if (this.canvas.width !== backingW || this.canvas.height !== backingH) {
        this.canvas.width = backingW;
        this.canvas.height = backingH;
      }
    }

    _bindResize() {
      this._syncCanvasSize();
      global.addEventListener("resize", () => this._syncCanvasSize());
      global.addEventListener("orientationchange", () => setTimeout(() => this._syncCanvasSize(), 80));
    }

    _bindInput() {
      Input.bind(
        {
          stageFrame: this.stageFrame,
          container: document.getElementById("hud-controls"),
          analogPad: document.getElementById("ctrl-analog"),
          analogKnob: document.getElementById("analog-knob"),
          left: document.getElementById("touch-left"),
          right: document.getElementById("touch-right"),
          jump: document.getElementById("touch-jump"),
          attack: document.getElementById("touch-attack"),
          dash: document.getElementById("touch-dash"),
          special: document.getElementById("touch-special"),
          ultimate: document.getElementById("touch-ultimate"),
          potion: document.getElementById("touch-potion"),
          apple: document.getElementById("touch-apple")
        },
        () => {
          if (this.ui.activeScreen === "gameplay" && this.world.active) {
            this.togglePause();
          }
        },
        (ctrlId, px, py) => {
          this.save.settings.hudPositions[ctrlId] = { x: Number(px.toFixed(1)), y: Number(py.toFixed(1)) };
        },
        () => {
          if (this.ui.activeScreen === "gameplay" && this.world.active) {
            this.openBackpack();
          }
        }
      );
    }

    persistSave() {
      if (this.save.devUnlocked && this.save.devActive && this.save.devInfiniteCoins) {
        this.save.coins = 999999;
      }
      try {
        Storage.writeSave(this.save);
      } catch (e) {}
    }

    resetSave() {
      this.save = Storage.resetSave();
      this.audio.setMuted(this.save.settings.muted);
      this.audio.setBgmVolume(this.save.settings.bgmVolume);
      this.audio.setSfxVolume(this.save.settings.sfxVolume);
      this.ui.syncMuteButtons();
      this.ui.applyHudSettings();
      this.ui.syncSettingsUI();

      this.world.active = false;
      this.currentLevel = 1;
      this.audio.startMusic("chill");
      this.ui.showScreen("title");
    }

    resetHudLayout() {
      this.save.settings.hudPositions = Storage.cloneDefaultPositions();
      this.save.settings.hudScale = 1.0;
      this.save.settings.hudOpacity = 0.85;
      this.persistSave();
      this.ui.applyHudSettings();
      this.ui.syncSettingsUI();
    }

    toggleMute() {
      this.save.settings.muted = !this.save.settings.muted;
      this.audio.setMuted(this.save.settings.muted);
      this.persistSave();
    }

    setLanguage(lang) {
      this.save.settings.language = I18n.setLanguage(lang);
      I18n.applyStatic();
      this.persistSave();
      this.ui.onLanguageChanged();
    }

    startLevel(level) {
      const cap = this.devToolsActive() ? MAX_CAMPAIGN_LEVEL : this.save.highestUnlockedLevel;
      const clamped = Math.max(1, Math.min(cap, level));
      this.currentLevel = clamped;
      this.save.selectedLevel = clamped;
      this.persistSave();

      Input.resetAll();
      this.ui.showScreen("gameplay");
      this._syncCanvasSize();
      this.world.startStage(clamped, this.save);
    }

    startDungeon() {
      Input.resetAll();
      this.ui.showScreen("gameplay");
      this._syncCanvasSize();
      this.world.startDungeon(this.save);
    }

    isDungeonRun() {
      return Boolean(this.world.stageConfig && this.world.stageConfig.isDungeon);
    }

    devToolsActive() {
      return Boolean(this.save.devUnlocked && this.save.devActive);
    }

    devJumpToLevel(level) {
      if (!this.devToolsActive()) return;
      const lv = Math.max(1, Math.min(MAX_CAMPAIGN_LEVEL, level));
      this.save.highestUnlockedLevel = Math.max(this.save.highestUnlockedLevel, lv);
      this.currentLevel = lv;
      this.save.selectedLevel = lv;
      this.save.weaponLevel = Math.max(this.save.weaponLevel, lv);
      this.save.equippedTier = Weapons.getTierForWeaponLevel(this.save.weaponLevel).tier;
      this.save.forcedTierOverride = 0;
      this.persistSave();

      Input.resetAll();
      this.ui.showScreen("gameplay");
      this._syncCanvasSize();
      this.world.startStage(lv, this.save);
    }

    devSetWeaponTier(tierNum) {
      if (!this.devToolsActive()) return;
      const tier = Math.max(0, Math.min(5, tierNum));
      this.save.forcedTierOverride = tier;
      if (tier > 0) this.save.equippedTier = tier;
      this.persistSave();
      if (this.world.active && this.world.player) {
        const stats = Weapons.computePlayerWeaponStats(this.save);
        this.world.player.stats = stats;
        this.world.player.maxHp = stats.maxHp;
        this.world.player.hp = Math.min(this.world.player.maxHp, this.world.player.hp);
        this.world.player.maxEnergy = stats.maxEnergy;
        this.world.player.energy = Math.min(this.world.player.maxEnergy, this.world.player.energy);
        this.ui.syncWeaponHud(stats);
      }
      if (this.ui.activeScreen === "levels") this.ui.renderLevelSelect();
      if (this.ui.activeScreen === "armory") this.ui.renderArmory();
    }

    _applyAppearanceToPlayer() {
      if (this.world.player) {
        this.world.player.appearance = Wardrobe.buildAppearance(this.save);
      }
    }

    wardrobePick(slot, id) {
      const item = Wardrobe.getItem(slot, id);
      if (!item) return;
      if (item.devOnly && !this.devToolsActive()) return;

      const outfits = this.save.outfits;
      const owned = outfits.owned.indexOf(id) !== -1;
      if (!owned) {
        if (item.devOnly) {
          outfits.owned.push(id);
        } else if (this.save.coins >= item.price) {
          this.save.coins -= item.price;
          outfits.owned.push(id);
          this.audio.coinPickup();
        } else {
          return;
        }
      }

      outfits.equipped[slot] = id;
      if (this.save.devFullset && !item.devOnly) {
        this.save.devFullset = false;
        this.save.devPrevEquipped = null;
      }
      this.audio.upgradeChime();
      this.persistSave();
      this._applyAppearanceToPlayer();
      this.ui.renderWardrobe();
    }

    wardrobePickColor(cat, hex) {
      const options = Wardrobe.COLOR_OPTIONS[cat] || [];
      const opt = options.find((c) => c.hex === hex);
      if (!opt) return;

      const ownedColors = this.save.outfits.ownedColors[cat] || [];
      if (ownedColors.indexOf(hex) === -1) {
        if (this.save.coins < opt.price) return;
        this.save.coins -= opt.price;
        ownedColors.push(hex);
        this.save.outfits.ownedColors[cat] = ownedColors;
        this.audio.coinPickup();
      }
      this.save.outfits.colors[cat] = hex;
      if (this.save.devFullset) {
        this.save.devFullset = false;
        this.save.devPrevEquipped = null;
      }
      this.audio.upgradeChime();
      this.persistSave();
      this._applyAppearanceToPlayer();
      this.ui.renderWardrobe();
    }

    toggleDevFullset() {
      if (!this.devToolsActive()) return;
      const outfits = this.save.outfits;
      if (!this.save.devFullset) {
        this.save.devPrevEquipped = Object.assign({}, outfits.equipped);
        outfits.equipped.head = "head_dev";
        outfits.equipped.top = "top_dev";
        outfits.equipped.pants = "pants_dev";
        outfits.equipped.accessory = "acc_dev";
        ["head_dev", "top_dev", "pants_dev", "acc_dev"].forEach((id) => {
          if (outfits.owned.indexOf(id) === -1) outfits.owned.push(id);
        });
        this.save.devFullset = true;
      } else {
        this._revertDevFullsetEquipment();
      }
      this.audio.evolutionFanfare();
      this.persistSave();
      this._applyAppearanceToPlayer();
      if (this.ui.activeScreen === "wardrobe") this.ui.renderWardrobe();
      this.ui.syncSettingsUI();
    }

    _revertDevFullsetEquipment() {
      const prev = this.save.devPrevEquipped;
      if (prev) {
        const outfits = this.save.outfits;
        ["head", "top", "pants", "accessory"].forEach((slot) => {
          const id = prev[slot];
          const item = id ? Wardrobe.getItem(slot, id) : null;
          outfits.equipped[slot] = item && !item.devOnly ? id : Wardrobe.DEFAULT_EQUIPPED[slot];
        });
        this.save.devPrevEquipped = null;
      }
      this.save.devFullset = false;
    }

    toggleDevActive() {
      if (!this.save.devUnlocked) return false;
      if (this.save.devActive) {
        if (this.save.devFullset) this._revertDevFullsetEquipment();
        ["head", "top", "pants", "accessory"].forEach((slot) => {
          const id = this.save.outfits.equipped[slot];
          const item = Wardrobe.getItem(slot, id);
          const isDevItem = (item && item.devOnly) || String(id || "").slice(-4) === "_dev";
          if (isDevItem) this.save.outfits.equipped[slot] = Wardrobe.DEFAULT_EQUIPPED[slot];
        });
        this.save.devResumeCheats = {
          godMode: Boolean(this.save.godMode),
          devInfiniteCoins: Boolean(this.save.devInfiniteCoins)
        };
        this.save.godMode = false;
        this.save.devInfiniteCoins = false;
        this.save.devActive = false;
      } else {
        const resume = this.save.devResumeCheats || {};
        this.save.devActive = true;
        this.save.godMode = Boolean(resume.godMode);
        this.save.devInfiniteCoins = Boolean(resume.devInfiniteCoins);
        if (this.save.devInfiniteCoins) this.save.coins = Math.max(this.save.coins, 999999);
      }
      if (this.world.player) {
        const player = this.world.player;
        const stats = Weapons.computePlayerWeaponStats(this.save);
        player.stats = stats;
        player.maxHp = stats.maxHp;
        player.hp = Math.min(player.hp, stats.maxHp);
        player.maxEnergy = stats.maxEnergy;
        player.energy = Math.min(player.energy, stats.maxEnergy);
        player.godMode = this.devToolsActive() && Boolean(this.save.godMode);
        this.ui.syncWeaponHud(stats);
      }
      this._applyAppearanceToPlayer();
      this.audio.evolutionFanfare();
      this.persistSave();
      if (this.ui.activeScreen === "levels") this.ui.renderLevelSelect();
      if (this.ui.activeScreen === "armory") this.ui.renderArmory();
      if (this.ui.activeScreen === "wardrobe") this.ui.renderWardrobe();
      this.ui.syncSettingsUI();
      return this.save.devActive;
    }

    toggleInfiniteCoins() {
      if (!this.devToolsActive()) return;
      this.save.devInfiniteCoins = !this.save.devInfiniteCoins;
      if (this.save.devInfiniteCoins) this.save.coins = 999999;
      this.persistSave();
      this.ui.syncSettingsUI();
    }

    devUnlockEverything() {
      if (!this.devToolsActive()) return;
      const save = this.save;
      save.highestUnlockedLevel = MAX_CAMPAIGN_LEVEL;
      save.clearedLevels = [];
      for (let lv = 1; lv <= MAX_CAMPAIGN_LEVEL; lv++) save.clearedLevels.push(lv);
      save.selectedLevel = MAX_CAMPAIGN_LEVEL;
      save.weaponLevel = 50;
      save.equippedTier = 5;
      save.forcedTierOverride = 0;
      save.coins = 999999;
      save.evoCores = 99;
      save.potions = 25;
      save.apples = 15;
      Object.keys(save.upgrades).forEach((key) => {
        const def = Weapons.UPGRADE_DEFS.find((d) => d.key === key);
        save.upgrades[key] = def ? def.maxRank : 5;
      });
      save.outfits.owned = Wardrobe.allItemIds(true);
      const allColors = Wardrobe.allColorHexes();
      Object.keys(allColors).forEach((cat) => {
        save.outfits.ownedColors[cat] = allColors[cat];
      });
      save.devInfiniteCoins = true;
      save.devFullset = true;
      save.godMode = true;
      if (this.world.player) this.world.player.godMode = true;

      this.audio.evolutionFanfare();
      this.persistSave();
      this._applyAppearanceToPlayer();
      if (this.ui.activeScreen === "levels") this.ui.renderLevelSelect();
      if (this.ui.activeScreen === "armory") this.ui.renderArmory();
      if (this.ui.activeScreen === "wardrobe") this.ui.renderWardrobe();
      this.ui.syncSettingsUI();
    }

    openBackpack() {
      if (!this.world.active || this.ui.activeScreen !== "gameplay") return;
      this.world.setPaused(true);
      this.ui.el.modalPause.classList.add("hidden");
      this.ui.showBackpackModal();
    }

    closeBackpack() {
      this.ui.el.modalBackpack.classList.add("hidden");
      if (this.world.active) this.world.setPaused(false);
    }

    equipWeapon(tier) {
      const maxTier = Weapons.getMaxUnlockedTier(this.save);
      if (tier < 1 || tier > maxTier) return;
      this.save.equippedTier = tier;
      this.save.forcedTierOverride = 0;
      this.audio.upgradeChime();
      this.persistSave();

      if (this.world.active && this.world.player) {
        const stats = Weapons.computePlayerWeaponStats(this.save);
        const p = this.world.player;
        p.maxHp = stats.maxHp;
        p.hp = Math.min(p.maxHp, p.hp);
        p.maxEnergy = stats.maxEnergy;
        p.energy = Math.min(p.maxEnergy, p.energy);
        p.stats = stats;
        this.ui.syncWeaponHud(stats);
      }
    }

    togglePause(forceState) {
      if (!this.world.active) return;
      const next = typeof forceState === "boolean" ? forceState : !this.world.paused;
      this.world.setPaused(next);
      this.ui.showPauseModal(next);
    }

    upgradeWeaponLevel() {
      const tierDef = Weapons.getTierForWeaponLevel(this.save.weaponLevel);
      const nextTier = Weapons.getNextTier(tierDef.tier);
      const cost = Weapons.getWeaponLevelUpCost(this.save.weaponLevel);
      if (nextTier && this.save.weaponLevel >= tierDef.maxLevel) return;
      if (this.save.coins < cost) return;

      this.save.coins -= cost;
      this.save.weaponLevel += 1;
      this.audio.upgradeChime();
      this.persistSave();
      this.ui.renderArmory();
    }

    triggerManualEvolution() {
      const tierDef = Weapons.getTierForWeaponLevel(this.save.weaponLevel);
      const nextTier = Weapons.getNextTier(tierDef.tier);
      if (!nextTier) return;

      const lvCost = Weapons.getWeaponLevelUpCost(this.save.weaponLevel);
      if (this.save.evoCores >= 1) {
        this.save.evoCores -= 1;
        this.save.weaponLevel = Math.max(this.save.weaponLevel + 1, tierDef.nextMilestone);
      } else if (this.save.weaponLevel >= tierDef.maxLevel && this.save.coins >= lvCost) {
        this.save.coins -= lvCost;
        this.save.weaponLevel = tierDef.nextMilestone;
      } else {
        return;
      }

      this.audio.evolutionFanfare();
      this.persistSave();
      this.ui.renderArmory();
    }

    buyConsumable(kind) {
      if (kind === "potion") {
        if (this.save.coins < 35) return;
        this.save.coins -= 35;
        this.save.potions += 1;
      } else if (kind === "apple") {
        if (this.save.coins < 90) return;
        this.save.coins -= 90;
        this.save.apples += 1;
      }
      this.audio.upgradeChime();
      this.persistSave();
      this.ui.renderArmory();
    }

    buyUpgrade(def) {
      const rank = this.save.upgrades[def.key] || 0;
      if (rank >= def.maxRank) return;
      const cost = Weapons.getUpgradeCost(def, rank);
      if (this.save.coins < cost) return;

      this.save.coins -= cost;
      this.save.upgrades[def.key] = rank + 1;
      this.audio.upgradeChime();
      this.persistSave();
      this.ui.renderArmory();
    }

    _handleStageVictory(summary) {
      if (summary.stageConfig.isDungeon) {
        this.save.coins += summary.earnedCoins;
        this.persistSave();
        this.ui.showVictoryModal(summary, null);
        return;
      }

      const lv = summary.stageConfig.level;
      this.save.coins += summary.earnedCoins;
      this.save.evoCores += summary.earnedCores;

      if (!this.save.clearedLevels.includes(lv)) {
        this.save.clearedLevels.push(lv);
      }

      if (lv >= this.save.highestUnlockedLevel && lv < MAX_CAMPAIGN_LEVEL) {
        this.save.highestUnlockedLevel = lv + 1;
        this.save.newlyUnlockedLevel = lv + 1;
        this.save.selectedLevel = lv + 1;
      }

      let evolvedToTier = null;
      if (summary.stageConfig.isBossLevel) {
        const expectedNextMilestone = lv + 1;
        if (this.save.weaponLevel < expectedNextMilestone) {
          this.save.weaponLevel = expectedNextMilestone;
          evolvedToTier = Weapons.getTierForWeaponLevel(this.save.weaponLevel);
          this.save.equippedTier = evolvedToTier.tier;
          this.audio.evolutionFanfare();
        }
      }

      this.persistSave();
      this.ui.showVictoryModal(summary, evolvedToTier);
    }

    _handleDefeat() {
      this.ui.showDefeatModal();
    }

    _loop(timestamp) {
      // Always schedule next frame first so any transient exception never kills the loop
      this._rafId = requestAnimationFrame((ts) => this._loop(ts));

      try {
        if (this.canvas.width === 0 || this.canvas.height === 0) {
          this._syncCanvasSize();
        }

        const rawDt = (timestamp - this._lastTime) / 1000;
        this._lastTime = timestamp;
        const dt = Math.min(0.033, Math.max(0.001, rawDt));

        const ctx = this.ctx;
        const scaleX = (this.canvas.width || 1280) / 1280;
        const scaleY = (this.canvas.height || 720) / 720;
        ctx.setTransform(scaleX, 0, 0, scaleY, 0, 0);
        ctx.clearRect(0, 0, 1280, 720);

        if (this.ui.activeScreen === "gameplay" && this.world.stageConfig) {
          const input = Input.getSnapshot();
          this.world.update(dt, input);
          this.world.render(ctx);
          Input.endFrame();
        } else {
          this.titleScene.update(dt);
          const tierDef = Weapons.getTierByNumber(Weapons.getEffectiveTierNumber(this.save));
          this.titleScene.render(ctx, tierDef);
          this.ui.updateArmoryPreviews(dt);
        }
      } catch (err) {
        if (global.console && global.console.error) {
          global.console.error("[StickmanLoop]", err);
        }
      }
    }
  }

  global.addEventListener("DOMContentLoaded", () => {
    global.stickmanAppInstance = new StickmanGameApp();
  });
})(window);
