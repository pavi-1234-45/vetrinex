import { motion } from 'framer-motion';

const About = () => {
  const values = ["Clarity", "Creativity", "Quality", "Innovation", "Trust"];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  return (
    <section 
      id="about" 
      className="relative min-h-[calc(100vh-88px)] scroll-mt-24 pt-14 md:pt-16 lg:pt-18 pb-16 px-6 bg-transparent text-[#0F172A] overflow-hidden"
    >
      {/* Premium Colorful Background Effects */}
      <div className="absolute top-0 right-0 w-full h-full overflow-hidden pointer-events-none z-[-1]">
        <motion.div 
          animate={{ x: [0, 25, 0], y: [0, -25, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[20%] -right-[10%] w-[50%] h-[50%] bg-blue-400/10 rounded-full blur-[120px] animate-blob-slow" 
        />
        <motion.div 
          animate={{ x: [0, -25, 0], y: [0, 25, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[10%] -left-[10%] w-[40%] h-[40%] bg-violet-400/10 rounded-full blur-[100px] animate-blob-slow-reverse" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Visual Presentation (Slide Left) */}
          <motion.div 
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full aspect-square md:aspect-auto md:h-[550px] rounded-[36px] overflow-hidden flex items-center justify-center group shadow-[0_30px_90px_rgba(15,23,42,0.12)] border border-slate-200/50 bg-white"
          >
             <img src="/images/about_brand_1782037250198.png" alt="Vetrinex Brand" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </motion.div>

          {/* Right Column - Content (Slide Right) */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card-white mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span className="text-xs font-bold text-[#0F172A] tracking-[0.1em] uppercase">
                About Us
              </span>
            </div>
            
            <h2 className="text-[40px] md:text-[56px] font-black tracking-tight text-[#0F172A] mb-6 leading-[1.1]">
              The Team Behind VETRINEX
            </h2>
            
            <div className="space-y-6 text-lg md:text-[19px] text-[#475569] font-medium mb-12 leading-relaxed">
              <p>
                VETRINEX is a modern digital solutions brand built to help businesses, students, startups, and creators transform ideas into polished, professional digital products.
              </p>
              <p>
                We combine design excellence, engineering precision, AI integration, and strategic thinking to build products that are not just functional — but exceptional.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {/* Mission Card (Fade Up) */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="h-full"
              >
                <motion.div
                  animate={{ boxShadow: ["0 0 10px rgba(59,130,246,0.05)", "0 0 25px rgba(59,130,246,0.12)", "0 0 10px rgba(59,130,246,0.05)"] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.02, y: -8 }}
                  className="glass-card-white rounded-3xl p-7 relative overflow-hidden group transition-shadow duration-300 hover:shadow-[0_24px_64px_rgba(15,23,42,0.12)] h-full"
                >
                  <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-cyan-400 to-blue-500" />
                  <h3 className="text-xl font-black text-[#0F172A] mb-3 group-hover:text-blue-600 transition-colors">Our Mission</h3>
                  <p className="text-[15px] text-[#475569] leading-relaxed font-medium">
                    To make high-quality digital solutions accessible, professional, and impactful for every client we serve.
                  </p>
                </motion.div>
              </motion.div>

              {/* Core Values Pills (Staggered) */}
              <motion.div 
                animate={{ boxShadow: ["0 0 10px rgba(124,58,237,0.05)", "0 0 25px rgba(124,58,237,0.12)", "0 0 10px rgba(124,58,237,0.05)"] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="glass-card-white rounded-3xl p-7 flex flex-col justify-center transition-all duration-300 h-full"
              >
                <h3 className="text-sm font-bold text-[#64748B] uppercase tracking-widest mb-4 text-center">Our Core Values</h3>
                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.25 }}
                  className="flex flex-wrap gap-2 justify-center"
                >
                  {values.map((val, idx) => (
                    <motion.span 
                      key={idx}
                      variants={fadeUp}
                      className="px-3 py-1.5 bg-slate-50 text-blue-600 font-bold text-xs uppercase tracking-wider rounded-lg border border-slate-200"
                    >
                      {val}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
