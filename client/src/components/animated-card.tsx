import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedCardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  variant?: "default" | "glow" | "gradient" | "hover3d";
  children: React.ReactNode;
  delay?: number;
}

export function AnimatedCard({ 
  variant = "default", 
  className, 
  children, 
  delay = 0,
  ...props 
}: AnimatedCardProps) {
  const baseStyles = "relative rounded-xl border bg-card text-card-foreground overflow-visible";
  
  const variants = {
    default: "border-border shadow-sm",
    glow: "border-cyan/30 shadow-lg shadow-cyan/10",
    gradient: "border-cyan/20 bg-gradient-to-br from-white to-cyan/5 dark:from-gray-900 dark:to-cyan/10",
    hover3d: "border-border shadow-md",
  };

  if (variant === "hover3d") {
    return (
      <motion.div
        className={cn(baseStyles, variants[variant], className)}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay }}
        whileHover={{ 
          rotateX: 5,
          rotateY: -5,
          scale: 1.02,
          boxShadow: "0 20px 40px rgba(0, 245, 255, 0.15)",
        }}
        style={{ transformStyle: "preserve-3d", perspective: 1000 }}
        {...props}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      className={cn(baseStyles, variants[variant], className)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ 
        y: -4,
        boxShadow: variant === "glow" 
          ? "0 20px 40px rgba(0, 245, 255, 0.2)" 
          : "0 10px 30px rgba(0, 0, 0, 0.1)",
      }}
      {...props}
    >
      {variant === "glow" && (
        <motion.div
          className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyan/20 to-cyan/10 blur-xl -z-10"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}
      {children}
    </motion.div>
  );
}

export function FloatingElement({ 
  children, 
  className,
  amplitude = 10,
  duration = 3,
}: { 
  children: React.ReactNode; 
  className?: string;
  amplitude?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={className}
      animate={{ 
        y: [-amplitude, amplitude, -amplitude],
      }}
      transition={{ 
        duration,
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
    >
      {children}
    </motion.div>
  );
}

export function PulseGlow({ 
  className,
  color = "cyan",
}: { 
  className?: string;
  color?: string;
}) {
  return (
    <motion.div
      className={cn(
        "absolute rounded-full blur-3xl",
        color === "cyan" ? "bg-cyan/30" : `bg-${color}/30`,
        className
      )}
      animate={{ 
        scale: [1, 1.2, 1],
        opacity: [0.3, 0.6, 0.3],
      }}
      transition={{ 
        duration: 4,
        repeat: Infinity, 
        ease: "easeInOut" 
      }}
    />
  );
}

export function ParticleField({ count = 20 }: { count?: number }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 2,
    duration: Math.random() * 3 + 2,
    delay: Math.random() * 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-cyan/30"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [-20, 20, -20],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}
