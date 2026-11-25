// Centralized references for manually uploaded images.
// Upload the files to public/assets/images/ using the exact filenames in asset.md.
const imageBasePath = "/assets/images";

window.ASSETS = Object.freeze({
  binar: `${imageBasePath}/logo-gerakan-binar.webp`,
  imuni: `${imageBasePath}/logo-imuni-aksi.webp`,
  flyerElis: `${imageBasePath}/flyer-pendampingan-elis-yulia.jpg`,
  flyerSendi: `${imageBasePath}/flyer-pendampingan-sendi-kenia.jpg`,
  journal: `${imageBasePath}/paket-jurnal-imuni-aksi.webp`
});

// Keep a global identifier for the page's existing inline onclick handlers.
var ASSETS = window.ASSETS;

// Apply local paths to static images marked with data-asset.
document.querySelectorAll("img[data-asset]").forEach((img) => {
  const path = window.ASSETS[img.dataset.asset];
  if (path) img.src = path;
});
