//@cspell:disable
import Cookie from "js-cookie";

import fa from "../language/fa.json";
import en from "../language/en.json";
import ar from "../language/ar.json";
import es from "../language/es.json";

const packs: { [key: string]: { [key: string]: string } } = { fa, en, ar, es };

/* Load saved language */
export function get_language(): string {
  return localStorage.getItem("lang") || Cookie.get("lang") || "fa";
}

/* Change language */
export function set_language(lang: string) {
  localStorage.setItem("lang", lang);
  Cookie.set("lang", lang, { expires: 365 });

  apply_direction(lang);
  apply_html_language(lang);
  apply_translations();

  // Update ALL language selects
  const selects =
    document.querySelectorAll<HTMLSelectElement>("#Language_Select");

  selects.forEach((select) => {
    select.value = lang;

    Array.from(select.options).forEach((opt) => {
      opt.disabled = opt.value === lang;
    });
  });
}

/* Apply direction globally */
export function apply_direction(lang: string) {
  const rtl = ["fa", "ar"];
  document.documentElement.dir = rtl.includes(lang) ? "rtl" : "ltr";
}

/* Apply Language In HTML */
export function apply_html_language(Lang: string) {
  document.documentElement.lang = Lang;
}

/* Translate a key */
export function t(key: string): string {
  const lang = get_language();
  return packs[lang]?.[key] || key;
}

/* Apply translations to DOM */
export function apply_translations() {
  const lang = get_language();
  const pack = packs[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n")!;
    if (pack[key]) el.textContent = pack[key];
  });
  document.querySelectorAll("[title]").forEach((el) => {
    const key = el.getAttribute("data-i18n")!;
    if (pack[key]) el.setAttribute("title", pack[key]);
  });
}
