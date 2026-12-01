(function (global) {
  "use strict";

  const SLOTS = [
    { key: "head", titleEn: "HEAD & HATS", titleId: "KEPALA & TOPI" },
    { key: "top", titleEn: "TOPS & JACKETS", titleId: "ATASAN & JAKET" },
    { key: "pants", titleEn: "PANTS & GREAVES", titleId: "CELANA & PELINDUNG" },
    { key: "accessory", titleEn: "ACCESSORIES", titleId: "AKSESORIS" }
  ];

  const ITEMS = {
    head: [
      { id: "head_none", nameEn: "Bare Head", nameId: "Kepala Polos", price: 0, style: "none", color: "" },
      { id: "head_cap", nameEn: "Street Cap", nameId: "Topi Jalanan", price: 120, style: "cap", color: "#ff5c7a" },
      { id: "head_band", nameEn: "Fighter Headband", nameId: "Ikat Kepala Petarung", price: 140, style: "band", color: "#ffd166" },
      { id: "head_helmet", nameEn: "Riot Helmet", nameId: "Helm Anti-Rusuh", price: 320, style: "helmet", color: "#54a0ff" },
      { id: "head_horns", nameEn: "Colossus Horns", nameId: "Tanduk Kolosus", price: 720, style: "horns", color: "#ff8a5c" },
      { id: "head_halo", nameEn: "Sanctum Halo", nameId: "Halo Suaka", price: 880, style: "halo", color: "#ffe066" },
      { id: "head_dev", nameEn: "Architect Halo", nameId: "Halo Arsitek", price: 0, style: "dev_halo", color: "#8cf6ff", devOnly: true }
    ],
    top: [
      { id: "top_basic", nameEn: "Basic Tee", nameId: "Kaos Basic", price: 0, style: "basic", color: "#dfe8ff" },
      { id: "top_neon", nameEn: "Neon Jacket", nameId: "Jaket Neon", price: 160, style: "jacket", color: "#38e8ff" },
      { id: "top_vest", nameEn: "Riot Vest", nameId: "Rompi Anti-Rusuh", price: 300, style: "vest", color: "#2f6fb3" },
      { id: "top_coat", nameEn: "Wanderer Coat", nameId: "Mantel Pengembara", price: 460, style: "coat", color: "#6b4cff" },
      { id: "top_robe", nameEn: "Sky Robe", nameId: "Jubah Langit", price: 760, style: "robe", color: "#ffe066" },
      { id: "top_dev", nameEn: "Architect Coat", nameId: "Mantel Arsitek", price: 0, style: "dev_coat", color: "#7c4dff", devOnly: true }
    ],
    pants: [
      { id: "pants_basic", nameEn: "Basic Pants", nameId: "Celana Basic", price: 0, style: "basic", color: "#f4f7ff" },
      { id: "pants_cargo", nameEn: "Cargo Pants", nameId: "Celana Cargo", price: 110, style: "cargo", color: "#485460" },
      { id: "pants_greaves", nameEn: "Iron Greaves", nameId: "Pelindung Kaki Besi", price: 260, style: "greaves", color: "#8d99ae" },
      { id: "pants_tabi", nameEn: "Shadow Tabi", nameId: "Tabi Bayangan", price: 380, style: "tabi", color: "#2b2d42" },
      { id: "pants_cyber", nameEn: "Cyber Greaves", nameId: "Greaves Siber", price: 620, style: "cyber", color: "#ff9f1c" },
      { id: "pants_dev", nameEn: "Eden Greaves", nameId: "Greaves Eden", price: 0, style: "dev_greaves", color: "#8cf6ff", devOnly: true }
    ],
    accessory: [
      { id: "acc_scarf", nameEn: "Crimson Scarf", nameId: "Syal Merah", price: 0, style: "scarf", color: "#ff3b5c" },
      { id: "acc_none", nameEn: "No Accessory", nameId: "Tanpa Aksesori", price: 0, style: "none", color: "" },
      { id: "acc_cape", nameEn: "Night Cape", nameId: "Jubah Malam", price: 180, style: "cape", color: "#6b4cff" },
      { id: "acc_shoulders", nameEn: "Guard Pauldrons", nameId: "Pelindung Bahu", price: 240, style: "shoulders", color: "#54a0ff" },
      { id: "acc_katana", nameEn: "Back Katana", nameId: "Katana Punggung", price: 420, style: "back_katana", color: "#38e8ff" },
      { id: "acc_wings", nameEn: "Aether Wings", nameId: "Sayap Aether", price: 800, style: "wings", color: "#c58aff" },
      { id: "acc_dev", nameEn: "Eden Relic Wings", nameId: "Sayap Relik Eden", price: 0, style: "dev_wings", color: "#8cf6ff", devOnly: true }
    ]
  };

  const COLOR_OPTIONS = {
    outfit: [
      { hex: "", nameEn: "Item Default", nameId: "Warna Item", price: 0 },
      { hex: "#38e8ff", nameEn: "Neon Cyan", nameId: "Sian Neon", price: 0 },
      { hex: "#ff5c7a", nameEn: "Cherry", nameId: "Ceri", price: 0 },
      { hex: "#ffd166", nameEn: "Solar Gold", nameId: "Emas Surya", price: 0 },
      { hex: "#34e89e", nameEn: "Mint", nameId: "Mint", price: 40 },
      { hex: "#c58aff", nameEn: "Violet", nameId: "Violet", price: 40 },
      { hex: "#ff9f1c", nameEn: "Ember", nameId: "Bara", price: 40 },
      { hex: "#ff3b5c", nameEn: "Crimson", nameId: "Merah Tua", price: 40 },
      { hex: "#8cf6ff", nameEn: "Frost", nameId: "Embun Beku", price: 60 },
      { hex: "#ffffff", nameEn: "Pure White", nameId: "Putih Murni", price: 60 }
    ],
    accessory: [
      { hex: "", nameEn: "Item Default", nameId: "Warna Item", price: 0 },
      { hex: "#ff3b5c", nameEn: "Scarlet", nameId: "Merah", price: 0 },
      { hex: "#38e8ff", nameEn: "Cyan", nameId: "Sian", price: 0 },
      { hex: "#ffd166", nameEn: "Gold", nameId: "Emas", price: 0 },
      { hex: "#c58aff", nameEn: "Violet", nameId: "Violet", price: 40 },
      { hex: "#34e89e", nameEn: "Mint", nameId: "Mint", price: 40 },
      { hex: "#ff9f1c", nameEn: "Ember", nameId: "Bara", price: 40 },
      { hex: "#ff7ab8", nameEn: "Rose", nameId: "Mawar", price: 40 },
      { hex: "#dfe8ff", nameEn: "Silver", nameId: "Perak", price: 60 }
    ],
    trim: [
      { hex: "", nameEn: "Tier Glow", nameId: "Kilau Tier", price: 0 },
      { hex: "#38e8ff", nameEn: "Cyan", nameId: "Sian", price: 0 },
      { hex: "#ffd166", nameEn: "Gold", nameId: "Emas", price: 0 },
      { hex: "#34e89e", nameEn: "Mint", nameId: "Mint", price: 0 },
      { hex: "#c58aff", nameEn: "Violet", nameId: "Violet", price: 40 },
      { hex: "#ff3b5c", nameEn: "Crimson", nameId: "Merah Tua", price: 40 },
      { hex: "#ffffff", nameEn: "White", nameId: "Putih", price: 60 }
    ]
  };

  const DEFAULT_OWNED = ["head_none", "top_basic", "pants_basic", "acc_scarf", "acc_none"];
  const DEFAULT_EQUIPPED = {
    head: "head_none",
    top: "top_basic",
    pants: "pants_basic",
    accessory: "acc_scarf"
  };

  function defaultOwnedColors() {
    const out = { outfit: [], accessory: [], trim: [] };
    ["outfit", "accessory", "trim"].forEach((cat) => {
      COLOR_OPTIONS[cat].forEach((c) => {
        if (c.price === 0) out[cat].push(c.hex);
      });
    });
    return out;
  }

  function getItem(slot, id) {
    const list = ITEMS[slot] || [];
    return list.find((it) => it.id === id) || list[0];
  }

  function getSlotList(slot, devUnlocked) {
    return (ITEMS[slot] || []).filter((it) => devUnlocked || !it.devOnly);
  }

  function itemName(item) {
    return global.StickmanApp && global.StickmanApp.I18n
      ? global.StickmanApp.I18n.pick(item.nameEn, item.nameId)
      : item.nameEn;
  }

  function allItemIds(includeDev) {
    const out = [];
    Object.keys(ITEMS).forEach((slot) => {
      ITEMS[slot].forEach((it) => {
        if (includeDev || !it.devOnly) out.push(it.id);
      });
    });
    return out;
  }

  function allColorHexes() {
    const out = { outfit: [], accessory: [], trim: [] };
    Object.keys(COLOR_OPTIONS).forEach((cat) => {
      COLOR_OPTIONS[cat].forEach((c) => out[cat].push(c.hex));
    });
    return out;
  }

  function buildAppearance(save) {
    const s = save || {};
    const outfits = s.outfits || {};
    const equipped = Object.assign({}, DEFAULT_EQUIPPED, outfits.equipped || {});
    const colors = Object.assign({ outfit: "", accessory: "", trim: "" }, outfits.colors || {});
    const devTools = Boolean(s.devUnlocked && s.devActive);
    const devActive = Boolean(devTools && s.devFullset);

    let head = getItem("head", equipped.head);
    let top = getItem("top", equipped.top);
    let pants = getItem("pants", equipped.pants);
    let accessory = getItem("accessory", equipped.accessory);

    const sanitize = (item, slot) => {
      if (item.devOnly && !devTools) return getItem(slot, DEFAULT_EQUIPPED[slot]);
      return item;
    };
    head = sanitize(head, "head");
    top = sanitize(top, "top");
    pants = sanitize(pants, "pants");
    accessory = sanitize(accessory, "accessory");

    if (devActive) {
      head = getItem("head", "head_dev");
      top = getItem("top", "top_dev");
      pants = getItem("pants", "pants_dev");
      accessory = getItem("accessory", "acc_dev");
    }

    const topColor = devActive ? "#7c4dff" : (colors.outfit || top.color || "#f4f7ff");
    const pantsColor = devActive ? "#5b2bd6" : (colors.outfit || pants.color || "#dfe8ff");
    const accessoryColor = devActive ? "#8cf6ff" : (colors.accessory || accessory.color || "#ff3b5c");
    const trimColor = devActive ? "#ffe066" : (colors.trim || "");

    return {
      head,
      top,
      pants,
      accessory,
      topColor,
      pantsColor,
      accessoryColor,
      trimColor,
      devFullset: devActive,
      outfitColorChoice: colors.outfit || "",
      accessoryColorChoice: colors.accessory || "",
      trimColorChoice: colors.trim || ""
    };
  }

  global.StickmanApp = global.StickmanApp || {};
  global.StickmanApp.Wardrobe = {
    SLOTS,
    ITEMS,
    COLOR_OPTIONS,
    DEFAULT_OWNED,
    DEFAULT_EQUIPPED,
    defaultOwnedColors,
    getItem,
    getSlotList,
    itemName,
    allItemIds,
    allColorHexes,
    buildAppearance
  };
})(window);
