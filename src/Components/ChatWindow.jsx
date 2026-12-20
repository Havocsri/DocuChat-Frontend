import { useState } from "react";
import { FaRobot, FaUser, FaPaperPlane } from "react-icons/fa";
import { toast } from "react-toastify";
import ReactMarkdown from "react-markdown";
import API from "../API/Api";

function ChatWindow({ documentIds }) {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Send user question
  const handleSend = async () => {
    if (!question.trim()) return;

    if (documentIds.length === 0) {
      toast.error("Please upload a PDF first");
      return;
    }

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        type: "user",
        text: userQuestion,
      },
    ]);

    setQuestion("");

    try {
      setLoading(true);

      const response = await API.post("/chat/ask", {
        question: userQuestion,
        documentIds,
      });

      setMessages((prev) => [
        ...prev,
        {
          type: "bot",
          text: response.data.answer,
        },
      ]);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to get answer"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-white border border-gray-200 rounded-2xl flex flex-col h-163 dark:bg-black dark:border-zinc-700">

      {/* Header */}
      <div className="p-5 border-b border-gray-200 flex items-center gap-3 dark:border-zinc-700">
        <FaRobot className="text-3xl text-blue-600" />

        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">
            Ask Your Documents
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Ask questions about your uploaded PDFs.
          </p>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-5 overflow-y-auto">

        {messages.length === 0 && (
          <div className="flex gap-3 mb-6">
            <FaRobot className="text-2xl text-blue-600 mt-2" />

            <div className="bg-blue-50 p-4 rounded-xl max-w-md dark:bg-zinc-900">
              <p className="text-gray-800 dark:text-gray-200">
                Hello! 👋
                <br />
                Ask me anything about your PDF documents.
              </p>
            </div>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 mb-5 ${
              message.type === "user" ? "justify-end" : ""
            }`}
          >
            {message.type === "bot" && (
              <FaRobot className="text-2xl text-blue-600 mt-2" />
            )}

            <div
              className={`p-4 rounded-xl max-w-md ${
                message.type === "user"
                  ? "bg-blue-600 text-white"
                  : "bg-blue-50 text-gray-800 dark:bg-zinc-900 dark:text-gray-200"
              }`}
            >
              {message.type === "user" ? (
                message.text
              ) : (
                <ReactMarkdown
                  components={{
                    h1: ({ children }) => (
                      <h1 className="text-xl font-bold mb-2">
                        {children}
                      </h1>
                    ),
                    h2: ({ children }) => (
                      <h2 className="text-lg font-bold mb-2">
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3 className="font-semibold mb-1">
                        {children}
                      </h3>
                    ),
                    h4: ({ children }) => (
                      <h4 className="font-semibold mb-1">
                        {children}
                      </h4>
                    ),
                    h5: ({ children }) => (
                      <h5 className="font-semibold mb-1">
                        {children}
                      </h5>
                    ),
                    h6: ({ children }) => (
                      <h6 className="font-semibold mb-1">
                        {children}
                      </h6>
                    ),
                    p: ({ children }) => (
                      <p className="mb-2 last:mb-0">
                        {children}
                      </p>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-disc pl-5 mb-2">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="list-decimal pl-5 mb-2">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => (
                      <li className="mb-1">{children}</li>
                    ),
                    strong: ({ children }) => (
                      <strong className="font-bold">
                        {children}
                      </strong>
                    ),
                  }}
                >
                  {message.text}
                </ReactMarkdown>
              )}
            </div>

            {message.type === "user" && (
              <FaUser className="text-2xl text-blue-600 mt-2" />
            )}
          </div>
        ))}

        {loading && (
          <p className="text-gray-400">Thinking...</p>
        )}

      </div>

      {/* Question Input */}
      <div className="p-4 border-t border-gray-200 dark:border-zinc-700">
        <div className="flex items-center gap-3">

          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSend();
            }}
            placeholder="Type your question here..."
            className="flex-1 border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-blue-500 bg-white text-gray-900 dark:bg-black dark:border-zinc-700 dark:text-white dark:placeholder-gray-500"
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={loading}
            className="bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
          >
            <FaPaperPlane />
          </button>

        </div>
      </div>

    </section>
  );
}

export default ChatWindow;