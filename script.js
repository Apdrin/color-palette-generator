const generateBtn = document.getElementById("generate-btn");
const paletteContainer = document.querySelector(".palette-container");

// const colors = [];
// Add after your existing variables
let palette = [];

function initPalette() {
  palette = [];

  for (let i = 0; i < 5; i++) {
    palette.push({
      value: generateRandomColors(),
      locked: false,
    });
  }

  updatePaletteDisplay();
}

function generatePalette() {
  palette.forEach((item) => {
    if (!item.locked) {
      item.value = generateRandomColors();
    }
  });

  updatePaletteDisplay();
}

function toggleLock(index, colorBox) {
  palette[index].locked = !palette[index].locked;

  const lockBtn = colorBox.querySelector(".lock-btn");
  if (palette[index].locked) {
    lockBtn.classList.remove("fa-unlock");
    lockBtn.classList.add("fa-lock");
    lockBtn.style.color = "#e74c3c"; // red when locked
  } else {
    lockBtn.classList.remove("fa-lock");
    lockBtn.classList.add("fa-unlock");
    lockBtn.style.color = ""; // reset color
  }
  updatePaletteDisplay();
}

function generateRandomColors() {
  const letters = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }

  return color;
}

function updatePaletteDisplay() {
  const colorBoxes = document.querySelectorAll(".color-box");

  colorBoxes.forEach((box, index) => {
    const item = palette[index];

    const colorDiv = box.querySelector(".color");
    const hexValue = box.querySelector(".hex-value");

    colorDiv.style.backgroundColor = item.value;
    hexValue.textContent = item.value;
  });
}

function handlePaletteClick(e) {
  if (e.target.classList.contains("copy-btn")) {
    const hexValue = e.target.previousElementSibling.textContent;

    navigator.clipboard
      .writeText(hexValue)
      .then(() => showCopySuccess(e.target))
      .catch((err) => console.log(err));
  } else if (e.target.classList.contains("color")) {
    const hexValue =
      e.target.nextElementSibling.querySelector(".hex-value").textContent;

    navigator.clipboard
      .writeText(hexValue)
      .then(() =>
        showCopySuccess(e.target.nextElementSibling.querySelector(".copy-btn")),
      )
      .catch((err) => console.log(err));
  } else if (e.target.classList.contains("lock-btn")) {
    const colorBox = e.target.closest(".color-box");
    const index = [...paletteContainer.children].indexOf(colorBox);
    toggleLock(index, colorBox);
  }
}

function showCopySuccess(element) {
  element.classList.remove("far", "fa-copy");
  element.classList.add("fas", "fa-check");

  element.style.color = "#48bbcc";

  setTimeout(() => {
    element.classList.remove("fas", "fa-check");
    element.classList.add("far", "fa-copy");

    element.style.color = "";
  }, 1500);
}

initPalette();

generateBtn.addEventListener("click", generatePalette);
paletteContainer.addEventListener("click", handlePaletteClick);
