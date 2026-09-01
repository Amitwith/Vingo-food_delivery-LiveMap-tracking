import React, { useState } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { FaUtensils } from "react-icons/fa";
import { useSelector } from "react-redux";
function CreateEditShop() {
  const navigate = useNavigate();

  const shopData = useSelector((state) => state.owner.shopData);

  const { city, state, address } = useSelector((state) => state.user);
  const [name, setName] = useState(shopData?.name || "");
  const [Address, setAddress] = useState(shopData?.address || address);
  const [City, setCity] = useState(shopData?.city || city);
  const [State, setState] = useState(shopData?.city || state);
  const [frontendImage, setFrontendImage] = useState(shopData?.image || null);
  const [BackendImage, setBackendImage] = useState(null);
  const handelImage = (e) => {
    const file = e.target.files[0];
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };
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

          <div className="font-extrabold text-3xl text-gray-900 mb-4">
            {shopData ? "Edit Shop" : "Add Shop"}
          </div>

          <form className="w-full space-y-5">
            <div>
              <label className="text-sm block font-medium text-gray-700 mb-1">
                Name
              </label>
              <input
                type="text"
                placeholder="Enter Shop Name "
                className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                 focus:outline-none focus:ring-2 focus:ring-orange-500"
                onChange={(e) => setName(e.target.value)}
                value={name}
              />
            </div>
            <div>
              <label className="text-sm block font-medium text-gray-700 mb-1">
                Shop Image
              </label>
              <input
                type="file"
                accept="image/*"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                 focus:outline-none focus:ring-2 focus:ring-orange-500"
                onChange={handelImage}
              />
              {frontendImage && (
                <div className="mt-4">
                  <img
                    src={frontendImage}
                    alt=""
                    className="w-full object-cover border rounded-lg h-48"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <div>
                  <label className="text-sm block font-medium text-gray-700 mb-1">
                    State
                  </label>
                  <input
                    type="text"
                    placeholder="Enter State"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    onChange={(e) => setState(e.target.value)}
                    value={State}
                  />
                </div>
              </div>
              <div>
                <div>
                  <label className="text-sm block font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    placeholder="Enter City "
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                 focus:outline-none focus:ring-2 focus:ring-orange-500"
                    onChange={(e) => setCity(e.target.value)}
                    value={City}
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm block font-medium text-gray-700 mb-1">
                Address
              </label>
              <input
                type="text"
                placeholder="Enter Shop Address "
                className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                 focus:outline-none focus:ring-2 focus:ring-orange-500"
                onChange={(e) => setAddress(e.target.value)}
                value={Address}
              />
            </div>

            <button className="w-full bg-[#ff4d2d] text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:bg-orange-600 hover:shadow-lg transistion-all duration-200 cursor-pointer">
              Save
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default CreateEditShop;
