import React, { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

// Layouts
import UserLayout from "../src/Componets/Userlayout";
import AdminLayout from "../src/Compont(Admin)/Adminlayout";

// User Pages
import Home from "./Componets/Home";
import About from "./Componets/About";
import Mybooking from "./Componets/Mybooking";
import Contact from "./Componets/Contact";
import Account from "./Componets/Account";
import Viewdetails from "./Componets/Viewdetails";
import ViewbySelected from "./Componets/ViewbySelected";
import Member from "./Componets/Member";
import Termsconditions from "./Componets/Termsconditions";
import PrivacyandPolicy from "./Componets/PrivacyandPolicy";

// Auth
import Login from "./Auth/Login";
import Register from "./Auth/Register";

// Admin Pages
import Dashboard from "./Compont(Admin)/Dashboard";
import Alluser from "./Compont(Admin)/Alluser";
import Newtrip from "./Compont(Admin)/Newtrip";
import Alltrip from "./Compont(Admin)/Alltrip";
import Heelp from "./Compont(Admin)/Heelp";
import ViewUser from "./Compont(Admin)/ViewUser";

import ProtectedRoute from "./ProtectedRoute";
import AllDetails from "./Componets/AllDetails";
import Favourite from "./Componets/Favourite";
import HeroBanners from "./Compont(Admin)/HeroBanners";
import UserBooking from "./Componets/UserBooking";
import AdminBookings from "./Compont(Admin)/AdminBookings";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* USER ROUTES */}
        <Route
          path="/"
          element={
            <UserLayout>
              <Home />
            </UserLayout>
          }
        />
        <Route
          path="/about"
          element={
            <UserLayout>
              <About />
            </UserLayout>
          }
        />
        <Route
          path="/my_booking"
          element={
            <UserLayout>
              <ProtectedRoute>
                <UserBooking />
              </ProtectedRoute>
            </UserLayout>
          }
        />
        <Route
          path="/favourite"
          element={
            <UserLayout>
              <Favourite />
            </UserLayout>
          }
        />
        <Route
          path="/Alltrips"
          element={
            <UserLayout>
              <Mybooking />
            </UserLayout>
          }
        />
        <Route
          path="/contact"
          element={
            <UserLayout>
              <Contact />
            </UserLayout>
          }
        />
        <Route
          path="/terms"
          element={
            <UserLayout>
              <Termsconditions />
            </UserLayout>
          }
        />
        <Route
          path="/privacy"
          element={
            <UserLayout>
              <PrivacyandPolicy />
            </UserLayout>
          }
        />
        <Route
          path="/account"
          element={
            <UserLayout>
              <Account />
            </UserLayout>
          }
        />
        <Route
          path="/trips/:theme"
          element={
            <UserLayout>
              <ViewbySelected />
            </UserLayout>
          }
        />
        <Route
          path="/viewd/:id"
          element={
            <UserLayout>
              <Viewdetails />
            </UserLayout>
          }
        />
        <Route
          path="/alldetail/:userid/:tripid"
          element={
            <UserLayout>
              <ProtectedRoute>
                <AllDetails />
              </ProtectedRoute>
            </UserLayout>
          }
        />
        <Route
          path="/add-member/:id"
          element={
            <UserLayout>
              <ProtectedRoute>
                <Member />
              </ProtectedRoute>
            </UserLayout>
          }
        />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ADMIN ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminLayout>
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            </AdminLayout>
          }
        />
        <Route
          path="/admin/alluser"
          element={
            <AdminLayout>
              <ProtectedRoute>
                <Alluser />
              </ProtectedRoute>
            </AdminLayout>
          }
        />
        <Route
          path="/admin/bookings"
          element={
            <AdminLayout>
              <ProtectedRoute adminOnly>
                <AdminBookings />
              </ProtectedRoute>
            </AdminLayout>
          }
        />

        <Route
          path="/viewuser/:id"
          element={
            <AdminLayout>
              <ProtectedRoute>
                <ViewUser />
              </ProtectedRoute>
            </AdminLayout>
          }
        />

        <Route
          path="/admin/newtrip"
          element={
            <AdminLayout>
              <ProtectedRoute>
                <Newtrip />
              </ProtectedRoute>
            </AdminLayout>
          }
        />

        <Route
          path="/admin/alltrip"
          element={
            <AdminLayout>
              <ProtectedRoute>
                <Alltrip />
              </ProtectedRoute>
            </AdminLayout>
          }
        />

        <Route
          path="/admin/hero-banners"
          element={
            <AdminLayout>
              <ProtectedRoute adminOnly>
                <HeroBanners />
              </ProtectedRoute>
            </AdminLayout>
          }
        />

        <Route
          path="/admin/help"
          element={
            <AdminLayout>
              <ProtectedRoute>
                <Heelp />
              </ProtectedRoute>
            </AdminLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
