import React, { useState, useMemo } from 'react';
import assets, { userDummyData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { FiSearch } from "react-icons/fi";

const SideBar = ({ isChatOpen, setIsChatOpen }) => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  // Filter users based on search input
  const filteredUsers = useMemo(() => {
    return userDummyData.filter(user =>
      user.fullName.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className={`bg-[#1c1f3a]/10 backdrop-blur-2xl overflow-y-auto h-full w-full p-5 ${isChatOpen ? '' : ''}`}>

      {/* Header Section */}
      <div className='pb-2'>
        <div className='flex justify-between items-center'>
          <img src={assets.logo} alt="App Logo" className='max-w-40' />

          {/* Profile Dropdown */}
          <div className='relative py-2 group'>
            <img src={assets.menu_icon} alt="Menu" className='max-h-5 cursor-pointer' />
            <div className='absolute top-full right-0 z-20 w-32 p-3 rounded-md bg-[#282142] border border-gray-600 text-gray-100 hidden group-hover:block'>
              <button
                className='w-full text-left text-sm hover:text-blue-400 transition'
                onClick={() => navigate('/')}
              >
                Edit Profile
              </button>
              <hr className='my-2 border-gray-500' />
              <button
                className='w-full text-left text-sm hover:text-red-400 transition'
              >
                Logout
              </button>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center w-full max-w-md mx-auto border border-blue-400 rounded-full px-3 py-2 my-3 bg-black/20 shadow-sm focus-within:ring-1 focus-within:ring-blue-500">
          <FiSearch className="text-gray-400 mr-2 text-xl" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full bg-transparent outline-none text-white placeholder-white/70"
          />
        </div>

        {/* User List */}
        <div className="w-full flex md:flex-col flex-row ">
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user, index) => {
              const isOnline = index % 2 === 0; // just for demo, replace with real status later
              return (
                <div
                  key={user._id}
                  onClick={() => setIsChatOpen(user)} // pass the whole user
                  className={`flex items-center justify-between gap-3 px-4 py-3 cursor-pointer transition rounded-lg
            ${isChatOpen?._id === user._id
                      ? "bg-blue-500/20 border border-blue-400"
                      : "hover:bg-white/10"}`}
                >
                  {/* Left: Profile + Name + Status */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="relative">
                      <img
                        src={user.profilePic}
                        alt={user.fullName}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {/* Small online/offline dot on profile picture */}
                      <span
                        className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#1c1f3a] 
                  ${isOnline ? "bg-green-500" : "bg-gray-500"}`}
                      ></span>
                    </div>

                    <div className="hidden md:flex flex-col min-w-0">
                      <span className="font-medium text-white truncate">{user.fullName}</span>
                      <span
                        className={`text-sm truncate w-full ${isOnline ? "text-green-400" : "text-gray-400"
                          }`}
                      >
                        {isOnline ? "online" : "offline"}
                      </span>
                    </div>
                  </div>

                  {/* Right: Unread Badge */}
                  {user.unreadCount > 0 && (
                    <span className="bg-blue-500 text-white text-xs font-semibold px-2 py-1 rounded-full min-w-[20px] text-center">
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



    </div>
  );
};

export default SideBar;
