const express = require("express");
const {
  signUp,
  signIn,
  logOut,
  sendOTP,
  isverifyOTP,
  resetPassword,
  googleAuth,
} = require("../controllers/auth.controller");
const authRouter = express.Router();

authRouter.post("/signup", signUp);
authRouter.post("/signin", signIn);
authRouter.post("/logout", logOut);
authRouter.post("/send-otp", sendOTP);
authRouter.post("/verify-otp", isverifyOTP);
authRouter.post("/reset-password", resetPassword);
authRouter.post("/google-auth", googleAuth);

module.exports = authRouter;
