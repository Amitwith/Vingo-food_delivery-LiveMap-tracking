import React from "react";
import { useEffect } from "react";
import { serverUrl } from "../App";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setAddress, setCity, setState, setUserData } from "../redux/userSlice";

function useGetCity() {
  const dispatch = useDispatch();
  const userData = useSelector((state) => state.user.userData);
  const apiKey = import.meta.env.VITE_GEO_API_KEY;
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const result = await axios.get(
        `https://api.geoapify.com/v1/geocode/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&type=postcode&format=json&apiKey=${apiKey}`,
      );

      dispatch(setCity(result.data.results[0].county));
      dispatch(setState(result.data.results[0].state));
      dispatch(setAddress(result.data.results[0].address_line2));
    });
  }, [setUserData]);
}

export default useGetCity;
