(function (global) {
  "use strict";

  const { ScarfChain, GROUND_Y } = global.StickmanApp.Entities;
  const { CHAPTERS } = global.StickmanApp.Levels;
  const Renderer = global.StickmanApp.Renderer;

  class TitleScene {
    constructor() {
      this.time = 0;
      this.cameraDrift = 0;
      this.scarf = new ScarfChain(905, GROUND_Y - 122, 9, 13);
      this.embers = [];
      for (let i = 0; i < 42; i++) {
        this.embers.push({
          x: Math.random() * 1280,
          y: Math.random() * 720,
          vx: -45 - Math.random() * 70,
          vy: -20 - Math.random() * 45,
          size: 1.5 + Math.random() * 2.8,
          alpha: 0.35 + Math.random() * 0.6
        });
      }
    }

    update(dt) {
      this.time += dt;
      this.cameraDrift += dt * 36;

      // Update fluttering scarf in rooftop wind
      const breathe = Math.sin(this.time * 2.8) * 3;
      const windX = -320 - Math.sin(this.time * 2.2) * 90;
      this.scarf.update(900, GROUND_Y - 134 + breathe * 0.6, windX, this.time, dt);

      for (const e of this.embers) {
        e.x += e.vx * dt;
        e.y += e.vy * dt;
        if (e.x < -20) e.x = 1300;
        if (e.y < -20) e.y = 730;
      }
    }

    render(ctx, tierDef) {
      const w = 1280;
      const h = 720;
      const chap = CHAPTERS[0];

      // Smooth camera entrance ease
      const camEase = Math.min(1, this.time / 1.1);
      const panY = (1 - camEase) * -45;

      ctx.save();
      ctx.translate(0, panY);

      Renderer.drawParallaxBackground(ctx, chap, this.cameraDrift, w, h, this.time);

      // Rooftop ledge / arena floor
      ctx.fillStyle = "#121726";
      ctx.fillRect(0, GROUND_Y - 10, w, h - GROUND_Y + 60);
      ctx.fillStyle = "#3a4973";
      ctx.fillRect(0, GROUND_Y - 10, w, 8);

      // Drifting glowing embers
      for (const e of this.embers) {
        ctx.save();
        ctx.globalAlpha = e.alpha;
        ctx.fillStyle = e.size > 3 ? "#ffe082" : "#ff6b4a";
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Hero Stickman in Heroic Combat Stance (scaled 1.75x on rooftop)
      const heroX = 910;
      const heroY = GROUND_Y - 10;
      const breathe = Math.sin(this.time * 2.8) * 3;

      // Hero rim glow
      const glow = ctx.createRadialGradient(heroX, heroY - 90, 12, heroX, heroY - 90, 180);
      glow.addColorStop(0, tierDef.glowColor + "40");
      glow.addColorStop(1, "transparent");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(heroX, heroY - 90, 180, 0, Math.PI * 2);
      ctx.fill();

      // Scarf
      ctx.save();
      ctx.strokeStyle = "#ff3b5c";
      ctx.shadowColor = "#ff3b5c";
      ctx.shadowBlur = 12;
      ctx.lineWidth = 9;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(this.scarf.nodes[0].x, this.scarf.nodes[0].y);
      for (let i = 1; i < this.scarf.nodes.length; i++) {
        ctx.lineTo(this.scarf.nodes[i].x, this.scarf.nodes[i].y);
      }
      ctx.stroke();
      ctx.restore();

      // Hero figure + Periodic Weapon Flourish every ~3.4s
      ctx.save();
      ctx.translate(heroX, heroY);
      ctx.scale(-1.82, 1.82); // Facing left toward the title & oncoming wind

      const flourishCycle = this.time % 3.6;
      let armAngle = 0.28 + Math.sin(this.time * 2.8) * 0.08;
      if (flourishCycle > 2.6 && flourishCycle < 3.25) {
        const p = (flourishCycle - 2.6) / 0.65;
        armAngle = 0.28 - Math.sin(p * Math.PI * 2) * 1.35;
      }

      ctx.strokeStyle = "#f4f7ff";
      ctx.fillStyle = "#f4f7ff";
      ctx.lineWidth = 5.5;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const hipY = -36 + breathe * 0.35;
      const shX = 6;
      const shY = hipY - 32;
      const headX = shX + 3;
      const headY = shY - 15;

      // Combat Stance Legs
      ctx.beginPath();
      ctx.moveTo(0, hipY);
      ctx.lineTo(-15, hipY + 18);
      ctx.lineTo(-22, 0);
      ctx.moveTo(0, hipY);
      ctx.lineTo(14, hipY + 17);
      ctx.lineTo(18, 0);
      ctx.stroke();

      // Torso
      ctx.beginPath();
      ctx.moveTo(0, hipY);
      ctx.lineTo(shX, shY);
      ctx.stroke();

      // Head & Glowing Visor
      ctx.beginPath();
      ctx.arc(headX, headY, 11.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = tierDef.glowColor;
      ctx.fillRect(headX + 2, headY - 3, 8, 3.5);

      // Weapon Arm
      const hx = shX + Math.cos(armAngle) * 24;
      const hy = shY + Math.sin(armAngle) * 24;
      ctx.beginPath();
      ctx.moveTo(shX, shY);
      ctx.lineTo(hx, hy);
      ctx.stroke();

      // Off-hand guard
      ctx.beginPath();
      ctx.moveTo(shX, shY);
      ctx.lineTo(shX + 16, shY + 12);
      ctx.stroke();

      // Equipped Weapon
      ctx.save();
      ctx.translate(hx, hy);
      ctx.rotate(armAngle + 0.14);
      Renderer.drawWeaponShape(ctx, tierDef.tier, tierDef.glowColor);
      ctx.restore();

      ctx.restore();
      ctx.restore();
    }
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.TitleScene = TitleScene;
})(window);
