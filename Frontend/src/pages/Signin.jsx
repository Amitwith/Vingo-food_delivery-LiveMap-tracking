import React, { useState } from "react";
import { FaRegEye } from "react-icons/fa";
import { FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../App";
import axios from "axios";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../../firebase";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function Signin() {
  const primaryColor = "#ff4d2d";
  const hoverColor = "#e64234";
  const bgColor = "#fff9f6";
  const borderColor = "#ddd";
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const handelSignIn = async () => {
    setLoading(true);
    try {
      console.log(serverUrl);
      const result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        {
          email,
          password,
        },
        { withCredentials: true },
      );

      navigate("/");
      // console.log(result);
      dispatch(setUserData(result.data));
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
      setLoading(false);
    }
  };
  const handelGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    try {
      const { data } = await axios.post(
        `${serverUrl}/api/auth/google-auth`,
        {
          email: result.user.email,
        },
        { withCredentials: true },
      );
      setErr("");
      dispatch(setUserData(data));
    } catch (error) {
      setErr(error?.response?.data?.message);
    }
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center p-4"
      style={{ background: bgColor }}
    >
      <div
        className={`bg-white rounded-xl shadow-lg w-full max-w-md p-8 `}
        style={{ border: `1px solid ${borderColor}` }}
      >
        <h1
          className={`text-3xl font-bold mb-2 `}
          style={{ color: `${primaryColor}` }}
        >
          Vingo
        </h1>
        <p className="text-gray-600 mb-8">
          Sign In account to get started with delicious food deliveries
        </p>

        {/* Email */}
        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-1"
          >
            Email
          </label>
          <input
            type="email"
            className="w-full border rounded-lg px-3 py-2 focus:outline-none "
            placeholder="Enter Email"
            style={{ border: `1px solid ${borderColor}` }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}

        <div className="mb-4">
          <label
            htmlFor="password"
            className="block text-gray-700 font-medium mb-1"
          >
            Password
          </label>
          <div className="relative">
            <input
              type={`${showPassword ? "text" : "password"}`}
              className="w-full border rounded-lg px-3 py-2 focus:outline-none "
              placeholder="Enter Password"
              style={{ border: `1px solid ${borderColor}` }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              className="absolute right-3 top-[15px] text-gray-500 cursor-pointer"
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {!showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
            </button>
          </div>
        </div>
        <div
          className="text-right cursor-pointer mb-4 text-[#ff4d2d]"
          onClick={() => navigate("/password-forgot")}
        >
          Forgot Password
        </div>

        {/* Button */}
        <button
          className={`w-full font-semibold py-2 rounded-lg transistion duration-200 bg-[#ff4d2d] text-[#ffff] hover:bg-[#e64234] cursor-pointer`}
          onClick={handelSignIn}
          disabled={loading}
        >
          {loading ? <ClipLoader size={20} /> : "Sign In"}
        </button>
        <p className="text-red-500 text-center">{err}</p>
        {/* Google Sign in button */}

        <button
          className="w-full mt-4 flex items-center justify-center gap-2 border-[1px] rounded-lg px-4 py-2 transistion duration-200 cursor-pointer border-gray-400 hover:bg-gray-200"
          onClick={handelGoogle}
        >
          <FcGoogle size={20} />
          <span>Sign In with Google</span>
        </button>

        <p
          className="text-center mt-2 cursor-pointer"
          onClick={() => navigate("/signup")}
        >
          Want to create new account?
          <span className="text-[#ff4d2d] cursor-pointer font-medium">
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signin;
