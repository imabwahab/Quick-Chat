import assets from "../assets/assets"

const ChatContainer = ({isChatOpen}) => {
  return isChatOpen? (
    <div className=' h-full overflow-scroll relative backdrop-blur-2xl'>
      <div className="flex items-center gap-3 mx-3 py-3 border-b border-stone-500">
        <img src={assets.profile_martin} alt="" className="w-8 rounded-full"/>
        <p>
          Martin JohnSon
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
        </p>

        <img src={assets.arrow_icon} alt="" className="md:hidden max-w-7" />
        <img src={assets.help_icon} alt="" className="max-md:hidden max-w-5" />
      </div>
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center gap-2 bg-[#1c1f3a]/20 backdrop-blur-2xl">
      <img src={assets.logo} alt="" className="w-60 " />
      <p className=" text-left font-semibold text-2xl">Chat anywhere, Any time.</p>
    </div>
  )
}

export default ChatContainer