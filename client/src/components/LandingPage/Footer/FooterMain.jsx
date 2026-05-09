/**
 * =================================================================================
 * فایل: src/components/LandingPage/Footer/FooterMain.jsx
 * =================================================================================
 * @file FooterMain.jsx
 * @description کامپوننت بخش اصلی فوتر که شامل اطلاعات برند، شبکه‌های اجتماعی و ستون‌های لینک‌ها است.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { Github, Twitter, Linkedin } from "lucide-react";
import FooterLinkColumn from "./FooterLinkColumn";
import { useTheme } from "../../../context/ThemeContext";

// داده‌های استاتیک برای لینک‌های فوتر
const footerLinks = {
  product: ["ویژگی‌ها", "برای مدرسین", "برای فراگیران", "قیمت‌گذاری"],
  resources: ["سوالات متداول (FAQ)", "پشتیبانی"],
  company: ["درباره ما", "تماس با ما", "قوانین و مقررات", "حریم خصوصی"],
};

/**
 * کامپوننت بخش اصلی فوتر.
 *
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {boolean} props.isDark - وضعیت تم برای نمایش لوگوی مناسب.
 * @returns {JSX.Element} کامپوننت رندر شده FooterMain.
 */
const FooterMain = () => {
  const { isDark } = useTheme();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 py-16 border-t border-white/10">
      {/* ستون برند و شبکه‌های اجتماعی */}
      <div className="lg:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <img
            src={
              isDark ? "/images/logo-nobg.png" : "/images/logo-nobg-dark.png"
            }
            alt="Logo"
            className="w-8 h-auto object-contain"
          />
        </div>
        <p className="text-slate-400 leading-relaxed mb-8 max-w-md">
          پلتفرم تعاملی آموزش برنامه‌نویسی پایتون و هوش مصنوعی؛ فضایی برای
          یادگیری عملی و تدریس هوشمند با ابزارهای پیشرفته.
        </p>
        <div className="flex items-center gap-4">
          {[Linkedin, Twitter, Github].map((Icon, index) => (
            <a
              key={index}
              href="#"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-blue-400 transition-colors"
              aria-label={`Social media link ${index + 1}`}
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
        </div>
      </div>

      {/* ستون‌های لینک‌ها */}
      <FooterLinkColumn title="محصول" links={footerLinks.product} />
      <FooterLinkColumn title="منابع" links={footerLinks.resources} />
      <FooterLinkColumn title="شرکت" links={footerLinks.company} />
    </div>
  );
};

export default FooterMain;
