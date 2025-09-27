
import React from "react";
import SendInput from "./SendInput";
import Messages from "./Messages";
import { useSelector } from "react-redux";

const MessageContainer = () => {
  const { selectedUser, onlineUsers, authUser } = useSelector((state) => state.user);

  const isOnline = selectedUser ? onlineUsers.includes(selectedUser._id) : false;

  if (!authUser) {
    return <p className="text-center mt-10 text-gray-400">Please login to start chatting</p>;
  }

  return (
    <>
      {selectedUser ? (
        <div
          className="h-screen w-full flex flex-col bg-cover bg-center text-white"
          style={{ backgroundImage: "url()" }} // optional background image
        >
          {/* Chat Header */}
          <div className="flex gap-3 items-center bg-gray-800/90 px-3 sm:px-4 py-2 sm:py-3 border-b border-gray-700">
            <div className="relative">
              <img
                src={selectedUser?.profilePhoto || ""}
                alt="profile"
                className="w-10 h-10 sm:w-12 sm:h-12 rounded-full ring-2 ring-green-500 object-cover"
              />
              <span
                className={`absolute bottom-1 right-1 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full ${
                  isOnline ? "bg-green-500 border-2 border-gray-900" : "bg-gray-500"
                }`}
              ></span>
            </div>

            <div className="flex flex-col flex-1">
              <p className="font-semibold text-base sm:text-lg truncate">{selectedUser?.fullName || ""}</p>
              <span className="text-xs sm:text-sm text-gray-400">
                {isOnline ? "online" : "offline"}
              </span>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto bg-black/40 px-2 sm:px-4 py-2">
            <Messages />
          </div>

          {/* Input Box */}
          <div className="bg-gray-900/90 border-t border-gray-700 px-2 sm:px-4 py-2 sm:py-3">
            <SendInput />
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center h-screen px-4 text-center text-white">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold">Hi, {authUser.fullName}</h1>
          <p className="text-gray-400 mt-2 text-sm sm:text-base">
            Let's start a conversation
          </p>
        </div>
      )}
    </>
  );
};

export default MessageContainer;

