import React from "react";

const CustomScrollBar = () => {
  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
      /* عرض و ضخامت اسکرول‌بار */
      ::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }

      /* پس‌زمینه مسیر اسکرول‌بار (Track) */
      ::-webkit-scrollbar-track {
        background: #050505; 
        border-radius: 10px;
      }

      /* بدنه اصلی اسکرول‌بار (Thumb) */
      ::-webkit-scrollbar-thumb {
        background: linear-gradient(to bottom, #7e22ce, #2563eb); /* گرادیان بنفش به آبی */
        border-radius: 10px;
        border: 2px solid #050505; /* ایجاد فاصله ظریف با لبه‌ها */
      }

      /* حالت هاور (Hover) اسکرول‌بار */
      ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(to bottom, #9333ea, #3b82f6); /* روشن‌تر در حالت هاور */
      }

      /* استایل برای فایرفاکس */
      * {
        scrollbar-width: thin;
        scrollbar-color: #260543 #050505;
      }
    `,
      }}
    />
  );
};

export default CustomScrollBar;
