import { motion } from 'framer-motion';
import { Globe, Smartphone, LayoutDashboard, PenTool, GraduationCap, Rocket, Sparkles, Settings, ArrowRight } from 'lucide-react';
import ThirukkuralCard from './ThirukkuralCard';

const Hero = ({ setActivePage }) => {
  const handleNavClick = (e, page) => {
    e.preventDefault();
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const buildItems = [
    { name: 'Websites', icon: Globe },
    { name: 'Apps', icon: Smartphone },
    { name: 'Dashboards', icon: LayoutDashboard },
    { name: 'UI/UX Designs', icon: PenTool },
    { name: 'Student Projects', icon: GraduationCap },
    { name: 'Startup Products', icon: Rocket },
    { name: 'AI Tools', icon: Sparkles },
    { name: 'Automation Solutions', icon: Settings },
  ];

  const floatAnimation = {
    y: [-10, 10, -10],
    transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
  };

  return (
    <section id="home" className="relative min-h-[calc(100vh-88px)] pt-6 md:pt-8 lg:pt-10 pb-[20px] flex items-start justify-center overflow-hidden w-full">
      
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{ background: 'radial-gradient(circle at 15% 18%, rgba(56,189,248,0.10), transparent 28%), radial-gradient(circle at 80% 20%, rgba(124,58,237,0.10), transparent 30%), linear-gradient(135deg, #FFFFFF 0%, #F8FBFF 55%, #EEF6FF 100%)' }} />
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none z-0 opacity-40" style={{ backgroundImage: 'radial-gradient(rgba(107,78,255,0.15) 1px, transparent 1px)', backgroundSize: '28px 28px' }} />

      {/* Main Glass Hero Panel */}
      <motion.div 
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
        style={{
          maxWidth: '1440px',
          width: 'calc(100% - 48px)',
          margin: '0 auto',
          borderRadius: '36px',
          padding: '34px 44px',
          background: 'rgba(255, 255, 255, 0.68)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(148, 163, 184, 0.16)',
          boxShadow: '0 30px 90px rgba(15, 23, 42, 0.08)',
          overflow: 'visible'
        }}
      >
        {/* Soft internal glows */}
        <div className="absolute top-1/2 right-[10%] -translate-y-1/2 w-[400px] h-[400px] bg-cyan-200/30 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-[40%] left-[10%] -translate-y-1/2 w-[350px] h-[350px] bg-blue-200/30 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-violet-200/20 rounded-full blur-[100px] pointer-events-none" />

        <div className="w-full grid lg:grid-cols-2 gap-[48px] items-center relative z-20 mt-0">
        
          {/* LEFT COLUMN - TEXT */}
          <div className="flex flex-col items-start text-left w-full">
            
            {/* Eyebrow Label */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="inline-flex items-center gap-2 px-[14px] py-[6px] rounded-full border border-blue-100 bg-[#F8FAFC]/80 shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-[#2563EB] pulse-dot" />
              <span className="text-[11px] uppercase tracking-[0.12em] font-[600] text-[#2563EB] font-mono">
                PREMIUM DIGITAL SOLUTIONS
              </span>
            </motion.div>
            
            {/* Main Headline */}
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1, delayChildren: 0.2 }
                }
              }}
              className="text-[44px] lg:text-[58px] font-[900] leading-[1.03] tracking-tight text-[#0F172A] mt-4"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              <motion.span variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="block">Build Digital Products</motion.span>
              <motion.span variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="block">That Look <span className="text-[#2563EB]">Premium</span>,</motion.span>
              <motion.span variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="block">Work <span className="text-[#06B6D4]">Smart</span>,</motion.span>
              <motion.span variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }} className="block text-gradient-vetrinex pb-2">And Scale Fast.</motion.span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
              className="text-[17px] text-[#475569] mt-[20px] max-w-[560px] leading-[1.6] font-[500]"
            >
              Vetrinex is a creative digital solutions studio that helps businesses, startups, students, and creators turn ideas into professional digital products.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.7 } }
              }}
              className="flex flex-col sm:flex-row items-center gap-[16px] mt-[24px] w-full sm:w-auto"
            >
              <motion.button 
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
                onClick={(e) => handleNavClick(e, 'contact')}
                className="group w-full sm:w-auto px-[32px] h-[52px] flex items-center justify-center text-white font-[700] text-[15px] rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(37,99,235,0.3)] outline-none border-none cursor-pointer"
                style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)', boxShadow: '0 8px 20px rgba(37,99,235,0.25)' }}
              >
                Start Your Project <ArrowRight size={18} className="ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
              <motion.button 
                variants={{ hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } } }}
                onClick={(e) => handleNavClick(e, 'projects')}
                className="w-full sm:w-auto px-[28px] h-[52px] flex items-center justify-center font-[700] text-[15px] rounded-full transition-all duration-300 outline-none cursor-pointer bg-white/80 border border-slate-200 hover:border-slate-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_rgba(15,23,42,0.06)] text-[#475569] hover:text-[#0F172A]"
              >
                View Our Work
              </motion.button>
            </motion.div>

            {/* Services List */}
            <motion.div 
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
              className="mt-[26px] w-full"
            >
              <div className="flex items-center gap-3 mb-3">
                <p className="text-[11px] uppercase tracking-[0.15em] font-[800] text-[#64748B] m-0">
                  VETRINEX BUILDS
                </p>
              </div>
              
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08, delayChildren: 0.9 } } }}
                className="flex flex-wrap items-center gap-2 max-w-[580px]"
              >
                {buildItems.map((item, index) => (
                  <motion.div 
                    key={item.name}
                    variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}
                  >
                    <motion.button 
                      animate={{ y: [0, -4, 0] }}
                      transition={{ duration: 4.5 + (index * 0.3), repeat: Infinity, ease: "easeInOut", delay: 1 }}
                      className="group flex items-center gap-1.5 px-[14px] py-[8px] bg-white/70 backdrop-blur-sm border border-slate-200/80 rounded-[12px] shadow-[0_2px_6px_rgba(15,23,42,0.03)] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.04] hover:shadow-[0_8px_20px_rgba(6,182,212,0.15)] hover:border-[#06B6D4]/40 hover:bg-white outline-none cursor-pointer"
                    >
                      <item.icon className="w-[14px] h-[14px] text-[#94A3B8] group-hover:text-[#06B6D4] transition-colors" strokeWidth={2.5} />
                      <span className="text-[13px] font-[700] text-[#0F172A] tracking-tight">{item.name}</span>
                    </motion.button>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

          </div>

          {/* RIGHT COLUMN - VISUAL SHOWCASE */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="relative flex flex-col items-center justify-center w-full"
          >
            {/* Top Thirukkural Feature */}
            <ThirukkuralCard />

            {/* Main Floating Dashboard Mockup */}
            <motion.div 
              animate={{ y: [0, -12, 0], rotate: [0, 0.4, 0], scale: [1, 1.015, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              whileHover={{ scale: 1.015 }}
              className="relative z-10 w-full cursor-default"
              style={{
                maxHeight: '460px',
                background: 'rgba(255,255,255,0.72)',
                borderRadius: '32px',
                border: '1px solid rgba(148,163,184,0.18)',
                boxShadow: '0 30px 80px rgba(15,23,42,0.10), 0 0 80px rgba(56,189,248,0.12)',
                overflow: 'hidden',
                objectFit: 'contain'
              }}
            >
              {/* Header */}
              <div className="relative px-6 py-5 border-b border-slate-200/60 flex items-center justify-between bg-white/40">
                <div className="flex items-center gap-3">
                  <div className="w-[38px] h-[38px] rounded-[12px] bg-gradient-to-br from-[#2563EB] to-[#06B6D4] flex items-center justify-center shadow-[0_4px_12px_rgba(37,99,235,0.3)]">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-[15px] font-[900] text-[#0F172A] leading-none tracking-tight mb-1">VETRINEX</h3>
                    <p className="text-[10px] font-[700] text-[#64748B] uppercase tracking-[0.1em] leading-none">Creative Digital Solutions</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-slate-200" />
                  <div className="w-3 h-3 rounded-full bg-slate-200" />
                  <div className="w-3 h-3 rounded-full bg-slate-200" />
                </div>
              </div>

              {/* Dashboard Body */}
              <motion.div 
                initial="hidden"
                animate="visible"
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 1.2 } } }}
                className="relative p-6 pt-6 pb-8"
              >
                <div className="grid grid-cols-2 gap-4 mb-5">
                  <motion.div 
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}
                    whileHover={{ y: -4, transition: { duration: 0.3 } }}
                    className="group p-4 rounded-2xl bg-white shadow-[0_4px_16px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col gap-3 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(37,99,235,0.12)] cursor-default"
                  >
                    <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-[#2563EB] group-hover:shadow-[0_0_12px_rgba(37,99,235,0.4)] transition-shadow duration-300">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>
                    </div>
                    <div>
                      <span className="text-[12px] font-[700] text-[#64748B] block mb-1.5">System Health</span>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden"><motion.div initial={{ width: "0%" }} animate={{ width: "94%" }} transition={{ duration: 1, delay: 1.5, ease: "easeOut" }} className="h-full bg-[#2563EB] rounded-full" /></div>
                    </div>
                  </motion.div>
                  <motion.div 
                    variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}
                    whileHover={{ y: -4, transition: { duration: 0.3 } }}
                    className="group p-4 rounded-2xl bg-white shadow-[0_4px_16px_rgba(15,23,42,0.04)] border border-slate-100 flex flex-col gap-3 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(6,182,212,0.12)] cursor-default"
                  >
                    <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center text-[#06B6D4] group-hover:shadow-[0_0_12px_rgba(6,182,212,0.4)] transition-shadow duration-300">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
                    </div>
                    <div>
                      <span className="text-[12px] font-[700] text-[#64748B] block mb-1.5">Conversion</span>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden"><motion.div initial={{ width: "0%" }} animate={{ width: "85%" }} transition={{ duration: 1, delay: 1.6, ease: "easeOut" }} className="h-full bg-[#06B6D4] rounded-full" /></div>
                    </div>
                  </motion.div>
                </div>

                <motion.div 
                  variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}
                  whileHover={{ y: -4, transition: { duration: 0.3 } }}
                  className="group w-full p-4 rounded-2xl bg-[#0F172A] shadow-xl border border-slate-800 flex items-center justify-between transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(16,185,129,0.15)] cursor-default"
                >
                   <div className="flex flex-col gap-1.5">
                     <span className="text-[10px] text-slate-400 font-mono tracking-wider">STATUS_LOG // VETRINEX_UI</span>
                     <span className="text-[13px] text-[#10b981] font-mono font-[700]">Deploy Successful_</span>
                   </div>
                   <div className="w-3 h-3 rounded-full bg-[#10b981] shadow-[0_0_12px_#10b981] animate-pulse group-hover:shadow-[0_0_20px_#10b981]" />
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Floating Chips */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [-8, 8, -8] }}
              transition={{ opacity: { duration: 0.8, delay: 0.8 }, scale: { duration: 0.8, delay: 0.8 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
              className="absolute top-[80px] md:top-[100px] lg:top-[120px] right-4 md:-right-2 lg:-right-6 z-20 px-[20px] py-[12px] rounded-full bg-white/95 backdrop-blur-xl border border-slate-100 shadow-[0_12px_24px_rgba(15,23,42,0.08)] hidden md:flex items-center gap-2"
            >
              <div className="w-5 h-5 rounded-full bg-[#EEF2FF] flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-[#4F46E5]"></div></div>
              <span className="text-[13px] font-[700] text-[#0F172A]">Web Platforms</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [6, -6, 6] }}
              transition={{ opacity: { duration: 0.8, delay: 1.0 }, scale: { duration: 0.8, delay: 1.0 }, y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 } }}
              className="absolute bottom-20 -left-6 z-20 px-[20px] py-[12px] rounded-full bg-white/95 backdrop-blur-xl border border-slate-100 shadow-[0_12px_24px_rgba(15,23,42,0.08)] flex items-center gap-2"
            >
              <div className="w-5 h-5 rounded-full bg-[#ECFDF5] flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-[#10B981]"></div></div>
              <span className="text-[13px] font-[700] text-[#0F172A]">App Development</span>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1, y: [-5, 5, -5] }}
              transition={{ opacity: { duration: 0.8, delay: 1.2 }, scale: { duration: 0.8, delay: 1.2 }, y: { duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1.0 } }}
              className="absolute -bottom-4 right-10 z-20 px-[20px] py-[12px] rounded-full bg-white/95 backdrop-blur-xl border border-slate-100 shadow-[0_12px_24px_rgba(15,23,42,0.08)] flex items-center gap-2"
            >
              <div className="w-5 h-5 rounded-full bg-[#ECFEFF] flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]"></div></div>
              <span className="text-[13px] font-[700] text-[#0F172A]">AI Automation</span>
            </motion.div>

          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
