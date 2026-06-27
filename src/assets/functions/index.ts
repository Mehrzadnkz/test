//@cspell:disable

import { apply_direction, apply_translations, get_language } from "./language";
import { toggle_theme } from "./functions";

/* Loads theme + language once on startup */
export function load_initial_settings() {
  // Load theme
  toggle_theme(false);

  // Load language
  const lang = get_language();

  // Apply direction
  apply_direction(lang);

  // Apply translations
  apply_translations();

  // Set select value on startup
  const select = document.getElementById(
    "Language_Select",
  ) as HTMLSelectElement | null;
  if (select) select.value = lang;
}
