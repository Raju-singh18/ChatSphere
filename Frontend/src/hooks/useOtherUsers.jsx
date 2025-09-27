 
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setOtherUsers } from "../redux/userSlice";

const useOtherUsers = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchOtherUsers = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/v1/user", {
          withCredentials: true,
        });
        dispatch(setOtherUsers(res.data.otherUsers));
      } catch (error) {
        console.error("Error fetching other users:", error);
      }
    };
    fetchOtherUsers();
  }, [dispatch]);
};

export default useOtherUsers;
