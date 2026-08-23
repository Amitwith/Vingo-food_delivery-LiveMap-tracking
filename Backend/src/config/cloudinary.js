const { v2: cloudinary } = require("cloudinary");
const fs = require("fs");

const uploadOnCloudinary = async (file) => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_APIKEY,
    api_secret: process.env.CLOUDINARY_APISECRET,
  });

  try {
    const rersult = await cloudinary.uploader.upload(file);
    fs.unlinkSync(file);
    return rersult.secure_url;
  } catch (error) {
    fs.unlinkSync(file);
    console.log(error);
  }
};

module.exports = uploadOnCloudinary;
