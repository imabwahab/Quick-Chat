import assets, { imagesDummyData } from "../assets/assets";
import { IoMdCloseCircleOutline } from "react-icons/io";

const RightSideBar = ({ selectedUser, setIsChatOpen, setIsInfoOpen }) => {
  const HandleClose = () => {
    setIsChatOpen(true);
    setIsInfoOpen(false);
  }
  return (
    (
      <div
        className={`h-full md:h-full w-full relative flex flex-col 
        bg-gradient-to-b from-[#1c1f3a]/80 to-[#14162c]/90 
        backdrop-blur-xl border-l border-gray-700 
        overflow-y-auto shadow-xl `}
      >
        <div className=" p-2 items-center flex justify-end md:hidden text-white ">
          <IoMdCloseCircleOutline className="w-8 h-8 items-end cursor-pointer " onClick={() => HandleClose()} />
        </div>
        {/* User Info */}
        <div className="pt-5 flex flex-col items-center gap-2 px-6 text-center">
          <div className="relative ">
            <img
              src={selectedUser.profilePic || assets.avatar_icon}
              alt=""
              className="w-20 h-20 rounded-full object-cover border-2 border-gray-600 shadow-md"
            />
            <span
              className={`absolute bottom-1 right-1 w-4 h-4 rounded-full border-2 border-[#1c1f3a] 
              ${selectedUser.onlineStatus === "online" ? "bg-green-400" : "bg-gray-500"}`}
            ></span>
          </div>
          <h1 className="text-xl font-semibold text-white">
            {selectedUser.fullName}
          </h1>
          <p className="text-sm text-gray-400 leading-relaxed">
            {selectedUser.bio || "No bio available."}
          </p>
        </div>

        <hr className="border-gray-700 my-2" />

        {/* Media Section */}
        <div className="px-6">
          <p className="text-sm text-gray-300 font-medium">Shared Media</p>
          <div className="mt-3 max-h-[200px] overflow-y-auto grid grid-cols-2 gap-3 scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
            {imagesDummyData.map((image, index) => (
              <div
                key={index}
                onClick={() => window.open(image)}
                className="cursor-pointer rounded-md overflow-hidden hover:scale-105 transition"
              >
                <img
                  src={image}
                  alt=""
                  className="w-full h-full object-cover rounded-md border border-gray-700"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Logout Button */}
        <div className="mt-auto flex justify-center py-6">
          <button className="bg-gradient-to-r from-purple-500 to-violet-600 text-white text-sm font-medium py-2 px-10 rounded-full shadow-md hover:scale-105 transition">
            Logout
          </button>
        </div>
      </div>
    )
  );
};

export default RightSideBar;
