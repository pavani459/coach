const menuIcon = document.getElementById("menu-icon");
const navLinks = document.getElementById("nav-links");
const pagesDropdown = document.getElementById("pages-dropdown");
const dropdownMenu = document.getElementById("dropdown-menu");

menuIcon.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

if (pagesDropdown) {
  pagesDropdown.addEventListener("click", (e) => {
    e.preventDefault();
    dropdownMenu.style.display = dropdownMenu.style.display === "block" ? "none" : "block";
  });
}

// Close dropdown when clicking outside
document.addEventListener("click", (e) => {
  if (!e.target.closest('.dropdown')) {
    if (dropdownMenu) {
      dropdownMenu.style.display = "none";
    }
  }
});