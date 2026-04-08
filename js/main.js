function updateNavbar() {
  const nav = document.getElementById("navbar");
  if (!nav) return;

  if (window.scrollY > 50) {
    nav.classList.remove("nav-over-hero");
    nav.classList.add("glass-nav", "scrolled-nav");
    nav.classList.remove("pt-8", "pb-8");
    nav.classList.add("pt-4", "pb-4");
  } else {
    nav.classList.add("nav-over-hero");
    nav.classList.remove("glass-nav", "scrolled-nav");
    nav.classList.remove("pt-4", "pb-4");
    nav.classList.add("pt-8", "pb-8");
  }
}

window.addEventListener("scroll", updateNavbar);
updateNavbar();
