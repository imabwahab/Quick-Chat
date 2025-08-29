import { useEffect, useRef } from "react"
import assets, { messagesDummyData } from "../assets/assets"
import { formatMsgTime } from "../lib/utils";
import { IoInformationCircleOutline } from "react-icons/io5";
import { IoMdCloseCircleOutline } from "react-icons/io";
import { IoSend } from "react-icons/io5";
import { CiImageOn } from "react-icons/ci";

const ChatContainer = ({ isChatOpen, setIsChatOpen, selectedUser, isInfoOpen, setIsInfoOpen }) => {

  const scrollEnd = useRef();

  useEffect(() => {
    if (scrollEnd.current) {
      scrollEnd.current.scrollIntoView({ behavior: "smooth" })
    }
  }, [messagesDummyData]);

  const HandleInfo = () => {
    setIsInfoOpen(!isInfoOpen);
    setIsChatOpen(false);
  }

  const HandleClose = () => {
    setIsChatOpen(false)
  }

  return isChatOpen ? (
    <div className={`h-full w-full md:h-full flex flex-col relative backdrop-blur-2xl border border-gray-700  overflow-hidden ${isChatOpen ? 'flex' : 'hidden'} `}>

      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#1c1f3a]/50 border-b border-gray-700 shadow">

        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={selectedUser.profilePic} alt="" className="w-9 h-9 rounded-full border border-gray-500" />
            <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border border-gray-800 ${selectedUser.onlineStatus === "online" ? "bg-green-400" : "bg-gray-400"}`}></span>
          </div>

          <p className="font-semibold text-white">{selectedUser.fullName}</p>
        </div>

        <div className="flex text-white items-center gap-1">
          <IoInformationCircleOutline className="w-6 h-full md:hidden block cursor-pointer" onClick={() => HandleInfo()} />
          <IoMdCloseCircleOutline className="w-6 h-full cursor-pointer " onClick={() => HandleClose()} />
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
        {messagesDummyData.map((msg, index) => {
          const isMe = msg.senderId === "680f50e4f10f3cd28382ecf9";
          return (
            <div key={index} className={`flex items-end gap-2 ${isMe ? "justify-end" : "justify-start"}`}>
              {!isMe && (
                <img src={selectedUser.profilePic} alt="" className="w-7 h-7 rounded-full" />
              )}
              <div className={`max-w-[75%] px-3 py-2 rounded-2xl shadow ${isMe ? "bg-violet-600/70 text-white rounded-br-none" : "bg-gray-800/70 text-gray-100 rounded-bl-none"}`}>
                {msg.image ? (
                  <img src={msg.image} alt="" className="rounded-lg border border-gray-700 max-w-[230px]" />
                ) : (
                  <p className="text-sm break-words">{msg.text}</p>
                )}
                <span className="text-[10px] text-gray-400 block text-right mt-1">{formatMsgTime(msg.createdAt)}</span>
              </div>
              {isMe && (
                <img src={assets.avatar_icon} alt="" className="w-7 h-7 rounded-full" />
              )}
            </div>
          )
        })}
        <div ref={scrollEnd}></div>
      </div>

      {/* Bottom Input */}
      <div className="flex items-center gap-3 px-4 py-3 border-t border-gray-700 bg-[#1c1f3a]/60">
        <label htmlFor="media" className="cursor-pointer">
          <CiImageOn alt="upload" className="w-6 opacity-70 hover:opacity-100 transition" />
        </label>
        <input type="file" id="media" accept="image/png, image/jpeg, image/jpg" className="hidden" />

        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 bg-gray-800/70 rounded-full text-sm text-white focus:outline-none border border-gray-600"
        />

        <button className="bg-violet-600 hover:bg-violet-700 p-2 rounded-full text-white font-semibold transition">
          <IoSend />
        </button>
      </div>
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center gap-2 bg-[#1c1f3a]/20 backdrop-blur-2xl h-full text-center p-6">
      <img src={assets.logo} alt="" className="w-40 opacity-80" />
      <p className="font-semibold text-xl text-gray-300">Chat anywhere, anytime.</p>
    </div>
  )
}

export default ChatContainer
