const cookieParser = require("cookie-parser");
const express = require("express");
const cors = require("cors");
const authRouter = require("../src/router/auth.router");
const userRouter = require("./router/user.router");
const shopRouter = require("./router/shop.router");
const ItemRouter = require("./router/item.router");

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
app.use("/api/shop", shopRouter);
app.use("/api/item", ItemRouter);

module.exports = app;
