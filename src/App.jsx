import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import NotFound from "./pages/NotFound";
import { House } from "lucide-react";
import HomePage from "./pages/HomePage";
import EventDetailsPage from "./pages/EventsDetailsPage";
import { Toaster } from "sonner";
import FavoritesPage from "./pages/FavoritesPage";
import ExplorePage from "./pages/ExplorePage";
import ProfilePage from "./pages/ProfilePage";
import DashboardPage from "./pages/DashboardPage";

function ScrollToTop() {
  let { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
}

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F5] text-stone-900 selection:bg-orange-100 selection:text-[#E65100]">
      <ScrollToTop />
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events/:slug" element={<EventDetailsPage/>} />
          <Route path="/favorites/" element={<FavoritesPage/>} />
          <Route path="/explore/" element={<ExplorePage/>} />
          <Route path="/profile/" element={<ProfilePage/>} />
          <Route path="/dashboard/" element={<DashboardPage/>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
      <Toaster  richColors
        toastOptions={{
          style: {
            borderRadius: "1rem",
            border: "1px solid #EBE8DF",
            fontFamily: '"Plus Jakarta Sans", sans-serif',
            fontSize: "13px",
          },
        }}/>
    </div>
  );
}

export default App;
