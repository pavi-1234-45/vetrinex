import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Hexagon } from 'lucide-react';

const Navbar = ({ activePage, setActivePage }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: 'home' },
    { name: 'Services', href: 'services' },
    { name: 'Process', href: 'process' },
    { name: 'Projects', href: 'projects' },
    { name: 'About', href: 'about' },
    { name: 'Contact', href: 'contact' },
  ];

  const handleNavClick = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "instant" });
    setMobileMenuOpen(false);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.4 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: -15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  const ctaVariants = {
    hidden: { opacity: 0, scale: 0.8, boxShadow: "0 8px 20px rgba(37,99,235,0.25)" },
    visible: { 
      opacity: 1, 
      scale: 1, 
      boxShadow: ["0 8px 20px rgba(37,99,235,0.25)", "0 8px 35px rgba(37,99,235,0.45)", "0 8px 20px rgba(37,99,235,0.25)"],
      transition: { 
        duration: 0.5, delay: 0.9, ease: [0.16, 1, 0.3, 1],
        boxShadow: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1.4 }
      } 
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed w-full z-50 transition-all duration-500 h-[80px] flex items-center ${
          scrolled ? 'border-b border-[var(--color-brand-border)]' : 'border-b border-transparent'
        }`}
        style={{
          background: 'rgba(255, 255, 255, 0.85)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)'
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 w-full flex items-center justify-between">
          
          {/* Logo */}
          <motion.button 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            onClick={() => handleNavClick('home')} 
            className="flex items-center group cursor-pointer border-none bg-transparent outline-none"
          >
            {/* Premium Circular Logo Badge (no white box) */}
            <div 
              className="relative flex items-center justify-center w-[64px] h-[64px] rounded-full transition-transform duration-300 group-hover:scale-[1.05]"
              style={{
                background: 'radial-gradient(circle at 35% 35%, #2563EB 0%, #1D4ED8 40%, #0F172A 100%)',
                boxShadow: '0 8px 18px rgba(30, 58, 138, 0.35), inset 0 2px 4px rgba(255, 255, 255, 0.3), inset 0 -3px 6px rgba(0, 0, 0, 0.4)',
                border: '1px solid rgba(255, 255, 255, 0.2)'
              }}
            >
              {/* Glossy top highlight */}
              <div className="absolute top-0 left-[15%] w-[70%] h-[35%] bg-white/20 rounded-full blur-[1px]" />
              
              {/* Inner Soft Glow */}
              <motion.div 
                className="absolute inset-0 bg-cyan-400/20 rounded-full blur-[8px]" 
                animate={{ scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* The Logo Image */}
              <img 
                src="https://www.image2url.com/r2/default/images/1781941122628-e3ebfd90-d2a9-4569-9bbc-6a4bb173b0b9.png" 
                alt="VETRINEX Logo" 
                className="w-[42px] h-[42px] object-contain relative z-10"
                style={{ 
                  filter: 'contrast(1.25) brightness(1.1) drop-shadow(0 2px 6px rgba(0,0,0,0.4))' 
                }}
              />
            </div>
            <span 
              className="ml-[16px] text-[#020617]"
              style={{ fontWeight: 900, fontSize: '28px', letterSpacing: '0.01em' }}
            >
              VETRINEX
            </span>
          </motion.button>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <motion.div 
              className="flex items-center gap-8"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              {navLinks.map((item) => {
                const isActive = activePage === item.href;
                return (
                  <motion.button 
                    key={item.name} 
                    variants={itemVariants}
                    onClick={() => handleNavClick(item.href)}
                    className="relative group cursor-pointer border-none bg-transparent outline-none transition-all duration-300 hover:-translate-y-0.5"
                    style={{ 
                      fontWeight: 800, 
                      fontSize: '13px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em', 
                      color: isActive ? '#0F172A' : '#475569' 
                    }}
                  >
                    <span className="group-hover:text-[#2563EB] transition-colors">{item.name}</span>
                    <span className={`absolute -bottom-1.5 left-0 h-[2.5px] rounded-full bg-[#2563EB] transition-all duration-300 ${isActive ? 'w-full shadow-[0_0_10px_rgba(37,99,235,0.6)]' : 'w-0 group-hover:w-full group-hover:shadow-[0_0_8px_rgba(37,99,235,0.4)]'}`} />
                  </motion.button>
                );
              })}
            </motion.div>

            <motion.button 
              variants={ctaVariants}
              initial="hidden"
              animate="visible"
              onClick={() => handleNavClick('contact')}
              className="px-[24px] py-[12px] text-white rounded-full transition-all duration-300 cursor-pointer border-none outline-none vetrinex-button-glow hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(37,99,235,0.25)]"
              style={{ 
                background: 'var(--color-brand-primary)',
                fontWeight: 600,
                fontSize: '14px'
              }}
            >
              Start Project
            </motion.button>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden z-50 text-[#F8FAFC] p-2 outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} className="text-[#0F172A]" /> : <Menu size={24} className="text-[#0F172A]" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 bg-white/95 backdrop-blur-xl flex flex-col pt-32 px-8 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => {
                const isActive = activePage === link.href;
                return (
                  <button 
                    key={link.name} 
                    onClick={() => handleNavClick(link.href)}
                    className={`text-2xl font-semibold hover:text-[#2563EB] transition-colors text-left border-none bg-transparent outline-none ${isActive ? 'text-[#2563EB]' : 'text-[#0F172A]'}`}
                  >
                    {link.name}
                  </button>
                );
              })}
              <div className="h-px w-full bg-slate-200 my-4" />
              <button 
                onClick={() => handleNavClick('contact')}
                className="inline-flex justify-center px-6 py-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] text-white text-lg font-extrabold rounded-2xl hover:opacity-90 transition-opacity shadow-[0_8px_20px_rgba(37,99,235,0.2)] border-none outline-none"
              >
                Start a Project
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
