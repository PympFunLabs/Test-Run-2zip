import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GlassBadge } from "@/components/glass-card";
import { ParticleField, PulseGlow } from "@/components/animated-card";
import { AnimatedStatCard } from "@/components/animated-stats";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";
import {
  Trophy,
  TrendingUp,
  Flame,
  Crown,
  Medal,
  ArrowUp,
  ArrowDown,
  BarChart3,
  Droplets,
  AlertCircle,
} from "lucide-react";

interface LeaderboardToken {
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
  volume24h: number;
  priceChange24h: number;
}

export default function Leaderboard() {
  const { data: tokens = [], isLoading, isError } = useQuery<LeaderboardToken[]>({
    queryKey: ["/api/pumpfun/leaderboard"],
    refetchInterval: 60000,
    retry: 2,
  });

  const sortedByVolume = [...tokens].sort((a, b) => (b.volume24h || 0) - (a.volume24h || 0));
  const sortedByGains = [...tokens].sort((a, b) => (b.priceChange24h || 0) - (a.priceChange24h || 0));
  const sortedByLiquidity = [...tokens].sort((a, b) => (b.liquidity || 0) - (a.liquidity || 0));
  const sortedByMarketCap = [...tokens].sort((a, b) => (b.marketCap || 0) - (a.marketCap || 0));

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-500" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-400" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span className="text-sm text-muted-foreground font-medium">#{rank}</span>;
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  const TokenRow = ({ token, rank, metric }: { token: LeaderboardToken; rank: number; metric: "volume" | "gains" | "liquidity" | "marketCap" }) => (
    <motion.div
      variants={itemVariants}
      whileHover={{ scale: 1.01, x: 8 }}
      className="glass-card p-3 sm:p-4 rounded-xl"
    >
      <Link href={`/token/${token.mint}`}>
        <div className="flex items-center gap-2 sm:gap-4 cursor-pointer">
          <div className="w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center flex-shrink-0">
            {getRankIcon(rank)}
          </div>
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full glass-cyan flex items-center justify-center flex-shrink-0 overflow-hidden">
            {token.logo ? (
              <img src={token.logo} alt={token.name} className="w-10 h-10 sm:w-12 sm:h-12 object-cover" />
            ) : (
              <span className="font-bold text-sm sm:text-lg text-cyan">{token.symbol[0]}</span>
            )}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-semibold truncate text-sm sm:text-base">{token.name}</p>
              <GlassBadge variant="cyan" className="text-xs">${token.symbol}</GlassBadge>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">
              {token.isGraduated ? (
                <span className="text-cyan">Graduated</span>
              ) : token.bondingProgress > 0 ? (
                `${token.bondingProgress.toFixed(0)}% Bonding`
              ) : (
                "New"
              )}
            </p>
          </div>
          <div className="text-right flex-shrink-0">
            {metric === "volume" && (
              <>
                <p className="font-semibold text-sm sm:text-base">{formatNumber(token.volume24h || 0)}</p>
                <p className="text-xs text-muted-foreground">24h Vol</p>
              </>
            )}
            {metric === "gains" && (
              <>
                <p className={`font-semibold flex items-center gap-1 justify-end text-sm sm:text-base ${(token.priceChange24h || 0) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                  {(token.priceChange24h || 0) >= 0 ? <ArrowUp className="w-3 h-3 sm:w-4 sm:h-4" /> : <ArrowDown className="w-3 h-3 sm:w-4 sm:h-4" />}
                  {Math.abs(token.priceChange24h || 0).toFixed(1)}%
                </p>
                <p className="text-xs text-muted-foreground">24h</p>
              </>
            )}
            {metric === "liquidity" && (
              <>
                <p className="font-semibold text-sm sm:text-base">{formatNumber(token.liquidity || 0)}</p>
                <p className="text-xs text-muted-foreground">Liquidity</p>
              </>
            )}
            {metric === "marketCap" && (
              <>
                <p className="font-semibold text-sm sm:text-base">{formatNumber(token.marketCap || 0)}</p>
                <p className="text-xs text-muted-foreground">MCap</p>
              </>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );

  const LoadingSkeleton = () => (
    <div className="space-y-3">
      {[1, 2, 3, 4, 5].map((i) => (
        <Skeleton key={i} className="h-16 sm:h-20 w-full rounded-xl" />
      ))}
    </div>
  );

  return (
    <div className="min-h-full">
      <section className="relative py-8 sm:py-12 lg:py-16 overflow-hidden bg-gradient-to-br from-white via-white to-cyan/20">
        <ParticleField count={20} />
        <PulseGlow className="w-[500px] h-[500px] top-0 right-0 -translate-y-1/4 translate-x-1/4" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 sm:mb-8"
          >
            <GlassBadge variant="cyan" animate className="mb-4">
              <Trophy className="w-3 h-3" />
              Live Rankings
            </GlassBadge>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3 sm:mb-4">
              Token <span className="text-cyan">Leaderboard</span>
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
              Real-time rankings of top Pump.fun tokens by volume, gains, liquidity, and market cap.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <AnimatedStatCard
              icon={<Trophy className="w-4 h-4 text-cyan" />}
              label="Top Gainer"
              value={sortedByGains[0]?.priceChange24h || 0}
              suffix="%"
              delay={0.1}
            />
            <AnimatedStatCard
              icon={<Flame className="w-4 h-4 text-cyan" />}
              label="Top Volume"
              value={sortedByVolume[0]?.volume24h || 0}
              prefix="$"
              delay={0.2}
            />
            <AnimatedStatCard
              icon={<Droplets className="w-4 h-4 text-cyan" />}
              label="Top Liquidity"
              value={sortedByLiquidity[0]?.liquidity || 0}
              prefix="$"
              delay={0.3}
            />
            <AnimatedStatCard
              icon={<BarChart3 className="w-4 h-4 text-cyan" />}
              label="Top MCap"
              value={sortedByMarketCap[0]?.marketCap || 0}
              prefix="$"
              delay={0.4}
            />
          </div>
        </div>
      </section>

      <section className="py-6 sm:py-8 lg:py-12 bg-gradient-to-b from-white to-cyan/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {isError ? (
            <div className="glass-card rounded-xl p-8 sm:p-12 text-center">
              <AlertCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
              <h3 className="text-lg font-semibold mb-2">Failed to load leaderboard</h3>
              <p className="text-muted-foreground">Please try again later.</p>
            </div>
          ) : (
            <Tabs defaultValue="volume" className="space-y-4 sm:space-y-6">
              <TabsList className="glass-light border-0 w-full sm:w-auto overflow-x-auto" data-testid="tabs-leaderboard">
                <TabsTrigger value="volume" className="text-xs sm:text-sm" data-testid="tab-volume">
                  <Flame className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                  Volume
                </TabsTrigger>
                <TabsTrigger value="gains" className="text-xs sm:text-sm" data-testid="tab-gains">
                  <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                  Gains
                </TabsTrigger>
                <TabsTrigger value="liquidity" className="text-xs sm:text-sm" data-testid="tab-liquidity">
                  <Droplets className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                  Liquidity
                </TabsTrigger>
                <TabsTrigger value="marketcap" className="text-xs sm:text-sm" data-testid="tab-marketcap">
                  <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                  MCap
                </TabsTrigger>
              </TabsList>

              <TabsContent value="volume">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card rounded-xl p-4 sm:p-6"
                >
                  <div className="flex items-center gap-2 mb-4 sm:mb-6">
                    <Flame className="w-5 h-5 text-cyan" />
                    <h2 className="text-lg sm:text-xl font-bold">Top Volume (24h)</h2>
                  </div>
                  {isLoading ? (
                    <LoadingSkeleton />
                  ) : sortedByVolume.length > 0 ? (
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-3"
                    >
                      {sortedByVolume.slice(0, 10).map((token, index) => (
                        <TokenRow key={token.mint} token={token} rank={index + 1} metric="volume" />
                      ))}
                    </motion.div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No tokens found</p>
                  )}
                </motion.div>
              </TabsContent>

              <TabsContent value="gains">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card rounded-xl p-4 sm:p-6"
                >
                  <div className="flex items-center gap-2 mb-4 sm:mb-6">
                    <TrendingUp className="w-5 h-5 text-cyan" />
                    <h2 className="text-lg sm:text-xl font-bold">Top Gainers (24h)</h2>
                  </div>
                  {isLoading ? (
                    <LoadingSkeleton />
                  ) : sortedByGains.length > 0 ? (
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-3"
                    >
                      {sortedByGains.slice(0, 10).map((token, index) => (
                        <TokenRow key={token.mint} token={token} rank={index + 1} metric="gains" />
                      ))}
                    </motion.div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No tokens found</p>
                  )}
                </motion.div>
              </TabsContent>

              <TabsContent value="liquidity">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card rounded-xl p-4 sm:p-6"
                >
                  <div className="flex items-center gap-2 mb-4 sm:mb-6">
                    <Droplets className="w-5 h-5 text-cyan" />
                    <h2 className="text-lg sm:text-xl font-bold">Top Liquidity</h2>
                  </div>
                  {isLoading ? (
                    <LoadingSkeleton />
                  ) : sortedByLiquidity.length > 0 ? (
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-3"
                    >
                      {sortedByLiquidity.slice(0, 10).map((token, index) => (
                        <TokenRow key={token.mint} token={token} rank={index + 1} metric="liquidity" />
                      ))}
                    </motion.div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No tokens found</p>
                  )}
                </motion.div>
              </TabsContent>

              <TabsContent value="marketcap">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="glass-card rounded-xl p-4 sm:p-6"
                >
                  <div className="flex items-center gap-2 mb-4 sm:mb-6">
                    <BarChart3 className="w-5 h-5 text-cyan" />
                    <h2 className="text-lg sm:text-xl font-bold">Top Market Cap</h2>
                  </div>
                  {isLoading ? (
                    <LoadingSkeleton />
                  ) : sortedByMarketCap.length > 0 ? (
                    <motion.div
                      variants={containerVariants}
                      initial="hidden"
                      animate="visible"
                      className="space-y-3"
                    >
                      {sortedByMarketCap.slice(0, 10).map((token, index) => (
                        <TokenRow key={token.mint} token={token} rank={index + 1} metric="marketCap" />
                      ))}
                    </motion.div>
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No tokens found</p>
                  )}
                </motion.div>
              </TabsContent>
            </Tabs>
          )}
        </div>
      </section>
    </div>
  );
}
