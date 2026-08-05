const userModel = require("../model/user.model");
const bcryptjs = require("bcryptjs");
const genToken = require("../config/token");
const cookie = require("cookie-parser");
const sendMail = require("../config/mailer");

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
  try {
    const { email, password } = req.body;

    let user = await userModel.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User does not Exist" });
    }

    const isMatch = await bcryptjs.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "incorrect Password" });
    }

    const token = await genToken(user._id);
    console.log("token", token);
    res.cookie("token", token, {
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });
    console.log("my token", req.cookies.token);

    return res.status(200).json({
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

const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not Exist" });
    }
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    user.resetOTP = otp;
    user.expireOTP = new Date(Date.now() + 5 * 60 * 1000);
    await user.save();
    await sendMail(email, otp);
    return res.status(200).json({ message: "OTP send Successfully" });
  } catch (error) {
    return res.status(500).json({ message: `sendOtp ${error}` });
  }
};

const isverifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await userModel.findOne({ email });
    if (!user || user.resetOTP != otp || user.expireOTP < Date.now()) {
      return res.status(400).json({ message: `invalid user/expire OTP` });
    }
    user.resetOTP = undefined;
    user.verifyOTP = true;
    user.expireOTP = undefined;
    await user.save();
    return res.status(200).json({ message: "OTP verify Successfully" });
  } catch (error) {
    return res.status(400).json({ message: `Verify OTP Error : ${error}` });
  }
};

const resetPassword = async (req, res) => {
  try {
    const { email, newPassword } = req.body;
    const user = await userModel.findOne({ email });
    if (!user || !user.verifyOTP) {
      return res.status(400).json({ message: "OTP verification is required" });
    }
    const hashnewPassword = await bcryptjs.hash(newPassword, 10);
    user.password = hashnewPassword;
    user.verifyOTP = false;
    await user.save();
    return res.status(200).json({ message: "Password Changed Successfully" });
  } catch (error) {
    return res.status(400).json({ message: `Reset Password Error : ${error}` });
  }
};

const googleAuth = async (req, res) => {
  try {
    const { fullName, email, mobile, role } = req.body;
    let user = await userModel.findOne({ email });

    if (!user) {
      user = await userModel.create({
        fullName,
        email,
        mobile,
        role,
      });
    }
    const token = await genToken(user._id);

    res.cookie("token", token, {
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
    });

    return res.status(200).json({
      message: "User created successfully",
      token,
      user,
    });
  } catch (error) {
    return res.status(500).json({ message: `Google Auth error :  ${error}` });
  }
};

module.exports = {
  signUp,
  signIn,
  logOut,
  sendOTP,
  isverifyOTP,
  resetPassword,
  googleAuth,
};
