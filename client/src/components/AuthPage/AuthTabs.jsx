/**
 * =================================================================================
 * فایل: src/components/AuthPage/AuthTabs.jsx
 * =================================================================================
 * @file AuthTabs.jsx
 * @description کامپوننت تب‌های "ورود" و "ثبت‌نام".
 * این کامپوننت به کاربر اجازه می‌دهد بین فرم ورود و فرم ثبت‌نام جابجا شود.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { LogIn, UserPlus } from "lucide-react";

/**
 * کامپوننت تب‌ها برای جابجایی بین حالت ورود و ثبت‌نام.
 *
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {boolean} props.isLogin - مشخص می‌کند که آیا تب "ورود" فعال است یا خیر.
 * @param {function(boolean): void} props.onTabSwitch - تابعی که هنگام کلیک روی تب‌ها فراخوانی می‌شود و وضعیت را تغییر می‌دهد.
 * @returns {JSX.Element} کامپوننت تب‌های رندر شده.
 */
const AuthTabs = ({ isLogin, onTabSwitch }) => {
  // کلاس‌های پایه برای هر دو دکمه تب
  const baseButtonClass =
    "flex-1 py-2.5 text-sm font-bold rounded-xl transition-all flex items-center justify-center gap-2";
  // کلاس‌ها برای دکمه غیرفعال
  const inactiveButtonClass =
    "text-gray-500 hover:text-gray-900 dark:hover:text-gray-300";

  return (
    <div className="flex p-1 bg-gray-100 dark:bg-gray-900 rounded-2xl mb-8 border border-gray-200 dark:border-gray-800">
      {/* دکمه ورود */}
      <button
        type="button"
        onClick={() => onTabSwitch(true)}
        className={`${baseButtonClass} ${
          isLogin
            ? "bg-white dark:bg-[#111] text-blue-600 dark:text-blue-400 shadow-sm"
            : inactiveButtonClass
        }`}
      >
        <LogIn size={16} /> ورود
      </button>

      {/* دکمه ثبت‌نام */}
      <button
        type="button"
        onClick={() => onTabSwitch(false)}
        className={`${baseButtonClass} ${
          !isLogin
            ? "bg-white dark:bg-[#111] text-purple-600 dark:text-purple-400 shadow-sm"
            : inactiveButtonClass
        }`}
      >
        <UserPlus size={16} /> ثبت‌نام
      </button>
    </div>
  );
};

export default AuthTabs;
