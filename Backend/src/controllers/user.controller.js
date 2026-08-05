const userModel = require("../model/user.model");

const getCurrentUser = async (req, res) => {
  try {
    console.log("body in getuser ", req.body);
    const userId = req.userId;
    console.log(userId);
    console.log("My User Id", userId);
    if (!userId) {
      return res.status(400).json({ message: "userId is not found" });
    }

    const user = await userModel.findById(req.userId);
    if (!user) {
      return res.status(400).json({ message: "user is not found" });
    }

    return res.status(200).json({
      message: "User get successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: `getcurrentuser error : ${error}` });
  }
};

module.exports = { getCurrentUser };
