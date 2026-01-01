import { Link } from "wouter";
import { GlassBadge } from "@/components/glass-card";
import { TrendingUp, Activity, Droplets, Percent } from "lucide-react";
import { motion } from "framer-motion";

export interface PumpFunToken {
  mint: string;
  name: string;
  symbol: string;
  logo: string | null;
  priceUsd: number;
  priceNative: number;
  liquidity: number;
  marketCap: number;
  bondingProgress: number;
  isGraduated: boolean;
  createdAt?: Date | string | null;
  graduatedAt?: Date | string | null;
}

interface PumpFunTokenCardProps {
  token: PumpFunToken;
  index?: number;
}

export function PumpFunTokenCard({ token, index = 0 }: PumpFunTokenCardProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toFixed(0);
  };

  const formatPrice = (price: number) => {
    if (price === 0) return "$0";
    if (price < 0.000001) return `$${price.toExponential(2)}`;
    if (price < 0.0001) return `$${price.toFixed(8)}`;
    if (price < 0.01) return `$${price.toFixed(6)}`;
    if (price < 1) return `$${price.toFixed(4)}`;
    return `$${price.toFixed(2)}`;
  };

  const getTimeAgo = (date: Date | string | null | undefined) => {
    if (!date) return null;
    const now = new Date();
    const created = new Date(date);
    const diffMs = now.getTime() - created.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const timeAgo = getTimeAgo(token.createdAt);

  return (
    <Link href={`/token/${token.mint}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ 
          duration: 0.3, 
          delay: index * 0.03,
        }}
        whileHover={{ 
          y: -4,
          transition: { duration: 0.2 }
        }}
        whileTap={{ scale: 0.98 }}
        className="relative"
      >
        <div 
          className="p-4 rounded-xl glass-card cursor-pointer transition-all duration-200 hover:shadow-lg hover:shadow-cyan/10"
          data-testid={`card-pumpfun-token-${token.mint}`}
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan to-cyan/60 flex items-center justify-center flex-shrink-0 overflow-hidden">
              {token.logo ? (
                <img
                  src={token.logo}
                  alt={token.name}
                  className="w-10 h-10 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              ) : (
                <span className="text-white font-bold text-lg">
                  {token.symbol.charAt(0).toUpperCase()}
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-semibold text-foreground truncate max-w-[120px]" data-testid={`text-token-name-${token.mint}`}>
                  {token.name}
                </h3>
                <GlassBadge variant="default">
                  ${token.symbol}
                </GlassBadge>
              </div>

              <div className="mt-1 flex items-center gap-2 flex-wrap">
                {token.isGraduated ? (
                  <GlassBadge variant="cyan">
                    Graduated
                  </GlassBadge>
                ) : token.bondingProgress > 0 ? (
                  <GlassBadge variant="default">
                    <Percent className="w-2.5 h-2.5" />
                    {token.bondingProgress.toFixed(0)}%
                  </GlassBadge>
                ) : null}
                {timeAgo && (
                  <span className="text-xs text-muted-foreground">{timeAgo}</span>
                )}
              </div>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-border/50">
            <div className="flex items-center justify-between">
              <span 
                className="text-lg font-bold text-cyan font-mono"
                data-testid={`text-token-price-${token.mint}`}
              >
                {formatPrice(token.priceUsd)}
              </span>
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <TrendingUp className="w-3 h-3 text-cyan" />
                <span>MC: ${formatNumber(token.marketCap)}</span>
              </div>
            </div>

            <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <Droplets className="w-3 h-3 text-cyan" />
                <span>Liq: ${formatNumber(token.liquidity)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Activity className="w-3 h-3 text-cyan" />
                <span>{token.priceNative.toFixed(8)} SOL</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
