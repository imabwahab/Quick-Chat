import express from "express";
import {
  getUsersForSidebar,
  getMessages,
  markMessageAsSeen,
  sendMessage,
  deleteMessage,
  editMessage,
} from "../controllers/messageController.js";
import { protectRoute } from "../middleware/auth.js";

const messageRouter = express.Router();

messageRouter.get("/users", protectRoute, getUsersForSidebar);
messageRouter.put("/mark/:id", protectRoute, markMessageAsSeen);
messageRouter.post("/send/:id", protectRoute, sendMessage);
messageRouter.delete("/delete/:id", protectRoute, deleteMessage);
messageRouter.put("/edit/:id", protectRoute, editMessage);
messageRouter.get("/:id", protectRoute, getMessages);

export default messageRouter;
