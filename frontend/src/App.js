import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./Components/Navbar/Navbar";
import Login from "./Components/Login/login";
import Signup from "./Components/Signup/signup";
import Profile from "./Components/Profile/profile";
import ChangePassword from "./Components/changepassword/changepassword";
import Home from "./Components/Home/home";

import { ToastContainer } from "react-toastify";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("isLoggedIn") === "true"
  );

  return (
    <div className="App">
      <ToastContainer />
      <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

      {/* ✅ FIXED */}
      <div className="main-content">
        <Routes>
          <Route
            path="/login"
            element={
              isLoggedIn ? (
                <Navigate to="/home" replace />
              ) : (
                <Login setIsLoggedIn={setIsLoggedIn} />
              )
            }
          />

          <Route
            path="/signup"
            element={
              isLoggedIn ? <Navigate to="/home" replace /> : <Signup />
            }
          />

          <Route
            path="/home"
            element={
              isLoggedIn ? <Home /> : <Navigate to="/login" replace />
            }
          />

          <Route
            path="/profile"
            element={
              isLoggedIn ? (
                <Profile setIsLoggedIn={setIsLoggedIn} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/changepassword"
            element={
              isLoggedIn ? <ChangePassword /> : <Navigate to="/login" replace />
            }
          />


          <Route
            path="/"
            element={
              <Navigate to={isLoggedIn ? "/home" : "/login"} replace />
            }
          />

          <Route
            path="*"
            element={
              <Navigate to={isLoggedIn ? "/home" : "/login"} replace />
            }
          />

        </Routes>
      </div>
    </div>
  );
}

export default App;