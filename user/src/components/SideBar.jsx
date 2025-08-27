import React, { useState, useMemo } from "react";
import assets, { userDummyData } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

const SideBar = ({ isChatOpen, setIsChatOpen, HandleSelectedUser }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Filter users based on search input
  const filteredUsers = useMemo(() => {
    return userDummyData.filter((user) =>
      user.fullName.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="h-[65vh] md:h-full w-full flex flex-col bg-gradient-to-b from-[#1c1f3a]/80 to-[#14162c]/90 backdrop-blur-xl border-r rounded-tl-xl rounded-bl-xl border-gray-700  overflow-hidden shadow-xl">

      {/* Header Section */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-700 shadow-sm">
        <img src={assets.logo} alt="App Logo" className="w-28 md:w-32 opacity-90" />

        {/* Profile Dropdown */}
        <div className="relative group">
          <img
            src={assets.menu_icon}
            alt="Menu"
            className="w-6 cursor-pointer opacity-80 hover:opacity-100 transition"
          />
          <div className="absolute top-full right-0 mt-2 z-20 w-36 p-3 rounded-md bg-[#282142] border border-gray-600 text-gray-100 shadow-lg hidden group-hover:block animate-fadeIn">
            <button
              className="w-full text-left text-sm py-1 hover:text-blue-400 transition"
              onClick={() => navigate("/profile")}
            >
              Edit Profile
            </button>
            <hr className="my-2 border-gray-600" />
            <button className="w-full text-left text-sm py-1 hover:text-red-400 transition">
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="px-4 py-3">
        <div className="flex items-center w-full border border-gray-600 rounded-full px-3 py-2 bg-black/30 focus-within:ring-1 focus-within:ring-blue-500 transition">
          <FiSearch className="text-gray-400 mr-2 text-lg" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full bg-transparent outline-none text-sm text-white placeholder-gray-400"
          />
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto px-2 md:px-3 space-y-2 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user, index) => {
            
            return (
              <div
                key={user._id}
                onClick={() => {
                  setIsChatOpen(user)
                  HandleSelectedUser(user)
                }}
                className={`flex items-center justify-between gap-3 px-4 py-3 cursor-pointer rounded-lg transition 
                  ${
                    isChatOpen?._id === user._id
                      ? "bg-blue-500/20 border border-blue-400"
                      : "hover:bg-white/5"
                  }`}
              >
                {/* Left: Profile + Name + Status */}
                <div className="flex items-center gap-3 min-w-0">
                  <div className="relative">
                    <img
                      src={user.profilePic}
                      alt={user.fullName}
                      className="w-11 h-11 rounded-full object-cover border border-gray-600"
                    />
                    <span
                      className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#1c1f3a] 
                      ${user.onlineStatus === "online" ? "bg-green-500" : "bg-gray-500"}`}
                    ></span>
                  </div>

                  <div className="hidden md:flex flex-col min-w-0">
                    <span className="font-medium text-white truncate">
                      {user.fullName}
                    </span>
                    <span
                      className={`text-xs truncate ${
                        user.onlineStatus === "online" ? "text-green-400" : "text-gray-400"
                      }`}
                    >
                      {user.onlineStatus}
                    </span>
                  </div>
                </div>

                {/* Right: Unread Badge */}
                {user.unreadCount > 0 && (
                  <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full min-w-[20px] text-center shadow">
                    {user.unreadCount}
                  </span>
                )}
              </div>
            );
          })
        ) : (
          <p className="text-gray-400 text-center py-5">No users found</p>
        )}
      </div>
    </div>
  );
};

export default SideBar;
