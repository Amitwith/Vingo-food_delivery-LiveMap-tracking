const express = require("express");
const { signUp, signIn, logOut } = require("../controllers/auth.controller");
const authRouter = express.Router();

authRouter.post("/signup", signUp);
authRouter.post("/signin", signIn);
authRouter.post("/logout", logOut);

module.exports = authRouter;
