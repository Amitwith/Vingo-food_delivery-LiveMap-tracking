import React, { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
function Passwordforgot() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [OTP, setOTP] = useState("");
  const [changePassword, setChangePassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();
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
              />
            </div>
            <button
              className={`w-full font-semibold py-2 rounded-lg transistion duration-200 bg-[#ff4d2d] text-[#ffff] hover:bg-[#e64234] cursor-pointer`}
            >
              Send OTP
            </button>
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
                value={OTP}
                onChange={(e) => setOTP(e.target.value)}
              />
            </div>
            <button
              className={`w-full font-semibold py-2 rounded-lg transistion duration-200 bg-[#ff4d2d] text-[#ffff] hover:bg-[#e64234] cursor-pointer`}
            >
              Verify OTP
            </button>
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
                value={changePassword}
                onChange={(e) => setChangePassword(e.target.value)}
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
              />
            </div>

            <button
              className={`w-full font-semibold py-2 rounded-lg transistion duration-200 bg-[#ff4d2d] text-[#ffff] hover:bg-[#e64234] cursor-pointer`}
            >
              Reset
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Passwordforgot;
