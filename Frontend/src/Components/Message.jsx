 
 
import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

const Message = ({ message }) => {
  const scroll = useRef();
  const { authUser, selectedUser } = useSelector((state) => state.user);

  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);

  const isOwnMessage = authUser?._id === message?.senderId;

  return (
    <div
      ref={scroll}
      className={`chat ${isOwnMessage ? "chat-end" : "chat-start"} px-2 sm:px-4`}
    >
      {/* Avatar */}
      <div className="chat-image avatar">
        <div className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full overflow-hidden">
          <img
            alt="User Avatar"
            src={isOwnMessage ? authUser?.profilePhoto : selectedUser?.profilePhoto}
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      {/* Header (Time) */}
      <div className="chat-header mb-1">
        <time className="text-[10px] sm:text-xs text-gray-400">
          {new Date(message?.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </time>
      </div>

      {/* Chat Bubble */}
      <div
        className={`chat-bubble break-words max-w-[75%] sm:max-w-[70%] md:max-w-[60%] px-3 py-2 text-sm sm:text-base ${
          isOwnMessage
            ? "bg-blue-500 text-white"
            : "bg-gray-200 text-gray-900"
        }`}
      >
        {message?.message}
      </div>
    </div>
  );
};

export default Message;
