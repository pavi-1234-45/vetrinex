import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Services from './components/Services';
import Process from './components/Process';
import Projects from './components/Projects';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  const [splashDone, setSplashDone] = useState(false);
  const [activePage, setActivePage] = useState('home');

  const renderActivePage = () => {
    switch(activePage) {
      case 'home':
        return (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.985 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="min-h-[calc(100vh-88px)]"
          >
            <Hero setActivePage={setActivePage} />
            <TrustStrip />
          </motion.div>
        );
      case 'services':
        return (
          <motion.div
            key="services"
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.985 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="min-h-[calc(100vh-88px)]"
          >
            <Services />
          </motion.div>
        );
      case 'process':
        return (
          <motion.div
            key="process"
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.985 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="min-h-[calc(100vh-88px)]"
          >
            <Process />
          </motion.div>
        );
      case 'projects':
        return (
          <motion.div
            key="projects"
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.985 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="min-h-[calc(100vh-88px)]"
          >
            <Projects setActivePage={setActivePage} />
          </motion.div>
        );
      case 'about':
        return (
          <motion.div
            key="about"
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.985 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="min-h-[calc(100vh-88px)]"
          >
            <WhyChooseUs />
            <About />
            <Testimonials />
          </motion.div>
        );
      case 'contact':
        return (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 26, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.985 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="min-h-[calc(100vh-88px)]"
          >
            <Contact />
            <FinalCTA setActivePage={setActivePage} />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <AnimatePresence>
        {!splashDone && (
          <SplashScreen onComplete={() => setSplashDone(true)} />
        )}
      </AnimatePresence>

      {splashDone && (
        <div className="min-h-screen bg-transparent text-slate-50 font-sans relative">
          {/* Global Background Layer */}
          <div className="fixed inset-0 z-[-1] global-bg-gradient"></div>
          <div className="fixed inset-0 z-[-1] global-grid opacity-60 pointer-events-none"></div>
          
          {/* Animated subtle background blobs */}
          <motion.div 
            className="fixed top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-blue-400/5 rounded-full blur-[100px] pointer-events-none z-[-1]"
            animate={{ scale: [1, 1.1, 1], x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-cyan-400/5 rounded-full blur-[120px] pointer-events-none z-[-1]"
            animate={{ scale: [1, 1.2, 1], x: [0, -40, 0], y: [0, -40, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />

          <Navbar activePage={activePage} setActivePage={setActivePage} />
          
          <main className="pt-[72px]">
            <AnimatePresence mode="wait">
              {renderActivePage()}
            </AnimatePresence>
          </main>
          
          <Footer setActivePage={setActivePage} />
        </div>
      )}
    </>
  );
}

export default App;
