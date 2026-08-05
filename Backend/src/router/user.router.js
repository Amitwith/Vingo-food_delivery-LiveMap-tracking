const express = require("express");
const { getCurrentUser } = require("../controllers/user.controller");
const { isAuth } = require("../middelwares/isAuth");

const userRouter = express.Router();

userRouter.get("/current", isAuth, getCurrentUser);

module.exports = userRouter;
