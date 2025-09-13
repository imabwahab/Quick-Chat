import { useEffect, useRef, useState } from "react";
import assets from "../assets/assets";
import { formatMsgTime, formatDateLabel, isNewDay } from "../lib/utils";
import { IoInformationCircleOutline, IoSend } from "react-icons/io5";
import { IoMdArrowBack } from "react-icons/io";
import { CiImageOn } from "react-icons/ci";
import { BsCheck, BsCheckAll, BsEmojiSmile } from "react-icons/bs";
import { FiTrash2, FiEdit2 } from "react-icons/fi";
import { MdClose } from "react-icons/md";
import toast from "react-hot-toast";
import { useChat } from "../context/ChatContext";
import { useAuth } from "../context/AuthContext";
import EmojiPicker from "./EmojiPicker";

const ChatContainer = ({ setIsInfoOpen }) => {
  const {
    selectedUser,
    setSelectedUser,
    messages,
    sendMessage,
    deleteMessage,
    editMessage,
    emitTyping,
    isTyping,
  } = useChat();
  const { authUser, onlineUsers } = useAuth();

  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showEmoji, setShowEmoji] = useState(false);
  const scrollEnd = useRef();
  const typingTimeout = useRef(null);

  useEffect(() => {
    if (scrollEnd.current) {
      scrollEnd.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    setInput("");
    setEditingId(null);
    setShowEmoji(false);
  }, [selectedUser]);

  const handleInputChange = (e) => {
    setInput(e.target.value);
    emitTyping(true);
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
    typingTimeout.current = setTimeout(() => emitTyping(false), 1500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (input.trim() === "") return;

    if (editingId) {
      const ok = await editMessage(editingId, input.trim());
      if (ok) {
        setEditingId(null);
        setInput("");
      }
      return;
    }

    await sendMessage({ text: input.trim() });
    setInput("");
    emitTyping(false);
    if (typingTimeout.current) clearTimeout(typingTimeout.current);
  };

  const handleSendImage = async (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith("image/")) {
      toast.error("Please choose an image file");
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      await sendMessage({ image: reader.result });
      e.target.value = "";
    };
    reader.readAsDataURL(file);
  };

  const startEdit = (msg) => {
    setEditingId(msg._id);
    setInput(msg.text);
    setShowEmoji(false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setInput("");
  };

  const addEmoji = (emoji) => setInput((prev) => prev + emoji);

  // Empty state
  if (!selectedUser) {
    return (
      <div className="hidden md:flex flex-col items-center justify-center gap-4 h-full text-center p-6 bg-ground/40">
        <div className="relative flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute w-32 h-32 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(86,168,255,0.18), transparent 70%)" }}
          />
          <div className="relative w-16 h-16 rounded-2xl bg-surface border border-line flex items-center justify-center shadow-lg">
            <img src={assets.logo_icon} alt="" className="w-9 h-9" />
          </div>
        </div>
        <div>
          <p className="font-display text-xl font-semibold text-fg">Pick up a conversation</p>
          <p className="text-sm text-muted max-w-xs mt-1">
            Choose someone from the list to start chatting in real time.
          </p>
        </div>
        <span className="font-mono text-[10px] tracking-widest text-faint mt-2">
          REAL-TIME · SOCKET-POWERED
        </span>
      </div>
    );
  }

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="h-full w-full flex flex-col bg-ground/30">

      {/* Header */}
      <div className="flex items-center justify-between px-4 md:px-5 py-3 bg-surface/80 backdrop-blur border-b border-line">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedUser(null)}
            className="md:hidden p-1.5 -ml-1.5 rounded-lg text-muted hover:text-fg hover:bg-surface2 transition"
            aria-label="Back"
          >
            <IoMdArrowBack className="w-5 h-5" />
          </button>
          <div className="relative">
            <img src={selectedUser.profilePic || assets.avatar_icon} alt="" className="w-9 h-9 rounded-full object-cover border border-line" />
            <span className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-surface ${isOnline ? "bg-online" : "bg-faint"}`} />
          </div>
          <div className="flex flex-col">
            <p className="font-medium text-fg leading-tight">{selectedUser.fullName}</p>
            <span className="h-4 flex items-center">
              {isTyping ? (
                <span className="flex items-center gap-1.5 font-mono text-[10px] tracking-wide text-accent">
                  <span className="flex gap-0.5">
                    <span className="typing-dot" style={{ animationDelay: "0ms" }} />
                    <span className="typing-dot" style={{ animationDelay: "150ms" }} />
                    <span className="typing-dot" style={{ animationDelay: "300ms" }} />
                  </span>
                  TYPING
                </span>
              ) : (
                <span className="font-mono text-[10px] tracking-wide text-faint">
                  {isOnline ? "ONLINE" : "OFFLINE"}
                </span>
              )}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 text-muted">
          <button
            onClick={() => setIsInfoOpen(true)}
            className="md:hidden p-2 rounded-lg hover:text-fg hover:bg-surface2 transition"
            aria-label="Contact info"
          >
            <IoInformationCircleOutline className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 md:px-6 py-5 space-y-2">
        {messages.map((msg, index) => {
          const isMe = msg.senderId === authUser._id;
          const showDate = isNewDay(msg.createdAt, messages[index - 1]?.createdAt);
          return (
            <div key={msg._id || index}>
              {showDate && (
                <div className="flex justify-center my-4">
                  <span className="font-mono text-[10px] tracking-widest text-muted bg-surface2 border border-line px-3 py-1 rounded-full">
                    {formatDateLabel(msg.createdAt).toUpperCase()}
                  </span>
                </div>
              )}

              <div className={`group flex items-end gap-2 animate-msgIn ${isMe ? "justify-end" : "justify-start"}`}>
                {!isMe && (
                  <img src={selectedUser.profilePic || assets.avatar_icon} alt="" className="w-7 h-7 rounded-full object-cover shrink-0" />
                )}

                {isMe && (
                  <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition self-center">
                    {!msg.image && (
                      <button onClick={() => startEdit(msg)} className="text-faint hover:text-fg transition" title="Edit">
                        <FiEdit2 size={13} />
                      </button>
                    )}
                    <button onClick={() => deleteMessage(msg._id)} className="text-faint hover:text-red-400 transition" title="Delete">
                      <FiTrash2 size={13} />
                    </button>
                  </div>
                )}

                <div
                  className={`max-w-[78%] px-3.5 py-2 shadow-sm
                  ${isMe
                      ? "bg-accent text-accentink rounded-2xl rounded-br-md"
                      : "bg-surface2 text-fg rounded-2xl rounded-bl-md border border-line"}`}
                >
                  {msg.image ? (
                    <img src={msg.image} alt="" className="rounded-lg max-w-[230px]" />
                  ) : (
                    <p className="text-sm break-words leading-relaxed">{msg.text}</p>
                  )}
                  <span className={`flex items-center justify-end gap-1 font-mono text-[10px] mt-1 ${isMe ? "text-accentink/70" : "text-faint"}`}>
                    {msg.edited && <span className="italic">edited</span>}
                    {formatMsgTime(msg.createdAt)}
                    {isMe &&
                      (msg.seen ? (
                        <BsCheckAll size={14} className="text-accentink" />
                      ) : (
                        <BsCheck size={14} className="text-accentink/70" />
                      ))}
                  </span>
                </div>

                {isMe && (
                  <img src={authUser.profilePic || assets.avatar_icon} alt="" className="w-7 h-7 rounded-full object-cover shrink-0" />
                )}
              </div>
            </div>
          );
        })}
        <div ref={scrollEnd}></div>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="relative flex items-center gap-2 px-4 md:px-5 py-3 border-t border-line bg-surface/80 backdrop-blur">
        {showEmoji && <EmojiPicker onSelect={addEmoji} />}

        <button
          type="button"
          onClick={() => setShowEmoji((s) => !s)}
          className={`p-2 rounded-lg transition ${showEmoji ? "text-accent bg-accent/10" : "text-muted hover:text-fg hover:bg-surface2"}`}
          title="Emoji"
        >
          <BsEmojiSmile className="w-5 h-5" />
        </button>

        {!editingId && (
          <>
            <label htmlFor="media" className="p-2 rounded-lg text-muted hover:text-fg hover:bg-surface2 transition cursor-pointer">
              <CiImageOn className="w-5 h-5" />
            </label>
            <input type="file" id="media" accept="image/png, image/jpeg, image/jpg" onChange={handleSendImage} className="hidden" />
          </>
        )}

        <input
          type="text"
          value={input}
          onChange={handleInputChange}
          placeholder={editingId ? "Edit message…" : "Type a message…"}
          className="flex-1 px-4 py-2.5 bg-surface2 rounded-xl text-sm text-fg placeholder-faint focus:outline-none border border-line focus:border-accent/50 transition"
        />

        {editingId && (
          <button type="button" onClick={cancelEdit} className="p-2 rounded-lg text-muted hover:text-fg hover:bg-surface2 transition" title="Cancel edit">
            <MdClose className="w-5 h-5" />
          </button>
        )}

        <button
          type="submit"
          className="bg-accent hover:brightness-110 p-2.5 rounded-xl text-accentink transition shrink-0"
          aria-label="Send"
        >
          <IoSend className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};

export default ChatContainer;
