import React from "react";
import { useEffect } from "react";
import { serverUrl } from "../App";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { setShopData } from "../redux/ownerSlice";

function useGetMyShop() {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchMyShop = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/shop/get-shop`, {
          withCredentials: true,
        });
        dispatch(setUserData(result.data));
        fetchMyShop();
      } catch (error) {
        console.log(error);
        dispatch(setShopData(null));
      }
    };
  }, []);
}

export default useGetMyShop;
