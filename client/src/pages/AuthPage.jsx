/**
 * =================================================================================
 * فایل: src/pages/AuthPage.jsx
 * =================================================================================
 * @file AuthPage.jsx
 * @description کامپوننت اصلی صفحه احراز هویت (ورود و ثبت‌نام).
 * این کامپوننت به عنوان یک "Container Component" عمل می‌کند و مسئولیت‌های زیر را بر عهده دارد:
 * 1.  مدیریت تمام استیت‌ها (State) شامل داده‌های فرم، خطاها، وضعیت بارگذاری و ...
 * 2.  پیاده‌سازی منطق اعتبارسنجی (Validation Logic) در `useEffect`.
 * 3.  مدیریت ارسال فرم (Form Submission).
 * 4.  ارکستراسیون و رندر کردن کامپوننت‌های UI فرزند (AuthForm, AuthGraphicPanel).
 * @version 1.0.0
 * @date 1405/02/18
 */

import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { AuthForm, AuthGraphicPanel } from "../components/AuthPage";

/**
 * کامپوننت صفحه احراز هویت که منطق اصلی را در خود نگه می‌دارد.
 * @param {object} props - پراپرتی‌های کامپوننت.
 * @param {function(): void} props.onBack - تابعی که هنگام کلیک روی دکمه "بازگشت" فراخوانی می‌شود.
 * @returns {JSX.Element} کامپوننت کامل صفحه احراز هویت.
 */
