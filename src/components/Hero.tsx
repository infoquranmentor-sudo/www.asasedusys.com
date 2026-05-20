
import { motion } from 'motion/react';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onEnrollClick: () => void;
}

export default function Hero({ onEnrollClick }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?q=80&w=2000&auto=format&fit=crop" 
          alt="Library Background" 
          className="w-full h-full object-cover opacity-30 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-navy/60 via-brand-navy/80 to-brand-navy" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="inline-block px-6 py-2 border border-brand-gold/30 rounded-full text-[10px] font-black uppercase tracking-[0.4em] text-brand-gold mb-12 bg-brand-gold/5">
            Building Foundations That Last
          </div>
          <h1 className="text-6xl md:text-9xl font-serif font-bold text-white mb-8 leading-[0.9] tracking-tighter">
            Building <span className="text-brand-gold italic">Foundations</span> <br />
            That Last
          </h1>
          <p className="text-xl md:text-2xl text-brand-text-muted max-w-3xl mx-auto leading-relaxed font-medium mb-12">
            A balanced online education where authentic Islamic knowledge and modern scientific learning grow together in harmony.
          </p>
          
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#courses" className="gold-gradient text-brand-navy px-12 py-5 rounded-full font-bold hover:scale-105 transition-all shadow-xl shadow-brand-gold/10">
              Explore Courses
            </a>
            <button 
              onClick={onEnrollClick}
              className="px-12 py-5 rounded-full font-bold border border-white/20 hover:bg-white/5 transition-all flex items-center gap-2 group"
            >
              Enroll Now <ArrowDown size={18} className="-rotate-90 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Decorative center rehal-like element icon (abstract) */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-20">
        <ArrowDown size={32} className="animate-bounce text-brand-gold" />
      </div>
    </section>
  );
}
