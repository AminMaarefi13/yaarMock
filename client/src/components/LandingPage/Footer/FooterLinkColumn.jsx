/**
 * =================================================================================
 * فایل: src/components/LandingPage/Footer/FooterLinkColumn.jsx
 * =================================================================================
 * @file FooterLinkColumn.jsx
 * @description یک کامپوننت قابل استفاده مجدد برای نمایش یک ستون از لینک‌ها در فوتر.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";

/**
 * کامپوننت برای رندر یک ستون از لینک‌ها در فوتر.
 *
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {string} props.title - عنوان ستون.
 * @param {string[]} props.links - آرایه‌ای از رشته‌ها برای لینک‌ها.
 * @returns {JSX.Element} کامپوننت رندر شده FooterLinkColumn.
 */
const FooterLinkColumn = ({ title, links }) => (
  <div>
    <h3 className="text-[#08014E] dark:text-white font-bold mb-6 text-lg">
      {title}
    </h3>
    <ul className="flex flex-col gap-4">
      {links.map((item) => (
        <li key={item}>
          <a
            href="#"
            className="text-slate-400 hover:text-white transition-all duration-300 hover:-translate-x-2 flex"
          >
            {item}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default FooterLinkColumn;
