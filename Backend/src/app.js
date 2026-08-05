const cookieParser = require("cookie-parser");
const express = require("express");
const cors = require("cors");
const authRouter = require("../src/router/auth.router");
const userRouter = require("./router/user.router");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());
app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

module.exports = app;
