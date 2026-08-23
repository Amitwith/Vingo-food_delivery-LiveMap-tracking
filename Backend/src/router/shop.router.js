const express = require("express");
const { isAuth } = require("../middelwares/isAuth");
const { createShopAndEdit } = require("../controllers/shop.controller");

const shopRouter = express.Router();

shopRouter.post("/create-edit", isAuth, createShopAndEdit);

module.exports = shopRouter;
