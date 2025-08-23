import React, { useState } from 'react'
import SideBar from '../components/SideBar'
import ChatContainer from '../components/ChatContainer'
import RightSideBar from '../components/RightSideBar'

const HomePage = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  return (
    <div className='text-white h-[100vh] w-full px-4 py-8  sm:px-[15%] sm:py-[5%] '>
      <div className={`border-2 border-gray-600 rounded-2xl grid grid-cols-1 relative h-[100%] backdrop-blur-xl ${isChatOpen ? 'md:grid-cols-[1fr_1.5fr_1fr] lg:grid-cols-[1fr_1.5fr_1fr] ' : 'md:grid-cols-2 '} `}>
        <SideBar />
        <ChatContainer />
        {isChatOpen && <RightSideBar />}
      </div>
    </div>
  )
}

export default HomePage