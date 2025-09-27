
// import React from "react";
// import Message from "./Message";
// import { useSelector } from "react-redux";
// import useGetMessages from "../hooks/useGetMessages";
// import useGetRealTimeMessage from "../hooks/useGetRealTimeMessage";

// const Messages = () => {
//   useGetMessages();
//   useGetRealTimeMessage();

//   const { messages } = useSelector((state) => state.message);

//   if (!Array.isArray(messages)) {
//     console.log("messages is not an array:", messages);
//     return <div>No messages yet</div>;
//   }

//   return (
//     <div className="px-4 flex-1 overflow-auto">
//       {messages.map((msg) => (
//         <Message key={msg._id} message={msg} />
//       ))}
//     </div>
//   );
// };

// export default Messages;
 

import React from "react";
import Message from "./Message";
import { useSelector } from "react-redux";
import useGetMessages from "../hooks/useGetMessages";
import useGetRealTimeMessage from "../hooks/useGetRealTimeMessage";

const Messages = () => {
  useGetMessages();
  useGetRealTimeMessage();

  const { messages } = useSelector((state) => state.message);

  if (!Array.isArray(messages)) {
    console.log("messages is not an array:", messages);
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        No messages yet
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-2 sm:px-4 py-2 sm:py-3 space-y-2">
      {messages.map((msg) => (
        <Message key={msg._id} message={msg} />
      ))}
    </div>
  );
};

export default Messages;
