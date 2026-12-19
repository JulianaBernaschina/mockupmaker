const presets = {
  libro: [
    { value: "trade", label: "Libro · Trade 15 × 23 cm", width: 1500, height: 2300 },
    { value: "pocket", label: "Libro · Bolsillo 11 × 18 cm", width: 1100, height: 1800 },
    { value: "square", label: "Cuadrado · 21 × 21 cm", width: 2100, height: 2100 },
    { value: "custom", label: "Tamaño personalizado", width: 1500, height: 2300 },
  ],
  revista: [
    { value: "a4", label: "Revista · A4 21 × 29,7 cm", width: 2100, height: 2970 },
    { value: "letter", label: "Revista · Carta 21,6 × 27,9 cm", width: 2160, height: 2790 },
    { value: "square", label: "Revista · Cuadrada 21 × 21 cm", width: 2100, height: 2100 },
    { value: "custom", label: "Tamaño personalizado", width: 2100, height: 2970 },
  ],
  social: [
    { value: "post", label: "Post · Cuadrado 1080 × 1080 px", width: 1080, height: 1080 },
    { value: "portrait", label: "Post · Vertical 1080 × 1350 px", width: 1080, height: 1350 },
    { value: "story", label: "Story · 1080 × 1920 px", width: 1080, height: 1920 },
    { value: "custom", label: "Tamaño personalizado", width: 1080, height: 1080 },
  ],
  web: [
    { value: "desktop", label: "Web · Escritorio 1440 × 900 px", width: 1440, height: 900 },
    { value: "tablet", label: "Web · Tablet 1024 × 1366 px", width: 1024, height: 1366 },
    { value: "mobile", label: "Web · Móvil 390 × 844 px", width: 390, height: 844 },
    { value: "custom", label: "Tamaño personalizado", width: 1440, height: 900 },
  ],
  afiche: [
    { value: "a3", label: "Afiche · A3 29,7 × 42 cm", width: 2970, height: 4200 },
    { value: "a2", label: "Afiche · A2 42 × 59,4 cm", width: 4200, height: 5940 },
    { value: "square", label: "Afiche · Cuadrado 30 × 30 cm", width: 3000, height: 3000 },
    { value: "custom", label: "Tamaño personalizado", width: 2970, height: 4200 },
  ],
  otro: [
    { value: "landscape", label: "Horizontal · 1600 × 900 px", width: 1600, height: 900 },
    { value: "portrait", label: "Vertical · 1200 × 1600 px", width: 1200, height: 1600 },
    { value: "square", label: "Cuadrado · 1200 × 1200 px", width: 1200, height: 1200 },
    { value: "custom", label: "Tamaño personalizado", width: 1200, height: 1600 },
  ],
};

const categoryNames = {
  libro: "Libro",
  revista: "Revista",
  social: "Redes sociales",
  web: "Sitio web",
  afiche: "Afiche",
  otro: "Diseño",
};
const sceneNames = {
  estudio: { label: "ESTUDIO · LUZ SUAVE", colors: ["#e6e5df", "#d9d8d0", "#ceccc2"] },
  escritorio: { label: "ESCRITORIO · TONOS NATURALES", colors: ["#d9cbb8", "#c5b194", "#a68d6e"] },
  calido: { label: "LUZ CÁLIDA · TARDE", colors: ["#ead8c2", "#dbbd9b", "#c99e74"] },
};

const canvas = document.querySelector("#mockup-canvas");
const ctx = canvas.getContext("2d");
const formatSelect = document.querySelector("#format-select");
const widthInput = document.querySelector("#width-input");
const heightInput = document.querySelector("#height-input");
const fileInput = document.querySelector("#artwork-input");
const uploadZone = document.querySelector("#upload-zone");
const uploadTitle = document.querySelector("#upload-title");
const uploadSubtitle = document.querySelector("#upload-subtitle");
const ratioLock = document.querySelector("#ratio-lock");
let category = "libro";
let scene = "estudio";
let artwork = null;
let ratio = Number(widthInput.value) / Number(heightInput.value);
let toastTimer;

