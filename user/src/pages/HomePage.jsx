import React, { useState } from "react";
import SideBar from "../components/SideBar";
import ChatContainer from "../components/ChatContainer";
import RightSideBar from "../components/RightSideBar";
import { useChat } from "../context/ChatContext";

const HomePage = () => {
  const { selectedUser } = useChat();
  const isChatOpen = Boolean(selectedUser);
  const [isInfoOpen, setIsInfoOpen] = useState(false); // info panel (mobile)

  return (
    <div className="h-screen w-full p-0 md:p-4 lg:p-6">
      {/* Desktop / tablet: edge-to-edge messenger shell */}
      <div className="hidden md:block h-full">
        <div
          className={`h-full grid rounded-2xl overflow-hidden border border-line bg-surface/60 backdrop-blur-2xl
          ${isChatOpen
              ? "grid-cols-[clamp(280px,28%,360px)_1fr_clamp(280px,26%,340px)]"
              : "grid-cols-[clamp(300px,32%,380px)_1fr]"}`}
        >
          <SideBar />
          <ChatContainer setIsInfoOpen={setIsInfoOpen} />
          {isChatOpen && <RightSideBar setIsInfoOpen={setIsInfoOpen} />}
        </div>
      </div>

      {/* Mobile: one panel at a time */}
      <div className="flex md:hidden h-full">
        {!isChatOpen && !isInfoOpen && <SideBar />}
        {isChatOpen && !isInfoOpen && (
          <ChatContainer setIsInfoOpen={setIsInfoOpen} />
        )}
        {isChatOpen && isInfoOpen && (
          <RightSideBar setIsInfoOpen={setIsInfoOpen} />
        )}
      </div>
    </div>
  );
};

export default HomePage;
