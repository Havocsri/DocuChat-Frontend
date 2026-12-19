import { useState } from "react";
import { FaCloudUploadAlt, FaFilePdf, FaTimes } from "react-icons/fa";

function UploadSection() {
  const [files, setFiles] = useState([]);

  // Select PDF files
  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const pdfFiles = selectedFiles.filter(
      (file) => file.type === "application/pdf"
    );

    setFiles((prevFiles) => [...prevFiles, ...pdfFiles]);

    e.target.value = "";
  };

  // Remove one PDF
  const handleRemove = (index) => {
    const updatedFiles = files.filter((_, i) => i !== index);
    setFiles(updatedFiles);
  };

  // Remove all PDFs
  const handleRemoveAll = () => {
    setFiles([]);
  };

  return (
    <section className="bg-white border border-gray-200 rounded-2xl p-5">

      <h2 className="text-2xl font-bold text-gray-900">
        Upload Your Documents
      </h2>

      <p className="text-gray-500 mt-2 mb-6">
        Upload multiple PDFs and get started.
      </p>

      {/* Upload Box */}
      <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center bg-blue-50">

        <FaCloudUploadAlt className="text-5xl text-blue-600 mx-auto mb-4" />

        <h3 className="font-semibold text-gray-800">
          Select your PDF documents
        </h3>

        <p className="text-sm text-gray-500 mt-2">
          Choose one or multiple PDF files
        </p>

        <label className="inline-block mt-5 px-6 py-3 bg-blue-600 text-white rounded-lg cursor-pointer hover:bg-blue-700">

          Choose PDFs

          <input
            type="file"
            accept=".pdf,application/pdf"
            multiple
            onChange={handleFileChange}
            className="hidden"
          />

        </label>
      </div>

      {/* Selected Documents */}
      {files.length > 0 && (
        <div className="mt-6">

          <div className="flex justify-between items-center mb-4">

            <h3 className="font-semibold text-gray-800">
              Selected Documents ({files.length})
            </h3>

            <button
              onClick={handleRemoveAll}
              className="text-sm text-red-500"
            >
              Remove All
            </button>

          </div>

          {/* PDF List */}
          <div className="space-y-3">

            {files.map((file, index) => (
              <div
                key={index}
                className="flex justify-between items-center border rounded-lg p-3"
              >

                <div className="flex items-center gap-3 min-w-0">

                  <FaFilePdf className="text-2xl text-red-500 shrink-0" />

                  <span className="text-sm text-gray-700 truncate">
                    {file.name}
                  </span>

                </div>

                <button
                  onClick={() => handleRemove(index)}
                  className="text-red-500 ml-3"
                >
                  <FaTimes />
                </button>

              </div>
            ))}

          </div>
        </div>
      )}

    </section>
  );
}

export default UploadSection;