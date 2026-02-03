import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaExclamationTriangle, FaArrowLeft, FaHome } from "react-icons/fa";

const PageNotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#08090a] flex flex-col items-center justify-center p-6 overflow-hidden relative">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

      <div className="relative mt-20 z-10 text-center max-w-2xl">
        {/* Animated Icon Container */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative inline-block mb-8"
        >
          <div className="absolute inset-0 bg-green-500 blur-2xl opacity-20 animate-pulse" />
          <FaExclamationTriangle className="text-green-500 text-8xl md:text-9xl relative z-10" />
        </motion.div>

        {/* Error Numbers with Glitch Effect */}
        <div className="relative mb-4">
          <h1 className="text-8xl md:text-[12rem] font-black italic tracking-tighter text-white leading-none">
            4<span className="text-green-500">0</span>4
          </h1>
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-full opacity-30">
            <span className="text-green-400 font-black italic tracking-widest uppercase text-xs">
              System Connection Terminated
            </span>
          </div>
        </div>

        {/* Message */}
        <div className="mb-12">
          <h2 className="text-2xl md:text-3xl font-black uppercase italic text-[#f0f0f0] mb-4">
            Out of{" "}
            <span className="text-green-500 underline decoration-4 underline-offset-8">
              Bounds
            </span>
          </h2>
          <p className="text-gray-500 font-medium max-w-sm mx-auto leading-relaxed uppercase text-sm tracking-wider">
            The match you are looking for has been cancelled or moved to another
            stadium.
          </p>
        </div>

        {/* Action Buttons with Skew Effect */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button
            onClick={() => navigate(-1)}
            className="group relative bg-white/5 border border-white/10 text-white font-black px-10 py-4 rounded-none transition-all hover:bg-white/10 skew-x-[-12deg]"
          >
            <div className="flex items-center gap-2 skew-x-[12deg]">
              <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
              <span className="uppercase italic text-sm">Fall Back</span>
            </div>
          </button>

          <Link
            to="/"
            className="group relative bg-green-500 text-black font-black px-10 py-4 rounded-none transition-all hover:bg-green-400 skew-x-[-12deg] shadow-[0_0_20px_rgba(34,197,94,0.3)]"
          >
            <div className="flex items-center gap-2 skew-x-[12deg]">
              <FaHome />
              <span className="uppercase italic text-sm">Base Camp</span>
            </div>
          </Link>
        </div>

        {/* Footer Support */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 pt-8 border-t border-white/5"
        >
          <p className="text-gray-600 text-[10px] font-bold uppercase tracking-[0.3em]">
            Need Tactical Support?{" "}
            <Link
              to="/contact"
              className="text-green-500 hover:text-green-400 transition-colors underline decoration-1 underline-offset-4"
            >
              Contact HQ
            </Link>
          </p>
        </motion.div>
      </div>

      {/* Decorative Corner Text */}
      <div className="absolute bottom-10 right-10 hidden md:block">
        <p className="text-white/5 font-black text-6xl italic select-none">
          ERROR_LOG_V4
        </p>
      </div>
    </div>
  );
};

export default PageNotFound;
