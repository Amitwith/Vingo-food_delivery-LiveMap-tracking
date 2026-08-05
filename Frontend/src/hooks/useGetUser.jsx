import React from "react";
import { useEffect } from "react";
import { serverUrl } from "../App";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

function useGetUser() {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const result = await axios.get(`${serverUrl}/api/user/current`, {
          withCredentials: true,
        });
        // console.log(result.data);
        dispatch(setUserData(result.data));
      } catch (error) {
        console.log(error);
      }
    };

    fetchCurrentUser();
  }, []);
}

export default useGetUser;
