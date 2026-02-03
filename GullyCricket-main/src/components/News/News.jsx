import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowRight, FaBolt, FaPlus } from "react-icons/fa";
import aos from "aos";
import "aos/dist/aos.css";

const NewsPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();

  useEffect(() => {
    aos.init({ duration: 800, once: true });
  }, []);

  const categories = ["All", "International", "Local", "Tournaments", "Rules"];

  const allNews = [
    {
      id: 1,
      title: "India Wins T20 World Cup 2026",
      excerpt:
        "In a historic final at Barbados, Team India clinched the title after a nail-biting finish. The victory marks a new era...",
      date: "Feb 02",
      category: "International",
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1000",
    },
    {
      id: 2,
      title: "Gully League Season 5 Announced",
      excerpt:
        "The much-awaited street cricket championship is back with ₹5 Lakhs prize...",
      date: "Jan 30",
      category: "Local",
      image:
        "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800",
    },
    {
      id: 3,
      title: "New ICC DRS Rules Update",
      excerpt:
        "ICC introduces AI-based ball tracking to minimize human errors in crucial moments...",
      date: "Jan 28",
      category: "Rules",
      image:
        "https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=800",
    },
    {
      id: 4,
      title: "Zaman Khan's 150kmph Yorker",
      excerpt:
        "The speedster breaks records in the latest league match, sending stumps flying...",
      date: "Jan 25",
      category: "Local",
      image:
        "https://images.unsplash.com/photo-1512719994953-eabf50895df7?w=800",
    },
  ];

  const handleNewsClick = (id) => {
    navigate(`/news/${id}`); // Yeh function user ko detail page par le jayega
  };

  return (
    <div className="min-h-screen overflow-hidden bg-black text-white font-sans selection:bg-green-500 selection:text-black">
      {/* 1. Breaking News Ticker (Tilted) */}
      <div className="bg-green-500 py-3 -rotate-1 w-[105%] -ml-2 z-50 relative border-y-4 border-black">
        <div className="flex items-center overflow-hidden">
          <div className="bg-black text-green-500 px-8 py-1 font-black italic skew-x-[-20deg] ml-10 z-10 shrink-0">
            LATEST
          </div>
          <div className="animate-marquee whitespace-nowrap flex gap-10 items-center">
            {[1, 2, 3].map((i) => (
              <span
                key={i}
                className="text-black font-black uppercase text-sm italic tracking-tight"
              >
                • MUMBAI PREMIER LEAGUE REGISTRATION OPEN • NEW AI-DRS SYSTEM •
                RAIN DELAY IN DELHI FINALS •
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Brand & Category Header */}
      <div className="flex flex-col md:flex-row bg-white">
        <div className="bg-black text-green-500 px-12 py-8 [clip-path:polygon(0_0,100%_0,85%_100%,0_100%)] min-w-[320px]">
          <h1 className="text-6xl font-black italic tracking-tighter leading-[0.8]">
            GULLY
            <br />
            TIMES
          </h1>
        </div>
        <div className="flex-grow flex items-center px-8 gap-4 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 text-[11px] font-black uppercase italic tracking-widest transition-all [clip-path:polygon(15%_0,100%_0,85%_100%,0_100%)] ${activeCategory === cat ? "bg-green-500 text-black shadow-lg translate-y-[-2px]" : "bg-gray-100 text-gray-400 hover:bg-black hover:text-white"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* 3. Main Content: Parallelogram Grid (NO GAPS) */}
      <div className="flex flex-col lg:flex-row h-auto lg:h-[750px] border-b-8 border-green-500 overflow-hidden bg-black">
        {/* HERO NEWS BLOCK (Clickable) */}
        <div
          onClick={() => handleNewsClick(allNews[0].id)}
          className="lg:w-2/3 relative group cursor-pointer overflow-hidden [clip-path:polygon(0_0,100%_0,92%_100%,0_100%)] lg:-mr-20 z-10"
        >
          <div className="absolute inset-0 bg-green-500/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
          <img
            src={allNews[0].image}
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
            alt="Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-20"></div>

          <div className="absolute bottom-16 left-12 right-32 z-30 space-y-4">
            <div className="flex items-center gap-3">
              <span className="bg-green-500 text-black px-4 py-1 font-black text-xs uppercase italic [clip-path:polygon(10%_0,100%_0,90%_100%,0_100%)]">
                TRENDING
              </span>
              <span className="text-white font-bold text-xs uppercase tracking-widest">
                {allNews[0].date}
              </span>
            </div>
            <h2 className="text-6xl md:text-8xl font-black italic uppercase leading-[0.8] tracking-tighter group-hover:text-green-500 transition-colors">
              {allNews[0].title}
            </h2>
            <p className="text-gray-300 text-lg font-bold max-w-2xl line-clamp-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0">
              {allNews[0].excerpt}
            </p>
            <div className="pt-4 flex items-center gap-4 text-green-500 font-black uppercase text-sm italic tracking-widest">
              <span>EXPLORE FULL REPORT</span>{" "}
              <FaArrowRight className="group-hover:translate-x-4 transition-transform" />
            </div>
          </div>
        </div>

        {/* SIDE NEWS STACK (Each Clickable) */}
        <div className="lg:w-1/3 flex flex-col">
          {allNews.slice(1, 3).map((news, i) => (
            <div
              key={news.id}
              onClick={() => handleNewsClick(news.id)}
              className={`flex-1 relative group cursor-pointer overflow-hidden border-l-4 border-black ${i === 0 ? "[clip-path:polygon(12%_0,100%_0,100%_100%,0_100%)]" : ""}`}
            >
              <img
                src={news.image}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700 opacity-60 group-hover:opacity-100"
                alt=""
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              <div className="absolute bottom-8 left-16 right-8">
                <span className="text-green-500 font-black text-[10px] uppercase italic tracking-[0.4em] mb-2 block">
                  {news.category}
                </span>
                <h3 className="text-3xl font-black uppercase italic leading-none group-hover:text-green-500 transition-colors">
                  {news.title}
                </h3>
                <div className="mt-4 flex items-center gap-2 text-white/40 group-hover:text-green-500 text-xs font-black italic transition-colors">
                  READ <FaPlus className="text-[10px]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Bottom Grid Tiles (Full Clickable) */}
      <div className="grid grid-cols-1 md:grid-cols-4 bg-black">
        {allNews.map((news, i) => (
          <div
            key={i}
            onClick={() => handleNewsClick(news.id)}
            className="relative h-72 group cursor-pointer overflow-hidden border-r border-white/5"
          >
            <img
              src={news.image}
              className="w-full h-full object-cover opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
              alt=""
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors"></div>

            <div className="absolute inset-0 p-8 flex flex-col justify-end">
              <span className="text-green-500 font-black italic text-[10px] tracking-widest mb-2">
                UPDATE #{news.id}
              </span>
              <h4 className="text-xl font-black uppercase italic leading-none tracking-tighter group-hover:text-green-500 transition-colors">
                {news.title}
              </h4>
            </div>

            {/* Hover Slide-up Details */}
            <div className="absolute inset-0 bg-green-500 translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 flex flex-col justify-center p-8">
              <FaBolt className="text-black text-2xl mb-4" />
              <p className="text-black font-black text-sm uppercase italic leading-tight mb-4">
                {news.excerpt}
              </p>
              <span className="text-black font-black text-[10px] border-b-2 border-black w-fit">
                OPEN LOG
              </span>
            </div>
          </div>
        ))}
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `,
        }}
      />
    </div>
  );
};

export default NewsPage;
