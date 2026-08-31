import React from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { FaUtensils } from "react-icons/fa";
import { useSelector } from "react-redux";
function CreateEditShop() {
  const navigate = useNavigate();
  const shopData = useSelector((state) => state.owner.shopData);
  return (
    <div className="flex justify-center flex-col items-center p-6 bg-gradient-to-br from-orange-50 relative  to-white min-h-screen">
      <div
        className="absolute top-[20px] left-[20px] z-[10] mb-[10px] cursor-pointer"
        onClick={() => navigate("/")}
      >
        <IoIosArrowRoundBack size={35} className="text-[#ff4d2d] " />
      </div>

      <div className="max-w-lg w-full bg-white shadow-xl rounded-2xl  p-8  border border-orange-100">
        <div className="flex flex-col mb-6  items-center">
          <div className="bg-orange-100 p-4 rounded-full mb-4">
            <FaUtensils className="w-16 h-16 text-[#ff4d2d]" />
          </div>

          <div className="font-extrabold text-3xl text-gray-900">
            {shopData ? "Edit Shop" : "Add Shop"}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CreateEditShop;
