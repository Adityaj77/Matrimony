// App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom"; // ✅ remove Router import

import AppLayout from "./components/layout/AppLayout";

// Pages
import Home from "./pages/Home";
import SearchProfiles from "./pages/SearchProfiles";
import Brides from "./pages/Brides";
import Grooms from "./pages/Grooms";
import SuccessStories from "./pages/SuccessStories";
import MembershipPlans from "./pages/MembershipPlans";
import Contact from "./pages/Contact";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import ForgotPasswordPage from "./pages/ForgotPassword";
import OtpVerificationPage from "./pages/OtpVerification";
import ResetPasswordPage from "./pages/ResetPassword";

function App() {
  return (
    // ✅ Remove <Router> — BrowserRouter already exists in main.jsx
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/search-profiles" element={<SearchProfiles />} />
        <Route path="/brides" element={<Brides />} />
        <Route path="/grooms" element={<Grooms />} />
        <Route path="/success-stories" element={<SuccessStories />} />
        <Route path="/plans" element={<MembershipPlans />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Route>

      {/* Auth & Recovery Flow */}
      <Route path="/forgot" element={<ForgotPasswordPage />} />
      <Route path="/otp" element={<OtpVerificationPage />} />
      <Route path="/reset" element={<ResetPasswordPage />} />
    </Routes>
  );
}

export default App;
