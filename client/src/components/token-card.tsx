import { Link } from "wouter";
import { Badge } from "@/components/ui/badge";
import { GlassBadge } from "@/components/glass-card";
import { TrendingUp, TrendingDown, Users, Activity } from "lucide-react";
import type { Token } from "@shared/schema";
import { motion } from "framer-motion";

interface TokenCardProps {
  token: Token;
  index?: number;
}

export function TokenCard({ token, index = 0 }: TokenCardProps) {
  const priceChangePositive = token.priceChange24h >= 0;

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(2)}K`;
    return num.toFixed(2);
  };

  const formatPrice = (price: number) => {
    if (price < 0.0001) return price.toExponential(2);
    if (price < 1) return price.toFixed(6);
    return price.toFixed(4);
  };

  return (
    <Link href={`/token/${token.mint}`}>
      <motion.div
        initial={{ opacity: 0, y: 20, rotateX: -10 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ 
          duration: 0.4, 
          delay: index * 0.05,
          type: "spring",
          stiffness: 100,
        }}
        whileHover={{ 
          y: -8,
          rotateX: 5,
          rotateY: -5,
          scale: 1.02,
          transition: { duration: 0.2 }
        }}
        whileTap={{ scale: 0.98 }}
        style={{ 
          perspective: 1000,
          transformStyle: "preserve-3d",
        }}
        className="relative"
      >
        <motion.div
          className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan/30 via-cyan/10 to-cyan/30 opacity-0 blur-xl -z-10"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
        
        <div 
          className="p-4 rounded-xl glass-card cursor-pointer transition-all duration-300"
          data-testid={`card-token-${token.mint}`}
        >
          <div className="flex items-start gap-4">
            <motion.div 
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan to-cyan/60 flex items-center justify-center flex-shrink-0 shadow-lg shadow-cyan/30"
              whileHover={{ 
                rotate: [0, -10, 10, 0],
                scale: 1.1,
              }}
              transition={{ duration: 0.4 }}
            >
              {token.imageUrl ? (
                <img
                  src={token.imageUrl}
                  alt={token.name}
                  className="w-12 h-12 rounded-xl object-cover"
                />
              ) : (
                <span className="text-white font-bold text-xl drop-shadow-md">
                  {token.symbol.charAt(0)}
                </span>
              )}
            </motion.div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-foreground truncate" data-testid={`text-token-name-${token.mint}`}>
                  {token.name}
                </h3>
                <GlassBadge variant="default">
                  ${token.symbol}
                </GlassBadge>
                {token.isGraduated && (
                  <GlassBadge variant="cyan" animate>
                    Graduated
                  </GlassBadge>
                )}
              </div>

              <div className="mt-2 flex items-center gap-4 flex-wrap">
                <div className="flex items-center gap-1">
                  <motion.span 
                    className="text-lg font-bold text-cyan font-mono"
                    data-testid={`text-token-price-${token.mint}`}
                    animate={{ 
                      textShadow: [
                        "0 0 0 transparent",
                        "0 0 8px rgba(0,245,255,0.5)",
                        "0 0 0 transparent",
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    ${formatPrice(token.currentPrice)}
                  </motion.span>
                  <motion.span
                    className={`text-sm font-medium flex items-center gap-0.5 ${
                      priceChangePositive ? "text-green-500" : "text-red-500"
                    }`}
                    data-testid={`text-token-change-${token.mint}`}
                    initial={{ x: -5, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    {priceChangePositive ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {Math.abs(token.priceChange24h).toFixed(2)}%
                  </motion.span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-4 text-sm text-muted-foreground">
                <motion.div 
                  className="flex items-center gap-1"
                  whileHover={{ scale: 1.05, color: "#00F5FF" }}
                >
                  <Activity className="w-3.5 h-3.5 text-cyan" />
                  <span>MC: ${formatNumber(token.marketCap)}</span>
                </motion.div>
                <motion.div 
                  className="flex items-center gap-1"
                  whileHover={{ scale: 1.05, color: "#00F5FF" }}
                >
                  <Users className="w-3.5 h-3.5 text-cyan" />
                  <span>{token.holders} holders</span>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
