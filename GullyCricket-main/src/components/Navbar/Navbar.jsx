import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import {
  FaTrophy,
  FaChartBar,
  FaPlusCircle,
  FaInfoCircle,
  FaPhoneAlt,
  FaSignInAlt,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { GiCricketBat } from "react-icons/gi";
import AOS from "aos";
import "aos/dist/aos.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  let user = null;
  try {
    const userData = localStorage.getItem("user");
    if (userData) user = JSON.parse(userData);
  } catch (error) {
    console.error("Error parsing user data:", error);
  }

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const navLinks = [
    { name: "Tournaments", path: "/tournaments", icon: <FaTrophy /> },
    { name: "Leaderboard", path: "/leaderboard", icon: <FaChartBar /> },
    {
      name: "Create League",
      path: "/organizer-dashboard",
      icon: <FaPlusCircle />,
    },
    { name: "About", path: "/about", icon: <FaInfoCircle /> },
    { name: "Contact", path: "/contact", icon: <FaPhoneAlt /> },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "py-0" : "py-0"
      }`}
    >
      {/* Main Glass Container - FULL WIDTH */}
      <div
        className={`w-full transition-all duration-300 border-b border-white/10 backdrop-blur-md ${
          scrolled
            ? "bg-black/90 shadow-[0_4px_30px_rgba(34,197,94,0.3)]"
            : "bg-gradient-to-r from-green-900/60 via-black/80 to-yellow-900/40"
        }`}
      >
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo Section - Image ki tarah glowing effect */}
            <Link to="/" className="flex items-center group">
              <div className="relative flex items-center justify-center mr-3">
                <div className="absolute inset-0 bg-yellow-400 blur-md opacity-50 group-hover:opacity-100 transition-opacity rounded-full"></div>
                <div className="relative bg-white p-2 rounded-full text-black shadow-xl group-hover:rotate-[360deg] transition-transform duration-700">
                  <GiCricketBat className="text-2xl" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-white text-3xl font-black tracking-tighter italic uppercase leading-none drop-shadow-[0_2px_10px_rgba(255,255,255,0.3)]">
                  Gully<span className="text-yellow-400">Cricket</span>
                </span>
                <span className="text-[10px] text-green-400 font-bold tracking-[0.4em] uppercase">
                  Champion's Arena
                </span>
              </div>
            </Link>

            {/* Desktop Navigation - Clean Styled Links */}
            <div className="hidden lg:flex items-center space-x-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`group relative flex flex-col items-center px-5 py-2 transition-all duration-300`}
                >
                  <div
                    className={`flex items-center space-x-2 font-bold text-sm uppercase tracking-widest ${
                      location.pathname === link.path
                        ? "text-yellow-400"
                        : "text-white/80 group-hover:text-white"
                    }`}
                  >
                    <span className="text-lg">{link.icon}</span>
                    <span>{link.name}</span>
                  </div>
                  {/* Underline Animation */}
                  <div
                    className={`h-[3px] mt-1 transition-all duration-300 rounded-full ${
                      location.pathname === link.path
                        ? "w-full bg-yellow-400 shadow-[0_0_10px_#facc15]"
                        : "w-0 bg-white group-hover:w-1/2"
                    }`}
                  ></div>
                </Link>
              ))}
            </div>

            {/* Auth Buttons - Image jaisa 'Join Match' Button */}
            <div className="hidden md:flex items-center space-x-6">
              {user ? (
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-[10px] text-green-400 font-bold uppercase tracking-widest">
                      Captain
                    </p>
                    <p className="text-white font-bold text-sm">{user.name}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-red-600/20 hover:bg-red-600 border border-red-600 p-2.5 rounded-xl text-white transition-all"
                  >
                    <FaSignOutAlt />
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-3 rounded-xl font-black uppercase text-sm tracking-widest transition-all shadow-[0_0_20px_rgba(250,204,21,0.4)] hover:scale-105 active:scale-95 flex items-center space-x-2"
                >
                  <FaSignInAlt className="animate-pulse" />
                  <span>Join Match</span>
                </Link>
              )}
            </div>

            {/* Mobile Toggle */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-white text-3xl"
              >
                {isOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Neon Line */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></div>
      </div>

      {/* Mobile Menu - Full Screen Overlay */}
      <div
        className={`fixed inset-0 bg-black/95 backdrop-blur-2xl z-[60] lg:hidden transition-all duration-500 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-10">
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-8 right-8 text-white text-4xl"
          >
            <FaTimes />
          </button>
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="text-3xl font-black text-white hover:text-yellow-400 uppercase italic tracking-tighter transition-all"
            >
              {link.name}
            </Link>
          ))}
          {!user && (
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="bg-yellow-400 text-black px-12 py-4 rounded-full font-black uppercase"
            >
              Enter Stadium
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