function setFormatOptions(nextCategory, initial = false) {
  const options = presets[nextCategory];
  formatSelect.replaceChildren(...options.map((option) => {
    const element = document.createElement("option");
    element.value = option.value;
    element.textContent = option.label;
    return element;
  }));
  const selected = options[0];
  formatSelect.value = selected.value;
  if (!initial) {
    widthInput.value = selected.width;
    heightInput.value = selected.height;
    ratio = selected.width / selected.height;
  }
  updatePreview();
}

function selectedFormat() {
  return presets[category].find((item) => item.value === formatSelect.value) || presets[category][0];
}

function setDimensions(width, height) {
  const safeWidth = Math.max(1, Math.min(5000, Math.round(Number(width) || 1)));
  const safeHeight = Math.max(1, Math.min(5000, Math.round(Number(height) || 1)));
  widthInput.value = safeWidth;
  heightInput.value = safeHeight;
  ratio = safeWidth / safeHeight;
  if (formatSelect.value !== "custom") formatSelect.value = "custom";
}

function roundedRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function fillArtwork(context, image, x, y, width, height, radius = 0) {
  context.save();
  if (radius) {
    roundedRect(context, x, y, width, height, radius);
    context.clip();
  }
  if (image) {
    const scale = Math.max(width / image.width, height / image.height);
    const sourceWidth = width / scale;
    const sourceHeight = height / scale;
    const sourceX = (image.width - sourceWidth) / 2;
    const sourceY = (image.height - sourceHeight) / 2;
    context.drawImage(image, sourceX, sourceY, sourceWidth, sourceHeight, x, y, width, height);
  } else {
    drawPlaceholder(context, x, y, width, height);
  }
  context.restore();
}

function drawPlaceholder(context, x, y, width, height) {
  const gradient = context.createLinearGradient(x, y, x + width, y + height);
  gradient.addColorStop(0, "#a9b881");
  gradient.addColorStop(1, "#596d4e");
  context.fillStyle = gradient;
  context.fillRect(x, y, width, height);
  context.fillStyle = "#f4f0e5";
  context.font = `500 ${Math.max(14, width * .085)}px Georgia, serif`;
  context.fillText("una idea", x + width * .12, y + height * .38);
  context.fillText("en forma.", x + width * .12, y + height * .52);
  context.fillStyle = "rgba(255,255,255,.62)";
  context.fillRect(x + width * .12, y + height * .62, width * .27, Math.max(2, width * .008));
  context.font = `500 ${Math.max(7, width * .025)}px sans-serif`;
  context.fillText("FORMA STUDIO", x + width * .12, y + height * .71);
}

