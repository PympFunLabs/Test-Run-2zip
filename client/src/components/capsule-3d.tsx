import { motion } from "framer-motion";

interface Capsule3DProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function Capsule3D({ size = "lg", className = "" }: Capsule3DProps) {
  const sizeClasses = {
    sm: "w-32 h-32",
    md: "w-48 h-48",
    lg: "w-64 h-64",
  };

  return (
    <div 
      className={`relative ${sizeClasses[size]} ${className}`}
      style={{ perspective: "1000px" }}
      data-testid="capsule-3d"
    >
      <motion.div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
        animate={{
          rotateY: [0, 360],
          rotateX: [0, 15, 0, -15, 0],
        }}
        transition={{
          rotateY: { duration: 20, repeat: Infinity, ease: "linear" },
          rotateX: { duration: 8, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            className="w-full h-full relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "linear-gradient(135deg, #00F5FF 0%, #00A8B0 50%, #006670 100%)",
                boxShadow: "0 0 60px rgba(0, 245, 255, 0.5), 0 0 120px rgba(0, 245, 255, 0.3), inset 0 0 30px rgba(255, 255, 255, 0.2)",
                transform: "translateZ(20px)",
              }}
            />
            
            <div
              className="absolute inset-[10%] rounded-full"
              style={{
                background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.4) 0%, transparent 50%)",
                transform: "translateZ(25px)",
              }}
            />
            
            <div
              className="absolute top-[15%] left-[20%] w-[25%] h-[15%] rounded-full"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0.1) 100%)",
                transform: "translateZ(30px) rotateX(-15deg)",
                filter: "blur(2px)",
              }}
            />
            
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "linear-gradient(180deg, transparent 40%, rgba(0,0,0,0.3) 100%)",
                transform: "translateZ(21px)",
              }}
            />
            
            <div
              className="absolute inset-0 rounded-full opacity-50"
              style={{
                background: "linear-gradient(135deg, #008088 0%, #004450 50%, #002030 100%)",
                transform: "translateZ(-20px)",
              }}
            />
          </div>
        </motion.div>
      </motion.div>
      
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0,245,255,0.3) 0%, transparent 70%)",
          filter: "blur(20px)",
        }}
        animate={{ opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}

export function FloatingCoin({ size = "lg", className = "" }: Capsule3DProps) {
  const sizeClasses = {
    sm: "w-24 h-24",
    md: "w-40 h-40",
    lg: "w-56 h-56",
  };

  return (
    <div 
      className={`relative ${sizeClasses[size]} ${className}`}
      style={{ perspective: "1000px" }}
      data-testid="floating-coin"
    >
      <motion.div
        className="absolute inset-0"
        style={{ transformStyle: "preserve-3d" }}
        animate={{
          rotateY: [0, 360],
        }}
        transition={{
          rotateY: { duration: 10, repeat: Infinity, ease: "linear" },
        }}
      >
        <motion.div
          className="absolute inset-0"
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          <div
            className="w-full h-full relative"
            style={{ transformStyle: "preserve-3d" }}
          >
            <div
              className="absolute inset-0 rounded-full"
              style={{
                background: "linear-gradient(135deg, #00F5FF 0%, #00C4CC 30%, #009999 60%, #006666 100%)",
                boxShadow: "0 0 40px rgba(0, 245, 255, 0.6), 0 0 80px rgba(0, 245, 255, 0.3)",
                transform: "translateZ(8px)",
              }}
            />
            
            <div
              className="absolute inset-[15%] rounded-full border-4 border-white/20 flex items-center justify-center"
              style={{
                transform: "translateZ(12px)",
              }}
            >
              <span 
                className="text-3xl font-bold text-white drop-shadow-lg"
                style={{ textShadow: "0 2px 4px rgba(0,0,0,0.3)" }}
              >
                P
              </span>
            </div>
            
            <div
              className="absolute top-[10%] left-[15%] w-[30%] h-[20%] rounded-full"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.5) 0%, transparent 100%)",
                transform: "translateZ(14px)",
                filter: "blur(3px)",
              }}
            />
            
            <div
              className="absolute inset-0 rounded-full opacity-60"
              style={{
                background: "linear-gradient(135deg, #006666 0%, #004444 50%, #002222 100%)",
                transform: "translateZ(-8px)",
              }}
            />
            
            <div
              className="absolute inset-0"
              style={{
                background: "linear-gradient(90deg, transparent 0%, transparent 45%, rgba(0,200,200,0.8) 50%, transparent 55%, transparent 100%)",
                transform: "translateZ(4px)",
              }}
            />
          </div>
        </motion.div>
      </motion.div>
      
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(0,245,255,0.4) 0%, transparent 60%)",
          filter: "blur(15px)",
        }}
        animate={{ opacity: [0.4, 0.7, 0.4], scale: [1, 1.1, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
