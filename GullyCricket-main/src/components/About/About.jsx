import React, { useEffect } from "react";
import { motion } from "framer-motion";
import aos from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import { FaTrophy, FaUsers, FaBolt, FaQuoteLeft, FaFire } from "react-icons/fa";

const About = () => {
  useEffect(() => {
    aos.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      {/* --- HERO SECTION: THE ENTRY --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden border-b-8 border-green-500">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1600"
            className="w-full h-full object-cover opacity-30 grayscale"
            alt="Cricket Street"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/20 to-[#050505]"></div>
        </div>

        <div
          className="relative z-10 text-center px-4 max-w-6xl"
          data-aos="zoom-out"
        >
          <div className="flex justify-center mb-6">
            <span className="bg-green-500 text-black px-4 py-1 font-black italic text-xs tracking-[0.4em] uppercase skew-x-[-15deg]">
              Est. 2026 / Local Pride
            </span>
          </div>
          <h1 className="text-6xl md:text-[11rem] font-black italic leading-[0.8] tracking-tighter uppercase mb-8 select-none">
            REAL <span className="text-green-500">STREET</span> <br />
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: "1.5px white" }}
            >
              CRICKET.
            </span>
          </h1>
          <p className="text-gray-300 text-sm md:text-lg font-bold max-w-2xl mx-auto uppercase tracking-[0.2em] leading-relaxed">
            From dusty lanes to digital glory. We are documenting the soul of
            the game where it actually lives.
          </p>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-[10px] font-black tracking-[0.5em] uppercase text-green-500">
            Scroll
          </span>
          <div className="w-[1px] h-12 bg-green-500 animate-pulse"></div>
        </div>
      </section>

      {/* --- STATS: THE IMPACT --- */}
      <section className="py-24 bg-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            {
              icon: <FaUsers />,
              label: "STREET SQUAD",
              val: "15K+",
              color: "text-green-500",
            },
            {
              icon: <FaTrophy />,
              label: "LOCAL CUPS",
              val: "250+",
              color: "text-white",
            },
            {
              icon: <FaFire />,
              label: "RAW PASSION",
              val: "100%",
              color: "text-green-500",
            },
          ].map((stat, i) => (
            <div
              key={i}
              className="text-center group"
              data-aos="fade-up"
              data-aos-delay={i * 150}
            >
              <div
                className={`${stat.color} text-4xl mb-4 flex justify-center group-hover:scale-125 transition-transform duration-500`}
              >
                {stat.icon}
              </div>
              <h3 className="text-6xl font-black italic tracking-tighter mb-2">
                {stat.val}
              </h3>
              <div className="h-1 w-10 bg-green-500 mx-auto mb-4 group-hover:w-20 transition-all"></div>
              <p className="text-gray-500 font-black text-[10px] tracking-[0.3em] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- STORY: THE MANIFESTO --- */}
      <section className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1" data-aos="fade-right">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-green-500/10 rounded-full blur-3xl"></div>
            <img
              src="https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800"
              className="grayscale hover:grayscale-0 transition-all duration-700 border-2 border-white/10 p-2 bg-white/5"
              alt="Action"
            />
            <div className="absolute -bottom-8 -right-8 bg-green-500 p-6 text-black shadow-2xl skew-x-[-10deg]">
              <FaQuoteLeft className="text-2xl mb-2" />
              <p className="font-black italic text-sm uppercase leading-tight">
                Gully is where <br /> legends are born.
              </p>
            </div>
          </div>

          <div className="space-y-8 order-1 lg:order-2" data-aos="fade-left">
            <h2 className="text-5xl md:text-7xl font-black italic uppercase leading-none">
              WHO WE <br />{" "}
              <span className="text-green-500 underline decoration-white/20 underline-offset-8">
                REALLY ARE.
              </span>
            </h2>
            <div className="space-y-6 text-gray-400 font-bold uppercase text-xs tracking-widest leading-loose">
              <p>
                Founded by cricket fanatics,{" "}
                <span className="text-white">GULLY TIMES</span> is more than a
                scorekeeper. It's a digital home for the unrecognized. We
                believe the guy hitting a six over a moving rickshaw deserves a
                replay too.
              </p>
              <p>
                Our mission is to digitize every local match, every tournament,
                and every "Man of the Match" from the street corner to the
                global map.
              </p>
            </div>
            <Link
              to="/signup"
              className="inline-block bg-white text-black px-8 py-4 font-black italic uppercase tracking-widest text-xs hover:bg-green-500 transition-colors"
            >
              Join The Revolution
            </Link>
          </div>
        </div>
      </section>

      {/* --- VALUES: THE CODE --- */}
      <section className="py-24 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { t: "HONOR", d: "Respect the street rules." },
            { t: "SPEED", d: "Fast scoring, fast updates." },
            { t: "UNITY", d: "Bringing neighborhoods together." },
            { t: "GRIT", d: "Playing through the dust." },
          ].map((v, i) => (
            <div
              key={i}
              className="border border-white/5 p-10 hover:bg-white hover:text-black transition-all duration-300 group"
            >
              <h4 className="text-xl font-black italic mb-3 group-hover:scale-110 origin-left transition-transform tracking-tighter">
                {v.t}
              </h4>
              <p className="text-[10px] text-gray-500 group-hover:text-black/70 font-black uppercase tracking-widest leading-relaxed">
                {v.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* --- CTA: THE CHALLENGE (COLORS FIXED) --- */}
      <section className="py-40 relative bg-green-500 overflow-hidden">
        {/* Background Noise/Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none italic font-black text-[15rem] text-black/20 whitespace-nowrap -rotate-12 translate-y-20">
          PLAY HARD PLAY HARD PLAY HARD
        </div>

        <div className="relative z-10 text-center px-4" data-aos="zoom-in">
          <h2 className="text-6xl md:text-9xl font-black italic text-black uppercase tracking-tighter mb-12 leading-none">
            READY TO <br /> GO PRO?
          </h2>
          <div className="flex flex-col md:flex-row gap-8 justify-center items-center">
            <Link
              to="/signup"
              className="bg-black text-white px-16 py-6 font-black uppercase italic tracking-[0.3em] text-sm hover:scale-110 transition-all shadow-[10px_10px_0px_rgba(0,0,0,0.2)]"
            >
              REGISTER SQUAD
            </Link>
            <Link
              to="/contact"
              className="text-black border-4 border-black px-16 py-5 font-black uppercase italic tracking-[0.3em] text-sm hover:bg-black hover:text-white transition-all"
            >
              LET'S TALK
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
