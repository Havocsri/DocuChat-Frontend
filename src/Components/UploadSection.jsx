import { useState } from "react";
import { FaCloudUploadAlt, FaFilePdf, FaTimes } from "react-icons/fa";
import { toast } from "react-toastify";
import API from "../API/Api";

function UploadSection({ setDocumentIds }) {
  const [files, setFiles] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [loading, setLoading] = useState(false);

  // Select PDF files
  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    const validFiles = [];

    selectedFiles.forEach((file) => {
      if (file.type !== "application/pdf") {
        toast.error(`${file.name} is not a PDF file`);
      }
      else if (file.size > 5 * 1024 * 1024) {
        toast.error(`${file.name} exceeds 5 MB limit`);
      }
      else {
        validFiles.push(file);
      }
    });

    setFiles((prevFiles) => [...prevFiles, ...validFiles]);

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

  // Upload PDFs
  const handleUpload = async () => {
    if (files.length === 0) {
      toast.error("Please select PDF files");
      return;
    }

    const formData = new FormData();

    files.forEach((file) => {
      formData.append("document", file);
    });

    try {
      setLoading(true);

      const response = await API.post("/documents/upload", formData);

      setUploadedFiles((prev) => [
        ...prev,
        ...response.data.documents
      ]);

      setFiles([]);

      toast.success(response.data.message);

      const newDocumentIds = response.data.documents.map(
        (doc) => doc.documentId
      );

      setDocumentIds((prevDocumentIds) => [
        ...prevDocumentIds,
        ...newDocumentIds,
      ]);

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Upload failed"
      );
    } finally {
      setLoading(false);
    }
  };

  // Remove uploaded PDF
const handleDeleteUploaded = async (documentId, fileName) => {
    try {
       await API.delete(`/documents/${documentId}`, {
  data: {
    file: fileName
  }
});

        setUploadedFiles((prev) =>
            prev.filter((file) => file.documentId !== documentId)
        );

        setDocumentIds((prev) =>
            prev.filter((id) => id !== documentId)
        );

        toast.success("Document deleted successfully");

    } catch (error) {
        toast.error(
            error.response?.data?.message || "Document deletion failed"
        );
    }
};
  

  return (
    <section className="bg-white border border-gray-200 rounded-2xl p-5 dark:border-zinc-700 dark:text-white dark:bg-black">

      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
        Upload Your Documents
      </h2>

      <p className="text-gray-500 mt-2 mb-6 dark:text-gray-400">
        Upload multiple PDFs and get started.
      </p>

      {/* Upload Box */}
      <div className="border-2 border-dashed border-blue-300 rounded-xl p-8 text-center bg-blue-50 dark:border-blue-700 dark:bg-gray-800">

        <FaCloudUploadAlt className="text-5xl text-blue-600 mx-auto mb-4" />

        <h3 className="font-semibold text-gray-800 dark:text-white">
          Select your PDF documents
        </h3>

        <p className="text-sm text-gray-500 mt-2 dark:text-gray-400">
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
            <h3 className="font-semibold text-gray-800 dark:text-white">
              Selected Documents ({files.length})
            </h3>

            <button
              onClick={handleRemoveAll}
              className="text-sm text-red-500"
            >
              Remove All
            </button>
          </div>

          <div className="space-y-3">
            {files.map((file, index) => (
              <div
                key={index}
                className="flex justify-between items-center border rounded-lg p-3 dark:border-zinc-700 dark:bg-gray-800"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <FaFilePdf className="text-2xl text-red-500 shrink-0" />

                  <span className="text-sm text-gray-700 truncate dark:text-gray-300">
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

          <button
            onClick={handleUpload}
            disabled={loading}
            className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Upload Documents"}
          </button>

        </div>
      )}

      {/* Uploaded Documents */}
      {uploadedFiles.length > 0 && (
        <div className="mt-6">

          <h3 className="font-semibold text-gray-800 mb-4 dark:text-white">
            Uploaded Documents ({uploadedFiles.length})
          </h3>

          {uploadedFiles.map((file) => (
       <div
         key={file.documentId}
         className="flex items-center justify-between border rounded-lg p-3 mb-3 dark:border-zinc-700 dark:bg-gray-800" >
          <div className="flex items-center gap-3 min-w-0">
            <FaFilePdf className="text-2xl text-green-600" />

            <span className="text-sm text-gray-700 truncate dark:text-gray-300">
                {file.file}
            </span>
          </div>

        <button
            onClick={() => handleDeleteUploaded(file.documentId, file.file)}
            className="text-red-500 ml-3" >
            <FaTimes />
        </button>
     </div>
))}

        </div>
      )}

    </section>
  );
}

export default UploadSection;
