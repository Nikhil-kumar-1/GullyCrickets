import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  FaQuoteLeft,
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";
import aos from "aos";
import "aos/dist/aos.css";

const TestimonialsPage = () => {
  const testimonials = [
    {
      id: 1,
      name: "Rahul Sharma",
      role: "National Player",
      content:
        "The training sessions transformed my batting technique. My average improved significantly within months!",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/32.jpg",
    },
    {
      id: 2,
      name: "Priya Patel",
      role: "State Captain",
      content:
        "Identifying minor flaws in my stance was a game-changer. The technical analysis here is world-class.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
      id: 3,
      name: "Arjun Singh",
      role: "Under-19 Player",
      content:
        "The mental conditioning program helped me handle high-pressure death overs with total confidence.",
      rating: 4,
      image: "https://randomuser.me/api/portraits/men/75.jpg",
    },
    {
      id: 4,
      name: "Neha Gupta",
      role: "Women's Team",
      content:
        "Personalized fitness coaching took my bowling speed to the next level. Truly international standards!",
      rating: 5,
      image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
      id: 5,
      name: "Vikram Das",
      role: "Academy Coach",
      content:
        "The infrastructure and professional environment provided here are exactly what budding stars need.",
      rating: 5,
      image: "https://randomuser.me/api/portraits/men/22.jpg",
    },
  ];

  const scrollRef = useRef(null);

  useEffect(() => {
    aos.init({ duration: 1000 });

    // Auto-scroll animation logic
    const scrollContainer = scrollRef.current;
    let scrollAmount = 0;
    const step = 0.8; // Speed

    const autoScroll = () => {
      if (scrollContainer) {
        scrollAmount += step;
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0;
        }
        scrollContainer.scrollLeft = scrollAmount;
      }
      requestAnimationFrame(autoScroll);
    };

    const animationId = requestAnimationFrame(autoScroll);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="min-h-screen bg-white py-24 relative overflow-hidden font-sans text-black">
      {/* Background Decorative Text (Subtle) */}
      <div className="absolute top-40 left-10 opacity-[0.03] select-none pointer-events-none">
        <h1 className="text-[20rem] font-black italic uppercase leading-none">
          Voices
        </h1>
      </div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        {/* 1. Header Section */}
        <header
          className="flex flex-col md:flex-row justify-between items-end mb-24 border-b-2 border-gray-100 pb-12 gap-8"
          data-aos="fade-up"
        >
          <div className="max-w-2xl">
            <div className="flex items-center space-x-3 mb-4 text-green-600 font-black uppercase tracking-[0.4em] text-[10px]">
              <span className="w-10 h-[2px] bg-green-500"></span>
              <span>Hall of Fame</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black text-gray-900 tracking-tighter leading-none uppercase italic">
              PLAYER <span className="text-gray-200">TALK</span>
            </h1>
          </div>
          <p className="text-gray-400 font-bold max-w-xs text-sm uppercase tracking-widest leading-relaxed text-right">
            Verified feedback from athletes who refined their game with us.
          </p>
        </header>

        {/* 2. Infinite Testimonial Slider */}
        <div
          ref={scrollRef}
          className="flex overflow-x-hidden gap-8 py-10 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <motion.div
              key={i}
              className="flex-shrink-0 w-[450px] bg-gray-50 p-12 rounded-[4rem] border border-transparent hover:border-green-500/20 hover:bg-white transition-all duration-500 group shadow-sm hover:shadow-2xl"
              whileHover={{ y: -15 }}
            >
              {/* Quote Icon & Rating */}
              <div className="flex justify-between items-start mb-8">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, star) => (
                    <FaStar
                      key={star}
                      className={`text-xs ${star < t.rating ? "text-yellow-400" : "text-gray-200"}`}
                    />
                  ))}
                </div>
                <FaQuoteLeft className="text-4xl text-gray-100 group-hover:text-green-500/20 transition-colors" />
              </div>

              {/* Review Text */}
              <p className="text-gray-600 text-xl font-medium italic leading-relaxed mb-12">
                "{t.content}"
              </p>

              {/* User Profile */}
              <div className="flex items-center pt-8 border-t border-gray-200">
                <div className="relative">
                  <div className="absolute -inset-1 bg-green-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-sm"></div>
                  <img
                    src={t.image}
                    alt={t.name}
                    className="relative w-14 h-14 rounded-full object-cover border-2 border-white shadow-md grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div className="ml-5">
                  <h4 className="font-black text-gray-900 uppercase italic text-lg tracking-tight group-hover:text-green-600 transition-colors">
                    {t.name}
                  </h4>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    {t.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 3. Bottom Stats (Attractive Addition) */}
        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 border-t-2 border-gray-100 pt-16">
          {[
            { label: "Success Rate", val: "98%" },
            { label: "Happy Players", val: "500+" },
            { label: "Avg Improvement", val: "45%" },
            { label: "Global Ranking", val: "#1" },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="text-center md:text-left"
              data-aos="fade-up"
              data-aos-delay={idx * 100}
            >
              <h4 className="text-5xl font-black text-gray-900 italic tracking-tighter">
                {stat.val}
              </h4>
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Smooth Scroll CSS */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        .flex::-webkit-scrollbar { display: none; }
      `,
        }}
      />
    </div>
  );
};

export default TestimonialsPage;
