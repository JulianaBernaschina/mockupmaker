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

const mockupWorldCategories = {
  libro: "https://www.mockupworld.co/free/category/books/",
  revista: "https://www.mockupworld.co/free/category/paper-books/",
  social: "https://www.mockupworld.co/free/category/iphone/",
  web: "https://www.mockupworld.co/free/category/macbook/",
  afiche: "https://www.mockupworld.co/free/category/posters-pictures/",
  otro: "https://www.mockupworld.co/all-mockups/",
};

const templates = {
  libro: [
    {
      name: "Tapa en mesa de madera",
      src: "assets/templates/book-table.jpg",
      referenceHeight: 1800,
      surface: [[535, 480], [1046, 578], [760, 1253], [150, 1058]],
    },
    {
      name: "Interior editorial",
      src: "assets/templates/open-magazine.jpg",
      referenceHeight: 1800,
      surface: [[250, 660], [510, 620], [603, 1095], [225, 1018]],
    },
  ],
  revista: [
    {
      name: "Revista abierta",
      src: "assets/templates/open-magazine.jpg",
      referenceHeight: 1800,
      surface: [[250, 660], [510, 620], [603, 1095], [225, 1018]],
    },
    {
      name: "Portada en mesa",
      src: "assets/templates/book-table.jpg",
      referenceHeight: 1800,
      surface: [[535, 480], [1046, 578], [760, 1253], [150, 1058]],
    },
  ],
  social: [
    {
      name: "Móvil sobre escritorio",
      src: "assets/templates/phone-desk.jpg",
      referenceHeight: 1200,
      surface: [[622, 170], [862, 295], [554, 902], [255, 785]],
    },
    {
      name: "En mano, luz natural",
      src: "assets/templates/phone-hand.jpg",
      referenceHeight: 900,
      surface: [[378, 200], [625, 267], [756, 670], [535, 731]],
    },
  ],
  web: [
    {
      name: "Laptop en escritorio",
      src: "assets/templates/laptop-desk.jpg",
      referenceHeight: 800,
      surface: [[412, 276], [843, 298], [833, 522], [399, 503]],
    },
    {
      name: "Estudio creativo",
      src: "assets/templates/laptop-workspace.jpg",
      referenceHeight: 800,
      surface: [[377, 276], [827, 302], [816, 516], [382, 502]],
    },
  ],
  afiche: [
    {
      name: "Enmarcado en galería",
      src: "assets/templates/poster-gallery.jpg",
      referenceHeight: 800,
      surface: [[344, 434], [590, 428], [590, 674], [344, 678]],
    },
  ],
  otro: [
    {
      name: "Pieza en galería",
      src: "assets/templates/poster-gallery.jpg",
      referenceHeight: 800,
      surface: [[344, 434], [590, 428], [590, 674], [344, 678]],
    },
    {
      name: "Tapa editorial",
      src: "assets/templates/book-table.jpg",
      referenceHeight: 1800,
      surface: [[535, 480], [1046, 578], [760, 1253], [150, 1058]],
    },
  ],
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
const templateOptions = document.querySelector("#template-options");
const mockupWorldLink = document.querySelector("#mockupworld-link");
const imageCache = new Map();
let category = "libro";
let artwork = null;
let artworkUrl = null;
let currentTemplate = templates.libro[0];
let templateImage = null;
let templateLoadRequest = 0;
let artworkLoadRequest = 0;
let ratio = Number(widthInput.value) / Number(heightInput.value);
let toastTimer;

function createPlaceholder() {
  const placeholder = document.createElement("canvas");
  placeholder.width = 1000;
  placeholder.height = 1500;
  const context = placeholder.getContext("2d");
  const gradient = context.createLinearGradient(0, 0, 900, 1400);
  gradient.addColorStop(0, "#a9b881");
  gradient.addColorStop(1, "#596d4e");
  context.fillStyle = gradient;
  context.fillRect(0, 0, placeholder.width, placeholder.height);
  context.fillStyle = "#f4f0e5";
  context.font = "500 112px Georgia, serif";
  context.fillText("tu diseño", 90, 660);
  context.fillStyle = "rgba(255,255,255,.62)";
  context.fillRect(90, 780, 300, 9);
  context.font = "500 30px sans-serif";
  context.fillText("FORMA STUDIO", 90, 850);
  return placeholder;
}

artwork = createPlaceholder();

function selectedFormat() {
  return presets[category].find((item) => item.value === formatSelect.value) || presets[category][0];
}

function setFormatOptions(nextCategory) {
  const options = presets[nextCategory];
  formatSelect.replaceChildren(...options.map((option) => {
    const element = document.createElement("option");
    element.value = option.value;
    element.textContent = option.label;
    return element;
  }));
  const selected = options[0];
  formatSelect.value = selected.value;
  widthInput.value = selected.width;
  heightInput.value = selected.height;
  ratio = selected.width / selected.height;
  updatePreview();
}

function loadImage(src) {
  if (imageCache.has(src)) return Promise.resolve(imageCache.get(src));
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => {
      imageCache.set(src, image);
      resolve(image);
    };
    image.onerror = () => reject(new Error(`No se pudo cargar la plantilla: ${src}`));
    image.src = src;
  });
}

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function selectTemplate(template, selectedButton) {
  currentTemplate = template;
  templateImage = null;
  const request = ++templateLoadRequest;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  document.querySelector(".template-option.selected")?.classList.remove("selected");
  selectedButton?.classList.add("selected");
  updatePreview();
  document.querySelector("#scene-caption").textContent = template.name.toUpperCase();
  loadImage(template.src)
    .then((image) => {
      if (request !== templateLoadRequest) return;
      templateImage = image;
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      updatePreview();
    })
    .catch((error) => {
      if (request !== templateLoadRequest) return;
      console.error("No se pudo cargar la plantilla fotográfica:", error);
      showToast("No se pudo cargar la plantilla. Recarga la página para volver a intentarlo.");
    });
}

