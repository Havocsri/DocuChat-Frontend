import { FaRobot } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <FaRobot className="text-2xl text-blue-600" />

          <h1 className="text-xl font-bold text-gray-900">
            DocuChat
          </h1>
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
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
        <button className="px-4 py-2 rounded-lg border border-gray-300 text-sm hover:bg-gray-100">
          Theme
        </button>

      </div>
    </nav>
  );
}

export default Navbar;