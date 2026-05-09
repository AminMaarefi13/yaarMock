/**
 * =================================================================================
 * فایل: src/components/AuthPage/AuthInput.jsx
 * =================================================================================
 * @file AuthInput.jsx
 * @description کامپوننت ورودی (Input) قابل استفاده مجدد برای فرم احراز هویت.
 * این کامپوننت شامل لیبل، آیکون، ورودی اصلی و نمایش پیام خطا است.
 * همچنین قابلیت نمایش/مخفی کردن رمز عبور را نیز مدیریت می‌کند.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { Eye, EyeOff, AlertCircle } from "lucide-react";

/**
 * یک فیلد ورودی فرم به همراه آیکون، لیبل، اعتبارسنجی و قابلیت تغییر نمایش رمز عبور.
 *
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {string} props.id - شناسه منحصر به فرد برای input و label.
 * @param {string} props.label - متن لیبل که بالای فیلد نمایش داده می‌شود.
 * @param {string} props.type - نوع input (مثلاً 'text', 'email', 'password').
 * @param {string} props.value - مقدار فعلی فیلد ورودی.
 * @param {function(React.ChangeEvent<HTMLInputElement>): void} props.onChange - تابع کنترل کننده برای تغییر مقدار ورودی.
 * @param {string} props.placeholder - متنی که در صورت خالی بودن ورودی نمایش داده می‌شود.
 * @param {React.ElementType} props.icon - آیکون Lucide که در سمت راست ورودی قرار می‌گیرد.
 * @param {string} [props.error] - پیام خطا برای نمایش در صورت نامعتبر بودن ورودی.
 * @param {boolean} [props.showPasswordToggle=false] - آیا دکمه نمایش/مخفی کردن رمز عبور نمایش داده شود؟
 * @param {boolean} [props.isPasswordVisible=false] - وضعیت فعلی نمایش رمز عبور.
 * @param {function(): void} [props.onPasswordToggle] - تابع برای تغییر وضعیت نمایش رمز عبور.
 * @param {'ltr' | 'rtl'} [props.dir='rtl'] - جهت نوشتار ورودی.
 * @returns {JSX.Element} کامپوننت فیلد ورودی رندر شده.
 */
const AuthInput = ({
  id,
  label,
  type,
  value,
  onChange,
  placeholder,
  icon: Icon,
  error,
  showPasswordToggle = false,
  isPasswordVisible = false,
  onPasswordToggle,
  dir = "rtl",
}) => {
  // کلاس‌های Tailwind برای استایل‌دهی بر اساس وجود خطا
  const inputBorderClass = error
    ? "border-red-500"
    : "border-gray-200 dark:border-gray-800";

  // برای فیلدهای رمز عبور که چپ‌چین هستند و فونت مونو دارند، کلاس‌های خاصی اضافه می‌شود.
  const passwordSpecificClasses =
    showPasswordToggle && dir === "ltr"
      ? "text-left font-mono tracking-widest pl-10"
      : "pl-4";

  return (
    <div className="space-y-1">
      {/* لیبل ورودی */}
      <label
        htmlFor={id}
        className="text-sm font-medium text-gray-700 dark:text-gray-300 pl-1"
      >
        {label}
      </label>

      {/* کانتینر برای ورودی و آیکون‌ها جهت موقعیت‌دهی relative */}
      <div className="relative flex items-center">
        {/* آیکون اصلی در سمت راست ورودی */}
        <Icon className="absolute right-3 text-gray-400" size={20} />

        <input
          id={id}
          type={
            showPasswordToggle
              ? isPasswordVisible
                ? "text"
                : "password"
              : type
          }
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full bg-white dark:bg-[#0a0a0a] border ${inputBorderClass} text-gray-900 dark:text-white rounded-xl py-3 pr-10 ${passwordSpecificClasses} focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all`}
          dir={dir}
        />

        {/* دکمه تغییر وضعیت نمایش رمز عبور (در صورت نیاز) */}
        {showPasswordToggle && (
          <button
            type="button"
            onClick={onPasswordToggle}
            className="absolute left-3 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
            aria-label={
              isPasswordVisible ? "مخفی کردن رمز عبور" : "نمایش رمز عبور"
            }
          >
            {isPasswordVisible ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

      {/* نمایش پیام خطا در صورت وجود */}
      {error && (
        <div className="flex items-center gap-1 text-xs text-red-500 mt-1 animate-in fade-in">
          <AlertCircle size={14} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default AuthInput;
