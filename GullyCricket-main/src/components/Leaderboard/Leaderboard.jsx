import React, { useEffect } from "react";
import { motion } from "framer-motion";
import aos from "aos";
import "aos/dist/aos.css";
import {
  FaTrophy,
  FaMedal,
  FaCrown,
  FaBolt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Leaderboard = () => {
  useEffect(() => {
    aos.init({ duration: 1000, once: true });
  }, []);

  const players = [
    {
      id: 1,
      name: "Raju Kaka",
      village: "Choti Kashi",
      runs: 128,
      matches: 7,
      sixes: 18,
      role: "Batsman",
      img: "https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=200",
    },
    {
      id: 2,
      name: "Chotu Bhaiya",
      village: "Naya Gaon",
      runs: 112,
      matches: 8,
      sixes: 15,
      role: "All-rounder",
      img: "https://images.unsplash.com/photo-1519861531473-9200262188bf?w=200",
    },
    {
      id: 3,
      name: "Billi Mausi",
      village: "Choti Kashi",
      runs: 98,
      matches: 6,
      sixes: 12,
      role: "Bowler",
      img: "https://images.unsplash.com/photo-1519244700835-56d3b6f3b9c0?w=200",
    },
    {
      id: 4,
      name: "Guddu Chacha",
      village: "Purana Pind",
      runs: 87,
      matches: 5,
      sixes: 10,
      role: "Batsman",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
    },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans py-20 overflow-hidden">
      {/* --- BACKGROUND DECOR --- */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5 select-none overflow-hidden">
        <h1 className="text-[30rem] font-black italic -rotate-12 translate-y-40">
          RANKING
        </h1>
      </div>

      <div className="max-w-6xl mt-10 mx-auto px-6 relative z-10">
        {/* --- HEADER --- */}
        <header className="text-center mb-20" data-aos="zoom-out">
          <motion.span className="bg-green-500 text-black px-4 py-1 font-black italic text-xs tracking-[0.4em] uppercase skew-x-[-15deg] inline-block mb-4">
            Elite Rankings 2026
          </motion.span>
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-none">
            GULLY <span className="text-green-500">LEGENDS.</span>
          </h1>
          <div className="h-1 w-32 bg-white/20 mx-auto mt-6"></div>
        </header>

        {/* --- TOP 3 PODIUM (Visual Highlight) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {players.slice(0, 3).map((player, i) => (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className={`relative p-8 border-2 ${i === 0 ? "border-green-500 bg-green-500/5" : "border-white/10 bg-white/5"} flex flex-col items-center text-center`}
            >
              <div className="absolute -top-6 bg-white text-black font-black w-12 h-12 flex items-center justify-center skew-x-[-10deg] text-xl">
                {i === 0 ? <FaCrown className="text-yellow-500" /> : i + 1}
              </div>
              <img
                src={player.img}
                className="w-24 h-24 rounded-full object-cover border-4 border-white/10 mb-4 grayscale hover:grayscale-0 transition-all"
                alt=""
              />
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">
                {player.name}
              </h3>
              <p className="text-green-500 text-[10px] font-black tracking-widest uppercase mb-4">
                {player.village}
              </p>
              <div className="flex gap-4 border-t border-white/10 pt-4 w-full justify-center">
                <div className="text-center">
                  <p className="text-xs text-gray-500 font-bold uppercase">
                    Runs
                  </p>
                  <p className="font-black italic text-xl">{player.runs}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-500 font-bold uppercase">
                    Sixes
                  </p>
                  <p className="font-black italic text-xl">{player.sixes}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- LEADERBOARD TABLE --- */}
        <div
          className="bg-[#0a0a0a] border border-white/5 overflow-hidden"
          data-aos="fade-up"
        >
          <div className="grid grid-cols-12 bg-white/5 p-6 font-black italic uppercase text-[10px] tracking-[0.3em] text-gray-400">
            <div className="col-span-1">#</div>
            <div className="col-span-5 md:col-span-4">Player / Role</div>
            <div className="col-span-3 hidden md:block">Location</div>
            <div className="col-span-2 text-center">Matches</div>
            <div className="col-span-2 text-center text-green-500">
              Total Runs
            </div>
          </div>

          <div className="divide-y divide-white/5">
            {players.map((player, index) => (
              <motion.div
                key={player.id}
                whileHover={{ backgroundColor: "rgba(34, 197, 94, 0.05)" }}
                className="grid grid-cols-12 items-center p-6 transition-all group"
              >
                <div className="col-span-1 font-black italic text-xl text-gray-600 group-hover:text-white">
                  {index + 1}
                </div>
                <div className="col-span-5 md:col-span-4 flex items-center gap-4">
                  <div className="hidden sm:block w-10 h-10 bg-white/10 rounded-full overflow-hidden">
                    <img
                      src={player.img}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0"
                      alt=""
                    />
                  </div>
                  <div>
                    <h4 className="font-black italic uppercase tracking-tighter text-lg">
                      {player.name}
                    </h4>
                    <span className="text-[10px] font-bold text-gray-500 uppercase">
                      {player.role}
                    </span>
                  </div>
                </div>
                <div className="col-span-3 hidden md:flex items-center gap-2 text-gray-400">
                  <FaMapMarkerAlt className="text-green-500 text-xs" />
                  <span className="text-xs font-bold uppercase tracking-widest">
                    {player.village}
                  </span>
                </div>
                <div className="col-span-2 text-center font-black italic text-xl text-gray-400">
                  {player.matches}
                </div>
                <div className="col-span-2 text-center font-black italic text-2xl text-green-500">
                  {player.runs}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* --- BOTTOM TROPHY BANNER --- */}
        <div
          className="mt-12 bg-green-500 p-8 flex flex-col md:flex-row items-center justify-between skew-x-[-2deg]"
          data-aos="flip-up"
        >
          <div className="flex items-center gap-6">
            <div className="bg-black p-4 skew-x-[10deg]">
              <FaTrophy className="text-4xl text-green-500" />
            </div>
            <div className="text-black">
              <h2 className="text-3xl font-black italic uppercase leading-none">
                Choti Kashi
              </h2>
              <p className="font-bold uppercase text-xs tracking-widest">
                Village Trophy Champions 2026
              </p>
            </div>
          </div>
          <button className="mt-6 md:mt-0 bg-black text-white px-10 py-4 font-black italic uppercase tracking-widest text-xs hover:bg-white hover:text-black transition-all">
            View All Stats
          </button>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
