import { motion } from 'framer-motion';
import { Monitor, Smartphone, Bot, BarChart3, Palette, Code2, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Website Development",
      description: "Premium business websites, portfolios, landing pages, e-commerce, and company platforms built for performance and impact.",
      image: "/images/hero_visual_1782036743791.png",
      color: "from-blue-500/20 to-cyan-400/20",
      accent: "group-hover:border-blue-400/50",
      iconColor: "text-blue-500",
      tags: ["React", "Next.js", "Tailwind"]
    },
    {
      title: "App Development",
      description: "Clean, scalable mobile and web application interfaces with modern architecture and smooth user experiences.",
      image: "/images/service_app_dev_1782036757457.png",
      color: "from-violet-500/20 to-fuchsia-500/20",
      accent: "group-hover:border-violet-400/50",
      iconColor: "text-violet-500",
      tags: ["React Native", "PWA", "iOS/Android"]
    },
    {
      title: "AI & Automation",
      description: "Intelligent tools, chatbots, workflow automation, and AI-powered systems that make your business work smarter.",
      image: "/images/service_ai_auto_1782036770068.png",
      color: "from-emerald-400/20 to-cyan-500/20",
      accent: "group-hover:border-emerald-400/50",
      iconColor: "text-emerald-500",
      tags: ["OpenAI", "Python", "Workflows"]
    },
    {
      title: "Data Dashboards",
      description: "Interactive dashboards, visual reports, business insights, and data systems that help you make better decisions.",
      image: "/images/service_dashboard_1782036803637.png",
      color: "from-cyan-400/20 to-blue-500/20",
      accent: "group-hover:border-cyan-400/50",
      iconColor: "text-cyan-500",
      tags: ["Data Viz", "Admin Panels", "Real-time"]
    },
    {
      title: "UI/UX Design",
      description: "Logos, brand identity systems, product design, and premium visual experiences that make your brand unforgettable.",
      image: "/images/service_ui_ux_1782036790626.png",
      color: "from-indigo-400/20 to-violet-500/20",
      accent: "group-hover:border-indigo-400/50",
      iconColor: "text-indigo-500",
      tags: ["Figma", "Design Systems", "Prototyping"]
    },
    {
      title: "Student Projects",
      description: "Final year projects, MVPs, prototypes, hackathon products, and startup ideas brought to life with quality and speed.",
      image: "/images/service_mvp_1782037032292.png",
      color: "from-blue-400/20 to-indigo-500/20",
      accent: "group-hover:border-blue-400/50",
      iconColor: "text-blue-500",
      tags: ["MVPs", "Prototypes", "Fast Delivery"]
    }
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 32 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section 
      id="services" 
      className="relative min-h-[calc(100vh-88px)] scroll-mt-24 pt-16 md:pt-20 lg:pt-[80px] pb-16 bg-transparent overflow-hidden"
    >
      {/* Background Atmosphere */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-cyan-100/30 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-violet-100/40 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute inset-0 pointer-events-none z-0 opacity-30" style={{ backgroundImage: 'radial-gradient(rgba(148,163,184,0.3) 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Top Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto flex flex-col items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-[14px] py-[6px] rounded-full border border-blue-100 bg-white/80 backdrop-blur-md shadow-sm mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB] pulse-dot" />
            <span className="text-[11px] uppercase tracking-[0.12em] font-[700] text-[#2563EB]">
              Our Capabilities
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="text-[40px] md:text-[52px] font-[900] text-[#0F172A] tracking-[-0.03em] leading-[1.05] mb-4"
          >
            What We Build
          </motion.h2>
          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={fadeUp}
            className="text-[17px] text-[#475569] font-[500] leading-[1.6] max-w-[560px]"
          >
            We deliver high-end digital solutions tailored to solve complex problems, crafted with precision.
          </motion.p>
        </div>

        {/* Optional Glass Container for Grid */}
        <div className="w-full relative z-20 rounded-[36px] p-1 lg:p-4 bg-gradient-to-br from-white/40 to-slate-50/20 border border-white/60 shadow-[0_28px_80px_rgba(15,23,42,0.03)] backdrop-blur-md">
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-[28px] lg:gap-[32px] w-full"
          >
            {services.map((service, index) => (
              <motion.div 
                key={index}
                variants={fadeUp}
                className="h-full"
              >
                <motion.div
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 5 + (index % 3), repeat: Infinity, ease: "easeInOut", delay: 1 }}
                  whileHover={{ y: -8, scale: 1.02 }}
                  className={`group relative flex flex-col p-6 overflow-hidden transition-all duration-500 cursor-default bg-white/82 backdrop-blur-[18px] border border-slate-300/30 rounded-[30px] shadow-[0_24px_60px_rgba(15,23,42,0.08)] ${service.accent}`}
                  style={{ background: 'rgba(255, 255, 255, 0.82)', height: '100%' }}
                >
                
                {/* Premium Visual Block */}
                <div className="w-full h-[160px] md:h-[180px] rounded-[24px] mb-6 overflow-hidden relative flex items-center justify-center bg-[#F8FAFC] border border-slate-100 group-hover:shadow-[0_8px_32px_rgba(56,189,248,0.15)] transition-shadow duration-500">
                  {/* Subtle gradient background */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-40 group-hover:opacity-80 transition-opacity duration-500`} />
                  
                  {/* Visual Image/Mockup */}
                  <motion.div 
                    animate={{ scale: [1, 1.03, 1], opacity: [0.95, 1, 0.95] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.2 }}
                    className="relative z-10 w-[80%] h-[80%] flex items-center justify-center transform-3d group-hover:scale-105 group-hover:rotateY-[-5deg] group-hover:rotateX-[5deg] transition-transform duration-700"
                  >
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-contain drop-shadow-[0_12px_24px_rgba(15,23,42,0.15)]" 
                    />
                  </motion.div>

                  {/* Circular Arrow Button (Top Right over visual) */}
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-md shadow-[0_4px_12px_rgba(15,23,42,0.06)] border border-slate-200 flex items-center justify-center text-[#475569] transition-all duration-300 group-hover:bg-[#2563EB] group-hover:text-white group-hover:border-transparent group-hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] z-20">
                    <ArrowRight size={18} className="transform -rotate-45 group-hover:rotate-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                  </div>
                </div>
                
                {/* Service Content */}
                <h3 className="text-[26px] md:text-[28px] font-[900] text-[#0F172A] mb-3 tracking-[-0.01em] group-hover:text-[#2563EB] transition-colors duration-300">
                  {service.title}
                </h3>
                
                <p className="text-[16px] text-[#475569] leading-[1.65] font-[500] mb-8 flex-1">
                  {service.description}
                </p>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {service.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="text-[12px] font-[700] text-[#475569] bg-[#F1F5F9] border border-transparent px-[14px] py-[6px] rounded-full transition-all duration-300 group-hover:bg-blue-50 group-hover:text-blue-700 group-hover:border-blue-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Services;
