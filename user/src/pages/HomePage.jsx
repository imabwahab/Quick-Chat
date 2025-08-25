import React, { useState } from 'react'
import SideBar from '../components/SideBar'
import ChatContainer from '../components/ChatContainer'
import RightSideBar from '../components/RightSideBar'

const HomePage = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  return (
    <div className='text-white h-[100vh] w-full px-4 py-8  '>
      <div className={`border-2 border-gray-600 rounded-2xl grid grid-cols-1 relative h-max md:h-[100%] backdrop-blur-xl ${isChatOpen ? 'md:grid-cols-[1fr_1.5fr_1fr] lg:grid-cols-[1fr_1.5fr_1fr] ' : 'md:grid-cols-[1.5fr_2fr] '} `}>
        <SideBar isChatOpen={isChatOpen} setIsChatOpen={setIsChatOpen} />
        <ChatContainer isChatOpen={isChatOpen} setIsChatOpen={setIsChatOpen} />
        {isChatOpen && <RightSideBar />}
      </div>
    </div>
  )
}

export default HomePage