(function (global) {
  "use strict";

  class InputManager {
    constructor() {
      this.keys = {};
      this.prevKeys = {};
      this.controlMode = "analog"; // analog | dpad
      this.editingLayout = false;

      // Analog stick state
      this.analogTouchId = null;
      this.analogMouseDown = false;
      this.analogX = 0;
      this.analogY = 0;
      this.prevAnalogJump = false;

      // Button touch states
      this.touchButtons = {
        left: false,
        right: false,
        jump: false,
        attack: false,
        dash: false,
        special: false,
        ultimate: false,
        potion: false,
        apple: false
      };
      this.prevTouchButtons = Object.assign({}, this.touchButtons);
      this.activeTouches = new Map();

      this.elements = {};
      this.onPauseCallback = null;
      this.onBackpackCallback = null;
      this.onLayoutDrag = null;
      this._bound = false;
    }

    setControlMode(mode) {
      this.controlMode = mode === "dpad" ? "dpad" : "analog";
      this.analogX = 0;
      this.analogY = 0;
      this._updateKnobVisual();
    }

    setEditingLayout(editing) {
      this.editingLayout = Boolean(editing);
      this.resetAll();
      if (this.elements.container) {
        this.elements.container.classList.toggle("editing-layout", this.editingLayout);
      }
    }

    bind(elements, onPause, onLayoutDrag, onBackpack) {
      if (this._bound) return;
      this._bound = true;
      this.elements = elements || {};
      this.onPauseCallback = onPause || null;
      this.onLayoutDrag = onLayoutDrag || null;
      this.onBackpackCallback = onBackpack || null;

      global.addEventListener("keydown", (e) => {
        if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
          const activeTag = document.activeElement && document.activeElement.tagName;
          if (activeTag !== "INPUT") e.preventDefault();
        }
        if ((e.code === "Escape" || e.code === "KeyP") && !e.repeat) {
          if (this.onPauseCallback) this.onPauseCallback();
        }
        if (e.code === "KeyB" && !e.repeat) {
          if (this.onBackpackCallback) this.onBackpackCallback();
        }
        this.keys[e.code] = true;
      });

      global.addEventListener("keyup", (e) => {
        this.keys[e.code] = false;
      });

      global.addEventListener("blur", () => this.resetAll());
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) this.resetAll();
      });

      this._bindAnalogAndButtons();
      this._bindLayoutDrag();
    }

    _updateKnobVisual() {
      if (!this.elements.analogKnob || !this.elements.analogPad) return;
      const rect = this.elements.analogPad.getBoundingClientRect();
      const maxShift = (rect.width || 120) * 0.28;
      this.elements.analogKnob.style.transform =
        "translate(" + (this.analogX * maxShift).toFixed(1) + "px, " + (this.analogY * maxShift).toFixed(1) + "px)";
    }

    _updateAnalogFromPoint(clientX, clientY) {
      if (!this.elements.analogPad) return;
      const rect = this.elements.analogPad.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.5;
      const maxR = Math.max(24, rect.width * 0.36);
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.hypot(dx, dy);
      const clamped = Math.min(dist, maxR);
      const scale = dist > 0.001 ? clamped / (dist * maxR) : 0;
      this.analogX = Math.max(-1, Math.min(1, dx * scale));
      this.analogY = Math.max(-1, Math.min(1, dy * scale));
      this._updateKnobVisual();
    }

    _bindAnalogAndButtons() {
      const btnMap = [
        { key: "left", el: this.elements.left },
        { key: "right", el: this.elements.right },
        { key: "jump", el: this.elements.jump },
        { key: "attack", el: this.elements.attack },
        { key: "dash", el: this.elements.dash },
        { key: "special", el: this.elements.special },
        { key: "ultimate", el: this.elements.ultimate },
        { key: "potion", el: this.elements.potion },
        { key: "apple", el: this.elements.apple }
      ];

      const recomputeButtons = () => {
        const next = {
          left: false,
          right: false,
          jump: false,
          attack: false,
          dash: false,
          special: false,
          ultimate: false,
          potion: false,
          apple: false
        };
        for (const action of this.activeTouches.values()) {
          if (action in next) next[action] = true;
        }
        this.touchButtons = next;
        for (const item of btnMap) {
          if (item.el) item.el.classList.toggle("pressed", Boolean(next[item.key]));
        }
      };

      const findActionAtPoint = (clientX, clientY) => {
        for (const item of btnMap) {
          if (!item.el || item.el.offsetParent === null) continue;
          const r = item.el.getBoundingClientRect();
          const pad = 6;
          if (clientX >= r.left - pad && clientX <= r.right + pad && clientY >= r.top - pad && clientY <= r.bottom + pad) {
            return item.key;
          }
        }
        return null;
      };

      const container = this.elements.container;
      if (container) {
        const handleTouch = (e) => {
          if (this.editingLayout) return;
          if (e.target && e.target.closest(".hud-draggable")) {
            e.preventDefault();
          }

          let analogStillActive = false;
          this.activeTouches.clear();

          for (let i = 0; i < e.touches.length; i++) {
            const t = e.touches[i];

            if (this.controlMode === "analog" && this.elements.analogPad) {
              if (this.analogTouchId === t.identifier) {
                this._updateAnalogFromPoint(t.clientX, t.clientY);
                analogStillActive = true;
                continue;
              }
              if (this.analogTouchId === null) {
                const ar = this.elements.analogPad.getBoundingClientRect();
                if (t.clientX >= ar.left - 14 && t.clientX <= ar.right + 14 && t.clientY >= ar.top - 14 && t.clientY <= ar.bottom + 14) {
                  this.analogTouchId = t.identifier;
                  this._updateAnalogFromPoint(t.clientX, t.clientY);
                  analogStillActive = true;
                  continue;
                }
              }
            }

            const action = findActionAtPoint(t.clientX, t.clientY);
            if (action) this.activeTouches.set(t.identifier, action);
          }

          if (!analogStillActive) {
            this.analogTouchId = null;
            this.analogX = 0;
            this.analogY = 0;
            this._updateKnobVisual();
          }
          recomputeButtons();
        };

        container.addEventListener("touchstart", handleTouch, { passive: false });
        container.addEventListener("touchmove", handleTouch, { passive: false });
        container.addEventListener("touchend", handleTouch, { passive: false });
        container.addEventListener("touchcancel", handleTouch, { passive: false });
      }

      // Mouse support for desktop testing of analog & HUD buttons
      if (this.elements.analogPad) {
        this.elements.analogPad.addEventListener("mousedown", (e) => {
          if (this.editingLayout || this.controlMode !== "analog") return;
          e.preventDefault();
          this.analogMouseDown = true;
          this._updateAnalogFromPoint(e.clientX, e.clientY);
        });
        global.addEventListener("mousemove", (e) => {
          if (!this.analogMouseDown || this.editingLayout) return;
          this._updateAnalogFromPoint(e.clientX, e.clientY);
        });
        global.addEventListener("mouseup", () => {
          if (!this.analogMouseDown) return;
          this.analogMouseDown = false;
          this.analogX = 0;
          this.analogY = 0;
          this._updateKnobVisual();
        });
      }

      for (const item of btnMap) {
        if (!item.el) continue;
        item.el.addEventListener("mousedown", (e) => {
          if (this.editingLayout) return;
          e.preventDefault();
          this.activeTouches.set("mouse_" + item.key, item.key);
          recomputeButtons();
        });
        const rel = () => {
          this.activeTouches.delete("mouse_" + item.key);
          recomputeButtons();
        };
        item.el.addEventListener("mouseup", rel);
        item.el.addEventListener("mouseleave", rel);
      }
    }

    _bindLayoutDrag() {
      const container = this.elements.container;
      const stage = this.elements.stageFrame;
      if (!container || !stage) return;

      let dragEl = null;
      let dragId = null;

      const startDrag = (clientX, clientY, target) => {
        if (!this.editingLayout) return false;
        const item = target.closest(".hud-draggable");
        if (!item) return false;
        dragEl = item;
        dragId = item.getAttribute("data-ctrl-id");
        moveDrag(clientX, clientY);
        return true;
      };

      const moveDrag = (clientX, clientY) => {
        if (!dragEl || !dragId) return;
        const sr = stage.getBoundingClientRect();
        if (!sr.width || !sr.height) return;
        const px = Math.max(6, Math.min(94, ((clientX - sr.left) / sr.width) * 100));
        const py = Math.max(18, Math.min(92, ((clientY - sr.top) / sr.height) * 100));
        dragEl.style.left = px.toFixed(1) + "%";
        dragEl.style.top = py.toFixed(1) + "%";
        if (this.onLayoutDrag) this.onLayoutDrag(dragId, px, py);
      };

      const endDrag = () => {
        dragEl = null;
        dragId = null;
      };

      container.addEventListener("mousedown", (e) => {
        if (startDrag(e.clientX, e.clientY, e.target)) e.preventDefault();
      });
      global.addEventListener("mousemove", (e) => {
        if (this.editingLayout && dragEl) moveDrag(e.clientX, e.clientY);
      });
      global.addEventListener("mouseup", endDrag);

      container.addEventListener(
        "touchstart",
        (e) => {
          if (!this.editingLayout || !e.touches.length) return;
          const t = e.touches[0];
          if (startDrag(t.clientX, t.clientY, e.target)) e.preventDefault();
        },
        { passive: false }
      );
      container.addEventListener(
        "touchmove",
        (e) => {
          if (!this.editingLayout || !dragEl || !e.touches.length) return;
          e.preventDefault();
          moveDrag(e.touches[0].clientX, e.touches[0].clientY);
        },
        { passive: false }
      );
      container.addEventListener("touchend", endDrag);
    }

    resetAll() {
      this.keys = {};
      this.prevKeys = {};
      this.analogTouchId = null;
      this.analogMouseDown = false;
      this.analogX = 0;
      this.analogY = 0;
      this.prevAnalogJump = false;
      this.activeTouches.clear();
      for (const k in this.touchButtons) this.touchButtons[k] = false;
      this.prevTouchButtons = Object.assign({}, this.touchButtons);
      this._updateKnobVisual();
    }

    getSnapshot() {
      if (this.editingLayout) {
        return {
          moveX: 0,
          jumpPressed: false,
          downHeld: false,
          attackHeld: false,
          attackPressed: false,
          dashPressed: false,
          specialPressed: false,
          ultimatePressed: false,
          potionPressed: false,
          applePressed: false
        };
      }

      const k = this.keys;
      const pk = this.prevKeys;
      const b = this.touchButtons;
      const pb = this.prevTouchButtons;

      const keyMove = (k.ArrowRight || k.KeyD || b.right ? 1 : 0) - (k.ArrowLeft || k.KeyA || b.left ? 1 : 0);
      const analogActive = this.controlMode === "analog" && Math.abs(this.analogX) > 0.14;
      const moveX = analogActive ? this.analogX : keyMove;

      const keyJump = Boolean(k.ArrowUp || k.KeyW || k.Space || b.jump);
      const prevKeyJump = Boolean(pk.ArrowUp || pk.KeyW || pk.Space || pb.jump);
      const analogJump = this.controlMode === "analog" && this.analogY < -0.52;
      const jumpPressed = (keyJump && !prevKeyJump) || (analogJump && !this.prevAnalogJump);

      const downHeld = Boolean(k.ArrowDown || k.KeyS || (this.controlMode === "analog" && this.analogY > 0.54));

      const attackHeld = Boolean(k.KeyJ || k.KeyZ || b.attack);
      const prevAttackHeld = Boolean(pk.KeyJ || pk.KeyZ || pb.attack);
      const dashHeld = Boolean(k.KeyK || k.KeyX || k.ShiftLeft || k.ShiftRight || b.dash);
      const prevDashHeld = Boolean(pk.KeyK || pk.KeyX || pk.ShiftLeft || pk.ShiftRight || pb.dash);
      const specialHeld = Boolean(k.KeyL || k.KeyC || b.special);
      const prevSpecialHeld = Boolean(pk.KeyL || pk.KeyC || pb.special);
      const ultHeld = Boolean(k.KeyR || b.ultimate);
      const prevUltHeld = Boolean(pk.KeyR || pb.ultimate);
      const potionHeld = Boolean(k.Digit1 || k.KeyQ || b.potion);
      const prevPotionHeld = Boolean(pk.Digit1 || pk.KeyQ || pb.potion);
      const appleHeld = Boolean(k.Digit2 || k.KeyE || b.apple);
      const prevAppleHeld = Boolean(pk.Digit2 || pk.KeyE || pb.apple);

      return {
        moveX,
        jumpPressed,
        downHeld,
        attackHeld,
        attackPressed: attackHeld && !prevAttackHeld,
        dashPressed: dashHeld && !prevDashHeld,
        specialPressed: specialHeld && !prevSpecialHeld,
        ultimatePressed: ultHeld && !prevUltHeld,
        potionPressed: potionHeld && !prevPotionHeld,
        applePressed: appleHeld && !prevAppleHeld
      };
    }

    endFrame() {
      this.prevKeys = Object.assign({}, this.keys);
      this.prevTouchButtons = Object.assign({}, this.touchButtons);
      this.prevAnalogJump = this.controlMode === "analog" && this.analogY < -0.52;
    }
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.Input = new InputManager();
})(window);
