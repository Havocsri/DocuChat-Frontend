import {FaFilePdf, FaRobot,FaComments, FaBolt} from "react-icons/fa";

function Features() {

  const features = [
    {
      icon: <FaFilePdf />,
      title: "Multiple PDF Uploads",
      description: "Upload multiple PDF documents and access them in one place."
    },
    {
      icon: <FaRobot />,
      title: "AI-Powered Answers",
      description: "Get intelligent answers based on your uploaded documents."
    },
    {
      icon: <FaComments />,
      title: "Document-Based Chat",
      description: "Ask questions and interact with your PDF documents."
    },
    {
      icon: <FaBolt />,
      title: "Quick Responses",
      description: "Get relevant information from your documents quickly."
    }
  ];

  return (
    <section
      id="features"
      className="w-full px-6 py-16 bg-gray-50 dark:bg-black"
    >

      <div className="w-full px-6">

        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Features
          </h2>

          <p className="text-gray-500 mt-3 dark:text-gray-400">
            Everything you need to interact with your documents.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">

          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white border border-gray-200 rounded-xl p-6 min-h-64 hover:shadow-md cursor-pointer transition dark:bg-black dark:border-zinc-700"
            >

              <div className="text-3xl text-blue-600 mb-4">
                {feature.icon}
              </div>

              <h3 className="text-lg font-semibold text-gray-900 mb-2 dark:text-white">
                {feature.title}
              </h3>

              <p className="text-sm text-gray-500 leading-6 dark:text-gray-400">
                {feature.description}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}

export default Features;