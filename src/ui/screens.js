(function (global) {
  "use strict";

  const { CHAPTERS, MAX_CAMPAIGN_LEVEL, isBossLevel, getChapterForLevel, buildDungeonConfig } = global.StickmanApp.Levels;
  const {
    UPGRADE_DEFS,
    WEAPON_TIERS,
    getMaxUnlockedTier,
    getEffectiveTierNumber,
    getTierByNumber,
    getTierForWeaponLevel,
    getNextTier,
    getWeaponLevelUpCost,
    getUpgradeCost
  } = global.StickmanApp.Weapons;
  const Renderer = global.StickmanApp.Renderer;
  const Input = global.StickmanApp.Input;
  const I18n = global.StickmanApp.I18n;
  const Wardrobe = global.StickmanApp.Wardrobe;

  const GROUP_COLORS = { A: "#54a0ff", B: "#34e89e", C: "#ffb020", BOSS: "#ff3b5c" };

  class UIController {
    constructor(app) {
      this.app = app;
      this.activeScreen = "title";
      this.activeChapterTab = 1;
      this.armoryReturnScreen = "levels";
      this.settingsReturnToPause = false;
      this.editingFromSettings = false;
      this.previewTime = 0;
      this.wardrobeTime = 0;
      this.lastDungeonGroup = "A";

      this._cacheElements();
      this._bindEvents();
      this.renderGuide();
      this.syncLanguageButtons();
    }

    _cacheElements() {
      const $ = (id) => document.getElementById(id);
      this.el = {
        stageFrame: $("stage-frame"),
        screenTitle: $("screen-title"),
        screenLevels: $("screen-levels"),
        screenArmory: $("screen-armory"),
        screenWardrobe: $("screen-wardrobe"),
        screenDungeon: $("screen-dungeon"),
        hudGameplay: $("hud-gameplay"),
        hudControls: $("hud-controls"),
        hudEditToolbar: $("hud-edit-toolbar"),

        btnMulai: $("btn-mulai"),
        btnTitleMute: $("btn-title-mute"),
        btnTitleSettings: $("btn-title-settings"),

        btnLevelsBack: $("btn-levels-back"),
        btnOpenArmory: $("btn-open-armory"),
        btnOpenWardrobe: $("btn-open-wardrobe"),
        btnOpenDungeon: $("btn-open-dungeon"),
        btnLevelsSettings: $("btn-levels-settings"),
        btnLevelsMute: $("btn-levels-mute"),
        btnResetSave: $("btn-reset-save"),
        btnPlaySelected: $("btn-play-selected"),
        chapterTabs: $("chapter-tabs"),
        levelGrid: $("level-grid"),
        levelsHeading: $("levels-heading"),
        levelsChapterSub: $("levels-chapter-subtitle"),
        levelsEvoStatus: $("levels-evo-status"),
        menuCoins: $("menu-coins"),
        menuCores: $("menu-cores"),
        menuWeaponBadge: $("menu-weapon-badge"),

        btnArmoryBack: $("btn-armory-back"),
        armoryTierBadge: $("armory-tier-badge"),
        armoryCoins: $("armory-coins"),
        armoryCores: $("armory-cores"),
        armoryCurrentTierTag: $("armory-current-tier-tag"),
        armoryWeaponLevel: $("armory-weapon-level"),
        armoryWeaponName: $("armory-weapon-name"),
        armoryWeaponDesc: $("armory-weapon-desc"),
        btnLevelUpWeapon: $("btn-level-up-weapon"),
        armoryNextCard: $("armory-next-card"),
        armoryNextTierTag: $("armory-next-tier-tag"),
        armoryNextMilestone: $("armory-next-milestone"),
        armoryNextName: $("armory-next-name"),
        armoryNextPerk: $("armory-next-perk"),
        previewCurrentCanvas: $("preview-current-canvas"),
        previewNextCanvas: $("preview-next-canvas"),
        armoryUpgradesList: $("armory-upgrades-list"),
        armoryPotionStock: $("armory-potion-stock"),
        armoryAppleStock: $("armory-apple-stock"),
        btnBuyPotion: $("btn-buy-potion"),
        btnBuyApple: $("btn-buy-apple"),
        evoBannerTitle: $("evo-banner-title"),
        evoBannerSub: $("evo-banner-sub"),
        btnTriggerEvolution: $("btn-trigger-evolution"),

        btnWardrobeBack: $("btn-wardrobe-back"),
        wardrobeCoins: $("wardrobe-coins"),
        wardrobeSlots: $("wardrobe-slots"),
        wardrobeColors: $("wardrobe-colors"),
        wardrobeDevCard: $("wardrobe-dev-card"),
        wardrobeDevBadge: $("wardrobe-dev-badge"),
        wardrobeDevPreview: $("wardrobe-dev-preview-canvas"),
        wardrobeDevNote: $("wardrobe-dev-note"),
        wardrobePreviewCanvas: $("wardrobe-preview-canvas"),
        wardrobeFormTag: $("wardrobe-form-tag"),
        wardrobePreviewBadge: $("wardrobe-preview-badge"),
        btnToggleDevFullset: $("btn-toggle-dev-fullset"),

        btnDungeonBack: $("btn-dungeon-back"),
        btnDungeonStart: $("btn-dungeon-start"),
        dungeonCoins: $("dungeon-coins"),
        dungeonMapCanvas: $("dungeon-map-canvas"),
        dungeonRewardCoins: $("dungeon-reward-coins"),

        hudHpFill: $("hud-hp-fill"),
        hudShieldFill: $("hud-shield-fill"),
        hudHpText: $("hud-hp-text"),
        hudEnFill: $("hud-en-fill"),
        hudEnText: $("hud-en-text"),
        hudWeaponChip: $("hud-weapon-chip"),
        hudEnchantPill: $("hud-enchant-pill"),
        hudStageBadge: $("hud-stage-badge"),
        hudBossBar: $("hud-boss-bar"),
        hudBossName: $("hud-boss-name"),
        hudBossHpPct: $("hud-boss-hp-pct"),
        hudBossHpFill: $("hud-boss-hp-fill"),
        hudCoins: $("hud-coins"),
        btnHudMute: $("btn-hud-mute"),
        btnHudPause: $("btn-hud-pause"),
        btnHudBackpack: $("btn-hud-backpack"),
        bossWarningBanner: $("boss-warning-banner"),
        warningBossSub: $("warning-boss-subtitle"),
        stageBannerToast: $("stage-banner-toast"),
        stageToastText: $("stage-toast-text"),

        dungeonHud: $("dungeon-hud"),
        dungeonMiniCanvas: $("dungeon-mini-canvas"),
        dungeonObjectiveText: $("dungeon-objective-text"),

        ctrlAnalog: $("ctrl-analog"),
        ctrlDpad: $("ctrl-dpad"),
        touchPotion: $("touch-potion"),
        touchApple: $("touch-apple"),
        touchDash: $("touch-dash"),
        touchSpecial: $("touch-special"),
        touchUltimate: $("touch-ultimate"),
        touchAttack: $("touch-attack"),
        hudPotionCount: $("hud-potion-count"),
        hudAppleCount: $("hud-apple-count"),
        specialBtnLabel: $("special-btn-label"),
        ultimateBtnLabel: $("ultimate-btn-label"),

        atkRadial: $("atk-radial"),
        dashRadial: $("dash-radial"),
        dashCdText: $("dash-cd-text"),
        specialRadial: $("special-radial"),
        specialCdText: $("special-cd-text"),
        ultimateRadial: $("ultimate-radial"),
        ultimateCdText: $("ultimate-cd-text"),
        ultMeterText: $("ult-meter-text"),
        potionRadial: $("potion-radial"),
        potionCdText: $("potion-cd-text"),
        appleRadial: $("apple-radial"),
        appleCdText: $("apple-cd-text"),

        btnHudEditReset: $("btn-hud-edit-reset"),
        btnHudEditDone: $("btn-hud-edit-done"),

        modalSettings: $("modal-settings"),
        btnSettingsClose: $("btn-settings-close"),
        sliderBgm: $("slider-bgm"),
        valBgm: $("val-bgm"),
        sliderSfx: $("slider-sfx"),
        valSfx: $("val-sfx"),
        btnModeAnalog: $("btn-mode-analog"),
        btnModeDpad: $("btn-mode-dpad"),
        sliderHudScale: $("slider-hud-scale"),
        valHudScale: $("val-hud-scale"),
        sliderHudOpacity: $("slider-hud-opacity"),
        valHudOpacity: $("val-hud-opacity"),
        btnWeatherToggle: $("btn-weather-toggle"),
        btnOpenHudEditor: $("btn-open-hud-editor"),
        btnResetHudLayout: $("btn-reset-hud-layout"),
        controlsGuideGrid: $("controls-guide-grid"),

        devLoginForm: $("dev-login-form"),
        devInputName: $("dev-input-name"),
        devInputPass: $("dev-input-pass"),
        btnDevLogin: $("btn-dev-login"),
        devLoginMsg: $("dev-login-msg"),
        devPanel: $("dev-panel"),
        devStatus: $("dev-status"),
        devStatusHint: $("dev-status-hint"),
        btnDevActive: $("btn-dev-active"),
        devLevelInput: $("dev-level-input"),
        btnDevJump: $("btn-dev-jump"),
        btnDevFinal: $("btn-dev-final"),
        btnDevCoins: $("btn-dev-coins"),
        btnDevSupplies: $("btn-dev-supplies"),
        btnDevUnlockAll: $("btn-dev-unlock-all"),
        btnDevUnlockEverything: $("btn-dev-unlock-everything"),
        btnDevInfinite: $("btn-dev-infinite"),
        btnDevGod: $("btn-dev-god"),
        btnDevFullset: $("btn-dev-fullset"),
        btnDevHeal: $("btn-dev-heal"),

        modalPause: $("modal-pause"),
        pauseStageInfo: $("pause-stage-info"),
        btnPauseResume: $("btn-pause-resume"),
        btnPauseBackpack: $("btn-pause-backpack"),
        btnPauseSettings: $("btn-pause-settings"),
        btnPauseRestart: $("btn-pause-restart"),
        btnPauseArmory: $("btn-pause-armory"),
        btnPauseMap: $("btn-pause-map"),

        modalBackpack: $("modal-backpack"),
        backpackWeapons: $("backpack-weapons"),
        backpackNote: $("backpack-note"),
        backpackPotionStock: $("backpack-potion-stock"),
        backpackAppleStock: $("backpack-apple-stock"),
        btnBackpackClose: $("btn-backpack-close"),

        modalVictory: $("modal-victory"),
        victoryCrown: $("victory-crown"),
        victoryTitle: $("victory-title"),
        victorySub: $("victory-subtitle"),
        victoryCoins: $("victory-coins"),
        victoryCores: $("victory-cores"),
        victoryCoresBox: $("victory-cores-box"),
        victoryCombo: $("victory-combo"),
        victoryEvoPanel: $("victory-evo-panel"),
        victoryEvoName: $("victory-evo-name"),
        victoryEvoDesc: $("victory-evo-desc"),
        btnVictoryMap: $("btn-victory-map"),
        btnVictoryArmory: $("btn-victory-armory"),
        btnVictoryNext: $("btn-victory-next"),

        modalDefeat: $("modal-defeat"),
        defeatSub: $("defeat-subtitle"),
        btnDefeatMap: $("btn-defeat-map"),
        btnDefeatArmory: $("btn-defeat-armory"),
        btnDefeatRetry: $("btn-defeat-retry")
      };
    }

    _bindEvents() {
      const clickSound = () => this.app.audio.uiClick();

      document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const lang = btn.getAttribute("data-lang");
          if (lang === I18n.getLanguage()) return;
          clickSound();
          this.app.setLanguage(lang);
        });
      });

      this.el.btnMulai.addEventListener("click", () => {
        this.app.audio.init();
        clickSound();
        this.app.audio.startMusic("chill");
        this.showScreen("levels");
      });

      const toggleMute = () => {
        this.app.toggleMute();
        this.syncMuteButtons();
      };
      this.el.btnTitleMute.addEventListener("click", toggleMute);
      this.el.btnLevelsMute.addEventListener("click", toggleMute);
      this.el.btnHudMute.addEventListener("click", toggleMute);

      this.el.btnTitleSettings.addEventListener("click", () => {
        clickSound();
        this.openSettings(false);
      });
      this.el.btnLevelsSettings.addEventListener("click", () => {
        clickSound();
        this.openSettings(false);
      });
      this.el.btnPauseSettings.addEventListener("click", () => {
        clickSound();
        this.el.modalPause.classList.add("hidden");
        this.openSettings(true);
      });
      this.el.btnSettingsClose.addEventListener("click", () => {
        clickSound();
        this.closeSettings();
      });

      this.el.btnLevelsBack.addEventListener("click", () => {
        clickSound();
        this.showScreen("title");
      });

      this.el.btnOpenArmory.addEventListener("click", () => {
        clickSound();
        this.armoryReturnScreen = "levels";
        this.showScreen("armory");
      });

      this.el.btnOpenWardrobe.addEventListener("click", () => {
        clickSound();
        this.showScreen("wardrobe");
      });
      this.el.btnOpenDungeon.addEventListener("click", () => {
        clickSound();
        this.showScreen("dungeon");
      });
      this.el.btnWardrobeBack.addEventListener("click", () => {
        clickSound();
        this.showScreen("levels");
      });
      this.el.btnDungeonBack.addEventListener("click", () => {
        clickSound();
        this.showScreen("levels");
      });
      this.el.btnDungeonStart.addEventListener("click", () => {
        clickSound();
        this.app.startDungeon();
      });
      this.el.btnToggleDevFullset.addEventListener("click", () => {
        clickSound();
        this.app.toggleDevFullset();
      });

      this.el.btnArmoryBack.addEventListener("click", () => {
        clickSound();
        this.showScreen(this.armoryReturnScreen || "levels");
      });

      this.el.btnPlaySelected.addEventListener("click", () => {
        clickSound();
        this.app.startLevel(this.app.save.selectedLevel);
      });

      this.el.btnResetSave.addEventListener("click", () => {
        clickSound();
        const ok = global.confirm(
          I18n.pick(
            "Reset all progress, coins, outfits, and weapon evolutions back to Level 1?",
            "Reset semua progres, koin, pakaian, dan evolusi senjata ke Level 1?"
          )
        );
        if (ok) {
          this.app.resetSave();
          this.activeChapterTab = 1;
          this.renderLevelSelect();
          this.applyHudSettings();
        }
      });

      // Armory interactions
      this.el.btnLevelUpWeapon.addEventListener("click", () => this.app.upgradeWeaponLevel());
      this.el.btnTriggerEvolution.addEventListener("click", () => this.app.triggerManualEvolution());
      this.el.btnBuyPotion.addEventListener("click", () => this.app.buyConsumable("potion"));
      this.el.btnBuyApple.addEventListener("click", () => this.app.buyConsumable("apple"));

      // Settings Sliders & Controls
      this.el.sliderBgm.addEventListener("input", () => {
        const val = Number(this.el.sliderBgm.value) / 100;
        this.el.valBgm.textContent = Math.round(val * 100) + "%";
        this.app.save.settings.bgmVolume = val;
        this.app.audio.setBgmVolume(val);
        this.app.persistSave();
      });
      this.el.sliderSfx.addEventListener("input", () => {
        const val = Number(this.el.sliderSfx.value) / 100;
        this.el.valSfx.textContent = Math.round(val * 100) + "%";
        this.app.save.settings.sfxVolume = val;
        this.app.audio.setSfxVolume(val);
        this.app.persistSave();
      });

      this.el.btnModeAnalog.addEventListener("click", () => {
        clickSound();
        this.app.save.settings.controlMode = "analog";
        this.app.persistSave();
        this.applyHudSettings();
        this.syncSettingsUI();
      });
      this.el.btnModeDpad.addEventListener("click", () => {
        clickSound();
        this.app.save.settings.controlMode = "dpad";
        this.app.persistSave();
        this.applyHudSettings();
        this.syncSettingsUI();
      });

      this.el.sliderHudScale.addEventListener("input", () => {
        const val = Number(this.el.sliderHudScale.value) / 100;
        this.el.valHudScale.textContent = Math.round(val * 100) + "%";
        this.app.save.settings.hudScale = val;
        this.app.persistSave();
        this.applyHudSettings();
      });
      this.el.sliderHudOpacity.addEventListener("input", () => {
        const val = Number(this.el.sliderHudOpacity.value) / 100;
        this.el.valHudOpacity.textContent = Math.round(val * 100) + "%";
        this.app.save.settings.hudOpacity = val;
        this.app.persistSave();
        this.applyHudSettings();
      });

      this.el.btnWeatherToggle.addEventListener("click", () => {
        clickSound();
        this.app.save.settings.weatherEnabled = !this.app.save.settings.weatherEnabled;
        this.app.persistSave();
        this.syncSettingsUI();
      });

      this.el.btnOpenHudEditor.addEventListener("click", () => {
        clickSound();
        this.startHudLayoutEditor();
      });
      this.el.btnResetHudLayout.addEventListener("click", () => {
        clickSound();
        this.app.resetHudLayout();
      });
      this.el.btnHudEditReset.addEventListener("click", () => {
        clickSound();
        this.app.resetHudLayout();
      });
      this.el.btnHudEditDone.addEventListener("click", () => {
        clickSound();
        this.finishHudLayoutEditor();
      });

      // Secret Developer Mode Login & Controls
      this.el.btnDevLogin.addEventListener("click", () => this.attemptDevLogin());
      this.el.devInputPass.addEventListener("keydown", (e) => {
        if (e.key === "Enter") this.attemptDevLogin();
      });
      this.el.btnDevActive.addEventListener("click", () => {
        if (!this.app.save.devUnlocked) return;
        clickSound();
        this.app.toggleDevActive();
        this.syncSettingsUI();
        this._refreshVisibleScreenCounts();
      });

      this.el.btnDevJump.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        const lv = Math.max(1, Math.min(MAX_CAMPAIGN_LEVEL, Number(this.el.devLevelInput.value) || 1));
        this.closeSettings();
        this.app.devJumpToLevel(lv);
      });
      this.el.btnDevFinal.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        this.closeSettings();
        this.app.devJumpToLevel(50);
      });

      document.querySelectorAll(".dev-tier-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (!this.app.devToolsActive()) return;
          const tier = Number(btn.getAttribute("data-tier")) || 0;
          this.app.devSetWeaponTier(tier);
          this.syncSettingsUI();
        });
      });

      this.el.btnDevCoins.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        this.app.save.coins += 2000;
        this.app.audio.coinPickup();
        this.app.persistSave();
        this._refreshVisibleScreenCounts();
      });
      this.el.btnDevSupplies.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        this.app.save.potions = Math.max(this.app.save.potions, 5);
        this.app.save.apples = Math.max(this.app.save.apples, 5);
        this.app.audio.upgradeChime();
        this.app.persistSave();
        this._refreshVisibleScreenCounts();
      });
      this.el.btnDevUnlockAll.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        this.app.save.highestUnlockedLevel = MAX_CAMPAIGN_LEVEL;
        this.app.audio.padlockBreak();
        this.app.persistSave();
        if (this.activeScreen === "levels") this.renderLevelSelect();
        this.syncSettingsUI();
      });
      this.el.btnDevUnlockEverything.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        this.app.devUnlockEverything();
        this.syncSettingsUI();
        this._refreshVisibleScreenCounts();
      });
      this.el.btnDevInfinite.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        this.app.toggleInfiniteCoins();
        this.syncSettingsUI();
        this._refreshVisibleScreenCounts();
      });
      this.el.btnDevGod.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        this.app.save.godMode = !this.app.save.godMode;
        if (this.app.world.player) {
          this.app.world.player.godMode = this.app.save.godMode;
        }
        this.app.persistSave();
        this.syncSettingsUI();
      });
      this.el.btnDevFullset.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        this.app.toggleDevFullset();
        this.syncSettingsUI();
      });
      this.el.btnDevHeal.addEventListener("click", () => {
        if (!this.app.devToolsActive()) return;
        if (this.app.world.player) {
          this.app.world.player.hp = this.app.world.player.maxHp;
          this.app.world.player.energy = this.app.world.player.maxEnergy;
          this.app.audio.potionDrink();
        }
      });

      // Pause & Modals
      this.el.btnHudPause.addEventListener("click", () => this.app.togglePause());
      this.el.btnPauseResume.addEventListener("click", () => this.app.togglePause(false));
      this.el.btnPauseBackpack.addEventListener("click", () => {
        clickSound();
        this.app.openBackpack();
      });
      this.el.btnHudBackpack.addEventListener("click", () => {
        clickSound();
        this.app.openBackpack();
      });
      this.el.btnBackpackClose.addEventListener("click", () => {
        clickSound();
        this.app.closeBackpack();
      });
      this.el.btnPauseRestart.addEventListener("click", () => {
        this.hideAllModals();
        if (this.app.isDungeonRun()) this.app.startDungeon();
        else this.app.startLevel(this.app.currentLevel);
      });
      this.el.btnPauseArmory.addEventListener("click", () => {
        this.hideAllModals();
        this.app.world.stop();
        this.armoryReturnScreen = "levels";
        this.showScreen("armory");
      });
      this.el.btnPauseMap.addEventListener("click", () => {
        this.hideAllModals();
        this.app.world.stop();
        this.app.audio.startMusic("chill");
        this.showScreen("levels");
      });

      this.el.btnVictoryMap.addEventListener("click", () => {
        this.hideAllModals();
        this.app.audio.startMusic("chill");
        this.showScreen("levels");
      });
      this.el.btnVictoryArmory.addEventListener("click", () => {
        this.hideAllModals();
        this.app.audio.startMusic("chill");
        this.armoryReturnScreen = "levels";
        this.showScreen("armory");
      });
      this.el.btnVictoryNext.addEventListener("click", () => {
        this.hideAllModals();
        if (this.app.isDungeonRun()) {
          this.app.startDungeon();
          return;
        }
        const nextLv = Math.min(MAX_CAMPAIGN_LEVEL, this.app.currentLevel + 1);
        this.app.startLevel(nextLv);
      });

      this.el.btnDefeatMap.addEventListener("click", () => {
        this.hideAllModals();
        this.app.audio.startMusic("chill");
        this.showScreen("levels");
      });
      this.el.btnDefeatArmory.addEventListener("click", () => {
        this.hideAllModals();
        this.app.audio.startMusic("chill");
        this.armoryReturnScreen = "levels";
        this.showScreen("armory");
      });
      this.el.btnDefeatRetry.addEventListener("click", () => {
        this.hideAllModals();
        if (this.app.isDungeonRun()) this.app.startDungeon();
        else this.app.startLevel(this.app.currentLevel);
      });
    }

    _refreshVisibleScreenCounts() {
      if (this.activeScreen === "levels") this.renderLevelSelect();
      if (this.activeScreen === "armory") this.renderArmory();
      if (this.activeScreen === "wardrobe") this.renderWardrobe();
      if (this.activeScreen === "dungeon") this.renderDungeonScreen();
      this.el.hudPotionCount.textContent = this.app.save.potions;
      this.el.hudAppleCount.textContent = this.app.save.apples;
    }

    attemptDevLogin() {
      const name = (this.el.devInputName.value || "").trim();
      const pass = (this.el.devInputPass.value || "").trim();
      if (name === "Ivan" && pass === "210108") {
        this.app.save.devUnlocked = true;
        this.app.save.devActive = true;
        this.app.persistSave();
        this.app.audio.evolutionFanfare();
        this.el.devLoginMsg.textContent = "";
        this.el.devInputName.value = "";
        this.el.devInputPass.value = "";
        this.syncSettingsUI();
        if (this.activeScreen === "wardrobe") this.renderWardrobe();
      } else {
        this.app.audio.playerHurt();
        this.el.devLoginMsg.textContent = I18n.pick("Invalid credentials.", "Kredensial salah.");
      }
    }

    openSettings(fromPause) {
      this.settingsReturnToPause = Boolean(fromPause);
      this.syncSettingsUI();
      this.el.modalSettings.classList.remove("hidden");
    }

    closeSettings() {
      this.el.modalSettings.classList.add("hidden");
      if (this.settingsReturnToPause && this.app.world.active && this.app.world.paused) {
        this.el.modalPause.classList.remove("hidden");
      }
    }

    syncSettingsUI() {
      const s = this.app.save.settings;
      this.el.sliderBgm.value = Math.round(s.bgmVolume * 100);
      this.el.valBgm.textContent = Math.round(s.bgmVolume * 100) + "%";
      this.el.sliderSfx.value = Math.round(s.sfxVolume * 100);
      this.el.valSfx.textContent = Math.round(s.sfxVolume * 100) + "%";

      this.el.btnModeAnalog.classList.toggle("active", s.controlMode === "analog");
      this.el.btnModeDpad.classList.toggle("active", s.controlMode === "dpad");

      this.el.sliderHudScale.value = Math.round(s.hudScale * 100);
      this.el.valHudScale.textContent = Math.round(s.hudScale * 100) + "%";
      this.el.sliderHudOpacity.value = Math.round(s.hudOpacity * 100);
      this.el.valHudOpacity.textContent = Math.round(s.hudOpacity * 100) + "%";

      const weatherOn = s.weatherEnabled !== false;
      this.el.btnWeatherToggle.classList.toggle("active", weatherOn);
      this.el.btnWeatherToggle.textContent = weatherOn
        ? I18n.t("settings.weatherOn")
        : I18n.t("settings.weatherOff");

      const dev = this.app.save.devUnlocked;
      const devOn = this.app.devToolsActive();
      this.el.devLoginForm.classList.toggle("hidden", dev);
      this.el.devPanel.classList.toggle("hidden", !dev);
      this.el.devPanel.classList.toggle("dev-off", dev && !devOn);
      if (dev) {
        this.el.devStatus.textContent = devOn
          ? I18n.t("settings.devStatusOn")
          : I18n.t("settings.devStatusOff");
        this.el.devStatus.classList.toggle("on", devOn);
        this.el.devStatus.classList.toggle("off", !devOn);
        this.el.btnDevActive.textContent = devOn
          ? I18n.t("settings.devToggleOff")
          : I18n.t("settings.devToggleOn");
        this.el.btnDevActive.classList.toggle("active", devOn);
        this.el.devStatusHint.textContent = devOn
          ? I18n.t("settings.devOnHint")
          : I18n.t("settings.devOffHint");

        const devControls = [
          this.el.devLevelInput,
          this.el.btnDevJump,
          this.el.btnDevFinal,
          this.el.btnDevCoins,
          this.el.btnDevSupplies,
          this.el.btnDevUnlockAll,
          this.el.btnDevUnlockEverything,
          this.el.btnDevInfinite,
          this.el.btnDevGod,
          this.el.btnDevFullset,
          this.el.btnDevHeal
        ];
        devControls.forEach((c) => {
          if (c) c.disabled = !devOn;
        });

        this.el.btnDevGod.textContent = this.app.save.godMode
          ? I18n.t("settings.godOn")
          : I18n.t("settings.godOff");
        this.el.btnDevInfinite.textContent = this.app.save.devInfiniteCoins
          ? I18n.t("settings.infiniteOn")
          : I18n.t("settings.infiniteOff");
        this.el.btnDevFullset.textContent = this.app.save.devFullset
          ? I18n.t("settings.devFullsetOn")
          : I18n.t("settings.devFullsetOff");
        this.el.btnDevFullset.classList.toggle("active", Boolean(this.app.save.devFullset));
        this.el.btnDevInfinite.classList.toggle("active", Boolean(this.app.save.devInfiniteCoins));
        document.querySelectorAll(".dev-tier-btn").forEach((btn) => {
          btn.disabled = !devOn;
          const t = Number(btn.getAttribute("data-tier")) || 0;
          btn.classList.toggle("active", t === (this.app.save.forcedTierOverride || 0));
        });
      } else {
        this.el.devStatusHint.textContent = "";
      }
      this.syncLanguageButtons();
    }

    syncLanguageButtons() {
      const lang = I18n.getLanguage();
      document.querySelectorAll(".lang-btn").forEach((btn) => {
        btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
      });
    }

    onLanguageChanged() {
      I18n.applyStatic();
      this.syncLanguageButtons();
      this.renderGuide();
      this.syncMuteButtons();
      if (this.activeScreen === "levels") this.renderLevelSelect();
      else if (this.activeScreen === "armory") this.renderArmory();
      else if (this.activeScreen === "wardrobe") this.renderWardrobe();
      else if (this.activeScreen === "dungeon") this.renderDungeonScreen();
      if (this.activeScreen === "gameplay") this.refreshGameplayTexts();
      this.syncSettingsUI();
    }

    refreshGameplayTexts() {
      const world = this.app.world;
      if (!world || !world.stageConfig) return;
      const cfg = world.stageConfig;
      if (cfg.isDungeon) {
        this.el.hudStageBadge.textContent = I18n.t("dungeon.runTitle") + " • " + I18n.t("dungeon.heading");
        this.el.pauseStageInfo.textContent = I18n.t("dungeon.heading") + " — " + I18n.t("dungeon.runTitle");
      } else {
        this.el.hudStageBadge.textContent = I18n.t("hud.stage", { n: cfg.level, name: I18n.chapterName(cfg.chapter) });
        this.el.pauseStageInfo.textContent = I18n.t("pause.stage", { n: cfg.level, name: I18n.chapterName(cfg.chapter) });
      }
      if (world.player) this.syncWeaponHud(world.player.stats);
    }

    renderGuide() {
      const grid = this.el.controlsGuideGrid;
      if (!grid) return;
      const g = I18n.guide();
      const buildCol = (titleKey, rows) => {
        const col = document.createElement("div");
        col.className = "controls-guide-col";
        const title = document.createElement("div");
        title.className = "guide-col-title";
        title.textContent = I18n.t(titleKey);
        col.appendChild(title);
        rows.forEach(([actionKey, keysHtml]) => {
          const row = document.createElement("div");
          row.className = "guide-row";
          const action = document.createElement("span");
          action.className = "guide-action";
          action.textContent = I18n.t(actionKey);
          const keys = document.createElement("span");
          keys.className = "guide-keys";
          keys.innerHTML = keysHtml;
          row.appendChild(action);
          row.appendChild(keys);
          col.appendChild(row);
        });
        return col;
      };
      grid.innerHTML = "";
      grid.appendChild(buildCol("settings.guideKeyboard", g.keyboard));
      grid.appendChild(buildCol("settings.guideMobile", g.mobile));
    }

    applyHudSettings() {
      const s = this.app.save.settings;
      document.documentElement.style.setProperty("--hud-scale", String(s.hudScale));
      document.documentElement.style.setProperty("--hud-opacity", String(s.hudOpacity));

      Input.setControlMode(s.controlMode);
      this.el.ctrlAnalog.classList.toggle("hidden", s.controlMode !== "analog");
      this.el.ctrlDpad.classList.toggle("hidden", s.controlMode !== "dpad");

      const pos = s.hudPositions || {};
      document.querySelectorAll(".hud-draggable").forEach((el) => {
        const id = el.getAttribute("data-ctrl-id");
        if (pos[id]) {
          el.style.left = pos[id].x + "%";
          el.style.top = pos[id].y + "%";
        }
      });
    }

    startHudLayoutEditor() {
      this.editingFromSettings = true;
      this.el.modalSettings.classList.add("hidden");
      this.el.hudGameplay.classList.add("active");
      this.el.hudEditToolbar.classList.remove("hidden");
      this.applyHudSettings();
      Input.setEditingLayout(true);
    }

    finishHudLayoutEditor() {
      Input.setEditingLayout(false);
      this.el.hudEditToolbar.classList.add("hidden");
      if (this.activeScreen !== "gameplay") {
        this.el.hudGameplay.classList.remove("active");
      }
      this.app.persistSave();
      if (this.editingFromSettings) {
        this.editingFromSettings = false;
        this.el.modalSettings.classList.remove("hidden");
      }
    }

    syncMuteButtons() {
      const muted = this.app.save.settings.muted;
      this.el.btnTitleMute.querySelector(".audio-label").textContent = muted
        ? I18n.t("title.audioOff")
        : I18n.t("title.audioOn");
      this.el.btnLevelsMute.textContent = muted ? "🔇" : "🔊";
      this.el.btnHudMute.textContent = muted ? "🔇" : "🔊";
    }

    hideAllModals() {
      this.el.modalPause.classList.add("hidden");
      this.el.modalVictory.classList.add("hidden");
      this.el.modalDefeat.classList.add("hidden");
      this.el.modalSettings.classList.add("hidden");
      this.el.modalBackpack.classList.add("hidden");
    }

    renderBackpack() {
      const save = this.app.save;
      const maxTier = getMaxUnlockedTier(save);
      const equipped = this.app.world.active ? save.equippedTier : getEffectiveTierNumber(save);
      this.el.backpackPotionStock.textContent = save.potions;
      this.el.backpackAppleStock.textContent = save.apples;
      this.el.backpackWeapons.innerHTML = "";

      WEAPON_TIERS.forEach((tier) => {
        const unlocked = tier.tier <= maxTier;
        const isEquipped = tier.tier === equipped;
        const card = document.createElement("div");
        card.className = "bp-weapon-card" + (isEquipped ? " equipped" : "") + (unlocked ? "" : " locked-weapon");
        card.innerHTML =
          '<div class="bp-weapon-top">' +
          '<span class="bp-tier-tag">TIER ' + tier.tier + "</span>" +
          '<span class="bp-tier-range">LV. ' + tier.minLevel + "-" + tier.maxLevel + "</span>" +
          "</div>" +
          '<h5 class="bp-weapon-name">' + I18n.weaponName(tier) + "</h5>" +
          '<p class="bp-weapon-ult">☄ ' + I18n.ultimateName(tier) + "</p>";

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "bp-equip-btn";
        if (!unlocked) {
          btn.textContent = I18n.t("backpack.locked");
          btn.disabled = true;
        } else if (isEquipped) {
          btn.textContent = I18n.t("backpack.equipped");
          btn.disabled = true;
        } else {
          btn.textContent = I18n.t("backpack.equip");
          btn.addEventListener("click", () => {
            this.app.equipWeapon(tier.tier);
            this.renderBackpack();
          });
        }
        card.appendChild(btn);
        this.el.backpackWeapons.appendChild(card);
      });
    }

    showBackpackModal() {
      this.renderBackpack();
      this.el.modalBackpack.classList.remove("hidden");
    }

    showScreen(name) {
      this.activeScreen = name;
      this.hideAllModals();

      this.el.screenTitle.classList.toggle("active", name === "title");
      this.el.screenLevels.classList.toggle("active", name === "levels");
      this.el.screenArmory.classList.toggle("active", name === "armory");
      this.el.screenWardrobe.classList.toggle("active", name === "wardrobe");
      this.el.screenDungeon.classList.toggle("active", name === "dungeon");
      this.el.hudGameplay.classList.toggle("active", name === "gameplay");

      if (name === "levels") {
        const focusLv = this.app.save.newlyUnlockedLevel || this.app.save.selectedLevel || 1;
        this.activeChapterTab = getChapterForLevel(focusLv).id;
        this.renderLevelSelect();
      } else if (name === "armory") {
        this.renderArmory();
      } else if (name === "wardrobe") {
        this.renderWardrobe();
      } else if (name === "dungeon") {
        this.renderDungeonScreen();
      } else if (name === "gameplay") {
        this.applyHudSettings();
      }
    }

    renderLevelSelect() {
      const save = this.app.save;
      const effTierNum = getEffectiveTierNumber(save);
      const tierDef = getTierByNumber(effTierNum);
      const nextTier = getNextTier(tierDef.tier);

      this.el.menuCoins.textContent = save.coins;
      this.el.menuCores.textContent = save.evoCores;
      this.el.menuWeaponBadge.textContent = I18n.t("levels.weaponBadge", { tier: tierDef.tier, lv: save.weaponLevel });
      this.el.levelsEvoStatus.textContent = nextTier
        ? I18n.t("levels.evoStatus", {
            lv: save.weaponLevel,
            tier: I18n.weaponShort(tierDef),
            next: tierDef.nextMilestone,
            nextName: I18n.weaponShort(nextTier)
          })
        : I18n.t("levels.evoMax", { lv: save.weaponLevel, tier: I18n.weaponShort(tierDef) });

      this.el.chapterTabs.innerHTML = "";
      CHAPTERS.forEach((chap) => {
        const btn = document.createElement("button");
        btn.type = "button";
        const isLockedChap = save.highestUnlockedLevel < chap.levelRange[0];
        btn.className =
          "chapter-tab" +
          (chap.id === this.activeChapterTab ? " active" : "") +
          (isLockedChap ? " locked-chapter" : "");
        btn.innerHTML =
          '<span class="chapter-tab-title">CH.' + chap.id + " (" + chap.levelRange[0] + "-" + chap.levelRange[1] + ")</span>" +
          '<span class="chapter-tab-name">' + I18n.chapterName(chap) + "</span>";
        btn.addEventListener("click", () => {
          this.app.audio.uiClick();
          this.activeChapterTab = chap.id;
          this.renderLevelSelect();
        });
        this.el.chapterTabs.appendChild(btn);
      });

      const activeChap = CHAPTERS.find((c) => c.id === this.activeChapterTab) || CHAPTERS[0];
      this.el.levelsChapterSub.textContent = I18n.t("levels.chapter", {
        id: activeChap.id,
        name: I18n.chapterName(activeChap)
      });

      this.el.levelGrid.innerHTML = "";
      const startLv = activeChap.levelRange[0];
      const endLv = activeChap.levelRange[1];
      let newlyUnlockedToClear = null;

      for (let lv = startLv; lv <= endLv; lv++) {
        const unlocked = lv <= save.highestUnlockedLevel;
        const cleared = save.clearedLevels.includes(lv);
        const boss = isBossLevel(lv);
        const selected = save.selectedLevel === lv;
        const isNewlyUnlocked = save.newlyUnlockedLevel === lv;

        const node = document.createElement("button");
        node.type = "button";
        node.className =
          "level-node" +
          (boss ? " boss-node" : "") +
          (unlocked ? "" : " locked") +
          (cleared ? " cleared" : "") +
          (selected && unlocked ? " selected" : "") +
          (isNewlyUnlocked ? " unlocking-anim" : "");

        if (isNewlyUnlocked) newlyUnlockedToClear = lv;

        let badgeHtml = "";
        if (!unlocked) badgeHtml = '<span class="padlock-icon" aria-label="Locked">🔒</span>';
        else if (isNewlyUnlocked) badgeHtml = '<span class="padlock-icon" aria-label="Unlocking">🔓</span>';
        else if (cleared) badgeHtml = '<span class="node-badge" style="color:#34e89e">✓</span>';
        else if (boss) badgeHtml = '<span class="node-badge" style="color:#ff5c7a">☠</span>';

        const label = lv === 50
          ? I18n.t("levels.finalBoss")
          : boss
            ? I18n.t("levels.boss")
            : unlocked
              ? I18n.t("levels.stage", { n: lv })
              : I18n.t("levels.locked");

        node.innerHTML =
          badgeHtml +
          '<span class="node-num">' + lv + "</span>" +
          '<span class="node-label">' + label + "</span>";

        if (unlocked) {
          node.addEventListener("click", () => {
            this.app.audio.uiClick();
            save.selectedLevel = lv;
            this.app.persistSave();
            this.renderLevelSelect();
          });
        }
        this.el.levelGrid.appendChild(node);
      }

      if (newlyUnlockedToClear !== null) {
        this.app.audio.padlockBreak();
        save.selectedLevel = newlyUnlockedToClear;
        save.newlyUnlockedLevel = null;
        this.app.persistSave();
      }
    }

    renderArmory() {
      const save = this.app.save;
      const tierDef = getTierByNumber(getEffectiveTierNumber(save));
      const nextTier = getNextTier(tierDef.tier);
      const lvCost = getWeaponLevelUpCost(save.weaponLevel);

      this.el.armoryCoins.textContent = save.coins;
      this.el.armoryCores.textContent = save.evoCores;
      this.el.armoryTierBadge.textContent =
        I18n.t("armory.currentTier", { tier: tierDef.tier }) + " — " + I18n.weaponName(tierDef).toUpperCase();
      this.el.armoryCurrentTierTag.textContent = I18n.t("armory.currentTier", { tier: tierDef.tier });
      this.el.armoryWeaponLevel.textContent = I18n.t("armory.level", { lv: save.weaponLevel });
      this.el.armoryWeaponName.textContent = I18n.weaponName(tierDef);
      this.el.armoryWeaponDesc.textContent = I18n.weaponDesc(tierDef);
      this.el.armoryPotionStock.textContent = save.potions;
      this.el.armoryAppleStock.textContent = save.apples;
      this.el.btnBuyPotion.disabled = save.coins < 35;
      this.el.btnBuyApple.disabled = save.coins < 90;

      const atCapBeforeEvo = Boolean(nextTier && save.weaponLevel >= tierDef.maxLevel);
      this.el.btnLevelUpWeapon.disabled = save.coins < lvCost || atCapBeforeEvo;
      this.el.btnLevelUpWeapon.textContent = atCapBeforeEvo
        ? I18n.t("armory.maxForTier", { tier: tierDef.tier })
        : I18n.t("armory.forge", { cost: lvCost });

      if (nextTier) {
        this.el.armoryNextCard.classList.remove("hidden");
        this.el.armoryNextTierTag.textContent = I18n.t("armory.nextForm", { tier: nextTier.tier });
        this.el.armoryNextMilestone.textContent = I18n.t("armory.evolvesAt", { lv: tierDef.nextMilestone });
        this.el.armoryNextName.textContent = I18n.weaponName(nextTier);
        this.el.armoryNextPerk.textContent = I18n.weaponPerk(nextTier);

        const canEvoWithCore = save.evoCores >= 1;
        const canEvoWithLevel = save.weaponLevel >= tierDef.maxLevel && save.coins >= lvCost;
        this.el.btnTriggerEvolution.disabled = !(canEvoWithCore || canEvoWithLevel);
        this.el.evoBannerTitle.textContent =
          I18n.t("armory.evoTitle", { tier: nextTier.tier, name: I18n.weaponShort(nextTier) });
        if (canEvoWithCore) {
          this.el.evoBannerSub.textContent = I18n.t("armory.evoCore", { lv: tierDef.nextMilestone });
          this.el.btnTriggerEvolution.textContent = I18n.t("armory.evoButtonCore");
        } else if (save.weaponLevel >= tierDef.maxLevel) {
          this.el.evoBannerSub.textContent = I18n.t("armory.evoLevel", {
            lv: save.weaponLevel,
            tier: nextTier.tier,
            cost: lvCost
          });
          this.el.btnTriggerEvolution.textContent = I18n.t("armory.evoButtonCoin", { cost: lvCost });
        } else {
          this.el.evoBannerSub.textContent = I18n.t("armory.evoLocked", {
            lv: tierDef.maxLevel,
            next: tierDef.nextMilestone
          });
          this.el.btnTriggerEvolution.textContent = I18n.t("armory.evoButtonLocked", { next: tierDef.nextMilestone });
        }
      } else {
        this.el.armoryNextCard.classList.add("hidden");
        this.el.btnTriggerEvolution.disabled = true;
        this.el.btnTriggerEvolution.textContent = I18n.t("armory.maxTier");
        this.el.evoBannerTitle.textContent = I18n.t("armory.apexTitle");
        this.el.evoBannerSub.textContent = I18n.t("armory.apexSub");
      }

      this.el.armoryUpgradesList.innerHTML = "";
      UPGRADE_DEFS.forEach((def) => {
        const rank = save.upgrades[def.key] || 0;
        const maxed = rank >= def.maxRank;
        const cost = getUpgradeCost(def, rank);
        const pct = Math.round((rank / def.maxRank) * 100);

        const card = document.createElement("div");
        card.className = "upgrade-card";
        card.innerHTML =
          '<div class="upgrade-card-top">' +
          "<div><h4>" + I18n.upgradeTitle(def) + "</h4><p>" + I18n.upgradeDesc(def) + "</p></div>" +
          '<span class="upgrade-rank">RK ' + rank + "/" + def.maxRank + "</span>" +
          "</div>" +
          '<div class="upgrade-stat-bar"><div class="upgrade-stat-fill" style="width:' + pct + '%"></div></div>';

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "upgrade-btn";
        btn.disabled = maxed || save.coins < cost;
        btn.textContent = maxed ? "MAXED OUT" : "UPGRADE • " + cost + "G";
        btn.addEventListener("click", () => this.app.buyUpgrade(def));
        card.appendChild(btn);
        this.el.armoryUpgradesList.appendChild(card);
      });
    }

    renderWardrobe() {
      const save = this.app.save;
      const outfits = save.outfits;
      this.el.wardrobeCoins.textContent = save.coins;

      const devTools = Boolean(save.devUnlocked && save.devActive);
      const devActive = Boolean(devTools && save.devFullset);
      this.el.wardrobePreviewBadge.textContent = devActive
        ? I18n.t("wardrobe.devForm")
        : I18n.t("wardrobe.baseFighter");
      this.el.wardrobeFormTag.textContent = devActive
        ? I18n.t("wardrobe.devForm")
        : I18n.t("wardrobe.baseFighter");

      // Always visible so regular players can inspect the developer-exclusive set.
      this.el.wardrobeDevCard.classList.remove("hidden");
      this.el.wardrobeDevCard.classList.toggle("locked", !devTools);
      this.el.wardrobeDevBadge.textContent = I18n.t("wardrobe.devOnly");
      if (!save.devUnlocked) {
        this.el.btnToggleDevFullset.disabled = true;
        this.el.btnToggleDevFullset.textContent = I18n.t("wardrobe.devLocked");
        this.el.wardrobeDevNote.textContent = I18n.t("wardrobe.devLockNote");
      } else if (!devTools) {
        this.el.btnToggleDevFullset.disabled = true;
        this.el.btnToggleDevFullset.textContent = I18n.t("wardrobe.devSetLocked");
        this.el.wardrobeDevNote.textContent = I18n.t("wardrobe.devOffNote");
      } else {
        this.el.btnToggleDevFullset.disabled = false;
        this.el.btnToggleDevFullset.textContent = devActive
          ? I18n.t("wardrobe.devSetOn")
          : I18n.t("wardrobe.devSetOff");
        this.el.wardrobeDevNote.textContent = "";
      }
      this.el.btnToggleDevFullset.classList.toggle("active", devActive);

      this.el.wardrobeSlots.innerHTML = "";
      Wardrobe.SLOTS.forEach((slot) => {
        const block = document.createElement("div");
        block.className = "wardrobe-slot-block";
        const heading = document.createElement("h4");
        heading.textContent = I18n.pick(slot.titleEn, slot.titleId);
        block.appendChild(heading);

        const grid = document.createElement("div");
        grid.className = "wardrobe-item-grid";
        Wardrobe.getSlotList(slot.key, true).forEach((item) => {
          const owned = outfits.owned.indexOf(item.id) !== -1;
          const available = owned || Boolean(item.devOnly && devTools);
          const equipped = outfits.equipped[slot.key] === item.id;
          const devLocked = Boolean(item.devOnly && !devTools);
          const card = document.createElement("button");
          card.type = "button";
          card.className =
            "wardrobe-item" +
            (available && !devLocked ? " owned" : " locked") +
            (equipped && !devLocked ? " equipped" : "") +
            (item.devOnly ? " dev-item" : "");

          const swatch = document.createElement("span");
          swatch.className = "wi-swatch";
          swatch.style.background = item.color || "#8d99ae";
          card.appendChild(swatch);

          const name = document.createElement("span");
          name.className = "wi-name";
          name.textContent = Wardrobe.itemName(item);
          card.appendChild(name);

          const tag = document.createElement("span");
          tag.className = "wi-tag";
          if (item.devOnly) tag.textContent = I18n.t("wardrobe.devOnly");
          else if (equipped) tag.textContent = I18n.t("wardrobe.equipped");
          else if (owned) tag.textContent = I18n.t("wardrobe.equip");
          else tag.textContent = item.price === 0 ? I18n.t("wardrobe.free") : I18n.t("wardrobe.buy", { cost: item.price });
          card.appendChild(tag);

          card.addEventListener("click", () => {
            if (devLocked) return;
            this.app.wardrobePick(slot.key, item.id);
          });
          grid.appendChild(card);
        });
        block.appendChild(grid);
        this.el.wardrobeSlots.appendChild(block);
      });

      const colorLabels = {
        outfit: "wardrobe.colorOutfit",
        accessory: "wardrobe.colorAccessory",
        trim: "wardrobe.colorTrim"
      };
      this.el.wardrobeColors.innerHTML = "";
      Object.keys(Wardrobe.COLOR_OPTIONS).forEach((cat) => {
        const row = document.createElement("div");
        row.className = "wardrobe-color-row";
        const label = document.createElement("span");
        label.className = "wc-label";
        label.textContent = I18n.t(colorLabels[cat]);
        row.appendChild(label);

        const swatches = document.createElement("div");
        swatches.className = "wc-swatches";
        const ownedColors = outfits.ownedColors[cat] || [];
        const current = outfits.colors[cat] || "";
        Wardrobe.COLOR_OPTIONS[cat].forEach((opt) => {
          const owned = ownedColors.indexOf(opt.hex) !== -1;
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "wc-swatch" + (current === opt.hex ? " selected" : "") + (owned ? "" : " locked");
          btn.style.background = opt.hex || "linear-gradient(135deg,#5a6b8c,#2a3550)";
          btn.title = I18n.pick(opt.nameEn, opt.nameId) + (owned ? "" : " • " + opt.price + "G");
          btn.addEventListener("click", () => this.app.wardrobePickColor(cat, opt.hex));
          swatches.appendChild(btn);
        });
        row.appendChild(swatches);
        this.el.wardrobeColors.appendChild(row);
      });
    }

    updateWardrobePreview(dt) {
      if (this.activeScreen !== "wardrobe") return;
      this.wardrobeTime += dt;
      const appearance = Wardrobe.buildAppearance(this.app.save);
      const tierDef = appearance.devFullset
        ? { tier: 6, glowColor: "#8cf6ff", trailColor: "#ffe066" }
        : getTierByNumber(getEffectiveTierNumber(this.app.save));
      Renderer.renderWardrobePreview(this.el.wardrobePreviewCanvas, appearance, tierDef, this.wardrobeTime);

      if (this.el.wardrobeDevPreview) {
        const devAppearance = Wardrobe.buildAppearance({
          devUnlocked: true,
          devActive: true,
          devFullset: true,
          outfits: this.app.save.outfits
        });
        Renderer.renderWardrobePreview(
          this.el.wardrobeDevPreview,
          devAppearance,
          { tier: 6, glowColor: "#8cf6ff", trailColor: "#ffe066" },
          this.wardrobeTime + 2.1
        );
      }
    }

    renderDungeonScreen() {
      const save = this.app.save;
      const cfg = buildDungeonConfig(save);
      this.el.dungeonCoins.textContent = save.coins;
      this.el.dungeonRewardCoins.textContent = "+" + cfg.rewardCoins;
      this.drawDungeonOverview(cfg);
    }

    drawDungeonOverview(cfg) {
      const canvas = this.el.dungeonMapCanvas;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;
      const pad = 46;
      const span = Math.max(1, w - pad * 2);

      ctx.clearRect(0, 0, w, h);

      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#0b1020");
      bg.addColorStop(1, "#090c16");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Floor guide line
      const y = h * 0.58;
      ctx.strokeStyle = "rgba(140,246,255,0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(w - pad, y);
      ctx.stroke();
      ctx.setLineDash([6, 8]);
      ctx.strokeStyle = "rgba(140,246,255,0.12)";
      ctx.beginPath();
      ctx.moveTo(pad, y - 46);
      ctx.lineTo(w - pad, y - 46);
      ctx.stroke();
      ctx.setLineDash([]);

      const xFor = (wx) => pad + (wx / cfg.stageWidth) * span;

      const drawNode = (wx, color, label, sub) => {
        const x = xFor(wx);
        ctx.save();
        ctx.shadowColor = color;
        ctx.shadowBlur = 16;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, 11, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = "#eaf2ff";
        ctx.font = "800 15px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(label, x, y - 24);
        if (sub) {
          ctx.fillStyle = "rgba(200,214,240,0.65)";
          ctx.font = "600 11px Segoe UI, sans-serif";
          ctx.fillText(sub, x, y + 30);
        }
      };

      // Training dummy zone
      const dx = xFor(640);
      ctx.strokeStyle = "rgba(255,255,255,0.18)";
      ctx.lineWidth = 2;
      ctx.strokeRect(dx - 34, y - 66, 68, 40);
      ctx.fillStyle = "#9aa7c7";
      ctx.font = "700 11px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(I18n.t("dungeon.mapDummies"), dx, y - 74);

      cfg.groups.forEach((g) => {
        const label = g.label === "BOSS"
          ? I18n.t("dungeon.mapBoss")
          : I18n.t("dungeon.mapGroup") + " " + g.label;
        drawNode(g.x, GROUP_COLORS[g.label] || "#ffffff", label);
      });

      // Start marker
      const sx = xFor(380);
      ctx.fillStyle = "#8cf6ff";
      ctx.beginPath();
      ctx.moveTo(sx, y - 30);
      ctx.lineTo(sx + 10, y - 22);
      ctx.lineTo(sx, y - 14);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(200,230,255,0.8)";
      ctx.font = "700 11px Segoe UI, sans-serif";
      ctx.fillText(I18n.t("dungeon.mapStart"), sx, y - 38);
    }

    updateArmoryPreviews(dt) {
      if (this.activeScreen === "wardrobe") {
        this.updateWardrobePreview(dt);
        return;
      }
      if (this.activeScreen !== "armory") return;
      this.previewTime += dt;
      const tierDef = getTierByNumber(getEffectiveTierNumber(this.app.save));
      const nextTier = getNextTier(tierDef.tier);
      Renderer.renderWeaponPreviewCanvas(this.el.previewCurrentCanvas, tierDef, this.previewTime);
      if (nextTier) {
        Renderer.renderWeaponPreviewCanvas(this.el.previewNextCanvas, nextTier, this.previewTime + 1.2);
      }
    }

    syncWeaponHud(weaponStats) {
      this.el.hudWeaponChip.textContent = I18n.t("hud.weaponChip", {
        tier: weaponStats.tierDef.tier,
        short: I18n.weaponShort(weaponStats.tierDef).toUpperCase(),
        lv: weaponStats.weaponLevel
      });
      this.el.specialBtnLabel.textContent = weaponStats.tierDef.specialName
        ? I18n.specialName(weaponStats.tierDef).toUpperCase()
        : "SKILL";
      this.el.ultimateBtnLabel.textContent = weaponStats.ultimateShortLabel || "ULT";
    }

    onStageStart(stageConfig, weaponStats) {
      if (stageConfig.isDungeon) {
        this.el.hudStageBadge.textContent = I18n.t("dungeon.runTitle") + " • " + I18n.t("dungeon.heading");
        this.el.pauseStageInfo.textContent = I18n.t("dungeon.heading") + " — " + I18n.t("dungeon.runTitle");
        this.el.dungeonHud.classList.remove("hidden");
        this.setDungeonObjective(stageConfig.groups[0].label, stageConfig.groups[0]);
        this.lastDungeonGroup = stageConfig.groups[0].label;
      } else {
        this.el.hudStageBadge.textContent = I18n.t("hud.stage", {
          n: stageConfig.level,
          name: I18n.chapterName(stageConfig.chapter)
        });
        this.el.pauseStageInfo.textContent = I18n.t("pause.stage", {
          n: stageConfig.level,
          name: I18n.chapterName(stageConfig.chapter)
        });
        this.el.dungeonHud.classList.add("hidden");
      }
      this.syncWeaponHud(weaponStats);
      this.el.hudBossBar.classList.add("hidden");
      this.el.bossWarningBanner.classList.add("hidden");
      this.el.stageBannerToast.classList.add("hidden");
      this.el.hudPotionCount.textContent = this.app.save.potions;
      this.el.hudAppleCount.textContent = this.app.save.apples;
    }

    setDungeonObjective(label, group) {
      const isBoss = label === "BOSS";
      this.el.dungeonObjectiveText.textContent = isBoss
        ? I18n.t("dungeon.objectiveBoss")
        : I18n.t("dungeon.objective", { label: label });
      const color = GROUP_COLORS[label] || "#eaf2ff";
      this.el.dungeonObjectiveText.style.color = color;
      if (group) this.lastDungeonGroup = label;
    }

    onDungeonGroup(label) {
      this.setDungeonObjective(label);
      this.el.stageToastText.textContent = I18n.t(
        label === "BOSS" ? "toast.dungeonBoss" : "toast.dungeonGroup",
        { label: label }
      );
      this.el.stageBannerToast.classList.remove("hidden");
      global.clearTimeout(this._dungeonToastTimer);
      this._dungeonToastTimer = global.setTimeout(() => {
        this.el.stageBannerToast.classList.add("hidden");
      }, 2200);
    }

    updateDungeonMap(data) {
      if (!data || !data.isDungeon) return;
      const canvas = this.el.dungeonMiniCanvas;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;
      const pad = 22;
      const y = h * 0.6;
      const span = Math.max(1, w - pad * 2);
      const xFor = (wx) => pad + (Math.max(0, Math.min(data.stageWidth, wx)) / data.stageWidth) * span;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = "rgba(8,12,22,0.72)";
      ctx.strokeStyle = "rgba(140,246,255,0.25)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(0.5, 0.5, w - 1, h - 1, 10) : ctx.rect(0.5, 0.5, w - 1, h - 1);
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = "rgba(140,246,255,0.25)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad, y);
      ctx.lineTo(w - pad, y);
      ctx.stroke();

      data.groups.forEach((g) => {
        const x = xFor(g.x);
        const cleared = data.playerX > g.x + 120;
        ctx.fillStyle = cleared ? "rgba(120,140,175,0.4)" : (GROUP_COLORS[g.label] || "#fff");
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(234,242,255,0.85)";
        ctx.font = "700 9px Segoe UI, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(g.label, x, y - 10);
      });

      for (const e of data.enemies || []) {
        ctx.fillStyle = e.boss ? "#ff3b5c" : "rgba(255,138,92,0.85)";
        ctx.beginPath();
        ctx.arc(xFor(e.x), y + 9, e.boss ? 4 : 2, 0, Math.PI * 2);
        ctx.fill();
      }

      const px = xFor(data.playerX);
      ctx.save();
      ctx.shadowColor = "#8cf6ff";
      ctx.shadowBlur = 10;
      ctx.fillStyle = "#8cf6ff";
      ctx.beginPath();
      ctx.arc(px, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    onBossIntro(boss) {
      this.el.hudBossBar.classList.remove("hidden");
      this.el.hudBossName.textContent = I18n.bossName(boss) + " — " + I18n.bossTitle(boss);
      this.el.warningBossSub.textContent = I18n.bossName(boss);
      this.el.bossWarningBanner.classList.remove("hidden");
      global.clearTimeout(this._bossWarnTimer);
      this._bossWarnTimer = global.setTimeout(() => {
        this.el.bossWarningBanner.classList.add("hidden");
      }, 2100);
    }

    onBossDefeated() {
      this.el.hudBossBar.classList.add("hidden");
    }

    onDoorSpawned(isRoyal) {
      this.el.stageToastText.textContent = isRoyal
        ? I18n.t("toast.royal")
        : I18n.t("toast.stageClear");
      this.el.stageBannerToast.classList.remove("hidden");
    }

    _updateButtonCooldown(btnEl, radialEl, textEl, remaining, total) {
      if (remaining > 0.02) {
        const ratio = Math.min(1, remaining / Math.max(0.05, total));
        const deg = Math.round(ratio * 360);
        if (radialEl) {
          radialEl.style.background = "conic-gradient(rgba(0,0,0,0.72) " + deg + "deg, transparent 0deg)";
        }
        if (textEl) {
          textEl.classList.remove("hidden");
          textEl.textContent = remaining >= 1 ? remaining.toFixed(1) + "s" : remaining.toFixed(1);
        }
        if (btnEl) btnEl.classList.add("on-cooldown");
      } else {
        if (radialEl) radialEl.style.background = "none";
        if (textEl) textEl.classList.add("hidden");
        if (btnEl) btnEl.classList.remove("on-cooldown");
      }
    }

    updateGameplayHud(player, boss, stageCoins) {
      const hpPct = Math.max(0, Math.min(100, (player.hp / player.maxHp) * 100));
      const shieldPct = Math.max(0, Math.min(100, (player.shieldHp / player.maxHp) * 100));
      const enPct = Math.max(0, Math.min(100, (player.energy / player.maxEnergy) * 100));

      this.el.hudHpFill.style.width = hpPct + "%";
      this.el.hudShieldFill.style.width = shieldPct + "%";
      this.el.hudHpText.textContent =
        Math.ceil(player.hp) + (player.shieldHp > 0 ? " (+" + Math.ceil(player.shieldHp) + ")" : "") + " / " + player.maxHp;

      this.el.hudEnFill.style.width = enPct + "%";
      this.el.hudEnText.textContent = Math.floor(player.energy) + " / " + player.maxEnergy;
      this.el.hudCoins.textContent = this.app.save.coins + stageCoins;
      this.el.hudPotionCount.textContent = this.app.save.potions;
      this.el.hudAppleCount.textContent = this.app.save.apples;

      if (player.enchantTimer > 0) {
        this.el.hudEnchantPill.classList.remove("hidden");
        this.el.hudEnchantPill.textContent = "🍎 ENCHANTED " + player.enchantTimer.toFixed(1) + "s";
      } else {
        this.el.hudEnchantPill.classList.add("hidden");
      }

      // Radial + numeric countdown overlays on action & consumable buttons
      this._updateButtonCooldown(this.el.touchAttack, this.el.atkRadial, null, player.attackTimer > 0 ? player.attackTimer : player.attackRecoveryTimer, player.attackDuration);
      this._updateButtonCooldown(this.el.touchDash, this.el.dashRadial, this.el.dashCdText, player.dashCooldownTimer, player.stats.dashCooldown);
      this._updateButtonCooldown(this.el.touchSpecial, this.el.specialRadial, this.el.specialCdText, player.specialCooldownTimer, player.stats.specialCooldown);
      this._updateButtonCooldown(this.el.touchUltimate, this.el.ultimateRadial, this.el.ultimateCdText, player.ultCooldownTimer, player.stats.ultimateCooldown || 5.0);
      const ultPct = Math.max(0, Math.min(100, Math.floor(((player.ultMeter || 0) / (player.ultMax || 100)) * 100)));
      this.el.ultMeterText.textContent = ultPct + "%";
      const ultReady = ultPct >= 100 && player.ultCooldownTimer <= 0;
      this.el.ultMeterText.classList.toggle("ready", ultReady);
      this.el.touchUltimate.classList.toggle("ult-ready", ultReady);
      this._updateButtonCooldown(this.el.touchPotion, this.el.potionRadial, this.el.potionCdText, player.potionCooldownTimer, player.stats.potionCooldown);
      this._updateButtonCooldown(this.el.touchApple, this.el.appleRadial, this.el.appleCdText, player.appleCooldownTimer, player.stats.appleCooldown);

      if (boss) {
        const bhp = Math.max(0, Math.min(100, (boss.hp / boss.maxHp) * 100));
        this.el.hudBossHpFill.style.width = bhp + "%";
        this.el.hudBossHpPct.textContent = Math.ceil(bhp) + "%";
      }
    }

    showPauseModal(paused) {
      this.el.modalPause.classList.toggle("hidden", !paused);
    }

    showVictoryModal(summary, evolvedToTier) {
      const cfg = summary.stageConfig;
      const isBoss = cfg.isBossLevel;
      const isFinal = cfg.isFinalLevel;
      const isDungeon = Boolean(cfg.isDungeon);

      if (isDungeon) {
        this.el.victoryCrown.classList.remove("hidden");
        this.el.victoryCrown.textContent = I18n.t("victory.crownDungeon");
        this.el.victoryTitle.textContent = I18n.t("victory.dungeonTitle");
        this.el.victorySub.textContent = I18n.t("victory.dungeonSub");
        this.el.btnVictoryNext.textContent = I18n.t("victory.again");
        this.el.btnVictoryNext.classList.remove("hidden");
        this.el.btnVictoryArmory.classList.add("hidden");
      } else {
        this.el.victoryCrown.classList.toggle("hidden", !isBoss);
        this.el.btnVictoryArmory.classList.remove("hidden");
        if (isFinal) {
          this.el.victoryCrown.textContent = I18n.t("victory.crownFinal");
          this.el.victoryTitle.textContent = I18n.t("victory.finalTitle");
          this.el.victorySub.textContent = I18n.t("victory.finalSub");
          this.el.btnVictoryNext.classList.add("hidden");
        } else {
          this.el.victoryCrown.textContent = I18n.t("victory.crownChapter");
          this.el.victoryTitle.textContent = isBoss
            ? I18n.t("victory.chapter", { n: cfg.chapter.id })
            : I18n.t("victory.stage", { n: cfg.level });
          this.el.victorySub.textContent = I18n.t("victory.nextUnlocked", { n: cfg.level + 1 });
          this.el.btnVictoryNext.textContent = I18n.t("victory.next");
          this.el.btnVictoryNext.classList.remove("hidden");
        }
      }

      this.el.victoryCoins.textContent = "+" + summary.earnedCoins;
      this.el.victoryCores.textContent = "+" + summary.earnedCores;
      this.el.victoryCoresBox.classList.toggle("hidden", summary.earnedCores <= 0);
      this.el.victoryCombo.textContent = summary.maxCombo + "x";

      if (evolvedToTier) {
        this.el.victoryEvoPanel.classList.remove("hidden");
        this.el.victoryEvoName.textContent =
          "TIER " + evolvedToTier.tier + ": " + I18n.weaponName(evolvedToTier).toUpperCase();
        this.el.victoryEvoDesc.textContent = I18n.t("victory.evoDesc", { lv: this.app.save.weaponLevel });
      } else {
        this.el.victoryEvoPanel.classList.add("hidden");
      }

      this.el.modalVictory.classList.remove("hidden");
    }

    showDefeatModal() {
      this.el.modalDefeat.classList.remove("hidden");
    }
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.UIController = UIController;
})(window);
