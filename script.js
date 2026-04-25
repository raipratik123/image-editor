const filters = {
  brightness: { value: 100, min: 0, max: 200, unit: "%" },
  contrast: { value: 100, min: 0, max: 200, unit: "%" },
  saturation: { value: 100, min: 0, max: 200, unit: "%" },
  hueRotation: { value: 0, min: 0, max: 360, unit: "deg" },
  blur: { value: 0, min: 0, max: 20, unit: "px" },
  grayscale: { value: 0, min: 0, max: 100, unit: "%" },
  sepia: { value: 0, min: 0, max: 100, unit: "%" },
  opacity: { value: 100, min: 0, max: 100, unit: "%" },
  invert: { value: 0, min: 0, max: 100, unit: "%" },
};

const presets = {
  Normal: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },
  Warm: {
    brightness: 110,
    contrast: 105,
    saturation: 130,
    hueRotation: 10,
    blur: 0,
    grayscale: 0,
    sepia: 20,
    opacity: 100,
    invert: 0,
  },
  Cool: {
    brightness: 105,
    contrast: 105,
    saturation: 115,
    hueRotation: 200,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },
  Vintage: {
    brightness: 105,
    contrast: 90,
    saturation: 80,
    hueRotation: 0,
    blur: 0,
    grayscale: 10,
    sepia: 55,
    opacity: 100,
    invert: 0,
  },
  BlackWhite: {
    brightness: 100,
    contrast: 120,
    saturation: 0,
    hueRotation: 0,
    blur: 0,
    grayscale: 100,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },
  Dramatic: {
    brightness: 95,
    contrast: 150,
    saturation: 120,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 5,
    opacity: 100,
    invert: 0,
  },
  Soft: {
    brightness: 115,
    contrast: 85,
    saturation: 90,
    hueRotation: 0,
    blur: 1,
    grayscale: 0,
    sepia: 10,
    opacity: 100,
    invert: 0,
  },
  Fade: {
    brightness: 110,
    contrast: 80,
    saturation: 70,
    hueRotation: 0,
    blur: 0,
    grayscale: 5,
    sepia: 15,
    opacity: 90,
    invert: 0,
  },
  Neon: {
    brightness: 120,
    contrast: 140,
    saturation: 180,
    hueRotation: 40,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 0,
  },
  Negative: {
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hueRotation: 0,
    blur: 0,
    grayscale: 0,
    sepia: 0,
    opacity: 100,
    invert: 100,
  },
};

const imageCanvas = document.querySelector("#image-canvas");
const imageInput = document.querySelector("#image-input");
const filtersContainer = document.querySelector(".filters");
const presetsContainer = document.querySelector(".presets");
const resetBtn = document.querySelector("#reset-btn");
const downloadBtn = document.querySelector("#download-btn");
const placeholder = document.querySelector(".placeholder");

const canvasCtx = imageCanvas.getContext("2d");

let image = null;

function createFilterElement(name, value, min, max) {
  const div = document.createElement("div");
  div.classList.add("filter");

  const p = document.createElement("p");
  p.innerText = name;

  const input = document.createElement("input");
  input.type = "range";
  input.min = min;
  input.max = max;
  input.value = value;
  input.id = name;

  input.addEventListener("input", () => {
    filters[name].value = input.value;
    applyFilters();
  });

  div.appendChild(p);
  div.appendChild(input);

  return div;
}

Object.keys(filters).forEach((key) => {
  const filterElement = createFilterElement(
    key,
    filters[key].value,
    filters[key].min,
    filters[key].max
  );

  filtersContainer.appendChild(filterElement);
});

Object.keys(presets).forEach((presetName) => {
  const button = document.createElement("button");
  button.classList.add("btn");
  button.innerText = presetName;

  button.addEventListener("click", () => {
    applyPreset(presetName);
  });

  presetsContainer.appendChild(button);
});

imageInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  imageCanvas.style.display="block";
  placeholder.style.display = "none";

  const img = new Image();
  img.src = URL.createObjectURL(file);

  img.onload = () => {
    image = img;

    imageCanvas.width = img.width;
    imageCanvas.height = img.height;

    applyFilters();
  };
});

function applyFilters() {
  if (!image) return;

  canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);

  canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    saturate(${filters.saturation.value}${filters.saturation.unit})
    hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
    blur(${filters.blur.value}${filters.blur.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    invert(${filters.invert.value}${filters.invert.unit})
  `;

  canvasCtx.drawImage(image, 0, 0, imageCanvas.width, imageCanvas.height);
}

function applyPreset(presetName) {
  const preset = presets[presetName];

  Object.keys(preset).forEach((key) => {
    filters[key].value = preset[key];

    const input = document.querySelector(`#${key}`);
    if (input) input.value = preset[key];
  });

  applyFilters();
}

resetBtn.addEventListener("click", () => {
  applyPreset("Normal");
});

downloadBtn.addEventListener("click", () => {
  if (!image) return;

  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = imageCanvas.toDataURL("image/png");
  link.click();
});