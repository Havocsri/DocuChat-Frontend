import { useState, useEffect } from "react";
import { FaRobot, FaMoon, FaSun } from "react-icons/fa";

function Navbar() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50 dark:bg-black dark:border-zinc-700">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <FaRobot className="text-2xl text-blue-600" />

          <h1 className="text-xl font-bold text-gray-900 dark:text-white">
            DocuChat
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600 dark:text-gray-300">
          <a href="#home" className="hover:text-blue-600">
            Home
          </a>

          <a href="#features" className="hover:text-blue-600">
            Features
          </a>

          <a href="#how-it-works" className="hover:text-blue-600">
            How It Works
          </a>
        </div>

        {/* Theme Button */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm text-gray-700 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>

      </div>
    </nav>
  );
}

export default Navbar;