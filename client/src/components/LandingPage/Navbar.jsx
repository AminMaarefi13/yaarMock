/**
 * =================================================================================
 * فایل: src/components/LandingPage/Navbar.jsx
 * =================================================================================
 * @file Navbar.jsx
 * @description کامپوننت نوار ناوبری (Navbar) بالای صفحه.
 * این کامپوننت شامل لوگو، دکمه تغییر تم و دکمه‌های ورود/ثبت‌نام است.
 * به صورت چسبان (sticky) در بالای صفحه باقی می‌ماند.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../../context/ThemeContext";

/**
 * کامپوننت نوار ناوبری اصلی اپلیکیشن.
 *
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {boolean} props.isDark - وضعیت تم فعلی (true برای تاریک، false برای روشن).
 * @param {function(): void} props.toggleTheme - تابعی برای تغییر وضعیت تم.
 * @param {function(): void} props.onAuthClick - تابعی که هنگام کلیک روی دکمه‌های ورود/ثبت‌نام فراخوانی می‌شود.
 * @returns {JSX.Element} کامپوننت رندر شده Navbar.
 */

const Navbar = ({ onAuthClick }) => {
  const { isDark, toggleTheme } = useTheme();
  return (
    // <nav>: تگ اصلی نوار ناوبری.
    // z-50: بالاترین لایه برای قرارگیری روی سایر محتوا.
    // backdrop-blur-xl: افکت شیشه‌ای برای پس‌زمینه.
    // border-b: خط جداکننده پایین.
    // sticky top-0: چسبیدن به بالای صفحه هنگام اسکرول.
    <nav className="w-full z-50 backdrop-blur-xl border-b border-gray-200/50 dark:border-gray-800/50 sticky top-0 transition-all">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex justify-between items-center">
        {/* بخش راست: لوگو و تغییر تم */}
        <div className="flex items-center gap-6">
          <img
            src={
              isDark ? "/images/logo-nobg.png" : "/images/logo-nobg-dark.png"
            }
            alt="Logo"
            className="w-8 h-auto object-contain"
          />
          <button
            onClick={toggleTheme}
            className="text-gray-500 hover:text-gray-900 dark:hover:text-white transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>

        {/* بخش چپ: دکمه‌های احراز هویت */}
        <div className="flex items-center gap-4">
          <button
            onClick={onAuthClick}
            className="text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            ورود
          </button>
          <button
            onClick={onAuthClick}
            className="px-5 py-2 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-black text-sm font-medium hover:scale-105 transition-transform duration-300 shadow-sm"
          >
            ثبت‌نام
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
