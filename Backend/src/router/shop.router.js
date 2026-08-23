const express = require("express");
const { isAuth } = require("../middelwares/isAuth");
const { createShopAndEdit } = require("../controllers/shop.controller");
const upload = require("../middelwares/multer");

const shopRouter = express.Router();

shopRouter.post(
  "/create-edit",
  isAuth,
  upload.single("image"),
  createShopAndEdit,
);

module.exports = shopRouter;
