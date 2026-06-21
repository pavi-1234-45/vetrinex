import { useState } from 'react';
import { motion } from 'framer-motion';

const thirukkurals = [
  { number: 1, line1: "அகர முதல எழுத்தெல்லாம் ஆதி", line2: "பகவன் முதற்றே உலகு.", meaning: "All learning begins with the divine source." },
  { number: 391, line1: "கற்க கசடறக் கற்பவை கற்றபின்", line2: "நிற்க அதற்குத் தக.", meaning: "Learn perfectly, then live according to what you learned." },
  { number: 396, line1: "தொட்டனைத் தூறும் மணற்கேணி மாந்தர்க்குக்", line2: "கற்றனைத் தூறும் அறிவு.", meaning: "As deep as you dig a well, water flows; as deep as you learn, wisdom grows." },
  { number: 423, line1: "எப்பொருள் யார்யார்வாய்க் கேட்பினும் அப்பொருள்", line2: "மெய்ப்பொருள் காண்ப தறிவு.", meaning: "True wisdom is finding the truth in everything, regardless of who says it." },
  { number: 485, line1: "காலங் கருதி இருப்பர் கலங்காது", line2: "ஞாலம் கருது பவர்.", meaning: "Those aiming to conquer the world will wait patiently for the right time." },
  { number: 595, line1: "வெள்ளத் தனைய மலர்நீட்டம் மாந்தர்தம்", line2: "உள்ளத் தனையது உயர்வு.", meaning: "Like a lotus rising with the water level, greatness rises with one's ambition." },
  { number: 666, line1: "எண்ணிய எண்ணியாங்கு எய்துப எண்ணியார்", line2: "திண்ணியர் ஆகப் பெறின்.", meaning: "Those with firm resolve will achieve exactly what they set out to do." },
  { number: 611, line1: "அருமை உடைத்தென்று அசாவாமை வேண்டும்", line2: "பெருமை முயற்சி தரும்.", meaning: "Never lose hope saying 'it is too hard'; persistent effort brings greatness." },
  { number: 619, line1: "தெய்வத்தான் ஆகாது எனினும் முயற்சிதன்", line2: "மெய்வருத்தக் கூலி தரும்.", meaning: "Even if fate is against you, hard work will pay the wages of your effort." },
  { number: 461, line1: "அழிவதூஉம் ஆவதூஉம் ஆகி வழிபயக்கும்", line2: "ஊதியமும் தேர்ந்து செயல்.", meaning: "Consider the costs, the returns, and the final profit before starting a task." },
  { number: 467, line1: "எண்ணித் துணிக கருமம் துணிந்தபின்", line2: "எண்ணுவம் என்பது இழுக்கு.", meaning: "Think deeply before acting; second-guessing after starting is a mistake." },
  { number: 400, line1: "கேடில் விழுச்செல்வம் கல்வி யொருவற்கு", line2: "மாடல்ல மற்றை யவை.", meaning: "Education is the truest, imperishable wealth a person can have." },
  { number: 10, line1: "பிறவிப் பெருங்கடல் நீந்துவர் நீந்தார்", line2: "இறைவன் அடிசேரா தார்.", meaning: "Those who surrender to the divine will cross the ocean of life safely." },
  { number: 397, line1: "யாதானும் நாடாமால் ஊராமால் என்னொருவன்", line2: "சாந்துணையுங் கல்லாத வாறு.", meaning: "The learned are welcome everywhere; why then do some remain unlearned?" },
  { number: 111, line1: "நன்றி மறப்பது நன்றன்று நன்றல்லது", line2: "அன்றே மறப்பது நன்று.", meaning: "It is wrong to forget a good deed; it is good to instantly forgive a wrong." },
  { number: 212, line1: "தாளாற்றித் தந்த பொருளெல்லாம் தக்கார்க்கு", line2: "வேளாண்மை செய்தற் பொருட்டு.", meaning: "Wealth earned through hard work is meant to help those who are deserving." },
  { number: 2, line1: "கற்றதனால் ஆய பயனென்கொல் வாலறிவன்", line2: "நற்றாள் தொழாஅர் எனின்.", meaning: "What is the use of learning if one does not surrender to pure wisdom." },
  { number: 3, line1: "மலர்மிசை ஏகினான் மாணடி சேர்ந்தார்", line2: "நிலமிசை நீடுவாழ் வார்.", meaning: "Those who seek the feet of the divine will live long on earth." },
  { number: 462, line1: "தெரிந்த இனத்தொடு தேர்ந்தெண்ணிச் செய்வார்க்கு", line2: "அரும்பொருள் யாதொன்றும் இல்.", meaning: "Nothing is impossible for those who act after careful thought." },
  { number: 591, line1: "உள்ளம் உடைமை உடைமை பொருளுடைமை", line2: "நில்லாது நீங்கி விடும்.", meaning: "True wealth is the strength of mind; material wealth will vanish." }
];

const ThirukkuralCard = () => {
  const [randomKural] = useState(() => {
    return thirukkurals[Math.floor(Math.random() * thirukkurals.length)];
  });

  return (
    <div className="w-full flex justify-center mb-6 z-20">
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        className="relative group w-full"
        style={{
          maxWidth: '460px',
          background: 'rgba(255,255,255,0.88)',
          backdropFilter: 'blur(18px)',
          WebkitBackdropFilter: 'blur(18px)',
          border: '1px solid rgba(59,130,246,0.14)',
          boxShadow: '0 12px 28px rgba(15,23,42,0.07)',
          borderRadius: '20px',
          padding: '12px 14px',
        }}
      >
        <div className="absolute inset-0 bg-blue-400/5 rounded-[20px] blur-[15px] animate-pulse pointer-events-none" />
        <div className="relative z-10 flex flex-col gap-1.5">
          
          {/* Top row: Title and Badge */}
          <div className="w-full flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_6px_rgba(59,130,246,0.6)]" />
              <span style={{ color: '#2563EB', fontSize: '13px', fontWeight: 800 }}>
                இன்றைய திருக்குறள்
              </span>
            </div>
            <div
              style={{
                background: 'linear-gradient(135deg, #2563EB, #06B6D4)',
                color: '#FFFFFF',
                fontSize: '11px',
                fontWeight: 700,
                padding: '3px 10px',
                borderRadius: '999px'
              }}
            >
              குறள் {randomKural.number}
            </div>
          </div>
          
          {/* Middle row: Tamil Kural */}
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.6 } } }}
            className="flex flex-col gap-0.5 mt-1"
          >
            <motion.p variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }} style={{ color: '#0F172A', fontSize: '16px', fontWeight: 800, lineHeight: 1.35, fontFamily: 'system-ui, "Noto Sans Tamil", sans-serif' }} className="m-0 text-center">
              {randomKural.line1}
            </motion.p>
            <motion.p variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }} style={{ color: '#0F172A', fontSize: '16px', fontWeight: 800, lineHeight: 1.35, fontFamily: 'system-ui, "Noto Sans Tamil", sans-serif' }} className="m-0 text-center">
              {randomKural.line2}
            </motion.p>
          </motion.div>

          {/* Bottom row: Meaning */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.0, ease: "easeOut" }}
            className="mt-1 text-center"
          >
            <p style={{ color: '#64748B', fontSize: '13px', lineHeight: 1.5 }} className="m-0 font-medium">
              “{randomKural.meaning}”
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default ThirukkuralCard;
