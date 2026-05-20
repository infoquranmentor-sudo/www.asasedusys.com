
import { motion } from 'motion/react';

const pillars = [
  { letter: 'A', name: 'Aqeedah', desc: 'Builds a strong foundation of faith and spiritual direction.' },
  { letter: 'S', name: 'Seerah', desc: 'Practical examples from the life of the Prophet ﷺ.' },
  { letter: 'A', name: 'Akhlaq', desc: 'Shaping behavior through honesty, respect, and compassion.' },
  { letter: 'S', name: 'Science', desc: 'Developing critical thinking and awareness of the world.' }
];

export default function WhatIsAsas() {
  return (
    <section id="about" className="py-24 max-w-7xl mx-auto px-6">
       <div className="text-center mb-20">
         <p className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em] mb-4">Core Philosophy</p>
         <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">
           What is <span className="text-brand-gold">ASAS?</span>
         </h2>
         <p className="text-brand-text-muted max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
           The purpose of ASAS is to develop a balanced individual—someone who understands their faith, lives by good character, and also engages with the world intellectually.
         </p>
       </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {pillars.map((pillar, idx) => (
          <motion.div
            key={pillar.name}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bento-card p-8 bg-brand-navy-light/40 border-white/5 hover:border-brand-gold/20 flex flex-col group min-h-[300px]"
          >
            <div className="relative mb-8">
               <span className="text-8xl font-serif font-black italic text-brand-gold/5 absolute -top-8 -left-4 group-hover:text-brand-gold/10 transition-colors">
                 {pillar.letter}
               </span>
               <div className="relative z-10 pt-4">
                 <h3 className="text-2xl font-serif font-bold text-brand-gold mb-1">{pillar.name}</h3>
                 <p className="text-[10px] font-bold text-brand-text-muted uppercase tracking-widest">{pTitles[idx]}</p>
               </div>
            </div>
            <p className="text-sm text-brand-text-muted leading-relaxed mt-auto">
              {pillar.desc}
            </p>
          </motion.div>
        ))}
      </div>
      
      {/* Secondary Message Box */}
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-12 bento-card p-10 bg-brand-navy-light/60 text-center border-brand-gold/10"
      >
        <p className="text-lg md:text-xl text-brand-text-muted italic max-w-3xl mx-auto leading-relaxed">
          "Through engaging online learning, guided instruction, and values-based teaching rooted in the Qur'an and Hadith, our mission is to nurture confident, responsible, and visionary learners."
        </p>
      </motion.div>
    </section>
  );
}

const pTitles = ['Belief', 'Prophetic Life', 'Ethics', 'Discovery'];
