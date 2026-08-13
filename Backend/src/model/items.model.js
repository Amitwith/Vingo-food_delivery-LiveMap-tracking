const mongoose = require("mongoose");
const itemsSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    Shop: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Shop",
      required: true,
    },
    category: {
      type: String,
      enum: [
        "Pizza",
        "North Indian",
        "South Indian",
        "Chinese",
        "Fast Food",
        "Desserts",
        "Cakes",
        "Healthy Food",
        "Breakfast",
        "Snacks",
        "Other",
      ],
      required: true,
    },
    prices: {
      type: Number,
      min: 0,
      required: true,
    },
    foodType: {
      type: String,
      enum: ["Veg", "Non-Veg"],
      required: true,
    },
  },
  { timestamps: true },
);

const Item = mongoose.model("Item", itemsSchema);

module.exports = Item;
