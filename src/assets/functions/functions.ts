//@cspell:disable
import Cookie from "js-cookie";

/* Returns saved language from storage */
export function load_language(): "fa" | "en" {
  const saved = localStorage.getItem("lang") || Cookie.get("lang");
  if (saved === "fa" || saved === "en") return saved;
  return "fa";
}

/* Toggles language and stores it */
export function toggle_language(current: "fa" | "en"): "fa" | "en" {
  const newLang = current === "fa" ? "en" : "fa";
  localStorage.setItem("lang", newLang);
  Cookie.set("lang", newLang, { expires: 365 });
  return newLang;
}

/* Handles theme switching and initial theme load */
export function toggle_theme(Change: boolean) {
  const html = document.documentElement;
  const User_Selected =
    localStorage.getItem("theme") || Cookie.get("theme") || null;

  const Default_Theme = window.matchMedia(
    "(prefers-color-scheme: dark)",
  ).matches;

  const Button = document.querySelectorAll("#Theme_Button");

  if (!html) return;

  // Applies the selected theme
  const applyTheme = (theme: "light" | "dark") => {
    if (theme === "dark") {
      html.classList.add("dark");
      localStorage.setItem("theme", "dark");
      Cookie.set("theme", "dark", { expires: 365 });
      if (Button) Button.forEach((btn) => (btn.textContent = "☀️"));
    } else {
      html.classList.remove("dark");
      localStorage.setItem("theme", "light");
      Cookie.set("theme", "light", { expires: 365 });
      if (Button) Button.forEach((btn) => (btn.textContent = "🌙"));
    }
  };

  // Toggle mode
  if (Change) {
    const isDark =
      html.classList.contains("dark") ||
      User_Selected === "dark" ||
      (!User_Selected && Default_Theme);
    applyTheme(isDark ? "light" : "dark");
  }

  // Initial load
  else {
    if (User_Selected) {
      applyTheme(User_Selected === "light" ? "light" : "dark");
    } else {
      applyTheme(Default_Theme ? "dark" : "light");
    }
  }
}

/* Loads theme + language once on startup */
export function load_initial_settings() {
  toggle_theme(false);
  return load_language();
}

export function Loading(Activity: boolean, Time?: number) {
  const Element = document.getElementById("Loading");

  switch (Activity) {
    case true:
      if (Time == 0) {
        Element?.classList.replace("hidden", "flex");
        setTimeout(() => {
          Element?.classList.replace("flex", "hidden");
        }, 99999999);
      } else if (Time) {
        Element?.classList.replace("hidden", "flex");
        setTimeout(() => {
          Element?.classList.replace("flex", "hidden");
        }, Time);
      } else {
        Element?.classList.replace("hidden", "flex");
        setTimeout(() => {
          Element?.classList.replace("flex", "hidden");
        }, 5000);
      }
      return;
    case false:
      Element?.classList.replace("flex", "hidden");
      return;
  }
}
