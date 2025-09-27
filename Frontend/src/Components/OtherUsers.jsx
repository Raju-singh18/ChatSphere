 
import React from "react";
import OtherUser from "./OtherUser";
import { useSelector } from "react-redux";
import useOtherUsers from "../hooks/useOtherUsers";

const OtherUsers = ({ users }) => {
  useOtherUsers(); // fetch users on mount
  const { otherUsers } = useSelector((store) => store.user);

  const listToRender = users?.length > 0 ? users : otherUsers;

  if (!listToRender || listToRender.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-gray-400">
        No users found
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto h-[calc(100vh-64px)]"> 
      {listToRender.map((user) => (
        <OtherUser key={user._id} user={user} />
      ))}
    </div>
  );
};

export default OtherUsers;
