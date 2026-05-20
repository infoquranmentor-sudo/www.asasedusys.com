
import { motion } from 'motion/react';
import { BookOpen, Phone, Info } from 'lucide-react';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 glass"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-3">
            <h1 className="text-4xl font-black tracking-tighter italic text-brand-gold">ASAS</h1>
            <div className="hidden sm:block h-6 w-px bg-white/10 mx-2" />
            <span className="hidden sm:block text-[10px] font-black uppercase tracking-[0.4em] text-white/40">
              Educational System
            </span>
          </div>
          
          <div className="hidden md:flex items-center gap-10 font-black text-[10px] uppercase tracking-[0.3em] text-white/60">
            <a href="#about" className="hover:text-brand-gold transition-colors">Philosophy</a>
            <a href="#courses" className="hover:text-brand-gold transition-colors">Programs</a>
            <a href="#contact" className="hover:text-brand-gold transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
