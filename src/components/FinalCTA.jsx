import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

const FinalCTA = ({ setActivePage }) => {
  const handleNavClick = (e, page) => {
    e.preventDefault();
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="py-14 md:py-16 bg-transparent relative overflow-hidden scroll-mt-24">
      {/* Dynamic Background Glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none animate-blob-slow" />
      
      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10 text-center">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#0F172A] tracking-tight mb-8 leading-[1.1]">
            Your idea deserves a premium digital experience.
          </motion.h2>
          
          <motion.p variants={fadeUp} className="text-xl md:text-2xl text-[#475569] font-medium mb-12 max-w-3xl mx-auto leading-relaxed">
            Partner with VETRINEX. We'll turn your vision into a world-class digital product — on time, on budget, beyond expectation.
          </motion.p>

          <motion.button 
            variants={fadeUp}
            onClick={(e) => handleNavClick(e, 'contact')}
            className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-[0_8px_30px_rgba(59,130,246,0.25)] hover:shadow-[0_12px_40px_rgba(79,70,229,0.35)] hover:-translate-y-1 cursor-pointer border-none outline-none"
          >
            Start With VETRINEX
            <ArrowRight size={20} />
          </motion.button>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mt-12 text-sm font-semibold text-[#64748B]">
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-blue-600" />
              <span>Free consultation</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-blue-600" />
              <span>Clear pricing</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 size={18} className="text-blue-600" />
              <span>On-time delivery</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FinalCTA;