const AuthPage = ({ onBack }) => {
  // ------------------------------------------
  // استیت‌های اصلی (Core States)
  // ------------------------------------------

  /** @state {boolean} isLogin - وضعیت فرم را بین ورود (true) و ثبت‌نام (false) تغییر می‌دهد. */
  const [isLogin, setIsLogin] = useState(true);

  /** @state {boolean} showPassword - وضعیت نمایش رمز عبور اصلی را کنترل می‌کند. */
  const [showPassword, setShowPassword] = useState(false);

  /** @state {boolean} showConfirmPassword - وضعیت نمایش فیلد تکرار رمز عبور را کنترل می‌کند. */
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // ------------------------------------------
  // استیت‌های فرم (Form Data States)
  // ------------------------------------------

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // ------------------------------------------
  // استیت‌های اعتبارسنجی و خطاها (Validation & Error States)
  // ------------------------------------------

  const [nameError, setNameError] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [confirmPasswordError, setConfirmPasswordError] = useState("");
  /** @state {boolean} isValid - وضعیت کلی اعتبارسنجی فرم را نگه می‌دارد. دکمه ارسال بر اساس آن فعال/غیرفعال می‌شود. */
  const [isValid, setIsValid] = useState(false);

  // ------------------------------------------
  // استیت‌های ارسال و بازخورد (Submission & Feedback States)
  // ------------------------------------------

  /** @state {boolean} loading - وضعیت بارگذاری هنگام ارسال فرم را مدیریت می‌کند. */
  const [loading, setLoading] = useState(false);
  /** @state {{type: string, text: string}} authMessage - پیام بازخورد (موفقیت یا خطا) پس از ارسال فرم. */
  const [authMessage, setAuthMessage] = useState({ type: "", text: "" });

  // ------------------------------------------
  // کنترل‌کننده‌های رویداد (Event Handlers)
  // ------------------------------------------

  /**
   * وضعیت فرم را بین ورود و ثبت‌نام تغییر می‌دهد و پیام‌های قبلی را پاک می‌کند.
   * @param {boolean} isLoginState - وضعیت جدید (true برای ورود، false برای ثبت‌نام).
   */
  const handleTabSwitch = (isLoginState) => {
    setIsLogin(isLoginState);
    setAuthMessage({ type: "", text: "" });
  };

  /**
   * فرم را ارسال می‌کند. یک درخواست شبیه‌سازی شده با `setTimeout` دارد.
   * @param {React.FormEvent} e - رویداد ارسال فرم.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;

    setLoading(true);
    setAuthMessage({ type: "", text: "" });

    // شبیه‌سازی یک درخواست شبکه
    // setTimeout(() => {
    //   setLoading(false);
    //   if (isLogin) {
    //     // منطق ورود شبیه‌سازی شده
    //     if (email === "test@name.com" && password === "test123") {
    //       setAuthMessage({
    //         type: "success",
    //         text: "ورود موفقیت‌آمیز! در حال انتقال...",
    //       });
    //     } else {
    //       setAuthMessage({
    //         type: "error",
    //         text: "ایمیل یا رمز عبور اشتباه است.",
    //       });
    //     }
    //   } else {
    //     // منطق ثبت‌نام شبیه‌سازی شده
    //     setAuthMessage({
    //       type: "success",
    //       text: `ثبت‌نام با موفقیت انجام شد، خوش آمدید ${name}!`,
    //     });
    //   }
    // }, 1500);
  };

  // ------------------------------------------
  // منطق اعتبارسنجی لحظه‌ای (Live Validation Logic)
  // ------------------------------------------
  useEffect(() => {
    let formIsValid = true;

    // --- اعتبارسنجی ایمیل ---
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length > 0 && !emailRegex.test(email)) {
      setEmailError("فرمت ایمیل نامعتبر است");
      formIsValid = false;
    } else {
      setEmailError("");
    }
    if (!emailRegex.test(email)) formIsValid = false;

    // --- اعتبارسنجی رمز عبور ---
    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d).{6,}$/;
    if (password.length > 0 && !passwordRegex.test(password)) {
      setPasswordError("حداقل ۶ کاراکتر، شامل حروف و عدد");
      formIsValid = false;
    } else {
      setPasswordError("");
    }
    if (!passwordRegex.test(password)) formIsValid = false;

    // --- اعتبارسنجی‌های مخصوص فرم ثبت‌نام ---
    if (!isLogin) {
      // اعتبارسنجی نام
      if (name.trim().length > 0 && name.trim().length < 2) {
        setNameError("نام باید حداقل ۲ کاراکتر باشد");
        formIsValid = false;
      } else {
        setNameError("");
      }
      if (name.trim().length < 2) formIsValid = false;

      // اعتبارسنجی تکرار رمز عبور
      if (confirmPassword.length > 0 && password !== confirmPassword) {
        setConfirmPasswordError("رمز عبور تطابق ندارد");
        formIsValid = false;
      } else {
        setConfirmPasswordError("");
      }
      if (password !== confirmPassword) formIsValid = false;
    }

    setIsValid(formIsValid);
  }, [name, email, password, confirmPassword, isLogin]);

  // ------------------------------------------
  // ساختاردهی پراپ‌ها برای ارسال به کامپوننت‌های فرزند
  // ------------------------------------------
  const formProps = {
    isLogin,
    handleTabSwitch,
    handleSubmit,
    formData: { name, email, password, confirmPassword },
    formHandlers: { setName, setEmail, setPassword, setConfirmPassword },
    formErrors: { nameError, emailError, passwordError, confirmPasswordError },
    passwordVisibility: { showPassword, showConfirmPassword },
    togglePasswordVisibility: {
      toggleShowPassword: () => setShowPassword((prev) => !prev),
      toggleShowConfirmPassword: () => setShowConfirmPassword((prev) => !prev),
    },
    authStatus: { loading, isValid, authMessage },
  };

  // ------------------------------------------
  // رندر کامپوننت
  // ------------------------------------------
  return (
    <div
      className="min-h-screen bg-[#f8fafc] dark:bg-[#08014E] flex font-sans text-gray-900 dark:text-gray-100"
      dir="rtl"
    >
      {/* دکمه بازگشت به صفحه اصلی */}
      <button
        onClick={onBack}
        className="absolute top-6 right-6 z-50 flex items-center gap-2 px-4 py-2 rounded-xl bg-white/50 dark:bg-gray-900/50 backdrop-blur-md border border-gray-200 dark:border-gray-800 text-sm font-medium hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      >
        <ArrowRight size={18} /> بازگشت
      </button>

      {/* کامپوننت فرم که تمام منطق UI را در خود دارد */}
      <AuthForm {...formProps} />

      {/* پنل گرافیکی سمت چپ که وضعیت اعتبارسنجی را نمایش می‌دهد */}
      <AuthGraphicPanel isValid={isValid} />
    </div>
  );
};

export default AuthPage;
