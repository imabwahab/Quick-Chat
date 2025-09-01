import jwt from "jsonwebtoken";

// Generate a signed JWT for the given user id.
export const generateToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};
