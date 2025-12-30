// ================= FILTER VALUES =================
let brightness = 100;
let contrast = 100;
let saturationValue = 100;

// ================= APPLY FILTERS =================
function applyFilters() {
  const pic = document.getElementById("pic");
  pic.style.filter = `
    brightness(${brightness}%)
    contrast(${contrast}%)
    saturate(${saturationValue}%)
  `;
}

// ================= RANGE FUNCTIONS =================
function bright() {
  brightness = document.getElementById("one").value;
  applyFilters();
}

function contrass() {
  contrast = document.getElementById("two").value;
  applyFilters();
}

function saturation() {
  saturationValue = document.getElementById("three").value;
  applyFilters();
}

// ================= ELEMENTS =================
const pic = document.getElementById("pic");
const uploadBtn = document.getElementById("upload");
const saveBtn = document.getElementById("save");
const fileInput = document.getElementById("fileInput");

// ================= UPLOAD IMAGE =================
uploadBtn.addEventListener("click", () => {
  fileInput.click();
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    showToast("Please select an image file");
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    pic.src = reader.result;
  };
  reader.readAsDataURL(file);
});

// ================= SAVE IMAGE =================
saveBtn.addEventListener("click", () => {
  // Internet wali default image save na ho
  if (pic.src.startsWith("http")) {
    showToast("Please upload an image first");
    return;
  }

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = pic.naturalWidth;
  canvas.height = pic.naturalHeight;

  ctx.filter = `
    brightness(${brightness}%)
    contrast(${contrast}%)
    saturate(${saturationValue}%)
  `;

  ctx.drawImage(pic, 0, 0, canvas.width, canvas.height);

  const link = document.createElement("a");
  link.download = "edited-image.png";
  link.href = canvas.toDataURL("image/png");
  link.click();

  showToast("Image saved successfully ✔");
});

// ================= TOAST ALERT =================
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// function bright() {
//   let x = document.getElementById("one").value;
//   let pic = document.getElementById("pic");
//   pic.style.filter = "brightness(" + x + "%)";
// }

// function contrass() {
//   let y = document.getElementById("two").value;
//   let pic = document.getElementById("pic");
//   pic.style.filter = "contrast(" + y + "%)";
// }

// function saturation() {
//   let z = document.getElementById("three").value;
//   let pic = document.getElementById("pic");
//   pic.style.filter = "saturate(" + z + "%)";
// }
