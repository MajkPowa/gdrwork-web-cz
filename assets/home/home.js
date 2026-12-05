(() => {
  const home = document.querySelector(".gdr-home");
  if (!home) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const hero = home.querySelector(".gh-hero-film");
  function updateHero() {
    if (reduced.matches || document.hidden) {
      hero.pause();
      return;
    }
    if (!hero.hasAttribute("src")) hero.src = hero.dataset.videoSrc;
    hero.play().catch(() => {});
  }
  updateHero();
  reduced.addEventListener("change", updateHero);
  document.addEventListener("visibilitychange", updateHero);

  const gallery = home.querySelector(".gh-gallery-track");
  const previous = home.querySelector(".gh-prev");
  const next = home.querySelector(".gh-next");
  const items = [...gallery.querySelectorAll("figure a")];
  function updateArrows() {
    previous.hidden = gallery.scrollLeft <= 2;
    next.hidden = gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 2;
  }
  function scrollPhoto(direction) {
    const gap = parseFloat(getComputedStyle(gallery).columnGap) || 0;
    gallery.scrollBy({
      left: direction * (items[0].getBoundingClientRect().width + gap),
      behavior: reduced.matches ? "auto" : "smooth"
    });
  }
  previous.addEventListener("click", () => scrollPhoto(-1));
  next.addEventListener("click", () => scrollPhoto(1));
  gallery.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);
  updateArrows();

  const dialog = home.querySelector(".gh-lightbox");
  const fullImage = dialog.querySelector("img");
  const caption = dialog.querySelector("figcaption");
  let activePhoto = 0;
  let opener;
  function showPhoto(index) {
    activePhoto = (index + items.length) % items.length;
    const thumbnail = items[activePhoto].querySelector("img");
    fullImage.src = items[activePhoto].href;
    fullImage.alt = thumbnail.alt;
    caption.textContent = thumbnail.alt + " · " + (activePhoto + 1) + " / " + items.length;
  }
  items.forEach((item, index) => {
    item.addEventListener("click", event => {
      if (!dialog.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = item;
      showPhoto(index);
      dialog.showModal();
      dialog.querySelector(".gh-lightbox-close").focus();
    });
  });
  dialog.querySelector(".gh-lightbox-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".gh-lightbox-prev").addEventListener("click", () => showPhoto(activePhoto - 1));
  dialog.querySelector(".gh-lightbox-next").addEventListener("click", () => showPhoto(activePhoto + 1));
  dialog.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      showPhoto(activePhoto + (event.key === "ArrowRight" ? 1 : -1));
    }
  });
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => opener?.focus({ preventScroll: true }));

  const story = home.querySelector(".gh-story-media video");
  const play = home.querySelector(".gh-story-play");
  story.controls = false;
  play.hidden = false;
  play.addEventListener("click", () => {
    story.controls = true;
    play.hidden = true;
    story.play().catch(() => { play.hidden = false; });
  });
  story.addEventListener("ended", () => {
    story.controls = false;
    play.hidden = false;
  });
})();
