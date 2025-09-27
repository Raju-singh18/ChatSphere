 
import React, { useState } from "react";
import Sidebar from "./Sidebar";
import MessageContainer from "./MessageContainer";
import { FiMenu } from "react-icons/fi";

const HomePage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-900 text-white overflow-hidden">
      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 z-40 h-full w-full sm:w-64 md:w-72 bg-gray-800 shadow-xl transform transition-transform duration-300 md:relative md:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile header for closing sidebar */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-gray-700 md:hidden">
          <h1 className="text-lg font-semibold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent truncate">
            ChatSphere
          </h1>
          <button
            className="text-white text-2xl hover:text-yellow-400 transition"
            onClick={() => setSidebarOpen(false)}
          >
            ✕
          </button>
        </div>

        <Sidebar sidebarOpen={sidebarOpen} />
      </div>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between bg-gray-800 px-3 py-2 border-b border-gray-700">
          <h1 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent truncate">
            ChatSphere
          </h1>
          <button
            className="text-white text-2xl hover:text-yellow-400 transition"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <FiMenu />
          </button>
        </div>

        {/* Chat Area (flex column) */}
        <div className="flex-1 flex flex-col min-h-0">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto min-h-0">
            <MessageContainer />
          </div>

          {/* Input box is inside MessageContainer and stays pinned to bottom */}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
