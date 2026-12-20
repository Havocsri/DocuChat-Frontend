import { FaFilePdf, FaFileAlt, FaBrain, FaComments } from "react-icons/fa";

function HowItWorks() {
  const steps = [
    {
      icon: <FaFilePdf />,
      title: "Upload PDF",
      description: "Upload your PDF documents to DocuChat.",
    },
    {
      icon: <FaFileAlt />,
      title: "Text Extraction",
      description: "Text is extracted and divided into smaller chunks.",
    },
    {
      icon: <FaBrain />,
      title: "AI Processing",
      description: "AI processes your documents to understand their content.",
    },
    {
      icon: <FaComments />,
      title: "Ask Questions",
      description: "Ask questions and get answers from your documents.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="w-full py-5 px-6 bg-white dark:bg-black"
    >
      <h2 className="text-3xl font-bold text-center mb-3 text-gray-900 dark:text-white">
        How It Works
      </h2>

      <p className="text-center text-gray-500 mb-12 dark:text-gray-400">
        Get answers from your documents in four simple steps.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <div
            key={index}
            className="text-center p-6 rounded-xl border border-gray-200 hover:shadow-md transition cursor-pointer dark:bg-black dark:border-zinc-700"
          >
            <div className="text-3xl flex justify-center mb-4 text-blue-600">
              {step.icon}
            </div>

            <h3 className="font-semibold text-lg mb-2 text-gray-900 dark:text-white">
              {step.title}
            </h3>

            <p className="text-gray-500 text-sm dark:text-gray-400">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HowItWorks;