import { FaRobot } from "react-icons/fa";

function Footer() {
  return (
    <footer className="relative w-full bg-gray-900 px-6 py-8 border-t text-white border-gray-200 dark:bg-black dark:border-zinc-700">

      {/* Back to Top */}
      <a
        href="#home"
        className="absolute top-8 right-6 text-3xl bg-blue-600 text-white rounded-full px-3 transition hover:scale-107"
      >
        ↑
      </a>

      <div className="text-center">

        <h2 className="text-xl font-bold flex items-center justify-center gap-2">
          <FaRobot /> DocuChat
        </h2>

        <p className="text-gray-500 text-sm mt-2 dark:text-gray-400">
          Chat with your PDFs using AI.
        </p>

        <div className="flex justify-center gap-6 mt-5 text-sm text-gray-500 dark:text-gray-400">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#features" className="hover:text-white">Features</a>
          <a href="#how-it-works" className="hover:text-white">How It Works</a>
        </div>

        <p className="text-gray-500 text-sm mt-5 dark:text-gray-400">
          Powered by AI
        </p>

        <div className="border-t border-gray-200 mt-6 pt-5 dark:border-zinc-700">
          <p className="text-gray-400 text-xs">
            © 2026 DocuChat. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;