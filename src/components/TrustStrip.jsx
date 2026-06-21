import { motion } from 'framer-motion';

const TrustStrip = () => {
  const keywords = [
    "Websites", "Apps", "AI Tools", "Automation", "Dashboards", 
    "Branding", "Student Projects", "Business Solutions", "MVP Development"
  ];

  return (
    <div className="w-full bg-white/40 backdrop-blur-md py-5 border-y border-white/60 shadow-[0_4px_30px_rgba(0,0,0,0.02)] overflow-hidden flex whitespace-nowrap relative">
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#f8fafc] to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#f8fafc] to-transparent z-10" />
      
      <motion.div 
        className="flex gap-8 items-center"
        animate={{ x: [0, -1000] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      >
        {/* Render list 3 times for seamless looping */}
        {[...keywords, ...keywords, ...keywords].map((keyword, index) => (
          <div key={index} className="flex items-center gap-8">
            <span className="text-xs md:text-sm font-bold text-primary-900 tracking-[0.15em] uppercase px-5 py-2 rounded-full bg-gradient-to-r from-white to-primary-50 border border-primary-100/50 shadow-sm relative overflow-hidden group">
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent translate-x-[-100%] animate-[shimmer_3s_infinite]" />
              {keyword}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent-400" />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default TrustStrip;
