const express = require("express");
const { isAuth } = require("../middelwares/isAuth");
const {
  createShopAndEdit,
  GetShop,
} = require("../controllers/shop.controller");
const upload = require("../middelwares/multer");

const shopRouter = express.Router();

shopRouter.post(
  "/create-edit",
  isAuth,
  upload.single("image"),
  createShopAndEdit,
);
shopRouter.get("/get-shop", isAuth, GetShop);

module.exports = shopRouter;
