// src/context/ThemeContext.jsx

import { createContext, useState, useContext } from "react";

// 1. یک Context جدید ایجاد می‌کنیم. مقدار اولیه (fallback) می‌تواند null یا یک آبجکت پیش‌فرض باشد.
const ThemeContext = createContext(null);

// 2. یک کامپوننت Provider ایجاد می‌کنیم که استیت را مدیریت و فراهم می‌کند.
export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(true); // استیت در اینجا مدیریت می‌شود

  // تابعی برای تغییر تم
  const toggleTheme = () => {
    setIsDark((prevIsDark) => !prevIsDark);
  };

  // مقداری که می‌خواهیم در کل اپ به اشتراک بگذاریم
  const value = {
    isDark,
    toggleTheme, // تابع را هم به اشتراک می‌گذاریم
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

// 3. یک هوک سفارشی (Custom Hook) برای استفاده راحت‌تر از Context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === null) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
