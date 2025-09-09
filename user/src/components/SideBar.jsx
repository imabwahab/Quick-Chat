import { useEffect, useMemo, useState } from "react";
import assets from "../assets/assets";
import { FiSearch } from "react-icons/fi";
import { HiOutlineDotsVertical } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { useChat } from "../context/ChatContext";
import { useAuth } from "../context/AuthContext";
import { formatChatListTime } from "../lib/utils";

// One-line preview text for a conversation's latest message.
const previewText = (last) => {
  if (!last) return "Tap to start chatting";
  const body = last.image ? "📷 Photo" : last.text || "";
  return last.fromMe ? `You: ${body}` : body;
};

const SideBar = () => {
  const [search, setSearch] = useState("");
  const [active, setActive] = useState(false);
  const navigate = useNavigate();

  const {
    users,
    selectedUser,
    setSelectedUser,
    unseenMessages,
    lastMessages,
    setUnseenMessages,
    getUsers,
    getMessages,
  } = useChat();
  const { logout, onlineUsers, authUser } = useAuth();

  useEffect(() => {
    getUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onlineUsers]);

  // Filter by search, then sort by most-recent conversation (no messages last, A–Z).
  const filteredUsers = useMemo(() => {
    const matches = users.filter((user) =>
      user.fullName.toLowerCase().includes(search.toLowerCase())
    );
    return [...matches].sort((a, b) => {
      const ta = lastMessages[a._id]?.createdAt;
      const tb = lastMessages[b._id]?.createdAt;
      if (ta && tb) return new Date(tb) - new Date(ta);
      if (ta) return -1;
      if (tb) return 1;
      return a.fullName.localeCompare(b.fullName);
    });
  }, [users, search, lastMessages]);

  const handleSelect = (user) => {
    setSelectedUser(user);
    getMessages(user._id);
    setUnseenMessages((prev) => {
      const next = { ...prev };
      delete next[user._id];
      return next;
    });
  };

  return (
    <div className="h-full w-full flex flex-col bg-surface border-r border-line overflow-hidden">

      {/* Header */}
      <div
        className="flex items-center justify-between px-5 py-4 border-b border-line"
        style={{
          background:
            "linear-gradient(180deg, rgba(86,168,255,0.07) 0%, transparent 100%)",
        }}
      >
        <div className="flex items-center gap-2">
          <img src={assets.logo_icon} alt="" className="w-7 h-7" />
          <span className="font-display font-semibold text-lg tracking-tight text-fg">
            QuickChat
          </span>
        </div>

        <div className="relative">
          <button
            onClick={() => setActive(!active)}
            className="p-2 -mr-2 rounded-lg text-muted hover:text-fg hover:bg-surface2 transition"
            aria-label="Menu"
          >
            <HiOutlineDotsVertical className="w-5 h-5" />
          </button>
          {active && (
            <div className="absolute top-full right-0 mt-1 z-20 w-40 p-1.5 rounded-xl bg-surface2 border border-line shadow-xl animate-fadeIn">
              <button
                className="w-full text-left text-sm px-3 py-2 rounded-lg text-fg hover:bg-line transition"
                onClick={() => navigate("/profile")}
              >
                Edit profile
              </button>
              <button
                className="w-full text-left text-sm px-3 py-2 rounded-lg text-red-400 hover:bg-line transition"
                onClick={() => logout()}
              >
                Log out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="px-4 py-3">
        <div className="flex items-center w-full rounded-xl px-3 py-2.5 bg-surface2 border border-line focus-within:border-accent/50 transition">
          <FiSearch className="text-faint mr-2.5 text-base" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search conversations"
            className="w-full bg-transparent outline-none text-sm text-fg placeholder-faint"
          />
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto px-2 pb-3 space-y-0.5">
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => {
            const isOnline = onlineUsers.includes(user._id);
            const isActive = selectedUser?._id === user._id;
            const unread = unseenMessages[user._id] || 0;
            const last = lastMessages[user._id];
            return (
              <button
                key={user._id}
                onClick={() => handleSelect(user)}
                className={`group w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition relative
                  ${isActive ? "bg-accent/10" : "hover:bg-surface2"}`}
              >
                {/* Active accent bar */}
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 rounded-r bg-accent" />
                )}

                <div className="relative shrink-0">
                  <img
                    src={user.profilePic || assets.avatar_icon}
                    alt={user.fullName}
                    className="w-12 h-12 rounded-full object-cover border border-line"
                  />
                  <span
                    className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-surface
                    ${isOnline ? "bg-online" : "bg-faint"}`}
                  />
                </div>

                <div className="flex flex-col min-w-0 flex-1 gap-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`font-medium truncate ${isActive ? "text-fg" : "text-fg/90"}`}>
                      {user.fullName}
                    </span>
                    {last && (
                      <span className={`font-mono text-[10px] shrink-0 ${unread > 0 ? "text-accent" : "text-faint"}`}>
                        {formatChatListTime(last.createdAt)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs truncate ${unread > 0 ? "text-fg/80 font-medium" : "text-muted"}`}>
                      {previewText(last)}
                    </span>
                    {unread > 0 && (
                      <span className="font-mono text-[10px] font-medium bg-accent text-accentink px-1.5 py-0.5 rounded-full min-w-[18px] text-center shrink-0">
                        {unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            );
          })
        ) : (
          <p className="text-faint text-sm text-center py-8">No conversations found</p>
        )}
      </div>

      {/* Current user footer */}
      {authUser && (
        <div className="flex items-center gap-3 px-4 py-3 border-t border-line">
          <img
            src={authUser.profilePic || assets.avatar_icon}
            alt=""
            className="w-9 h-9 rounded-full object-cover border border-line"
          />
          <div className="min-w-0">
            <p className="text-sm font-medium text-fg truncate">{authUser.fullName}</p>
            <p className="font-mono text-[10px] tracking-wide text-online">ONLINE</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default SideBar;
