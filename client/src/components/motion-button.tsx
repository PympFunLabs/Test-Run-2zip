import { forwardRef } from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface MotionButtonProps extends Omit<HTMLMotionProps<"button">, "ref"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glow";
  size?: "default" | "sm" | "lg" | "icon";
  children: React.ReactNode;
}

const MotionButton = forwardRef<HTMLButtonElement, MotionButtonProps>(
  ({ variant = "primary", size = "default", className, children, ...props }, ref) => {
    const baseStyles = "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 disabled:pointer-events-none disabled:opacity-50";
    
    const variants = {
      primary: "bg-cyan text-black border border-cyan/50 shadow-lg shadow-cyan/20",
      secondary: "bg-white dark:bg-gray-900 text-foreground border border-border",
      outline: "border-2 border-cyan text-cyan bg-transparent",
      ghost: "text-foreground bg-transparent",
      glow: "bg-gradient-to-r from-cyan to-cyan/80 text-black border border-cyan/50 shadow-lg shadow-cyan/40",
    };

    const sizes = {
      default: "h-10 px-6 py-2 text-sm",
      sm: "h-8 px-4 text-xs",
      lg: "h-12 px-8 text-base",
      icon: "h-10 w-10",
    };

    return (
      <motion.button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        whileHover={{ 
          scale: 1.02,
          y: -2,
        }}
        whileTap={{ 
          scale: 0.98,
          y: 0,
        }}
        transition={{ 
          type: "spring", 
          stiffness: 400, 
          damping: 17 
        }}
        {...props}
      >
        {variant === "glow" && (
          <motion.div
            className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan/50 to-cyan/30 blur-xl"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </motion.button>
    );
  }
);

MotionButton.displayName = "MotionButton";

export { MotionButton };
