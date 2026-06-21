import { motion } from 'framer-motion';
import { Search, Lightbulb, PenTool, Code, Rocket } from 'lucide-react';

const Process = () => {
  const steps = [
    { title: "Understand", description: "We dive deep into your business goals, target audience, and market landscape to understand exactly what you need.", icon: <Search size={22} strokeWidth={2.5} /> },
    { title: "Research", description: "We analyze competitors, establish technical requirements, and define the core features needed for success.", icon: <Lightbulb size={22} strokeWidth={2.5} /> },
    { title: "Design", description: "We craft premium UI/UX wireframes, visual designs, and interactive prototypes tailored to your brand.", icon: <PenTool size={22} strokeWidth={2.5} /> },
    { title: "Build", description: "Our engineering team develops scalable, high-performance architecture using modern technologies.", icon: <Code size={22} strokeWidth={2.5} /> },
    { title: "Launch & Support", description: "We deploy flawlessly, monitor performance, and provide ongoing support to help you scale.", icon: <Rocket size={22} strokeWidth={2.5} /> }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section 
      id="process" 
      className="relative min-h-[calc(100vh-88px)] scroll-mt-24 pt-14 md:pt-16 lg:pt-20 pb-16 px-6 bg-transparent overflow-hidden"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Top Header */}
        <div className="text-center mb-16 md:mb-24 max-w-3xl mx-auto flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-100 bg-blue-50/50 mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#2563EB] animate-pulse" />
            <span className="text-xs font-[800] text-[#2563EB] tracking-widest uppercase">
              Our Methodology
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[40px] md:text-[56px] font-[900] text-[#0F172A] tracking-tight mb-4 leading-tight"
          >
            From Problem to Product
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-[#475569] font-[500] leading-relaxed"
          >
            We don't just build things. We solve problems with clarity, strategy, and craft.
          </motion.p>
        </div>

        {/* Timeline Visualization */}
        <div className="relative w-full">
          
          {/* Desktop connecting line */}
          <div className="hidden lg:block absolute top-[32px] left-[10%] right-[10%] h-[2px] bg-slate-200 overflow-hidden rounded-full">
            <motion.div 
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="h-full rounded-full"
            >
              <motion.div 
                className="h-full w-full rounded-full"
                animate={{ opacity: [0.6, 1, 0.6], boxShadow: ["0 0 12px rgba(37,99,235,0.18)", "0 0 24px rgba(37,99,235,0.45)", "0 0 12px rgba(37,99,235,0.18)"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                style={{ background: 'linear-gradient(90deg, #2563EB, #06B6D4, #7C3AED)' }}
              />
            </motion.div>
          </div>

          {/* Mobile connecting line */}
          <div className="lg:hidden absolute top-[20px] bottom-[20px] left-[32px] w-[2px] bg-slate-200 overflow-hidden rounded-full">
            <motion.div 
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="w-full rounded-full"
            >
              <motion.div 
                className="h-full w-full rounded-full"
                animate={{ opacity: [0.6, 1, 0.6], boxShadow: ["0 0 12px rgba(37,99,235,0.18)", "0 0 24px rgba(37,99,235,0.45)", "0 0 12px rgba(37,99,235,0.18)"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                style={{ background: 'linear-gradient(180deg, #2563EB, #06B6D4, #7C3AED)' }}
              />
            </motion.div>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid lg:grid-cols-5 gap-10 lg:gap-6 relative z-10"
          >
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                variants={itemVariants}
                whileHover={{ y: -6, transition: { duration: 0.3 } }}
                className="relative flex lg:flex-col gap-6 lg:gap-6 items-start lg:items-center text-left lg:text-center group p-4 rounded-2xl hover:bg-slate-50/50 transition-colors z-10"
              >
                {/* Continuous subtle breathing shadow behind card */}
                <motion.div 
                  animate={{ boxShadow: ["0 0 0px rgba(56,189,248,0)", "0 0 20px rgba(56,189,248,0.06)", "0 0 0px rgba(56,189,248,0)"] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }}
                  className="absolute inset-0 rounded-2xl pointer-events-none -z-10"
                />
                <motion.div 
                  variants={{ hidden: { scale: 0.8, opacity: 0 }, visible: { scale: 1, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } } }}
                  className="relative shrink-0"
                >
                  <div className="w-[64px] h-[64px] rounded-[16px] bg-white border border-slate-200 shadow-[0_4px_16px_rgba(15,23,42,0.04)] flex items-center justify-center relative z-10 transition-transform duration-300 group-hover:shadow-[0_8px_24px_rgba(37,99,235,0.15)] group-hover:border-blue-200">
                    <div className="text-[#2563EB]">
                      {step.icon}
                    </div>
                  </div>
                  
                  {/* Number Badge */}
                  <motion.div 
                    animate={{ scale: [1, 1.08, 1], boxShadow: ["0 2px 8px rgba(37,99,235,0.2)", "0 4px 16px rgba(37,99,235,0.5)", "0 2px 8px rgba(37,99,235,0.2)"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
                    className="absolute -top-[10px] -right-[10px] w-[24px] h-[24px] bg-gradient-to-br from-[#2563EB] to-[#7C3AED] rounded-full flex items-center justify-center text-white text-[12px] font-[900] z-20"
                  >
                    {index + 1}
                  </motion.div>
                </motion.div>
                
                {/* Content */}
                <div className="flex-1 lg:w-full mt-2 lg:mt-0">
                  <h3 className="text-[20px] font-[800] text-[#0F172A] mb-3 group-hover:text-[#2563EB] transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-[15px] text-[#475569] leading-[1.65] font-[500]">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Process;
