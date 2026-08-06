import React from "react";
import { useSelector } from "react-redux";
import UserDeshbord from "../components/UserDeshbord";
import OwnerDeshbord from "../components/OwnerDeshbord";
import DeliveryDeshboard from "../components/DeliveryDeshboard";

function Home() {
  const userData = useSelector((state) => state.user.userData);
  console.log("Home Render");
  console.log("home", userData.user.role);

  return (
    <div className="w-[100vw] m-h-[100vh] pt-[100px] flex flex-col items-center bg-[#fff9f6]">
      {userData.user.role == "user" && <UserDeshbord />}
      {userData.user.role == "owner" && <OwnerDeshbord />}
      {userData.user.role == "deliveryBoy" && <DeliveryDeshboard />}
    </div>
  );
}

export default Home;
