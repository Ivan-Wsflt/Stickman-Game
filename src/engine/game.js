(function (global) {
  "use strict";

  const { Player, Enemy, GiantBoss, StageDoor, LootDrop, GROUND_Y } = global.StickmanApp.Entities;
  const { buildStageConfig, buildDungeonConfig } = global.StickmanApp.Levels;
  const { computePlayerWeaponStats } = global.StickmanApp.Weapons;
  const Renderer = global.StickmanApp.Renderer;
  const I18n = global.StickmanApp.I18n;
  const Wardrobe = global.StickmanApp.Wardrobe;

  class GameWorld {
    constructor(audio, callbacks) {
      this.Audio = audio;
      this.callbacks = callbacks || {};
      this.active = false;
      this.paused = false;

      this.saveRef = null;
      this.stageConfig = null;
      this.player = null;
      this.enemies = [];
      this.dummies = [];
      this.boss = null;
      this.door = null;
      this.lootDrops = [];

      this.projectiles = [];
      this.slashArcs = [];
      this.particles = [];
      this.floatingTexts = [];
      this.lightningBolts = [];
      this.cracks = [];
      this.ultimateFx = [];
      this.screenFlash = null;

      this.waveIndex = 0;
      this.waveActive = false;
      this.allWavesCleared = false;
      this.doorTransitioning = false;
      this.doorTransitionTimer = 0;

      this.arenaMinX = 0;
      this.arenaMaxX = 1280;
      this.cameraX = 0;
      this.cameraZoom = 1.0;
      this.targetCameraZoom = 1.0;
      this.shakeTime = 0;
      this.shakeIntensity = 0;
      this.hitstopTimer = 0;
      this.time = 0;

      this.earnedCoins = 0;
      this.comboCount = 0;
      this.comboDecayTimer = 0;
      this.maxCombo = 0;
      this.gameOverTriggered = false;
    }

    startStage(level, saveState) {
      this._start(buildStageConfig(level), saveState);
    }

    startDungeon(saveState) {
      this._start(buildDungeonConfig(saveState), saveState);
    }

    _start(config, saveState) {
      this.saveRef = saveState;
      this.stageConfig = config;
      const weaponStats = computePlayerWeaponStats(saveState);
      const appearance = Wardrobe ? Wardrobe.buildAppearance(saveState) : null;
      this.player = new Player(weaponStats, appearance);
      this.player.godMode = Boolean(saveState.devUnlocked && saveState.devActive && saveState.godMode);

      this.enemies = [];
      this.dummies = (this.stageConfig.dummies || []).map((d) => {
        const dummy = {
          x: d.x,
          y: GROUND_Y,
          variant: d.variant || 0,
          isBoss: false,
          state: "idle",
          hitFlash: 0
        };
        dummy.receiveHit = (dmg, dir, force, crit, breaks, world, Audio) => {
          dummy.hitFlash = 0.18;
          world.spawnFloatingText(
            dummy.x + (Math.random() * 18 - 9),
            GROUND_Y - 128,
            String(dmg),
            crit ? "#ffe066" : "#ffffff",
            crit ? 1.15 : 1.0
          );
          world.spawnSparks(dummy.x, GROUND_Y - 90, crit ? "#ffe066" : "#ffb347", crit ? 10 : 6);
          if (Audio && Audio.hit) Audio.hit(false, crit);
        };
        return dummy;
      });
      this.boss = null;
      this.door = null;
      this.lootDrops = [];

      this.projectiles = [];
      this.slashArcs = [];
      this.particles = [];
      this.floatingTexts = [];
      this.lightningBolts = [];
      this.cracks = [];
      this.ultimateFx = [];
      this.screenFlash = null;

      this.waveIndex = 0;
      this.waveActive = false;
      this.allWavesCleared = false;
      this.doorTransitioning = false;
      this.doorTransitionTimer = 0;

      this.arenaMinX = 0;
      this.arenaMaxX = this.stageConfig.stageWidth;
      this.cameraX = 0;
      this.cameraZoom = 1.0;
      this.targetCameraZoom = 1.0;
      this.shakeTime = 0;
      this.shakeIntensity = 0;
      this.hitstopTimer = 0;
      this.time = 0;

      this.earnedCoins = 0;
      this.comboCount = 0;
      this.comboDecayTimer = 0;
      this.maxCombo = 0;
      this.gameOverTriggered = false;

      this.active = true;
      this.paused = false;

      if (this.callbacks.onStageStart) {
        this.callbacks.onStageStart(this.stageConfig, weaponStats);
      }

      if (this.stageConfig.isDungeon && this.callbacks.onDungeonGroup) {
        const firstGroup = this.stageConfig.groups && this.stageConfig.groups[0];
        this.callbacks.onDungeonGroup(firstGroup ? firstGroup.label : "A");
      }

      if (this.stageConfig.waves.length > 0 && this.player.x >= this.stageConfig.waves[0].triggerX) {
        this._spawnWave(this.stageConfig.waves[0]);
      }

      try {
        this.Audio.startMusic(this.stageConfig.isBossLevel ? "boss" : "chill");
      } catch (e) {
        // Ignore audio unlock restrictions until first interaction
      }
    }

    stop() {
      this.active = false;
      this.paused = false;
    }

    setPaused(paused) {
      this.paused = Boolean(paused);
    }

    addShake(intensity) {
      this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
      this.shakeTime = 0.22;
    }

    addHitstop(duration) {
      this.hitstopTimer = Math.max(this.hitstopTimer, duration);
    }

    addCoins(amount) {
      this.earnedCoins += amount;
      this.Audio.coinPickup();
    }

    gainUltimate(amount) {
      if (this.player) this.player.addUltCharge(amount);
    }

    flashScreen(color, alpha, duration) {
      this.screenFlash = { color: color || "#ffffff", alpha: alpha || 0.5, life: duration || 0.3, maxLife: duration || 0.3 };
    }

    maybeDropEnemyLoot(x, y, isElite) {
      const roll = Math.random();
      if (roll < (isElite ? 0.20 : 0.11)) {
        this.lootDrops.push(new LootDrop("apple", x, y));
      } else if (roll < (isElite ? 0.58 : 0.36)) {
        this.lootDrops.push(new LootDrop("potion", x, y));
      } else if (roll < 0.72) {
        this.lootDrops.push(new LootDrop("coin", x, y));
      }
    }

    spawnBossLoot(x) {
      this.lootDrops.push(new LootDrop("potion", x - 40, GROUND_Y - 120, -140, -420));
      this.lootDrops.push(new LootDrop("potion", x + 40, GROUND_Y - 120, 140, -420));
      this.lootDrops.push(new LootDrop("apple", x - 15, GROUND_Y - 140, -75, -480));
      this.lootDrops.push(new LootDrop("apple", x + 15, GROUND_Y - 140, 75, -480));
      for (let i = 0; i < 4; i++) {
        this.lootDrops.push(new LootDrop("coin", x, GROUND_Y - 120, (i - 1.5) * 110, -360 - i * 35));
      }
    }

    spawnDust(x, y, count) {
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: x + (Math.random() * 22 - 11),
          y: y - 3,
          vx: (Math.random() - 0.5) * 140,
          vy: -30 - Math.random() * 80,
          size: 2.5 + Math.random() * 3,
          color: "#9aa7c7",
          life: 0.35,
          maxLife: 0.35
        });
      }
    }

    spawnSparks(x, y, color, count) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 90 + Math.random() * 280;
        this.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 45,
          size: 2 + Math.random() * 3.5,
          color: color || "#ffe066",
          life: 0.28 + Math.random() * 0.24,
          maxLife: 0.52
        });
      }
    }

    spawnFloatingText(x, y, text, color, scale) {
      this.floatingTexts.push({
        x,
        y,
        vy: -55,
        text,
        color: color || "#ffffff",
        scale: scale || 1.0,
        life: 0.85
      });
    }

    spawnGroundCrack(x) {
      this.cracks.push({ x, life: 3.5 });
    }

    spawnEnemyProjectile(x, y, vx, damage, color, gravity) {
      this.projectiles.push({
        fromPlayer: false,
        kind: "bolt",
        x,
        y,
        vx,
        vy: gravity ? -280 : 0,
        gravity: gravity || 0,
        damage,
        color,
        life: 2.4
      });
    }

    spawnBossShockwave(x, y, dir, damage, color) {
      this.projectiles.push({
        fromPlayer: false,
        kind: "shockwave",
        x,
        y: y - 4,
        vx: dir * 470,
        vy: 0,
        gravity: 0,
        damage,
        color,
        life: 1.5
      });
    }

    spawnPlayerWave(x, y, dir, damage, color) {
      this.projectiles.push({
        fromPlayer: true,
        kind: "plasma_arc",
        x,
        y,
        vx: dir * 680,
        vy: 0,
        gravity: 0,
        damage,
        color,
        hitIds: new Set(),
        life: 1.15
      });
    }

    executePlayerMeleeHit(player) {
      const stats = player.stats;
      const tier = stats.tierDef.tier;
      const reach = stats.reach + (player.comboStep === 2 ? 22 : 0);
      const isFinisher = player.comboStep === 2;

      this.slashArcs.push({
        x: player.x + player.facing * 20,
        y: player.y - 46,
        facing: player.facing,
        radius: reach * 0.76,
        startAngle: player.comboStep === 1 ? -1.4 : -1.05,
        endAngle: player.comboStep === 1 ? 0.9 : 1.05,
        color: stats.tierDef.trailColor,
        width: tier >= 3 ? 16 : 11,
        life: 0.16,
        maxLife: 0.16
      });

      const targets = this._getAliveTargets();
      let hitCount = 0;

      for (const t of targets) {
        const dx = t.x - player.x;
        const inFront = Math.sign(dx) === player.facing || Math.abs(dx) < 34;
        const targetRadius = t.isBoss ? 88 : 32;
        if (!inFront || Math.abs(dx) > reach + targetRadius || Math.abs(t.y - player.y) > (t.isBoss ? 190 : 98)) {
          continue;
        }

        const isCrit = Math.random() < stats.critChance || player.isDashStrike;
        const comboMul = isFinisher ? 1.42 : player.isDashStrike ? 1.32 : player.isJumpAttack ? 1.15 : 1.0;
        const dmg = Math.round(stats.damage * comboMul * (isCrit ? stats.critMult : 1.0));
        const breaksShield = stats.piercesShield || isFinisher || player.isDashStrike;

        t.receiveHit(dmg, player.facing, isFinisher ? 340 : 190, isCrit, breaksShield, this, this.Audio);
        hitCount++;

        if (tier === 3 && isFinisher && !t.isBoss) {
          t.x = player.x + player.facing * 56;
        }
      }

      if (stats.shootsWave && isFinisher) {
        this.spawnPlayerWave(
          player.x + player.facing * 32,
          player.y - 46,
          player.facing,
          Math.round(stats.damage * 0.85),
          stats.tierDef.trailColor
        );
      }

      if (hitCount > 0) {
        this._registerCombo(hitCount);
        player.energy = Math.min(player.maxEnergy, player.energy + 6 * hitCount);
        player.addUltCharge(3.5 * hitCount);
        if (isFinisher || hitCount >= 2) {
          this.addHitstop(0.045);
          this.addShake(isFinisher ? 7 : 4);
        }
      }
    }

    executePlayerSpecial(player) {
      const stats = player.stats;
      const tier = stats.tierDef.tier;
      const baseSpecialDmg = Math.round(stats.damage * 2.2 * stats.specialMult);
      const targets = this._getAliveTargets();

      if (tier === 1) {
        this.slashArcs.push({
          x: player.x,
          y: player.y - 44,
          facing: 1,
          radius: 145,
          startAngle: 0,
          endAngle: Math.PI * 2,
          color: stats.tierDef.trailColor,
          width: 14,
          life: 0.25,
          maxLife: 0.25
        });
        for (const t of targets) {
          if (Math.abs(t.x - player.x) <= 170) {
            t.receiveHit(baseSpecialDmg, t.x >= player.x ? 1 : -1, 420, true, true, this, this.Audio);
            this._registerCombo(1);
            player.addUltCharge(4);
          }
        }
      } else if (tier === 2) {
        this.slashArcs.push({
          x: player.x,
          y: player.y - 48,
          facing: player.facing,
          radius: 175,
          startAngle: -0.5,
          endAngle: 0.5,
          color: "#38e8ff",
          width: 18,
          life: 0.22,
          maxLife: 0.22
        });
        for (const t of targets) {
          if (Math.abs(t.x - player.x) <= 280) {
            t.receiveHit(Math.round(baseSpecialDmg * 1.15), player.facing, 320, true, true, this, this.Audio);
            this._registerCombo(1);
            player.addUltCharge(4);
          }
        }
      } else if (tier === 3) {
        this.spawnSparks(player.x + player.facing * 80, player.y - 40, "#ff3b5c", 28);
        for (const t of targets) {
          if (Math.abs(t.x - player.x) <= 370) {
            if (!t.isBoss) t.x = player.x + player.facing * (55 + Math.random() * 35);
            t.receiveHit(Math.round(baseSpecialDmg * 1.25), player.facing, 360, true, true, this, this.Audio);
            this._registerCombo(1);
            player.addUltCharge(4);
          }
        }
        this.addShake(12);
      } else {
        this.spawnPlayerWave(player.x + player.facing * 24, player.y - 46, player.facing, baseSpecialDmg, "#c58aff");
        this.spawnPlayerWave(player.x - player.facing * 24, player.y - 46, -player.facing, baseSpecialDmg, "#c58aff");
        this.spawnSparks(player.x, player.y - 44, "#c58aff", 38);
        for (const t of targets) {
          if (Math.abs(t.x - player.x) <= 340) {
            this.lightningBolts.push({
              x1: player.x,
              y1: player.y - 50,
              x2: t.x,
              y2: t.y - 45,
              life: 0.24,
              maxLife: 0.24
            });
            t.receiveHit(Math.round(baseSpecialDmg * 1.3), player.facing, 400, true, true, this, this.Audio);
            this._registerCombo(1);
            player.addUltCharge(4);
          }
        }
      }

      this.addHitstop(0.06);
    }

    onUltimateStart(player, stats) {
      this.addHitstop(0.08);
      this.addShake(11);
      this.cameraZoom = Math.max(0.6, this.cameraZoom * 0.93);
      this.flashScreen(stats.tierDef.glowColor, 0.22, 0.22);
      this.spawnFloatingText(player.x, player.y - 132, stats.ultimateName, stats.tierDef.glowColor, 1.3);
      this.spawnSparks(player.x, player.y - 60, stats.tierDef.trailColor, 24);
    }

    executePlayerUltimate(player) {
      const stats = player.stats;
      const tier = stats.tierDef.tier;
      const targets = this._getAliveTargets();
      const mul = stats.damage * stats.specialMult;
      const trail = stats.tierDef.trailColor;
      let hitCount = 0;

      const hit = (t, dmg, force, crit) => {
        if (!t || t.state === "dead") return;
        t.receiveHit(Math.round(dmg), t.x >= player.x ? 1 : -1, force, crit !== false, true, this, this.Audio);
        this._registerCombo(1);
        hitCount++;
      };

      if (tier === 1) {
        const dmg = mul * 3.2;
        for (const t of targets) {
          if (Math.abs(t.x - player.x) <= 300 && Math.abs(t.y - player.y) <= 240) {
            hit(t, dmg, 520);
            if (!t.isBoss) {
              t.state = "hurt";
              t.stateTimer = Math.max(1.15, t.stateTimer || 0);
            }
          }
        }
        this.ultimateFx.push({ kind: "ring", x: player.x, y: player.y - 6, color: trail, radius: 300, width: 22, life: 0.55, maxLife: 0.55 });
        this.ultimateFx.push({ kind: "ring", x: player.x, y: player.y - 6, color: "#ffe066", radius: 205, width: 12, life: 0.45, maxLife: 0.45 });
        for (const ox of [-210, -90, 90, 210]) this.spawnGroundCrack(player.x + ox);
        this.spawnSparks(player.x, player.y - 10, "#ffe066", 40);
        this.flashScreen("#ffd166", 0.3, 0.26);
        this.addShake(22);
        this.addHitstop(0.13);
      } else if (tier === 2) {
        const dmg = mul * 0.82;
        let closest = null;
        let best = Infinity;
        for (const t of targets) {
          const d = Math.abs(t.x - player.x);
          if (d < best) { best = d; closest = t; }
        }
        if (closest && best <= 520 && !closest.isBoss) {
          player.x = Math.max(this.arenaMinX + 50, Math.min(this.arenaMaxX - 50, closest.x - player.facing * 80));
        }
        const inRange = targets.filter((t) => Math.abs(t.x - player.x) <= 480);
        for (let i = 0; i < 6; i++) {
          const t = inRange[i % Math.max(1, inRange.length)];
          if (!t) break;
          hit(t, dmg, 220, true);
          this.slashArcs.push({
            x: t.x + (Math.random() * 40 - 20),
            y: t.y - 50,
            facing: player.facing,
            radius: 90 + Math.random() * 40,
            startAngle: -1.2,
            endAngle: 1.2,
            color: trail,
            width: 9,
            life: 0.2,
            maxLife: 0.2
          });
          this.spawnSparks(t.x, t.y - 50, trail, 10);
        }
        this.ultimateFx.push({ kind: "burst", x: player.x, y: player.y - 50, color: trail, radius: 340, rays: 12, life: 0.42, maxLife: 0.42 });
        this.flashScreen("#38e8ff", 0.22, 0.24);
        this.addShake(14);
        this.addHitstop(0.1);
      } else if (tier === 3) {
        for (const t of targets) {
          if (Math.abs(t.x - player.x) <= 560 && !t.isBoss) {
            t.x = player.x + (Math.random() < 0.5 ? -1 : 1) * (55 + Math.random() * 45);
          }
        }
        const dmg = mul * 1.28;
        for (let i = 0; i < 3; i++) {
          for (const t of this._getAliveTargets()) {
            if (Math.abs(t.x - player.x) <= 320) hit(t, dmg, 360, i === 2);
          }
          this.ultimateFx.push({ kind: "ring", x: player.x, y: player.y - 40, color: i % 2 ? "#ff8a9b" : "#ff294f", radius: 210 + i * 60, width: 16, life: 0.36, maxLife: 0.36 });
          this.spawnSparks(player.x, player.y - 55, "#ff6978", 24);
        }
        this.ultimateFx.push({ kind: "vortex", x: player.x, y: player.y - 62, color: "#ff294f", radius: 210, life: 0.6, maxLife: 0.6 });
        this.flashScreen("#ff294f", 0.2, 0.26);
        this.addShake(20);
        this.addHitstop(0.12);
      } else if (tier === 4) {
        const dmg = mul * 2.35;
        const chainTargets = targets.filter((t) => Math.abs(t.x - player.x) <= 640).slice(0, 7);
        for (const t of chainTargets) {
          this.lightningBolts.push({ x1: player.x, y1: player.y - 60, x2: t.x, y2: t.y - 50, life: 0.3, maxLife: 0.3 });
          hit(t, dmg, 420, true);
        }
        this.spawnPlayerWave(player.x + player.facing * 26, player.y - 46, player.facing, mul * 1.25, "#c58aff");
        this.spawnPlayerWave(player.x - player.facing * 26, player.y - 46, -player.facing, mul * 1.25, "#c58aff");
        this.ultimateFx.push({ kind: "ring", x: player.x, y: player.y - 50, color: "#9c4dff", radius: 285, width: 26, life: 0.5, maxLife: 0.5 });
        this.flashScreen("#c58aff", 0.28, 0.3);
        this.addShake(18);
        this.addHitstop(0.12);
      } else {
        const dmg = mul * 4.1;
        for (const t of targets) {
          if (Math.abs(t.x - player.x) <= 780) hit(t, dmg, 600, true);
        }
        this.ultimateFx.push({ kind: "beam", x: player.x, color: "#ffe066", width: 130, life: 0.7, maxLife: 0.7 });
        this.ultimateFx.push({ kind: "beam", x: player.x - 280, color: "#ffbe3b", width: 70, life: 0.6, maxLife: 0.6 });
        this.ultimateFx.push({ kind: "beam", x: player.x + 280, color: "#ffbe3b", width: 70, life: 0.6, maxLife: 0.6 });
        this.ultimateFx.push({ kind: "ring", x: player.x, y: player.y - 10, color: "#ffbe3b", radius: 420, width: 30, life: 0.7, maxLife: 0.7 });
        for (const ox of [-320, -160, 0, 160, 320]) this.spawnGroundCrack(player.x + ox);
        this.flashScreen("#ffd166", 0.42, 0.4);
        this.addShake(26);
        this.addHitstop(0.18);
        this.cameraZoom = Math.max(0.58, this.cameraZoom * 0.9);
      }

      this.spawnFloatingText(player.x, player.y - 152, "ULTIMATE!", stats.tierDef.glowColor, 1.5);
    }

    _registerCombo(count) {
      this.comboCount += count;
      this.comboDecayTimer = 2.2;
      if (this.comboCount > this.maxCombo) this.maxCombo = this.comboCount;
    }

    _getAliveTargets() {
      const list = [];
      for (const e of this.enemies) {
        if (e.state !== "dead") list.push(e);
      }
      if (this.boss && this.boss.state !== "dead") {
        list.push(this.boss);
      }
      for (const d of this.dummies) {
        if (d.state !== "dead") list.push(d);
      }
      return list;
    }

    update(dt, input) {
      if (!this.active || this.paused || !this.player || !this.stageConfig) return;

      this.time += dt;
      if (this.shakeTime > 0) {
        this.shakeTime -= dt;
        if (this.shakeTime <= 0) this.shakeIntensity = 0;
      }

      if (this.hitstopTimer > 0) {
        this.hitstopTimer -= dt;
        return;
      }

      if (this.comboDecayTimer > 0) {
        this.comboDecayTimer -= dt;
        if (this.comboDecayTimer <= 0) this.comboCount = 0;
      }

      if (this.player.hp <= 0) {
        if (!this.gameOverTriggered) {
          this.gameOverTriggered = true;
          this.active = false;
          if (this.callbacks.onDefeat) this.callbacks.onDefeat();
        }
        return;
      }

      if (input.potionPressed && this.saveRef && this.saveRef.potions > 0 && this.player.potionCooldownTimer <= 0) {
        if (this.player.hp < this.player.maxHp) {
          this.saveRef.potions -= 1;
          this.player.activatePotion(this.Audio, this);
          if (this.callbacks.onConsumableUsed) this.callbacks.onConsumableUsed();
        } else {
          this.spawnFloatingText(this.player.x, this.player.y - 105, "HP FULL", "#9aa7c7", 0.95);
        }
      }

      if (input.applePressed && this.saveRef && this.saveRef.apples > 0 && this.player.appleCooldownTimer <= 0) {
        this.saveRef.apples -= 1;
        this.player.activateEnchantedApple(this.Audio, this);
        if (this.callbacks.onConsumableUsed) this.callbacks.onConsumableUsed();
      }

      this.player.update(dt, input, this, this.Audio);

      // Physical Loot Drops update & pickup check
      for (let i = this.lootDrops.length - 1; i >= 0; i--) {
        const item = this.lootDrops[i];
        item.update(dt, this);
        if (
          item.graceTimer <= 0 &&
          Math.abs(item.x - this.player.x) < 48 &&
          Math.abs(item.y - this.player.y) < 82
        ) {
          if (item.kind === "potion" && this.saveRef) {
            this.saveRef.potions += 1;
            this.Audio.upgradeChime();
            this.spawnFloatingText(item.x, item.y - 45, "+1 POTION", "#ff5c8a", 1.15);
            if (this.callbacks.onConsumableUsed) this.callbacks.onConsumableUsed();
          } else if (item.kind === "apple" && this.saveRef) {
            this.saveRef.apples += 1;
            this.Audio.enchantedApple();
            this.spawnFloatingText(item.x, item.y - 50, "+1 ENCHANTED APPLE", "#ffd166", 1.2);
            if (this.callbacks.onConsumableUsed) this.callbacks.onConsumableUsed();
          } else {
            this.addCoins(25);
            this.spawnFloatingText(item.x, item.y - 40, "+25G", "#ffe066", 1.0);
          }
          this.lootDrops.splice(i, 1);
        }
      }

      if (!this.waveActive && !this.allWavesCleared && this.waveIndex < this.stageConfig.waves.length) {
        const nextWave = this.stageConfig.waves[this.waveIndex];
        if (this.player.x >= nextWave.triggerX) {
          this._spawnWave(nextWave);
        }
      }

      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        e.update(dt, this.player, this, this.Audio);
        if (e.state === "dead") this.enemies.splice(i, 1);
      }
      for (const d of this.dummies) {
        if (d.hitFlash > 0) d.hitFlash = Math.max(0, d.hitFlash - dt);
      }
      this._separateEnemies();

      if (this.boss) {
        this.boss.update(dt, this.player, this, this.Audio);
        if (this.boss.state === "dead") {
          this.boss = null;
          this.targetCameraZoom = 1.0;
          if (this.callbacks.onBossDefeated) this.callbacks.onBossDefeated();
        }
      }

      if (this.waveActive && this.enemies.length === 0 && !this.boss) {
        this.waveActive = false;
        this.waveIndex += 1;
        this.arenaMinX = 0;
        this.arenaMaxX = this.stageConfig.stageWidth;

        if (this.waveIndex >= this.stageConfig.waves.length) {
          this._onAllWavesCleared();
        }
      }

      if (this.door) {
        this.door.update(dt);
        if (!this.doorTransitioning && this.door.riseProgress > 0.75) {
          if (Math.abs(this.player.x - this.door.x) < 58 && this.player.onGround) {
            this.doorTransitioning = true;
            this.doorTransitionTimer = this.door.isRoyal ? 1.25 : 0.85;
            this.door.activated = true;
            this.player.state = "door_walk";
            this.player.facing = 1;
            if (this.door.isRoyal) this.Audio.royalGateOpen();
            else this.Audio.doorOpen();
          }
        }
      }

      if (this.doorTransitioning) {
        this.doorTransitionTimer -= dt;
        if (this.doorTransitionTimer <= 0) {
          this.active = false;
          if (this.callbacks.onStageVictory) {
            this.callbacks.onStageVictory({
              stageConfig: this.stageConfig,
              earnedCoins: this.earnedCoins + this.stageConfig.rewardCoins,
              earnedCores: this.stageConfig.rewardCores,
              maxCombo: this.maxCombo
            });
          }
          return;
        }
      }

      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        p.x += p.vx * dt;
        if (p.gravity) p.vy += p.gravity * dt;
        p.y += p.vy * dt;
        p.life -= dt;

        if (p.y >= GROUND_Y && p.gravity) {
          this.spawnSparks(p.x, GROUND_Y - 4, p.color, 8);
          p.life = 0;
        }

        if (p.fromPlayer) {
          for (const t of this._getAliveTargets()) {
            if (!p.hitIds.has(t) && Math.abs(p.x - t.x) < (t.isBoss ? 85 : 36)) {
              p.hitIds.add(t);
              t.receiveHit(p.damage, p.vx >= 0 ? 1 : -1, 240, true, true, this, this.Audio);
              this._registerCombo(1);
              this.gainUltimate(2);
            }
          }
        } else {
          const hitY = p.kind === "shockwave" ? GROUND_Y - 30 : p.y;
          const playerCenterY = this.player.y - (this.player.isCrouching ? 24 : 45);
          if (Math.abs(p.x - this.player.x) < 28 && Math.abs(hitY - playerCenterY) < 42) {
            this.player.takeDamage(p.damage, p.vx >= 0 ? 1 : -1, this, this.Audio);
            p.life = 0;
          }
        }

        if (p.life <= 0) this.projectiles.splice(i, 1);
      }

      for (let i = this.slashArcs.length - 1; i >= 0; i--) {
        this.slashArcs[i].life -= dt;
        if (this.slashArcs[i].life <= 0) this.slashArcs.splice(i, 1);
      }
      for (let i = this.lightningBolts.length - 1; i >= 0; i--) {
        this.lightningBolts[i].life -= dt;
        if (this.lightningBolts[i].life <= 0) this.lightningBolts.splice(i, 1);
      }
      for (let i = this.cracks.length - 1; i >= 0; i--) {
        this.cracks[i].life -= dt;
        if (this.cracks[i].life <= 0) this.cracks.splice(i, 1);
      }
      for (let i = this.ultimateFx.length - 1; i >= 0; i--) {
        this.ultimateFx[i].life -= dt;
        if (this.ultimateFx[i].life <= 0) this.ultimateFx.splice(i, 1);
      }
      if (this.screenFlash) {
        this.screenFlash.life -= dt;
        if (this.screenFlash.life <= 0) this.screenFlash = null;
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const pt = this.particles[i];
        pt.x += pt.vx * dt;
        pt.y += pt.vy * dt;
        pt.vy += 480 * dt;
        pt.life -= dt;
        if (pt.life <= 0) this.particles.splice(i, 1);
      }
      for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
        const ft = this.floatingTexts[i];
        ft.y += ft.vy * dt;
        ft.life -= dt;
        if (ft.life <= 0) this.floatingTexts.splice(i, 1);
      }

      this.cameraZoom += (this.targetCameraZoom - this.cameraZoom) * Math.min(1, dt * 4.5);
      const visibleW = 1280 / this.cameraZoom;
      const focusX = this.boss ? (this.player.x + this.boss.x) * 0.5 : this.player.x + 150;
      // Allow a little overshoot past the arena edges so the hero never sits
      // underneath the bottom-corner touch controls.
      const camOvershoot = 400;
      const desiredCamX = Math.max(
        -camOvershoot,
        Math.min(this.stageConfig.stageWidth - visibleW + camOvershoot, focusX - visibleW * 0.5)
      );
      this.cameraX += (desiredCamX - this.cameraX) * Math.min(1, dt * 7);

      if (this.callbacks.onHudUpdate) {
        this.callbacks.onHudUpdate(this.player, this.boss, this.earnedCoins);
      }

      if (this.stageConfig.isDungeon && this.callbacks.onDungeonHud) {
        const dots = [];
        for (const e of this.enemies) dots.push({ x: e.x, boss: false });
        if (this.boss) dots.push({ x: this.boss.x, boss: true });
        this.callbacks.onDungeonHud({
          isDungeon: true,
          stageWidth: this.stageConfig.stageWidth,
          groups: this.stageConfig.groups || [],
          playerX: this.player.x,
          doorX: this.door ? this.door.x : null,
          enemies: dots
        });
      }
    }

    // Keep squads from stacking into one unreadable blob.
    _separateEnemies() {
      const list = this.enemies;
      for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
          const a = list[i];
          const b = list[j];
          if (a.state === "dead" || b.state === "dead") continue;
          const dx = b.x - a.x;
          const dist = Math.abs(dx);
          const minDist = 34;
          if (dist < minDist && Math.abs(a.y - b.y) < 64) {
            const dir = dx >= 0 ? 1 : -1;
            const push = (minDist - dist) * 0.5;
            a.x -= dir * push;
            b.x += dir * push;
            a.x = Math.max(this.arenaMinX + 20, Math.min(this.arenaMaxX - 20, a.x));
            b.x = Math.max(this.arenaMinX + 20, Math.min(this.arenaMaxX - 20, b.x));
          }
        }
      }
    }

    _spawnWave(wave) {
      this.waveActive = true;
      const lockCenter = Math.max(460, wave.triggerX + 340);
      this.arenaMinX = Math.max(0, lockCenter - 620);
      this.arenaMaxX = Math.min(this.stageConfig.stageWidth, lockCenter + 680);

      if (wave.isBossWave && wave.boss) {
        this.boss = new GiantBoss(wave.boss, Math.min(this.arenaMaxX - 180, this.player.x + 560));
        this.targetCameraZoom = 0.78;
        try { this.Audio.bossRoar(); } catch (e) {}
        try { this.Audio.startMusic("boss"); } catch (e) {}
        if (this.stageConfig.isDungeon && this.callbacks.onDungeonGroup) {
          this.callbacks.onDungeonGroup("BOSS");
        }
        if (this.callbacks.onBossIntro) this.callbacks.onBossIntro(this.boss);
        return;
      }

      if (this.stageConfig.isDungeon && wave.groupLabel && this.callbacks.onDungeonGroup) {
        this.callbacks.onDungeonGroup(wave.groupLabel);
      }

      let spawnOffset = 0;
      for (const group of wave.enemies) {
        for (let i = 0; i < group.count; i++) {
          const fromLeft = this.waveIndex > 0 && spawnOffset % 3 === 2 && this.player.x - this.arenaMinX > 260;
          const sx = fromLeft
            ? this.arenaMinX + 60 + i * 40
            : Math.min(this.arenaMaxX - 60, this.player.x + 390 + spawnOffset * 75);
          this.enemies.push(new Enemy(group.type, sx, this.stageConfig.scale));
          spawnOffset++;
        }
      }
    }

    _onAllWavesCleared() {
      this.allWavesCleared = true;
      const doorX = this.stageConfig.stageWidth - 135;
      const royal = Boolean(this.stageConfig.isBossLevel || this.stageConfig.isDungeon);
      this.door = new StageDoor(doorX, royal);
      if (royal) this.Audio.royalFanfare();
      else this.Audio.upgradeChime();

      if (this.callbacks.onDoorSpawned) this.callbacks.onDoorSpawned(this.door.isRoyal);
    }

    render(ctx) {
      if (!this.stageConfig || !this.player) return;
      const w = 1280;
      const h = 720;
      const weatherOn = !this.saveRef || !this.saveRef.settings || this.saveRef.settings.weatherEnabled !== false;

      ctx.save();
      if (this.shakeTime > 0) {
        ctx.translate((Math.random() - 0.5) * this.shakeIntensity * 2, (Math.random() - 0.5) * this.shakeIntensity * 2);
      }

      Renderer.drawParallaxBackground(ctx, this.stageConfig.chapter, this.cameraX, w, h, this.time, weatherOn);

      ctx.save();
      ctx.translate(0, GROUND_Y * (1 - this.cameraZoom) + 55 * (1 - this.cameraZoom));
      ctx.scale(this.cameraZoom, this.cameraZoom);
      ctx.translate(-this.cameraX, 0);

      Renderer.drawArenaFloor(ctx, this.stageConfig.chapter, this.cameraX, this.stageConfig.stageWidth, w, h);

      if (this.door) Renderer.drawStageDoor(ctx, this.door, this.time);
      Renderer.drawLootDrops(ctx, this.lootDrops, this.time);
      for (const d of this.dummies) Renderer.drawTrainingDummy(ctx, d, this.time);
      for (const e of this.enemies) Renderer.drawEnemy(ctx, e, this.time);
      if (this.boss) Renderer.drawGiantBoss(ctx, this.boss, this.time);

      if (this.door && this.player.state === "door_walk") {
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - this.door.openProgress * 0.85);
        Renderer.drawStickmanPlayer(ctx, this.player, this.time);
        ctx.restore();
      } else {
        Renderer.drawStickmanPlayer(ctx, this.player, this.time);
      }

      Renderer.drawVFX(ctx, this);
      ctx.restore();

      if (weatherOn) {
        Renderer.drawWeatherLayer(ctx, this.stageConfig.chapter, w, h, this.time, true);
      }

      if (this.screenFlash && this.screenFlash.life > 0) {
        ctx.save();
        ctx.globalAlpha = this.screenFlash.alpha * Math.max(0, this.screenFlash.life / Math.max(0.01, this.screenFlash.maxLife));
        ctx.fillStyle = this.screenFlash.color;
        ctx.fillRect(0, 0, w, h);
        ctx.restore();
      }

      if (this.comboCount >= 2) {
        ctx.save();
        ctx.fillStyle = "#ffe066";
        ctx.strokeStyle = "#000";
        ctx.lineWidth = 4;
        ctx.font = "950 28px Segoe UI, sans-serif";
        ctx.textAlign = "right";
        const comboStr = this.comboCount + "x COMBO";
        ctx.strokeText(comboStr, w - 34, 138);
        ctx.fillText(comboStr, w - 34, 138);
        ctx.restore();
      }

      ctx.restore();
    }
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.GameWorld = GameWorld;
})(window);
