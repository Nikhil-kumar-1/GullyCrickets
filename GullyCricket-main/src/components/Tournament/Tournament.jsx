import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaArrowRight,
  FaBolt,
} from "react-icons/fa";
import AOS from "aos";
import "aos/dist/aos.css";

const Tournaments = () => {
  const [tournaments, setTournaments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({ duration: 1000, once: false });
    const fetchTournaments = () => {
      setTimeout(() => {
        setTournaments([
          {
            id: 1,
            name: "Mumbai Premier",
            date: "15-18 Oct",
            location: "Andheri",
            prize: "₹1,00,000",
            type: "T20",
            status: "Upcoming",
          },
          {
            id: 2,
            name: "Delhi Gully Cup",
            date: "5-12 Nov",
            location: "CP, Delhi",
            prize: "₹75,000",
            type: "T10",
            status: "Open",
          },
          {
            id: 3,
            name: "Bangalore Night",
            date: "20-25 Dec",
            location: "Koramangala",
            prize: "₹60,000",
            type: "T10",
            status: "Limited",
          },
          {
            id: 4,
            name: "Chennai Coastal",
            date: "10-15 Jan",
            location: "Marina Beach",
            prize: "₹55,000",
            type: "T20",
            status: "Early Bird",
          },
        ]);
        setLoading(false);
      }, 800);
    };
    fetchTournaments();
  }, []);

  return (
    <div className="min-h-screen py-24 px-6 bg-white text-black relative overflow-hidden">
      {/* Background Decorative Large Text */}
      <div className="absolute top-20 right-[-10%] text-gray-50 text-[20rem] font-black italic select-none pointer-events-none -z-0">
        ARENA
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Header - Ultra Bold & Clean */}
        <div
          className="mb-24 flex flex-col md:flex-row items-end justify-between border-b-2 border-gray-100 pb-16 gap-6"
          data-aos="fade-down"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-10 bg-green-500"></span>
              <span className="text-green-600 font-black uppercase tracking-[0.4em] text-[10px]">
                Upcoming Battles
              </span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black italic uppercase tracking-tighter leading-[0.85]">
              LIVE{" "}
              <span
                className="text-gray-200"
                style={{ WebkitTextStroke: "1px #e5e7eb" }}
              >
                ARENAS
              </span>
            </h1>
          </div>
          <p className="max-w-xs text-gray-400 font-bold text-[11px] uppercase tracking-widest leading-relaxed text-right">
            Experience the raw energy of street cricket in a professional arena.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center h-96 items-center">
            <div className="w-10 h-10 border-4 border-gray-100 border-t-green-500 rounded-full animate-spin"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-16 gap-x-12 mt-10">
            {tournaments.map((tournament) => (
              <div
                key={tournament.id}
                className="group relative"
                data-aos="fade-up"
              >
                {/* THE PARALLELOGRAM CARD */}
                <div className="relative transform -skew-x-6 transition-all duration-500 group-hover:skew-x-0 group-hover:-translate-y-2">
                  {/* Subtle Shadow Glow */}
                  <div className="absolute -inset-1 bg-green-500/10 rounded-lg blur-2xl opacity-0 group-hover:opacity-100 transition duration-500"></div>

                  {/* Main Container */}
                  <div className="relative bg-white border-2 border-gray-100 p-8 md:p-10 overflow-hidden shadow-sm group-hover:shadow-2xl group-hover:border-green-500 transition-all">
                    {/* Status Ribbon */}
                    <div className="absolute top-0 right-0 bg-black text-white font-black uppercase text-[10px] px-8 py-2 skew-x-12 translate-x-3 group-hover:bg-green-500 group-hover:text-black transition-colors">
                      {tournament.status}
                    </div>

                    <div className="flex flex-col md:flex-row gap-8 items-center">
                      {/* Slanted Image Section */}
                      <div className="w-full md:w-56 h-56 overflow-hidden bg-gray-100 transform skew-x-6 group-hover:skew-x-0 transition-all duration-500 relative">
                        <img
                          src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=500&q=80"
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-110"
                          alt="tournament"
                        />
                        <div className="absolute inset-0 bg-green-500/10 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      </div>

                      {/* Details Section */}
                      <div className="flex-1 transform skew-x-6 group-hover:skew-x-0 transition-all duration-500">
                        <div className="flex items-center gap-2 mb-4">
                          <FaBolt className="text-green-500 text-xs" />
                          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400">
                            {tournament.type} Series
                          </span>
                        </div>

                        <h3 className="text-4xl font-black italic uppercase tracking-tighter mb-6 leading-none">
                          {tournament.name}
                        </h3>

                        <div className="grid grid-cols-2 gap-4 mb-10 border-t border-gray-100 pt-6">
                          <div>
                            <p className="text-[9px] font-black uppercase text-gray-300 tracking-widest mb-2">
                              Schedule
                            </p>
                            <p className="text-xs font-black uppercase flex items-center gap-2">
                              <FaCalendarAlt className="text-green-500" />{" "}
                              {tournament.date}
                            </p>
                            <p className="text-xs font-black uppercase flex items-center gap-2 mt-1 italic text-gray-400">
                              <FaMapMarkerAlt /> {tournament.location}
                            </p>
                          </div>
                          <div>
                            <p className="text-[9px] font-black uppercase text-gray-300 tracking-widest mb-2">
                              Grand Prize
                            </p>
                            <p className="text-2xl font-black text-black tracking-tighter">
                              {tournament.prize}
                            </p>
                          </div>
                        </div>

                        {/* Join Button */}
                        <Link
                          to={`/tournaments/${tournament.id}`}
                          className="group/btn relative inline-flex items-center gap-6 bg-black text-white px-10 py-4 font-black uppercase text-[11px] tracking-[0.2em] hover:bg-green-500 hover:text-black transition-all overflow-hidden"
                        >
                          <span className="relative z-10">Register Now</span>
                          <FaArrowRight className="relative z-10 group-hover/btn:translate-x-2 transition-transform" />
                        </Link>
                      </div>
                    </div>

                    {/* Background ID Watermark */}
                    <div className="absolute -bottom-6 -right-2 text-gray-50 text-8xl font-black italic select-none -z-10 group-hover:text-green-50 transition-colors">
                      0{tournament.id}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Create Your Own Section - Parallelogram Accent */}
        <div className="mt-40 relative group" data-aos="fade-up">
          <div className="absolute -inset-2 bg-green-500 skew-x-2 opacity-10 group-hover:opacity-20 transition-all"></div>
          <div className="relative bg-black p-12 md:p-20 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden">
            {/* Background Texture for CTA */}
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#fff 1px, transparent 1px)",
                backgroundSize: "20px 20px",
              }}
            ></div>

            <div className="relative z-10">
              <h2 className="text-5xl md:text-7xl font-black uppercase italic leading-none mb-4 text-white">
                HOST YOUR <br />{" "}
                <span className="text-green-500">OWN LEAGUE?</span>
              </h2>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px]">
                Build your gully legacy. We provide the platform.
              </p>
            </div>

            <Link
              to="/create"
              className="relative z-10 bg-white text-black px-12 py-6 font-black uppercase tracking-[0.2em] text-sm hover:bg-green-500 transition-all shadow-2xl active:scale-95"
            >
              Start Organizing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tournaments;
