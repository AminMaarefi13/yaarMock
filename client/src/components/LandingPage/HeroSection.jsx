/**
 * =================================================================================
 * فایل: src/components/LandingPage/HeroSection.jsx
 * =================================================================================
 * @file HeroSection.jsx
 * @description بخش اصلی (Hero) صفحه فرود.
 * این بخش شامل تیتر اصلی، توضیحات و دکمه‌های فراخوان (Call to Action) است
 * و در زیر آن، کامپوننت `InteractiveIDE` نمایش داده می‌شود.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import InteractiveIDE from "./InteractiveIDE";

/**
 * کامپوننت بخش Hero که پیام اصلی و ارزش پیشنهادی پلتفرم را ارائه می‌دهد.
 *
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {function(): void} props.onAuthClick - تابعی که هنگام کلیک روی دکمه‌های CTA فراخوانی می‌شود.
 * @returns {JSX.Element} کامپوننت رندر شده HeroSection.
 */
const HeroSection = ({ onAuthClick }) => (
  // کانتینر اصلی بخش Hero.
  // relative z-10: برای قرارگیری صحیح روی افکت‌های پس‌زمینه.
  <div className="max-w-[1000px] w-full px-6 pt-24 pb-20 flex flex-col items-center text-center relative z-10">
    <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 tracking-tight">
      کد بزنید، یاد بگیرید، آموزش دهید
      <br />
      {/* 
        استفاده از گرادینت برای متن.
        text-transparent: متن اصلی را شفاف می‌کند.
        bg-clip-text: پس‌زمینه (گرادینت) را فقط در محدوده متن نمایش می‌دهد.
        bg-gradient-to-l: گرادینت خطی از چپ به راست را اعمال می‌کند.
      */}
      <span className="text-transparent bg-clip-text bg-gradient-to-l from-[#08014E] to-[#08014E90] dark:from-[#982E8E] dark:to-[#E8019E] drop-shadow-sm">
        پایتون و هوش مصنوعی
      </span>{" "}
      در مرورگر شما.
    </h1>

    <p className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl font-light leading-relaxed">
      بدون نیاز به نصب هیچ نرم‌افزاری. محیطی تعاملی برای فراگیران تا در لحظه کد
      بنویسند و برای مدرسین تا کلاس و تمرین‌ها را هوشمندانه مدیریت کنند.
    </p>

    {/* دکمه‌های فراخوان برای ثبت‌نام و ایجاد کلاس */}
    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-20 w-full sm:w-auto">
      <button
        onClick={onAuthClick}
        className="px-8 py-3.5 rounded-2xl bg-blue-600 text-white font-medium text-lg hover:bg-blue-500 hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-blue-500/30"
      >
        شروع (رایگان)
      </button>
      <button
        onClick={onAuthClick}
        className="px-8 py-3.5 rounded-2xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-md border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white font-medium text-lg hover:bg-white dark:hover:bg-gray-800 hover:-translate-y-1 transition-all duration-300"
      >
        ایجاد کلاس جدید
      </button>
    </div>

    {/* کامپوننت شبیه‌ساز IDE تعاملی */}
    <InteractiveIDE />
  </div>
);

export default HeroSection;
