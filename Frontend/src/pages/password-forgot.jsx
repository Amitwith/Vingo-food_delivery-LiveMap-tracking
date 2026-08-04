import React, { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { serverUrl } from "../App";
import { ClipLoader } from "react-spinners";
import axios from "axios";
function Passwordforgot() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOTP] = useState("");
  const [newPassword, setChangePassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handelSendOTP = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/send-otp`,
        { email },
        { withCredentials: true },
      );
      setStep(2);
      setErr("");
      console.log(result);
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
      setLoading(false);
    }
  };
  const handelVerifyOTP = async () => {
    setLoading(true);
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/verify-otp`,
        { email, otp },
        { withCredentials: true },
      );
      setStep(3);
      setErr("");
      console.log(result);
      setLoading(false);
    } catch (error) {
      setErr(error?.response?.data?.message);
      setLoading(false);
    }
  };

  const handelChangedPassword = async () => {
    setLoading(true);
    if (newPassword != confirmPassword) {
      return null;
    }
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/reset-password`,
        { email, newPassword },
        { withCredentials: true },
      );
      console.log(result);
      navigate("/signin");
      setErr("");
      setLoading(false);
    } catch (error) {
      setErr(error.response.data.message);
      setLoading(false);
    }
  };

  return (
    <div className="flex w-full items-center justify-center bg-[#fff9f6] min-h-screen p-4">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-8">
        <div className="flex items-center gap-4 mb-4">
          <IoIosArrowRoundBack
            size={30}
            className="text-[#ff4d2d] cursor-pointer"
            onClick={() => navigate("/signin")}
          />
          <h1 className="text-2xl font-bold text-center text-[#ff4d2d]">
            Forgot Password
          </h1>
        </div>

        {step == 1 && (
          <div>
            <div className="mb-6">
              <label
                htmlFor="email"
                className="block text-gray-700 font-medium mb-1"
              >
                Email
              </label>
              <input
                type="email"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button
              className={`w-full font-semibold py-2 rounded-lg transistion duration-200 bg-[#ff4d2d] text-[#ffff] hover:bg-[#e64234] cursor-pointer`}
              onClick={handelSendOTP}
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} /> : "Send OTP"}
            </button>
            <p className="text-red-500 text-center">{err}</p>
          </div>
        )}

        {step == 2 && (
          <div>
            <div className="mb-6">
              <label
                htmlFor="otp"
                className="block text-gray-700 font-medium mb-1"
              >
                OTP
              </label>
              <input
                type="email"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOTP(e.target.value)}
                required
              />
            </div>
            <button
              className={`w-full font-semibold py-2 rounded-lg transistion duration-200 bg-[#ff4d2d] text-[#ffff] hover:bg-[#e64234] cursor-pointer`}
              onClick={handelVerifyOTP}
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} /> : "Verify"}
            </button>
            <p className="text-red-500 text-center">{err}</p>
          </div>
        )}

        {step == 3 && (
          <div>
            <div className="mb-6">
              <label
                htmlFor="changepassword"
                className="block text-gray-700 font-medium mb-1"
              >
                Change Password
              </label>
              <input
                type="password"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="Enter New Password"
                value={newPassword}
                onChange={(e) => setChangePassword(e.target.value)}
                required
              />
            </div>
            <div className="mb-6">
              <label
                htmlFor="confirmpassword"
                className="block text-gray-700 font-medium mb-1"
              >
                Confirm Password
              </label>
              <input
                type="password"
                className="w-full border-[1px] border-gray-200 rounded-lg px-3 py-2 focus:outline-none "
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <p className="text-red-500 text-center">{err}</p>
            <button
              className={`w-full font-semibold py-2 rounded-lg transistion duration-200 bg-[#ff4d2d] text-[#ffff] hover:bg-[#e64234] cursor-pointer`}
              onClick={handelChangedPassword}
              disabled={loading}
            >
              {loading ? <ClipLoader size={20} /> : "Reset"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Passwordforgot;
