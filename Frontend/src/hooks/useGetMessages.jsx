 
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setMessages } from "../redux/messageSlice";

const useGetMessages = () => {
  const { selectedUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!selectedUser?._id) return;
    let mounted = true;

    const fetchMessages = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8080/api/v1/message/${selectedUser._id}`,
          { withCredentials: true }
        );
        if (mounted) {
          dispatch(setMessages(res?.data?.data?.messages || []));
        }
      } catch (error) {
        console.error("Error fetching messages", error);
      }
    };

    fetchMessages();
    return () => {
      mounted = false;
    };
  }, [selectedUser?._id, dispatch]);
};

export default useGetMessages;


 
