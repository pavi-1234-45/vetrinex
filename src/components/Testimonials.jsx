import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "VETRINEX didn't just build our app; they refined the core concept. The end product is scalable, beautiful, and our users absolutely love it. A truly premium experience from start to finish.",
      name: "Sarah Jenkins",
      role: "Founder & CEO",
      company: "InnovateTech"
    },
    {
      quote: "Their attention to detail and Linear-like design aesthetics completely transformed our brand's online presence. Professional, precise, and highly recommended for modern teams.",
      name: "David Chen",
      role: "Head of Digital",
      company: "Elevate Agency"
    },
    {
      quote: "The AI automation system they engineered for us saved hundreds of hours. They possess a rare ability to solve complex business problems with elegant, simple tech solutions.",
      name: "Priya Sharma",
      role: "Operations Director",
      company: "Nexus Logistics"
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
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const popIn = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { type: "spring", stiffness: 300, damping: 20 }
    }
  };

  return (
    <section className="py-32 bg-transparent relative overflow-hidden scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-24 max-w-3xl mx-auto flex flex-col items-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card-white mb-6 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-xs font-bold text-[#0F172A] tracking-widest uppercase">
              Client Feedback
            </span>
          </motion.div>

          <motion.h2 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUp}
            className="text-[40px] md:text-[56px] font-black text-[#0F172A] tracking-tight mb-6 leading-[1.1]"
          >
            Trusted By Dreamers, Builders & Businesses
          </motion.h2>
          <motion.p 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeUp}
            className="text-lg md:text-xl text-[#475569] font-medium"
          >
            Don't just take our word for it. Here is what our clients have to say about working with VETRINEX.
          </motion.p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 lg:gap-10"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index}
              variants={fadeUp}
              className="glass-card-white rounded-[32px] p-10 hover:-translate-y-2 group flex flex-col"
            >
              <motion.div 
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex gap-1.5 mb-8 text-blue-500"
              >
                {[...Array(5)].map((_, i) => (
                  <motion.div key={i} variants={popIn}>
                    <Star size={18} fill="currentColor" />
                  </motion.div>
                ))}
              </motion.div>
              
              <p className="text-[17px] font-medium text-[#475569] mb-10 leading-relaxed flex-1">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-4 mt-auto border-t border-slate-200/60 pt-6">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.5 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", delay: 0.3, stiffness: 300, damping: 20 }}
                  className="w-14 h-14 rounded-full bg-white flex items-center justify-center text-blue-600 font-black border border-slate-200 shadow-sm text-xl"
                >
                  {testimonial.name.charAt(0)}
                </motion.div>
                <div>
                  <h4 className="font-black text-[#0F172A] group-hover:text-blue-600 transition-colors">{testimonial.name}</h4>
                  <p className="text-sm text-[#64748B] font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
