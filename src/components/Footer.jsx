import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { FaLinkedin, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa';

const Footer = ({ setActivePage }) => {
  const handleNavClick = (e, page) => {
    e.preventDefault();
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="bg-[#020617] text-white pt-14 md:pt-16 pb-10 relative overflow-hidden border-t border-white/5"
    >
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-cyan-400/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-400/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 pb-16 border-b border-gray-800/60">
          
          {/* Brand Column */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center p-2">
                <img 
                  src="https://www.image2url.com/r2/default/images/1781941122628-e3ebfd90-d2a9-4569-9bbc-6a4bb173b0b9.png" 
                  alt="VETRINEX Logo" 
                  className="w-full h-full object-contain drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                />
              </div>
              <span className="text-xl font-black tracking-[0.2em] text-white uppercase">VETRINEX</span>
            </div>
            <p className="text-slate-400 text-[15px] leading-relaxed mb-8 max-w-sm font-medium">
              Digital solutions crafted with clarity, creativity, and precision. We help brands build the future.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300">
                <FaLinkedin size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300">
                <FaTwitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300">
                <FaInstagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 hover:border-white/20 hover:scale-110 hover:-translate-y-1 hover:shadow-[0_0_15px_rgba(255,255,255,0.4)] transition-all duration-300">
                <FaGithub size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 lg:col-span-2 lg:col-start-6 flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white tracking-widest uppercase mb-2">Company</h4>
            <button onClick={(e) => handleNavClick(e, 'about')} className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max text-left border-none bg-transparent outline-none cursor-pointer">About Us</button>
            <button onClick={(e) => handleNavClick(e, 'process')} className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max text-left border-none bg-transparent outline-none cursor-pointer">Our Process</button>
            <button onClick={(e) => handleNavClick(e, 'projects')} className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max text-left border-none bg-transparent outline-none cursor-pointer">Case Studies</button>
            <button onClick={(e) => handleNavClick(e, 'about')} className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max text-left border-none bg-transparent outline-none cursor-pointer">Testimonials</button>
          </div>

          {/* Services Links */}
          <div className="md:col-span-4 lg:col-span-3 flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white tracking-widest uppercase mb-2">Services</h4>
            <button onClick={(e) => handleNavClick(e, 'services')} className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max text-left border-none bg-transparent outline-none cursor-pointer">Website Development</button>
            <button onClick={(e) => handleNavClick(e, 'services')} className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max text-left border-none bg-transparent outline-none cursor-pointer">App Development</button>
            <button onClick={(e) => handleNavClick(e, 'services')} className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max text-left border-none bg-transparent outline-none cursor-pointer">AI & Automation</button>
            <button onClick={(e) => handleNavClick(e, 'services')} className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max text-left border-none bg-transparent outline-none cursor-pointer">Branding & UI/UX</button>
          </div>

          {/* Contact Info */}
          <div className="md:col-span-12 lg:col-span-2 flex flex-col gap-4">
            <h4 className="text-sm font-bold text-white tracking-widest uppercase mb-2">Contact</h4>
            <a href="mailto:hello@vetrinex.com" className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max">hello@vetrinex.com</a>
            <a href="tel:+918072124578" className="text-gray-400 text-sm hover:text-white hover:translate-x-1 transition-all duration-300 inline-block w-max">+91 8072124578</a>
            <p className="text-gray-400 text-sm mt-2">Tamilnadu, India</p>
          </div>

        </div>

        {/* Copyright */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-500">
          <p>© 2026 VETRINEX. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gray-300 hover:translate-x-1 transition-all duration-300">Privacy Policy</a>
            <a href="#" className="hover:text-gray-300 hover:translate-x-1 transition-all duration-300">Terms of Service</a>
          </div>
        </div>

      </div>
    </motion.footer>
  );
};

export default Footer;
