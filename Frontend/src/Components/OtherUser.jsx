 
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";

const OtherUser = ({ user }) => {
  const dispatch = useDispatch();
  const { selectedUser, onlineUsers } = useSelector((state) => state.user);

  const isOnline = onlineUsers.includes(user._id);
  const isSelected = selectedUser?._id === user?._id;

  return (
    <div
      onClick={() => dispatch(setSelectedUser(user))}
      className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-all duration-200
        ${isSelected ? "bg-gray-800" : "hover:bg-gray-700"} 
        w-full`}
    >
      {/* Avatar */}
      <div className="relative">
        <img
          src={user?.profilePhoto || "/default-avatar.png"}
          alt={user?.fullName}
          className="w-12 h-12 object-cover rounded-full shadow-md ring-2 ring-yellow-500"
        />
        {isOnline && (
          <span className="absolute bottom-1 right-1 w-3 h-3 bg-green-500 border-2 border-gray-900 rounded-full"></span>
        )}
      </div>

      {/* User Info */}
      <div className="flex flex-col overflow-hidden">
        <p
          className={`text-base font-medium truncate ${
            isSelected ? "text-yellow-300" : "text-yellow-400"
          }`}
        >
          {user?.fullName}
        </p>
        <span className="text-sm text-gray-400">
          {isOnline ? "online" : "offline"}
        </span>
      </div>
    </div>
  );
};

export default OtherUser;
