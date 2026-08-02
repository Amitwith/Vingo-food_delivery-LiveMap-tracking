const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
    },
    mobile: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      emum: ["user", "owner", "deliveryBoy"],
      required: true,
    },
    resetOTP: {
      type: String,
    },
    verifyOTP: {
      type: Boolean,
      default: false,
    },
    expireOTP: {
      type: Date,
    },
  },

  { timestamps: true },
);

const userModel = mongoose.model("User", userSchema);

module.exports = userModel;
