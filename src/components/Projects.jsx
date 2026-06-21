import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const Projects = ({ setActivePage }) => {
  const handleNavClick = (e, page) => {
    e.preventDefault();
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const projects = [
    {
      title: "PRAHARI",
      category: "AI Platform",
      description: "Railway Safety Platform detecting hazards via real-time computer vision.",
      tags: ["React", "Python", "Vision AI"],
      image: "https://www.image2url.com/r2/default/images/1781632931820-8f19fc1f-b22b-4496-8069-f1a70a3b3929.png"
    },
    {
      title: "Uzhavan AI",
      category: "AgriTech",
      description: "AI-driven intelligent farming assistant with local language support.",
      tags: ["React Native", "Python", "ML"],
      image: "https://www.image2url.com/r2/default/images/1777112094688-dea72660-ec86-4e18-8a09-2d963a8b7748.png"
    },
    {
      title: "Uzhavan Bazaar",
      category: "Marketplace",
      description: "Digital marketplace connecting farmers directly with agricultural buyers.",
      tags: ["Next.js", "Node.js", "Commerce"],
      image: "https://www.image2url.com/r2/default/images/1777112150697-746a4c86-caf6-4e0b-a4e5-ce3b03ce8bc7.png"
    },
    {
      title: "EchoLive",
      category: "Streaming",
      description: "Real-time interactive streaming platform for creators and communities.",
      tags: ["WebRTC", "Socket.io", "React"],
      image: "https://www.image2url.com/r2/default/images/1777112444624-afe9e95f-359b-4f06-a576-3f4b5541c9ca.png"
    },
    {
      title: "SecureLand",
      category: "Blockchain",
      description: "Blockchain-based secure land registry and real estate management system.",
      tags: ["Web3", "Solidity", "Next.js"],
      image: "https://www.image2url.com/r2/default/images/1777112530383-9b705a0b-3ef9-4f64-8ac0-64946c29aaf9.png"
    },
    {
      title: "Mooniq",
      category: "E-Commerce",
      description: "Premium e-commerce storefront with immersive 3D product experiences.",
      tags: ["Three.js", "Shopify", "Tailwind"],
      image: "https://www.image2url.com/r2/default/images/1777112272586-24e548de-0551-4d5f-bac6-81769922a5cc.png"
    },
    {
      title: "Bioxen",
      category: "HealthTech",
      description: "Advanced bioinformatics dashboard for medical research and data analysis.",
      tags: ["Vue", "D3.js", "Python"],
      image: "https://www.image2url.com/r2/default/images/1777112217931-c11e0c56-886f-4b9a-b418-e9c2cdc522df.png"
    }
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12
      }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 32, scale: 0.98 },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section 
      id="projects" 
      className="relative min-h-[calc(100vh-88px)] scroll-mt-24 pt-12 md:pt-16 pb-16 px-6 overflow-hidden"
      style={{
        background: `
          radial-gradient(circle at 15% 18%, rgba(56,189,248,0.10), transparent 28%),
          radial-gradient(circle at 80% 20%, rgba(124,58,237,0.10), transparent 30%),
          linear-gradient(135deg, #FFFFFF 0%, #F8FBFF 55%, #EEF6FF 100%)
        `
      }}
    >
      {/* Subtle Dot Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.15]" style={{ backgroundImage: 'radial-gradient(#64748B 1px, transparent 1px)', backgroundSize: '32px 32px' }} />
      
      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* Top Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 md:mb-[52px] gap-6">
          <div className="max-w-2xl flex flex-col items-start text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-100 bg-white/80 backdrop-blur-md mb-6 shadow-[0_4px_12px_rgba(15,23,42,0.04)]"
            >
              <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse shadow-[0_0_8px_rgba(37,99,235,0.6)]" />
              <span className="text-[12px] font-[800] text-[#0F172A] tracking-[0.12em] uppercase">
                FEATURED PROJECTS
              </span>
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[40px] md:text-[56px] font-[900] text-[#0F172A] tracking-tight mb-4 leading-[1.1]"
            >
              Selected Work
            </motion.h2>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[17px] md:text-[18px] text-[#475569] font-[500] leading-relaxed"
            >
              Case studies of premium digital solutions built for modern scale.
            </motion.p>
          </div>
          
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onClick={(e) => handleNavClick(e, 'projects')}
            className="inline-flex items-center gap-2 px-6 h-[50px] bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-full text-[#0F172A] font-[800] text-[15px] hover:border-blue-200 hover:bg-white hover:shadow-[0_8px_20px_rgba(37,99,235,0.08)] hover:-translate-y-1 transition-all duration-300 outline-none cursor-pointer group"
          >
            View all projects <ArrowRight size={18} className="text-[#2563EB] group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-[32px] relative z-10"
        >
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              variants={fadeUp}
              whileHover={{ scale: 1.015, y: -8 }}
              className="group relative flex flex-col transition-all duration-400 ease-out hover:border-cyan-400/40 hover:shadow-[0_32px_80px_rgba(15,23,42,0.12)]"
              style={{
                background: 'rgba(255, 255, 255, 0.86)',
                backdropFilter: 'blur(18px)',
                WebkitBackdropFilter: 'blur(18px)',
                border: '1px solid rgba(148, 163, 184, 0.18)',
                borderRadius: '34px',
                boxShadow: '0 28px 80px rgba(15, 23, 42, 0.10)',
                overflow: 'hidden'
              }}
            >
              {/* Optional glow behind card on hover */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] bg-blue-400/0 group-hover:bg-blue-400/5 rounded-[34px] blur-[30px] transition-all duration-500 z-[-1] pointer-events-none" />

              {/* Continuous subtle border shimmer / shadow pulse */}
              <motion.div 
                animate={{ boxShadow: ["inset 0 0 0px rgba(255,255,255,0)", "inset 0 0 20px rgba(255,255,255,0.4)", "inset 0 0 0px rgba(255,255,255,0)"] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.7 }}
                className="absolute inset-0 rounded-[34px] pointer-events-none z-20"
              />

              {/* Image Area - Premium Frame */}
              <div className="relative p-[12px] bg-transparent rounded-t-[34px] z-10">
                <div className="relative w-full h-[230px] md:h-[260px] rounded-[24px] overflow-hidden bg-gradient-to-br from-[#F8FBFF] to-[#EEF6FF] shadow-[inset_0_2px_12px_rgba(15,23,42,0.04)] border border-slate-100">
                  <motion.div 
                    animate={{ scale: [1, 1.04, 1] }}
                    transition={{ duration: 10 + (index % 3), repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                    className="w-full h-full absolute inset-0"
                  >
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover group-hover:scale-[1.08] transition-transform duration-500 ease-out" 
                    />
                  </motion.div>
                  
                  {/* Subtle Overlay Gradient */}
                  <motion.div 
                    animate={{ opacity: [0.6, 0.9, 0.6] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.5 }}
                    className="absolute inset-0 pointer-events-none" 
                    style={{ background: 'linear-gradient(to top, rgba(15,23,42,0.35), transparent)' }} 
                  />

                  {/* Shine effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3.5 py-1.5 bg-white/95 backdrop-blur-md rounded-full shadow-sm border border-slate-200/80">
                    <span className="text-[11px] font-[800] text-[#0F172A] uppercase tracking-[0.08em]">
                      {project.category}
                    </span>
                  </div>

                  {/* View Details Float / Arrow */}
                  <div className="absolute bottom-4 right-4 flex items-center justify-center px-4 py-2 bg-white/95 backdrop-blur-md rounded-full shadow-md border border-slate-200/80 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400 ease-out">
                    <span className="text-[13px] font-[800] text-[#0F172A] mr-1.5">View</span>
                    <ArrowRight size={16} className="text-[#2563EB] group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>
              </div>
              
              {/* Project Info Area */}
              <div className="px-[28px] md:px-[32px] pb-[32px] pt-[8px] flex flex-col flex-1 relative z-10 bg-transparent">
                <h3 className="text-[28px] md:text-[32px] font-[900] text-[#0F172A] mb-3 leading-[1.1] group-hover:text-[#2563EB] transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-[15px] md:text-[16px] text-[#475569] leading-[1.65] font-[500] mb-6 flex-1">
                  {project.description}
                </p>
                
                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2.5 mt-auto pt-2">
                  {project.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="px-4 py-1.5 bg-[#F8FAFC] text-[#334155] text-[13px] font-[700] rounded-full border border-slate-200/80 shadow-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
