import Message from "../models/Message.js";
import User from "../models/User.js";
import cloudinary from "../lib/cloudinary.js";
import { io, userSocketMap } from "../server.js";

// Get all users except the logged-in one, with per-user unread message counts.
export const getUsersForSidebar = async (req, res) => {
  try {
    const userId = req.user._id;

    const filteredUsers = await User.find({ _id: { $ne: userId } }).select(
      "-password"
    );

    // For each user: unseen count + the latest message in the conversation.
    const unseenMessages = {};
    const lastMessages = {};
    await Promise.all(
      filteredUsers.map(async (user) => {
        const count = await Message.countDocuments({
          senderId: user._id,
          receiverId: userId,
          seen: false,
        });
        if (count > 0) unseenMessages[user._id] = count;

        const last = await Message.findOne({
          $or: [
            { senderId: userId, receiverId: user._id },
            { senderId: user._id, receiverId: userId },
          ],
        }).sort({ createdAt: -1 });

        if (last) {
          lastMessages[user._id] = {
            text: last.text,
            image: last.image,
            createdAt: last.createdAt,
            fromMe: last.senderId.toString() === userId.toString(),
          };
        }
      })
    );

    res.json({ success: true, users: filteredUsers, unseenMessages, lastMessages });
  } catch (error) {
    console.error("getUsersForSidebar error:", error.message);
    res.json({ success: false, message: error.message });
  }
};

// Get the full conversation between the logged-in user and a selected user.
export const getMessages = async (req, res) => {
  try {
    const { id: selectedUserId } = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: selectedUserId },
        { senderId: selectedUserId, receiverId: myId },
      ],
    }).sort({ createdAt: 1 });

    // Mark messages from the selected user as seen.
    const result = await Message.updateMany(
      { senderId: selectedUserId, receiverId: myId, seen: false },
      { seen: true }
    );

    // Tell the sender (if online) that their messages to me are now seen,
    // so their delivered/seen ticks update in real time.
    if (result.modifiedCount > 0) {
      const senderSocketId = userSocketMap[selectedUserId];
      if (senderSocketId) {
        io.to(senderSocketId).emit("messagesSeen", { by: myId.toString() });
      }
    }

    res.json({ success: true, messages });
  } catch (error) {
    console.error("getMessages error:", error.message);
    res.json({ success: false, message: error.message });
  }
};

// Mark a single message as seen (by message id).
export const markMessageAsSeen = async (req, res) => {
  try {
    const { id } = req.params;
    await Message.findByIdAndUpdate(id, { seen: true });
    res.json({ success: true });
  } catch (error) {
    console.error("markMessageAsSeen error:", error.message);
    res.json({ success: false, message: error.message });
  }
};

// Send a message (text and/or image) to a selected user.
export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const receiverId = req.params.id;
    const senderId = req.user._id;

    let imageUrl;
    if (image) {
      const upload = await cloudinary.uploader.upload(image);
      imageUrl = upload.secure_url;
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      text,
      image: imageUrl,
    });

    // Emit the new message to the receiver in real time if they are online.
    const receiverSocketId = userSocketMap[receiverId];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("newMessage", newMessage);
    }

    res.json({ success: true, newMessage });
  } catch (error) {
    console.error("sendMessage error:", error.message);
    res.json({ success: false, message: error.message });
  }
};

// Delete a message (only the sender may delete their own message).
export const deleteMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const message = await Message.findById(id);

    if (!message) {
      return res.json({ success: false, message: "Message not found" });
    }
    if (message.senderId.toString() !== req.user._id.toString()) {
      return res.json({ success: false, message: "Not authorized" });
    }

    await message.deleteOne();

    // Notify the receiver in real time so it disappears on their side too.
    const receiverSocketId = userSocketMap[message.receiverId.toString()];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("messageDeleted", { messageId: id });
    }

    res.json({ success: true, messageId: id });
  } catch (error) {
    console.error("deleteMessage error:", error.message);
    res.json({ success: false, message: error.message });
  }
};

// Edit the text of a message (only the sender, text messages only).
export const editMessage = async (req, res) => {
  try {
    const { id } = req.params;
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.json({ success: false, message: "Text cannot be empty" });
    }

    const message = await Message.findById(id);
    if (!message) {
      return res.json({ success: false, message: "Message not found" });
    }
    if (message.senderId.toString() !== req.user._id.toString()) {
      return res.json({ success: false, message: "Not authorized" });
    }
    if (message.image) {
      return res.json({ success: false, message: "Cannot edit an image message" });
    }

    message.text = text.trim();
    message.edited = true;
    await message.save();

    // Notify the receiver in real time.
    const receiverSocketId = userSocketMap[message.receiverId.toString()];
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("messageEdited", { message });
    }

    res.json({ success: true, message });
  } catch (error) {
    console.error("editMessage error:", error.message);
    res.json({ success: false, message: error.message });
  }
};
