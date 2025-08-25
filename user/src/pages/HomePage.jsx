import React, { useState } from "react";
import SideBar from "../components/SideBar";
import ChatContainer from "../components/ChatContainer";
import RightSideBar from "../components/RightSideBar";

const HomePage = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const HandleSelectedUser = (user) => {
    setSelectedUser(user);
    setIsChatOpen(true); // open chat when user is selected
  };

  return (
    <div className="text-white h-screen w-full px-4 py-6">
      <div
        className={`border-2 border-gray-600 rounded-2xl grid relative h-full backdrop-blur-xl
          ${isChatOpen 
            ? "md:grid-cols-[1fr_1.5fr_1fr]"  // three-column layout when chat is open
            : "md:grid-cols-[1fr_2fr]"}       // two-column layout when chat is closed
        `}
      >
        {/* Sidebar */}
        <SideBar
          isChatOpen={isChatOpen}
          setIsChatOpen={setIsChatOpen}
          HandleSelectedUser={HandleSelectedUser}
        />

        {/* Chat */}
        <ChatContainer
          isChatOpen={isChatOpen}
          setIsChatOpen={setIsChatOpen}
          selectedUser={selectedUser}
        />

        {/* Right Sidebar */}
        <RightSideBar
          isChatOpen={isChatOpen}
          selectedUser={selectedUser}
        />
      </div>
    </div>
  );
};

export default HomePage;
