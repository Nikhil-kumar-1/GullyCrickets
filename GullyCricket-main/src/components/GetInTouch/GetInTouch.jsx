import React from "react";
import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowRight,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

const GetInTouch = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row font-sans overflow-hidden">
      {/* LEFT SIDE: The Dark Info Panel (Edgy & Different) */}
      <motion.div
        initial={{ x: -100, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="w-full lg:w-[40%] bg-[#0a0a0a] p-12 lg:p-20 flex flex-col justify-between relative"
      >
        {/* Decorative Background Element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 blur-[100px] rounded-full"></div>

        <div>
          <div className="flex items-center space-x-4 mb-10 text-green-500 font-black uppercase tracking-[0.5em] text-[10px]">
            <span className="w-10 h-[2px] bg-green-500"></span>
            <span>Connect Now</span>
          </div>

          <h2 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter uppercase leading-[0.85] mb-12">
            JOIN THE <br />
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "1px #22c55e" }}
            >
              INNER
            </span>{" "}
            <br />
            CIRCLE.
          </h2>

          <div className="space-y-10">
            <div className="group cursor-pointer">
              <p className="text-gray-500 font-black uppercase text-[10px] tracking-widest mb-2">
                Location
              </p>
              <h4 className="text-white font-bold text-lg group-hover:text-green-500 transition-colors">
                Sports Hub, BKC, Mumbai
              </h4>
            </div>
            <div className="group cursor-pointer">
              <p className="text-gray-500 font-black uppercase text-[10px] tracking-widest mb-2">
                Inquiries
              </p>
              <h4 className="text-white font-bold text-lg group-hover:text-green-500 transition-colors">
                hello@gullycricket.com
              </h4>
            </div>
            <div className="group cursor-pointer">
              <p className="text-gray-500 font-black uppercase text-[10px] tracking-widest mb-2">
                Academy Hours
              </p>
              <h4 className="text-white font-bold text-lg">
                06:00 AM - 09:00 PM
              </h4>
            </div>
          </div>
        </div>

        {/* Social Links at Bottom */}
        <div className="mt-20 flex items-center space-x-6">
          <FaInstagram className="text-white text-2xl hover:text-green-500 cursor-pointer" />
          <FaTwitter className="text-white text-2xl hover:text-green-500 cursor-pointer" />
          <span className="h-[1px] w-20 bg-white/10"></span>
        </div>
      </motion.div>

      {/* RIGHT SIDE: The Minimalist Clean Form */}
      <div className="w-full lg:w-[60%] p-12 lg:p-24 bg-white relative">
        <div className="max-w-2xl mx-auto">
          <header className="mb-16">
            <h3 className="text-4xl font-black text-black uppercase italic tracking-tighter mb-4">
              Send a Transmission
            </h3>
            <p className="text-gray-400 font-medium">
              Fill out the form below and our scouts will get back to you within
              24 hours.
            </p>
          </header>

          <form className="space-y-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="relative group">
                <input
                  type="text"
                  className="w-full border-b-2 border-gray-100 py-4 outline-none focus:border-black transition-colors peer bg-transparent font-bold text-lg"
                  required
                />
                <label className="absolute left-0 top-4 text-gray-300 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-black peer-focus:uppercase peer-focus:text-green-600">
                  Full Name
                </label>
              </div>
              <div className="relative group">
                <input
                  type="email"
                  className="w-full border-b-2 border-gray-100 py-4 outline-none focus:border-black transition-colors peer bg-transparent font-bold text-lg"
                  required
                />
                <label className="absolute left-0 top-4 text-gray-300 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-black peer-focus:uppercase peer-focus:text-green-600">
                  Email Address
                </label>
              </div>
            </div>

            <div className="relative group">
              <select className="w-full border-b-2 border-gray-100 py-4 outline-none focus:border-black transition-colors bg-transparent font-bold text-lg appearance-none cursor-pointer">
                <option>Tournament Player Registration</option>
                <option>Professional Coaching Inquiry</option>
                <option>Brand Sponsorship</option>
              </select>
              <label className="absolute -top-4 text-[10px] font-black uppercase text-gray-400">
                Nature of Inquiry
              </label>
            </div>

            <div className="relative group">
              <textarea
                rows="3"
                className="w-full border-b-2 border-gray-100 py-4 outline-none focus:border-black transition-colors peer bg-transparent font-bold text-lg resize-none"
                required
              ></textarea>
              <label className="absolute left-0 top-4 text-gray-300 pointer-events-none transition-all peer-focus:-top-4 peer-focus:text-[10px] peer-focus:font-black peer-focus:uppercase peer-focus:text-green-600">
                Your Message
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-black text-white px-12 py-5 rounded-full font-black uppercase tracking-widest text-xs flex items-center space-x-4 hover:bg-green-600 transition-all shadow-2xl shadow-black/10"
            >
              <span>Initialize Contact</span>
              <FaArrowRight className="text-sm" />
            </motion.button>
          </form>
        </div>

        {/* Decorative Watermark */}
        <div className="absolute bottom-10 right-10 text-gray-50 font-black text-9xl select-none -z-10 tracking-tighter italic">
          GULLY
        </div>
      </div>
    </div>
  );
};

export default GetInTouch;
