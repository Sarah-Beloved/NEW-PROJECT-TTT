function openModal(imageElement) {
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImg");

  if (!modal || !modalImage) return;

  modal.style.display = "flex";
  modalImage.src = imageElement.src;
  modalImage.alt = imageElement.alt || "Selected image";
}

function closeModal() {
  const modal = document.getElementById("imageModal");
  if (!modal) return;

  modal.style.display = "none";

}

function filterDresses(type) {
  const dresses = document.querySelectorAll('.dress-card');

  dresses.forEach(dress => {
    if (type === 'all' || dress.classList.contains(type)) {
      dress.style.display = 'block';
    } else {
      dress.style.display = 'none';
    }
  });
}

function filterSuits(type) {
  const suits = document.querySelectorAll(".dress-card");

  suits.forEach(suit => {
    if (type === "all" || suit.classList.contains(type)) {
      suit.style.display = "block";
    } else {
      suit.style.display = "none";
    }
  });
}

function filterItems(category) {
  const items = document.querySelectorAll(".dress-card");

  items.forEach(item => {
    if (category === "all") {
      item.style.display = "block";
    } else if (item.classList.contains(category)) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("nav ul");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