function drawBook(context, isMagazine = false) {
  const w = isMagazine ? 315 : 300;
  const h = Math.min(440, Math.max(320, w * (Number(heightInput.value) / Number(widthInput.value))));
  const x = 600 - w / 2;
  const y = 400 - h / 2 + 5;
  context.save();
  context.translate(600, 400);
  context.rotate(-.085);
  context.translate(-600, -400);
  context.shadowColor = "rgba(35,31,24,.25)";
  context.shadowBlur = 34;
  context.shadowOffsetX = 12;
  context.shadowOffsetY = 24;
  context.fillStyle = "#fbfaf6";
  roundedRect(context, x - 11, y + 3, w + 14, h + 8, 3);
  context.fill();
  context.shadowColor = "transparent";
  context.fillStyle = isMagazine ? "#f4f0e7" : "#c2b9a5";
  context.beginPath();
  context.moveTo(x - 10, y + 4);
  context.lineTo(x + 4, y);
  context.lineTo(x + 4, y + h);
  context.lineTo(x - 10, y + h + 4);
  context.closePath();
  context.fill();
  context.fillStyle = "rgba(24,22,18,.14)";
  context.fillRect(x + 7, y, 3, h);
  fillArtwork(context, artwork, x + 7, y, w, h);
  const sheen = context.createLinearGradient(x, y, x + w, y + h);
  sheen.addColorStop(0, "rgba(255,255,255,.19)");
  sheen.addColorStop(.3, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(20,18,14,.08)");
  context.fillStyle = sheen;
  context.fillRect(x + 7, y, w, h);
  context.restore();
}

function drawPoster(context) {
  const w = Math.min(320, Math.max(230, 420 * ratio));
  const h = Math.min(480, Math.max(300, w / ratio));
  const x = (1200 - w) / 2;
  const y = (800 - h) / 2 + 5;
  context.save();
  context.translate(600, 400);
  context.rotate(-.04);
  context.translate(-600, -400);
  context.shadowColor = "rgba(35,31,24,.23)";
  context.shadowBlur = 28;
  context.shadowOffsetY = 20;
  context.fillStyle = "#fff";
  context.fillRect(x - 7, y - 7, w + 14, h + 14);
  context.shadowColor = "transparent";
  fillArtwork(context, artwork, x, y, w, h);
  context.restore();
}

function drawPhone(context) {
  const phoneW = 248;
  const phoneH = 500;
  const x = (1200 - phoneW) / 2;
  const y = (800 - phoneH) / 2 + 4;
  context.save();
  context.shadowColor = "rgba(27,25,22,.29)";
  context.shadowBlur = 39;
  context.shadowOffsetY = 23;
  roundedRect(context, x, y, phoneW, phoneH, 34);
  context.fillStyle = "#252623";
  context.fill();
  context.shadowColor = "transparent";
  roundedRect(context, x + 8, y + 8, phoneW - 16, phoneH - 16, 28);
  context.fillStyle = "#f7f6f2";
  context.fill();
  const screenX = x + 15;
  const screenY = y + 28;
  const screenW = phoneW - 30;
  const screenH = phoneH - 50;
  fillArtwork(context, artwork, screenX, screenY, screenW, screenH, 17);
  roundedRect(context, 575, y + 12, 50, 8, 5);
  context.fillStyle = "#292a27";
  context.fill();
  context.restore();
}

function drawLaptop(context) {
  const screenW = 550;
  const screenH = 354;
  const x = (1200 - screenW) / 2;
  const y = 175;
  context.save();
  context.shadowColor = "rgba(28,26,22,.27)";
  context.shadowBlur = 35;
  context.shadowOffsetY = 23;
  roundedRect(context, x, y, screenW, screenH, 14);
  context.fillStyle = "#252724";
  context.fill();
  context.shadowColor = "transparent";
  roundedRect(context, x + 10, y + 10, screenW - 20, screenH - 20, 7);
  context.fillStyle = "#f7f7f4";
  context.fill();
  fillArtwork(context, artwork, x + 16, y + 16, screenW - 32, screenH - 32, 3);
  context.beginPath();
  context.moveTo(x - 36, y + screenH);
  context.lineTo(x + screenW + 36, y + screenH);
  context.lineTo(x + screenW + 6, y + screenH + 31);
  context.quadraticCurveTo(x + screenW, y + screenH + 38, x + screenW - 12, y + screenH + 38);
  context.lineTo(x + 12, y + screenH + 38);
  context.quadraticCurveTo(x, y + screenH + 38, x - 6, y + screenH + 31);
  context.closePath();
  context.fillStyle = "#c9c9c2";
  context.fill();
  context.fillStyle = "rgba(40,40,36,.22)";
  context.beginPath();
  context.moveTo(x + 205, y + screenH + 2);
  context.lineTo(x + 345, y + screenH + 2);
  context.lineTo(x + 325, y + screenH + 7);
  context.lineTo(x + 225, y + screenH + 7);
  context.fill();
  context.restore();
}

function drawGeneric(context) {
  const w = Math.min(340, Math.max(240, 430 * ratio));
  const h = Math.min(450, Math.max(280, w / ratio));
  const x = (1200 - w) / 2;
  const y = (800 - h) / 2;
  context.save();
  context.translate(600, 400);
  context.rotate(-.055);
  context.translate(-600, -400);
  context.shadowColor = "rgba(35,31,24,.25)";
  context.shadowBlur = 30;
  context.shadowOffsetY = 20;
  roundedRect(context, x - 8, y - 8, w + 16, h + 16, 5);
  context.fillStyle = "#fff";
  context.fill();
  context.shadowColor = "transparent";
  fillArtwork(context, artwork, x, y, w, h);
  context.restore();
}

function drawBackground(context) {
  const palette = sceneNames[scene].colors;
  const background = context.createLinearGradient(0, 0, 1200, 800);
  background.addColorStop(0, palette[0]);
  background.addColorStop(1, palette[1]);
  context.fillStyle = background;
  context.fillRect(0, 0, 1200, 800);

  const light = context.createRadialGradient(320, 190, 20, 400, 290, 760);
  light.addColorStop(0, "rgba(255,255,255,.58)");
  light.addColorStop(1, "rgba(255,255,255,0)");
  context.fillStyle = light;
  context.fillRect(0, 0, 1200, 800);

  if (scene === "estudio") {
    context.fillStyle = "rgba(255,255,255,.21)";
    context.beginPath();
    context.moveTo(820, 0);
    context.lineTo(1200, 0);
    context.lineTo(1200, 800);
    context.lineTo(1050, 800);
    context.closePath();
    context.fill();
  } else if (scene === "escritorio") {
    context.strokeStyle = "rgba(91,70,47,.09)";
    context.lineWidth = 2;
    for (let y = 90; y < 800; y += 86) {
      context.beginPath();
      context.moveTo(0, y);
      context.bezierCurveTo(340, y - 8, 850, y + 9, 1200, y - 3);
      context.stroke();
    }
    context.fillStyle = "rgba(255,255,255,.13)";
    context.beginPath();
    context.ellipse(180, 160, 95, 155, -.48, 0, Math.PI * 2);
    context.fill();
  } else {
    context.fillStyle = "rgba(255,232,193,.25)";
    context.beginPath();
    context.arc(1030, 150, 128, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = "rgba(255,255,255,.16)";
    context.fillRect(0, 610, 1200, 190);
  }
  const shade = context.createLinearGradient(0, 0, 0, 800);
  shade.addColorStop(0, "rgba(255,255,255,.05)");
  shade.addColorStop(1, "rgba(49,43,33,.08)");
  context.fillStyle = shade;
  context.fillRect(0, 0, 1200, 800);
}

function render() {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(canvas.width / 1200, 0, 0, canvas.height / 800, 0, 0);
  drawBackground(ctx);
  if (category === "libro") drawBook(ctx);
  else if (category === "revista") drawBook(ctx, true);
  else if (category === "afiche") drawPoster(ctx);
  else if (category === "social") drawPhone(ctx);
  else if (category === "web") drawLaptop(ctx);
  else drawGeneric(ctx);
}

function addJpegResolution(bytes, dpi) {
  if (bytes[0] !== 0xff || bytes[1] !== 0xd8) {
    throw new Error("El navegador devolvió una imagen JPEG no válida.");
  }

  for (let offset = 2; offset + 4 < bytes.length;) {
    if (bytes[offset] !== 0xff) break;
    const marker = bytes[offset + 1];
    if (marker === 0xda || marker === 0xd9) break;
    const segmentLength = (bytes[offset + 2] << 8) | bytes[offset + 3];
    if (segmentLength < 2 || offset + 2 + segmentLength > bytes.length) break;

    const isJfif = marker === 0xe0
      && segmentLength >= 16
      && bytes[offset + 4] === 0x4a
      && bytes[offset + 5] === 0x46
      && bytes[offset + 6] === 0x49
      && bytes[offset + 7] === 0x46
      && bytes[offset + 8] === 0;
    if (isJfif) {
      bytes[offset + 11] = 1;
      bytes[offset + 12] = (dpi >> 8) & 0xff;
      bytes[offset + 13] = dpi & 0xff;
      bytes[offset + 14] = (dpi >> 8) & 0xff;
      bytes[offset + 15] = dpi & 0xff;
      return bytes;
    }
    offset += 2 + segmentLength;
  }

  const jfif = new Uint8Array([
    0xff, 0xe0, 0x00, 0x10,
    0x4a, 0x46, 0x49, 0x46, 0x00, 0x01, 0x02, 0x01,
    (dpi >> 8) & 0xff, dpi & 0xff,
    (dpi >> 8) & 0xff, dpi & 0xff,
    0x00, 0x00,
  ]);
  const result = new Uint8Array(bytes.length + jfif.length);
  result.set(bytes.subarray(0, 2), 0);
  result.set(jfif, 2);
  result.set(bytes.subarray(2), 2 + jfif.length);
  return result;
}

function updatePreview() {
  const format = selectedFormat();
  const width = Math.max(1, Number(widthInput.value) || format.width);
  const height = Math.max(1, Number(heightInput.value) || format.height);
  ratio = width / height;
  document.querySelector("#preview-label").textContent = `${categoryNames[category]} · ${format.value === "custom" ? "PERSONALIZADO" : format.value.toUpperCase()}`;
  document.querySelector("#preview-size").textContent = `${width} × ${height} px`;
  document.querySelector("#scene-caption").textContent = sceneNames[scene].label;
  document.querySelector("#summary-text").textContent = `${categoryNames[category]} en formato ${format.value === "custom" ? "personalizado" : format.value}`;
  render();
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2600);
}

function loadArtwork(file) {
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    showToast("Elige una imagen PNG, JPG o WEBP.");
    return;
  }
  const image = new Image();
  image.onload = () => {
    artwork = image;
    uploadTitle.textContent = file.name;
    uploadSubtitle.textContent = `${image.naturalWidth} × ${image.naturalHeight} px · Cambiar archivo`;
    updatePreview();
  };
  image.onerror = () => showToast("No se pudo abrir esta imagen. Prueba con otro archivo.");
  image.src = URL.createObjectURL(file);
}

