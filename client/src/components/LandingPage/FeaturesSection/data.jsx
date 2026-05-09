/**
 * =================================================================================
 * فایل: src/components/LandingPage/FeaturesSection/data.jsx
 * =================================================================================
 * @file data.jsx
 * @description داده‌های استاتیک برای بخش ویژگی‌ها (FeaturesSection).
 * این فایل شامل محتوای متنی و آیکون‌های مورد نیاز برای بخش‌های مدرسین و فراگیران است.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { CheckCircle2, BarChart3, Code2, Users, Code } from "lucide-react";
import TeachersGraphic from "./TeachersGraphic";
import StudentsGraphic from "./StudentsGraphic";

export const teachersData = {
  id: "teachers",
  badge: {
    Icon: Users,
    text: "ویژه مدرسین",
    className:
      "bg-blue-100 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  title: "مدیریت کلاس و تصحیح خودکار، بدون دغدغه",
  description:
    "کلاس خود را با یک کلیک بسازید، کد دعوت را به فراگیران بدهید و تمرین‌ها را تعریف کنید. سیستم هوشمند ما کدهای پایتون فراگیران را در لحظه اجرا و نمره‌دهی می‌کند.",
  points: [
    {
      Icon: CheckCircle2,
      title: "تصحیح خودکار کدها",
      text: "ارزیابی خروجی کدهای فراگیران بر اساس تست‌کیس‌های شما.",
      className:
        "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
    },
    {
      Icon: BarChart3,
      title: "داشبورد تحلیلی",
      text: "رصد میزان پیشرفت و نقاط ضعف فراگیران در یک نگاه.",
      className:
        "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
    },
  ],
  graphic: <TeachersGraphic />,
};

export const studentsData = {
  id: "students",
  badge: {
    Icon: Code,
    text: "ویژه فراگیران",
    className:
      "bg-purple-100 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400",
  },
  title: "یادگیری تعاملی در محیطی واقعی",
  description:
    "نیازی به نصب پایتون یا کتابخانه‌های سنگین روی سیستم خود ندارید. مستقیم در مرورگرتان کد بزنید، تمرین‌های کلاس را حل کنید و بازخورد آنی بگیرید.",
  points: [
    {
      Icon: Code2,
      title: "محیط توسعه ابری (IDE)",
      text: "پشتیبانی کامل از کتابخانه‌های هوش مصنوعی مانند TensorFlow و PyTorch.",
      className:
        "bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
    },
    {
      Icon: CheckCircle2,
      title: "بازخورد لحظه‌ای",
      text: "به محض اجرای کد، خطاها را ببینید و مسیر درست را پیدا کنید.",
      className:
        "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
    },
  ],
  graphic: <StudentsGraphic />,
};
