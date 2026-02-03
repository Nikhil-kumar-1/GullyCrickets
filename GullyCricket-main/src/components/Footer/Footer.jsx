import React from "react";
import {
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
  FaArrowRight,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#020202] pt-32 pb-10 font-sans relative overflow-hidden">
      {/* 1. Cyberpunk Accents */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></div>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-green-500/[0.02] -skew-x-12 translate-x-20 pointer-events-none"></div>

      {/* 2. Floating Neon Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-green-600/10 blur-[120px] rounded-full animate-pulse"></div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        {/* TOP SECTION: BIG BRANDING & CALL TO ACTION */}
        <div className="flex flex-col lg:flex-row justify-between items-end border-b-2 border-white/5 pb-20 mb-16 gap-10">
          <div className="relative group">
            <h2 className="text-8xl md:text-[10rem] font-black italic tracking-tighter leading-none text-white opacity-10 absolute -top-20 -left-4 select-none group-hover:text-green-500/20 transition-all duration-700">
              GULLY
            </h2>
            <div className="relative">
              <h3 className="text-6xl md:text-7xl font-black italic uppercase leading-none text-white">
                PLAY <span className="text-green-500">HARD.</span>
                <br />
                STAY{" "}
                <span
                  className="text-transparent"
                  style={{ WebkitTextStroke: "1px #22c55e" }}
                >
                  GULLY.
                </span>
              </h3>
            </div>
          </div>

          <div className="w-full lg:max-w-md">
            <div className="relative p-1 bg-gradient-to-r from-green-500/50 to-transparent rounded-2xl">
              <div className="bg-black p-6 rounded-xl flex flex-col gap-4">
                <span className="text-green-500 text-[10px] font-black uppercase tracking-[0.4em]">
                  Join The Inner Circle
                </span>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="EMAIL ADDR"
                    className="bg-white/5 border border-white/10 px-4 py-3 text-xs font-black uppercase outline-none focus:border-green-500 flex-grow transition-all"
                  />
                  <button className="bg-green-500 text-black p-4 hover:scale-105 active:scale-95 transition-all">
                    <FaArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MIDDLE SECTION: GRID LAYOUT */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          {/* Column 1: About */}
          <div className="space-y-6">
            <div className="inline-block bg-green-500 text-black px-4 py-1 font-black italic text-xs skew-x-[-15deg]">
              SINCE 2026
            </div>
            <p className="text-gray-500 text-xs font-bold leading-relaxed tracking-wider uppercase">
              The ultimate destination for street cricket legends. From local
              gallis to global spotlights, we bring the game to life.
            </p>
            <div className="flex gap-4">
              {[
                <FaInstagram />,
                <FaTwitter />,
                <FaYoutube />,
                <FaWhatsapp />,
              ].map((icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-black hover:border-green-500 transition-all duration-500 rotate-45 group"
                >
                  <span className="-rotate-45 group-hover:scale-110">
                    {icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-green-500"></span> NAVIGATE
            </h4>
            <ul className="grid grid-cols-1 gap-4">
              {[
                "Home Arena",
                "Live Stream",
                "Player Rankings",
                "Tournaments",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-green-500 text-[10px] font-black uppercase tracking-widest transition-all flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-[1px] bg-green-500 mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Rules & Info */}
          <div>
            <h4 className="text-white text-xs font-black uppercase tracking-[0.4em] mb-10 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-green-500"></span> LEGALS
            </h4>
            <ul className="grid grid-cols-1 gap-4">
              {[
                "Terms of Play",
                "Privacy Shield",
                "Code of Conduct",
                "Sponsorships",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-green-500 text-[10px] font-black uppercase tracking-widest transition-all flex items-center group"
                  >
                    <span className="w-0 group-hover:w-4 h-[1px] bg-green-500 mr-0 group-hover:mr-3 transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Base */}
          <div className="bg-white/[0.03] p-8 border-l-4 border-green-500 relative">
            <h4 className="text-white text-xs font-black uppercase tracking-[0.4em] mb-8">
              BASE CAMP
            </h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <FaMapMarkerAlt className="text-green-500 mt-1" />
                <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">
                  Sector 12, Gully Plaza, Mumbai, IN
                </p>
              </div>
              <div className="flex items-center gap-4">
                <FaPhoneAlt className="text-green-500" />
                <p className="text-gray-400 text-[10px] font-bold uppercase">
                  +91 999 000 1122
                </p>
              </div>
              <div className="flex items-center gap-4">
                <FaEnvelope className="text-green-500" />
                <p className="text-gray-400 text-[10px] font-bold uppercase">
                  play@gullytimes.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM COPYRIGHT SECTION */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[9px] font-black text-gray-600 uppercase tracking-[0.5em]">
            © {new Date().getFullYear()} GULLY TIMES • BUILT FOR LEGENDS
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-[9px] font-black text-white uppercase tracking-widest">
              Server Status: Online
            </span>
          </div>
        </div>
      </div>

      {/* Decorative Large Background Text */}
      <div className="absolute bottom-[-50px] right-[-50px] text-white/[0.01] text-[25rem] font-black italic pointer-events-none -z-10">
        GT
      </div>
    </footer>
  );
};

export default Footer;
