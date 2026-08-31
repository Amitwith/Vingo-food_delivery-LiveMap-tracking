import React, { useState } from "react";
import { FaLocationDot } from "react-icons/fa6";
import { IoIosSearch } from "react-icons/io";
import { IoCartOutline } from "react-icons/io5";
import { useDispatch, useSelector } from "react-redux";
import { RxCross2 } from "react-icons/rx";
import axios from "axios";
import { serverUrl } from "../App";
import { linkWithCredential } from "firebase/auth";
import { setUserData } from "../redux/userSlice";
import { setShopData } from "../redux/ownerSlice";
import { FaPlus } from "react-icons/fa6";
import { HiMiniDocumentCurrencyDollar } from "react-icons/hi2";
export default function NavBar() {
  const [showPopUp, setShowPopUp] = useState(false);
  const [showSearch, setShowShearch] = useState(false);
  const dispatch = useDispatch();

  const userData = useSelector((state) => state.user.userData);
  const city = useSelector((state) => state.user.city);
  const shopData = useSelector((state) => state.owner.shopData);
  console.log(shopData);
  const handelLogOut = async () => {
    try {
      const result = await axios.post(`${serverUrl}/api/auth/logout`, {
        withCredential: true,
      });
      dispatch(setUserData(null));
      console.log(result);
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <div className=" w-full h-25 bg-[#fff9f6] flex items-center">
        <div className="w-[100%] flex items-center justify-between md:justify-around px-5 gap-2 ">
          {/* logo Name */}
          <h1 className="text-[##ff4d2d] font-bold text-2xl">Swifty</h1>

          {/* main nav items */}
          {userData.user.role == "user" && (
            <div className="w-[40%] bg-[#fff9f6]   px-2 py-5 shadow-xl rounded md:flex hidden md:block">
              {/* location img , name , search */}

              <div className="flex items-center justify-between  gap-2.5 px-4 border-r-[2px] border-gray-400 text-[18px]">
                {/* location */}
                <FaLocationDot size={25} className="text-[##ff4d2d] " />
                {/* city name */}
                <div className="text-gray-500 w-15 truncate">{city}</div>
              </div>

              <div className="flex px-4 gap-3 w-[100%] cursor-pointer">
                <IoIosSearch size={25} className="text-[#ff4d2d] font-medium" />
                <input
                  type="text"
                  placeholder="Search delicious food..."
                  className="w-[100%] text-gray-600 font-semibold outline-0"
                />
              </div>
            </div>
          )}

          {userData.user.role == "owner" && (
            <>
              {shopData && (
                <>
                  <button className=" hidden md:flex items-center gap-1 p-2 bg-[#ff4d2d]/10 text-[#ff4d2d] rounded-full cursor-pointer">
                    <FaPlus size={20} />
                    <span>Add Food Item</span>
                  </button>
                  <button className=" md:hidden flex w-[100px] items-center   p-2 bg-[#ff4d2d]/10 text-[#ff4d2d] justify-center rounded-full cursor-pointer">
                    <FaPlus size={20} />
                  </button>
                </>
              )}
              <div className="hidden md:flex items-center gap-2 px-3 font-medium py-2 bg-[#ff4d2d]/10 text-[#ff4d2d] rounded-full relative">
                <HiMiniDocumentCurrencyDollar size={20} />
                <span>Pending Order</span>
                <span className="right-0 -top-5 absolute text-xs bg-[#ff4d2d]  text-white rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </div>

              <div className="md:hidden flex items-center gap-2 px-3 font-medium py-2 bg-[#ff4d2d]/10 text-[#ff4d2d] rounded-full relative">
                <HiMiniDocumentCurrencyDollar size={20} />
                <span className="right-0 -top-5 absolute text-xs bg-[#ff4d2d]  text-white rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </div>
            </>
          )}
          {/* profile , cart */}

          <div className="flex items-center justify-center md:gap-5 gap-1.5 relative">
            {userData.user.role == "user" &&
              (!showSearch ? (
                <IoIosSearch
                  size={25}
                  className="text-[##ff4d2d] font-medium block md:hidden"
                  onClick={() => setShowShearch(true)}
                />
              ) : (
                <RxCross2
                  size={25}
                  className="text-[##ff4d2d] font-medium block md:hidden"
                  onClick={() => setShowShearch(false)}
                />
              ))}
            {userData.user.role == "user" && (
              <div className="relative">
                <IoCartOutline size={25} className="text-[#ff4d2d]" />
                <span className="absolute bottom-[15px] left-[19px]">0</span>
              </div>
            )}

            {userData.user.role == "user" && (
              <div className="bg-[#f5432438] px-1 py-1 rounded font-semibold text-[14px] hidden md:block">
                My Order
              </div>
            )}
            <div
              className="text-white bg-[#ff4d2d] w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[18px] cursor-pointer"
              onClick={() => setShowPopUp((pre) => !pre)}
            >
              {userData.user.fullName.slice(0, 1)}
            </div>
          </div>

          {/* PopUp  */}

          {showPopUp && (
            <div className="md:w-[150px] w-[120px] bg-white rounded h-[100px] flex items-center flex-col pt-2 gap-1 absolute top-20 md:right-25  right-5  border-[1px] border-gray-400">
              <div className="font-bold text-gray-700">
                {userData.user.fullName}
              </div>
              <div className="text-gray-700 font-semibold cursor-pointer block md:hidden">
                My Order
              </div>
              <div className="cursor-pointer" onClick={handelLogOut}>
                Log Out
              </div>
            </div>
          )}
        </div>
      </div>

      {showSearch && (
        <div className="flex justify-center md:hidden">
          <div className="w-[80%]  bg-[#fff9f6]  mx-5 px-3 py-2 shadow-xl rounded flex ">
            {/* location img , name , search */}
            <div className="flex items-center justify-between  gap-2.5 px-4 border-r-[2px] border-gray-400 text-[18px]">
              {/* location */}
              <FaLocationDot size={25} className="text-[##ff4d2d] " />
              {/* city name */}
              <div className="text-gray-500 w-15 truncate">{city}</div>
            </div>

            <div className="flex px-4 gap-3 w-[100%] cursor-pointer">
              <IoIosSearch size={25} className="text-[##ff4d2d] font-medium" />
              <input
                type="text"
                placeholder="Search delicious food..."
                className="w-[100%] text-gray-600 font-semibold outline-0"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
