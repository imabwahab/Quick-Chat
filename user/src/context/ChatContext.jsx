import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "./AuthContext";

const ChatContext = createContext();

export const useChat = () => useContext(ChatContext);

export const ChatProvider = ({ children }) => {
  const { axios, socket, authUser } = useAuth();

  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [unseenMessages, setUnseenMessages] = useState({});
  const [lastMessages, setLastMessages] = useState({}); // latest message per conversation
  const [isTyping, setIsTyping] = useState(false); // selected user typing to me

  // Load the sidebar user list plus unseen counts and last-message previews.
  const getUsers = async () => {
    try {
      const { data } = await axios.get("/api/messages/users");
      if (data.success) {
        setUsers(data.users);
        setUnseenMessages(data.unseenMessages);
        setLastMessages(data.lastMessages || {});
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Update a conversation's last-message preview.
  const setPreview = (otherUserId, msg, fromMe) =>
    setLastMessages((prev) => ({
      ...prev,
      [otherUserId]: {
        text: msg.text,
        image: msg.image,
        createdAt: msg.createdAt || new Date().toISOString(),
        fromMe,
      },
    }));

  // Load the conversation with a given user.
  const getMessages = async (userId) => {
    try {
      const { data } = await axios.get(`/api/messages/${userId}`);
      if (data.success) {
        setMessages(data.messages);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Send a message to the currently selected user.
  const sendMessage = async (messageData) => {
    try {
      const { data } = await axios.post(
        `/api/messages/send/${selectedUser._id}`,
        messageData
      );
      if (data.success) {
        setMessages((prev) => [...prev, data.newMessage]);
        setPreview(selectedUser._id, data.newMessage, true);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Delete one of my messages.
  const deleteMessage = async (messageId) => {
    try {
      const { data } = await axios.delete(`/api/messages/delete/${messageId}`);
      if (data.success) {
        setMessages((prev) => prev.filter((m) => m._id !== messageId));
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Edit the text of one of my messages.
  const editMessage = async (messageId, text) => {
    try {
      const { data } = await axios.put(`/api/messages/edit/${messageId}`, {
        text,
      });
      if (data.success) {
        setMessages((prev) =>
          prev.map((m) => (m._id === messageId ? data.message : m))
        );
        return true;
      }
      toast.error(data.message);
      return false;
    } catch (error) {
      toast.error(error.message);
      return false;
    }
  };

  // Emit a typing / stop-typing signal to the selected user.
  const emitTyping = (typing) => {
    if (!socket || !selectedUser) return;
    socket.emit(typing ? "typing" : "stopTyping", {
      receiverId: selectedUser._id,
    });
  };

  // Subscribe to socket events for the chat.
  useEffect(() => {
    if (!socket) return;

    const handleNewMessage = (newMessage) => {
      if (selectedUser && newMessage.senderId === selectedUser._id) {
        // Conversation is open, so append it and mark it seen.
        newMessage.seen = true;
        setMessages((prev) => [...prev, newMessage]);
        axios.put(`/api/messages/mark/${newMessage._id}`);
      } else {
        // Otherwise bump the unseen counter for that sender.
        setUnseenMessages((prev) => ({
          ...prev,
          [newMessage.senderId]: (prev[newMessage.senderId] || 0) + 1,
        }));
      }
      // Keep the sidebar preview current either way.
      setPreview(newMessage.senderId, newMessage, false);
    };

    // The other user opened our chat: mark my messages to them as seen.
    const handleMessagesSeen = ({ by }) => {
      if (selectedUser && by === selectedUser._id) {
        setMessages((prev) =>
          prev.map((m) =>
            m.senderId === authUser?._id ? { ...m, seen: true } : m
          )
        );
      }
    };

    const handleMessageDeleted = ({ messageId }) => {
      setMessages((prev) => prev.filter((m) => m._id !== messageId));
    };

    const handleMessageEdited = ({ message }) => {
      setMessages((prev) =>
        prev.map((m) => (m._id === message._id ? message : m))
      );
    };

    const handleTyping = ({ senderId }) => {
      if (selectedUser && senderId === selectedUser._id) setIsTyping(true);
    };

    const handleStopTyping = ({ senderId }) => {
      if (selectedUser && senderId === selectedUser._id) setIsTyping(false);
    };

    socket.on("newMessage", handleNewMessage);
    socket.on("messagesSeen", handleMessagesSeen);
    socket.on("messageDeleted", handleMessageDeleted);
    socket.on("messageEdited", handleMessageEdited);
    socket.on("typing", handleTyping);
    socket.on("stopTyping", handleStopTyping);

    return () => {
      socket.off("newMessage", handleNewMessage);
      socket.off("messagesSeen", handleMessagesSeen);
      socket.off("messageDeleted", handleMessageDeleted);
      socket.off("messageEdited", handleMessageEdited);
      socket.off("typing", handleTyping);
      socket.off("stopTyping", handleStopTyping);
    };
  }, [socket, selectedUser, authUser, axios]);

  // Reset the typing indicator whenever the open conversation changes.
  useEffect(() => {
    setIsTyping(false);
  }, [selectedUser]);

  const value = {
    messages,
    users,
    selectedUser,
    unseenMessages,
    lastMessages,
    isTyping,
    setSelectedUser,
    setUnseenMessages,
    getUsers,
    getMessages,
    sendMessage,
    deleteMessage,
    editMessage,
    emitTyping,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
