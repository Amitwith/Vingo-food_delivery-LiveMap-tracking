const userModel = require("../model/user.model");
const bcryptjs = require("bcryptjs");
const genToken = require("../config/token");
const cookie = require("cookie-parser");

const signUp = async (req, res) => {
  try {
    const { fullName, email, password, mobile, role } = req.body;

    let user = await userModel.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User Already Exist" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "Password length must be 6" });
    }
    if (mobile.length < 10) {
      return res
        .status(400)
        .json({ message: "Mobile Number length must be 10 digit" });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    user = await userModel.create({
      fullName,
      email,
      password: hashedPassword,
      mobile,
      role,
    });

    const token = await genToken(user._id);

    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(201).json({
      message: "User Created Successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: `SingUp Error ${error}` });
  }
};

// SignIN

const signIn = async (req, res) => {
  console.log("step-1");
  try {
    const { email, password } = req.body;

    let user = await userModel.findOne({ email });
    console.log(user);
    if (!user) {
      return res.status(400).json({ message: "User does not Exist" });
    }

    const isMatch = await bcryptjs.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "incorrect Password" });
    }

    const token = await genToken(user._id);

    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(201).json({
      message: "User Fetch successfully",
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: `SingIn Error ${error}` });
  }
};
// LogOut

const logOut = async (req, res) => {
  try {
    res.clearCookie("token");
    res.status(200).json({ message: "Logout successfully" });
  } catch (error) {
    return res.status(500).json({ message: `LogOut Error ${error}` });
  }
};

module.exports = { signUp, signIn, logOut };