document.querySelectorAll(".category-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".category-button.selected")?.classList.remove("selected");
    button.classList.add("selected");
    category = button.dataset.category;
    setFormatOptions(category);
  });
});

document.querySelectorAll(".scene-option").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".scene-option.selected")?.classList.remove("selected");
    button.classList.add("selected");
    scene = button.dataset.scene;
    updatePreview();
  });
});

formatSelect.addEventListener("change", () => {
  const format = selectedFormat();
  if (format.value !== "custom") {
    widthInput.value = format.width;
    heightInput.value = format.height;
    ratio = format.width / format.height;
  }
  updatePreview();
});

widthInput.addEventListener("input", () => {
  const width = Number(widthInput.value);
  if (ratioLock.getAttribute("aria-pressed") === "true" && width > 0) {
    heightInput.value = Math.max(1, Math.round(width / ratio));
  }
  if (formatSelect.value !== "custom") formatSelect.value = "custom";
  updatePreview();
});
heightInput.addEventListener("input", () => {
  const height = Number(heightInput.value);
  if (ratioLock.getAttribute("aria-pressed") === "true" && height > 0) {
    widthInput.value = Math.max(1, Math.round(height * ratio));
  }
  if (formatSelect.value !== "custom") formatSelect.value = "custom";
  updatePreview();
});

