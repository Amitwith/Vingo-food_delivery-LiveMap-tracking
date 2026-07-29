const app = require("./src/app");
require("dotenv").config();
const connectDB = require("./src/config/db");

port = process.env.PORT || 8000;
app.listen(port, () => {
  connectDB();
  console.log(`Server is runing on port ${port}`);
});
