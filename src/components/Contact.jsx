import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle2, ArrowRight, Mail, Phone, MapPin } from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import contactVisual from '../assets/contact_visual_3d.png';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '', email: '', projectType: '', budget: '', message: ''
  });

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => setIsSubmitted(true), 600);
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const slideRight = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <motion.section 
      id="contact" 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false, amount: 0.25, margin: "-100px" }}
      transition={{ duration: 0.8 }}
      className="relative min-h-[calc(100vh-88px)] scroll-mt-24 pt-14 md:pt-16 lg:pt-18 pb-16 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 55%, #2563EB 100%)' }}
    >
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-fuchsia-500/10 rounded-full blur-[140px] pointer-events-none animate-blob-slow" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-12 max-w-3xl mx-auto flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: false, amount: 0.25 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold text-white tracking-widest uppercase">
              Available for new projects
            </span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            className="text-[40px] md:text-[56px] font-black text-white tracking-tight mb-6 leading-[1.1]"
          >
            Ready to Build?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-slate-300 font-medium"
          >
            Whether you have a fully fleshed-out product spec or just a bold idea, we're ready to engineer it.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-8 items-start">
          
          {/* Contact Visual */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-full"
            >
              <motion.div
                animate={{ boxShadow: ["0 14px 36px rgba(15,23,42,0.08)", "0 24px 46px rgba(56,189,248,0.2)", "0 14px 36px rgba(15,23,42,0.08)"] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.25)' }}
                className="w-full relative rounded-3xl overflow-hidden group p-6 flex items-center justify-center hover:-translate-y-2 transition-transform duration-500 h-full"
              >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-cyan-300/20 blur-2xl pointer-events-none transition-opacity duration-500 group-hover:opacity-70" />
              <motion.img 
                src={contactVisual} 
                alt="Contact Vetrinex" 
                className="w-full h-auto object-contain relative z-10"
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              </motion.div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3">
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <motion.div
                animate={{ boxShadow: ["0 20px 60px -15px rgba(0,0,0,0.3)", "0 20px 70px -15px rgba(37,99,235,0.4)", "0 20px 60px -15px rgba(0,0,0,0.3)"] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="bg-white/95 backdrop-blur-2xl rounded-3xl p-8 md:p-12 border border-white relative overflow-hidden h-full"
              >
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form 
                    key="form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex flex-col gap-6"
                  >
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2 group">
                        <label className="text-xs font-bold tracking-wide uppercase text-[#64748B] group-focus-within:text-blue-600 transition-colors">Name</label>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-[#0F172A] font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:-translate-y-0.5 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300 placeholder:text-gray-400" placeholder="Jane Doe" />
                      </div>
                      <div className="flex flex-col gap-2 group">
                        <label className="text-xs font-bold tracking-wide uppercase text-[#64748B] group-focus-within:text-blue-600 transition-colors">Email</label>
                        <input type="email" name="email" required value={formData.email} onChange={handleChange}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-[#0F172A] font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:-translate-y-0.5 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300 placeholder:text-gray-400" placeholder="jane@example.com" />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="flex flex-col gap-2 group">
                        <label className="text-xs font-bold tracking-wide uppercase text-[#64748B] group-focus-within:text-blue-600 transition-colors">Project Type</label>
                        <select name="projectType" required value={formData.projectType} onChange={handleChange}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-[#0F172A] font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:-translate-y-0.5 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300 appearance-none cursor-pointer">
                          <option value="" disabled>Select a service</option>
                          <option value="website">Website Development</option>
                          <option value="app">App Development</option>
                          <option value="ai">AI & Automation</option>
                          <option value="branding">Branding & UI/UX</option>
                        </select>
                      </div>
                      <div className="flex flex-col gap-2 group">
                        <label className="text-xs font-bold tracking-wide uppercase text-[#64748B] group-focus-within:text-blue-600 transition-colors">Budget Range</label>
                        <select name="budget" required value={formData.budget} onChange={handleChange}
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-[#0F172A] font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:-translate-y-0.5 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300 appearance-none cursor-pointer">
                          <option value="" disabled>Select budget</option>
                          <option value="small">Less than $1k</option>
                          <option value="medium">$1k - $5k</option>
                          <option value="large">$5k - $10k</option>
                          <option value="enterprise">$10k+</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 group">
                      <label className="text-xs font-bold tracking-wide uppercase text-[#64748B] group-focus-within:text-blue-600 transition-colors">Project Details</label>
                      <textarea name="message" required value={formData.message} onChange={handleChange} rows="4"
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-[#0F172A] font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white focus:-translate-y-0.5 focus:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all duration-300 resize-none placeholder:text-gray-400" placeholder="Tell us about your goals, timeline, and budget..."></textarea>
                    </div>

                    <button type="submit" disabled={isSubmitting} className="group w-full py-4 mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold tracking-wide uppercase text-sm rounded-xl hover:shadow-[0_12px_35px_rgba(124,58,237,0.35)] hover:-translate-y-1 hover:scale-[1.03] transition-all duration-250 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed">
                      {isSubmitting ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>Send Project Request <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" /></>
                      )}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="flex flex-col items-center justify-center h-full min-h-[420px] text-center"
                  >
                    <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-6 border border-green-100">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-extrabold text-[#0F172A] mb-3">Request Received</h3>
                    <p className="text-[#475569] font-medium max-w-sm">
                      Thank you! VETRINEX will review your details and contact you shortly to discuss next steps.
                    </p>
                    <button onClick={() => setIsSubmitted(false)} className="mt-8 text-sm font-bold text-[#64748B] hover:text-[#0F172A] transition-colors border-b border-slate-300 hover:border-slate-800 pb-1">
                      Submit another request
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
