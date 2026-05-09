/**
 * =================================================================================
 * فایل: src/components/LandingPage/FeaturesSection/FeaturesSection.jsx
 * =================================================================================
 * @file FeaturesSection.jsx
 * @description بخش نمایش ویژگی‌های کلیدی پلتفرم برای مدرسین و فراگیران.
 * این کامپوننت به عنوان هماهنگ‌کننده اصلی عمل می‌کند.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { studentsData, teachersData } from "./FeaturesSection/data";
import FeatureBlock from "./FeaturesSection/FeatureBlock";

const FeaturesSection = () => (
  <div
    id="features"
    className="max-w-[1100px] w-full px-6 py-24 flex flex-col gap-32 relative z-10"
  >
    <FeatureBlock data={teachersData} />
    <FeatureBlock data={studentsData} reverse />
  </div>
);

export default FeaturesSection;
