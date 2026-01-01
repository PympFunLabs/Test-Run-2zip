import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "ref"> {
  variant?: "default" | "cyan" | "strong" | "light";
  hover3d?: boolean;
  glow?: boolean;
  children: React.ReactNode;
  delay?: number;
}

export function GlassCard({ 
  variant = "default", 
  hover3d = false,
  glow = false,
  className, 
  children, 
  delay = 0,
  ...props 
}: GlassCardProps) {
  const variants = {
    default: "glass-card",
    cyan: "glass-cyan",
    strong: "glass-strong",
    light: "glass-light",
  };

  const hoverEffects = {
    boxShadow: hover3d 
      ? "0 16px 48px rgba(0, 245, 255, 0.2), 0 0 0 1px rgba(0, 245, 255, 0.1)" 
      : "0 12px 40px rgba(0, 245, 255, 0.15)",
  };

  return (
    <motion.div
      className={cn(
        "relative rounded-xl overflow-visible",
        variants[variant],
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={hoverEffects}
      {...props}
    >
      {glow && (
        <motion.div
          className="absolute -inset-1 rounded-xl bg-gradient-to-r from-cyan/20 via-cyan/10 to-cyan/20 blur-xl -z-10"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      )}
      {children}
    </motion.div>
  );
}

export function GlassPanel({ 
  className, 
  children,
  blur = "md",
}: { 
  className?: string; 
  children: React.ReactNode;
  blur?: "sm" | "md" | "lg" | "xl";
}) {
  const blurMap = {
    sm: "backdrop-blur-sm",
    md: "backdrop-blur-md",
    lg: "backdrop-blur-lg",
    xl: "backdrop-blur-xl",
  };

  return (
    <div 
      className={cn(
        "bg-white/60 dark:bg-black/60 border border-white/30 dark:border-white/10 rounded-xl",
        blurMap[blur],
        className
      )}
    >
      {children}
    </div>
  );
}

export function GlassButton({
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "cyan" | "outline";
  size?: "default" | "sm" | "lg" | "icon";
} & Omit<HTMLMotionProps<"button">, "ref">) {
  const variants = {
    default: "bg-cyan/15 text-cyan border border-cyan/25",
    cyan: "bg-[#00E5F5] text-black font-semibold shadow-[0_4px_14px_rgba(0,229,245,0.4)]",
    outline: "bg-white dark:bg-white/10 border border-gray-200 dark:border-white/20 text-foreground shadow-sm",
  };

  const sizes = {
    default: "h-10 px-5 text-sm",
    sm: "h-8 px-4 text-xs",
    lg: "h-12 px-8 text-base",
    icon: "h-10 w-10",
  };

  return (
    <motion.button
      className={cn(
        "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/50 focus-visible:ring-offset-2",
        variants[variant],
        sizes[size],
        className
      )}
      whileHover={{ 
        opacity: 0.92,
      }}
      whileTap={{ 
        opacity: 0.85,
      }}
      transition={{ duration: 0.1 }}
      {...props}
    >
      <span className="flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

export function GlassBadge({
  className,
  children,
  variant = "default",
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "cyan" | "success" | "warning";
  animate?: boolean;
}) {
  const variants = {
    default: "bg-gray-100 dark:bg-white/10 border-gray-200 dark:border-white/20 text-foreground",
    cyan: "bg-cyan/10 border-cyan/30 text-cyan",
    success: "bg-green-100 dark:bg-green-500/15 border-green-200 dark:border-green-500/30 text-green-600 dark:text-green-400",
    warning: "bg-yellow-100 dark:bg-yellow-500/15 border-yellow-200 dark:border-yellow-500/30 text-yellow-600 dark:text-yellow-400",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

export function GlassInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "w-full h-10 px-4 rounded-lg bg-white/50 dark:bg-black/50 backdrop-blur-md border border-white/30 dark:border-white/10 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-cyan/50 focus:border-cyan/50 transition-all",
        className
      )}
      {...props}
    />
  );
}