ratioLock.addEventListener("click", () => {
  const locked = ratioLock.getAttribute("aria-pressed") === "true";
  ratioLock.setAttribute("aria-pressed", String(!locked));
  ratioLock.setAttribute("aria-label", locked ? "Proporción desbloqueada" : "Proporción bloqueada");
});

fileInput.addEventListener("change", () => loadArtwork(fileInput.files?.[0]));
uploadZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  uploadZone.classList.add("dragging");
});
uploadZone.addEventListener("dragleave", () => uploadZone.classList.remove("dragging"));
uploadZone.addEventListener("drop", (event) => {
  event.preventDefault();
  uploadZone.classList.remove("dragging");
  loadArtwork(event.dataTransfer?.files?.[0]);
});

document.querySelector("#generate-button").addEventListener("click", () => {
  updatePreview();
  showToast(artwork ? "Mockup actualizado con tu diseño." : "Vista de muestra lista. Sube tu diseño para personalizarla.");
});

document.querySelector("#download-button").addEventListener("click", () => {
  canvas.toBlob(async (blob) => {
    if (!blob) {
      showToast("No se pudo exportar la imagen.");
      return;
    }
    try {
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const jpeg = addJpegResolution(bytes, 300);
      const output = new Blob([jpeg], { type: "image/jpeg" });
      const url = URL.createObjectURL(output);
      const link = document.createElement("a");
      link.download = `forma-mockup-${category}-300ppi.jpg`;
      link.href = url;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast("JPG de alta calidad descargado · 300 ppp.");
    } catch (error) {
      console.error("No se pudo exportar el mockup como JPEG:", error);
      showToast("No se pudo exportar el JPG. Inténtalo de nuevo.");
    }
  }, "image/jpeg", 0.96);
});

document.querySelector("#change-scene-button").addEventListener("click", () => {
  const scenes = ["estudio", "escritorio", "calido"];
  const next = scenes[(scenes.indexOf(scene) + 1) % scenes.length];
  document.querySelector(`.scene-option[data-scene="${next}"]`).click();
});

setFormatOptions(category, true);
