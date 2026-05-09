/**
 * =================================================================================
 * فایل: src/components/AuthPage/AuthGraphicPanel.jsx
 * =================================================================================
 * @file AuthGraphicPanel.jsx
 * @description پنل گرافیکی و تزیینی سمت چپ صفحه احراز هویت.
 * این کامپوننت شامل افکت‌های نوری، لوگوی برنامه و یک بلاک کد شبیه‌سازی شده است
 * که وضعیت اعتبارسنجی فرم را به صورت زنده نمایش می‌دهد.
 * این بخش در صفحه‌های کوچک نمایش داده نمی‌شود.
 * @version 1.1.0
 * @date 1405/02/18
 */

import React from "react";
import { Terminal } from "lucide-react";
// import { useTheme } from "../../context/ThemeContext";

/**
 * پنل گرافیکی با نمایش کد پویا بر اساس وضعیت اعتبارسنجی فرم.
 *
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {boolean} props.isValid - وضعیت اعتبارسنجی فرم که از کامپوننت والد می‌آید.
 * @returns {JSX.Element} کامپوننت پنل گرافیکی رندر شده.
 */
const AuthGraphicPanel = ({ isValid }) => {
  // const { isDark } = useTheme();
  return (
    // این پنل فقط در نمایشگرهای بزرگ (lg) به بالا نمایش داده می‌شود.
    // چیدمان flex-col باعث می‌شود لوگو و IDE به صورت ستونی قرار گیرند.
    <div className="hidden lg:flex w-1/2 bg-[#08014E] relative overflow-hidden flex-col justify-center items-center p-12 border-r border-gray-800">
      {/* افکت‌های نوری پس‌زمینه برای زیبایی بصری */}
      <div className="absolute top-[20%] left-[20%] w-[30vw] h-[30vw] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none z-0"></div>
      <div className="absolute bottom-[20%] right-[20%] w-[25vw] h-[25vw] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none z-0"></div>

      {/* این تگ به عنوان یک فرزند مستقیم از کانتینر flex-col قرار گرفته است. */}
      <img
        // src={isDark ? "/images/logo-nobg.png" : "/images/logo-nobg-dark.png"}
        src="/images/logo-nobg.png"
        alt="Yaar Logo"
        className="w-24 h-auto mb-12 relative z-10 opacity-90" // اندازه و فاصله از پایین
      />
      {/* ================================================================= */}

      <div className="relative z-10 w-full max-w-lg">
        {/* کانتینر با افکت شیشه‌ای (frosted glass) و درخشش در هنگام هاور */}
        <div className="w-full p-2 rounded-[2rem] bg-gray-900/40 backdrop-blur-xl border border-gray-800/60 shadow-2xl relative group">
          {/* لایه درخشش که در حالت عادی مخفی است و با هاور روی گروه (group-hover) نمایان می‌شود */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none"></div>

          {/* پنجره شبیه‌سازی شده ترمینال/ویرایشگر کد */}
          <div
            className="bg-[#111] rounded-3xl overflow-hidden border border-gray-800/80 relative z-10 shadow-inner"
            dir="ltr"
          >
            {/* هدر پنجره با دکمه‌های کنترلی و عنوان فایل */}
            <div className="flex border-b border-gray-800 bg-[#1a1a1a] px-4 py-3 text-xs text-gray-500 items-center justify-between">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <div className="flex items-center gap-2 font-mono">
                <Terminal size={14} /> auth_system.py
              </div>
            </div>

            {/* بدنه پنجره با نمایش کد */}
            <div className="p-6 text-sm font-mono text-gray-300 leading-relaxed text-left">
              <p>
                <span className="text-purple-400">def</span>{" "}
                <span className="text-blue-400">authenticate</span>(user):
              </p>
              <p className="pl-4">if user.is_valid():</p>
              <p className="pl-8 text-green-400">
                return <span className="text-green-300">"Access Granted"</span>
              </p>
              <p className="pl-4">else:</p>
              <p className="pl-8 text-orange-400">
                raise <span className="text-orange-300">ValidationError</span>
              </p>
              <br />
              <p className="text-gray-500"># System ready...</p>

              {/* نمایش وضعیت زنده اعتبارسنجی فرم */}
              {isValid ? (
                <p className="text-blue-400 animate-pulse">
                  &gt; Validation Passed. Ready to submit.
                </p>
              ) : (
                <p className="text-red-400 animate-pulse">
                  &gt; Validation Failed. Awaiting valid input...
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthGraphicPanel;
