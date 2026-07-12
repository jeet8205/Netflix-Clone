import React, { useEffect } from "react";
import Navbar from "./components/Navbar";
import Homepage from "./pages/Homepage";
import { Route, Routes } from "react-router";
import Moviepage from "./pages/Moviepage";
import Signin from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import { Toaster } from "react-hot-toast";
import { useAuthStore } from "./store/authStore";
import AiRecommendation from "./pages/AiRecommendation";
import Watchlist from "./pages/Watchlist";
import SearchPage from "./pages/SearchPage";

const App = () => {
  const { fetchUser, fetchingUser } = useAuthStore();

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  if (fetchingUser) {
    return <p>Loading...</p>;
  }

  return (
    <div>
      <Toaster />

      <Navbar />

      <Routes>
        <Route path={"/"} element={<Homepage />} />
        <Route path={"/movie/:id"} element={<Moviepage />} />
        <Route path={"/watchlist"} element={<Watchlist />} />
        <Route path={"/search"} element={<SearchPage />} />
        <Route path={"/signin"} element={<Signin />} />
        <Route path={"/signup"} element={<SignUp />} />
        <Route path={"/ai-recommendations"} element={<AiRecommendation />} />
      </Routes>
    </div>
  );
};

export default App;
