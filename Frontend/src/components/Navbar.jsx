import React from "react";
import { Search, Settings, HelpCircle, LogOut } from "lucide-react";
import Logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router";
import { useAuthStore } from "../store/authStore";
import { useState } from "react";
import { toast } from "react-hot-toast";

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const [showMenu, setShowMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  const avatarUrl = user
    ? `https://api.dicebear.com/10.x/initials/svg?seed=${encodeURIComponent(user.username)}`
    : "";

  const handleLogout = async () => {
    const { message } = await logout();
    toast.success(message);
    setShowMenu(false);
  };

  const handleSearch = (e) => {
    if (e.key !== "Enter") return;

    const query = searchQuery.trim();

    if (!query) {
      return;
    }
    navigate(`/search?q=${encodeURIComponent(query)}`);

    setSearchQuery("");
  };

  return (
    <nav className="bg-black text-gray-200 flex justify-between items-center px-7 py-4 h-20 text-sm md:text-[15px] font-medium text-nowrap">
      <Link to="/">
        <img
          src={Logo}
          alt="Logo"
          className="w-24 cursor-pointer brightness-125"
        />
      </Link>

      <ul className="hidden xl:flex items-center space-x-25">
        <li className="cursor-pointer hover:text-[#e50914]">Home</li>

        <li className="cursor-pointer hover:text-[#e50914]">New & Popular</li>
        <li className="cursor-pointer hover:text-[#e50914]">Upcoming</li>
        <li className="cursor-pointer hover:text-[#e50914]">
          <Link to={user ? "/watchlist" : "/signin"}>My Watchlist</Link>
        </li>
      </ul>

      <div className="flex items-center space-x-4 relative">
        <div className="relative hidden md:inline-flex">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
            className="bg-[#333333] px-4 py-2 rounded-full w-52 pr-10 outline-none"
            placeholder="Search..."
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
        </div>
        <div className="flex items-center gap-5">
          <Link to={user ? "ai-recommendations" : "signin"}>
            <button className="bg-[#e50914] px-3 py-2 text-white  cursor-pointer rounded-md">
              Get AI Picks
            </button>
          </Link>

          {!user ? (
            <Link to={"/signin"}>
              <button className="border border-[#e50914] px-6 py-2 hover:bg-[#333333] cursor-pointer rounded-md">
                Sign In
              </button>
            </Link>
          ) : (
            <div className="text-white">
              <img
                src={avatarUrl}
                alt="Avatar"
                className="w-10 h-10 rounded-full border-2 border-[#e50914] cursor-pointer"
                onClick={() => setShowMenu(!showMenu)}
              />

              {showMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-[#232323] bg-opacity-95 rounded-lg z-50 shadow-lg py-4 px-3 flex flex-col gap-2 border border-[#333333]">
                  <div className="flex flex-col items-center mb-2">
                    <span className="text-white font-semibold text-base">
                      {user.username}
                    </span>
                    <span className="text-xs text-gray-400">{user.email}</span>
                  </div>

                  <button className="flex items-center px-4 py-3 rounded-lg text-white bg-[#181818] hover:bg-[#1d1c1c] gap-3 cursor-pointer">
                    <HelpCircle className="w-5 h-5" />
                    Help Center
                  </button>

                  <button className="flex items-center px-4 py-3 rounded-lg text-white bg-[#181818] hover:bg-[#1d1c1c] gap-3 cursor-pointer">
                    <Settings className="w-5 h-5" />
                    Settings
                  </button>

                  <button
                    onClick={handleLogout}
                    className="flex items-center px-4 py-3 rounded-lg text-white bg-[#181818] hover:bg-[#1d1c1c] gap-3 cursor-pointer"
                  >
                    <LogOut className="w-5 h-5" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
