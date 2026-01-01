import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { GlassBadge, GlassCard, GlassButton } from "@/components/glass-card";
import { ParticleField } from "@/components/animated-card";
import { motion } from "framer-motion";
import {
  Copy,
  ExternalLink,
  TrendingUp,
  TrendingDown,
  Activity,
  Coins,
  Clock,
  Droplets,
  ArrowUpDown,
  Percent,
  BarChart3,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import pumpFunLogo from "@assets/Pump_Fun_logo_PNG_(3)_1767015193178.png";

interface PumpFunTokenDetail {
  mint: string;
  name: string;
  symbol: string;
  logo: string | null;
  description: string | null;
  decimals: number;
  totalSupply: number;
  priceUsd: number;
  priceNative: number;
  marketCap: number;
  priceChange24h: number;
  volume24h: number;
  liquidity: number;
  bondingProgress: number;
  isGraduated: boolean;
  exchange: string;
  pairs: {
    exchange: string;
    pairAddress: string;
    pairLabel: string;
    price: number;
    volume24h: number;
    liquidity: number;
    priceChange24h: number;
  }[];
}

interface PumpFunSwap {
  id: string;
  type: "buy" | "sell";
  walletAddress: string;
  amount: number;
  price: number;
  totalValue: number;
  timestamp: Date;
  signature?: string;
}

export default function TokenDetail() {
  const { mint } = useParams<{ mint: string }>();
  const { toast } = useToast();

  const { data: token, isLoading: tokenLoading, isError: tokenError, error: tokenErrorMsg } = useQuery<PumpFunTokenDetail>({
    queryKey: ["/api/pumpfun/token", mint],
    refetchInterval: 30000,
    retry: 2,
  });

  const { data: swaps = [], isError: swapsError } = useQuery<PumpFunSwap[]>({
    queryKey: ["/api/pumpfun/token", mint, "swaps"],
    enabled: !!token,
    refetchInterval: 30000,
    retry: 2,
  });

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    toast({
      title: "Address copied",
      description: "Contract address copied to clipboard",
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  const formatPrice = (price: number) => {
    if (price === 0) return "$0";
    if (price < 0.000001) return `$${price.toExponential(2)}`;
    if (price < 0.0001) return `$${price.toFixed(8)}`;
    if (price < 0.01) return `$${price.toFixed(6)}`;
    if (price < 1) return `$${price.toFixed(4)}`;
    return `$${price.toFixed(2)}`;
  };

  const formatTimeAgo = (date: Date | string) => {
    const now = new Date();
    const d = new Date(date);
    const diffMs = now.getTime() - d.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  if (tokenLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-white to-cyan/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="space-y-6">
            <Skeleton className="h-24 w-full rounded-xl" />
            <div className="grid md:grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <Skeleton key={i} className="h-24 rounded-xl" />
              ))}
            </div>
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Skeleton className="h-96 w-full rounded-xl" />
              </div>
              <Skeleton className="h-96 w-full rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tokenError || !token) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-white to-cyan/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="glass-card rounded-xl p-12 text-center">
            <h2 className="text-xl font-semibold mb-2">
              {tokenError ? "Failed to load token" : "Token not found"}
            </h2>
            <p className="text-muted-foreground mb-4">
              {tokenError 
                ? "There was an error loading the token data. Please try again later."
                : "The token you're looking for doesn't exist or couldn't be loaded."}
            </p>
            <p className="text-sm text-muted-foreground font-mono">
              Address: {mint}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const priceChangePositive = token.priceChange24h >= 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-cyan/10 py-8 relative overflow-hidden">
      <ParticleField count={15} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div 
          className="mb-6 glass-card rounded-xl p-4 sm:p-6 overflow-hidden"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-start gap-3 sm:gap-4 min-w-0">
              <motion.div 
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-cyan to-cyan/60 flex items-center justify-center flex-shrink-0 overflow-hidden"
                whileHover={{ scale: 1.05 }}
              >
                {token.logo ? (
                  <img
                    src={token.logo}
                    alt={token.name}
                    className="w-12 h-12 sm:w-16 sm:h-16 object-cover"
                  />
                ) : (
                  <span className="text-white font-bold text-xl sm:text-2xl">
                    {token.symbol.charAt(0).toUpperCase()}
                  </span>
                )}
              </motion.div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-lg sm:text-2xl font-bold truncate" data-testid="text-token-name">
                    {token.name}
                  </h1>
                  <GlassBadge variant="default">
                    ${token.symbol}
                  </GlassBadge>
                  {token.isGraduated ? (
                    <GlassBadge variant="cyan">Graduated</GlassBadge>
                  ) : token.bondingProgress > 0 ? (
                    <GlassBadge variant="warning">
                      <Percent className="w-3 h-3" />
                      {token.bondingProgress.toFixed(0)}%
                    </GlassBadge>
                  ) : null}
                </div>
                <div className="flex items-center gap-1 sm:gap-2 mt-1 flex-wrap">
                  <span className="text-xs sm:text-sm text-muted-foreground font-mono">
                    {token.mint.slice(0, 8)}...{token.mint.slice(-8)}
                  </span>
                  <div className="flex items-center gap-0.5">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() => copyAddress(token.mint)}
                      data-testid="button-copy-mint"
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() =>
                        window.open(`https://solscan.io/token/${token.mint}`, "_blank")
                      }
                      data-testid="button-view-explorer"
                    >
                      <ExternalLink className="w-3 h-3" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-6 w-6"
                      onClick={() =>
                        window.open(`https://pump.fun/${token.mint}`, "_blank")
                      }
                      data-testid="button-view-pumpfun"
                    >
                      <img src={pumpFunLogo} alt="Pump.fun" className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div>
                <p className="text-sm text-muted-foreground">Price</p>
                <div className="flex items-center gap-2">
                  <motion.span 
                    className="text-2xl font-bold text-cyan font-mono" 
                    data-testid="text-current-price"
                    animate={{ 
                      textShadow: [
                        "0 0 0 transparent",
                        "0 0 10px rgba(0,245,255,0.5)",
                        "0 0 0 transparent",
                      ]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {formatPrice(token.priceUsd)}
                  </motion.span>
                  <span
                    className={`text-sm font-medium flex items-center gap-0.5 ${
                      priceChangePositive ? "text-green-500" : "text-red-500"
                    }`}
                    data-testid="text-price-change"
                  >
                    {priceChangePositive ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    {Math.abs(token.priceChange24h).toFixed(2)}%
                  </span>
                </div>
                <p className="text-xs text-muted-foreground font-mono">
                  {token.priceNative.toFixed(10)} SOL
                </p>
              </div>
            </div>
          </div>

          {token.description && (
            <p className="mt-4 text-sm text-muted-foreground border-t border-border/50 pt-4">
              {token.description}
            </p>
          )}
        </motion.div>

        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="glass-card rounded-xl p-3 sm:p-4" data-testid="stat-market-cap">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg glass-cyan flex items-center justify-center flex-shrink-0">
                <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-cyan" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground uppercase truncate">Market Cap</p>
                <p className="text-sm sm:text-lg font-bold truncate">{formatNumber(token.marketCap)}</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-3 sm:p-4" data-testid="stat-volume-24h">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg glass-cyan flex items-center justify-center flex-shrink-0">
                <BarChart3 className="w-4 h-4 sm:w-5 sm:h-5 text-cyan" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground uppercase truncate">24h Volume</p>
                <p className="text-sm sm:text-lg font-bold truncate">{formatNumber(token.volume24h)}</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-3 sm:p-4" data-testid="stat-liquidity">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg glass-cyan flex items-center justify-center flex-shrink-0">
                <Droplets className="w-4 h-4 sm:w-5 sm:h-5 text-cyan" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground uppercase truncate">Liquidity</p>
                <p className="text-sm sm:text-lg font-bold truncate">{formatNumber(token.liquidity)}</p>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-xl p-3 sm:p-4" data-testid="stat-supply">
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg glass-cyan flex items-center justify-center flex-shrink-0">
                <Coins className="w-4 h-4 sm:w-5 sm:h-5 text-cyan" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] sm:text-xs text-muted-foreground uppercase truncate">Total Supply</p>
                <p className="text-sm sm:text-lg font-bold truncate">
                  {token.totalSupply >= 1000000000
                    ? `${(token.totalSupply / 1000000000).toFixed(1)}B`
                    : token.totalSupply >= 1000000
                    ? `${(token.totalSupply / 1000000).toFixed(1)}M`
                    : `${(token.totalSupply / 1000).toFixed(1)}K`}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <Tabs defaultValue="trades" className="space-y-6">
          <TabsList className="glass-light border-0 w-full sm:w-auto overflow-x-auto" data-testid="tabs-token">
            <TabsTrigger value="trades" className="text-xs sm:text-sm" data-testid="tab-trades">Trades</TabsTrigger>
            <TabsTrigger value="pairs" className="text-xs sm:text-sm" data-testid="tab-pairs">Pairs</TabsTrigger>
            <TabsTrigger value="info" className="text-xs sm:text-sm" data-testid="tab-info">Info</TabsTrigger>
          </TabsList>

          <TabsContent value="trades">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <div className="p-4 border-b border-border/50">
                <h3 className="font-semibold flex items-center gap-2">
                  <ArrowUpDown className="w-4 h-4 text-cyan" />
                  Recent Swaps
                </h3>
              </div>
              {swapsError ? (
                <div className="p-12 text-center text-muted-foreground">
                  <ArrowUpDown className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>Failed to load trades. Please try again later.</p>
                </div>
              ) : swaps.length > 0 ? (
                <div className="divide-y divide-border/50">
                  {swaps.slice(0, 20).map((swap, index) => (
                    <motion.div
                      key={swap.id || index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.02 }}
                      className="p-4 flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          swap.type === "buy" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                        }`}>
                          {swap.type === "buy" ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                        </div>
                        <div>
                          <p className="font-medium capitalize">{swap.type}</p>
                          <p className="text-xs text-muted-foreground font-mono">
                            {swap.walletAddress.slice(0, 4)}...{swap.walletAddress.slice(-4)}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium font-mono">
                          {swap.amount?.toLocaleString() ?? "0"} {token.symbol}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {formatPrice(swap.totalValue ?? 0)} @ {formatPrice(swap.price ?? 0)}
                        </p>
                      </div>
                      <div className="text-right hidden sm:block">
                        <p className="text-sm text-muted-foreground">
                          {formatTimeAgo(swap.timestamp)}
                        </p>
                        {swap.id && (
                          <button
                            onClick={() => window.open(`https://solscan.io/tx/${swap.id}`, "_blank")}
                            className="text-xs text-cyan hover:underline"
                          >
                            View TX
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center text-muted-foreground">
                  <ArrowUpDown className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>No recent trades found</p>
                </div>
              )}
            </motion.div>
          </TabsContent>

          <TabsContent value="pairs">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card rounded-xl overflow-hidden"
            >
              <div className="p-4 border-b border-border/50">
                <h3 className="font-semibold flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-cyan" />
                  Trading Pairs
                </h3>
              </div>
              {token.pairs && token.pairs.length > 0 ? (
                <div className="divide-y divide-border/50">
                  {token.pairs.map((pair, index) => (
                    <motion.div
                      key={pair.pairAddress}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="p-4 flex items-center justify-between gap-4 hover:bg-muted/30 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg glass-cyan flex items-center justify-center overflow-hidden">
                          <img src={pumpFunLogo} alt="Pump.fun" className="w-6 h-6" />
                        </div>
                        <div>
                          <p className="font-medium">{pair.exchange}</p>
                          <p className="text-xs text-muted-foreground">{pair.pairLabel}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium font-mono">{formatPrice(pair.price ?? 0)}</p>
                        <p className={`text-xs ${(pair.priceChange24h ?? 0) >= 0 ? "text-green-500" : "text-red-500"}`}>
                          {(pair.priceChange24h ?? 0) >= 0 ? "+" : ""}{(pair.priceChange24h ?? 0).toFixed(2)}%
                        </p>
                      </div>
                      <div className="text-right hidden md:block">
                        <p className="text-sm text-muted-foreground">Liquidity</p>
                        <p className="font-medium">{formatNumber(pair.liquidity ?? 0)}</p>
                      </div>
                      <div className="text-right hidden lg:block">
                        <p className="text-sm text-muted-foreground">24h Vol</p>
                        <p className="font-medium">{formatNumber(pair.volume24h ?? 0)}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => window.open(`https://solscan.io/account/${pair.pairAddress}`, "_blank")}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center text-muted-foreground">
                  <Droplets className="w-12 h-12 mx-auto mb-4 opacity-30" />
                  <p>No trading pairs found</p>
                </div>
              )}
            </motion.div>
          </TabsContent>

          <TabsContent value="info">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid md:grid-cols-2 gap-4 sm:gap-6"
            >
              <div className="glass-card rounded-xl p-4 sm:p-6 overflow-hidden">
                <h3 className="text-base sm:text-lg font-semibold mb-4">Token Details</h3>
                <div className="space-y-3 sm:space-y-4">
                  <div className="flex justify-between items-center gap-2 py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Decimals</span>
                    <span className="font-mono text-sm">{token.decimals}</span>
                  </div>
                  <div className="flex justify-between items-center gap-2 py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Exchange</span>
                    <span className="text-sm truncate max-w-[120px] sm:max-w-none">{token.exchange}</span>
                  </div>
                  <div className="flex justify-between items-center gap-2 py-2 border-b border-border/50">
                    <span className="text-sm text-muted-foreground">Status</span>
                    <GlassBadge variant={token.isGraduated ? "cyan" : "warning"}>
                      {token.isGraduated ? "Graduated" : "Bonding"}
                    </GlassBadge>
                  </div>
                  {!token.isGraduated && token.bondingProgress > 0 && (
                    <div className="py-2">
                      <div className="flex justify-between mb-2">
                        <span className="text-sm text-muted-foreground">Progress</span>
                        <span className="font-mono text-sm">{token.bondingProgress.toFixed(1)}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-cyan"
                          initial={{ width: 0 }}
                          animate={{ width: `${Math.min(token.bondingProgress, 100)}%` }}
                          transition={{ duration: 1, delay: 0.5 }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="glass-card rounded-xl p-4 sm:p-6 overflow-hidden">
                <h3 className="text-base sm:text-lg font-semibold mb-4">Contract</h3>
                <div className="p-3 sm:p-4 glass-light rounded-lg break-all font-mono text-xs sm:text-sm">
                  {token.mint}
                </div>
                <div className="flex flex-col sm:flex-row gap-2 mt-4">
                  <GlassButton
                    variant="outline"
                    onClick={() => copyAddress(token.mint)}
                    className="flex-1"
                  >
                    <Copy className="w-4 h-4" />
                    <span className="hidden sm:inline">Copy Address</span>
                    <span className="sm:hidden">Copy</span>
                  </GlassButton>
                  <GlassButton
                    variant="cyan"
                    onClick={() => window.open(`https://pump.fun/${token.mint}`, "_blank")}
                    className="flex-1"
                  >
                    <img src={pumpFunLogo} alt="Pump.fun" className="w-4 h-4" />
                    <span className="hidden sm:inline">View on Pump.fun</span>
                    <span className="sm:hidden">Pump.fun</span>
                  </GlassButton>
                </div>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
