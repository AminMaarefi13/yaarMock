/**
 * @file LandingPage.jsx
 * @description این فایل کامپوننت اصلی صفحه فرود (Landing Page) را تعریف می‌کند که به عنوان نقطه ورود اصلی کاربران عمل می‌کند.
 * این کامپوننت استیت‌های سطح بالا مانند تم (تاریک/روشن) و جابجایی بین محتوای اصلی و صفحه احراز هویت را مدیریت می‌کند.
 * @version 1.0.0
 * @date 1405/02/18
 */

// ==========================================
// ایمپورت‌ها (Imports)
// ==========================================

// هسته ری‌اکت
import { useState } from "react";

// کامپوننت‌های اختصاصی پروژه
import CustomScrollBar from "../UI/CustomScrollBar";
import AuthPage from "./AuthPage";
import NeuralNetworkBackground from "../components/LandingPage/NeuralNetworkBackground";
import HeroSection from "../components/LandingPage/HeroSection";
import FeaturesSection from "../components/LandingPage/FeaturesSection";
import Footer from "../components/LandingPage/Footer";
import Navbar from "../components/LandingPage/Navbar";

// فایل‌های استایل
import "../App.css";

// ==========================================
// کامپوننت LandingPage
// ==========================================

/**
 * رندر کننده صفحه کامل فرود، شامل نوبار، بخش اصلی (Hero)، بخش ویژگی‌ها و فوتر.
 * این کامپوننت همچنین جابجایی به و از صفحه احراز هویت را مدیریت می‌کند.
 *
 * @returns {JSX.Element} کامپوننت رندر شده LandingPage.
 */
const LandingPage = () => {
  // ------------------------------------------
  // مدیریت استیت (State Management)
  // ------------------------------------------

  /**
   * @state {boolean} isDark - تم صفحه را کنترل می‌کند. `true` برای حالت تاریک و `false` برای حالت روشن.
   * این استیت به کامپوننت‌های فرزند که به تم وابسته هستند، پاس داده می‌شود.
   */
  /**
   * @state {boolean} showAuthPage - نمایش بین صفحه اصلی فرود و صفحه احراز هویت را تغییر می‌دهد.
   * `true` کامپوننت AuthPage را نمایش می‌دهد و `false` محتوای اصلی را.
   */
  const [showAuthPage, setShowAuthPage] = useState(false);

  // ------------------------------------------
  // منطق رندر (Render Logic)
  // ------------------------------------------

  return (
    // کانتینر اصلی برای کل نمای اپلیکیشن.
    // کلاس 'dark' را برای تغییر تم اعمال کرده و جهت متن را راست-به-چپ (RTL) تنظیم می‌کند.
    <div>
      {/* یک کامپوننت اسکرول‌بار سفارشی برای استایل‌دهی یکپارچه در مرورگرهای مختلف. */}
      <CustomScrollBar />

      {/* 
        رندر شرطی بر اساس استیت `showAuthPage`.
        پراپرتی `key` در اینجا بسیار حیاتی است. این پراپرتی به ری‌اکت اطمینان می‌دهد که هر نما را
        به عنوان یک کامپوننت مجزا در نظر بگیرد و به انیمیشن‌های CSS (مانند `animate-page-transition`)
        اجازه دهد که در زمان تغییر فعال شوند.
      */}
      {showAuthPage ? (
        // دربرگیرنده نمای صفحه احراز هویت
        <div key="auth-page" className="animate-page-transition min-h-screen">
          <AuthPage onBack={() => setShowAuthPage(false)} />
        </div>
      ) : (
        // دربرگیرنده نمای اصلی صفحه فرود
        <div
          key="landing-page"
          className="animate-page-transition flex flex-col min-h-screen"
        >
          {/* 
            بخش محتوای اصلی که رشد کرده و فضای موجود را پر می‌کند.
            رنگ پس‌زمینه، رنگ متن و انیمیشن‌های تغییر تم را مدیریت می‌کند.
            این یک flex container برای موقعیت‌دهی فرزندان است و `relative` برای لایه‌بندی افکت‌های پس‌زمینه استفاده شده.
          */}
          <div className="flex-grow bg-[#f8fafc] dark:bg-[#08014E] text-gray-900 dark:text-gray-100 transition-colors duration-500 font-sans overflow-x-hidden relative flex flex-col items-center">
            {/* رندر کردن پس‌زمینه شبکه عصبی تعاملی. */}
            {/* <NeuralNetworkBackground /> */}

            {/* 
              افکت‌های نوری تزیینی در محیط.
              این المان‌ها به صورت `absolute` پشت محتوا قرار گرفته و از فیلتر `blur` برای
              ایجاد یک افکت نورانی و نرم استفاده می‌کنند. `pointer-events-none` تضمین می‌کند
              که این افکت‌ها با تعاملات کاربر تداخل نداشته باشند.
            */}
            <div className="absolute top-[10%] left-[5%] w-[40vw] h-[40vw] bg-purple-500/10 dark:bg-purple-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>
            <div className="absolute top-[25%] right-[10%] w-[35vw] h-[35vw] bg-blue-500/10 dark:bg-blue-600/10 blur-[150px] rounded-full pointer-events-none z-0"></div>

            {/* نوار ناوبری (Navbar) در بالای صفحه. */}
            <Navbar onAuthClick={() => setShowAuthPage(true)} />

            {/* بخش Hero: محتوای اصلی و معرف صفحه. */}
            <HeroSection onAuthClick={() => setShowAuthPage(true)} />

            {/* بخش ویژگی‌ها: نمایش ویژگی‌های کلیدی محصول. */}
            <FeaturesSection />
          </div>

          {/* بخش فوتر در پایین صفحه. */}
          <Footer onAuthClick={() => setShowAuthPage(true)} />
        </div>
      )}
    </div>
  );
};

export default LandingPage;
