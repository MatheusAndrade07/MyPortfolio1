const cover = document.querySelector(".masthead");
const pointerMotion = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

function positionGlow(event) {
  const bounds = cover.getBoundingClientRect();
  cover.style.setProperty("--pointer-x", (event.clientX - bounds.left) + "px");
  cover.style.setProperty("--pointer-y", (event.clientY - bounds.top) + "px");
}

function syncPointerMotion() {
  if (pointerMotion.matches) {
    cover.addEventListener("pointermove", positionGlow);
  } else {
    cover.removeEventListener("pointermove", positionGlow);
  }
}

pointerMotion.addEventListener("change", syncPointerMotion);
syncPointerMotion();
