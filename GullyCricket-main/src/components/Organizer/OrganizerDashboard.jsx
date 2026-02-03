import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlus,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaTrophy,
  FaUsers,
  FaTrashAlt,
  FaEdit,
  FaChartLine,
  FaCheckCircle,
  FaRunning,
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const OrganizerDashboard = () => {
  const [activeTab, setActiveTab] = useState("tournaments");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [tournaments, setTournaments] = useState([
    {
      _id: "1",
      name: "BPSC TRE Champions Trophy",
      startDate: "2026-03-15",
      endDate: "2026-03-25",
      location: "LPU Sports Stadium",
      prize: "75,000",
      maxTeams: 12,
      teams: ["LPU Warriors", "Patna Pirates"],
      status: "Live",
    },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    startDate: "",
    endDate: "",
    location: "",
    prize: "",
    maxTeams: "",
    type: "T20",
  });

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleCreateTournament = (e) => {
    e.preventDefault();
    const newTournament = {
      ...formData,
      _id: Date.now().toString(),
      teams: [],
      status: "Upcoming",
    };
    setTournaments([...tournaments, newTournament]);
    setShowCreateForm(false);
  };

  return (
    <div className="min-h-screen bg-[#08090a] text-[#f0f0f0] font-sans selection:bg-green-500 selection:text-black">
      {/* --- HERO DECORATION --- */}
      <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-green-500/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto p-4 md:p-10 relative z-10">
        {/* --- MAIN HEADER --- */}
        <header
          className="flex flex-col mt-30 md:flex-row justify-between items-start md:items-center mb-12 gap-6"
          data-aos="fade-down"
        >
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-green-500 w-3 h-3 rounded-full animate-pulse"></span>
              <span className="text-green-500 font-bold tracking-[0.2em] uppercase text-xs">
                Organizer Command Center
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter italic">
              MANAGEMENT <span className="text-green-500">PORTAL</span>
            </h1>
          </div>

          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="group relative bg-green-500 hover:bg-green-400 text-black font-black px-8 py-4 rounded-none transition-all skew-x-[-12deg]"
          >
            <div className="flex items-center gap-2 skew-x-[12deg]">
              <FaPlus /> <span>HOST NEW EVENT</span>
            </div>
          </button>
        </header>

        {/* --- HERO STATS GRID --- */}
        <div
          className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12"
          data-aos="fade-up"
        >
          {[
            {
              label: "Live Leagues",
              val: "03",
              icon: <FaRunning />,
              color: "text-green-500",
            },
            {
              label: "Total Prize",
              val: "₹2.4L",
              icon: <FaTrophy />,
              color: "text-yellow-400",
            },
            {
              label: "Registered Teams",
              val: "48",
              icon: <FaUsers />,
              color: "text-blue-400",
            },
            {
              label: "Growth",
              val: "+22%",
              icon: <FaChartLine />,
              color: "text-green-400",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="bg-[#111214] border border-white/5 p-6 rounded-none relative overflow-hidden group hover:border-green-500/50 transition-all shadow-2xl"
            >
              <div className="absolute -right-2 -bottom-2 opacity-5 text-6xl group-hover:scale-110 transition-transform">
                {stat.icon}
              </div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">
                {stat.label}
              </p>
              <p className="text-3xl font-black italic flex items-center gap-2">
                <span className={stat.color}>{stat.val}</span>
              </p>
            </div>
          ))}
        </div>

        {/* --- NAVIGATION TABS --- */}
        <nav className="flex gap-10 border-b border-white/5 mb-10 overflow-x-auto scrollbar-hide">
          {["tournaments", "applications", "analytics"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 text-xs font-black uppercase tracking-[0.2em] transition-all relative ${
                activeTab === tab
                  ? "text-green-500"
                  : "text-gray-500 hover:text-white"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div
                  layoutId="tab-underline"
                  className="absolute bottom-0 left-0 w-full h-[2px] bg-green-500"
                />
              )}
            </button>
          ))}
        </nav>

        {/* --- FORM SECTION --- */}
        <AnimatePresence>
          {showCreateForm && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mb-12"
            >
              <div className="bg-[#111214] border-l-4 border-green-500 p-8 shadow-2xl">
                <h3 className="text-lg font-black uppercase italic mb-6 text-green-500 flex items-center gap-2">
                  <FaPlus size={14} /> Define Tournament Specs
                </h3>
                <form
                  onSubmit={handleCreateTournament}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      League Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-black border border-white/10 p-3 outline-none focus:border-green-500 transition-all"
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      Venue / Location
                    </label>
                    <input
                      type="text"
                      className="w-full bg-black border border-white/10 p-3 outline-none focus:border-green-500 transition-all"
                      onChange={(e) =>
                        setFormData({ ...formData, location: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-500 uppercase">
                      Prize Pool (INR)
                    </label>
                    <input
                      type="text"
                      className="w-full bg-black border border-white/10 p-3 outline-none focus:border-green-500 transition-all"
                      onChange={(e) =>
                        setFormData({ ...formData, prize: e.target.value })
                      }
                      required
                    />
                  </div>
                  <input
                    type="date"
                    className="bg-black border border-white/10 p-3 text-gray-400 outline-none focus:border-green-500"
                    onChange={(e) =>
                      setFormData({ ...formData, startDate: e.target.value })
                    }
                    required
                  />
                  <input
                    type="date"
                    className="bg-black border border-white/10 p-3 text-gray-400 outline-none focus:border-green-500"
                    onChange={(e) =>
                      setFormData({ ...formData, endDate: e.target.value })
                    }
                    required
                  />
                  <input
                    type="number"
                    placeholder="Max Slots"
                    className="bg-black border border-white/10 p-3 outline-none focus:border-green-500"
                    onChange={(e) =>
                      setFormData({ ...formData, maxTeams: e.target.value })
                    }
                    required
                  />
                  <div className="md:col-span-3 flex justify-end gap-6 mt-4 items-center">
                    <button
                      type="button"
                      onClick={() => setShowCreateForm(false)}
                      className="text-gray-500 hover:text-white font-bold uppercase text-[10px] tracking-widest"
                    >
                      Abort Mission
                    </button>
                    <button
                      type="submit"
                      className="bg-white text-black px-10 py-3 font-black uppercase italic text-xs hover:bg-green-500 transition-colors"
                    >
                      Publish League
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- CARDS SECTION --- */}
        {activeTab === "tournaments" ? (
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            data-aos="fade-up"
          >
            {tournaments.map((t) => (
              <motion.div
                key={t._id}
                whileHover={{ y: -8 }}
                className="bg-[#111214] border border-white/5 relative group cursor-pointer shadow-xl"
              >
                {/* Decorative Accent */}
                <div className="absolute top-0 left-0 w-1 h-0 group-hover:h-full bg-green-500 transition-all duration-300" />

                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-black uppercase italic tracking-tighter group-hover:text-green-500 transition-colors">
                        {t.name}
                      </h3>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-green-500 mt-1 uppercase tracking-widest">
                        <FaCheckCircle /> {t.status} Registration Open
                      </div>
                    </div>
                    <span className="text-xs font-black bg-white/5 border border-white/10 px-4 py-2 italic uppercase">
                      #{t._id}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-6 mb-8 border-y border-white/5 py-6">
                    <div className="flex items-center gap-3 text-sm font-bold">
                      <FaCalendarAlt className="text-green-500" />{" "}
                      <span className="text-gray-400">{t.startDate}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-bold">
                      <FaMapMarkerAlt className="text-green-500" />{" "}
                      <span className="text-gray-400">{t.location}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-bold">
                      <FaUsers className="text-green-500" />{" "}
                      <span className="text-gray-400">
                        {t.teams.length} / {t.maxTeams} Teams
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm font-bold">
                      <FaTrophy className="text-green-500" />{" "}
                      <span className="text-white">₹{t.prize}</span>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 bg-white/5 hover:bg-white/10 text-white py-3 font-black uppercase italic text-[10px] transition-all flex items-center justify-center gap-2 border border-white/5">
                      <FaEdit /> Modify Specs
                    </button>
                    <button className="flex-1 bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-black py-3 font-black uppercase italic text-[10px] transition-all flex items-center justify-center gap-2 border border-red-500/20">
                      <FaTrashAlt /> Terminate
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div
            className="py-24 text-center border border-dashed border-white/10"
            data-aos="zoom-in"
          >
            <FaUsers className="text-gray-800 text-6xl mx-auto mb-4 opacity-20" />
            <h3 className="text-xl font-black uppercase italic text-gray-600">
              No New Recruits Found
            </h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrganizerDashboard;
