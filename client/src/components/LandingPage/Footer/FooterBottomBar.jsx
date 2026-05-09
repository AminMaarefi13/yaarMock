/**
 * =================================================================================
 * فایل: src/components/LandingPage/Footer/FooterBottomBar.jsx
 * =================================================================================
 * @file FooterBottomBar.jsx
 * @description کامپوننت نوار پایینی فوتر که شامل کپی‌رایت و نمایش وضعیت سیستم است.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";

/**
 * کامپوننت نوار پایینی فوتر.
 *
 * @returns {JSX.Element} کامپوننت رندر شده FooterBottomBar.
 */
const FooterBottomBar = () => (
  <div className="flex flex-col md:flex-row items-center justify-between py-8 border-t border-white/10 text-sm text-slate-500">
    <p>تمامی حقوق برای پلتفرم یار محفوظ است. © ۱۴۰۵</p>
    <div className="flex items-center gap-2 mt-4 md:mt-0 px-4 py-2 rounded-full bg-white/5 border border-white/10">
      {/* نشانگر وضعیت سیستم */}
      <span className="relative flex w-2.5 h-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full w-2.5 h-2.5 bg-emerald-500"></span>
      </span>
      <span>تمامی سیستم‌ها فعال هستند</span>
    </div>
  </div>
);

export default FooterBottomBar;
