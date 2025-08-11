import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removePastes, resetAllPastes } from "../redux/pasteSlice";
import toast from "react-hot-toast";
import { Link } from "react-router";

const Paste = () => {
  const pastes = useSelector((state) => state.pastes.pastes);
  const dispatch = useDispatch();

  const [searchTerm, setSearchTerm] = useState("");

  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  function formatDate(isoDate) {
    if (!isoDate) return "";
    const date = new Date(isoDate);
    return date.toLocaleDateString("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  const baseBtn =
    "px-3 py-1.5 rounded-full text-sm font-medium shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-1";
  const btnVariants = {
    blue: `${baseBtn} bg-blue-500 text-white hover:bg-blue-600 focus:ring-blue-400`,
    red: `${baseBtn} bg-red-500 text-white hover:bg-red-600 focus:ring-red-400`,
    gray: `${baseBtn} bg-gray-400 text-white hover:bg-gray-500 focus:ring-gray-300`,
    green: `${baseBtn} bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-400`,
  };

  return (
    <div className="space-y-6">
      {/* Search Input */}
      <div className="relative w-full md:w-3/4 mt-5">
        <span className="absolute inset-y-0 left-3 flex items-center text-gray-400 text-lg">🔍</span>
        <input
          className="w-full bg-white placeholder:text-slate-400 text-slate-700 text-sm border border-slate-200 rounded-lg pl-10 pr-4 py-2 shadow-sm focus:outline-none focus:border-blue-400 hover:border-blue-300 transition-all duration-200"
          placeholder="Search pastes..."
          name="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Paste List */}
      <div className="flex flex-col gap-4">
        {filteredPastes?.map((paste) => (
          <div
            key={paste._id}
            className="flex flex-col md:flex-row md:justify-between md:items-start w-full bg-white border border-gray-200 rounded-lg shadow-md p-5 gap-4 hover:shadow-lg transition-all duration-200"
          >
            <div className="flex-1 text-start">
              <h1 className="text-lg font-semibold text-gray-800 mb-1">
                {paste.title}
              </h1>
              <p className="text-gray-600 mb-4">{paste.content}</p>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-2">
                <Link to={`/?pasteId=${paste._id}`} className={btnVariants.blue}>
                  Edit
                </Link>
                <button
                  className={btnVariants.red}
                  onClick={() => dispatch(removePastes(paste._id))}
                >
                  Delete
                </button>
                <button
                  className={btnVariants.gray}
                  onClick={() => dispatch(resetAllPastes())}
                >
                  Reset All
                </button>
                <button
                  className={btnVariants.gray}
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success("Copied to clipboard");
                  }}
                >
                  Copy
                </button>
                <Link to={`/pastes/${paste._id}`} className={btnVariants.green}>
                  View
                </Link>
              </div>
            </div>

            {/* Date */}
            <div className="text-sm text-gray-500 min-w-[130px] text-left md:text-right">
              {formatDate(paste.createdAt)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Paste;
