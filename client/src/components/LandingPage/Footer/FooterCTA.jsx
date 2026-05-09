/**
 * =================================================================================
 * فایل: src/components/LandingPage/Footer/FooterCTA.jsx
 * =================================================================================
 * @file FooterCTA.jsx
 * @description کامپوننت بخش فراخوان (Call to Action) در بالای فوتر.
 * این بخش کاربران را به ثبت‌نام در پلتفرم تشویق می‌کند.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { Sparkles } from "lucide-react";

/**
 * کامپوننت بخش فراخوان (Call to Action) برای فوتر.
 *
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {function(): void} props.onAuthClick - تابعی که هنگام کلیک روی دکمه ثبت‌نام فراخوانی می‌شود.
 * @returns {JSX.Element} کامپوننت رندر شده FooterCTA.
 */
const FooterCTA = ({ onAuthClick }) => (
  <div className="pt-24 pb-16">
    <div className="relative bg-white/[0.02] border border-white/10 rounded-[2rem] p-10 md:p-16 text-center backdrop-blur-xl overflow-hidden">
      {/* لایه گرادینت پس‌زمینه */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-50" />

      <div className="relative z-10 flex flex-col items-center">
        <Sparkles className="w-10 h-10 text-purple-400 mb-4" />
        <h2 className="text-3xl md:text-4xl font-bold text-[#08014E] dark:text-white mb-4">
          آماده‌اید تا مسیر یادگیری خود را آغاز کنید؟
        </h2>
        <p className="text-slate-400 text-lg mb-8 max-w-xl mx-auto">
          به جمع هزاران برنامه‌نویس و علاقه‌مند به هوش مصنوعی بپیوندید و در
          محیطی تعاملی و مدرن، مهارت‌های خود را ارتقا دهید.
        </p>
        <button
          onClick={onAuthClick}
          className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(147,51,234,0.4)]"
        >
          همین الان ثبت‌نام کنید
        </button>
      </div>
    </div>
  </div>
);

export default FooterCTA;
