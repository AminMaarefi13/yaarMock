/**
 * =================================================================================
 * فایل: src/components/LandingPage/InteractiveIDE.jsx
 * =================================================================================
 * @file InteractiveIDE.jsx
 * @description کامپوننت شبیه‌ساز یک محیط توسعه یکپارچه (IDE) تعاملی.
 * این کامپوننت یک بلاک کد و یک ترمینال خروجی را نمایش می‌دهد. با کلیک روی
 * دکمه "اجرای کد"، یک انیمیشن شبیه‌سازی شده از آموزش یک مدل یادگیری ماشین
 * در ترمینال نمایش داده می‌شود.
 * @version 1.0.0
 * @date 1405/02/18
 */

import React, { useState, useRef, useEffect } from "react";
import { Terminal, Play } from "lucide-react";

/**
 * شبیه‌ساز IDE برای نمایش تعاملی اجرای کد.
 * @returns {JSX.Element} کامپوننت رندر شده InteractiveIDE.
 */
const InteractiveIDE = () => {
  /** @state {boolean} isRunning - وضعیت اجرای شبیه‌سازی را کنترل می‌کند (برای غیرفعال کردن دکمه). */
  const [isRunning, setIsRunning] = useState(false);
  /** @state {string} codeOutput - متنی که در ترمینال خروجی نمایش داده می‌شود. */
  const [codeOutput, setCodeOutput] = useState("");

  const terminalRef = useRef(null);

  // این `useEffect` اطمینان حاصل می‌کند که ترمینال همیشه به پایین‌ترین قسمت اسکرول شود
  // تا آخرین خروجی‌ها قابل مشاهده باشند.
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [codeOutput]);

  /** تابع کمکی برای ایجاد تأخیر. */
  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  /**
   * با کلیک روی دکمه "اجرای کد" فراخوانی می‌شود و فرآیند شبیه‌سازی را آغاز می‌کند.
   */
  const handleRunCode = async () => {
    if (isRunning) return;
    setIsRunning(true);
    let currentText = "Initializing TensorFlow...\nAllocating memory...\n\n";
    setCodeOutput(currentText);
    await sleep(1000);

    const totalEpochs = 20;
    for (let i = 1; i <= totalEpochs; i++) {
      const loss = (1.2 / i + Math.random() * 0.05).toFixed(4);
      const accuracy = Math.min(
        0.99,
        0.5 + i * 0.02 + Math.random() * 0.02,
      ).toFixed(4);
      currentText += `Epoch ${i}/${totalEpochs} - loss: ${loss} - accuracy: ${accuracy}\n`;
      setCodeOutput(currentText);
      await sleep(350);
    }

    currentText += `\n> Model Training Complete.\n> Final Accuracy: ${((0.85 + Math.random() * 0.1) * 100).toFixed(2)}%`;
    setCodeOutput(currentText);
    setIsRunning(false);
  };

  return (
    // کانتینر اصلی با افکت شیشه‌ای (frosted glass) و درخشش در هنگام هاور.
    <div className="w-full max-w-[800px] p-2 rounded-[2rem] bg-white/40 dark:bg-gray-900/40 backdrop-blur-xl border border-white/60 dark:border-gray-800/60 shadow-2xl relative group">
      {/* لایه درخشش که با هاور نمایان می‌شود */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none"></div>

      {/* پنجره اصلی IDE با گوشه‌های گرد و سایه داخلی */}
      <div
        className="bg-white dark:bg-[#0a0a0a] rounded-3xl overflow-hidden border border-gray-100 dark:border-gray-800/80 text-left relative z-10 shadow-inner"
        dir="ltr"
      >
        {/* هدر پنجره */}
        <div className="flex border-b border-gray-100 dark:border-gray-800/80 bg-gray-50/50 dark:bg-[#111]/50 px-5 py-3 text-xs text-gray-500 items-center justify-between">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
            <div className="w-3 h-3 rounded-full bg-green-400"></div>
          </div>
          <div className="flex items-center gap-2 font-mono">
            <Terminal size={14} /> train_model.py
          </div>
        </div>

        {/* بدنه IDE شامل کد و ترمینال خروجی */}
        <div className="p-4 sm:p-5 grid md:grid-cols-2 gap-4">
          {/* ستون کد */}
          <div className="relative text-[11px] sm:text-sm font-mono text-gray-700 dark:text-gray-300">
            <pre className="leading-loose whitespace-pre-wrap">
              <span className="text-purple-600 dark:text-purple-400">
                import
              </span>{" "}
              tensorflow{" "}
              <span className="text-purple-600 dark:text-purple-400">as</span>{" "}
              tf
              <br />
              <span className="text-gray-400 dark:text-gray-500">
                # Build Neural Network
              </span>
              <br />
              model = tf.keras.Sequential([
              <br />
              {"  "}tf.keras.layers.Dense(
              <span className="text-orange-500">128</span>, activation=
              <span className="text-green-600 dark:text-green-400">'relu'</span>
              )
              <br />
              ])
              <br />
              model.fit(data, epochs=<span className="text-orange-500">20</span>
              )
            </pre>
            <button
              onClick={handleRunCode}
              disabled={isRunning}
              className={`mt-4 px-5 py-2.5 rounded-2xl bg-gray-900 dark:bg-white text-white dark:text-black font-medium text-xs transition-all flex items-center gap-2 ${isRunning ? "opacity-50 cursor-not-allowed" : "hover:scale-105 active:scale-95"}`}
            >
              <Play size={12} fill="currentColor" />
              {isRunning ? "در حال پردازش..." : "اجرای کد"}
            </button>
          </div>

          {/* ستون ترمینال خروجی */}
          <div
            ref={terminalRef}
            className="md:border-l border-t md:border-t-0 mt-4 md:mt-0 pt-4 md:pt-0 border-gray-100 dark:border-gray-800/80 md:pl-5 text-[10px] sm:text-xs font-mono text-gray-500 dark:text-gray-400 whitespace-pre-wrap break-words flex flex-col justify-start max-h-[220px] overflow-y-auto custom-scrollbar scroll-smooth"
          >
            {codeOutput || "> سیستم منتظر اجرای اسکریپت..."}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveIDE;
