const uploadOnCloudinary = require("../config/cloudinary");
const Item = require("../model/items.model");
const Shop = require("../model/shop.model");

const createItems = async (req, res) => {
  try {
    const { name, category, foodType, prices } = req.body;
    let image;
    if (req.file) {
      image = await uploadOnCloudinary(req.file.path);
    }
    const shop = await Shop.findOne({ owner: user._id });
    if (!shop) {
      return res.status(400).json({ message: "Shop not found" });
    }
    const item = await Item.create({
      name,
      category,
      foodType,
      prices,
      image,
      shop: shop._id,
    });

    return res.status(201).json(item);
  } catch (error) {
    return res.status(500).json({ message: `create Items error ${error}` });
  }
};
