/**
 * =================================================================================
 * فایل: src/components/LandingPage/Footer.jsx
 * =================================================================================
 * @file Footer.jsx
 * @description کامپوننت اصلی و هماهنگ‌کننده فوتر (پاورقی) وب‌سایت.
 * این کامپوننت، بخش‌های مختلف فوتر را (CTA, Main, BottomBar) در کنار هم قرار می‌دهد.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import FooterCTA from "./Footer/FooterCTA";
import FooterMain from "./Footer/FooterMain";
import FooterBottomBar from "./Footer/FooterBottomBar";

/**
 * کامپوننت پاورقی (Footer) اصلی وب‌سایت.
 *
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {boolean} props.isDark - وضعیت تم فعلی برای نمایش لوگوی مناسب.
 * @param {function(): void} props.onAuthClick - تابع برای دکمه CTA ثبت‌نام.
 * @returns {JSX.Element} کامپوننت رندر شده Footer.
 */
const Footer = ({ isDark, onAuthClick }) => {
  return (
    <footer
      className="relative bg-[#f8fafc] dark:bg-[#08014E] text-slate-300 overflow-hidden font-sans"
      dir="rtl"
    >
      {/* افکت نوری پس‌زمینه */}
      <div className="absolute bottom-0 left-1/2 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[150px] -translate-x-1/2 pointer-events-none" />

      {/* محتوای اصلی فوتر که در یک کانتینر قرار دارد */}
      <div className="container mx-auto px-6 relative z-10">
        <FooterCTA onAuthClick={onAuthClick} />
        <FooterMain isDark={isDark} />
        <FooterBottomBar />
      </div>
    </footer>
  );
};

export default Footer;
