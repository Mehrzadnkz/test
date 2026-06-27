// cSpell:disable
import { get_language, set_language, t } from "@/assets/functions/language";
import { toggle_theme } from "@/assets/functions/functions";
import Site_Icon from "@/assets/icons/Logo.ico";
import Account_Icon from "@/assets/icons/Account.ico";
import { Button } from "../ui/button";
import { useState } from "react";
import Cookie from "js-cookie";
import whoami from "@/utils/api";
import type { UserInfo } from "@/utils/types";

export default function Header() {
  function Token(action: boolean) {
    switch (action) {
      case true:
        Cookie.set(
          "token",
          "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxIiwiaWF0IjoxNzgyMjA1ODExLCJleHAiOjE3ODI4MTA2MTF9.kp5WVhZN0L0igfLXc7YB-zTzRsUg2TP6dqxlp9rsW-0",
          { expires: 7, path: "/" },
        );
        alert("Token Is Set");
        return;
      case false:
        Cookie.remove("token");
        alert("Token Is Delete");
        return;
    }
  }
  const [lang, setLang] = useState(get_language());
  const [open, setOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  async function FetchUserData() {
    const person_info: UserInfo | null = await whoami("user_Info");
    if (person_info !== null) {
      const users: UserInfo = person_info;
      console.log(users);
      return person_info;
    }
    return false;
  }
  FetchUserData();

  // const user =
  //   [
  //     logged: true,
  //     name: "مرزاد",
  //     role: 1,
  //     avatar: Account_Icon,
  //   ];

  const dir = document.documentElement.dir;

  const changeLang = (l: string) => {
    setLang(l);
    set_language(l);
  };

  const toggleSubmenu = (menu: string) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <>
      {/* HEADER */}
      <header className="w-full h-16 bg-neutral-200 dark:bg-neutral-800 border-b border-neutral-800 dark:border-neutral-200 shadow-xl flex items-center justify-between px-4">
        {/* Logo + Title */}
        <div className="flex flex-row gap-2 items-center">
          <img src={Site_Icon} className="size-12 rounded-full shadow" />
          <h1 className="text-lg font-semibold">{t("header.title")}</h1>
        </div>

        {/* Search Bar (Desktop) */}
        <div className="hidden sm:flex w-1/3">
          <input
            type="text"
            placeholder={t("header.search")}
            className="w-full px-4 py-2 rounded-xl bg-neutral-300 dark:bg-neutral-700 
            border border-neutral-400 dark:border-neutral-600 
            focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm"
          />
        </div>

        {/* Desktop Buttons */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            id="Theme_Button"
            className="text-2xl cursor-pointer transition-all hover:scale-110"
            onClick={() => toggle_theme(true)}
          >
            🌗
          </button>
          <button
            id="JSON"
            className="text-2xl cursor-pointer transition-all hover:scale-110"
            onClick={() => Token(true)}
          >
            ✅
          </button>
          <button
            id="JSON"
            className="text-2xl cursor-pointer transition-all hover:scale-110"
            onClick={() => Token(false)}
          >
            ❌
          </button>

          <select
            value={lang}
            onChange={(e) => changeLang(e.target.value)}
            className="px-3 py-1.5 rounded-lg bg-neutral-300 dark:bg-neutral-700 
            border border-neutral-400 dark:border-neutral-600 shadow-sm"
          >
            <option value="fa">{t("language.fa")}</option>
            <option value="en">{t("language.en")}</option>
            <option value="es">{t("language.es")}</option>
            <option value="ar">{t("language.ar")}</option>
          </select>
        </div>

        {/* Mobile Sidebar Button */}
        <Button
          variant="ghost"
          size="icon"
          className="sm:hidden text-3xl"
          onClick={() => setOpen(true)}
        >
          ☰
        </Button>
      </header>

      {/* BACKDROP */}
      <div
        className={`
          fixed inset-0 z-40 bg-black/50 backdrop-blur-md
          transition-opacity duration-300
          ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setOpen(false)}
      />

      {/* SIDEBAR FULLSCREEN */}
      <div
        className={`
          fixed top-0 h-dvh w-dvw z-50 p-4 overflow-y-auto
          bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-100
          shadow-2xl transition-all duration-300 ease-in-out
          ${
            open
              ? dir === "rtl"
                ? "right-0"
                : "left-0"
              : dir === "rtl"
                ? "-right-full"
                : "-left-full"
          }
        `}
      >
        {/* Close Button */}
        <div
          className={`w-full flex h-10 items-center ${
            dir === "rtl" ? "justify-start" : "justify-end"
          }`}
        >
          <Button
            variant="ghost"
            className="text-2xl"
            onClick={() => setOpen(false)}
          >
            ❌
          </Button>
        </div>

        {/* Search Bar (Mobile) */}
        <div className="w-full mt-2">
          <input
            type="text"
            placeholder="جستجو..."
            className="w-full px-4 py-2 rounded-xl bg-neutral-300 dark:bg-neutral-700 
            border border-neutral-400 dark:border-neutral-600 
            focus:ring-2 focus:ring-blue-500 outline-none transition shadow-sm"
          />
        </div>

        {/* USER SECTION */}
        <div className="flex flex-col items-center gap-3 mt-6">
          <div className="relative">
            <img
              src={Account_Icon}
              className="w-20 h-20 rounded-full border-2 border-neutral-300 dark:border-neutral-600 shadow-xl object-cover"
            />
          </div>

          <div className="flex gap-3 mt-2">
            <Button className="px-4 py-1 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
              ورود
            </Button>
            <Button className="px-4 py-1 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition">
              ثبت‌نام
            </Button>
          </div>

          {/* Theme + Language */}
          <div className="flex items-center gap-4 mt-2">
            <button
              id="Theme_Button"
              className="text-2xl hover:scale-110 transition"
              onClick={() => toggle_theme(true)}
            >
              🌗
            </button>
            <button
              id="JSON"
              className="text-2xl cursor-pointer transition-all hover:scale-110"
              onClick={() => Token(true)}
            >
              ✅
            </button>
            <button
              id="JSON"
              className="text-2xl cursor-pointer transition-all hover:scale-110"
              onClick={() => Token(false)}
            >
              ❌
            </button>

            <select
              value={lang}
              onChange={(e) => changeLang(e.target.value)}
              className="px-3 py-1.5 rounded-lg bg-neutral-300 dark:bg-neutral-700 
              border border-neutral-400 dark:border-neutral-600 shadow-sm"
            >
              <option value="fa">{t("language.fa")}</option>
              <option value="en">{t("language.en")}</option>
              <option value="es">{t("language.es")}</option>
              <option value="ar">{t("language.ar")}</option>
            </select>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav className="flex flex-col gap-2 mt-8">
          {/* حساب کاربری */}
          <div>
            <button
              onClick={() => toggleSubmenu("account")}
              className="w-full px-4 py-2 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-800 
              transition flex justify-between items-center group"
            >
              <span className="flex items-center gap-3">
                <span className="text-xl opacity-70 group-hover:opacity-100 transition">
                  👤
                </span>
                حساب کاربری
              </span>
              <span>{openMenu === "account" ? "▲" : "▼"}</span>
            </button>

            {openMenu === "account" && (
              <div className="flex flex-col pl-10 gap-2 mt-1 border-l border-neutral-300 dark:border-neutral-700">
                <button className="hover:text-blue-500 transition">
                  ویرایش پروفایل
                </button>
                <button className="hover:text-blue-500 transition">
                  آخرین سفارش‌ها
                </button>
                <button className="hover:text-blue-500 transition">
                  امنیت حساب
                </button>
                <button className="hover:text-blue-500 transition">
                  تغییر رمز
                </button>
              </div>
            )}
          </div>

          {/* اشتراک‌ها */}
          <div>
            <button
              onClick={() => toggleSubmenu("subs")}
              className="w-full px-4 py-2 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-800 
              transition flex justify-between items-center group"
            >
              <span className="flex items-center gap-3">
                <span className="text-xl opacity-70 group-hover:opacity-100 transition">
                  💳
                </span>
                اشتراک‌ها
              </span>
              <span>{openMenu === "subs" ? "▲" : "▼"}</span>
            </button>

            {openMenu === "subs" && (
              <div className="flex flex-col pl-10 gap-2 mt-1 border-l border-neutral-300 dark:border-neutral-700">
                <button className="hover:text-blue-500 transition">
                  خرید اشتراک
                </button>
                <button className="hover:text-blue-500 transition">
                  تاریخچه اشتراک‌ها
                </button>
              </div>
            )}
          </div>

          {/* VPN */}
          <div>
            <button
              onClick={() => toggleSubmenu("vpn")}
              className="w-full px-4 py-2 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-800 
              transition flex justify-between items-center group"
            >
              <span className="flex items-center gap-3">
                <span className="text-xl opacity-70 group-hover:opacity-100 transition">
                  🔐
                </span>
                VPN
              </span>
              <span>{openMenu === "vpn" ? "▲" : "▼"}</span>
            </button>

            {openMenu === "vpn" && (
              <div className="flex flex-col pl-10 gap-2 mt-1 border-l border-neutral-300 dark:border-neutral-700">
                <button className="hover:text-blue-500 transition">
                  خرید VPN
                </button>
                <button className="hover:text-blue-500 transition">
                  لیست دستگاه‌ها
                </button>
              </div>
            )}
          </div>

          {/* پیام‌ها */}
          <button className="px-4 py-2 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-800 transition flex items-center gap-3">
            <span className="text-xl opacity-70">💬</span>
            پیام‌ها
          </button>

          {/* تنظیمات */}
          <button className="px-4 py-2 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-800 transition flex items-center gap-3">
            <span className="text-xl opacity-70">⚙️</span>
            تنظیمات
          </button>

          {/* پشتیبانی */}
          <button className="px-4 py-2 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-800 transition flex items-center gap-3">
            <span className="text-xl opacity-70">🛟</span>
            پشتیبانی
          </button>
        </nav>

        {/* FOOTER */}
        <div className="mt-10 mb-4 text-center opacity-60 text-sm">
          <div className="flex justify-center gap-4">
            <button className="text-blue-600 hover:text-blue-700 transition">
              ورود
            </button>
            <button className="text-green-600 hover:text-green-700 transition">
              ثبت‌نام
            </button>
          </div>

          <p className="mt-2">تمامی حقوق محفوظ است © 2025</p>
        </div>
      </div>
    </>
  );
}