function renderTemplateOptions(nextCategory) {
  templateOptions.replaceChildren();
  templates[nextCategory].forEach((template, index) => {
    const button = document.createElement("button");
    button.className = "template-option";
    button.type = "button";
    button.setAttribute("aria-label", template.name);
    const image = document.createElement("img");
    image.src = template.src;
    image.alt = "";
    image.loading = "lazy";
    const label = document.createElement("span");
    label.textContent = template.name;
    button.append(image, label);
    button.addEventListener("click", () => selectTemplate(template, button));
    templateOptions.append(button);
    if (index === 0) selectTemplate(template, button);
  });
}

function cropToRatio(image, targetRatio) {
  const imageRatio = image.width / image.height;
  if (imageRatio > targetRatio) {
    const width = image.height * targetRatio;
    return { x: (image.width - width) / 2, y: 0, width, height: image.height };
  }
  const height = image.width / targetRatio;
  return { x: 0, y: (image.height - height) / 2, width: image.width, height };
}

function mapTriangle(context, image, source, destination) {
  const [s0, s1, s2] = source;
  const [d0, d1, d2] = destination;
  const denominator = s0.x * (s1.y - s2.y) + s1.x * (s2.y - s0.y) + s2.x * (s0.y - s1.y);
  if (!denominator) return;

  const a = (d0.x * (s1.y - s2.y) + d1.x * (s2.y - s0.y) + d2.x * (s0.y - s1.y)) / denominator;
  const c = (d0.x * (s2.x - s1.x) + d1.x * (s0.x - s2.x) + d2.x * (s1.x - s0.x)) / denominator;
  const e = (d0.x * (s1.x * s2.y - s2.x * s1.y) + d1.x * (s2.x * s0.y - s0.x * s2.y) + d2.x * (s0.x * s1.y - s1.x * s0.y)) / denominator;
  const b = (d0.y * (s1.y - s2.y) + d1.y * (s2.y - s0.y) + d2.y * (s0.y - s1.y)) / denominator;
  const d = (d0.y * (s2.x - s1.x) + d1.y * (s0.x - s2.x) + d2.y * (s1.x - s0.x)) / denominator;
  const f = (d0.y * (s1.x * s2.y - s2.x * s1.y) + d1.y * (s2.x * s0.y - s0.x * s2.y) + d2.y * (s0.x * s1.y - s1.x * s0.y)) / denominator;

  context.save();
  context.beginPath();
  context.moveTo(d0.x, d0.y);
  context.lineTo(d1.x, d1.y);
  context.lineTo(d2.x, d2.y);
  context.closePath();
  context.clip();
  context.transform(a, b, c, d, e, f);
  context.drawImage(image, 0, 0);
  context.restore();
}

