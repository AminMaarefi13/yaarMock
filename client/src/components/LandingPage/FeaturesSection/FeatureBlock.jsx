/**
 * =================================================================================
 * فایل: src/components/LandingPage/FeaturesSection/FeatureBlock.jsx
 * =================================================================================
 * @file FeatureBlock.jsx
 * @description کامپوننت قابل استفاده مجدد برای نمایش یک ویژگی به همراه متن و گرافیک.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";

/**
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {object} props.data - آبجکت داده برای این بلاک.
 * @param {boolean} [props.reverse=false] - اگر true باشد، ترتیب متن و گرافیک برعکس می‌شود.
 * @returns {JSX.Element}
 */
const FeatureBlock = ({ data, reverse = false }) => (
  <div
    id={data.id}
    className={`flex items-center gap-12 lg:gap-20 ${reverse ? "flex-col md:flex-row-reverse" : "flex-col md:flex-row"}`}
  >
    {/* بخش متنی */}
    <div className="flex-1 text-right">
      <div
        className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl text-sm font-bold mb-6 ${data.badge.className}`}
      >
        <data.badge.Icon size={18} /> {data.badge.text}
      </div>
      <h3 className="text-3xl md:text-4xl font-black mb-6 leading-snug">
        {data.title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
        {data.description}
      </p>
      <div className="space-y-6">
        {data.points.map((point, index) => (
          <div key={index} className="flex gap-4 items-start">
            <div className={`p-2 rounded-xl ${point.className}`}>
              <point.Icon size={24} />
            </div>
            <div>
              <h4 className="font-bold text-lg mb-1">{point.title}</h4>
              <p className="text-gray-500 dark:text-gray-400 text-sm">
                {point.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
    {/* بخش گرافیکی */}
    {data.graphic}
  </div>
);

export default FeatureBlock;
