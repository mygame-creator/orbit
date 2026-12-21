// Orbit Browser static site interactions.
// Set your real download URLs here (GitHub Releases is recommended).
const DOWNLOADS = {
  exe: "https://github.com/mygame-creator/orbit/Orbit Browser Setup.exe",
  apk: "https://github.com/mygame-creator/orbit/Orbit Browser APK.exe",
};

const userAgent = navigator.userAgent || "";
const isAndroid = /Android/i.test(userAgent);
const isWindows = /Win/i.test(userAgent);

const btn = document.getElementById("downloadBtn");
const btnText = document.getElementById("downloadBtnText");
const note = document.getElementById("downloadNote");
const altWin = document.getElementById("altWin");
const altApk = document.getElementById("altApk");

function pickDownload() {
  if (isAndroid) {
    btn.href = DOWNLOADS.apk;
    if (btnText) btnText.textContent = "Download for Android";
    if (note) note.textContent = "Android 7.0+ · v0.1.0 · Free";
  } else {
    btn.href = DOWNLOADS.exe;
    if (btnText) btnText.textContent = "Download for Windows";
    if (note) note.textContent = "Windows 10/11 · v0.1.0 · Free";
  }
}
pickDownload();

if (altWin) altWin.href = DOWNLOADS.exe;
if (altApk) altApk.href = DOWNLOADS.apk;

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");
if (menuBtn && mobileNav) {
  menuBtn.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Theme swatches
const preview = document.getElementById("miniPreview");
const swatches = document.querySelectorAll(".swatch");
const themes = {
  pink:   { color: "#ff2d95", bg1: "rgba(255,45,149,0.08)", bg2: "#0a0b16" },
  aurora: { color: "#2ce8c3", bg1: "rgba(44,232,195,0.08)", bg2: "#061114" },
  sunset: { color: "#ff9f43", bg1: "rgba(255,159,67,0.08)", bg2: "#150b10" },
  ice:    { color: "#6ee7ff", bg1: "rgba(110,231,255,0.08)", bg2: "#081018" },
  violet: { color: "#a78bfa", bg1: "rgba(167,139,250,0.08)", bg2: "#0b0918" },
};
swatches.forEach((sw) => {
  sw.addEventListener("click", () => {
    swatches.forEach((s) => s.classList.remove("active"));
    sw.classList.add("active");
    const t = themes[sw.dataset.theme] || themes.pink;
    if (preview) {
      preview.style.setProperty("--mini-accent", t.color);
      preview.style.background = `radial-gradient(400px 200px at 50% 0%, ${t.bg1}, transparent 70%), linear-gradient(180deg, ${t.bg1}, ${t.bg2})`;
    }
  });
});

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());
