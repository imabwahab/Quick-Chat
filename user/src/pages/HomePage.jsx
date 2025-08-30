import React, { useState } from "react";
import SideBar from "../components/SideBar";
import ChatContainer from "../components/ChatContainer";
import RightSideBar from "../components/RightSideBar";

const HomePage = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isInfoOpen, setIsInfoOpen] = useState(false); // Info state appears in Mobile Mode


  const HandleSelectedUser = (user) => {
    setSelectedUser(user);
    setIsChatOpen(true);
  };

  return (
    <div>
      <div className="hidden md:block text-white h-screen w-full px-10 lg:px-20 backdrop-blur-2xl py-6">

        {/* Website Mode */}
        <div
          className={`border-2   border-gray-600 rounded-2xl overflow-hidden hidden md:grid relative h-full backdrop-blur-xl
          ${isChatOpen
              ? "md:grid-cols-[1fr_2fr_1fr]"
              : "md:grid-cols-[1fr_2fr]"}      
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
          {isChatOpen && <RightSideBar
            isChatOpen={isChatOpen}
            selectedUser={selectedUser}
          />}
        </div>

      </div>


      {/* Mobile Mode */}
      <div className=" flex md:hidden h-screen">
        {/* Chat Log Section */}
        {!isChatOpen && !isInfoOpen &&
          <SideBar
            isChatOpen={isChatOpen}
            setIsChatOpen={setIsChatOpen}
            HandleSelectedUser={HandleSelectedUser}
          />}

        {/* Chat Section */}
        {isChatOpen &&
          < ChatContainer
            isChatOpen={isChatOpen}
            setIsChatOpen={setIsChatOpen}
            selectedUser={selectedUser}
            isInfoOpen={isInfoOpen}
            setIsInfoOpen={setIsInfoOpen}
          />}

        {/* Info Section */}
        {isInfoOpen &&
          <RightSideBar
            isChatOpen={isChatOpen}
            setIsChatOpen={setIsChatOpen}
            setIsInfoOpen={setIsInfoOpen}
            selectedUser={selectedUser}
          />
        }
      </div>
    </div>
  );
};

export default HomePage;
