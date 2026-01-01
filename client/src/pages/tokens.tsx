import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { PumpFunTokenCard, type PumpFunToken } from "@/components/pumpfun-token-card";
import { GlassButton, GlassBadge, GlassInput } from "@/components/glass-card";
import { AnimatedStatCard } from "@/components/animated-stats";
import { ParticleField } from "@/components/animated-card";
import { motion, AnimatePresence } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { 
  Search, 
  SlidersHorizontal, 
  ArrowUpDown, 
  TrendingUp, 
  Zap, 
  Rocket, 
  Crown,
  BarChart3,
  Flame,
  Grid3X3,
  List,
  Sparkles,
  Activity,
  Droplets,
} from "lucide-react";

type FilterTab = "all" | "trending" | "bonding" | "graduated" | "new";
type ViewMode = "grid" | "list";

export default function Tokens() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<"marketCap" | "liquidity" | "bondingProgress">("marketCap");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");

  const { data: trendingTokens = [], isLoading: trendingLoading } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/trending"],
    refetchInterval: 30000,
  });

  const { data: newTokens = [], isLoading: newLoading } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/new"],
    refetchInterval: 30000,
  });

  const { data: bondingTokens = [], isLoading: bondingLoading } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/bonding"],
    refetchInterval: 30000,
  });

  const { data: graduatedTokens = [], isLoading: graduatedLoading } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/graduated"],
    refetchInterval: 30000,
  });

  const isLoading = trendingLoading || newLoading || bondingLoading || graduatedLoading;

  const filterTabs: { id: FilterTab; label: string; icon: typeof Zap }[] = [
    { id: "all", label: "All", icon: Grid3X3 },
    { id: "trending", label: "Trending", icon: Flame },
    { id: "bonding", label: "Bonding", icon: Droplets },
    { id: "graduated", label: "Graduated", icon: Crown },
    { id: "new", label: "New", icon: Sparkles },
  ];

  const getTokensForTab = (): PumpFunToken[] => {
    switch (activeTab) {
      case "trending":
        return trendingTokens;
      case "bonding":
        return bondingTokens;
      case "graduated":
        return graduatedTokens;
      case "new":
        return newTokens;
      default:
        const allTokens = [...trendingTokens, ...bondingTokens, ...graduatedTokens, ...newTokens];
        return allTokens.reduce((acc, token) => {
          if (!acc.find(t => t.mint === token.mint)) {
            acc.push(token);
          }
          return acc;
        }, [] as PumpFunToken[]);
    }
  };

  const filteredAndSortedTokens = getTokensForTab()
    .filter((token) => {
      if (!searchQuery) return true;
      const query = searchQuery.toLowerCase();
      return token.name.toLowerCase().includes(query) || 
             token.symbol.toLowerCase().includes(query) ||
             token.mint.toLowerCase().includes(query);
    })
    .sort((a, b) => {
      let aVal: number, bVal: number;
      switch (sortBy) {
        case "liquidity":
          aVal = a.liquidity;
          bVal = b.liquidity;
          break;
        case "bondingProgress":
          aVal = a.bondingProgress;
          bVal = b.bondingProgress;
          break;
        default:
          aVal = a.marketCap;
          bVal = b.marketCap;
      }
      return sortOrder === "desc" ? bVal - aVal : aVal - bVal;
    });

  const topTokens = trendingTokens.slice(0, 3);

  const toggleSortOrder = () => {
    setSortOrder((prev) => (prev === "desc" ? "asc" : "desc"));
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`;
    return `$${num.toFixed(0)}`;
  };

  const totalTokens = new Set([
    ...trendingTokens.map(t => t.mint),
    ...newTokens.map(t => t.mint),
    ...bondingTokens.map(t => t.mint),
    ...graduatedTokens.map(t => t.mint),
  ]).size;

  const totalLiquidity = [...trendingTokens, ...graduatedTokens].reduce((sum, t) => sum + t.liquidity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-cyan/10">
      <section className="relative py-8 overflow-hidden">
        <ParticleField count={20} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-2">
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Zap className="w-8 h-8 text-cyan" />
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-bold">Pump.fun Live</h1>
              <GlassBadge variant="cyan" animate className="ml-2">
                <Activity className="w-3 h-3" />
                Real-time
              </GlassBadge>
            </div>
            <p className="text-muted-foreground">
              Live token discovery from Pump.fun - Real data, real tokens
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <AnimatedStatCard
              icon={<BarChart3 className="w-4 h-4 text-cyan" />}
              label="Total Liquidity"
              value={totalLiquidity}
              prefix="$"
              delay={0.1}
            />
            <AnimatedStatCard
              icon={<Rocket className="w-4 h-4 text-cyan" />}
              label="Tokens Found"
              value={totalTokens}
              delay={0.2}
            />
            <AnimatedStatCard
              icon={<Droplets className="w-4 h-4 text-cyan" />}
              label="In Bonding"
              value={bondingTokens.length}
              delay={0.3}
            />
            <AnimatedStatCard
              icon={<TrendingUp className="w-4 h-4 text-cyan" />}
              label="Graduated"
              value={graduatedTokens.length}
              delay={0.4}
            />
          </motion.div>

          {topTokens.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <div className="flex items-center gap-2 mb-4">
                <Flame className="w-5 h-5 text-orange-500" />
                <h2 className="text-lg font-semibold">Top Liquidity</h2>
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {topTokens.map((token, index) => (
                  <Link key={token.mint} href={`/token/${token.mint}`}>
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                      whileHover={{ scale: 1.02, y: -4 }}
                      className="p-4 rounded-xl glass-card cursor-pointer relative overflow-hidden group"
                    >
                      <div className="flex items-center gap-3 relative">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-cyan/20 to-cyan/5 font-bold text-cyan text-lg overflow-hidden">
                          {token.logo ? (
                            <img src={token.logo} alt={token.symbol} className="w-10 h-10 object-cover" />
                          ) : (
                            index + 1
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold truncate">{token.symbol}</span>
                            {token.isGraduated && (
                              <Crown className="w-3 h-3 text-yellow-500 flex-shrink-0" />
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground truncate">{token.name}</p>
                        </div>
                        <div className="text-right">
                          <div className="font-semibold text-cyan">
                            {formatNumber(token.liquidity)}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            MC: {formatNumber(token.marketCap)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card rounded-xl p-4 mb-6"
          >
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <GlassInput
                    type="search"
                    placeholder="Search by name, symbol, or address..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9 w-full"
                    data-testid="input-search-all-tokens"
                  />
                </div>

                <div className="flex gap-2 flex-wrap">
                  {filterTabs.map((tab) => (
                    <GlassButton
                      key={tab.id}
                      variant={activeTab === tab.id ? "cyan" : "ghost"}
                      size="sm"
                      onClick={() => setActiveTab(tab.id)}
                      data-testid={`button-filter-${tab.id}`}
                    >
                      <tab.icon className="w-4 h-4" />
                      <span className="hidden sm:inline">{tab.label}</span>
                    </GlassButton>
                  ))}
                </div>
              </div>

              <div className="flex gap-2 items-center">
                <Select
                  value={sortBy}
                  onValueChange={(value: "marketCap" | "liquidity" | "bondingProgress") => setSortBy(value)}
                >
                  <SelectTrigger className="w-36 glass-light border-0" data-testid="select-sort-by">
                    <SlidersHorizontal className="w-4 h-4 mr-2 text-cyan" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="marketCap">Market Cap</SelectItem>
                    <SelectItem value="liquidity">Liquidity</SelectItem>
                    <SelectItem value="bondingProgress">Bonding %</SelectItem>
                  </SelectContent>
                </Select>

                <GlassButton
                  variant="ghost"
                  size="icon"
                  onClick={toggleSortOrder}
                  data-testid="button-toggle-sort"
                >
                  <ArrowUpDown
                    className={`w-4 h-4 transition-transform ${
                      sortOrder === "asc" ? "rotate-180" : ""
                    }`}
                  />
                </GlassButton>

                <div className="hidden sm:flex gap-1 ml-2 p-1 rounded-lg glass-light">
                  <GlassButton
                    variant={viewMode === "grid" ? "cyan" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("grid")}
                    className="h-8 w-8"
                    data-testid="button-view-grid"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </GlassButton>
                  <GlassButton
                    variant={viewMode === "list" ? "cyan" : "ghost"}
                    size="icon"
                    onClick={() => setViewMode("list")}
                    className="h-8 w-8"
                    data-testid="button-view-list"
                  >
                    <List className="w-4 h-4" />
                  </GlassButton>
                </div>
              </div>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            {isLoading ? (
              <motion.div
                key="loading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className={viewMode === "grid" ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-3"}
              >
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="p-4 rounded-xl glass-card">
                    <div className="flex gap-4">
                      <Skeleton className="w-10 h-10 rounded-lg" />
                      <div className="flex-1 space-y-2">
                        <Skeleton className="h-5 w-32" />
                        <Skeleton className="h-4 w-24" />
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-border/50">
                      <Skeleton className="h-6 w-20" />
                    </div>
                  </div>
                ))}
              </motion.div>
            ) : filteredAndSortedTokens.length > 0 ? (
              <motion.div
                key="tokens"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className={viewMode === "grid" ? "grid sm:grid-cols-2 lg:grid-cols-3 gap-4" : "space-y-3"}
              >
                {filteredAndSortedTokens.map((token, index) => (
                  <motion.div key={token.mint} variants={itemVariants}>
                    {viewMode === "grid" ? (
                      <PumpFunTokenCard token={token} index={index} />
                    ) : (
                      <Link href={`/token/${token.mint}`}>
                        <motion.div
                          whileHover={{ scale: 1.01, x: 4 }}
                          className="p-4 rounded-xl glass-card cursor-pointer"
                        >
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan/20 to-cyan/5 flex items-center justify-center overflow-hidden">
                              {token.logo ? (
                                <img src={token.logo} alt={token.symbol} className="w-10 h-10 object-cover" />
                              ) : (
                                <span className="font-bold text-cyan">{token.symbol.charAt(0)}</span>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-semibold">{token.name}</span>
                                <GlassBadge variant="default" className="text-xs">
                                  {token.symbol}
                                </GlassBadge>
                                {token.isGraduated && (
                                  <Crown className="w-4 h-4 text-yellow-500" />
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground truncate">
                                {token.mint.slice(0, 8)}...{token.mint.slice(-4)}
                              </p>
                            </div>
                            <div className="text-right">
                              <div className="font-semibold text-cyan">
                                ${token.priceUsd < 0.01 ? token.priceUsd.toFixed(6) : token.priceUsd.toFixed(4)}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                MC: {formatNumber(token.marketCap)}
                              </div>
                            </div>
                            <div className="hidden md:block text-right">
                              <div className="text-sm text-muted-foreground">Liquidity</div>
                              <div className="font-semibold">{formatNumber(token.liquidity)}</div>
                            </div>
                            {!token.isGraduated && token.bondingProgress > 0 && (
                              <div className="hidden lg:block text-right">
                                <div className="text-sm text-muted-foreground">Bonding</div>
                                <div className="font-semibold">{token.bondingProgress.toFixed(0)}%</div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      </Link>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="p-12 rounded-xl glass-card text-center"
              >
                <motion.div 
                  className="w-16 h-16 mx-auto mb-4 rounded-full glass-cyan flex items-center justify-center"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Search className="w-8 h-8 text-cyan" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2">No tokens found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery
                    ? `No tokens match "${searchQuery}"`
                    : "Loading tokens from Pump.fun..."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {filteredAndSortedTokens.length > 0 && (
            <motion.div 
              className="mt-8 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-sm text-muted-foreground mb-4">
                Showing {filteredAndSortedTokens.length} tokens from Pump.fun
              </p>
              <Link href="/create">
                <GlassButton variant="cyan" data-testid="button-launch-token">
                  <Rocket className="w-4 h-4" />
                  Launch Your Token
                </GlassButton>
              </Link>
            </motion.div>
          )}
        </div>
      </section>
    </div>
  );
}
