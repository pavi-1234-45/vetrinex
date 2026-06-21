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
      // 0s-1s: Background fades in
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ 
        opacity: 0, 
        scale: 1.04,
        transition: { duration: 0.5, ease: "easeInOut" } // 4.5s-5.0s: Fade out
      }}
      transition={{ duration: 1, ease: "easeInOut" }}
      style={{
        background: '#020617' // Deep premium black
      }}
    >
      {/* Pure black background, no ambient particles */}

      {/* Floating Wrapper for Logo & Text (Hold & Float phase) */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, ease: "easeInOut", repeat: Infinity }}
        className="flex flex-col items-center justify-center w-full h-full relative z-10 perspective-1000"
      >
        {/* Premium Zooming Logo */}
        <motion.div
          className="relative flex items-center justify-center overflow-visible"
          initial={{ opacity: 0, scale: 0.75, filter: 'blur(12px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ 
            duration: 1.6, 
            ease: [0.16, 1, 0.3, 1],
            delay: 0.3 
          }}
        >
          {/* Breathing Animation after zoom */}
          <motion.div
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.9 }}
            className="relative flex items-center justify-center overflow-visible"
          >
            {/* Subtle Glow directly behind logo */}
            <motion.div 
              className="absolute inset-0 bg-blue-500/20 rounded-full blur-[60px] pointer-events-none"
              animate={{ opacity: [0.6, 1, 0.6], scale: [0.9, 1.1, 0.9] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            <img 
              src="https://www.image2url.com/r2/default/images/1781941122628-e3ebfd90-d2a9-4569-9bbc-6a4bb173b0b9.png"
              alt="VETRINEX Logo"
              className="w-[240px] md:w-[320px] lg:w-[420px] max-w-[85vw] h-auto object-contain relative z-20"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(56,189,248,0.2)) drop-shadow(0 4px 12px rgba(0,0,0,0.4))'
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default SplashScreen;
