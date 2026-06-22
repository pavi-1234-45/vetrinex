import { useEffect } from 'react';
import { motion } from 'framer-motion';

function SplashScreen({ onComplete }) {
  useEffect(() => {
    // 4.5s hold + 0.5s exit = exactly 5s total sequence
    const timer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 4500);

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        scale: 1.05,
        transition: { duration: 0.5, ease: "easeInOut" }
      }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      style={{
        background: '#020617' // Deep premium navy/black
      }}
    >
      {/* Aurora Gradient Glows */}
      <motion.div 
        className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" 
        animate={{ x: [0, 40, 0], y: [0, 30, 0], opacity: [0, 1, 0.8] }} 
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} 
      />
      <motion.div 
        className="absolute bottom-[-20%] right-[-10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" 
        animate={{ x: [0, -40, 0], y: [0, -30, 0], opacity: [0, 1, 0.8] }} 
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} 
      />

      {/* Digital Grid/Dot Pattern */}
      <motion.div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)', backgroundSize: '32px 32px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.04 }}
        transition={{ duration: 2 }}
      />

      {/* Moving Particles (Simulated with simple shapes) */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white rounded-full pointer-events-none"
          style={{
            top: `${10 + Math.random() * 80}%`,
            left: `${10 + Math.random() * 80}%`,
            filter: 'blur(1px)'
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: [0, 0.5, 0], 
            y: [0, -40, -80],
            scale: [0, 1.5, 0] 
          }}
          transition={{ 
            duration: 3 + Math.random() * 2, 
            repeat: Infinity, 
            delay: Math.random() * 2 
          }}
        />
      ))}

      {/* Elegant Glowing Rings */}
      <motion.div 
        className="absolute inset-0 m-auto w-[300px] h-[300px] md:w-[500px] md:h-[500px] rounded-full border border-cyan-500/10 pointer-events-none" 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: [1, 1.05, 1], rotate: [0, 180, 360] }} 
        transition={{ opacity: { duration: 2 }, rotate: { duration: 20, repeat: Infinity, ease: "linear" }, scale: { duration: 8, repeat: Infinity, ease: "easeInOut" } }} 
      />
      <motion.div 
        className="absolute inset-0 m-auto w-[400px] h-[400px] md:w-[650px] md:h-[650px] rounded-full border border-blue-500/5 pointer-events-none" 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: [1, 0.95, 1], rotate: [360, 180, 0] }} 
        transition={{ opacity: { duration: 2 }, rotate: { duration: 25, repeat: Infinity, ease: "linear" }, scale: { duration: 8, repeat: Infinity, ease: "easeInOut" } }} 
      />

      {/* Soft Light Rays behind logo */}
      <motion.div 
        className="absolute inset-0 m-auto w-[600px] h-[600px] md:w-[800px] md:h-[800px] rounded-full pointer-events-none opacity-20 blur-[20px]" 
        style={{ background: 'conic-gradient(from 0deg at 50% 50%, transparent 0deg, rgba(56,189,248,0.1) 45deg, transparent 90deg, rgba(56,189,248,0.1) 135deg, transparent 180deg, rgba(56,189,248,0.1) 225deg, transparent 270deg, rgba(56,189,248,0.1) 315deg, transparent 360deg)' }} 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2, rotate: 360 }} 
        transition={{ opacity: { delay: 1, duration: 2 }, rotate: { duration: 30, repeat: Infinity, ease: "linear" } }} 
      />

      {/* Wrapper for Logo & Text */}
      <div className="flex flex-col items-center justify-center w-full h-full relative z-10 perspective-1000">
        
        {/* Premium Zooming Logo */}
        <motion.div
          className="relative flex flex-col items-center justify-center overflow-visible"
          initial={{ opacity: 0, scale: 0.65, filter: 'brightness(0.7)' }}
          animate={{ opacity: 1, scale: 1, filter: 'brightness(1.1)' }}
          transition={{ 
            delay: 0.7,
            duration: 1.5, 
            ease: [0.16, 1, 0.3, 1]
          }}
        >
          {/* Subtle Glow directly behind logo */}
          <motion.div 
            className="absolute inset-0 bg-cyan-400/20 rounded-full blur-[50px] pointer-events-none"
            animate={{ opacity: [0.4, 0.8, 0.4], scale: [0.9, 1.1, 0.9] }}
            transition={{ delay: 2.2, duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ delay: 2.2, duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center justify-center"
          >
            <img 
              src="https://www.image2url.com/r2/default/images/1781941122628-e3ebfd90-d2a9-4569-9bbc-6a4bb173b0b9.png"
              alt="VETRINEX Logo"
              className="w-[210px] sm:w-[260px] md:w-[320px] lg:w-[420px] max-w-[90vw] h-auto object-contain relative z-20"
              style={{
                filter: 'drop-shadow(0 0 30px rgba(56,189,248,0.3)) drop-shadow(0 10px 20px rgba(0,0,0,0.5))'
              }}
            />
            
            <h2 
              className="-mt-2 sm:-mt-3 md:-mt-5 lg:-mt-6 text-white font-[800] uppercase tracking-[0.25em] text-[16px] sm:text-[18px] md:text-[20px] lg:text-[24px] text-center z-20"
              style={{
                textShadow: '0 4px 12px rgba(0,0,0,0.8), 0 0 24px rgba(255,255,255,0.2)'
              }}
            >
              Creative Digital Solutions
            </h2>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}

export default SplashScreen;
