 
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../redux/messageSlice";

const useGetRealTimeMessage = () => {
  const { socket } = useSelector((store) => store.socket);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!socket) return;

    const handler = (newMessage) => {
      dispatch(setMessages((prev) => [...prev, newMessage]));
    };

    socket.on("newMessage", handler);

    return () => {
      socket.off("newMessage", handler);
    };
  }, [socket, dispatch]);
};

export default useGetRealTimeMessage;

// ? =================

// import { useEffect } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { addMessage } from "../redux/messageSlice";
// import { socket } from "../utils/socket";

// const useGetRealTimeMessage = () => {
//   const dispatch = useDispatch();
//   const { selectedUser, authUser } = useSelector((state) => state.user);

//   useEffect(() => {
//     if (!socket) return;

//     const handleNewMessage = (newMessage) => {
//       // Avoid adding duplicate for sender
//       if (newMessage.senderId === authUser._id) return;

//       // Only add if message is for the open chat
//       if (
//         newMessage.senderId === selectedUser?._id ||
//         newMessage.receiverId === selectedUser?._id
//       ) {
//         dispatch(addMessage(newMessage));
//       }
//     };

//     socket.on("newMessage", handleNewMessage);

//     return () => {
//       socket.off("newMessage", handleNewMessage);
//     };
//   }, [dispatch, selectedUser?._id, authUser._id]);
// };

// export default useGetRealTimeMessage;

