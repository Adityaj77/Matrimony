import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { KeyRound, ArrowLeft } from "lucide-react";

export default function OtpVerification() {
  const navigate = useNavigate();
  const [otp, setOtp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (otp.length === 6) navigate("/reset");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200 overflow-hidden">
      {/* Progress */}
      <div className="relative w-72 flex items-center justify-between mb-12">
        <div className="absolute top-1/2 left-0 right-0 h-[3px] bg-blue-300 -z-10"></div>
        {[1, 2, 3].map((step) => (
          <div
            key={step}
            className={`w-10 h-10 flex items-center justify-center rounded-full text-white font-bold ${
              step <= 2 ? "bg-blue-600 shadow-lg" : "bg-blue-300"
            }`}
          >
            {step}
          </div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-md px-6"
      >
        <motion.div
          initial={{ rotate: -20, opacity: 0 }}
          animate={{ rotate: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center mb-6"
        >
          <KeyRound className="w-16 h-16 text-blue-600" />
        </motion.div>

        <h2 className="text-3xl font-bold text-gray-800 mb-3">OTP Verification</h2>
        <p className="text-gray-600 mb-8">Enter the 6-digit OTP sent to your email.</p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <motion.input
            whileFocus={{ scale: 1.03 }}
            type="text"
            maxLength={6}
            placeholder="Enter OTP"
            className="w-full px-4 py-3 text-center rounded-full border border-blue-300 focus:ring-2 focus:ring-blue-500 outline-none tracking-widest text-lg"
            required
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-full font-semibold shadow-md hover:bg-blue-700 transition"
          >
            Verify OTP
          </motion.button>
        </form>

        <div className="flex justify-between mt-8 text-sm text-blue-700 font-medium">
          <button onClick={() => navigate(-1)} className="flex items-center gap-1 hover:underline">
            <ArrowLeft size={16} /> Back
          </button>
          <button onClick={() => navigate("/signin")} className="hover:underline">
            Back to Login
          </button>
        </div>
      </motion.div>
    </div>
  );
}
