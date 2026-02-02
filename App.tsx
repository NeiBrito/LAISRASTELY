
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Courses from './components/Courses';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-offwhite font-sans selection:bg-gold-200 selection:text-chocolate-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Courses />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;
