 

import React, { useState, useEffect } from "react";
import { IoIosSearch } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import OtherUsers from "./OtherUsers";
import axios from "axios";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { clearAuthUser } from "../redux/userSlice";

const Sidebar = ({ sidebarOpen }) => {
  const [search, setSearch] = useState("");
  const [filteredUsers, setFilteredUsers] = useState([]);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { otherUsers } = useSelector((store) => store.user);

  const handleLogout = async () => {
    try {
      await axios.get("http://localhost:8080/api/v1/user/logout", {
        withCredentials: true,
      });
      dispatch(clearAuthUser());
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login");
      toast.success("User Logout Successfully");
    } catch (error) {
      console.log(error);
      toast.error("User logout error");
    }
  };

  useEffect(() => {
    const trimmedSearch = search.trim().toLowerCase();
    if (!trimmedSearch) {
      setFilteredUsers(otherUsers);
      return;
    }
    setFilteredUsers(
      otherUsers.filter((u) =>
        u.fullName.toLowerCase().includes(trimmedSearch)
      )
    );
  }, [search, otherUsers]);

  return (
    <div className="flex flex-col h-full bg-gray-900 border-r border-gray-700 w-full sm:w-64 md:w-72 p-2 sm:p-4">
      {/* Logo */}
      <div className="flex items-center border-b border-gray-800 py-2 sm:py-3 gap-2">
        <img
          src="/logo1.png"
          alt="logo"
          className="h-12 sm:h-20 w-auto drop-shadow-md"
        />
        <h1 className="text-lg sm:text-xl font-semibold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent truncate">
          ChatSphere
        </h1>
      </div>

      {/* Search Bar */}
      <div className="flex items-center gap-2 bg-gray-800 rounded-full px-3 py-2 shadow-md mt-2">
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 bg-transparent px-2 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none"
        />
        {search && (
          <button
            onClick={() => setSearch("")}
            className="text-gray-400 hover:text-white"
          >
            ✕
          </button>
        )}
        <div className="p-2 rounded-full bg-blue-500 text-white">
          <IoIosSearch size={20} />
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto mt-3 sm:mt-4">
        <OtherUsers users={filteredUsers} />
      </div>

      {/* Logout Button */}
      <div className="mt-2 sm:mt-4">
        <button
          onClick={handleLogout}
          className="w-full py-2 sm:py-3 rounded-lg bg-red-600 text-white font-semibold hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;


