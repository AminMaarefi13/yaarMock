/**
 * =================================================================================
 * فایل: src/components/AuthPage/AuthForm.jsx
 * =================================================================================
 * @file AuthForm.jsx
 * @description کامپوننت اصلی فرم احراز هویت.
 * این کامپوننت شامل عنوان، تب‌ها، فیلدهای ورودی و دکمه ارسال است.
 * تمام داده‌ها و کنترل‌کننده‌ها را از کامپوننت والد (AuthPage) به عنوان prop دریافت می‌کند.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React from "react";
import { Mail, Lock, User, CheckCircle2, AlertCircle } from "lucide-react";
import AuthInput from "./AuthInput";
import AuthTabs from "./AuthTabs";

/**
 * فرم کامل احراز هویت شامل تمام فیلدها و منطق نمایش.
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @returns {JSX.Element}
 */
const AuthForm = ({
  isLogin,
  handleTabSwitch,
  handleSubmit,
  formData,
  formHandlers,
  formErrors,
  passwordVisibility,
  togglePasswordVisibility,
  authStatus,
}) => {
  const { name, email, password, confirmPassword } = formData;
  const { setName, setEmail, setPassword, setConfirmPassword } = formHandlers;
  const { nameError, emailError, passwordError, confirmPasswordError } =
    formErrors;
  const { showPassword, showConfirmPassword } = passwordVisibility;
  const { toggleShowPassword, toggleShowConfirmPassword } =
    togglePasswordVisibility;
  const { loading, isValid, authMessage } = authStatus;

  return (
    <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 relative z-10 overflow-y-auto">
      <div className="w-full max-w-md my-auto">
        {/* بخش عنوان */}
        <div className="text-center mb-10 mt-12 lg:mt-0">
          <h2 className="text-3xl font-black mb-2">
            {isLogin ? "خوش آمدید" : "شروع یادگیری"}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            {isLogin
              ? "برای ورود به کلاس‌ها اطلاعات خود را وارد کنید."
              : "با ایجاد حساب کاربری، مسیر یادگیری هوش مصنوعی را آغاز کنید."}
          </p>
        </div>

        {/* تب‌های ورود / ثبت‌نام */}
        <AuthTabs isLogin={isLogin} onTabSwitch={handleTabSwitch} />

        {/* فرم اصلی */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* فیلد نام (فقط در حالت ثبت‌نام) */}
          {!isLogin && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <AuthInput
                id="name"
                label="نام"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="نام و نام خانوادگی"
                icon={User}
                error={nameError}
              />
            </div>
          )}

          {/* فیلد ایمیل */}
          <AuthInput
            id="email"
            label="آدرس ایمیل"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            icon={Mail}
            error={emailError}
            dir="ltr"
          />

          {/* فیلد رمز عبور */}
          <AuthInput
            id="password"
            label="رمز عبور"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            // placeholder="••••••••"
            icon={Lock}
            error={passwordError}
            showPasswordToggle
            isPasswordVisible={showPassword}
            onPasswordToggle={toggleShowPassword}
            dir="ltr"
          />

          {/* فیلد تکرار رمز عبور (فقط در حالت ثبت‌نام) */}
          {!isLogin && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <AuthInput
                id="confirmPassword"
                label="تکرار رمز عبور"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                // placeholder="••••••••"
                icon={Lock}
                error={confirmPasswordError}
                showPasswordToggle
                isPasswordVisible={showConfirmPassword}
                onPasswordToggle={toggleShowConfirmPassword}
                dir="ltr"
              />
            </div>
          )}

          {/* نمایش پیام‌های موفقیت یا خطا */}
          {authMessage.text && (
            <div
              className={`p-3 rounded-xl text-sm flex items-center gap-2 ${
                authMessage.type === "error"
                  ? "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/50"
                  : "bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 border border-green-100 dark:border-green-900/50"
              }`}
            >
              {authMessage.type === "error" ? (
                <AlertCircle size={18} />
              ) : (
                <CheckCircle2 size={18} />
              )}
              {authMessage.text}
            </div>
          )}

          {/* دکمه ارسال فرم */}
          <button
            type="submit"
            disabled={!isValid || loading}
            className={`w-full py-3.5 mt-2 rounded-xl font-bold text-white transition-all flex justify-center items-center gap-2 shadow-lg ${
              !isValid || loading
                ? "bg-gray-400 dark:bg-gray-700 cursor-not-allowed shadow-none"
                : "bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-blue-500/25 hover:-translate-y-0.5"
            }`}
          >
            {loading ? (
              <span className="animate-pulse">در حال پردازش...</span>
            ) : isLogin ? (
              "ورود به حساب"
            ) : (
              "ایجاد حساب کاربری"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AuthForm;
