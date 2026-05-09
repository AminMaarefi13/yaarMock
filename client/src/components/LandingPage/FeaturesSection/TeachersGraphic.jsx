/**
 * =================================================================================
 * فایل: src/components/LandingPage/FeaturesSection/TeachersGraphic.jsx
 * =================================================================================
 * @file TeachersGraphic.jsx
 * @description کامپوننت گرافیکی برای نمایش داشبورد مدرسین در بخش ویژگی‌ها.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { GraduationCap } from "lucide-react";

const TeachersGraphic = () => (
  <div className="flex-1 w-full relative">
    <div className="absolute inset-0 bg-blue-500/10 blur-3xl rounded-full"></div>
    <div className="relative bg-white/80 dark:bg-[#111]/80 backdrop-blur-xl border border-gray-200 dark:border-gray-800 rounded-[2rem] p-6 shadow-2xl">
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-gray-100 dark:border-gray-800">
        <div className="font-bold text-lg">کلاس مبانی هوش مصنوعی</div>
        <div className="text-xs font-bold px-3 py-1.5 bg-green-100 dark:bg-green-500/20 text-green-600 dark:text-green-400 rounded-xl">
          فعال
        </div>
      </div>
      <div className="space-y-3">
        {[95, 82, 100].map((score, idx) => (
          <div
            key={idx}
            className="flex justify-between items-center p-4 rounded-2xl bg-gray-50 dark:bg-[#1a1a1a] border border-gray-100 dark:border-gray-800/50"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <GraduationCap size={18} />
              </div>
              <span className="text-sm font-bold">فراگیر {idx + 1}</span>
            </div>
            <span className="font-mono font-bold text-blue-600 dark:text-blue-400">
              {score}/100
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default TeachersGraphic;
