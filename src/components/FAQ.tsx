
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: "What age groups do you cater to?",
    answer: "We offer programs for children as young as 4 years old (Kindergarten) up to adults. Each program is meticulously designed for the cognitive and emotional level of the specific age group."
  },
  {
    question: "Is mother's presence always required?",
    answer: "Mother's presence is only mandatory for our Program 1 (Kindergarten) to help the child transition into online learning and support their initial developmental activities."
  },
  {
    question: "What are the session durations?",
    answer: "Most sessions are 30 minutes long, optimized for young learners' attention spans. Some advanced courses or science labs may extend slightly but are always kept engaging."
  },
  {
    question: "How do I enroll my child?",
    answer: "Enrolling is simple! Explore our programs, select one that fits your child's age, and click 'Enroll via WhatsApp'. Our counselors will guide you through the registration and fee payment."
  },
  {
    question: "Are there any discounts for group classes?",
    answer: "Our fees are already optimized for group learning dynamics. For multiple children from the same family, please contact our support for sibling scholarship inquiries."
  },
  {
    question: "Do you offer international fee plans?",
    answer: "Yes, we have separate fee structures for local (PKR) and international students to account for administration and currency differences."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 max-w-4xl mx-auto px-6">
      <div className="text-center mb-16">
        <p className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em] mb-4">Common Questions</p>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
          Academy <span className="text-brand-gold">FAQ</span>
        </h2>
        <p className="text-brand-text-muted text-sm md:text-base leading-relaxed">
          Everything you need to know about our unique approach to online education.
        </p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div 
            key={idx}
            className="bento-card bg-brand-navy-light/40 overflow-hidden border-white/5"
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full p-6 flex justify-between items-center text-left hover:bg-white/[0.02] transition-colors"
            >
              <span className="font-bold text-white/80 pr-8">{faq.question}</span>
              <div className="shrink-0 w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center text-brand-gold">
                {openIndex === idx ? <Minus size={16} /> : <Plus size={16} />}
              </div>
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <div className="px-6 pb-6 text-sm leading-relaxed text-brand-text-muted">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
}
