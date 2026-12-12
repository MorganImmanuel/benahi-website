const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Tutup menu" : "Buka menu");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Saat APK sudah siap, ubah APK_URL menjadi lokasi file APK, misalnya:
// const APK_URL = "assets/benahi-release.apk";
const APK_URL = "";
const downloadButton = document.getElementById("downloadButton");
const downloadHint = document.getElementById("downloadHint");

if (APK_URL) {
  downloadButton.addEventListener("click", () => {
    const link = document.createElement("a");
    link.href = APK_URL;
    link.download = "benahi.apk";
    document.body.appendChild(link);
    link.click();
    link.remove();
  });
} else {
  downloadButton.addEventListener("click", () => {
    downloadHint.textContent = "APK belum tersedia. Tombol download akan aktif setelah file aplikasi dirilis.";
    downloadHint.classList.add("hint-active");
  });
}
