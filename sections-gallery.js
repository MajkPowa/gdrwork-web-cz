(() => {
  const galleries = document.querySelectorAll(".gdr-project-gallery, .gdr-featured-projects .gdr-reference-grid");
  const dialog = document.querySelector(".gdr-gallery-dialog");
  if (!galleries.length || !dialog || typeof dialog.showModal !== "function") return;

  let photos = [];
  const image = dialog.querySelector("img");
  const position = dialog.querySelector(".gdr-gallery-position");
  const closeButton = dialog.querySelector(".gdr-gallery-close");
  let selected = 0;
  let opener;

  function display(index) {
    selected = (index + photos.length) % photos.length;
    const link = photos[selected];
    image.alt = link.querySelector("img").alt;
    image.src = link.href;
    position.textContent = `Fotografie ${selected + 1} z ${photos.length}`;
  }

  for (const gallery of galleries) gallery.addEventListener("click", (event) => {
    const link = event.target.closest(".gdr-project-photo");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
    event.preventDefault();
    photos = Array.from(gallery.querySelectorAll(".gdr-project-photo"));
    opener = link;
    display(photos.indexOf(link));
    dialog.showModal();
    document.documentElement.classList.add("gdr-dialog-open");
    closeButton.focus();
  });
  closeButton.addEventListener("click", () => dialog.close());
  dialog.querySelector(".gdr-gallery-prev").addEventListener("click", () => display(selected - 1));
  dialog.querySelector(".gdr-gallery-next").addEventListener("click", () => display(selected + 1));
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      display(selected + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("gdr-dialog-open");
    opener?.focus({ preventScroll: true });
  });
})();
