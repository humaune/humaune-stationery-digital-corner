(() => {
  const button = document.getElementById("menu-btn");
  const menu = document.getElementById("site-menu");

  if (button && menu) {
    const setMenu = (isOpen) => {
      menu.classList.toggle("open", isOpen);
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন");
    };

    button.addEventListener("click", () => {
      setMenu(button.getAttribute("aria-expanded") !== "true");
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });

    document.addEventListener("click", (event) => {
      if (!menu.contains(event.target) && !button.contains(event.target)) setMenu(false);
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Intl.NumberFormat("bn-BD").format(new Date().getFullYear());
})();
