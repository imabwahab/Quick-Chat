import { useMemo } from "react";
import assets from "../assets/assets";
import { IoMdArrowBack } from "react-icons/io";
import { FiLogOut } from "react-icons/fi";
import { useChat } from "../context/ChatContext";
import { useAuth } from "../context/AuthContext";

const RightSideBar = ({ setIsInfoOpen }) => {
  const { selectedUser, messages } = useChat();
  const { logout, onlineUsers } = useAuth();

  const sharedMedia = useMemo(
    () => messages.filter((msg) => msg.image).map((msg) => msg.image),
    [messages]
  );

  if (!selectedUser) return null;

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="h-full w-full flex flex-col bg-surface border-l border-line overflow-y-auto">

      {/* Cover band */}
      <div className="relative h-24 shrink-0">
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(24rem 12rem at 50% 0%, rgba(86,168,255,0.28), transparent 70%), linear-gradient(180deg, #16202e 0%, #111824 100%)",
          }}
        />
        <button
          onClick={() => setIsInfoOpen(false)}
          className="md:hidden absolute top-4 left-4 p-2 rounded-lg bg-ground/40 text-fg/90 hover:bg-ground/70 backdrop-blur transition"
          aria-label="Back to chat"
        >
          <IoMdArrowBack className="w-5 h-5" />
        </button>
        <span className="absolute top-5 right-5 font-mono text-[10px] tracking-widest text-fg/70">
          CONTACT
        </span>
      </div>

      {/* Identity: avatar overlaps the band */}
      <div className="px-6 -mt-12 flex flex-col items-center text-center">
        <div className="relative">
          <img
            src={selectedUser.profilePic || assets.avatar_icon}
            alt=""
            className="w-24 h-24 rounded-2xl object-cover border-2 border-surface ring-1 ring-line shadow-lg"
          />
          <span
            className={`absolute bottom-1.5 right-1.5 w-4 h-4 rounded-full border-2 border-surface
            ${isOnline ? "bg-online" : "bg-faint"}`}
          />
        </div>
        <h1 className="font-display text-xl font-semibold text-fg mt-3">{selectedUser.fullName}</h1>
        <p className="font-mono text-[10px] tracking-widest mt-1 text-faint">
          {isOnline ? "ONLINE" : "OFFLINE"}
        </p>
        <p className="text-sm text-muted leading-relaxed mt-3">
          {selectedUser.bio || "No bio yet."}
        </p>
      </div>

      <div className="mx-6 my-5 border-t border-line" />

      {/* Shared media */}
      <div className="px-6">
        <p className="font-mono text-[10px] tracking-widest text-muted mb-3">
          SHARED MEDIA · {sharedMedia.length}
        </p>
        {sharedMedia.length > 0 ? (
          <div className="grid grid-cols-3 gap-2 max-h-[260px] overflow-y-auto pr-1">
            {sharedMedia.map((image, index) => (
              <button
                key={index}
                onClick={() => window.open(image)}
                className="aspect-square rounded-lg overflow-hidden border border-line hover:ring-2 hover:ring-accent/40 hover:-translate-y-0.5 transition"
              >
                <img src={image} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-line py-6 text-center">
            <p className="text-faint text-xs">No media shared yet.</p>
          </div>
        )}
      </div>

      {/* Logout */}
      <div className="mt-auto p-6">
        <button
          onClick={() => logout()}
          className="w-full flex items-center justify-center gap-2 bg-surface2 hover:bg-line text-red-400 text-sm font-medium py-2.5 rounded-xl border border-line transition"
        >
          <FiLogOut className="w-4 h-4" />
          Log out
        </button>
      </div>
    </div>
  );
};

export default RightSideBar;
