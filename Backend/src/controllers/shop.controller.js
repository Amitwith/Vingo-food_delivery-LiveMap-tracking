const uploadOnCloudinary = require("../config/cloudinary");
const Shop = require("../model/shop.model");

const createShopAndEdit = async (req, res) => {
  try {
    const { name, city, state, address } = req.body;
    let image;
    if (req.file) {
      image = await uploadOnCloudinary(req.file.path);
    }
    const shop = await Shop.findOne(req.userId);
    if (!shop) {
      shop = await Shop.create({
        name,
        city,
        state,
        address,
        owner: req.userId,
      });
    } else {
      shop = await Shop.findByIdAndUpdate(
        shop._id,
        {
          name,
          city,
          state,
          address,
          owner: req.userId,
        },
        { new: true },
      );
    }

    await shop.populate("owner");
    return res.status(201).json(shop);
  } catch (error) {
    return res.status(500).json({ mesage: `create shop error : ${error}` });
  }
};

module.exports = { createShopAndEdit };
