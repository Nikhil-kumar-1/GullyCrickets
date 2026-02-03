import React, { useEffect } from "react";
import { motion } from "framer-motion";
import aos from "aos";
import "aos/dist/aos.css";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGlobe,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaFacebook,
} from "react-icons/fa";

const Contact = () => {
  useEffect(() => {
    aos.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans overflow-hidden">
      {/* --- HERO SECTION --- */}
      <section className="relative h-[60vh] flex items-center justify-center border-b-8 border-green-500">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1593341646782-e0b495cff86d?w=1600"
            className="w-full h-full object-cover opacity-20 grayscale"
            alt="Stadium Lights"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent"></div>
        </div>

        <div className="relative z-10 text-center px-4" data-aos="zoom-in">
          <h1 className="text-6xl md:text-[9rem] font-black italic tracking-tighter uppercase leading-none">
            GET IN <span className="text-green-500">TOUCH.</span>
          </h1>
          <p className="text-gray-400 text-sm md:text-xl font-bold max-w-2xl mx-auto uppercase tracking-[0.3em] mt-4">
            Want to host a tournament? Or join the squad? Drop a message.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 -mt-24 relative z-20 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* --- CONTACT INFO CARDS --- */}
          <div className="lg:col-span-1 space-y-6">
            {[
              {
                icon: <FaPhoneAlt />,
                label: "CALL THE LEAGUE",
                val: "+91 98765 43210",
                color: "bg-green-500",
              },
              {
                icon: <FaEnvelope />,
                label: "EMAIL SQUAD",
                val: "play@gullytimes.com",
                color: "bg-white",
              },
              {
                icon: <FaMapMarkerAlt />,
                label: "HQ LOCATION",
                val: "Mumbai, MH, India",
                color: "bg-green-500",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-[#0a0a0a] border border-white/5 p-8 group hover:border-green-500 transition-all duration-500"
                data-aos="fade-right"
                data-aos-delay={i * 100}
              >
                <div
                  className={`${item.color} w-12 h-12 flex items-center justify-center text-black text-xl mb-6 skew-x-[-10deg] group-hover:scale-110 transition-transform`}
                >
                  {item.icon}
                </div>
                <h3 className="text-[10px] font-black tracking-[0.3em] text-gray-500 mb-2 uppercase">
                  {item.label}
                </h3>
                <p className="text-xl font-black italic uppercase tracking-tight group-hover:text-green-500 transition-colors">
                  {item.val}
                </p>
              </div>
            ))}

            {/* Social Connect */}
            <div className="bg-green-500 p-8 text-black" data-aos="fade-up">
              <h3 className="font-black italic text-2xl uppercase mb-6 tracking-tighter">
                Follow The Hustle
              </h3>
              <div className="flex gap-6 text-2xl">
                <FaInstagram className="hover:scale-125 cursor-pointer transition-transform" />
                <FaTwitter className="hover:scale-125 cursor-pointer transition-transform" />
                <FaYoutube className="hover:scale-125 cursor-pointer transition-transform" />
                <FaFacebook className="hover:scale-125 cursor-pointer transition-transform" />
              </div>
            </div>
          </div>

          {/* --- CONTACT FORM --- */}
          <div
            className="lg:col-span-2 bg-[#0a0a0a] border border-white/5 p-10 md:p-16 relative overflow-hidden"
            data-aos="fade-left"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <FaGlobe className="text-[15rem]" />
            </div>

            <h2 className="text-4xl font-black italic uppercase mb-10 tracking-tighter">
              SEND A <span className="text-green-500">MESSAGE</span>
            </h2>

            <form className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-green-500 uppercase">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="NAME"
                  className="w-full bg-white/5 border-b-2 border-white/10 p-4 focus:border-green-500 outline-none transition-all font-bold italic"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black tracking-widest text-green-500 uppercase">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="EMAIL"
                  className="w-full bg-white/5 border-b-2 border-white/10 p-4 focus:border-green-500 outline-none transition-all font-bold italic"
                />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black tracking-widest text-green-500 uppercase">
                  What's Up?
                </label>
                <select className="w-full bg-white/5 border-b-2 border-white/10 p-4 focus:border-green-500 outline-none transition-all font-bold italic appearance-none text-gray-400">
                  <option className="bg-black">TOURNAMENT INQUIRY</option>
                  <option className="bg-black">SPONSORSHIP</option>
                  <option className="bg-black">PLAYER REGISTRATION</option>
                  <option className="bg-black">OTHER</option>
                </select>
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-[10px] font-black tracking-widest text-green-500 uppercase">
                  Your Message
                </label>
                <textarea
                  rows="4"
                  placeholder="TELL US..."
                  className="w-full bg-white/5 border-b-2 border-white/10 p-4 focus:border-green-500 outline-none transition-all font-bold italic resize-none"
                ></textarea>
              </div>
              <div className="md:col-span-2">
                <button className="w-full bg-green-500 text-black py-5 font-black italic uppercase tracking-[0.3em] hover:bg-white transition-all transform hover:-translate-y-1 shadow-xl">
                  Send Transmission
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* --- MAP SECTION --- */}
        <div
          className="mt-12 border-8 border-[#0a0a0a] grayscale hover:grayscale-0 transition-all duration-1000 overflow-hidden h-[400px] relative"
          data-aos="fade-up"
        >
          <div className="absolute inset-0 bg-green-500/10 pointer-events-none z-10"></div>
          <iframe
            title="Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120611.75888258525!2d72.82576921640625!3d19.0760906!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1675865432100!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
