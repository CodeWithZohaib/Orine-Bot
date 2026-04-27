import { motion, AnimatePresence } from "framer-motion";
import Orb from "../reactbits/Orb";

const MarsOrb = ({ showChat, setShowChat, children }) => {
  const handleOrbClick = () => {
    if (!showChat) {
      setShowChat(true);
    }
  };

  return (
    <motion.div
      className="relative flex items-center justify-center cursor-pointer w-[300px] h-[300px] md:w-[400px] md:h-[400px] lg:w-[500px] lg:h-[500px]"
      animate={{
        width: showChat ? "80vw" : undefined,
        height: showChat ? "80vh" : undefined,
        cursor: showChat ? "default" : "pointer"
      }}
      transition={{
        type: "spring",
        damping: 25,
        stiffness: 120,
        duration: 0.8
      }}
      onClick={handleOrbClick}
      style={{
        maxWidth: showChat ? "90vw" : undefined,
        maxHeight: showChat ? "90vh" : undefined
      }}
    >
      {/* Orb Background - Always visible */}
      <motion.div
        className="absolute inset-0 z-0"
        animate={{
          scale: showChat ? 1 : 1
        }}
        transition={{
          type: "spring",
          damping: 25,
          stiffness: 120,
          duration: 0.8
        }}
      >
        <Orb
          hue={240}
          hoverIntensity={0.8}
          rotateOnHover={!showChat}
          forceHoverState={showChat}
        />
      </motion.div>
      
      {/* ORINE Text - Only visible when not in chat mode */}
      <AnimatePresence>
        {!showChat && (
          <motion.div
            className="z-10 text-white font-bold text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl select-none"
            initial={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 0.8,
              transition: { duration: 0.3 }
            }}
            animate={{
              textShadow: [
                "0 0 15px rgba(255,255,255,0.5)",
                "0 0 30px rgba(255,255,255,0.8)",
                "0 0 15px rgba(255,255,255,0.5)"
              ],
              scale: [1, 1.05, 1]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            whileHover={{
              textShadow: "0 0 40px rgba(82, 39, 255, 0.9)",
              scale: 1.1,
              transition: { duration: 0.3 }
            }}
            style={{
              fontFamily: 'Orbitron, monospace',
              fontWeight: 900
            }}
          >
            ORINE
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chat Interface - Only visible when expanded */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            className="absolute inset-0 z-20 rounded-full overflow-hidden"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{
              delay: 0.3,
              duration: 0.5
            }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MarsOrb;