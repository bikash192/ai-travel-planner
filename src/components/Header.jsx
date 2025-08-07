import React, { useEffect, useRef, useState } from "react";
import { LOGO } from "../utils/constant";
import { googleLogout, useGoogleLogin } from "@react-oauth/google";
import axios from "axios";

const Header = () => {
  const [user, setUser] = useState(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [openDialog, setOpenDialog] = useState(false); // ✅ Moved inside component
  const dropdownRef = useRef(null);

  const GetUserProfile = (tokenInfo) => {
    axios
      .get(
        `https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo.access_token}`,
        {
          headers: {
            Authorization: `Bearer ${tokenInfo?.access_token}`,
            Accept: "application/json",
          },
        }
      )
      .then((res) => {
        localStorage.setItem("user", JSON.stringify(res.data));
        setOpenDialog(false);
        window.location.reload(); // ✅ Fix typo here: was "relaod"
      })
      .catch((err) => {
        console.error("Failed to get user profile:", err);
      });
  };

  const login = useGoogleLogin({
    onSuccess: (codeResp) => GetUserProfile(codeResp),
    onError: (error) => console.log("Login Failed:", error),
  });

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="px-4 py-3 shadow-md flex items-center justify-between bg-white">
      {/* Logo */}
      <img src={LOGO} alt="Logo" className="w-16 h-16 object-contain" />

      {/* Right section */}
      <div className="flex items-center gap-3 sm:gap-4">
        {!user ? (
          <button
            className="bg-black text-white text-sm sm:text-base px-4 sm:px-6 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300"
            onClick={() => login()}
          >
            Sign In
          </button>
        ) : (
          <>
            <a href="/create-trip">
              <button className="bg-black text-white text-sm sm:text-base px-4 sm:px-6 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300 cursor-pointer">
                + Create Trip
              </button>
            </a>
            <a href="/my-trips">
              <button className="bg-black text-white text-sm sm:text-base px-4 sm:px-6 py-2 rounded-lg hover:bg-gray-800 transition-all duration-300 cursor-pointer">
                My Trip
              </button>
            </a>
            <div className="relative" ref={dropdownRef}>
              <img
                src={user?.picture || "https://via.placeholder.com/40"}
                alt="User"
                className="w-10 h-10 rounded-full object-cover border-2 border-gray-300 cursor-pointer hover:ring-2 hover:ring-blue-400 transition duration-200"
                onClick={toggleDropdown}
              />
              {showDropdown && (
                <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-20">
                  <a href="/">
                    <button
                      onClick={() => {
                        googleLogout();
                        localStorage.clear();
                        window.location.reload();
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-b-lg transition"
                    >
                      Logout
                    </button>
                  </a>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Header;
