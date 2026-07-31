require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/config/db");
port = process.env.PORT || 8000;
connectDB();
app.listen(port, () => {
  console.log(`Server is runing on port ${port}`);
});