function drawArtworkOnSurface(image, template) {
  const scaleX = canvas.width / 1200;
  const scaleY = canvas.height / template.referenceHeight;
  const destination = template.surface.map(([x, y]) => ({ x: x * scaleX, y: y * scaleY }));
  const crop = cropToRatio(image, ratio);
  const source = [
    { x: crop.x, y: crop.y },
    { x: crop.x + crop.width, y: crop.y },
    { x: crop.x + crop.width, y: crop.y + crop.height },
    { x: crop.x, y: crop.y + crop.height },
  ];

  ctx.save();
  ctx.beginPath();
  destination.forEach(({ x, y }, index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.shadowColor = "rgba(0,0,0,.2)";
  ctx.shadowBlur = 20 * scaleX;
  ctx.shadowOffsetY = 5 * scaleY;
  ctx.fillStyle = "rgba(0,0,0,.08)";
  ctx.fill();
  ctx.restore();

  mapTriangle(ctx, image, [source[0], source[1], source[3]], [destination[0], destination[1], destination[3]]);
  mapTriangle(ctx, image, [source[1], source[2], source[3]], [destination[1], destination[2], destination[3]]);

  ctx.save();
  ctx.beginPath();
  destination.forEach(({ x, y }, index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.closePath();
  ctx.clip();
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = 0.12;
  ctx.filter = `blur(${18 * scaleX}px)`;
  ctx.drawImage(templateImage, 0, 0, canvas.width, canvas.height);
  ctx.restore();
}

function render() {
  if (!templateImage) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(templateImage, 0, 0, canvas.width, canvas.height);
  drawArtworkOnSurface(artwork, currentTemplate);
}

function updatePreview() {
  const format = selectedFormat();
  const width = Math.max(1, Number(widthInput.value) || format.width);
  const height = Math.max(1, Number(heightInput.value) || format.height);
  ratio = width / height;
  document.querySelector("#preview-label").textContent = `${categoryNames[category]} · ${format.value === "custom" ? "PERSONALIZADO" : format.value.toUpperCase()}`;
  document.querySelector("#preview-size").textContent = templateImage
    ? `${canvas.width} × ${canvas.height} px · 300 ppp`
    : "Cargando plantilla…";
  document.querySelector("#summary-text").textContent = `${categoryNames[category]} · ${currentTemplate.name.toLowerCase()}`;
  render();
}

function updateMockupWorldLink() {
  mockupWorldLink.href = mockupWorldCategories[category];
  mockupWorldLink.setAttribute("aria-label", `Explorar plantillas de ${categoryNames[category]} en Mockup World`);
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

function loadArtwork(file) {
  if (!file) return;
  if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
    showToast("Elige una imagen PNG, JPG o WEBP.");
    return;
  }
  if (file.size > 25 * 1024 * 1024) {
    showToast("La imagen debe pesar menos de 25 MB.");
    return;
  }

  const request = ++artworkLoadRequest;
  const nextUrl = URL.createObjectURL(file);
  const image = new Image();
  image.onload = () => {
    if (request !== artworkLoadRequest) {
      URL.revokeObjectURL(nextUrl);
      return;
    }
    if (artworkUrl) URL.revokeObjectURL(artworkUrl);
    artworkUrl = nextUrl;
    artwork = image;
    uploadTitle.textContent = file.name;
    uploadSubtitle.textContent = `${image.naturalWidth} × ${image.naturalHeight} px · Mockup actualizado`;
    updatePreview();
    showToast("Tu diseño ya está aplicado a la plantilla.");
  };
  image.onerror = () => {
    URL.revokeObjectURL(nextUrl);
    if (request !== artworkLoadRequest) return;
    showToast("No se pudo abrir esta imagen. Prueba con otro archivo.");
  };
  image.src = nextUrl;
}

document.querySelectorAll(".category-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".category-button.selected")?.classList.remove("selected");
    button.classList.add("selected");
    category = button.dataset.category;
    setFormatOptions(category);
    renderTemplateOptions(category);
    updateMockupWorldLink();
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
  showToast("Mockup fotográfico actualizado.");
});

document.querySelector("#download-button").addEventListener("click", () => {
  if (!templateImage) {
    showToast("Espera a que termine de cargar la plantilla.");
    return;
  }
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

renderTemplateOptions(category);
setFormatOptions(category);
updateMockupWorldLink();
