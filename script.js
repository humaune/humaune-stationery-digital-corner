(() => {
  const button = document.getElementById("menu-btn");
  const menu = document.getElementById("site-menu");
  const header = document.getElementById("site-header");
  const navLinks = menu ? Array.from(menu.querySelectorAll("a[href^='#']")) : [];
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const setMenu = (isOpen) => {
    if (!button || !menu) return;
    menu.classList.toggle("open", isOpen);
    button.setAttribute("aria-expanded", String(isOpen));
    button.setAttribute("aria-label", isOpen ? "মেনু বন্ধ করুন" : "মেনু খুলুন");
  };

  if (button && menu) {
    button.addEventListener("click", () => {
      setMenu(button.getAttribute("aria-expanded") !== "true");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenu(false);
    });

    document.addEventListener("click", (event) => {
      if (!menu.contains(event.target) && !button.contains(event.target)) {
        setMenu(false);
      }
    });
  }

  const updateScrollState = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 24);
    }

    if (!sections.length || !navLinks.length) return;
    const scrollPos = window.scrollY + 140;
    let currentId = sections[0].id;

    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute("href").slice(1);
      link.classList.toggle("active", targetId === currentId);
    });
  };

  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (event) => {
      const isNetlifyHost = window.location.protocol.startsWith("http");
      if (!isNetlifyHost) return;

      event.preventDefault();
      const submitBtn = contactForm.querySelector("button[type='submit']");
      const formData = new FormData(contactForm);

      formStatus.classList.remove("error");
      formStatus.textContent = "বার্তা পাঠানো হচ্ছে...";
      if (submitBtn) submitBtn.disabled = true;

      try {
        const body = new URLSearchParams(formData).toString();
        const response = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body
        });

        if (response.ok) {
          formStatus.textContent = "ধন্যবাদ! আপনার বার্তাটি সফলভাবে পাঠানো হয়েছে।";
          contactForm.reset();
        } else {
          formStatus.classList.add("error");
          formStatus.textContent = "বার্তা পাঠাতে সমস্যা হয়েছে। অনুগ্রহ করে ফোন বা WhatsApp-এ যোগাযোগ করুন।";
        }
      } catch {
        formStatus.classList.add("error");
        formStatus.textContent = "নেটওয়ার্ক সংযোগ যাচাই করুন অথবা সরাসরি WhatsApp-এ বার্তা পাঠান।";
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Intl.NumberFormat("bn-BD").format(new Date().getFullYear());
  }
})();