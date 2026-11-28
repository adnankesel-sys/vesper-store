// VESPER storefront starter. Product inquiries currently open Instagram.
const INSTAGRAM_URL = "https://www.instagram.com/vesper.id/";
document.querySelectorAll(".inquire").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    // Later: replace this with a WhatsApp pre-order link after adding your business number.
    window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
  });
});
