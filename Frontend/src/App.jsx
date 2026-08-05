import React from "react";
import { Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Passwordforgot from "./pages/password-forgot";
import useGetUser from "./hooks/useGetUser";

export const serverUrl = "http://localhost:3000";

function App() {
  useGetUser();
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="/signin" element={<Signin />} />
      <Route path="/password-forgot" element={<Passwordforgot />} />
    </Routes>
  );
}

export default App;
