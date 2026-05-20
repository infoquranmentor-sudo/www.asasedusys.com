
import { motion } from 'motion/react';
import { Phone, Mail, Instagram, Facebook, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="py-24 max-w-7xl mx-auto px-6 border-t border-white/5">
      <div className="grid lg:grid-cols-3 gap-12">
        
        {/* Contact Info Bento */}
        <div className="bento-card p-10 bg-brand-navy-light/40">
          <p className="text-[10px] font-black uppercase text-brand-gold tracking-[0.4em] mb-8">Connect With Us</p>
          <div className="space-y-8">
            <div className="flex items-center gap-5">
              <div className="p-3 bg-white/5 text-brand-gold rounded-2xl border border-white/5">
                <Phone size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-white/30 tracking-widest mb-1">WhatsApp</p>
                <span className="font-bold text-xl block">+92 344 0800880</span>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <div className="p-3 bg-white/5 text-brand-gold rounded-2xl border border-white/5">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-white/30 tracking-widest mb-1">Email Inquiry</p>
                <span className="font-bold text-xl block">info@asasedusys.com</span>
              </div>
            </div>
          </div>
          
          <div className="flex gap-4 mt-12 pt-8 border-t border-white/5">
            <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-brand-gold hover:text-brand-navy transition-all border border-white/5"><Instagram size={18} /></a>
            <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-brand-gold hover:text-brand-navy transition-all border border-white/5"><Facebook size={18} /></a>
            <a href="#" className="p-3 bg-white/5 rounded-xl hover:bg-brand-gold hover:text-brand-navy transition-all border border-white/5"><MessageCircle size={18} /></a>
          </div>
        </div>

        {/* Footer Brand Bento */}
        <div className="lg:col-span-2 bento-card p-12 bg-brand-navy-light flex flex-col justify-between border-brand-gold/10 relative overflow-hidden">
          <div className="relative z-10">
            <h4 className="text-6xl font-black italic tracking-tighter mb-6 text-brand-gold">ASAS</h4>
            <p className="text-brand-text-muted max-w-sm leading-relaxed mb-12 text-lg">
              A balanced online education where Islamic knowledge and scientific learning grow in harmony.
            </p>
          </div>
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-end gap-12">
            <div className="flex gap-10 text-[10px] font-black uppercase tracking-[0.3em] text-white/40">
              <a href="#about" className="hover:text-brand-gold transition-colors">Philosophy</a>
              <a href="#courses" className="hover:text-brand-gold transition-colors">Programs</a>
              <a href="#" className="hover:text-brand-gold transition-colors">Fee Card</a>
            </div>
            <p className="text-[10px] uppercase tracking-[0.4em] text-white/20 font-black">
              &copy; {new Date().getFullYear()} ASAS Educational System
            </p>
          </div>

          <span className="absolute -right-20 -bottom-20 text-[25rem] font-black italic text-white/[0.02] pointer-events-none">
            ASAS
          </span>
        </div>

      </div>
    </footer>
  );
}
