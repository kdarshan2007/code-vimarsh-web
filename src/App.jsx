import React from 'react';
import { motion } from 'framer-motion';
import { Github, Instagram, Linkedin, MessageSquare } from 'lucide-react';

export default function App() {
  return (
    <div className="selection:bg-orange-500/30">
      {/* 🌌 NAVIGATION */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] md:w-[70%] z-50 glass rounded-full px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center font-black text-white italic">V</div>
          <span className="font-bold tracking-widest text-sm hidden md:block uppercase">Code Vimarsh</span>
        </div>
        <div className="flex gap-6 text-xs font-bold uppercase tracking-widest">
          <a href="#about" className="hover:text-orange-500 transition">About</a>
          <a href="#events" className="hover:text-orange-500 transition">Events</a>
          <a href="#team" className="hover:text-orange-400 transition">Team</a>
        </div>
      </nav>

      {/* 🌠 HERO SECTION */}
      <section className="h-screen flex flex-col items-center justify-center relative px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-9xl font-black italic tracking-tighter text-white uppercase">
            Code <span className="text-orange-500 text-glow">Vimarsh</span>
          </h1>
          <p className="mt-6 text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light">
            Elevate skills with expert workshops, hackathons, and networking. Coding excellence meets innovation.
          </p>
          <div className="flex gap-4 justify-center mt-10">
            <a href="https://share.google/mJouSk27wcUpksUWJ" target="_blank" className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-full font-bold transition-all flex items-center gap-2 shadow-lg shadow-orange-500/20">
              <MessageSquare size={18} /> Join the Galaxy
            </a>
          </div>
        </motion.div>
      </section>

      {/* 🚀 EVENTS SECTION */}
      <section id="events" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-black mb-12 italic tracking-widest">UPCOMING <span className="text-orange-500">MISSIONS</span></h2>
        <div className="glass rounded-[3rem] p-12 text-center border-orange-500/20">
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="text-7xl mb-6"
          >🛸</motion.div>
          <h3 className="text-2xl font-bold text-white uppercase tracking-tighter">The Forge is Cooling Down...</h3>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto leading-relaxed">
            Our master architects are currently architecting the next high-octane coding challenge. 
            The stars are aligning—stay tuned to our portals for the next signal.
          </p>
        </div>
      </section>

      {/* 👥 TEAM SECTION */}
      <section id="team" className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-black mb-12 italic tracking-widest">THE <span className="text-orange-500">ARCHITECTS</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <TeamCard name="Krupal Patel" role="President" image="/president.png" />
          <TeamCard name="Jay Prajapati" role="Secretary" image="/secretary.png" />
          <TeamCard name="Koitia Darshan" role="Web Team" image="/darshan.jpg" /> 
        </div>
      </section>

      {/* 📱 FOOTER */}
      <footer className="py-12 border-t border-white/5 text-center bg-black/20">
        <div className="flex justify-center gap-8 mb-8">
          <a href="https://www.instagram.com/code_vimarsh" target="_blank" className="text-slate-400 hover:text-orange-500 transition-transform hover:scale-125"><Instagram /></a>
          <a href="https://www.linkedin.com/company/code-vimarsh/" target="_blank" className="text-slate-400 hover:text-orange-500 transition-transform hover:scale-125"><Linkedin /></a>
        </div>
        <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em]">© 2025 Code Vimarsh • Crafted for the Cosmos</p>
      </footer>
    </div>
  );
}

function TeamCard({ name, role, image }) {
  return (
    <motion.div 
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass p-8 rounded-3xl group transition-all hover:border-orange-500/50 flex flex-col items-center text-center"
    >
      {/* Photo Container */}
      <div className="w-32 h-32 mb-6 rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-orange-500/50 transition-colors shadow-2xl">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover"
          onError={(e) => { e.target.src = "https://via.placeholder.com/150"; }} // Fallback if image path is wrong
        />
      </div>
      
      <h4 className="text-xl font-bold tracking-tight text-white">{name}</h4>
      <p className="text-orange-500 text-xs font-black tracking-[0.2em] uppercase mt-2 opacity-80">{role}</p>
    </motion.div>
  );
}