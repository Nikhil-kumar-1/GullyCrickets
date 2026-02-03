import { useEffect } from "react";
import {
  FaPlay,
  FaTrophy,
  FaUsers,
  FaMapMarkerAlt,
  FaCalendarCheck,
  FaBolt,
  FaRunning,
  FaShieldAlt,
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

function Header() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <header className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black font-sans">
      {/* Background Section with Stadium Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=2000&auto=format&fit=crop"
          alt="Cricket Stadium"
          className="w-full h-full object-cover opacity-60 scale-105 transition-transform duration-[10s] animate-pulse"
        />
        {/* Layered Gradient Overlays - Blue & Green Stadium Theme */}
        <div className="absolute inset-0 bg-gradient-to-tr from-black via-black/60 to-green-900/40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black"></div>
      </div>

      {/* Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center">
          {/* Animated Badge */}
          <div
            data-aos="fade-down"
            className="inline-flex mt-10 items-center space-x-3 bg-white/10 border border-white/20 px-6 py-2 rounded-full mb-8 backdrop-blur-md"
          >
            <span className="flex h-2 w-2 rounded-full bg-yellow-400 animate-ping"></span>
            <span className="text-white text-[10px] md:text-xs font-black uppercase tracking-[0.4em]">
              India's #1 Gully Cricket App
            </span>
          </div>

          {/* Aggressive Heading */}
          <h1
            className="text-5xl md:text-[100px] font-black text-white tracking-tighter mb-4 italic leading-none drop-shadow-2xl"
            data-aos="zoom-in"
          >
            BE THE <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-white to-yellow-500">
              ULTIMATE LEGEND
            </span>
          </h1>

          <p
            className="mt-4 max-w-2xl mx-auto text-base md:text-xl text-gray-300 font-bold tracking-wide"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Organize local tournaments, track live scores, and rise to the top
            of India's street cricket rankings.
          </p>

          {/* Action Buttons */}
          <div
            className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-6"
            data-aos="fade-up"
            data-aos-delay="400"
          >
            {/* Primary Button */}
            <button className="group relative px-10 py-4 bg-green-500 hover:bg-green-400 text-black font-black uppercase tracking-widest text-lg rounded-2xl shadow-[0_0_30px_rgba(34,197,94,0.4)] transition-all hover:-translate-y-2 flex items-center">
              <FaRunning className="mr-3 text-2xl group-hover:scale-125 transition-transform" />
              Join Match
            </button>

            {/* Secondary Button */}
            <button className="group px-10 py-4 bg-white/5 border border-white/20 hover:border-white/50 rounded-2xl text-white font-black uppercase tracking-widest text-lg backdrop-blur-md transition-all flex items-center shadow-xl">
              <FaTrophy className="mr-3 group-hover:text-yellow-400 transition-colors" />
              Tournaments
            </button>
          </div>
        </div>

        {/* Stats Grid - Floating Cards */}
        <div
          className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 max-w-6xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="600"
        >
          {[
            {
              label: "Elite Players",
              value: "90K+",
              icon: <FaUsers />,
              color: "text-green-400",
            },
            {
              label: "Matches Today",
              value: "320+",
              icon: <FaBolt />,
              color: "text-yellow-400",
            },
            {
              label: "Cities Active",
              value: "150",
              icon: <FaMapMarkerAlt />,
              color: "text-blue-400",
            },
            {
              label: "Safe Play",
              value: "100%",
              icon: <FaShieldAlt />,
              color: "text-red-400",
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 p-6 md:p-8 rounded-[2rem] backdrop-blur-lg hover:bg-white/10 transition-all hover:-translate-y-3 group text-left relative overflow-hidden shadow-2xl"
            >
              {/* Decorative Circle behind Icon */}
              <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/5 rounded-full group-hover:bg-white/10 transition-all"></div>

              <div
                className={`${stat.color} text-2xl mb-4 group-hover:scale-110 transition-transform`}
              >
                {stat.icon}
              </div>
              <p className="text-3xl md:text-4xl font-black text-white italic tracking-tighter">
                {stat.value}
              </p>
              <p className="text-gray-500 text-[10px] md:text-xs font-bold uppercase tracking-[0.2em]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative Bottom Glow */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
    </header>
  );
}

export default Header;
