import React, { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router";
import { addPastes, updatePastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { FiCheck, FiCopy } from "react-icons/fi";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);

  const navigate = useNavigate();

  const titleRef = useRef();
  const contentRef = useRef();

  const pastes = useSelector((state) => state.pastes.pastes);
  const dispatch = useDispatch();
  const pasteId = searchParams.get("pasteId");

  useEffect(() => {
    const paste = pastes.find((paste) => paste._id === pasteId);
    setTitle(paste?.title || "");
    setValue(paste?.content || "");
  }, [pasteId]);

  const createPaste = () => {
    if (title && value) {
      const paste = {
        title: title,
        content: value,
        _id: pasteId || Date.now().toString(36),
        createdAt: new Date().toISOString().split("T")[0],
      };

      if (pasteId) {
        //update
        dispatch(updatePastes(paste));
      } else {
        //create
        dispatch(addPastes(paste));
      }

      //after creation and adition
      setTitle("");
      setValue("");
      setSearchParams({});
    } else {
      if (!title) {
        titleRef.current.focus();
      } else if (!value) {
        contentRef.current.focus();
      }
      toast.error("Input Field Can't be Empty");
    }
  };

  const handleCopy = (textToCopy) => {
    const text =
      typeof textToCopy === "object"
        ? JSON.stringify(textToCopy, null, 2)
        : textToCopy;

    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1000);
    });
  };

  return (
    <div className="mt-10 space-y-6">
      {/* Title + Buttons Row */}
      <div className="flex items-center gap-3">
        <input
          ref={titleRef}
          className="flex-1 bg-white placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-lg px-4 py-2 shadow-sm focus:outline-none focus:border-blue-400 hover:border-blue-300 transition-all duration-200"
          placeholder="Enter title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button
          onClick={createPaste}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200"
        >
          {pasteId ? "Update" : "Create"}
        </button>

        <button
          onClick={() => navigate("/")}
          className="p-2 rounded-full bg-blue-100 hover:bg-blue-200 transition-colors duration-200"
          title="New Paste"
        >
          <i className="fa-solid fa-circle-plus text-blue-600 text-xl"></i>
        </button>
      </div>

      {/* Content Area */}
      <div className="relative">
        {copied && (
          <div className="absolute -top-9 right-3 flex flex-col items-center z-10">
            <span className="bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-md shadow-lg">
              Copied
            </span>
            <svg
              className="fill-green-600"
              width="16"
              height="8"
              viewBox="0 0 16 8"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M0 0L8 8L16 0H0Z" />
            </svg>
          </div>
        )}

        <textarea
          ref={contentRef}
          id="message"
          rows="6"
          className="block w-full p-3 text-sm text-gray-900 bg-white rounded-lg border border-gray-300 focus:ring-blue-500 focus:border-blue-400 placeholder-gray-400 shadow-sm transition-all duration-200"
          placeholder="Write your thoughts here..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
        ></textarea>

        <FiCopy
          className="absolute top-3 right-3 text-gray-500 hover:text-blue-500 cursor-pointer transition-colors duration-200"
          size={20}
          onClick={() => handleCopy(value)}
          title="Copy to clipboard"
        />
      </div>
    </div>
  );
};

export default Home;
