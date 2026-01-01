import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { GlassBadge } from "@/components/glass-card";
import { AnimatedStatCard } from "@/components/animated-stats";
import { ParticleField } from "@/components/animated-card";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { 
  TrendingUp, 
  Activity, 
  Coins, 
  BarChart3,
  Zap,
  ArrowUp,
  ArrowDown,
  Flame,
  Droplets,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

interface PumpFunToken {
  mint: string;
  name: string;
  symbol: string;
  logo: string | null;
  priceUsd: number;
  liquidity: number;
  marketCap: number;
  bondingProgress: number;
  isGraduated: boolean;
  volume24h?: number;
  priceChange24h?: number;
}

export default function Analytics() {
  const { data: leaderboardTokens = [], isLoading: leaderboardLoading, isError: leaderboardError } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/leaderboard"],
    refetchInterval: 60000,
    retry: 2,
  });

  const { data: trendingTokens = [], isLoading: trendingLoading } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/trending"],
    refetchInterval: 30000,
    retry: 2,
  });

  const { data: newTokens = [] } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/new"],
    refetchInterval: 30000,
    retry: 2,
  });

  const { data: graduatedTokens = [] } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/graduated"],
    refetchInterval: 60000,
    retry: 2,
  });

  const { data: bondingTokens = [] } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/bonding"],
    refetchInterval: 30000,
    retry: 2,
  });

  const isLoading = leaderboardLoading || trendingLoading;

  const totalLiquidity = trendingTokens.reduce((sum, t) => sum + (t.liquidity || 0), 0);
  const totalMarketCap = leaderboardTokens.reduce((sum, t) => sum + (t.marketCap || 0), 0);
  const totalVolume = leaderboardTokens.reduce((sum, t) => sum + (t.volume24h || 0), 0);
  const avgPriceChange = leaderboardTokens.length > 0 
    ? leaderboardTokens.reduce((sum, t) => sum + (t.priceChange24h || 0), 0) / leaderboardTokens.length 
    : 0;

  const topByVolume = [...leaderboardTokens]
    .sort((a, b) => (b.volume24h || 0) - (a.volume24h || 0))
    .slice(0, 5);

  const topByLiquidity = [...trendingTokens]
    .sort((a, b) => (b.liquidity || 0) - (a.liquidity || 0))
    .slice(0, 5);

  const tokenDistribution = [
    { name: "Graduated", value: graduatedTokens.length, color: "#00F5FF" },
    { name: "Bonding", value: bondingTokens.length, color: "#00B3BB" },
    { name: "New", value: newTokens.length, color: "#007777" },
  ];

  const volumeChartData = topByVolume.map(t => ({
    name: t.symbol.length > 6 ? t.symbol.slice(0, 6) + "..." : t.symbol,
    volume: t.volume24h || 0,
  }));

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (leaderboardError) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-white to-cyan/10 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="glass-card rounded-xl p-12 text-center">
            <AlertCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h2 className="text-xl font-semibold mb-2">Failed to load analytics</h2>
            <p className="text-muted-foreground">Please try again later.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-cyan/10">
      <section className="relative py-8 overflow-hidden">
        <ParticleField count={15} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                >
                  <BarChart3 className="w-6 h-6 sm:w-8 sm:h-8 text-cyan" />
                </motion.div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">Analytics</h1>
                <GlassBadge variant="cyan" animate className="ml-2">
                  <RefreshCw className="w-3 h-3" />
                  Live
                </GlassBadge>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground">
                Real-time Pump.fun market data and token statistics
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
            <AnimatedStatCard
              icon={<Droplets className="w-4 h-4 text-cyan" />}
              label="Total Liquidity"
              value={totalLiquidity}
              prefix="$"
              delay={0.1}
            />
            <AnimatedStatCard
              icon={<Flame className="w-4 h-4 text-cyan" />}
              label="24h Volume"
              value={totalVolume}
              prefix="$"
              delay={0.2}
            />
            <AnimatedStatCard
              icon={<Coins className="w-4 h-4 text-cyan" />}
              label="Total Market Cap"
              value={totalMarketCap}
              prefix="$"
              delay={0.3}
            />
            <AnimatedStatCard
              icon={<TrendingUp className="w-4 h-4 text-cyan" />}
              label="Avg Price Change"
              value={avgPriceChange}
              suffix="%"
              delay={0.4}
            />
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid lg:grid-cols-3 gap-4 sm:gap-6"
          >
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="glass-card rounded-xl p-4 sm:p-6">
                <div className="flex items-center justify-between mb-4 sm:mb-6">
                  <h3 className="text-base sm:text-lg font-semibold flex items-center gap-2">
                    <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-cyan" />
                    Top Volume (24h)
                  </h3>
                </div>
                {isLoading ? (
                  <Skeleton className="h-48 sm:h-64 w-full" />
                ) : volumeChartData.length > 0 ? (
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={volumeChartData}>
                      <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                      <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}K`} />
                      <Tooltip 
                        formatter={(value: number) => [formatNumber(value), "Volume"]}
                        contentStyle={{ 
                          backgroundColor: "rgba(255,255,255,0.95)", 
                          border: "1px solid #e5e7eb",
                          borderRadius: "8px",
                          fontSize: "12px"
                        }}
                      />
                      <Bar dataKey="volume" fill="#00F5FF" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-48 sm:h-64 flex items-center justify-center text-muted-foreground">
                    No data available
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="glass-card rounded-xl p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold mb-4 sm:mb-6 flex items-center gap-2">
                  <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-cyan" />
                  Token Status
                </h3>
                {isLoading ? (
                  <Skeleton className="h-48 w-full" />
                ) : (
                  <>
                    <ResponsiveContainer width="100%" height={180}>
                      <PieChart>
                        <Pie
                          data={tokenDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={70}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {tokenDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value: number, name: string) => [`${value} tokens`, name]}
                          contentStyle={{ 
                            backgroundColor: "rgba(255,255,255,0.95)", 
                            border: "1px solid #e5e7eb",
                            borderRadius: "8px",
                            fontSize: "12px"
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="space-y-2 mt-4">
                      {tokenDistribution.map((item) => (
                        <div key={item.name} className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div 
                              className="w-3 h-3 rounded-full" 
                              style={{ backgroundColor: item.color }}
                            />
                            <span>{item.name}</span>
                          </div>
                          <span className="font-medium">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid md:grid-cols-2 gap-4 sm:gap-6 mt-4 sm:mt-6"
          >
            <motion.div variants={itemVariants}>
              <div className="glass-card rounded-xl p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold mb-4 flex items-center gap-2">
                  <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-cyan" />
                  Top by Volume
                </h3>
                {isLoading ? (
                  <div className="space-y-3">
                    {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {topByVolume.map((token, index) => (
                      <Link key={token.mint} href={`/token/${token.mint}`}>
                        <motion.div 
                          className="flex items-center gap-3 p-3 rounded-lg glass-light cursor-pointer"
                          whileHover={{ x: 4 }}
                        >
                          <span className="text-sm font-medium text-muted-foreground w-5">
                            #{index + 1}
                          </span>
                          <div className="w-8 h-8 rounded-full glass-cyan flex items-center justify-center overflow-hidden flex-shrink-0">
                            {token.logo ? (
                              <img src={token.logo} alt={token.name} className="w-8 h-8 object-cover" />
                            ) : (
                              <span className="text-xs font-bold text-cyan">{token.symbol[0]}</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{token.name}</p>
                            <p className="text-xs text-muted-foreground">${token.symbol}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-sm">{formatNumber(token.volume24h || 0)}</p>
                            <p className={`text-xs flex items-center gap-0.5 justify-end ${(token.priceChange24h || 0) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                              {(token.priceChange24h || 0) >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                              {Math.abs(token.priceChange24h || 0).toFixed(1)}%
                            </p>
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="glass-card rounded-xl p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold mb-4 flex items-center gap-2">
                  <Droplets className="w-4 h-4 sm:w-5 sm:h-5 text-cyan" />
                  Top by Liquidity
                </h3>
                {isLoading ? (
                  <div className="space-y-3">
                    {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-12 w-full" />)}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {topByLiquidity.map((token, index) => (
                      <Link key={token.mint} href={`/token/${token.mint}`}>
                        <motion.div 
                          className="flex items-center gap-3 p-3 rounded-lg glass-light cursor-pointer"
                          whileHover={{ x: 4 }}
                        >
                          <span className="text-sm font-medium text-muted-foreground w-5">
                            #{index + 1}
                          </span>
                          <div className="w-8 h-8 rounded-full glass-cyan flex items-center justify-center overflow-hidden flex-shrink-0">
                            {token.logo ? (
                              <img src={token.logo} alt={token.name} className="w-8 h-8 object-cover" />
                            ) : (
                              <span className="text-xs font-bold text-cyan">{token.symbol[0]}</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-sm truncate">{token.name}</p>
                            <p className="text-xs text-muted-foreground">${token.symbol}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-medium text-sm">{formatNumber(token.liquidity || 0)}</p>
                            <p className="text-xs text-muted-foreground">
                              {token.isGraduated ? (
                                <span className="text-cyan">Graduated</span>
                              ) : (
                                `${(token.bondingProgress || 0).toFixed(0)}% Bonding`
                              )}
                            </p>
                          </div>
                        </motion.div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate="visible"
            className="mt-4 sm:mt-6"
          >
            <div className="glass-card rounded-xl p-4 sm:p-6">
              <h3 className="text-base sm:text-lg font-semibold mb-4 flex items-center gap-2">
                <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-cyan" />
                Recently Launched
              </h3>
              {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {[1,2,3,4,5].map(i => <Skeleton key={i} className="h-20 w-full" />)}
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {newTokens.slice(0, 10).map((token) => (
                    <Link key={token.mint} href={`/token/${token.mint}`}>
                      <motion.div 
                        className="p-3 rounded-lg glass-light cursor-pointer text-center"
                        whileHover={{ scale: 1.02 }}
                      >
                        <div className="w-10 h-10 rounded-full glass-cyan flex items-center justify-center mx-auto mb-2 overflow-hidden">
                          {token.logo ? (
                            <img src={token.logo} alt={token.name} className="w-10 h-10 object-cover" />
                          ) : (
                            <span className="text-sm font-bold text-cyan">{token.symbol[0]}</span>
                          )}
                        </div>
                        <p className="font-medium text-sm truncate">{token.symbol}</p>
                        <p className="text-xs text-muted-foreground truncate">{token.name}</p>
                      </motion.div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
