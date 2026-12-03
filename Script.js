const burger = document.querySelector(".burger");
const menu = document.querySelector(".head-ul");

function setMenu(isOpen) {
  menu.classList.toggle("active", isOpen);
  burger.setAttribute("aria-expanded", isOpen);
}

burger.addEventListener("click", function () {
  setMenu(!menu.classList.contains("active"));
});

menu.addEventListener("click", function (event) {
  if (event.target.closest("a, .close-menu")) {
    setMenu(false);
  }
});