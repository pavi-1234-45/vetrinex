import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Code2, HeartHandshake } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      title: "Premium Design Quality",
      description: "Every pixel is crafted with intention. We focus on modern aesthetics, beautiful typography, and smooth micro-interactions that make your brand stand out.",
      icon: <ShieldCheck size={32} strokeWidth={2} />,
      badge: "Pixel-perfect UI",
      color: "from-blue-500 via-cyan-400 to-cyan-300",
      glowColor: "rgba(56,189,248,0.2)"
    },
    {
      title: "Clean & Scalable Development",
      description: "We don't use messy templates. We write clean, robust code on modern architectures (React, Next.js) ensuring your product scales without friction.",
      icon: <Code2 size={32} strokeWidth={2} />,
      badge: "Modern Stack",
      color: "from-indigo-500 via-blue-500 to-cyan-400",
      glowColor: "rgba(99,102,241,0.2)"
    },
    {
      title: "Problem-Solving Mindset",
      description: "We approach projects as partners, not just executors. We identify core business challenges and engineer precise digital solutions to overcome them.",
      icon: <Zap size={32} strokeWidth={2} />,
      badge: "Strategy First",
      color: "from-violet-500 via-fuchsia-500 to-pink-400",
      glowColor: "rgba(139,92,246,0.2)"
    },
    {
      title: "Reliable Delivery & Support",
      description: "No missed deadlines. No ghosting. We provide transparent communication, timely delivery, and long-term support to keep your product thriving.",
      icon: <HeartHandshake size={32} strokeWidth={2} />,
      badge: "On-time Support",
      color: "from-cyan-500 via-teal-400 to-emerald-400",
      glowColor: "rgba(45,212,191,0.2)"
    }
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.10 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 28, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const iconVariants = {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <section 
      className="min-h-[calc(100vh-88px)] pt-14 md:pt-16 lg:pt-18 pb-16 px-6 relative overflow-hidden flex items-start w-full"
    >
      {/* Premium Background */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(circle at 18% 20%, rgba(56,189,248,0.12), transparent 30%),
            radial-gradient(circle at 82% 25%, rgba(124,58,237,0.10), transparent 32%),
            linear-gradient(135deg, #FFFFFF 0%, #F8FBFF 55%, #EEF6FF 100%)
          `
        }}
      />
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.35]" style={{ backgroundImage: 'radial-gradient(rgba(107,78,255,0.15) 1px, transparent 1px)', backgroundSize: '24px 24px' }} />

      {/* Decorative Glass Orb */}
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-200/20 rounded-full blur-[120px] pointer-events-none z-0"
        animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="max-w-[1280px] w-full mx-auto relative z-10 flex flex-col items-center">
        
        {/* Top Header Area */}
        <div className="text-center mb-[48px] max-w-[760px] flex flex-col items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md border border-slate-200/60 shadow-[0_4px_12px_rgba(15,23,42,0.04)] mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.6)] animate-pulse" />
            <span className="text-[12px] font-[800] text-[#0F172A] tracking-[0.15em] uppercase">
              WHY VETRINEX
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="text-[40px] md:text-[50px] lg:text-[58px] font-[900] text-[#0F172A] tracking-tight leading-[1.05] mb-5"
          >
            Why Clients Choose VETRINEX
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="text-[16px] md:text-[18px] text-[#475569] font-[500] leading-[1.6] mb-8"
          >
            We don’t just deliver screens. We deliver solutions that look professional, work smoothly, and help your brand grow.
          </motion.p>

          {/* Trust Stats Row */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-wrap items-center justify-center gap-3 w-full"
          >
            {['Premium UI Quality', 'Modern Tech Stack', 'Fast Delivery', 'Client-Focused Work'].map((stat, i) => (
              <motion.div 
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 15 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
                }}
                className="px-4 py-2.5 bg-white/80 backdrop-blur-md rounded-full border border-slate-200/60 shadow-[0_4px_12px_rgba(15,23,42,0.03)] hover:-translate-y-1 hover:shadow-md transition-all duration-300 cursor-default flex items-center gap-2.5"
              >
                <div className="w-2 h-2 rounded-full bg-cyan-500" />
                <span className="text-[13px] font-[800] text-[#0F172A] tracking-tight">{stat}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Cards Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-8 w-full"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              variants={fadeUp}
              className="h-full"
            >
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 5 + (index % 2), repeat: Infinity, ease: "easeInOut", delay: 1 }}
                whileHover={{ y: -6, scale: 1.015 }}
                className="relative group overflow-hidden cursor-default transition-all duration-400 ease-out h-full"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.88), rgba(240,249,255,0.72))',
                  backdropFilter: 'blur(18px)',
                  WebkitBackdropFilter: 'blur(18px)',
                  border: '1px solid rgba(148, 163, 184, 0.18)',
                  boxShadow: '0 26px 70px rgba(15, 23, 42, 0.08), inset 0 1px 0 rgba(255,255,255,0.70)',
                  borderRadius: '32px',
                  padding: '34px',
                }}
              >
              {/* Inner subtle glow */}
              <div 
                className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: `radial-gradient(circle at 50% 0%, ${feature.glowColor}, transparent 70%)` }}
              />

              {/* Top accent line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[40%] h-[2px] bg-gradient-to-r from-transparent via-blue-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="relative z-10 flex flex-col h-full">
                
                {/* Icon Badge */}
                <motion.div 
                  variants={iconVariants}
                  className={`w-[76px] h-[76px] rounded-[24px] flex items-center justify-center text-white mb-6 bg-gradient-to-br ${feature.color} shadow-[0_8px_24px_rgba(15,23,42,0.12)] group-hover:shadow-[0_12px_30px_rgba(56,189,248,0.3)] transition-all duration-400`}
                >
                  <motion.div 
                    animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                    className="group-hover:scale-105 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-400"
                  >
                    {feature.icon}
                  </motion.div>
                </motion.div>

                {/* Content */}
                <h3 className="text-[24px] md:text-[28px] font-[900] text-[#0F172A] mb-3 leading-tight tracking-tight">
                  {feature.title}
                </h3>
                <p className="text-[16px] md:text-[17px] text-[#475569] leading-[1.65] font-[500] mb-8 flex-grow">
                  {feature.description}
                </p>

                {/* Bottom Trust Badge */}
                <div className="mt-auto">
                  <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50/80 border border-blue-100/50 group-hover:bg-blue-100/60 transition-colors duration-300">
                    <span className="text-[13px] font-[800] text-[#0F172A] tracking-[0.02em]">
                      {feature.badge}
                    </span>
                  </div>
                </div>

              </div>
              
              {/* Hover Border Effect */}
              <div className="absolute inset-0 rounded-[32px] border-2 border-transparent group-hover:border-cyan-400/30 transition-colors duration-400 pointer-events-none z-20" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default WhyChooseUs;

