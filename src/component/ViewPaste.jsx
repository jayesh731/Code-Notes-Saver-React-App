import React, { useState } from "react";
import { FiCheck, FiCopy } from "react-icons/fi";
import { useSelector } from "react-redux";
import { useParams } from "react-router";

const ViewPaste = () => {
  const [copied, setCopied] = useState(false);
  const { id } = useParams();

  const pastes = useSelector((state) => state.pastes.pastes);
  const paste = pastes.find((p) => p._id === id);

  const handleCopy = (content) => {
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const formatParagraphs = (text) => {
    if (!text) return null;

    // Split text into paragraphs by double new lines (or use single \n if preferred)
    const paragraphs = text.split(/\n{1,2}/);

    return paragraphs.map((para, idx) => (
      <p key={idx} className="mb-4 text-gray-700 leading-relaxed">
        {para.trim()}
      </p>
    ));
  };

  if (!paste) {
    return <p className="text-center text-gray-500 mt-10">Paste not found.</p>;
  }

  return (
    <div className="mt-10 px-4">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-md p-6 border border-gray-200">
        {/* Title */}
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6">
          {paste.title}
        </h1>

        {/* Content with preserved formatting */}
        <div className="relative bg-gray-50 p-6 pt-8 rounded-lg border border-gray-300 overflow-auto font-sans text-gray-800">
          {formatParagraphs(paste.content)}
          <button
            onClick={() => handleCopy(paste.content)}
            className="z-10 absolute top-2 right-4 bg-blue-600 hover:bg-blue-700 text-white text-xs px-3 py-1 rounded-lg shadow flex items-center gap-1 transition"
            aria-label="Copy content"
            title={copied ? "Copied!" : "Copy to clipboard"}
          >
            {copied ? <FiCheck size={14} /> : <FiCopy size={14} />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        {copied && (
          <p className="mt-4 text-green-600 text-sm font-medium bg-green-50 border border-green-200 px-3 py-1 rounded shadow-sm select-none">
            ✅ Content copied to clipboard!
          </p>
        )}
      </div>
    </div>
  );
};

export default ViewPaste;
