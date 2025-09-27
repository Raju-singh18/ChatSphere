 
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { addMessage, setMessages } from "../redux/messageSlice";
import { socket } from "../utils/socket";
import { FiSend} from "react-icons/fi";

const SendInput = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const { selectedUser, authUser } = useSelector((state) => state.user);
  const { messages } = useSelector((state) => state.message);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    // 1️⃣ Optimistic message
    const tempMessage = {
      _id: Date.now().toString(), // temp id
      senderId: authUser._id,
      receiverId: selectedUser._id,
      message: text,
      createdAt: new Date().toISOString(),
      pending: true,
    };

    dispatch(addMessage(tempMessage));

    try {
      // 2️⃣ Send to backend
      const res = await axios.post(
        `http://localhost:8080/api/v1/message/send/${selectedUser._id}`,
        { message: text },
        { withCredentials: true }
      );

      const savedMessage = res.data.data;

      // 3️⃣ Replace temp message with real one
      const updatedMessages = messages
        .filter((m) => m._id !== tempMessage._id) // remove temp
        .concat(savedMessage); // add real

      dispatch(setMessages(updatedMessages));

      // 4️⃣ Emit to receiver
      socket.emit("sendMessage", savedMessage);
    } catch (err) {
      console.error("Send message error:", err);
    }

    setText("");
  };

  return (
    <form onSubmit={handleSend} className="flex items-center p-2">
      <input
        type="text"
        className="w-full bg-gray-700 text-white text-sm px-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Type a message..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        type="submit"
        className="bg-blue-600 p-2 rounded-full hover:bg-blue-700"
      >
        <FiSend size={20} className="text-white" />
      </button>
    </form>
  );
};

export default SendInput;


 
