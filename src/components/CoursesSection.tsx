
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Course, ISLAMIC_COURSES, BASIC_COURSES, SCIENCE_COURSES } from '../types';
import { Clock, Users, ArrowUpRight } from 'lucide-react';

const ALL_COURSES = [
  { ...BASIC_COURSES[0], badge: 'orange' },
  { ...ISLAMIC_COURSES[1], badge: 'emerald' },
  { ...ISLAMIC_COURSES[0], badge: 'emerald', className: 'bg-emerald-50 border-emerald-100 text-emerald-900' },
  { ...SCIENCE_COURSES[0], badge: 'blue', className: 'bg-blue-50 border-blue-100 text-blue-900', showProgress: true },
  { ...ISLAMIC_COURSES[3], badge: 'indigo', className: 'md:col-span-2 bg-brand-indigo text-white border-transparent', isFeatured: true },
  { ...BASIC_COURSES[1], badge: 'emerald' },
  { ...SCIENCE_COURSES[1], badge: 'slate', className: 'bg-slate-50 border-slate-200', isScience: true },
  { ...ISLAMIC_COURSES[2], badge: 'emerald', className: 'bg-emerald-900 text-white border-transparent' },
];


export default function CoursesSection({ onEnrollClick }: { onEnrollClick: (courseName: string) => void }) {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  return (
    <section id="courses" className="py-20 max-w-7xl mx-auto px-6">
      <div className="mb-16">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
          <div className="max-w-2xl">
            <p className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em] mb-4">Academic Catalog</p>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6">Our <span className="text-brand-gold">Curriculum</span></h2>
            <p className="text-brand-text-muted text-lg leading-relaxed">
              Explore our diverse range of educational programs designed to nurture both academic excellence and spiritual growth.
            </p>
          </div>
        </div>
      </div>

      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {ALL_COURSES.map((course) => (
            <CourseCard 
              key={course.id}
              course={course as Course} 
              className={(course as any).className || 'bg-brand-navy-light border-white/5 text-white'} 
              badge={(course as any).badge} 
              isFeatured={(course as any).isFeatured}
              isScience={(course as any).isScience || course.category === 'Science'}
              showProgress={(course as any).showProgress}
              onClick={() => setSelectedCourse(course as Course)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {selectedCourse && (
          <CourseModal 
            course={selectedCourse} 
            onClose={() => setSelectedCourse(null)} 
            onEnroll={() => {
              onEnrollClick(selectedCourse.title);
              setSelectedCourse(null);
            }}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

interface CourseCardProps {
  key?: string | number;
  course: Course;
  className?: string;
  badge?: string;
  isFeatured?: boolean;
  isScience?: boolean;
  showProgress?: boolean;
  onClick?: () => void;
}

function CourseCard({ course, className, isFeatured, isScience, showProgress, onClick }: CourseCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, y: -8 }}
      viewport={{ once: true }}
      onClick={onClick}
      className={`bento-card group relative overflow-hidden flex flex-col cursor-pointer ${className} ${isFeatured ? 'md:col-span-2 min-h-[400px]' : ''} hover:shadow-[0_20px_40px_-15px_rgba(197,160,89,0.2)] transition-all duration-300`}
    >
      {/* Background Image Overlay for Islamic and Basic Courses */}
      {(course.category === 'Islamic' || course.category === 'Basic') && (
        <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
           <img 
             src={course.image} 
             alt="" 
             className="w-full h-full object-cover"
             referrerPolicy="no-referrer"
           />
        </div>
      )}

      {/* Course Image Header */}
      <div className={`relative overflow-hidden ${isFeatured ? 'h-64' : 'h-40'}`}>
        <img 
          src={course.image} 
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-light via-brand-navy-light/40 to-transparent" />
        <div className="absolute top-4 left-4">
           <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-brand-gold text-brand-navy`}>
            Ages {course.studentAge}
           </span>
        </div>
        {course.category === 'Basic' && course.number === 1 && (
           <div className="absolute bottom-4 left-4">
              <span className="text-[10px] font-bold uppercase bg-brand-gold text-brand-navy px-3 py-1 rounded-full text-center">
                Mother's Required
              </span>
           </div>
        )}
      </div>

      <div className="p-8 flex flex-col flex-grow relative z-10">
        <h3 className={`text-2xl font-bold mb-4 ${isFeatured ? 'text-4xl text-brand-gold italic' : 'text-white'}`}>
          {course.title}
        </h3>
        
        <p className={`text-sm leading-relaxed mb-6 ${isFeatured ? 'text-brand-text-muted text-lg' : 'text-brand-text-muted'}`}>
          {course.purpose}
        </p>

        {isScience && course.biologyTopics && (
           <div className="grid grid-cols-3 gap-2 mb-6">
             <div className="text-[10px] py-1 bg-white/5 rounded-lg text-center font-bold text-brand-gold">Bio</div>
             <div className="text-[10px] py-1 bg-white/5 rounded-lg text-center font-bold text-brand-gold">Phy</div>
             <div className="text-[10px] py-1 bg-white/5 rounded-lg text-center font-bold text-brand-gold">Chem</div>
           </div>
        )}

        {showProgress && (
           <div className="mt-4 flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
             <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
               <div className="bg-brand-gold h-full w-2/3 shadow-[0_0_8px_rgba(197,160,89,0.5)]"></div>
             </div>
             <span className="text-[10px] font-black text-brand-gold whitespace-nowrap">2YR TRACK</span>
           </div>
        )}

        <div className={`mt-auto pt-6 border-t border-white/5 flex flex-wrap gap-4 items-center justify-between`}>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-brand-text-muted">
              <Users size={14} className="text-brand-gold" />
              <span className="text-[10px] font-bold uppercase tracking-tight">{course.classSize}</span>
            </div>
            <div className="flex items-center gap-1.5 text-brand-text-muted">
              <Clock size={14} className="text-brand-gold" />
              <span className="text-[10px] font-bold uppercase tracking-tight">{course.classDuration}</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm font-bold text-white">{course.schedule[0].fee}</p>
            <p className="text-[10px] font-medium text-brand-gold">Int'l: {course.schedule[0].foreignFee}</p>
          </div>
        </div>
      </div>

      <span className="absolute right-4 bottom-4 text-6xl font-black italic opacity-5 pointer-events-none select-none text-brand-gold">
        {course.number}
      </span>
    </motion.div>
  );
}

function CourseModal({ course, onClose, onEnroll }: { course: Course | null, onClose: () => void, onEnroll: () => void }) {
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-brand-navy/90 backdrop-blur-sm" 
        onClick={onClose}
      />
      <motion.div 
        layoutId={`course-${course.id}`}
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="bg-brand-navy-light w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] border border-white/5 shadow-2xl relative z-20 flex flex-col no-scrollbar"
      >
        <div className="absolute inset-0 z-0 opacity-[0.02] pointer-events-none">
          <img 
            src={course.image} 
            alt="" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors z-50 p-2 bg-brand-navy-light/80 rounded-full backdrop-blur-md"
        >
          <ArrowUpRight size={24} className="rotate-45" />
        </button>

        <div className="p-8 md:p-16">
          <div className="mb-12">
            <span className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em] mb-4 block">
              Program Number {course.number} • {course.studentAge}
            </span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold text-white mb-6 leading-tight">
              {course.title}
            </h2>
            <p className="text-xl text-brand-text-muted leading-relaxed max-w-2xl">
              {course.purpose}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-12">
              <div>
                <h4 className="text-brand-gold text-[10px] font-black uppercase tracking-widest mb-6 border-b border-white/5 pb-2">Full Curriculum Detail</h4>
                <div className="space-y-6">
                  {course.subjects.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                       {course.subjects.map((s, i) => (
                         <span key={i} className="px-4 py-2 bg-white/5 border border-white/5 rounded-xl text-xs text-white/80 font-medium">
                           {s}
                         </span>
                       ))}
                    </div>
                  ) : (
                    <div className="space-y-8">
                       {course.topics && (
                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3">
                           {course.topics.map((t, i) => (
                             <div key={i} className="flex items-center gap-3 text-sm text-white/60 group">
                               <div className="w-1.5 h-1.5 rounded-full bg-brand-gold/40 group-hover:bg-brand-gold transition-colors" />
                               {t}
                             </div>
                           ))}
                         </div>
                       )}
                       {course.biologyTopics && (
                         <div className="grid gap-8">
                            <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                               <p className="text-[10px] font-black uppercase text-brand-gold mb-4 tracking-widest">Biology Syllabus</p>
                               <div className="flex flex-wrap gap-2">
                                 {course.biologyTopics.map((t, i) => <span key={i} className="px-3 py-1.5 bg-white/5 rounded-lg text-xs text-white/70">{t}</span>)}
                               </div>
                            </div>
                            <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                               <p className="text-[10px] font-black uppercase text-brand-gold mb-4 tracking-widest">Chemistry Syllabus</p>
                               <div className="flex flex-wrap gap-2">
                                 {course.chemistryTopics?.map((t, i) => <span key={i} className="px-3 py-1.5 bg-white/5 rounded-lg text-xs text-white/70">{t}</span>)}
                               </div>
                            </div>
                            <div className="bg-white/[0.02] p-6 rounded-2xl border border-white/5">
                               <p className="text-[10px] font-black uppercase text-brand-gold mb-4 tracking-widest">Physics Syllabus</p>
                               <div className="flex flex-wrap gap-2">
                                 {course.physicsTopics?.map((t, i) => <span key={i} className="px-3 py-1.5 bg-white/5 rounded-lg text-xs text-white/70">{t}</span>)}
                               </div>
                            </div>
                         </div>
                       )}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <h4 className="text-brand-gold text-[10px] font-black uppercase tracking-widest mb-6 border-b border-white/5 pb-2">Academic Logistics</h4>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-black uppercase text-white/20 mb-3 tracking-widest">Batch Dynamic</p>
                      <p className="text-base font-bold text-white flex items-center gap-2">
                        <Users size={16} className="text-brand-gold" /> {course.classSize}
                      </p>
                    </div>
                    <div className="bg-white/5 p-6 rounded-2xl border border-white/5">
                      <p className="text-[10px] font-black uppercase text-white/20 mb-3 tracking-widest">Live Session</p>
                      <p className="text-base font-bold text-white flex items-center gap-2">
                        <Clock size={16} className="text-brand-gold" /> {course.classDuration}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <p className="text-[10px] font-black uppercase text-white/20 tracking-widest">Available Tracks & Fees</p>
                    {course.schedule.map((sch, i) => (
                      <div key={i} className="bg-white/5 p-6 rounded-3xl border border-white/5 flex justify-between items-center group hover:bg-white/[0.08] transition-colors">
                        <div>
                          <p className="text-base font-bold text-white mb-1">{sch.days}</p>
                          <p className="text-[10px] font-black text-brand-gold uppercase tracking-tighter">{sch.sessions} Sessions / Mo</p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-black text-brand-gold">{sch.fee}</p>
                          <p className="text-[10px] font-bold text-white/40">International: {sch.foreignFee}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                    <button 
                      onClick={onEnroll}
                      className="w-full gold-gradient text-brand-navy p-6 rounded-3xl font-black uppercase tracking-widest text-center block shadow-2xl shadow-brand-gold/20 hover:scale-[1.01] transition-transform"
                    >
                      Fill Enrollment Form
                    </button>
                    <a 
                      href="https://wa.me/923440800880"
                      target="_blank"
                      rel="noreferrer"
                      className="w-full bg-emerald-900/40 text-emerald-400 border border-emerald-500/20 p-6 rounded-3xl font-black uppercase tracking-widest text-center block hover:bg-emerald-900/60 transition-colors"
                    >
                      WhatsApp Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

