(() => {
  const grid = document.getElementById("galleryGrid");
  const lightbox = document.getElementById("galleryLightbox");
  if (!grid || !lightbox) return;

  const cards = [...grid.querySelectorAll(".gallery-card")];
  const filters = [...document.querySelectorAll(".gallery-filter")];
  const img = document.getElementById("galleryLightboxImg");
  const titleEl = document.getElementById("galleryLightboxTitle");
  const subEl = document.getElementById("galleryLightboxSub");
  const countEl = document.getElementById("galleryLightboxCount");
  const closeBtn = document.getElementById("galleryLightboxClose");
  const prevBtn = document.getElementById("galleryLightboxPrev");
  const nextBtn = document.getElementById("galleryLightboxNext");
  let visible = cards;
  let index = 0;
  let trigger = null;

  function setFilter(name) {
    filters.forEach((btn) => btn.setAttribute("aria-pressed", String(btn.dataset.filter === name)));
    visible = cards.filter((card) => name === "all" || card.dataset.group === name);
    cards.forEach((card) => {
      card.hidden = !visible.includes(card);
    });
    const filtered = name !== "all";
    grid.classList.toggle("is-filtered", filtered);
    grid.dataset.count = String(visible.length);
  }

  function show(i) {
    if (!visible.length) return;
    index = (i + visible.length) % visible.length;
    const card = visible[index];
    img.src = card.dataset.full;
    img.alt = card.dataset.title;
    titleEl.textContent = card.dataset.title;
    subEl.textContent = card.dataset.subtitle;
    countEl.textContent = `${index + 1} / ${visible.length}`;
  }

  function openAt(card) {
    const i = visible.indexOf(card);
    if (i < 0) return;
    trigger = card;
    show(i);
    if (!lightbox.open) lightbox.showModal();
    document.body.classList.add("gallery-open");
  }

  function close() {
    if (lightbox.open) lightbox.close();
  }

  filters.forEach((btn) => btn.addEventListener("click", () => setFilter(btn.dataset.filter)));
  cards.forEach((card) => card.addEventListener("click", () => openAt(card)));
  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", () => show(index - 1));
  nextBtn.addEventListener("click", () => show(index + 1));
  lightbox.addEventListener("close", () => {
    document.body.classList.remove("gallery-open");
    if (trigger) trigger.focus();
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });
  document.addEventListener("keydown", (event) => {
    if (!lightbox.open) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });

  setFilter("all");
})();
