const multer = require("multer");

const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    cb(null, "/public");
  },
  filename: async (req, file, cb) => {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage });

module.exports = upload;
