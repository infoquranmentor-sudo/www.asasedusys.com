
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, Phone, Mail, Globe, BookOpen, CheckCircle, Download } from 'lucide-react';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

interface EnrollmentFormProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCourse?: string;
}

const COURSES = [
  'Kindergarten (Ages 4-6)',
  'Foundation of Language & Maths (Ages 7-12)',
  'Foundation of Islam (Ages 7-12)',
  'Guiding Heart (Ages 13-19)',
  'Tafseer-ul-Quran (Ages 20+)',
  'Primary Science (Ages 7-12)',
  'Secondary Science (Ages 13-19)',
  'Comprehensive Science (2YR TRACK)'
];

export default function EnrollmentForm({ isOpen, onClose, preselectedCourse }: EnrollmentFormProps) {
  const [formData, setFormData] = useState({
    studentName: '',
    fatherName: '',
    country: '',
    contactNumber: '',
    email: '',
    course: preselectedCourse || '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generatePDF = () => {
    const doc = new jsPDF();
    
    // Add Header
    doc.setFillColor(10, 25, 41); // Brand Navy
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(197, 160, 89); // Brand Gold
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.text('ASAS EDUCATIONAL SYSTEM', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(255, 255, 255);
    doc.text('Official Enrollment Application', 105, 30, { align: 'center' });

    // Add Content
    doc.setTextColor(33, 33, 33);
    doc.setFontSize(16);
    doc.text('Student Enrollment Details', 20, 60);

    const tableData = [
      ['Student Name', formData.studentName],
      ['Father Name', formData.fatherName],
      ['Country', formData.country],
      ['Contact Number', formData.contactNumber],
      ['Email Address', formData.email],
      ['Selected Course', formData.course],
      ['Submission Date', new Date().toLocaleDateString()],
    ];

    autoTable(doc, {
      startY: 70,
      head: [['Field', 'Information']],
      body: tableData,
      theme: 'grid',
      headStyles: { fillColor: [197, 160, 89], textColor: [255, 255, 255] },
      styles: { fontSize: 11, cellPadding: 5 },
    });

    // Footer
    const finalY = (doc as any).lastAutoTable.finalY + 20;
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text('This is a computer-generated enrollment document.', 105, finalY, { align: 'center' });
    doc.text('Contact: info@asasedusys.com | WhatsApp: +92 344 0800880', 105, finalY + 7, { align: 'center' });

    return doc;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);

    try {
      // 1. Generate PDF
      const doc = generatePDF();
      
      // 2. Prepare Email Body
      const subject = encodeURIComponent(`Enrollment Application - ${formData.studentName}`);
      const body = encodeURIComponent(
        `Assalamu Alaikum,\n\n` +
        `New Enrollment Application Received:\n\n` +
        `Student Name: ${formData.studentName}\n` +
        `Father Name: ${formData.fatherName}\n` +
        `Country: ${formData.country}\n` +
        `Contact: ${formData.contactNumber}\n` +
        `Email: ${formData.email}\n` +
        `Course: ${formData.course}\n\n` +
        `I have attached the enrollment application PDF to this email.\n\n` +
        `Regards,\n${formData.studentName}`
      );

      // 3. Send to Backend
      const response = await fetch('/api/enroll', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          pdfBase64: doc.output('datauristring'),
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Server submission failed');
      }

      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        // Reset form
        setFormData({
          studentName: '',
          fatherName: '',
          country: '',
          contactNumber: '',
          email: '',
          course: '',
        });
      }, 3000);
    } catch (error: any) {
      console.error('Enrollment error:', error);
      // Fallback to mailto if backend is not configured or fails
      alert(error.message || 'Automatic email submission failed. We will open your email client instead. Please attach the downloaded PDF and send it.');
      
      const subject = encodeURIComponent(`Enrollment Application - ${formData.studentName}`);
      const body = encodeURIComponent(
        `Assalamu Alaikum,\n\n` +
        `New Enrollment Application Received:\n\n` +
        `Student Name: ${formData.studentName}\n` +
        `Father Name: ${formData.fatherName}\n` +
        `Country: ${formData.country}\n` +
        `Contact: ${formData.contactNumber}\n` +
        `Email: ${formData.email}\n` +
        `Course: ${formData.course}\n\n` +
        `I have attached the enrollment application PDF to this email.\n\n` +
        `Regards,\n${formData.studentName}`
      );
      window.location.href = `mailto:info@asasedusys.com?subject=${subject}&body=${body}`;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-brand-navy/95 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-brand-navy-light rounded-[2.5rem] border border-white/5 shadow-2xl overflow-hidden"
          >
            {/* Header Decorations */}
            <div className="absolute top-0 left-0 w-full h-1 gold-gradient opacity-50" />
            
            <div className="p-8 md:p-12">
              <button
                onClick={onClose}
                className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors p-2 bg-white/5 rounded-full"
              >
                <X size={20} />
              </button>

              {isSuccess ? (
                <div className="py-12 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-20 h-20 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle className="text-brand-gold" size={40} />
                  </motion.div>
                  <h3 className="text-3xl font-serif font-bold text-white mb-4">Application Ready!</h3>
                  <p className="text-brand-text-muted mb-8 max-w-sm mx-auto">
                    We've generated your enrollment PDF and opened your email client. Please attach the downloaded file and click send.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-10">
                    <p className="text-brand-gold text-[10px] font-black uppercase tracking-[0.4em] mb-3">Join Our Community</p>
                    <h2 className="text-3xl md:text-4xl font-serif font-bold text-white">Enrollment <span className="text-brand-gold">Form</span></h2>
                    <p className="text-brand-text-muted mt-2">Fill in your details to begin your educational journey.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Student Name</label>
                        <div className="relative">
                          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                          <input
                            required
                            type="text"
                            name="studentName"
                            value={formData.studentName}
                            onChange={handleChange}
                            placeholder="Full Name"
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-12 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Father's Name</label>
                        <div className="relative">
                          <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                          <input
                            required
                            type="text"
                            name="fatherName"
                            value={formData.fatherName}
                            onChange={handleChange}
                            placeholder="Full Name"
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-12 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Country</label>
                        <div className="relative">
                          <Globe size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                          <input
                            required
                            type="text"
                            name="country"
                            value={formData.country}
                            onChange={handleChange}
                            placeholder="Your Country"
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-12 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all"
                          />
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Contact Number</label>
                        <div className="relative">
                          <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                          <input
                            required
                            type="tel"
                            name="contactNumber"
                            value={formData.contactNumber}
                            onChange={handleChange}
                            placeholder="+123 456 7890"
                            className="w-full bg-white/5 border border-white/5 rounded-2xl px-12 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                        <input
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          className="w-full bg-white/5 border border-white/5 rounded-2xl px-12 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-black uppercase tracking-widest text-white/40 ml-1">Desired Course</label>
                      <div className="relative">
                        <BookOpen size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                        <select
                          required
                          name="course"
                          value={formData.course}
                          onChange={handleChange}
                          className="w-full bg-white/5 border border-white/5 rounded-2xl px-12 py-4 text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand-gold/20 transition-all appearance-none cursor-pointer"
                        >
                          <option value="" disabled className="bg-brand-navy">Select a Course</option>
                          {COURSES.map(c => (
                            <option key={c} value={c} className="bg-brand-navy">{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <button
                      disabled={isSubmitting}
                      type="submit"
                      className="w-full gold-gradient text-brand-navy py-5 rounded-2xl font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:scale-[1.02] transition-all disabled:opacity-50 disabled:hover:scale-100 shadow-xl shadow-brand-gold/10"
                    >
                      {isSubmitting ? (
                        "Processing..."
                      ) : (
                        <>
                          Submit & Generate PDF <Download size={18} />
                        </>
                      )}
                    </button>

                    <p className="text-center text-[10px] text-white/20 uppercase tracking-widest leading-relaxed">
                      By submitting, your enrollment data will be prepared as a PDF and emailed to <span className="text-brand-gold/40">info@asasedusys.com</span>
                    </p>
                  </form>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
