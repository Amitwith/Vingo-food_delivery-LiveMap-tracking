const express = require("express");
const { isAuth } = require("../middelwares/isAuth");
const upload = require("../middelwares/multer");
const { createItems, editItem } = require("../controllers/item.controller");

const ItemRouter = express.Router();

ItemRouter.post("/create-item", isAuth, upload.single("image"), createItems);
ItemRouter.post("/edit-item/:itemId", isAuth, upload.single("image"), editItem);

module.exports = ItemRouter;
