(function () {
  "use strict";
  const modes = { auto: "Auto", light: "Clair", dark: "Sombre" };
  const systeme = matchMedia("(prefers-color-scheme: dark)");
  let mode = "auto";
  try { mode = localStorage.getItem("jr.theme") || mode; } catch {}
  if (!Object.hasOwn(modes, mode)) mode = "auto";
  function appliquer() {
    const sombre = mode === "dark" || (mode === "auto" && systeme.matches);
    document.documentElement.dataset.theme = sombre ? "dark" : "light";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = sombre ? "#0a0e1f" : "#f6f7fb";
  }
  appliquer();
  systeme.addEventListener("change", appliquer);
  document.addEventListener("DOMContentLoaded", function () {
    const choix = document.createElement("select");
    choix.className = "theme";
    choix.setAttribute("aria-label", "Thème");
    for (const [valeur, nom] of Object.entries(modes)) choix.add(new Option(nom, valeur));
    choix.value = mode;
    choix.onchange = function () {
      mode = choix.value;
      try { localStorage.setItem("jr.theme", mode); } catch {}
      appliquer();
    };
    document.querySelector(".nav-inner").append(choix);
  });
})();
