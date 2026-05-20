/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhatIsAsas from './components/WhatIsAsas';
import CoursesSection from './components/CoursesSection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import EnrollmentForm from './components/EnrollmentForm';
import ChatWidget from './components/ChatWidget';

export default function App() {
  const [isEnrollOpen, setIsEnrollOpen] = useState(false);
  const [preselectedCourse, setPreselectedCourse] = useState<string>('');

  const openEnrollment = (courseName?: string) => {
    if (courseName) setPreselectedCourse(courseName);
    setIsEnrollOpen(true);
  };

  return (
    <div className="min-h-screen selection:bg-brand-gold selection:text-white">
      <Navbar />
      <main>
        <Hero onEnrollClick={() => openEnrollment()} />
        <WhatIsAsas />
        <CoursesSection onEnrollClick={(name) => openEnrollment(name)} />
        <FAQ />
      </main>
      <Footer />
      
      <ChatWidget />
      
      <EnrollmentForm 
        isOpen={isEnrollOpen} 
        onClose={() => {
          setIsEnrollOpen(false);
          setPreselectedCourse('');
        }}
        preselectedCourse={preselectedCourse}
      />
    </div>
  );
}
