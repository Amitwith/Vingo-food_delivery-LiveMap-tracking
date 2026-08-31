import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Passwordforgot from "./pages/password-forgot";
import useGetUser from "./hooks/useGetUser";
import { useSelector } from "react-redux";
import Home from "./pages/Home";
import useGetCity from "./hooks/useGetCity";
import useGetMyShop from "./hooks/useGetMyShop";
import CreateEditShop from "./pages/CreateEditShop";

export const serverUrl = "http://localhost:3000";

function App() {
  useGetUser();
  useGetCity();
  useGetMyShop();
  const userData = useSelector((state) => state.user.userData);

  return (
    <Routes>
      <Route
        path="/signup"
        element={!userData ? <Signup /> : <Navigate to="/" />}
      />
      <Route
        path="/signin"
        element={!userData ? <Signin /> : <Navigate to="/" />}
      />
      <Route
        path="/password-forgot"
        element={!userData ? <Passwordforgot /> : <Navigate to="/" />}
      />

      <Route
        path="/"
        element={userData ? <Home /> : <Navigate to="/signin" />}
      />

      <Route
        path="/create-edit-shop"
        element={userData ? <CreateEditShop /> : <Navigate to="/signin" />}
      />
    </Routes>
  );
}

export default App;
