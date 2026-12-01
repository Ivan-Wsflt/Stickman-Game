(function (global) {
  "use strict";

  const { GROUND_Y } = global.StickmanApp.Entities;

  function drawWeaponShape(ctx, tier, glowColor) {
    ctx.save();
    ctx.shadowColor = glowColor || "#7aa7ff";
    ctx.shadowBlur = tier >= 3 ? 12 : 6;

    if (tier === 1) {
      ctx.strokeStyle = "#8d6e63";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.lineTo(48, 0);
      ctx.stroke();

      ctx.fillStyle = "#b0bec5";
      ctx.fillRect(-10, -4.5, 8, 9);
      ctx.fillRect(32, -5, 16, 10);
      ctx.strokeStyle = "#dfe8f5";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(32, -5, 16, 10);
    } else if (tier === 2) {
      ctx.fillStyle = "#263238";
      ctx.fillRect(-14, -2.5, 16, 5);
      ctx.fillStyle = "#ffd166";
      ctx.fillRect(1, -7, 4, 14);
      ctx.fillStyle = "#e0f7fa";
      ctx.beginPath();
      ctx.moveTo(5, -3);
      ctx.lineTo(62, -6);
      ctx.lineTo(70, -1);
      ctx.lineTo(5, 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#38e8ff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(6, -3);
      ctx.lineTo(66, -3);
      ctx.stroke();
    } else if (tier === 3) {
      ctx.fillStyle = "#2b1d24";
      ctx.fillRect(-18, -3.5, 22, 7);
      ctx.fillStyle = "#485460";
      ctx.beginPath();
      ctx.moveTo(4, -6);
      ctx.lineTo(66, -15);
      ctx.lineTo(76, 3);
      ctx.lineTo(58, 12);
      ctx.lineTo(4, 7);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#ff3b5c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(8, -6);
      ctx.lineTo(66, -15);
      ctx.lineTo(76, 3);
      ctx.stroke();
      ctx.fillStyle = "#ff4d6d";
      ctx.beginPath();
      ctx.arc(24, -1, 4, 0, Math.PI * 2);
      ctx.fill();
    } else if (tier === 4) {
      ctx.strokeStyle = "#3c3259";
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      ctx.moveTo(-24, 0);
      ctx.lineTo(56, 0);
      ctx.stroke();
      ctx.fillStyle = "#d8b4fe";
      ctx.beginPath();
      ctx.moveTo(54, -5);
      ctx.lineTo(86, 0);
      ctx.lineTo(54, 5);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#9c4dff";
      ctx.beginPath();
      ctx.moveTo(36, -3);
      ctx.quadraticCurveTo(56, -24, 72, -16);
      ctx.quadraticCurveTo(56, -6, 56, -2);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#e9d5ff";
      ctx.lineWidth = 2;
      ctx.stroke();
    } else if (tier === 5) {
      // Tier 5: Mythic Railblade + Overdrive Gauntlet
      ctx.strokeStyle = "#2c2440";
      ctx.lineWidth = 7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-30, 0);
      ctx.lineTo(62, 0);
      ctx.stroke();

      ctx.fillStyle = "#3b2f5c";
      ctx.fillRect(-11, -7, 30, 14);
      ctx.strokeStyle = "#8a6bb0";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(-11, -7, 30, 14);

      ctx.fillStyle = "#ffe9a8";
      ctx.fillRect(-18, -9, 9, 18);
      ctx.fillStyle = "#ffb703";
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.arc(-16 + i * 3.2, -5 + i * 5, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = "#ffe066";
      ctx.beginPath();
      ctx.moveTo(60, -7);
      ctx.lineTo(112, 0);
      ctx.lineTo(60, 7);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fff3b0";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.strokeStyle = "#ffb703";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(60, -8);
      ctx.lineTo(88, -18);
      ctx.moveTo(60, 8);
      ctx.lineTo(88, 18);
      ctx.stroke();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(26, 0, 3.4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Tier 6 (Dev exclusive): Eden Relic — a floating celestial blade
      ctx.strokeStyle = "#1c2a4a";
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-26, 0);
      ctx.lineTo(44, 0);
      ctx.stroke();

      ctx.fillStyle = "#8cf6ff";
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffe066";
      ctx.beginPath();
      ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(52, 0);
      ctx.shadowColor = "#8cf6ff";
      ctx.shadowBlur = 22;
      ctx.fillStyle = "rgba(150,246,255,0.92)";
      ctx.beginPath();
      ctx.moveTo(0, -9);
      ctx.lineTo(86, 0);
      ctx.lineTo(0, 9);
      ctx.lineTo(-12, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#ffe066";
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();

      ctx.strokeStyle = "rgba(255,224,102,0.85)";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(52, 0, 22, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 3; i++) {
        const a = i * (Math.PI * 2 / 3);
        ctx.fillStyle = "#eafcff";
        ctx.beginPath();
        ctx.arc(52 + Math.cos(a) * 22, Math.sin(a) * 22, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  function drawParallaxBackground(ctx, chapter, cameraX, viewW, viewH, time, weatherEnabled) {
    // Sky gradient
    const skyGrad = ctx.createLinearGradient(0, 0, 0, viewH);
    skyGrad.addColorStop(0, chapter.skyTop);
    skyGrad.addColorStop(0.75, chapter.skyBottom);
    skyGrad.addColorStop(1, "#090b12");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, viewW, viewH);

    // Occasional distant storm lightning flash across Ch 2–5
    if (weatherEnabled !== false && chapter.id >= 2) {
      const flashCycle = (time * 0.7 + chapter.id * 1.3) % 8.5;
      if (flashCycle < 0.14 || (flashCycle > 0.22 && flashCycle < 0.30)) {
        const flashColors = {
          2: "rgba(120, 235, 255, 0.16)",
          3: "rgba(124, 242, 200, 0.14)",
          4: "rgba(255, 150, 90, 0.13)",
          5: "rgba(255, 225, 140, 0.15)"
        };
        ctx.fillStyle = flashColors[chapter.id] || "rgba(255, 210, 140, 0.15)";
        ctx.fillRect(0, 0, viewW, viewH);
      }
    }

    // Horizon glow & Moon / Eclipse
    const sunX = viewW * 0.72 - ((cameraX * 0.03) % 240);
    const sunY = viewH * 0.26;
    const sunGrad = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 220);
    sunGrad.addColorStop(0, chapter.horizonGlow + "cc");
    sunGrad.addColorStop(0.35, chapter.horizonGlow + "33");
    sunGrad.addColorStop(1, "transparent");
    ctx.fillStyle = sunGrad;
    ctx.beginPath();
    ctx.arc(sunX, sunY, 220, 0, Math.PI * 2);
    ctx.fill();

    if (chapter.id === 5) {
      // Total eclipse over the Sky Sanctum
      ctx.fillStyle = "#100823";
      ctx.beginPath();
      ctx.arc(sunX, sunY, 52, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#ffd166";
      ctx.lineWidth = 5;
      ctx.stroke();
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = "#ffbe3b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 68, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = "#fff5db";
      ctx.globalAlpha = chapter.id === 3 ? 0.18 : 0.24;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }

    // Layer 1: Far skyline (0.14x parallax)
    const farSpan = 160;
    const farStart = Math.floor((cameraX * 0.14) / farSpan) - 1;
    for (let i = farStart; i < farStart + 12; i++) {
      const h = 150 + Math.abs(Math.sin(i * 19.7 + chapter.id)) * 190;
      const x = i * farSpan - cameraX * 0.14;
      const w = farSpan - 12;
      ctx.fillStyle = "rgba(7, 10, 18, 0.68)";
      ctx.fillRect(x, GROUND_Y - h, w, h);

      // Lit city windows (Ch 1, 2 & 4)
      if (chapter.id === 1 || chapter.id === 2 || chapter.id === 4) {
        ctx.fillStyle =
          chapter.id === 1 ? "rgba(255, 210, 120, 0.28)" :
          chapter.id === 2 ? "rgba(56, 232, 255, 0.25)" :
          "rgba(255, 150, 80, 0.24)";
        for (let wy = GROUND_Y - h + 22; wy < GROUND_Y - 30; wy += 24) {
          for (let wx = x + 16; wx < x + w - 20; wx += 22) {
            if (((Math.abs(i) + wx + wy) % 3) !== 0) {
              ctx.fillRect(wx, wy, 9, 12);
            }
          }
        }
      }
    }

    // Power lines in Chapter 1
    if (chapter.id === 1) {
      ctx.strokeStyle = "rgba(35, 45, 72, 0.7)";
      ctx.lineWidth = 1.5;
      for (let wire = 0; wire < 2; wire++) {
        ctx.beginPath();
        const wy = 240 + wire * 22;
        ctx.moveTo(0, wy);
        ctx.quadraticCurveTo(viewW * 0.5, wy + 28, viewW, wy + 4);
        ctx.stroke();
      }
    }

    // Layer 2: Mid-ground silhouettes (0.35x parallax)
    const midSpan = 220;
    const midStart = Math.floor((cameraX * 0.35) / midSpan) - 1;
    for (let i = midStart; i < midStart + 10; i++) {
      const h = 95 + Math.abs(Math.cos(i * 7.3 + chapter.id * 2)) * 145;
      const x = i * midSpan - cameraX * 0.35;
      const w = midSpan - 26;
      ctx.fillStyle = "rgba(12, 16, 28, 0.85)";
      ctx.fillRect(x, GROUND_Y - h, w, h);

      if (chapter.id === 1) {
        // Rooftop antennas & glowing billboards
        ctx.fillRect(x + w * 0.5 - 2, GROUND_Y - h - 38, 4, 38);
        if (i % 2 === 0) {
          ctx.fillStyle = "rgba(255, 110, 75, 0.25)";
          ctx.fillRect(x + 22, GROUND_Y - h - 24, 68, 22);
        }
      } else if (chapter.id === 2) {
        // Industrial neon strips & vents
        ctx.fillStyle = i % 2 === 0 ? "#38e8ff55" : "#ff9f1c55";
        ctx.fillRect(x + 14, GROUND_Y - h + 16, 9, h - 30);
        ctx.fillRect(x + w - 26, GROUND_Y - h + 28, 12, 24);
      } else if (chapter.id === 3) {
        // Sunken ruins: broken columns, moss & hanging vines
        ctx.fillStyle = "rgba(150, 210, 190, 0.16)";
        ctx.fillRect(x + 12, GROUND_Y - h + 20, 18, h - 20);
        ctx.fillRect(x + w - 30, GROUND_Y - h + 46, 16, h - 46);
        ctx.fillStyle = "rgba(20, 30, 30, 0.8)";
        ctx.fillRect(x + 10, GROUND_Y - h + 14, 22, 10);
        ctx.strokeStyle = "rgba(90, 220, 170, 0.35)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 20, GROUND_Y - h + 20);
        ctx.quadraticCurveTo(x + 34, GROUND_Y - h * 0.5, x + 18, GROUND_Y - 40);
        ctx.stroke();
      } else if (chapter.id === 4) {
        // Cyber citadel: angular war-spires & warning strips
        ctx.fillStyle = "rgba(14, 10, 12, 0.88)";
        ctx.beginPath();
        ctx.moveTo(x + 6, GROUND_Y);
        ctx.lineTo(x + w * 0.28, GROUND_Y - h - 34);
        ctx.lineTo(x + w * 0.62, GROUND_Y - h + 8);
        ctx.lineTo(x + w - 8, GROUND_Y);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "rgba(255, 140, 60, 0.5)";
        ctx.fillRect(x + w * 0.34, GROUND_Y - h * 0.7, 8, h * 0.5);
        ctx.fillRect(x + w * 0.58, GROUND_Y - h * 0.5, 6, h * 0.32);
        ctx.fillStyle = "rgba(255, 230, 150, 0.28)";
        ctx.fillRect(x + w * 0.4, GROUND_Y - h * 0.82, 26, 6);
      } else {
        // Sky sanctum: pale pillars, gold crowns & floating shards
        ctx.fillStyle = "rgba(228, 214, 255, 0.16)";
        ctx.fillRect(x + 14, GROUND_Y - h, 20, h);
        ctx.fillRect(x + w - 34, GROUND_Y - h, 20, h);
        ctx.fillStyle = "rgba(255, 209, 102, 0.55)";
        ctx.fillRect(x + 8, GROUND_Y - h - 8, 32, 10);
        ctx.fillRect(x + w - 42, GROUND_Y - h - 8, 32, 10);
        ctx.fillStyle = "rgba(255, 225, 140, 0.35)";
        const shardY = GROUND_Y - h - 54 + Math.sin(time * 0.8 + i) * 10;
        ctx.beginPath();
        ctx.moveTo(x + w * 0.5, shardY - 16);
        ctx.lineTo(x + w * 0.5 + 10, shardY);
        ctx.lineTo(x + w * 0.5, shardY + 16);
        ctx.lineTo(x + w * 0.5 - 10, shardY);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Back-layer Dynamic Weather
    if (weatherEnabled !== false) {
      drawWeatherLayer(ctx, chapter, viewW, viewH, time, false);
    }
  }

  function drawWeatherLayer(ctx, chapter, viewW, viewH, time, isForeground) {
    ctx.save();
    if (chapter.id === 1) {
      // Wind gusts & drifting leaves / light drizzle
      const count = isForeground ? 14 : 22;
      for (let i = 0; i < count; i++) {
        const px = ((i * 197 - time * (170 + (i % 4) * 35)) % (viewW + 100) + viewW + 100) % (viewW + 100) - 50;
        const py = ((i * 83 + time * (32 + (i % 3) * 14) + Math.sin(time * 3 + i) * 18) % GROUND_Y + GROUND_Y) % GROUND_Y;
        ctx.fillStyle = i % 3 === 0 ? "#ffb86c" : "#8fa6d9";
        ctx.globalAlpha = isForeground ? 0.45 : 0.28;
        ctx.beginPath();
        ctx.ellipse(px, py, 4, 1.8, -0.4 + Math.sin(time * 4 + i) * 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (chapter.id === 2) {
      // Heavy industrial neon rain streaks + ground puddle splashes
      const count = isForeground ? 36 : 48;
      ctx.strokeStyle = isForeground ? "rgba(130, 235, 255, 0.42)" : "rgba(90, 190, 230, 0.24)";
      ctx.lineWidth = isForeground ? 1.8 : 1.2;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const rx = ((i * 139 - time * 260) % (viewW + 140) + viewW + 140) % (viewW + 140) - 70;
        const ry = ((i * 113 + time * 820) % GROUND_Y + GROUND_Y) % GROUND_Y;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 9, ry + 24);
      }
      ctx.stroke();

      if (isForeground) {
        // Puddle splashes on deck
        ctx.strokeStyle = "rgba(120, 235, 255, 0.45)";
        ctx.lineWidth = 1.5;
        for (let s = 0; s < 10; s++) {
          const sx = ((s * 147 + Math.floor(time * 4) * 53) % viewW);
          const phase = (time * 3.5 + s * 0.37) % 1;
          ctx.globalAlpha = 1 - phase;
          ctx.beginPath();
          ctx.ellipse(sx, GROUND_Y + 3, 4 + phase * 10, 1.5 + phase * 2.5, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    } else if (chapter.id === 3) {
      // Mist canyon: slow rolling fog banks & drifting spores
      const count = isForeground ? 16 : 24;
      const drift = time * (isForeground ? 46 : 24);
      for (let i = 0; i < count; i++) {
        const px = ((i * 211 + drift) % (viewW + 200) + viewW + 200) % (viewW + 200) - 100;
        const py = 260 + ((i * 71 + Math.sin(time * 0.5 + i) * 40) % 300);
        ctx.fillStyle = "rgba(170, 225, 205, 0.16)";
        ctx.globalAlpha = isForeground ? 0.5 : 0.3;
        ctx.beginPath();
        ctx.ellipse(px, py, 60 + (i % 5) * 22, 14 + (i % 3) * 6, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#9ff5d4";
      for (let i = 0; i < 12; i++) {
        const px = ((i * 163 - time * 36) % (viewW + 80) + viewW + 80) % (viewW + 80) - 40;
        const py = ((i * 97 + time * 22) % GROUND_Y + GROUND_Y) % GROUND_Y;
        ctx.globalAlpha = isForeground ? 0.6 : 0.35;
        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (chapter.id === 4) {
      // Ash storm: diagonal gray-orange streaks & embers
      const count = isForeground ? 40 : 54;
      ctx.strokeStyle = isForeground ? "rgba(255, 180, 120, 0.38)" : "rgba(200, 150, 120, 0.22)";
      ctx.lineWidth = isForeground ? 1.8 : 1.2;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const rx = ((i * 131 - time * 340) % (viewW + 160) + viewW + 160) % (viewW + 160) - 80;
        const ry = ((i * 107 + time * 300) % GROUND_Y + GROUND_Y) % GROUND_Y;
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + 22, ry - 12);
      }
      ctx.stroke();
      for (let s = 0; s < 10; s++) {
        const sx = ((s * 157 + Math.floor(time * 3) * 59) % viewW);
        const sy = ((s * 83 + Math.floor(time * 2) * 97) % 320);
        ctx.fillStyle = s % 2 ? "#ff9f1c" : "#ffd8a8";
        ctx.globalAlpha = isForeground ? 0.5 : 0.28;
        ctx.beginPath();
        ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // Eclipse tempest: violet winds & falling golden sparks
      const count = isForeground ? 26 : 34;
      for (let i = 0; i < count; i++) {
        const px = ((i * 173 + time * (120 + (i % 5) * 24)) % (viewW + 120) + viewW + 120) % (viewW + 120) - 60;
        const py = ((i * 97 + time * (60 + (i % 3) * 26)) % GROUND_Y + GROUND_Y) % GROUND_Y;
        ctx.fillStyle = i % 3 === 0 ? "#ffe066" : "#b388ff";
        ctx.globalAlpha = isForeground ? 0.55 : 0.32;
        ctx.beginPath();
        ctx.arc(px, py, isForeground ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      if (isForeground) {
        ctx.strokeStyle = "rgba(255, 209, 102, 0.35)";
        ctx.lineWidth = 1.5;
        for (let s = 0; s < 8; s++) {
          const sx = ((s * 199 + Math.floor(time * 5) * 47) % viewW);
          const ph = (time * 2.2 + s * 0.41) % 1;
          ctx.globalAlpha = (1 - ph) * 0.7;
          ctx.beginPath();
          ctx.moveTo(sx, ph * GROUND_Y);
          ctx.lineTo(sx - 4, ph * GROUND_Y + 26);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function drawArenaFloor(ctx, chapter, cameraX, stageWidth, viewW, viewH) {
    const startX = -400;
    const endX = stageWidth + 400;
    ctx.fillStyle = chapter.floorColor;
    ctx.fillRect(startX, GROUND_Y, endX - startX, viewH - GROUND_Y + 300);

    // Neon wet reflection on Ch2 floor
    if (chapter.id === 2) {
      ctx.fillStyle = "rgba(56, 232, 255, 0.08)";
      ctx.fillRect(startX, GROUND_Y + 10, endX - startX, 34);
    } else if (chapter.id === 3) {
      ctx.fillStyle = "rgba(124, 242, 200, 0.07)";
      ctx.fillRect(startX, GROUND_Y + 10, endX - startX, 40);
    } else if (chapter.id === 4) {
      ctx.fillStyle = "rgba(255, 149, 72, 0.07)";
      ctx.fillRect(startX, GROUND_Y + 10, endX - startX, 30);
    } else if (chapter.id === 5) {
      ctx.fillStyle = "rgba(255, 209, 102, 0.07)";
      ctx.fillRect(startX, GROUND_Y + 10, endX - startX, 38);
    }

    ctx.fillStyle = chapter.floorTrim;
    ctx.fillRect(startX, GROUND_Y, endX - startX, 10);

    ctx.strokeStyle = chapter.accentColor + "38";
    ctx.lineWidth = 2;
    for (let x = 0; x <= stageWidth; x += 120) {
      ctx.beginPath();
      ctx.moveTo(x, GROUND_Y + 10);
      ctx.lineTo(x - 36, GROUND_Y + 110);
      ctx.stroke();
    }

    if (chapter.id === 5) {
      // Sanctum rune circuit lines
      ctx.strokeStyle = "rgba(255, 209, 102, 0.35)";
      ctx.lineWidth = 2;
      for (let x = 60; x <= stageWidth; x += 240) {
        ctx.beginPath();
        ctx.moveTo(x, GROUND_Y + 14);
        ctx.lineTo(x + 80, GROUND_Y + 14);
        ctx.lineTo(x + 110, GROUND_Y + 44);
        ctx.stroke();
        ctx.strokeRect(x + 24, GROUND_Y + 20, 22, 14);
      }
    }
  }

  function drawLootDrops(ctx, lootDrops, time) {
    if (!lootDrops || !lootDrops.length) return;
    for (const item of lootDrops) {
      const bob = item.vy === 0 ? Math.sin(time * 5 + item.animTime) * 4 : 0;
      const x = item.x;
      const y = item.y - 16 + bob;

      ctx.save();
      ctx.translate(x, y);

      if (item.kind === "potion") {
        // Glowing Healing Potion Flask
        const aura = ctx.createRadialGradient(0, 0, 3, 0, 0, 26);
        aura.addColorStop(0, "rgba(255, 75, 130, 0.55)");
        aura.addColorStop(1, "transparent");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.fill();

        // Cork & Neck
        ctx.fillStyle = "#c99766";
        ctx.fillRect(-3.5, -16, 7, 5);
        ctx.fillStyle = "#d9f0ff";
        ctx.fillRect(-4.5, -11, 9, 5);

        // Ruby Flask Body
        ctx.fillStyle = "#ff3b6b";
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(0, 2, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Liquid gleam
        ctx.fillStyle = "#ffd6e0";
        ctx.beginPath();
        ctx.arc(-3.5, -1, 2.5, 0, Math.PI * 2);
        ctx.fill();
      } else if (item.kind === "apple") {
        // Glowing Enchanted Golden Apple
        const aura = ctx.createRadialGradient(0, 0, 4, 0, 0, 30);
        aura.addColorStop(0, "rgba(220, 110, 255, 0.6)");
        aura.addColorStop(0.55, "rgba(255, 210, 70, 0.35)");
        aura.addColorStop(1, "transparent");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(0, 0, 30, 0, Math.PI * 2);
        ctx.fill();

        // Apple Body
        ctx.fillStyle = "#ffd147";
        ctx.strokeStyle = "#e08aff";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(-3, 2, 8.5, 0, Math.PI * 2);
        ctx.arc(3, 2, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Stem & Leaf
        ctx.strokeStyle = "#7c4a1e";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(0, -6);
        ctx.lineTo(2, -13);
        ctx.stroke();
        ctx.fillStyle = "#55efc4";
        ctx.beginPath();
        ctx.ellipse(5, -10, 4.5, 2.5, -0.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Bonus Gold Coin
        ctx.fillStyle = "#ffe066";
        ctx.strokeStyle = "#b87414";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, 4, 7.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  function drawStageDoor(ctx, door, time) {
    if (!door) return;
    const rise = door.riseProgress;
    const x = door.x;
    const y = door.y;

    ctx.save();
    ctx.translate(x, y);

    if (door.isRoyal) {
      const gateH = 215 * rise;
      const gateW = 148;

      ctx.fillStyle = "rgba(155, 16, 42, 0.85)";
      ctx.fillRect(-130 * rise, -5, 260 * rise, 12);
      ctx.strokeStyle = "#ffd166";
      ctx.lineWidth = 2;
      ctx.strokeRect(-130 * rise, -5, 260 * rise, 12);

      const beamGrad = ctx.createLinearGradient(0, -gateH - 120, 0, 0);
      beamGrad.addColorStop(0, "rgba(255, 226, 138, 0)");
      beamGrad.addColorStop(0.5, "rgba(255, 215, 100, 0.26)");
      beamGrad.addColorStop(1, "rgba(255, 235, 160, 0.55)");
      ctx.fillStyle = beamGrad;
      ctx.fillRect(-gateW * 0.45, -gateH - 120, gateW * 0.9, gateH + 120);

      const portalGrad = ctx.createRadialGradient(0, -gateH * 0.5, 10, 0, -gateH * 0.5, 95);
      portalGrad.addColorStop(0, "#ffffff");
      portalGrad.addColorStop(0.45, "#ffe082");
      portalGrad.addColorStop(1, "rgba(255, 160, 30, 0.15)");
      ctx.fillStyle = portalGrad;
      ctx.fillRect(-gateW * 0.36, -gateH + 22, gateW * 0.72, gateH - 22);

      const openOffset = door.openProgress * (gateW * 0.35);
      ctx.fillStyle = "#3a1b12";
      ctx.fillRect(-gateW * 0.36, -gateH + 22, gateW * 0.36 - openOffset, gateH - 22);
      ctx.fillRect(openOffset, -gateH + 22, gateW * 0.36 - openOffset, gateH - 22);

      const pillarGrad = ctx.createLinearGradient(-gateW * 0.5, 0, gateW * 0.5, 0);
      pillarGrad.addColorStop(0, "#b87414");
      pillarGrad.addColorStop(0.5, "#ffe48f");
      pillarGrad.addColorStop(1, "#b87414");
      ctx.fillStyle = pillarGrad;
      ctx.fillRect(-gateW * 0.52, -gateH, 24, gateH);
      ctx.fillRect(gateW * 0.52 - 24, -gateH, 24, gateH);

      ctx.beginPath();
      ctx.moveTo(-gateW * 0.6, -gateH);
      ctx.lineTo(0, -gateH - 42 * rise);
      ctx.lineTo(gateW * 0.6, -gateH);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#fff4bd";
      ctx.lineWidth = 2.5;
      ctx.stroke();

      ctx.fillStyle = "#ff3b5c";
      ctx.beginPath();
      ctx.moveTo(0, -gateH - 28 * rise);
      ctx.lineTo(14, -gateH - 12 * rise);
      ctx.lineTo(0, -gateH + 4 * rise);
      ctx.lineTo(-14, -gateH - 12 * rise);
      ctx.closePath();
      ctx.fill();

      for (let i = 0; i < 8; i++) {
        const ang = time * 2.2 + i * (Math.PI / 4);
        ctx.fillStyle = "#ffe58f";
        ctx.beginPath();
        ctx.arc(Math.cos(ang) * 78, -gateH * 0.5 + Math.sin(ang * 1.4) * 75, 3, 0, Math.PI * 2);
        ctx.fill();
      }

      const bob = Math.sin(time * 5) * 7;
      ctx.fillStyle = "#ffe48f";
      ctx.font = "900 16px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("ROYAL GRAND GATE ▶", 0, -gateH - 56 + bob);
    } else {
      const doorH = 126 * rise;
      const doorW = 76;

      ctx.fillStyle = "#222b42";
      ctx.fillRect(-doorW * 0.5 - 8, -doorH - 10, doorW + 16, doorH + 10);
      ctx.strokeStyle = "#38e8ff";
      ctx.lineWidth = 2.5;
      ctx.strokeRect(-doorW * 0.5 - 8, -doorH - 10, doorW + 16, doorH + 10);

      ctx.fillStyle = "#38e8ff";
      ctx.globalAlpha = 0.4 + 0.25 * Math.sin(time * 4);
      ctx.fillRect(-doorW * 0.5, -doorH, doorW, doorH);
      ctx.globalAlpha = 1;

      const leafH = doorH * (1 - door.openProgress);
      ctx.fillStyle = "#121828";
      ctx.fillRect(-doorW * 0.5, -doorH, doorW, leafH);

      ctx.fillStyle = "#34e89e";
      ctx.font = "900 13px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("EXIT", 0, -doorH - 18);

      const bob = Math.sin(time * 6) * 6;
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 15px Segoe UI, sans-serif";
      ctx.fillText("ENTER ▶", 0, -doorH - 36 + bob);
    }

    ctx.restore();
  }

  function drawStickmanPlayer(ctx, player, time) {
    for (const img of player.afterimages) {
      ctx.save();
      ctx.globalAlpha = img.alpha * 0.55;
      _drawStickFigureBody(ctx, img.x, img.y, img.facing, img.color, null, 1.0, time, "dash", 0, 0, false);
      ctx.restore();
    }

    if (player.invulnTimer > 0 && player.state !== "dash" && Math.floor(time * 22) % 2 === 0) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      _drawFullPlayer(ctx, player, time);
      ctx.restore();
    } else {
      _drawFullPlayer(ctx, player, time);
    }
  }

  function _drawBackAccessory(ctx, player, appearance, time) {
    if (!appearance || !appearance.accessory) return;
    const style = appearance.accessory.style;
    const color = appearance.accessoryColor || "#ff3b5c";
    const fx = player.x;
    const fy = player.y;
    const dir = -player.facing;

    if (style === "cape") {
      ctx.save();
      const sway = Math.sin(time * 5) * 7;
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.92;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(fx - player.facing * 4, fy - 74);
      ctx.lineTo(fx + dir * (22 + sway), fy - 30);
      ctx.lineTo(fx + dir * (34 + sway * 1.4), fy - 4);
      ctx.lineTo(fx - player.facing * 8, fy - 16);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else if (style === "back_katana") {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 12;
      ctx.lineWidth = 4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(fx + dir * 26, fy - 88);
      ctx.lineTo(fx + dir * 6, fy - 18);
      ctx.stroke();
      ctx.strokeStyle = "#0a0f1c";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(fx + dir * 25, fy - 82);
      ctx.lineTo(fx + dir * 22, fy - 70);
      ctx.stroke();
      ctx.restore();
    } else if (style === "wings" || style === "dev_wings") {
      const dev = style === "dev_wings";
      ctx.save();
      ctx.strokeStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = dev ? 24 : 14;
      ctx.lineWidth = dev ? 3 : 2.4;
      ctx.globalAlpha = dev ? 0.95 : 0.8;
      const flap = Math.sin(time * 3.6) * 0.16;
      for (let side = -1; side <= 1; side += 2) {
        ctx.beginPath();
        ctx.moveTo(fx, fy - 64);
        ctx.quadraticCurveTo(
          fx + side * (34 + flap * 80),
          fy - 108 - flap * 30,
          fx + side * (58 + flap * 120),
          fy - 48 + flap * 20
        );
        ctx.quadraticCurveTo(fx + side * 30, fy - 44, fx, fy - 40);
        ctx.stroke();
        if (dev) {
          ctx.beginPath();
          ctx.moveTo(fx, fy - 58);
          ctx.quadraticCurveTo(
            fx + side * (46 + flap * 70),
            fy - 84 - flap * 24,
            fx + side * (74 + flap * 100),
            fy - 26
          );
          ctx.stroke();
        }
      }
      ctx.restore();
    }
  }

  function _drawFullPlayer(ctx, player, time) {
    const appearance = player.appearance || null;
    const dev = Boolean(appearance && appearance.devFullset);

    if (dev) {
      ctx.save();
      const pulse = 58 + Math.sin(time * 6) * 7;
      const aura = ctx.createRadialGradient(player.x, player.y - 50, 10, player.x, player.y - 50, 96);
      aura.addColorStop(0, "rgba(140,246,255,0.30)");
      aura.addColorStop(0.55, "rgba(124,77,255,0.22)");
      aura.addColorStop(1, "transparent");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(player.x, player.y - 50, 96, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(140,246,255,0.6)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(player.x, player.y - 48, pulse, pulse * 0.28, 0, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 5; i++) {
        const a = time * 2.6 + i * (Math.PI * 2 / 5);
        ctx.fillStyle = i % 2 ? "#ffe066" : "#8cf6ff";
        ctx.beginPath();
        ctx.arc(player.x + Math.cos(a) * 40, player.y - 52 + Math.sin(a * 1.4) * 46, 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    _drawBackAccessory(ctx, player, appearance, time);

    const accessoryStyle = appearance && appearance.accessory ? appearance.accessory.style : "scarf";
    if (player.scarf && player.scarf.nodes.length > 1 && accessoryStyle === "scarf") {
      const scarfColor = player.enchantTimer > 0
        ? "#ffe066"
        : dev
          ? "#8cf6ff"
          : (appearance && appearance.accessoryColor) || "#ff3b5c";
      ctx.save();
      ctx.strokeStyle = scarfColor;
      ctx.lineWidth = 6;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.shadowColor = scarfColor;
      ctx.shadowBlur = dev ? 18 : 10;
      ctx.beginPath();
      ctx.moveTo(player.scarf.nodes[0].x, player.scarf.nodes[0].y);
      for (let i = 1; i < player.scarf.nodes.length; i++) {
        ctx.lineTo(player.scarf.nodes[i].x, player.scarf.nodes[i].y);
      }
      ctx.stroke();
      ctx.restore();
    }

    if (player.enchantTimer > 0) {
      ctx.save();
      const pulse = 34 + Math.sin(time * 12) * 5;
      const auraGrad = ctx.createRadialGradient(player.x, player.y - 46, 8, player.x, player.y - 46, 62);
      auraGrad.addColorStop(0, "rgba(210, 95, 255, 0.32)");
      auraGrad.addColorStop(0.65, "rgba(255, 200, 70, 0.2)");
      auraGrad.addColorStop(1, "transparent");
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(player.x, player.y - 46, 62, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "rgba(255, 224, 102, 0.78)";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(player.x, player.y - 46, pulse, 54, 0, 0, Math.PI * 2);
      ctx.stroke();

      for (let i = 0; i < 4; i++) {
        const a = time * 4.5 + i * (Math.PI * 0.5);
        ctx.fillStyle = i % 2 === 0 ? "#ffe066" : "#e08aff";
        ctx.beginPath();
        ctx.arc(player.x + Math.cos(a) * 32, player.y - 48 + Math.sin(a * 1.3) * 38, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    const attackProgress =
      player.state === "attack"
        ? 1 - player.attackTimer / Math.max(0.05, player.attackDuration)
        : 0;

    _drawStickFigureBody(
      ctx,
      player.x,
      player.y,
      player.facing,
      dev ? "#eafcff" : "#f4f7ff",
      player.stats.tierDef,
      1.0,
      time,
      player.state,
      attackProgress,
      player.comboStep,
      player.fastFalling,
      appearance
    );
  }

  // Three-pass limb stroke: glowing accent halo -> dark outline -> bright body.
  // Guarantees the stickman reads against both bright skies and dark floors.
  function _contrastLimb(ctx, pathFn, color, accent, width) {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.save();
    ctx.globalAlpha = 0.38;
    ctx.strokeStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 12;
    ctx.lineWidth = width + 3;
    pathFn();
    ctx.stroke();
    ctx.restore();

    ctx.strokeStyle = "#0a0f1c";
    ctx.lineWidth = width + 4.5;
    pathFn();
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    pathFn();
    ctx.stroke();
  }

  function _drawStickFigureBody(ctx, x, y, facing, color, tierDef, scale, time, state, atkProg, comboStep, fastFalling, appearance) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(facing * scale, scale);

    const app = appearance || null;
    const legColor = app ? app.pantsColor : color;
    const accent = app && app.devFullset
      ? "#8cf6ff"
      : (app && app.trimColor) || (tierDef ? tierDef.glowColor : "#38e8ff");
    const breathe = Math.sin(time * 5) * 2;
    const runCycle = state === "run" ? Math.sin(time * 16) : 0;
    const isCrouch = state === "crouch";
    const lean = isCrouch ? 0.38 : state === "run" ? 0.2 : state === "dash" ? 0.45 : state === "attack" ? 0.22 : fastFalling ? 0.35 : 0.04;

    ctx.fillStyle = color;

    const hipX = 0;
    const hipY = isCrouch ? -21 : -36 + (state === "idle" ? breathe * 0.4 : 0);
    const torsoLen = isCrouch ? 25 : 32;
    const shoulderX = Math.sin(lean) * torsoLen;
    const shoulderY = hipY - Math.cos(lean) * torsoLen;
    const headX = shoulderX + Math.sin(lean) * 14;
    const headY = shoulderY - 15;

    const legStride = isCrouch ? 16 : state === "run" ? runCycle * 22 : state === "jump" ? (fastFalling ? 8 : 14) : state === "dash" ? 20 : 10;
    const kneeLift = state === "jump" ? (fastFalling ? -4 : -14) : 0;

    // Legs
    _contrastLimb(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(hipX, hipY);
      ctx.lineTo(hipX - legStride * 0.55, hipY + 14 + kneeLift * 0.5);
      ctx.lineTo(hipX - legStride, kneeLift);
    }, legColor, accent, 5.5);

    _contrastLimb(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(hipX, hipY);
      ctx.lineTo(hipX + legStride * 0.65, hipY + 14 + kneeLift * 0.3);
      ctx.lineTo(hipX + legStride, kneeLift * 0.4);
    }, legColor, accent, 5.5);

    // Torso
    _contrastLimb(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(hipX, hipY);
      ctx.lineTo(shoulderX, shoulderY);
    }, color, accent, 6.5);

    // Outfit top overlay
    if (app && app.top) {
      const topStyle = app.top.style;
      const topColor = app.topColor || "#dfe8ff";
      const sleeveLen = topStyle === "vest" ? 0.62 : 0.82;
      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = topColor;
      ctx.lineWidth = topStyle === "vest" ? 8 : topStyle === "coat" || topStyle === "dev_coat" ? 10.5 : 9.5;
      ctx.beginPath();
      ctx.moveTo(hipX + Math.sin(lean) * 2, hipY + 2);
      ctx.lineTo(shoulderX, shoulderY + 1);
      ctx.stroke();

      if (topStyle === "jacket" || topStyle === "coat" || topStyle === "dev_coat" || topStyle === "robe") {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(hipX, hipY + 2);
        ctx.lineTo(shoulderX + 4, shoulderY + 2);
        ctx.stroke();
      }

      if (topStyle === "vest") {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(shoulderX - 2, shoulderY + 6);
        ctx.lineTo(hipX + 1, hipY - 8);
        ctx.stroke();
      }

      if (topStyle === "coat" || topStyle === "dev_coat") {
        const tailSway = Math.sin(time * 6) * 3;
        ctx.strokeStyle = topColor;
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.moveTo(hipX, hipY + 1);
        ctx.lineTo(hipX - 8 + tailSway, hipY + 26);
        ctx.moveTo(hipX, hipY + 1);
        ctx.lineTo(hipX + 6 - tailSway, hipY + 24);
        ctx.stroke();
        if (topStyle === "dev_coat") {
          ctx.save();
          ctx.strokeStyle = accent;
          ctx.shadowColor = accent;
          ctx.shadowBlur = 14;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(hipX - 8 + tailSway, hipY + 26);
          ctx.lineTo(hipX - 12 + tailSway, hipY + 38);
          ctx.moveTo(hipX + 6 - tailSway, hipY + 24);
          ctx.lineTo(hipX + 10 - tailSway, hipY + 36);
          ctx.stroke();
          ctx.restore();
        }
      } else if (topStyle === "robe") {
        const sway = Math.sin(time * 4) * 4;
        ctx.fillStyle = topColor;
        ctx.globalAlpha = 0.94;
        ctx.beginPath();
        ctx.moveTo(hipX - 6, hipY + 2);
        ctx.lineTo(hipX + 6, hipY + 2);
        ctx.lineTo(hipX + 16 + sway, hipY + 36);
        ctx.lineTo(hipX - 16 + sway, hipY + 36);
        ctx.closePath();
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();
    }

    // Head with rim + glowing visor
    const headR = 11.5;
    ctx.save();
    ctx.shadowColor = accent;
    ctx.shadowBlur = 16;
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(headX, headY, headR + 2.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#0a0f1c";
    ctx.beginPath();
    ctx.arc(headX, headY, headR + 2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(headX, headY, headR, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#0a0f1c";
    ctx.beginPath();
    ctx.ellipse(headX + 3, headY - 0.5, 8.5, 5.4, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.fillStyle = accent;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 9;
    ctx.fillRect(headX + 3, headY - 2.4, 8.5, 3.2);
    if (app && app.devFullset) {
      ctx.shadowBlur = 22;
      ctx.fillStyle = "#eafcff";
      ctx.fillRect(headX + 2.5, headY - 3, 9.6, 4.4);
    }
    ctx.restore();

    // Headgear
    if (app && app.head && app.head.style !== "none") {
      const hs = app.head.style;
      const hc = app.head.color || accent;
      ctx.save();
      ctx.shadowColor = hc;
      ctx.shadowBlur = hs === "dev_halo" ? 18 : 8;
      ctx.fillStyle = hc;
      ctx.strokeStyle = hc;

      if (hs === "cap") {
        ctx.beginPath();
        ctx.arc(headX, headY - 2, headR + 1.5, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(headX + 2, headY - 3.5, 15, 3.4);
      } else if (hs === "band") {
        ctx.fillRect(headX - headR, headY - 5, headR * 2, 4);
        ctx.beginPath();
        ctx.moveTo(headX - headR, headY - 4);
        ctx.lineTo(headX - headR - 8, headY - 1);
        ctx.lineTo(headX - headR - 5, headY + 4);
        ctx.closePath();
        ctx.fill();
      } else if (hs === "helmet") {
        ctx.beginPath();
        ctx.arc(headX, headY - 2, headR + 4, Math.PI * 1.02, Math.PI * 1.98);
        ctx.fill();
        ctx.fillRect(headX + 1, headY - 6, 9, 3);
        ctx.fillRect(headX - headR - 3, headY - 5, 3.4, 9);
      } else if (hs === "horns") {
        ctx.beginPath();
        ctx.moveTo(headX - 7, headY - 8);
        ctx.lineTo(headX - 14, headY - 22);
        ctx.lineTo(headX - 2, headY - 11);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(headX + 7, headY - 8);
        ctx.lineTo(headX + 14, headY - 22);
        ctx.lineTo(headX + 2, headY - 11);
        ctx.closePath();
        ctx.fill();
      } else if (hs === "halo" || hs === "dev_halo") {
        const radius = hs === "dev_halo" ? 15 : 11;
        ctx.strokeStyle = hc;
        ctx.lineWidth = hs === "dev_halo" ? 3 : 2.2;
        ctx.beginPath();
        ctx.ellipse(headX, headY - headR - 9, radius, radius * 0.4, 0, 0, Math.PI * 2);
        ctx.stroke();
        if (hs === "dev_halo") {
          ctx.strokeStyle = "#ffe066";
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.ellipse(headX, headY - headR - 9, radius + 5, (radius + 5) * 0.4, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Shoulder accessory
    if (app && app.accessory && app.accessory.style === "shoulders") {
      const sc = app.accessoryColor || "#54a0ff";
      ctx.save();
      ctx.fillStyle = sc;
      ctx.strokeStyle = accent;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(shoulderX - 2, shoulderY + 2, 7, 4.6, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(shoulderX + 5, shoulderY + 1, 5.6, 3.8, 0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Chest accent band
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hipX - 3, hipY - 9);
    ctx.lineTo(shoulderX + 3, shoulderY + 7);
    ctx.moveTo(hipX - 3, hipY - 9);
    ctx.lineTo(shoulderX + 10, shoulderY + 14);
    ctx.stroke();

    let armAngle = 0.25 + Math.sin(time * 4) * 0.08;
    if (state === "attack") {
      if (comboStep === 1) armAngle = 1.4 - atkProg * 2.9;
      else if (comboStep === 2) armAngle = -2.1 + atkProg * 3.1;
      else armAngle = -1.3 + atkProg * 2.5;
    } else if (state === "special") {
      armAngle = -1.6 + Math.sin(time * 24) * 1.4;
    } else if (state === "ultimate") {
      armAngle = -2.2 + Math.sin(time * 18) * 1.1;
    } else if (state === "run") {
      armAngle = -0.35 + runCycle * 0.35;
    } else if (fastFalling) {
      armAngle = 1.1;
    } else if (isCrouch) {
      armAngle = 0.55;
    }

    const handX = shoulderX + Math.cos(armAngle) * 24;
    const handY = shoulderY + Math.sin(armAngle) * 24;

    _contrastLimb(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(shoulderX, shoulderY);
      ctx.lineTo(handX, handY);
    }, color, accent, 5.5);

    _contrastLimb(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(shoulderX, shoulderY);
      ctx.lineTo(shoulderX - 14 - runCycle * 10, shoulderY + 16);
    }, color, accent, 5);

    // Gloved hand accent
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(handX, handY, 3.2, 0, Math.PI * 2);
    ctx.fill();

    const weaponTier = app && app.devFullset ? 6 : tierDef ? tierDef.tier : 0;
    if (weaponTier) {
      ctx.save();
      ctx.translate(handX, handY);
      ctx.rotate(armAngle + 0.12);
      drawWeaponShape(ctx, weaponTier, app && app.devFullset ? "#8cf6ff" : tierDef.glowColor);
      ctx.restore();
    }

    ctx.restore();
  }

  const ENEMY_STYLES = {
    brawler: { body: "#ff7a52", trim: "#ffd166", dark: "#34100a", glow: "#ffb347", label: "BRAWLER" },
    runner: { body: "#ffb020", trim: "#fff3b0", dark: "#3a2300", glow: "#ffd166", label: "STRIKER" },
    shield: { body: "#54a0ff", trim: "#e2f1ff", dark: "#07172e", glow: "#8cd3ff", label: "GUARD" },
    ranged: { body: "#c56cf0", trim: "#f6ddff", dark: "#230b32", glow: "#e6a8ff", label: "THROWER" }
  };

  function _enemyLimb(ctx, pathFn, body, dark, width) {
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = dark;
    ctx.lineWidth = width + 4;
    pathFn();
    ctx.stroke();
    ctx.strokeStyle = body;
    ctx.lineWidth = width;
    pathFn();
    ctx.stroke();
  }

  function drawEnemy(ctx, enemy, time) {
    if (enemy.state === "dead") return;

    const style = ENEMY_STYLES[enemy.type] || ENEMY_STYLES.brawler;

    // Ranged Thrower Telegraph Aim Line during windup
    if (enemy.type === "ranged" && enemy.state === "windup") {
      ctx.save();
      ctx.strokeStyle = "rgba(230, 168, 255, 0.75)";
      ctx.setLineDash([8, 6]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(enemy.x + enemy.facing * 26, enemy.y - 54);
      ctx.lineTo(enemy.x + enemy.facing * 420, enemy.aimTargetY);
      ctx.stroke();
      ctx.restore();
    }

    // Grounding shadow keeps figures anchored on the platform
    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.38)";
    ctx.beginPath();
    ctx.ellipse(enemy.x, enemy.y + 2, 25 * enemy.heightScale, 6.5 * enemy.heightScale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(enemy.x, enemy.y);
    ctx.scale(enemy.facing * enemy.heightScale, enemy.heightScale);

    const flash = enemy.hitFlash > 0;
    const body = flash ? "#ffffff" : style.body;
    const trim = flash ? "#ffffff" : style.trim;
    const dark = flash ? "#3a3a3a" : style.dark;
    const glow = style.glow;
    const runC = Math.abs(enemy.vx) > 20 ? Math.sin(time * 14) * 14 : 0;
    const windup = enemy.state === "windup";
    const isRunner = enemy.type === "runner";
    const isShield = enemy.type === "shield";
    const isRanged = enemy.type === "ranged";
    const swing = enemy.state === "attack";

    const hipY = -34;
    const leanX = isRunner ? 11 : windup ? -8 : swing ? 9 : 4;
    const shoulderY = -66;

    // Trailing headband/scarf for silhouette identity
    ctx.save();
    ctx.strokeStyle = trim;
    ctx.shadowColor = glow;
    ctx.shadowBlur = 7;
    ctx.lineWidth = 3.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(leanX - 8, shoulderY - 12);
    ctx.quadraticCurveTo(
      leanX - 22 - Math.abs(runC) * 0.6,
      shoulderY - 16 + Math.sin(time * 6) * 5,
      leanX - 34 - Math.abs(runC),
      shoulderY - 8 + Math.sin(time * 6 + 1) * 8
    );
    ctx.stroke();
    ctx.restore();

    // Legs (wide, planted stance so the guard silhouette reads)
    _enemyLimb(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(0, hipY);
      ctx.lineTo(-9 - runC * 0.6, -17);
      ctx.lineTo(-13 - runC, 0);
    }, body, dark, 5.5);
    _enemyLimb(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(0, hipY);
      ctx.lineTo(9 + runC * 0.6, -17);
      ctx.lineTo(14 + runC, 0);
    }, body, dark, 5.5);

    // Torso
    _enemyLimb(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(0, hipY);
      ctx.lineTo(leanX, shoulderY);
    }, body, dark, 7);

    // Armor band across chest
    ctx.strokeStyle = trim;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(leanX - 7, shoulderY + 10);
    ctx.lineTo(leanX + 7, shoulderY + 6);
    ctx.stroke();

    // Head
    ctx.save();
    ctx.shadowColor = glow;
    ctx.shadowBlur = 12;
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.arc(leanX + 1, -81, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.arc(leanX + 1, -81, 11, 0, Math.PI * 2);
    ctx.fill();

    // Dark visor mask + twin glowing eyes (always visible)
    ctx.fillStyle = "#101624";
    ctx.beginPath();
    ctx.ellipse(leanX + 4, -81.5, 8, 5.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.fillStyle = trim;
    ctx.shadowColor = glow;
    ctx.shadowBlur = 8;
    ctx.beginPath();
    ctx.arc(leanX + 1.5, -82, 2, 0, Math.PI * 2);
    ctx.arc(leanX + 8, -82, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Headband knot
    ctx.fillStyle = trim;
    ctx.beginPath();
    ctx.moveTo(leanX - 8, -84);
    ctx.lineTo(leanX - 15, -88);
    ctx.lineTo(leanX - 9, -78);
    ctx.closePath();
    ctx.fill();

    // Weapon arm
    const armAng = windup ? -1.9 : swing ? 0.6 : -0.15;
    const hx = leanX + Math.cos(armAng) * 24;
    const hy = shoulderY + Math.sin(armAng) * 24;
    _enemyLimb(ctx, () => {
      ctx.beginPath();
      ctx.moveTo(leanX, shoulderY);
      ctx.lineTo(hx, hy);
    }, body, dark, 5);

    if (isRunner) {
      // Twin golden blades
      ctx.save();
      ctx.shadowColor = "#ffd166";
      ctx.shadowBlur = 9;
      ctx.strokeStyle = "#ffe082";
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + Math.cos(armAng) * 20, hy + Math.sin(armAng) * 20);
      ctx.moveTo(hx, hy);
      ctx.lineTo(hx + Math.cos(armAng + 0.7) * 16, hy + Math.sin(armAng + 0.7) * 16);
      ctx.stroke();
      ctx.restore();
    } else if (isShield) {
      if (!enemy.shieldBroken) {
        // Bright tower shield in open guard stance
        ctx.save();
        ctx.shadowColor = glow;
        ctx.shadowBlur = 10;
        ctx.fillStyle = "rgba(84, 160, 255, 0.4)";
        ctx.strokeStyle = trim;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect ? ctx.roundRect(13, -76, 13, 58, 5) : ctx.rect(13, -76, 13, 58);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = trim;
        ctx.beginPath();
        ctx.moveTo(19.5, -52);
        ctx.lineTo(24, -58);
        ctx.lineTo(28, -52);
        ctx.lineTo(24, -46);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else {
        // Broken shield shards
        ctx.fillStyle = "rgba(84, 160, 255, 0.5)";
        ctx.fillRect(14, -66, 6, 10);
        ctx.fillRect(18, -50, 5, 8);
      }
      // Helmet crest
      ctx.fillStyle = trim;
      ctx.beginPath();
      ctx.moveTo(leanX - 2, -93);
      ctx.lineTo(leanX + 3, -104);
      ctx.lineTo(leanX + 7, -92);
      ctx.closePath();
      ctx.fill();
    } else if (isRanged) {
      // Blaster with glowing muzzle orb
      ctx.save();
      ctx.fillStyle = "#3a1b4d";
      ctx.strokeStyle = trim;
      ctx.lineWidth = 2;
      ctx.fillRect(hx - 2, hy - 4.5, 20, 9);
      ctx.strokeRect(hx - 2, hy - 4.5, 20, 9);
      ctx.shadowColor = glow;
      ctx.shadowBlur = 12;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(hx + 20, hy, 4.5 + (windup ? Math.sin(time * 24) * 1.6 : 0), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      // Brawler gauntlets
      ctx.save();
      ctx.fillStyle = trim;
      ctx.shadowColor = glow;
      ctx.shadowBlur = 7;
      ctx.beginPath();
      ctx.arc(hx, hy, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Telegraph markers
    if (windup || enemy.state === "backstep") {
      ctx.save();
      ctx.fillStyle = enemy.state === "backstep" ? "#8cd3ff" : "#ffe066";
      ctx.shadowColor = enemy.state === "backstep" ? "#8cd3ff" : "#ffe066";
      ctx.shadowBlur = 10;
      ctx.font = "900 18px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(enemy.state === "backstep" ? "EVADE" : "!", 0, -110);
      ctx.restore();
    }

    ctx.restore();

    // Mini HP bar + type tag
    if (enemy.hp < enemy.maxHp) {
      const bw = 50;
      const pct = Math.max(0, enemy.hp / enemy.maxHp);
      ctx.fillStyle = "rgba(4, 8, 16, 0.8)";
      ctx.fillRect(enemy.x - bw / 2, enemy.y - 118 * enemy.heightScale, bw, 7);
      ctx.fillStyle = style.body;
      ctx.fillRect(enemy.x - bw / 2, enemy.y - 118 * enemy.heightScale, bw * pct, 7);
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 1;
      ctx.strokeRect(enemy.x - bw / 2, enemy.y - 118 * enemy.heightScale, bw, 7);
    }
  }

  function drawGiantBoss(ctx, boss, time) {
    if (!boss || boss.state === "dead") return;

    if (boss.state === "slam_windup") {
      const pulse = 0.4 + 0.35 * Math.sin(time * 24);
      ctx.save();
      ctx.fillStyle = "rgba(255, 45, 80, " + (pulse * 0.32) + ")";
      ctx.strokeStyle = "#ff3b5c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(boss.telegraphX, GROUND_Y, boss.telegraphRadius, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Ground shadow under the colossus
    ctx.save();
    ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
    ctx.beginPath();
    ctx.ellipse(boss.x, boss.y + 3, 78 * (boss.scaleHeight / 3.8), 16 * (boss.scaleHeight / 3.8), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(boss.x, boss.y);
    const s = boss.scaleHeight;
    ctx.scale(boss.facing * s, s);

    const flash = boss.hitFlash > 0;
    const isStun = boss.state === "stunned";
    const kneelOffset = isStun ? 20 : 0;
    const walkBob = Math.abs(boss.vx) > 5 ? Math.sin(time * 7) * 3 : Math.sin(time * 3) * 1.5;

    const armor = flash ? "#ffffff" : boss.color;
    const trim = flash ? "#ffffff" : "#ffd166";
    const plateDark = flash ? "#dfe6ef" : "#241726";
    const core = isStun ? "#5ef2ff" : boss.coreColor;

    // Enrage aura
    if (boss.enraged) {
      ctx.save();
      ctx.globalAlpha = 0.55 + Math.sin(time * 10) * 0.15;
      const aura = ctx.createRadialGradient(0, -62, 10, 0, -62, 96);
      aura.addColorStop(0, "rgba(255,59,92,0.45)");
      aura.addColorStop(1, "transparent");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, -62, 96, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    const limb = (pathFn, color, width) => {
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = plateDark;
      ctx.lineWidth = width + 6;
      pathFn();
      ctx.stroke();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      pathFn();
      ctx.stroke();
    };

    // Legs — massive plated pillars
    const legSwing = Math.abs(boss.vx) > 5 ? Math.sin(time * 7) * 9 : 0;
    limb(() => {
      ctx.beginPath();
      ctx.moveTo(-9, -34 + kneelOffset);
      ctx.lineTo(-16 - legSwing, -17);
      ctx.lineTo(-19 - legSwing, 0);
    }, armor, 10);
    limb(() => {
      ctx.beginPath();
      ctx.moveTo(9, -34 + kneelOffset);
      ctx.lineTo(16 + legSwing, -17);
      ctx.lineTo(19 + legSwing, 0);
    }, armor, 10);

    // Back spikes
    ctx.fillStyle = trim;
    ctx.beginPath();
    for (let i = 0; i < 3; i++) {
      const by = -48 + i * 12 + kneelOffset + walkBob;
      ctx.moveTo(-16, by);
      ctx.lineTo(-30 - i * 3, by - 6);
      ctx.lineTo(-17, by + 6);
    }
    ctx.fill();

    // Torso — broad bright armor plate with gold trim
    ctx.save();
    ctx.shadowColor = armor;
    ctx.shadowBlur = 18;
    ctx.fillStyle = plateDark;
    ctx.beginPath();
    ctx.moveTo(-19, -34 + kneelOffset);
    ctx.lineTo(-27, -74 + kneelOffset + walkBob);
    ctx.lineTo(27, -74 + kneelOffset + walkBob);
    ctx.lineTo(19, -34 + kneelOffset);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = armor;
    ctx.beginPath();
    ctx.moveTo(-15, -38 + kneelOffset);
    ctx.lineTo(-22, -70 + kneelOffset + walkBob);
    ctx.lineTo(22, -70 + kneelOffset + walkBob);
    ctx.lineTo(15, -38 + kneelOffset);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = trim;
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Chest core gem (always glowing, brightest point on the boss)
    ctx.save();
    ctx.shadowColor = core;
    ctx.shadowBlur = 22;
    ctx.fillStyle = core;
    ctx.beginPath();
    ctx.moveTo(2, -66 + kneelOffset + walkBob);
    ctx.lineTo(11, -58 + kneelOffset + walkBob);
    ctx.lineTo(2, -50 + kneelOffset + walkBob);
    ctx.lineTo(-7, -58 + kneelOffset + walkBob);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(2, -58 + kneelOffset + walkBob, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Pauldrons
    [-1, 1].forEach((side) => {
      ctx.fillStyle = armor;
      ctx.strokeStyle = trim;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(side * 24, -70 + kneelOffset + walkBob, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });

    // Head — horned helm with glowing visor eyes
    const headY = -88 + kneelOffset + walkBob;
    ctx.save();
    ctx.shadowColor = armor;
    ctx.shadowBlur = 14;
    ctx.fillStyle = plateDark;
    ctx.beginPath();
    ctx.arc(2, headY, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = armor;
    ctx.beginPath();
    ctx.arc(2, headY, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = trim;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Horns
    ctx.fillStyle = trim;
    ctx.beginPath();
    ctx.moveTo(-7, headY - 9);
    ctx.lineTo(-20, headY - 26);
    ctx.lineTo(-3, headY - 13);
    ctx.closePath();
    ctx.moveTo(9, headY - 9);
    ctx.lineTo(22, headY - 25);
    ctx.lineTo(5, headY - 13);
    ctx.closePath();
    ctx.fill();

    // Visor
    ctx.fillStyle = "#10101c";
    ctx.beginPath();
    ctx.ellipse(7, headY + 1, 8.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.fillStyle = core;
    ctx.shadowColor = core;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(4, headY + 1, 2.6, 0, Math.PI * 2);
    ctx.arc(11, headY + 1, 2.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Weapon arm — colossal gauntlet / cannon
    let armAng = 0.35;
    if (boss.state === "slam_windup" || boss.state === "leap_windup") armAng = -2.1;
    else if (boss.state === "slam_hit") armAng = 0.85;
    else if (boss.state === "sweep_windup" || boss.state === "barrage_windup") armAng = -2.6;
    else if (boss.state === "sweep_hit") armAng = 0.3;
    else if (isStun) armAng = 1.1;

    const sx = 16;
    const sy = -66 + kneelOffset + walkBob;
    const hx = sx + Math.cos(armAng) * 30;
    const hy = sy + Math.sin(armAng) * 30;

    limb(() => {
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(hx, hy);
    }, armor, 9);

    if (boss.state === "barrage_windup" || boss.state === "sweep_windup") {
      ctx.save();
      ctx.strokeStyle = "rgba(255, 209, 102, 0.75)";
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(hx, hy, 18 + Math.sin(time * 24) * 3, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(armAng);
    ctx.fillStyle = plateDark;
    ctx.strokeStyle = trim;
    ctx.lineWidth = 2.2;
    ctx.fillRect(0, -8, 42, 16);
    ctx.strokeRect(0, -8, 42, 16);
    ctx.fillStyle = armor;
    ctx.fillRect(4, -5, 26, 10);
    ctx.fillStyle = core;
    ctx.shadowColor = core;
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.arc(44, 0, 4.5 + (boss.state === "barrage_windup" ? Math.sin(time * 30) * 1.6 : 0), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Stun stars over the head
    if (isStun) {
      ctx.save();
      ctx.fillStyle = "#5ef2ff";
      for (let i = 0; i < 3; i++) {
        const a = time * 5 + i * (Math.PI * 2 / 3);
        ctx.beginPath();
        ctx.arc(2 + Math.cos(a) * 20, headY - 30 + Math.sin(a) * 6, 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  function drawVFX(ctx, world) {
    for (const crack of world.cracks) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, crack.life);
      ctx.strokeStyle = "#ff784f";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(crack.x - 55, GROUND_Y + 2);
      ctx.lineTo(crack.x - 18, GROUND_Y + 12);
      ctx.lineTo(crack.x + 12, GROUND_Y + 4);
      ctx.lineTo(crack.x + 58, GROUND_Y + 14);
      ctx.stroke();
      ctx.restore();
    }

    for (const fx of world.ultimateFx || []) {
      const p = Math.max(0, fx.life / Math.max(0.01, fx.maxLife));
      ctx.save();
      if (fx.kind === "ring") {
        const grow = 1 + (1 - p) * 0.4;
        ctx.globalAlpha = p;
        ctx.strokeStyle = fx.color;
        ctx.shadowColor = fx.color;
        ctx.shadowBlur = 18;
        ctx.lineWidth = Math.max(1, (fx.width || 14) * p);
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, (fx.radius || 200) * grow, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = p * 0.5;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(fx.x, fx.y, (fx.radius || 200) * grow * 0.7, 0, Math.PI * 2);
        ctx.stroke();
      } else if (fx.kind === "vortex") {
        ctx.globalAlpha = p;
        ctx.strokeStyle = fx.color;
        ctx.shadowColor = fx.color;
        ctx.shadowBlur = 14;
        for (let s = 0; s < 4; s++) {
          const rr = (fx.radius || 180) * (0.35 + s * 0.18);
          const a0 = s * 1.4 + (1 - p) * 6;
          ctx.lineWidth = 6 - s;
          ctx.beginPath();
          ctx.arc(fx.x, fx.y, rr, a0, a0 + 2.2);
          ctx.stroke();
        }
      } else if (fx.kind === "beam") {
        const w = (fx.width || 80) * (0.6 + p * 0.7);
        const grad = ctx.createLinearGradient(fx.x - w * 0.5, 0, fx.x + w * 0.5, 0);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, fx.color);
        grad.addColorStop(1, "transparent");
        ctx.globalAlpha = p;
        ctx.fillStyle = grad;
        ctx.fillRect(fx.x - w * 0.5, 0, w, GROUND_Y + 12);
        ctx.globalAlpha = p * 0.85;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(fx.x - w * 0.12, 0, w * 0.24, GROUND_Y + 12);
      } else if (fx.kind === "burst") {
        ctx.globalAlpha = p;
        ctx.strokeStyle = fx.color;
        ctx.shadowColor = fx.color;
        ctx.shadowBlur = 12;
        ctx.lineWidth = 3;
        const rays = fx.rays || 10;
        const len = (fx.radius || 300) * (0.8 + (1 - p) * 0.2);
        for (let r = 0; r < rays; r++) {
          const a = (r / rays) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(fx.x + Math.cos(a) * 16, fx.y + Math.sin(a) * 16);
          ctx.lineTo(fx.x + Math.cos(a) * len, fx.y + Math.sin(a) * len);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    for (const arc of world.slashArcs) {
      ctx.save();
      ctx.translate(arc.x, arc.y);
      ctx.scale(arc.facing, 1);
      ctx.globalAlpha = arc.life / arc.maxLife;
      ctx.strokeStyle = arc.color;
      ctx.shadowColor = arc.color;
      ctx.shadowBlur = 14;
      ctx.lineWidth = arc.width || 12;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, arc.radius, arc.startAngle, arc.endAngle);
      ctx.stroke();
      ctx.restore();
    }

    for (const p of world.projectiles) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 12;
      if (p.kind === "shockwave") {
        ctx.beginPath();
        ctx.moveTo(-14, 0);
        ctx.quadraticCurveTo(0, -48, 16, 0);
        ctx.closePath();
        ctx.fill();
      } else if (p.kind === "plasma_arc") {
        ctx.scale(p.vx >= 0 ? 1 : -1, 1);
        ctx.lineWidth = 7;
        ctx.strokeStyle = p.color;
        ctx.beginPath();
        ctx.arc(-8, 0, 28, -0.9, 0.9);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.gravity ? 10 : 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    for (const bolt of world.lightningBolts) {
      ctx.save();
      ctx.globalAlpha = bolt.life / bolt.maxLife;
      ctx.strokeStyle = "#fff59d";
      ctx.shadowColor = "#ffbe3b";
      ctx.shadowBlur = 14;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(bolt.x1, bolt.y1);
      const midX = (bolt.x1 + bolt.x2) * 0.5 + (Math.random() * 24 - 12);
      const midY = (bolt.y1 + bolt.y2) * 0.5 + (Math.random() * 24 - 12);
      ctx.lineTo(midX, midY);
      ctx.lineTo(bolt.x2, bolt.y2);
      ctx.stroke();
      ctx.restore();
    }

    for (const pt of world.particles) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, pt.life / pt.maxLife);
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    for (const ft of world.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life * 1.4);
      ctx.fillStyle = ft.color;
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = 4;
      ctx.font = "900 " + Math.round(18 * ft.scale) + "px Segoe UI, sans-serif";
      ctx.textAlign = "center";
      ctx.strokeText(ft.text, ft.x, ft.y);
      ctx.fillText(ft.text, ft.x, ft.y);
      ctx.restore();
    }
  }

  function renderWeaponPreviewCanvas(canvas, tierDef, time) {
    if (!canvas || !tierDef) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, 8, w * 0.5, h * 0.5, w * 0.45);
    grad.addColorStop(0, tierDef.glowColor + "40");
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.translate(w * 0.36, h * 0.54 + Math.sin(time * 2.5) * 3);
    ctx.rotate(-0.18 + Math.sin(time * 1.6) * 0.04);
    ctx.scale(1.65, 1.65);
    drawWeaponShape(ctx, tierDef.tier, tierDef.glowColor);
    ctx.restore();
  }

  function renderWardrobePreview(canvas, appearance, tierDef, time) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#101a33");
    bg.addColorStop(1, "#070b15");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    const isDev = Boolean(appearance && appearance.devFullset);
    const glowColor = isDev ? "#8cf6ff" : (tierDef && tierDef.glowColor) || "#38e8ff";
    const grad = ctx.createRadialGradient(w * 0.5, h * 0.52, 12, w * 0.5, h * 0.52, w * 0.62);
    grad.addColorStop(0, glowColor + "44");
    grad.addColorStop(1, "transparent");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    const baseY = h - 56;
    ctx.fillStyle = "rgba(140,246,255,0.10)";
    ctx.beginPath();
    ctx.ellipse(w * 0.5, baseY + 8, 96, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(140,246,255,0.28)";
    ctx.lineWidth = 1.6;
    ctx.stroke();

    if (isDev) {
      for (let i = 0; i < 7; i++) {
        const a = time * 1.8 + i * (Math.PI * 2 / 7);
        const rr = 78 + Math.sin(time * 2 + i) * 8;
        ctx.fillStyle = i % 2 ? "#ffe066" : "#8cf6ff";
        ctx.beginPath();
        ctx.arc(w * 0.5 + Math.cos(a) * rr, h * 0.48 + Math.sin(a) * 40, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    _drawStickFigureBody(
      ctx,
      w * 0.5,
      baseY,
      1,
      isDev ? "#eafcff" : "#f4f7ff",
      tierDef || { tier: 1, glowColor: "#38e8ff" },
      2.55,
      time,
      "idle",
      0,
      0,
      false,
      appearance
    );
  }

  function drawTrainingDummy(ctx, dummy, time) {
    if (!dummy) return;
    const x = dummy.x;
    const y = GROUND_Y;
    const flash = dummy.hitFlash > 0 ? dummy.hitFlash / 0.18 : 0;
    const wobble = Math.sin(time * 9 + (dummy.variant || 0) * 1.7) * (flash > 0 ? 5 : 1.2);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(wobble * 0.012);

    // Base sandbag
    ctx.fillStyle = "#3a2a1e";
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 7, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#5b4530";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -86);
    ctx.stroke();

    const bodyColor = flash > 0 ? "#ffd9a0" : "#b98a58";
    ctx.fillStyle = bodyColor;
    ctx.strokeStyle = "#5b4530";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(-19, -112, 38, 66, 14) : ctx.rect(-19, -112, 38, 66);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#7a5c3c";
    ctx.lineWidth = 3;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-17, -100 + i * 18);
      ctx.lineTo(17, -100 + i * 18);
      ctx.stroke();
    }

    ctx.fillStyle = "#d8b98c";
    ctx.beginPath();
    ctx.arc(0, -120, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#5b4530";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Target ring on chest
    ctx.strokeStyle = "#ff5c7a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, -82, 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#ff5c7a";
    ctx.beginPath();
    ctx.arc(0, -82, 3, 0, Math.PI * 2);
    ctx.fill();

    if (flash > 0) {
      ctx.globalAlpha = Math.min(1, flash);
      ctx.strokeStyle = "#ffe066";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, -80, 24 + flash * 10, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.Renderer = {
    drawWeaponShape,
    drawParallaxBackground,
    drawWeatherLayer,
    drawArenaFloor,
    drawLootDrops,
    drawStageDoor,
    drawStickmanPlayer,
    drawEnemy,
    drawGiantBoss,
    drawVFX,
    renderWeaponPreviewCanvas,
    renderWardrobePreview,
    drawTrainingDummy
  };
})(window);
