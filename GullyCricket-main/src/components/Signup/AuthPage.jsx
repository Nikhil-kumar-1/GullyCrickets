import React, { useState, useEffect } from "react";
import { supabase } from "../../supabase"; // Check your file path
import { useNavigate } from "react-router-dom";
import {
  FaBolt,
  FaUser,
  FaLock,
  FaEnvelope,
  FaChevronRight,
  FaRunning,
} from "react-icons/fa";
import { GiWhistle, GiCricketBat } from "react-icons/gi";
import AOS from "aos";
import "aos/dist/aos.css";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState("player");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    AOS.init({ duration: 600 });

    // Check if user is already logged in
    const checkUser = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (session) navigate("/dashboard");
    };
    checkUser();
  }, [navigate]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (isLogin) {
        // --- LOGIN LOGIC ---
        const { error: loginError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (loginError) throw loginError;
        navigate("/dashboard");
      } else {
        // --- SIGNUP LOGIC ---
        const { data: authData, error: signupError } =
          await supabase.auth.signUp({
            email,
            password,
            options: {
              data: { full_name: name, role: role }, // Metadata saves to auth.users
            },
          });

        if (signupError) throw signupError;

        // --- SAVE TO PROFILES TABLE ---
        if (authData.user) {
          const { error: profileError } = await supabase
            .from("profiles")
            .insert([{ id: authData.user.id, name, role, email }]);

          if (profileError) throw profileError;
        }

        alert("REGISTRATION SUCCESSFUL! CHECK EMAIL FOR VERIFICATION.");
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.message.toUpperCase());
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center p-4 font-sans relative overflow-hidden text-white">
      {/* Dynamic Background Text */}
      <div className="absolute top-[-2%] left-[-5%] text-white/[0.03] text-[12rem] md:text-[22rem] font-black italic select-none pointer-events-none uppercase leading-none">
        {isLogin ? "Access" : "Join"}
      </div>

      <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 relative z-10 bg-black border border-white/5 shadow-[0_0_50px_rgba(34,197,94,0.15)] overflow-hidden">
        {/* --- LEFT VISUAL PANEL --- */}
        <div className="hidden lg:flex flex-col justify-between p-12 bg-green-500 relative overflow-hidden [clip-path:polygon(0_0,100%_0,90%_100%,0_100%)]">
          <div className="z-10" data-aos="fade-right">
            <div className="bg-black text-green-500 px-4 py-1 text-[9px] font-black w-fit mb-8 skew-x-[-15deg] tracking-widest uppercase">
              Gully Command HQ
            </div>
            <h1 className="text-8xl font-black italic leading-[0.8] text-black tracking-tighter uppercase mb-6">
              Street <br /> Legend <br />
              <span className="text-white bg-black px-2">Ready.</span>
            </h1>
            <p className="text-black/80 font-bold uppercase text-[10px] tracking-[0.25em] leading-relaxed max-w-[280px] border-l-2 border-black pl-4">
              {role === "organizer"
                ? "Deploy tournaments, verify squads, and manage the local pitch ecosystem."
                : "Register for elite matches, track personal stats, and climb the local leaderboards."}
            </p>
          </div>

          <div className="z-10 flex items-center gap-4 bg-black/95 p-4 border border-white/10 skew-x-[-10deg]">
            <div className="bg-green-500 p-2 text-black shadow-[0_0_15px_rgba(34,197,94,0.5)]">
              <GiCricketBat size={24} />
            </div>
            <div>
              <p className="text-white text-[10px] font-black uppercase tracking-widest leading-none">
                Supabase DB: Connected
              </p>
              <p className="text-green-500 text-[9px] font-bold mt-1 tracking-tighter uppercase italic">
                Secure Session Layer Active
              </p>
            </div>
          </div>

          <img
            src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800"
            className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-25 grayscale hover:scale-110 transition-transform duration-700"
            alt="cricket"
          />
        </div>

        {/* --- RIGHT FORM PANEL --- */}
        <div className="p-8 md:p-16 bg-[#0a0a0a] flex flex-col justify-center border-l border-white/5 relative">
          <div className="mb-10" data-aos="fade-down">
            <h2 className="text-4xl font-black italic text-white uppercase tracking-tighter">
              {isLogin ? "System Access" : "Create Identity"}
              <span className="text-green-500">.</span>
            </h2>
            <div className="h-1 w-12 bg-green-500 mt-2"></div>
          </div>

          {/* ROLE TOGGLE (Only on Signup) */}
          {!isLogin && (
            <div className="flex gap-4 mb-8" data-aos="zoom-in">
              <button
                type="button"
                onClick={() => setRole("player")}
                className={`flex-1 p-5 border transition-all flex flex-col items-center gap-2 group relative ${role === "player" ? "bg-green-500 border-green-500 text-black" : "bg-white/5 border-white/10 text-gray-500 hover:border-green-500/30"}`}
              >
                <FaRunning className="text-2xl" />
                <span className="text-[10px] font-black uppercase tracking-widest italic">
                  Player
                </span>
              </button>
              <button
                type="button"
                onClick={() => setRole("organizer")}
                className={`flex-1 p-5 border transition-all flex flex-col items-center gap-2 group relative ${role === "organizer" ? "bg-green-500 border-green-500 text-black" : "bg-white/5 border-white/10 text-gray-500 hover:border-green-500/30"}`}
              >
                <GiWhistle className="text-2xl" />
                <span className="text-[10px] font-black uppercase tracking-widest italic">
                  Organizer
                </span>
              </button>
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            {error && (
              <div className="bg-red-500/10 border-l-4 border-red-600 p-4 text-red-500 text-[10px] font-black uppercase tracking-widest animate-pulse">
                Error: {error}
              </div>
            )}

            {!isLogin && (
              <div className="relative group">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-green-500 transition-colors" />
                <input
                  type="text"
                  placeholder="FULL NAME"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white/[0.03] border border-white/10 px-12 py-4 text-[11px] font-black text-white outline-none focus:border-green-500 placeholder:text-gray-800 transition-all"
                  required={!isLogin}
                />
              </div>
            )}

            <div className="relative group">
              <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-green-500 transition-colors" />
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 px-12 py-4 text-[11px] font-black text-white outline-none focus:border-green-500 placeholder:text-gray-800 transition-all"
                required
              />
            </div>

            <div className="relative group">
              <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-green-500 transition-colors" />
              <input
                type="password"
                placeholder="PASSWORD"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white/[0.03] border border-white/10 px-12 py-4 text-[11px] font-black text-white outline-none focus:border-green-500 placeholder:text-gray-800 transition-all"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-5 font-black uppercase italic tracking-[0.2em] text-[11px] flex items-center justify-center gap-4 transition-all duration-500 group relative overflow-hidden ${
                loading
                  ? "bg-gray-800 text-gray-500 cursor-not-allowed"
                  : "bg-green-500 text-black hover:bg-white hover:tracking-[0.4em]"
              }`}
            >
              <span className="relative z-10 uppercase">
                {loading
                  ? "Decrypting..."
                  : isLogin
                    ? "Authenticate"
                    : "Initialize SQUAD"}
              </span>
              {!loading && (
                <FaChevronRight className="group-hover:translate-x-2 transition-transform" />
              )}
            </button>
          </form>

          {/* Toggle Button */}
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setError("");
            }}
            className="mt-12 text-[9px] font-black uppercase tracking-[0.4em] text-gray-600 hover:text-green-500 transition-all text-left flex items-center gap-2 group"
          >
            {isLogin
              ? "// Access Code Required? Sign Up"
              : "// Already In The League? Login"}
            <div className="w-4 h-[1px] bg-gray-600 group-hover:w-12 group-hover:bg-green-500 transition-all duration-300"></div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
