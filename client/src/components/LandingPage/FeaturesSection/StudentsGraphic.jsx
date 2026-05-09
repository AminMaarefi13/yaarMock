/**
 * =================================================================================
 * فایل: src/components/LandingPage/FeaturesSection/StudentsGraphic.jsx
 * =================================================================================
 * @file StudentsGraphic.jsx
 * @description کامپوننت گرافیکی برای نمایش محیط کدنویسی فراگیران در بخش ویژگی‌ها.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { CheckCircle2 } from "lucide-react";

const StudentsGraphic = () => (
  <div className="flex-1 w-full relative">
    <div className="absolute inset-0 bg-purple-500/10 blur-3xl rounded-full"></div>
    <div
      className="relative bg-white/40 dark:bg-gray-900/40 border  border-white/60 dark:border-gray-800/60 rounded-[2rem] p-6 shadow-2xl"
      dir="ltr"
    >
      <div className="flex gap-2 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-500"></div>
        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
        <div className="w-3 h-3 rounded-full bg-green-500"></div>
      </div>
      <div className="font-mono text-sm text-gray-300">
        <p>
          <span className="text-pink-400">def</span>{" "}
          <span className="text-blue-400">solve_exercise</span>(data):
        </p>
        <p className="pl-4 text-gray-500"># Your solution here</p>
        <p className="pl-4">
          <span className="text-pink-400">return</span> data *{" "}
          <span className="text-orange-400">2</span>
        </p>
        <div className="mt-6 p-3 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 flex items-center gap-2">
          <CheckCircle2 size={16} /> <span>All test cases passed! (10/10)</span>
        </div>
      </div>
    </div>
  </div>
);

export default StudentsGraphic;
