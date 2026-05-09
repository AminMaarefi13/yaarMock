import { BrowserRouter as Router } from "react-router-dom";
import AppRoutes from "./AppRoutes";
import { useTheme } from "./context/ThemeContext"; // فقط useTheme را نیاز داریم

function App() {
  // حالا این خط بدون خطا کار می‌کند چون App فرزند ThemeProvider است
  const { isDark } = useTheme();

  return (
    <div className={isDark ? "dark" : ""} dir="rtl">
      <Router>
        <AppRoutes />
      </Router>
    </div>
  );
}

export default App;
