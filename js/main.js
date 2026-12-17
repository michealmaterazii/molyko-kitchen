// Molyko Kitchen: small interactions. No libraries.
{
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Phone menu
  const btn = document.querySelector(".menu-btn");
  const word = document.querySelector(".menu-btn__word");
  const sheet = document.getElementById("sheet");

  const setMenu = (open) => {
    root.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", String(open));
    word.textContent = open ? "Close" : "Menu";
    document.body.style.overflow = open ? "hidden" : "";
  };
  btn.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
  sheet.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  if (!calm && mouse) {
    // The photo drifts a little against the mouse
    const hero = document.querySelector(".hero");
    const media = document.querySelector(".hero__media");
    hero.addEventListener("mousemove", (e) => {
      const x = (e.clientX / innerWidth - 0.5) * -16;
      const y = (e.clientY / innerHeight - 0.5) * -10;
      media.style.transform = `translate(${x}px, ${y}px)`;
    });

    // The order button leans toward the pointer
    document.querySelectorAll(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        el.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.2}px ${(e.clientY - r.top - r.height / 2) * 0.3}px`;
      });
      el.addEventListener("mouseleave", () => { el.style.translate = ""; });
    });
  }
}
