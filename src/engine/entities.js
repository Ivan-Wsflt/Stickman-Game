(function (global) {
  "use strict";

  const GROUND_Y = 585;
  const GRAVITY = 2250;

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  class ScarfChain {
    constructor(x, y, count, segLen) {
      this.nodes = [];
      this.segLen = segLen || 11;
      for (let i = 0; i < count; i++) {
        this.nodes.push({ x: x - i * this.segLen, y: y });
      }
    }

    update(anchorX, anchorY, windX, time, dt) {
      this.nodes[0].x = anchorX;
      this.nodes[0].y = anchorY;
      for (let i = 1; i < this.nodes.length; i++) {
        const prev = this.nodes[i - 1];
        const curr = this.nodes[i];
        curr.x += windX * dt;
        curr.y += (Math.sin(time * 7 + i * 1.1) * 55 + 22) * dt;
        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        const dist = Math.hypot(dx, dy) || 0.001;
        curr.x = prev.x + (dx / dist) * this.segLen;
        curr.y = prev.y + (dy / dist) * this.segLen;
      }
    }
  }

  class LootDrop {
    constructor(kind, x, y, vx, vy) {
      this.kind = kind; // "potion" | "apple" | "coin"
      this.x = x;
      this.y = y;
      this.vx = vx !== undefined ? vx : (Math.random() - 0.5) * 180;
      this.vy = vy !== undefined ? vy : -360 - Math.random() * 140;
      this.graceTimer = 0.28;
      this.animTime = Math.random() * 4;
      this.collected = false;
      this.bounces = 0;
    }

    update(dt, world) {
      this.animTime += dt;
      if (this.graceTimer > 0) this.graceTimer = Math.max(0, this.graceTimer - dt);

      this.x += this.vx * dt;
      this.vy += 1380 * dt;
      this.y += this.vy * dt;

      if (this.y >= GROUND_Y) {
        this.y = GROUND_Y;
        if (this.bounces < 2 && Math.abs(this.vy) > 90) {
          this.vy = -Math.abs(this.vy) * 0.42;
          this.vx *= 0.65;
          this.bounces++;
        } else {
          this.vy = 0;
          this.vx *= Math.pow(0.02, dt);
        }
      }
      this.x = clamp(this.x, world.arenaMinX + 32, world.arenaMaxX - 32);
    }
  }

  class Player {
    constructor(weaponStats, appearance) {
      this.stats = weaponStats;
      this.appearance = appearance || null;
      this.x = 380;
      this.y = GROUND_Y;
      this.vx = 0;
      this.vy = 0;
      this.facing = 1;
      this.onGround = true;
      this.jumpsLeft = 2;
      this.fastFalling = false;
      this.isCrouching = false;

      this.hp = weaponStats.maxHp;
      this.maxHp = weaponStats.maxHp;
      this.shieldHp = 0;
      this.maxShieldHp = 0;
      this.energy = weaponStats.maxEnergy;
      this.maxEnergy = weaponStats.maxEnergy;

      this.enchantTimer = 0;
      this.enchantRegenTick = 0;
      this.godMode = false;

      this.state = "idle"; // idle | crouch | run | jump | attack | dash | special | ultimate | hurt | door_walk
      this.animTime = 0;

      this.comboStep = 0;
      this.comboResetTimer = 0;
      this.attackTimer = 0;
      this.attackDuration = 0.25;
      this.attackRecoveryTimer = 0;
      this.attackHitDone = false;
      this.bufferedAttack = false;
      this.isJumpAttack = false;
      this.isDashStrike = false;

      this.dashTimer = 0;
      this.dashCooldownTimer = 0;
      this.invulnTimer = 0;

      this.specialTimer = 0;
      this.specialCooldownTimer = 0;
      this.specialHitDone = false;

      this.ultMeter = 0;
      this.ultMax = 100;
      this.ultCooldownTimer = 0;
      this.ultTimer = 0;
      this.ultDuration = 0;
      this.ultHitDone = false;
      this.ultTier = 0;

      this.potionCooldownTimer = 0;
      this.appleCooldownTimer = 0;
      this.hurtTimer = 0;

      this.afterimages = [];
      this.scarf = new ScarfChain(this.x, this.y - 74, 7, 10);
    }

    activateEnchantedApple(Audio, world) {
      this.enchantTimer = 10.0;
      this.maxShieldHp = Math.round(this.maxHp * 0.45);
      this.shieldHp = this.maxShieldHp;
      this.appleCooldownTimer = this.stats.appleCooldown;
      Audio.enchantedApple();
      world.spawnSparks(this.x, this.y - 50, "#ffe066", 26);
      world.spawnSparks(this.x, this.y - 50, "#d980ff", 18);
      world.spawnFloatingText(this.x, this.y - 115, "ENCHANTED BUFF!", "#ffd166", 1.3);
    }

    activatePotion(Audio, world) {
      const healAmt = Math.round(this.maxHp * 0.45);
      this.hp = Math.min(this.maxHp, this.hp + healAmt);
      this.potionCooldownTimer = this.stats.potionCooldown;
      Audio.potionDrink();
      world.spawnSparks(this.x, this.y - 45, "#ff5c8a", 18);
      world.spawnFloatingText(this.x, this.y - 105, "+" + healAmt + " HP", "#55efc4", 1.2);
    }

    addUltCharge(amount) {
      if (this.ultCooldownTimer > 0) return;
      this.ultMeter = Math.min(this.ultMax, this.ultMeter + amount);
    }

    update(dt, input, world, Audio) {
      this.animTime += dt;
      if (this.invulnTimer > 0) this.invulnTimer = Math.max(0, this.invulnTimer - dt);
      if (this.dashCooldownTimer > 0) this.dashCooldownTimer = Math.max(0, this.dashCooldownTimer - dt);
      if (this.specialCooldownTimer > 0) this.specialCooldownTimer = Math.max(0, this.specialCooldownTimer - dt);
      if (this.ultCooldownTimer > 0) this.ultCooldownTimer = Math.max(0, this.ultCooldownTimer - dt);
      if (this.potionCooldownTimer > 0) this.potionCooldownTimer = Math.max(0, this.potionCooldownTimer - dt);
      if (this.appleCooldownTimer > 0) this.appleCooldownTimer = Math.max(0, this.appleCooldownTimer - dt);
      if (this.comboResetTimer > 0) this.comboResetTimer = Math.max(0, this.comboResetTimer - dt);
      if (this.attackRecoveryTimer > 0) this.attackRecoveryTimer = Math.max(0, this.attackRecoveryTimer - dt);

      if (this.state !== "ultimate" && this.ultCooldownTimer <= 0 && this.ultMeter < this.ultMax) {
        this.addUltCharge(dt * 1.7);
      }

      if (this.enchantTimer > 0) {
        this.enchantTimer = Math.max(0, this.enchantTimer - dt);
        this.enchantRegenTick += dt;
        if (this.enchantRegenTick >= 0.5) {
          this.enchantRegenTick -= 0.5;
          this.hp = Math.min(this.maxHp, this.hp + Math.max(2, Math.round(this.maxHp * 0.025)));
        }
        if (this.enchantTimer <= 0) {
          this.shieldHp = 0;
          this.maxShieldHp = 0;
        }
      }

      this.energy = Math.min(this.maxEnergy, this.energy + 14 * dt);

      for (let i = this.afterimages.length - 1; i >= 0; i--) {
        this.afterimages[i].alpha -= dt * 4.2;
        if (this.afterimages[i].alpha <= 0) this.afterimages.splice(i, 1);
      }

      if (this.state === "door_walk") {
        this.isCrouching = false;
        this.vx = 210;
        this.x += this.vx * dt;
        this.scarf.update(this.x - this.facing * 6, this.y - 74, -this.facing * 180, this.animTime, dt);
        return;
      }

      if (this.state === "hurt") {
        this.isCrouching = false;
        this.hurtTimer -= dt;
        this.vx *= Math.pow(0.05, dt);
        this._applyPhysics(dt, world);
        if (this.hurtTimer <= 0) this.state = "idle";
        this.scarf.update(this.x - this.facing * 6, this.y - 74, -this.facing * 160, this.animTime, dt);
        return;
      }

      if (input.ultimatePressed && this.ultMeter >= this.ultMax && this.ultCooldownTimer <= 0 &&
          (this.state === "idle" || this.state === "run" || this.state === "jump" ||
           this.state === "crouch" || this.state === "attack")) {
        this._startUltimate(Audio, world);
      }

      if (this.state === "ultimate") {
        this.isCrouching = false;
        this.ultTimer -= dt;
        this.vx *= Math.pow(0.02, dt);
        const prog = 1 - this.ultTimer / Math.max(0.01, this.ultDuration);
        if (!this.ultHitDone && prog >= (this.stats.ultimateHitAt || 0.45)) {
          this.ultHitDone = true;
          world.executePlayerUltimate(this);
        }
        this._applyPhysics(dt, world);
        if (this.ultTimer <= 0) this.state = this.onGround ? "idle" : "jump";
        this.scarf.update(this.x - this.facing * 6, this.y - 74, -this.facing * 260, this.animTime, dt);
        return;
      }

      if (input.dashPressed && this.dashCooldownTimer <= 0 && this.state !== "dash") {
        this._startDash(input, Audio);
      }

      const specialCost = 30;
      if (input.specialPressed && this.specialCooldownTimer <= 0 && this.energy >= specialCost && this.state !== "special") {
        this.energy -= specialCost;
        this._startSpecial(Audio, world);
      }

      if (this.state === "dash") {
        this.isCrouching = false;
        this.dashTimer -= dt;
        this.vx = this.facing * 940;
        if (Math.random() < 0.72) {
          this.afterimages.push({
            x: this.x,
            y: this.y,
            facing: this.facing,
            color: this.appearance && this.appearance.devFullset ? "#8cf6ff" : this.stats.tierDef.glowColor,
            alpha: 0.65
          });
        }
        if (input.attackPressed && this.stats.tierDef.tier >= 2) {
          this._startAttack(true, Audio);
        }
        this._applyPhysics(dt, world);
        if (this.dashTimer <= 0 && this.state === "dash") {
          this.state = this.onGround ? "idle" : "jump";
          this.vx *= 0.45;
        }
        this.scarf.update(this.x - this.facing * 6, this.y - 74, -this.facing * 420, this.animTime, dt);
        return;
      }

      if (this.state === "special") {
        this.isCrouching = false;
        this.specialTimer -= dt;
        if (!this.specialHitDone && this.specialTimer <= 0.24) {
          this.specialHitDone = true;
          world.executePlayerSpecial(this);
        }
        if (this.stats.tierDef.tier === 2) {
          this.vx = this.facing * 760;
          this.afterimages.push({
            x: this.x,
            y: this.y,
            facing: this.facing,
            color: this.appearance && this.appearance.devFullset ? "#ffe066" : this.stats.tierDef.trailColor,
            alpha: 0.55
          });
        } else {
          this.vx *= Math.pow(0.08, dt);
        }
        this._applyPhysics(dt, world);
        if (this.specialTimer <= 0) this.state = this.onGround ? "idle" : "jump";
        this.scarf.update(this.x - this.facing * 6, this.y - 74, -this.facing * 320, this.animTime, dt);
        return;
      }

      const moveX = clamp(input.moveX || 0, -1, 1);
      const maxSpeed = 400 + (this.stats.tierDef.tier - 1) * 18;

      if (this.state === "attack") {
        this.isCrouching = false;
        this.attackTimer -= dt;
        if (input.attackPressed) this.bufferedAttack = true;
        if (!this.attackHitDone && this.attackTimer <= this.attackDuration * 0.55) {
          this.attackHitDone = true;
          world.executePlayerMeleeHit(this);
        }
        if (Math.abs(moveX) > 0.15 && this.attackTimer > this.attackDuration * 0.5) {
          this.facing = moveX > 0 ? 1 : -1;
        }
        this.vx = this.onGround ? this.vx * Math.pow(0.06, dt) : moveX * maxSpeed * 0.78;
        if (!this.onGround && input.downHeld && this.vy > -120) {
          this.vy = Math.max(this.vy, 980);
        }
        this._applyPhysics(dt, world);

        if (this.attackTimer <= 0) {
          this.attackRecoveryTimer = 0.08;
          if (this.bufferedAttack) {
            this.bufferedAttack = false;
            this._startAttack(false, Audio);
          } else {
            this.state = this.onGround ? "idle" : "jump";
          }
        }
        this.scarf.update(this.x - this.facing * 6, this.y - 74, -this.facing * 200, this.animTime, dt);
        return;
      }

      // Crouch on ground when holding down, or walk/run smoothly
      this.isCrouching = this.onGround && Boolean(input.downHeld);
      if (this.isCrouching) {
        if (Math.abs(moveX) > 0.2) this.facing = moveX > 0 ? 1 : -1;
        this.vx = moveX * maxSpeed * 0.42;
        this.state = "crouch";
      } else if (Math.abs(moveX) > 0.12) {
        this.facing = moveX > 0 ? 1 : -1;
        this.vx = moveX * maxSpeed;
        if (this.onGround) this.state = "run";
      } else {
        this.vx = 0;
        if (this.onGround) this.state = "idle";
      }

      if (input.jumpPressed && this.jumpsLeft > 0) {
        const isDouble = !this.onGround;
        this.vy = isDouble ? -760 : -820;
        this.onGround = false;
        this.isCrouching = false;
        this.fastFalling = false;
        this.jumpsLeft -= 1;
        this.state = "jump";
        Audio.jump(isDouble);
        world.spawnDust(this.x, isDouble ? this.y : GROUND_Y, isDouble ? 6 : 7);
      }

      if (!this.onGround && input.downHeld && !this.fastFalling) {
        this.fastFalling = true;
        this.vy = Math.max(this.vy, 1020);
        Audio.fastFall();
      }

      if (
        (input.attackPressed || (input.attackHeld && this.attackRecoveryTimer <= 0 && this.onGround)) &&
        this.attackRecoveryTimer <= 0
      ) {
        this._startAttack(false, Audio);
      }

      this._applyPhysics(dt, world);
      if (!this.onGround && this.state !== "attack") {
        this.state = "jump";
      }

      const windX = -this.facing * (120 + Math.abs(this.vx) * 0.65);
      const scarfAnchorY = this.y - (this.isCrouching ? 54 : 74);
      this.scarf.update(this.x - this.facing * 6, scarfAnchorY, windX, this.animTime, dt);
    }

    _startDash(input, Audio) {
      if (Math.abs(input.moveX) > 0.15) this.facing = input.moveX > 0 ? 1 : -1;
      this.state = "dash";
      this.isCrouching = false;
      this.dashTimer = 0.19;
      this.dashCooldownTimer = this.stats.dashCooldown;
      this.invulnTimer = 0.26;
      this.vy = Math.min(this.vy, 0);
      Audio.dash();
    }

    _startAttack(fromDash, Audio) {
      if (this.comboResetTimer > 0) this.comboStep = (this.comboStep + 1) % 3;
      else this.comboStep = 0;
      this.state = "attack";
      this.isCrouching = false;
      this.isJumpAttack = !this.onGround;
      this.isDashStrike = Boolean(fromDash);
      const baseDur = this.comboStep === 2 ? 0.30 : 0.23;
      this.attackDuration = baseDur / this.stats.attackRate;
      this.attackTimer = this.attackDuration;
      this.attackHitDone = false;
      this.bufferedAttack = false;
      this.comboResetTimer = 0.62;
      if (this.onGround) {
        this.vx = this.facing * (fromDash ? 540 : this.comboStep === 2 ? 280 : 185);
      }
      Audio.whoosh(0.9 + this.comboStep * 0.16, this.comboStep === 2 ? 1.25 : 0.95);
    }

    _startSpecial(Audio, world) {
      this.state = "special";
      this.isCrouching = false;
      this.specialTimer = 0.42;
      this.specialCooldownTimer = this.stats.specialCooldown;
      this.specialHitDone = false;
      this.invulnTimer = 0.46;
      Audio.specialCast(this.stats.tierDef.tier);
      world.addShake(7);
    }

    _startUltimate(Audio, world) {
      const stats = this.stats;
      this.state = "ultimate";
      this.isCrouching = false;
      this.ultTier = stats.tierDef.tier;
      this.ultDuration = stats.ultimateDuration || 1.0;
      this.ultTimer = this.ultDuration;
      this.ultHitDone = false;
      this.ultMeter = 0;
      this.ultCooldownTimer = stats.ultimateCooldown || 5.0;
      this.invulnTimer = this.ultDuration + 0.35;
      this.vx = 0;
      if (this.onGround) this.vy = -260;
      Audio.ultimateBurst(stats.tierDef.tier);
      world.onUltimateStart(this, stats);
    }

    _applyPhysics(dt, world) {
      this.x += this.vx * dt;
      this.vy += GRAVITY * dt;
      this.y += this.vy * dt;

      if (this.y >= GROUND_Y) {
        if (!this.onGround && this.vy > 360) {
          world.spawnDust(this.x, GROUND_Y, this.fastFalling ? 10 : 5);
        }
        this.y = GROUND_Y;
        this.vy = 0;
        this.onGround = true;
        this.jumpsLeft = 2;
        this.fastFalling = false;
      } else {
        this.onGround = false;
      }

      this.x = clamp(this.x, world.arenaMinX + 26, world.arenaMaxX - 26);
    }

    takeDamage(amount, knockDir, world, Audio) {
      if (this.godMode || this.invulnTimer > 0 || this.state === "door_walk" || this.hp <= 0) return;

      let dmg = Math.round(amount * (this.enchantTimer > 0 ? 0.65 : 1.0));
      if (this.shieldHp > 0) {
        const absorbed = Math.min(this.shieldHp, dmg);
        this.shieldHp -= absorbed;
        dmg -= absorbed;
      }

      if (dmg > 0) {
        this.hp = Math.max(0, this.hp - dmg);
        this.hurtTimer = 0.22;
        this.state = "hurt";
        this.isCrouching = false;
        this.vx = (knockDir || -this.facing) * 260;
        this.vy = -190;
        this.onGround = false;
      }

      this.invulnTimer = 0.65;
      this.addUltCharge(5);
      Audio.playerHurt();
      world.addShake(8);
      world.spawnFloatingText(
        this.x,
        this.y - 95,
        dmg > 0 ? "-" + dmg : "ABSORBED",
        dmg > 0 ? "#ff4d6d" : "#ffd166",
        1.12
      );
      world.spawnSparks(this.x, this.y - 48, dmg > 0 ? "#ff4d6d" : "#ffd166", 9);
    }
  }

  class Enemy {
    constructor(type, x, scale) {
      this.type = type; // brawler | runner (Striker/Assassin) | shield | ranged
      this.x = x;
      this.y = GROUND_Y;
      this.vx = 0;
      this.vy = 0;
      this.facing = -1;
      this.onGround = true;
      this.isBoss = false;
      this.animTime = Math.random() * 5;

      const s = scale || 1;
      if (type === "runner") {
        this.maxHp = Math.round(42 * s);
        this.speed = 260 + Math.min(85, s * 11);
        this.damage = Math.round(10 * s);
        this.reach = 60;
        this.color = "#ff9f43";
        this.heightScale = 0.94;
        this.coinDrop = Math.round(12 * s);
      } else if (type === "shield") {
        this.maxHp = Math.round(92 * s);
        this.speed = 115 + Math.min(40, s * 6);
        this.damage = Math.round(16 * s);
        this.reach = 66;
        this.color = "#54a0ff";
        this.heightScale = 1.12;
        this.hasShield = true;
        this.shieldBroken = false;
        this.coinDrop = Math.round(18 * s);
      } else if (type === "ranged") {
        this.maxHp = Math.round(46 * s);
        this.speed = 145;
        this.damage = Math.round(12 * s);
        this.reach = 400;
        this.color = "#c56cf0";
        this.heightScale = 0.98;
        this.coinDrop = Math.round(15 * s);
      } else {
        this.maxHp = Math.round(62 * s);
        this.speed = 165 + Math.min(55, s * 8);
        this.damage = Math.round(13 * s);
        this.reach = 64;
        this.color = "#ff5252";
        this.heightScale = 1.0;
        this.coinDrop = Math.round(13 * s);
      }

      this.hp = this.maxHp;
      this.state = "chase"; // chase | windup | attack | recover | backstep | hurt | dead
      this.stateTimer = 0;
      this.attackCooldown = 0.55 + Math.random() * 0.45;
      this.hitFlash = 0;
      this.attackDone = false;
      this.aimTargetY = GROUND_Y - 46;
    }

    update(dt, player, world, Audio) {
      if (this.state === "dead") return;
      this.animTime += dt;
      if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt);
      if (this.attackCooldown > 0) this.attackCooldown = Math.max(0, this.attackCooldown - dt);

      const dx = player.x - this.x;
      const dist = Math.abs(dx);

      if (this.state === "hurt") {
        this.stateTimer -= dt;
        this.vx *= Math.pow(0.04, dt);
        this._physics(dt, world);
        if (this.stateTimer <= 0) this.state = "chase";
        return;
      }

      if (this.state === "backstep") {
        this.stateTimer -= dt;
        this._physics(dt, world);
        if (this.stateTimer <= 0) {
          this.state = "chase";
          this.attackCooldown = 0.25;
        }
        return;
      }

      if (this.state === "windup") {
        this.stateTimer -= dt;
        this.vx = 0;
        this.aimTargetY = player.y - (player.isCrouching ? 28 : 46);
        if (this.stateTimer <= 0) {
          this.state = "attack";
          this.stateTimer = this.type === "runner" ? 0.26 : 0.22;
          this.attackDone = false;
          if (this.type === "runner") {
            // Fast assassin lunge
            this.vx = this.facing * 520;
          }
        }
        this._physics(dt, world);
        return;
      }

      if (this.state === "attack") {
        this.stateTimer -= dt;
        if (!this.attackDone && this.stateTimer <= 0.14) {
          this.attackDone = true;
          if (this.type === "ranged") {
            world.spawnEnemyProjectile(this.x + this.facing * 26, this.y - 54, this.facing * 450, this.damage, this.color);
            Audio.whoosh(1.4, 0.7);
          } else if (dist <= this.reach + 20 && Math.abs(player.y - this.y) < 75) {
            player.takeDamage(this.damage, this.facing, world, Audio);
          }
        }
        if (this.stateTimer <= 0) {
          if (this.type === "runner" && Math.random() < 0.55) {
            // Striker backstep evade
            this.state = "backstep";
            this.stateTimer = 0.25;
            this.vx = -this.facing * 360;
            this.vy = -170;
            this.onGround = false;
          } else {
            this.state = "recover";
            this.stateTimer = 0.42;
            this.attackCooldown = this.type === "runner" ? 0.65 : this.type === "ranged" ? 1.55 : 1.0;
          }
        }
        this._physics(dt, world);
        return;
      }

      if (this.state === "recover") {
        this.stateTimer -= dt;
        this.vx = 0;
        this._physics(dt, world);
        if (this.stateTimer <= 0) this.state = "chase";
        return;
      }

      this.facing = dx >= 0 ? 1 : -1;
      if (this.type === "ranged") {
        if (dist > 360) this.vx = this.facing * this.speed;
        else if (dist < 185) this.vx = -this.facing * this.speed * 0.85;
        else this.vx = 0;

        if (dist <= 450 && this.attackCooldown <= 0) {
          this.state = "windup";
          this.stateTimer = 0.52;
        }
      } else {
        if (dist > this.reach - 10) {
          this.vx = this.facing * this.speed;
        } else {
          this.vx = 0;
          if (this.attackCooldown <= 0) {
            this.state = "windup";
            this.stateTimer = this.type === "runner" ? 0.24 : 0.38;
          }
        }
      }

      this._physics(dt, world);
    }

    _physics(dt, world) {
      this.x += this.vx * dt;
      this.vy += GRAVITY * dt;
      this.y += this.vy * dt;
      if (this.y >= GROUND_Y) {
        this.y = GROUND_Y;
        this.vy = 0;
        this.onGround = true;
      } else {
        this.onGround = false;
      }
      this.x = clamp(this.x, world.arenaMinX + 20, world.arenaMaxX - 20);
    }

    receiveHit(dmg, knockDir, force, isCrit, breaksShield, world, Audio) {
      if (this.state === "dead") return;
      if (this.hasShield && !this.shieldBroken && !breaksShield && knockDir !== this.facing) {
        const reduced = Math.max(2, Math.round(dmg * 0.2));
        this.hp -= reduced;
        this.hitFlash = 0.08;
        this.vx = knockDir * 110;
        Audio.shieldBlock();
        world.spawnSparks(this.x + this.facing * 18, this.y - 50, "#64b5ff", 8);
        world.spawnFloatingText(this.x, this.y - 95, "BLOCKED (" + reduced + ")", "#70baff", 0.9);
        if (this.hp <= 0) this._die(world);
        return;
      }

      if (this.hasShield && !this.shieldBroken && breaksShield) {
        this.shieldBroken = true;
        world.spawnFloatingText(this.x, this.y - 115, "SHIELD BROKEN!", "#ffd166", 1.15);
        world.spawnSparks(this.x, this.y - 50, "#ffd166", 14);
      }

      this.hp -= dmg;
      this.hitFlash = 0.12;
      this.state = "hurt";
      this.stateTimer = 0.22;
      this.vx = knockDir * (force || 220);
      this.vy = -120;
      this.onGround = false;
      Audio.hit(force > 280, isCrit);
      world.spawnFloatingText(
        this.x,
        this.y - 92,
        isCrit ? dmg + "!" : String(dmg),
        isCrit ? "#ffe066" : "#ffffff",
        isCrit ? 1.3 : 1.0
      );
      world.spawnSparks(this.x, this.y - 46, isCrit ? "#ffe066" : "#ff6b6b", isCrit ? 14 : 8);

      if (this.hp <= 0) this._die(world);
    }

    _die(world) {
      this.hp = 0;
      this.state = "dead";
      world.addCoins(this.coinDrop);
      world.gainUltimate(7);
      world.spawnSparks(this.x, this.y - 45, this.color, 18);
      world.maybeDropEnemyLoot(this.x, this.y - 36, this.type === "shield");
    }
  }

  class GiantBoss {
    constructor(bossConfig, x) {
      this.isBoss = true;
      this.name = bossConfig.name;
      this.nameId = bossConfig.nameId;
      this.title = bossConfig.title;
      this.titleId = bossConfig.titleId;
      this.maxHp = bossConfig.hp;
      this.hp = bossConfig.hp;
      this.damage = bossConfig.damage;
      this.color = bossConfig.color;
      this.coreColor = bossConfig.coreColor;
      this.scaleHeight = bossConfig.scaleHeight;

      this.x = x;
      this.y = GROUND_Y;
      this.vx = 0;
      this.vy = 0;
      this.facing = -1;
      this.onGround = true;
      this.animTime = 0;

      this.state = "intro";
      this.stateTimer = 1.65;
      this.attackCooldown = 0.9;
      this.hitFlash = 0;
      this.attackCount = 0;
      this.enraged = false;
      this.telegraphX = x;
      this.telegraphRadius = 185;
    }

    update(dt, player, world, Audio) {
      if (this.state === "dead") return;
      this.animTime += dt;
      if (this.hitFlash > 0) this.hitFlash = Math.max(0, this.hitFlash - dt);
      if (this.attackCooldown > 0) this.attackCooldown = Math.max(0, this.attackCooldown - dt);

      if (!this.enraged && this.hp <= this.maxHp * 0.5) {
        this.enraged = true;
        Audio.bossRoar();
        world.addShake(14);
        world.spawnFloatingText(this.x, this.y - 310, "BOSS ENRAGED!", "#ff3b5c", 1.6);
        world.spawnSparks(this.x, this.y - 160, this.coreColor, 26);
      }

      const dx = player.x - this.x;
      const dist = Math.abs(dx);
      const speedMul = this.enraged ? 1.32 : 1.0;

      if (this.state === "intro") {
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) this.state = "stalk";
        return;
      }

      if (this.state === "stunned") {
        this.stateTimer -= dt;
        this.vx = 0;
        if (this.stateTimer <= 0) {
          this.state = "stalk";
          this.attackCooldown = 0.7;
        }
        return;
      }

      if (this.state === "slam_windup") {
        this.stateTimer -= dt;
        this.vx = 0;
        if (this.stateTimer <= 0) {
          this.state = "slam_hit";
          this.stateTimer = 0.42;
          Audio.bossSlam();
          world.addShake(18);
          world.spawnGroundCrack(this.telegraphX);
          world.spawnBossShockwave(this.telegraphX, GROUND_Y, 1, this.damage * 0.85, this.color);
          world.spawnBossShockwave(this.telegraphX, GROUND_Y, -1, this.damage * 0.85, this.color);
          world.spawnSparks(this.telegraphX, GROUND_Y - 12, this.coreColor, 24);
          if (Math.abs(player.x - this.telegraphX) <= this.telegraphRadius && player.y >= GROUND_Y - 95) {
            player.takeDamage(this.damage * 1.25, player.x >= this.x ? 1 : -1, world, Audio);
          }
        }
        return;
      }

      if (this.state === "barrage_windup") {
        this.stateTimer -= dt;
        this.vx = 0;
        if (this.stateTimer <= 0) {
          this.state = "sweep_hit";
          this.stateTimer = 0.35;
          Audio.bossRoar();
          // Hurl 3 energy hazard orbs toward player
          for (let i = 0; i < 3; i++) {
            world.spawnEnemyProjectile(
              this.x + this.facing * 65,
              GROUND_Y - 170 - i * 35,
              this.facing * (340 + i * 95),
              Math.round(this.damage * 0.75),
              this.coreColor,
              120 + i * 45
            );
          }
        }
        return;
      }

      if (this.state === "slam_hit" || this.state === "sweep_hit") {
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) this._finishBossAttack(world);
        return;
      }

      if (this.state === "sweep_windup") {
        this.stateTimer -= dt;
        this.vx = 0;
        if (this.stateTimer <= 0) {
          this.state = "sweep_hit";
          this.stateTimer = 0.34;
          Audio.whoosh(0.5, 1.5);
          world.addShake(11);
          if (Math.sign(player.x - this.x) === this.facing && dist <= 245 && player.y >= GROUND_Y - 150) {
            player.takeDamage(this.damage, this.facing, world, Audio);
          }
        }
        return;
      }

      if (this.state === "leap_windup") {
        this.stateTimer -= dt;
        if (this.stateTimer <= 0) {
          this.state = "leap_air";
          this.vy = -880;
          this.vx = clamp(dx * 1.15, -460, 460);
          this.onGround = false;
          Audio.bossRoar();
        }
        return;
      }

      if (this.state === "leap_air") {
        this.x += this.vx * dt;
        this.vy += GRAVITY * 0.92 * dt;
        this.y += this.vy * dt;
        this.x = clamp(this.x, world.arenaMinX + 95, world.arenaMaxX - 95);
        if (this.y >= GROUND_Y) {
          this.y = GROUND_Y;
          this.vy = 0;
          this.vx = 0;
          this.onGround = true;
          this.telegraphX = this.x;
          this.state = "slam_hit";
          this.stateTimer = 0.45;
          Audio.bossSlam();
          world.addShake(20);
          world.spawnGroundCrack(this.x);
          world.spawnBossShockwave(this.x, GROUND_Y, 1, this.damage, this.color);
          world.spawnBossShockwave(this.x, GROUND_Y, -1, this.damage, this.color);
          if (Math.abs(player.x - this.x) <= 215 && player.y >= GROUND_Y - 90) {
            player.takeDamage(this.damage * 1.3, player.x >= this.x ? 1 : -1, world, Audio);
          }
        }
        return;
      }

      this.facing = dx >= 0 ? 1 : -1;
      const walkSpeed = 95 * speedMul;
      if (dist > 155) {
        this.vx = this.facing * walkSpeed;
        this.x += this.vx * dt;
        this.x = clamp(this.x, world.arenaMinX + 95, world.arenaMaxX - 95);
      } else {
        this.vx = 0;
      }

      if (this.attackCooldown <= 0) {
        if (this.enraged && dist > 320 && Math.random() < 0.45) {
          this.state = "leap_windup";
          this.stateTimer = 0.58;
        } else if (dist > 280 && Math.random() < 0.5) {
          this.state = "barrage_windup";
          this.stateTimer = this.enraged ? 0.55 : 0.72;
        } else if (dist <= 235 && Math.random() < 0.55) {
          this.state = "sweep_windup";
          this.stateTimer = this.enraged ? 0.55 : 0.72;
        } else if (dist <= 320) {
          this.state = "slam_windup";
          this.stateTimer = this.enraged ? 0.68 : 0.88;
          this.telegraphX = this.x + this.facing * 125;
          this.telegraphRadius = 185;
        }
      }
    }

    _finishBossAttack(world) {
      this.attackCount += 1;
      if (this.attackCount % 3 === 0) {
        this.state = "stunned";
        this.stateTimer = 2.0;
        world.spawnFloatingText(this.x, this.y - 290, "STUN WINDOW! (CRIT x1.5)", "#5ef2ff", 1.35);
      } else {
        this.state = "stalk";
        this.attackCooldown = this.enraged ? 0.68 : 1.05;
      }
    }

    receiveHit(dmg, knockDir, force, isCrit, breaksShield, world, Audio) {
      if (this.state === "dead" || this.state === "intro") return;
      const bonus = this.state === "stunned" ? 1.5 : 1.0;
      const finalDmg = Math.round(dmg * bonus);
      this.hp = Math.max(0, this.hp - finalDmg);
      this.hitFlash = 0.09;
      Audio.hit(true, isCrit || this.state === "stunned");
      world.spawnFloatingText(
        this.x + (Math.random() * 50 - 25),
        this.y - 190 - Math.random() * 45,
        isCrit || this.state === "stunned" ? finalDmg + "!" : String(finalDmg),
        this.state === "stunned" ? "#5ef2ff" : isCrit ? "#ffe066" : "#ffffff",
        isCrit ? 1.35 : 1.05
      );
      world.spawnSparks(this.x + (Math.random() * 40 - 20), this.y - 150, this.coreColor, 10);

      if (this.hp <= 0) {
        this.state = "dead";
        Audio.bossRoar();
        world.addShake(24);
        world.spawnSparks(this.x, this.y - 160, this.coreColor, 65);
        world.spawnBossLoot(this.x);
        world.spawnFloatingText(this.x, this.y - 260, "COLOSSUS VANQUISHED!", "#ffe066", 1.7);
      }
    }
  }

  class StageDoor {
    constructor(x, isRoyal) {
      this.x = x;
      this.y = GROUND_Y;
      this.isRoyal = Boolean(isRoyal);
      this.riseProgress = 0;
      this.openProgress = 0;
      this.activated = false;
      this.animTime = 0;
    }

    update(dt) {
      this.animTime += dt;
      this.riseProgress = Math.min(1, this.riseProgress + dt * (this.isRoyal ? 1.15 : 2.2));
      if (this.activated) {
        this.openProgress = Math.min(1, this.openProgress + dt * 1.9);
      }
    }
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.Entities = {
    GROUND_Y,
    GRAVITY,
    ScarfChain,
    LootDrop,
    Player,
    Enemy,
    GiantBoss,
    StageDoor
  };
})(window);
