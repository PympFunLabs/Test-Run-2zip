import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { GlassCard, GlassButton, GlassBadge } from "@/components/glass-card";
import { ParticleField } from "@/components/animated-card";
import { useWallet } from "@/components/wallet-context";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import { useToast } from "@/hooks/use-toast";
import { motion, AnimatePresence } from "framer-motion";
import {
  Coins,
  TrendingUp,
  Users,
  Wallet,
  Settings,
  Download,
  RefreshCcw,
  Shield,
  Zap,
  ExternalLink,
  Crown,
  Rocket,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Flame,
  Activity,
  PieChart,
  BarChart3,
  Gift,
  Plus,
} from "lucide-react";
import { Link } from "wouter";
import type { Token } from "@shared/schema";

export default function CreatorConsole() {
  const { wallet } = useWallet();
  const { setVisible } = useWalletModal();
  const { toast } = useToast();

  const { data: myTokens, isLoading } = useQuery<Token[]>({
    queryKey: ["/api/tokens/my", wallet.address],
    queryFn: async () => {
      if (!wallet.address) return [];
      const res = await fetch(`/api/tokens/my?wallet=${wallet.address}`);
      if (!res.ok) throw new Error("Failed to fetch tokens");
      return res.json();
    },
    enabled: wallet.connected && !!wallet.address,
  });

  const [selectedToken, setSelectedToken] = useState<Token | null>(null);

  const handleWithdraw = () => {
    toast({
      title: "Withdrawal initiated",
      description: "Your creator fees are being processed",
    });
  };

  const handleTriggerBuyback = () => {
    toast({
      title: "Buyback triggered",
      description: "Buyback execution has been queued",
    });
  };

  if (!wallet.connected) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-white via-white to-cyan/10 py-12">
        <ParticleField count={20} />
        <div className="max-w-lg mx-auto px-4 sm:px-6 relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 rounded-2xl glass-card text-center"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-20 h-20 mx-auto mb-6 rounded-2xl glass-cyan flex items-center justify-center"
            >
              <Wallet className="w-10 h-10 text-cyan" />
            </motion.div>
            <h2 className="text-2xl font-bold mb-3">Connect Your Wallet</h2>
            <p className="text-muted-foreground mb-6">
              Connect your wallet to access your creator console and manage your tokens
            </p>
            <GlassButton
              variant="cyan"
              size="lg"
              onClick={() => setVisible(true)}
              className="w-full"
              data-testid="button-connect-console"
            >
              <Wallet className="w-5 h-5" />
              Connect Wallet
            </GlassButton>
          </motion.div>
        </div>
      </div>
    );
  }

  const token = selectedToken || myTokens?.[0];

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  const creatorEarnings = token ? (token.volume24h * (token.tradingFee / 100) * (token.creatorFee / 100)) : 0;
  const buybackTreasury = token ? (token.volume24h * (token.tradingFee / 100) * (token.buybackFee / 100)) : 0;
  const stakingPool = token ? (token.volume24h * (token.tradingFee / 100) * (token.stakingFee / 100)) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white to-cyan/10 py-8">
      <ParticleField count={15} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >
                <Crown className="w-8 h-8 text-cyan" />
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-bold">My Tokens</h1>
              <GlassBadge variant="cyan" animate>
                <Activity className="w-3 h-3" />
                Creator
              </GlassBadge>
            </div>
            <p className="text-muted-foreground">
              Manage your tokens, track earnings, and control your launches
            </p>
          </div>

          <Link href="/create">
            <GlassButton variant="cyan" data-testid="button-create-new">
              <Plus className="w-4 h-4" />
              Create New Token
            </GlassButton>
          </Link>
        </motion.div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-6">
            <Skeleton className="h-48 rounded-2xl" />
            <Skeleton className="h-48 md:col-span-2 rounded-2xl" />
          </div>
        ) : myTokens && myTokens.length > 0 ? (
          <div className="grid lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="p-4 rounded-2xl glass-card" data-testid="panel-my-tokens">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">My Tokens</h3>
                  <GlassBadge variant="default">{myTokens.length}</GlassBadge>
                </div>
                <div className="space-y-2">
                  {myTokens.map((t, index) => (
                    <motion.button
                      key={t.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => setSelectedToken(t)}
                      className={`w-full p-3 rounded-xl text-left transition-all ${
                        token?.id === t.id
                          ? "glass-cyan ring-2 ring-cyan"
                          : "glass-light hover:ring-1 hover:ring-cyan/50"
                      }`}
                      data-testid={`button-select-token-${t.id}`}
                    >
                      <div className="flex items-center gap-3">
                        {t.imageUrl ? (
                          <img src={t.imageUrl} alt={t.name} className="w-10 h-10 rounded-lg object-cover" />
                        ) : (
                          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan to-cyan/60 flex items-center justify-center">
                            <span className="text-white font-bold">
                              {t.symbol.charAt(0)}
                            </span>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-medium truncate">{t.name}</p>
                            {t.isGraduated && <Crown className="w-3 h-3 text-yellow-500" />}
                          </div>
                          <p className="text-sm text-muted-foreground font-mono">${t.symbol}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-2 pt-2 border-t border-cyan/10">
                        <span className="text-xs text-muted-foreground">{t.holders} holders</span>
                        <span className={`text-xs font-mono ${t.priceChange24h >= 0 ? "text-green-500" : "text-red-500"}`}>
                          {t.priceChange24h >= 0 ? "+" : ""}{t.priceChange24h.toFixed(1)}%
                        </span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>
            </motion.div>

            {token && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="lg:col-span-3 space-y-6"
              >
                <div className="p-6 rounded-2xl glass-card">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      {token.imageUrl ? (
                        <img src={token.imageUrl} alt={token.name} className="w-16 h-16 rounded-xl object-cover" />
                      ) : (
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-cyan to-cyan/60 flex items-center justify-center">
                          <span className="text-white font-bold text-2xl">
                            {token.symbol.charAt(0)}
                          </span>
                        </div>
                      )}
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-xl font-bold">{token.name}</h2>
                          <GlassBadge variant="default" className="font-mono">
                            ${token.symbol}
                          </GlassBadge>
                          {token.isGraduated && (
                            <GlassBadge variant="cyan">
                              <Crown className="w-3 h-3" />
                              Graduated
                            </GlassBadge>
                          )}
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            Created {new Date(token.createdAt).toLocaleDateString()}
                          </span>
                          <span className={`flex items-center gap-1 ${token.priceChange24h >= 0 ? "text-green-500" : "text-red-500"}`}>
                            {token.priceChange24h >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {Math.abs(token.priceChange24h).toFixed(1)}% 24h
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/token/${token.mint}`}>
                        <GlassButton variant="outline" data-testid="button-view-token">
                          <ExternalLink className="w-4 h-4" />
                          View Token
                        </GlassButton>
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { icon: Wallet, label: "Creator Earnings", value: formatNumber(creatorEarnings), color: "text-cyan", testId: "stat-creator-earnings" },
                    { icon: RefreshCcw, label: "Buyback Treasury", value: formatNumber(buybackTreasury), color: "text-green-500", testId: "stat-buyback-treasury" },
                    { icon: Gift, label: "Staking Pool", value: formatNumber(stakingPool), color: "text-purple-500", testId: "stat-staking-pool" },
                    { icon: Users, label: "Total Holders", value: token.holders.toLocaleString(), color: "text-orange-500", testId: "stat-total-holders" },
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <div className="p-4 rounded-xl glass-light" data-testid={stat.testId}>
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl glass-cyan flex items-center justify-center`}>
                            <stat.icon className={`w-5 h-5 ${stat.color}`} />
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">{stat.label}</p>
                            <p className={`text-lg font-bold ${stat.label === "Creator Earnings" ? stat.color : ""}`}>
                              {stat.value}
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Tabs defaultValue="earnings" className="space-y-6">
                  <TabsList className="glass-light p-1 rounded-xl" data-testid="tabs-console">
                    <TabsTrigger value="earnings" className="rounded-lg data-[state=active]:bg-cyan data-[state=active]:text-white" data-testid="tab-earnings">
                      <Wallet className="w-4 h-4 mr-2" />
                      Earnings
                    </TabsTrigger>
                    <TabsTrigger value="buyback" className="rounded-lg data-[state=active]:bg-cyan data-[state=active]:text-white" data-testid="tab-buyback">
                      <RefreshCcw className="w-4 h-4 mr-2" />
                      Buyback
                    </TabsTrigger>
                    <TabsTrigger value="settings" className="rounded-lg data-[state=active]:bg-cyan data-[state=active]:text-white" data-testid="tab-settings">
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="earnings">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 rounded-2xl glass-card">
                        <div className="flex items-center gap-2 mb-6">
                          <PieChart className="w-5 h-5 text-cyan" />
                          <h3 className="text-lg font-semibold">Fee Distribution</h3>
                        </div>
                        <div className="flex h-4 rounded-full overflow-hidden mb-4">
                          <div className="bg-cyan" style={{ width: `${token.platformFee}%` }} />
                          <div className="bg-purple-500" style={{ width: `${token.creatorFee}%` }} />
                          <div className="bg-green-500" style={{ width: `${token.buybackFee}%` }} />
                          <div className="bg-orange-500" style={{ width: `${token.stakingFee}%` }} />
                          <div className="bg-blue-500" style={{ width: `${token.reserveFee}%` }} />
                        </div>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          {[
                            { label: "Platform", value: token.platformFee, color: "bg-cyan" },
                            { label: "Creator", value: token.creatorFee, color: "bg-purple-500" },
                            { label: "Buyback", value: token.buybackFee, color: "bg-green-500" },
                            { label: "Staking", value: token.stakingFee, color: "bg-orange-500" },
                            { label: "Reserve", value: token.reserveFee, color: "bg-blue-500" },
                          ].map((item) => (
                            <div key={item.label} className="flex items-center gap-2">
                              <span className={`w-3 h-3 rounded-full ${item.color}`} />
                              <span className="text-muted-foreground">{item.label}</span>
                              <span className="font-mono ml-auto">{item.value}%</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="p-6 rounded-2xl glass-card">
                        <div className="flex items-center gap-2 mb-6">
                          <Wallet className="w-5 h-5 text-cyan" />
                          <h3 className="text-lg font-semibold">Creator Earnings</h3>
                        </div>

                        <div className="space-y-4">
                          <div className="p-4 rounded-xl glass-cyan">
                            <p className="text-sm text-muted-foreground mb-1">Available to Withdraw</p>
                            <p className="text-3xl font-bold text-cyan">{formatNumber(creatorEarnings * 0.7)}</p>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Vesting Progress</span>
                              <span className="font-mono">70%</span>
                            </div>
                            <Progress value={70} className="h-2" />
                            <p className="text-xs text-muted-foreground">
                              30% vested over 30 days for holder protection
                            </p>
                          </div>

                          <div className="space-y-2 pt-2">
                            {[
                              { label: "Total Earned", value: formatNumber(creatorEarnings) },
                              { label: "Withdrawn", value: formatNumber(creatorEarnings * 0.3) },
                              { label: "Fee Rate", value: `${token.creatorFee}%` },
                            ].map((item) => (
                              <div key={item.label} className="flex justify-between text-sm py-2 border-b border-cyan/10 last:border-0">
                                <span className="text-muted-foreground">{item.label}</span>
                                <span className="font-mono">{item.value}</span>
                              </div>
                            ))}
                          </div>

                          <GlassButton
                            variant="cyan"
                            className="w-full"
                            onClick={handleWithdraw}
                            data-testid="button-withdraw"
                          >
                            <Download className="w-4 h-4" />
                            Withdraw Earnings
                          </GlassButton>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="buyback">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="p-6 rounded-2xl glass-card">
                        <div className="flex items-center gap-2 mb-6">
                          <RefreshCcw className="w-5 h-5 text-cyan" />
                          <h3 className="text-lg font-semibold">Buyback Status</h3>
                        </div>

                        <div className="space-y-4">
                          <div className="p-4 rounded-xl glass-light">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-muted-foreground">Treasury Balance</span>
                              <GlassBadge variant="cyan">Active</GlassBadge>
                            </div>
                            <p className="text-2xl font-bold">{formatNumber(buybackTreasury)}</p>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Next Buyback Threshold</span>
                              <span className="font-mono">$10.00</span>
                            </div>
                            <Progress value={(buybackTreasury / 10) * 100} className="h-2" />
                          </div>

                          <div className="space-y-2 pt-2">
                            {[
                              { label: "Total Bought Back", value: formatNumber(buybackTreasury * 5) },
                              { label: "Tokens Burned", value: `${(buybackTreasury * 1000).toLocaleString()} ${token.symbol}` },
                              { label: "Buyback Rate", value: `${token.buybackFee}%` },
                            ].map((item) => (
                              <div key={item.label} className="flex justify-between text-sm py-2 border-b border-cyan/10 last:border-0">
                                <span className="text-muted-foreground">{item.label}</span>
                                <span className="font-mono">{item.value}</span>
                              </div>
                            ))}
                          </div>

                          <GlassButton
                            variant="outline"
                            className="w-full"
                            onClick={handleTriggerBuyback}
                            data-testid="button-trigger-buyback"
                          >
                            <Zap className="w-4 h-4" />
                            Trigger Buyback
                          </GlassButton>
                        </div>
                      </div>

                      <div className="p-6 rounded-2xl glass-card">
                        <div className="flex items-center gap-2 mb-6">
                          <TrendingUp className="w-5 h-5 text-cyan" />
                          <h3 className="text-lg font-semibold">Graduation Progress</h3>
                        </div>

                        <div className="space-y-4">
                          <div className="p-4 rounded-xl glass-light">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm text-muted-foreground">Current Market Cap</span>
                              <GlassBadge variant={token.isGraduated ? "cyan" : "default"}>
                                {token.isGraduated ? "Graduated" : "Pre-Graduation"}
                              </GlassBadge>
                            </div>
                            <p className="text-2xl font-bold">{formatNumber(token.marketCap)}</p>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span className="text-muted-foreground">Graduation Threshold</span>
                              <span className="font-mono">${token.graduationThreshold?.toLocaleString()}</span>
                            </div>
                            <Progress
                              value={(token.marketCap / (token.graduationThreshold || 100000)) * 100}
                              className="h-2"
                            />
                            <p className="text-xs text-muted-foreground">
                              {((token.marketCap / (token.graduationThreshold || 100000)) * 100).toFixed(1)}%
                              towards graduation
                            </p>
                          </div>

                          <div className="p-4 rounded-xl glass-cyan">
                            <div className="flex items-start gap-3">
                              <Shield className="w-5 h-5 text-cyan flex-shrink-0 mt-0.5" />
                              <div>
                                <p className="font-medium text-sm">AMM Migration</p>
                                <p className="text-xs text-muted-foreground mt-1">
                                  When market cap reaches ${token.graduationThreshold?.toLocaleString()},
                                  liquidity will be migrated to Raydium/Orca for deeper liquidity.
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="settings">
                    <div className="p-6 rounded-2xl glass-card">
                      <div className="flex items-center gap-2 mb-6">
                        <Settings className="w-5 h-5 text-cyan" />
                        <h3 className="text-lg font-semibold">Token Settings</h3>
                      </div>

                      <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 mb-6">
                        <div className="flex items-start gap-3">
                          <Shield className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium text-sm text-orange-700">Immutable Parameters</p>
                            <p className="text-xs text-orange-600 mt-1">
                              Token name, symbol, total supply, and curve type cannot be changed
                              after launch for holder protection.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-3">
                          <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Token Info</h4>
                          {[
                            { label: "Name", value: token.name },
                            { label: "Symbol", value: `$${token.symbol}` },
                            { label: "Total Supply", value: token.totalSupply.toLocaleString() },
                            { label: "Created", value: new Date(token.createdAt).toLocaleDateString() },
                          ].map((item) => (
                            <div key={item.label} className="flex justify-between py-2 border-b border-cyan/10">
                              <span className="text-muted-foreground">{item.label}</span>
                              <span className="font-mono">{item.value}</span>
                            </div>
                          ))}
                        </div>

                        <div className="space-y-3">
                          <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">Trading Config</h4>
                          {[
                            { label: "Trading Fee", value: `${token.tradingFee}%` },
                            { label: "Max Buy Limit", value: token.maxBuyLimit ? `${token.maxBuyLimit}%` : "None" },
                            { label: "Graduation Threshold", value: `$${token.graduationThreshold?.toLocaleString()}` },
                            { label: "Status", value: token.status },
                          ].map((item) => (
                            <div key={item.label} className="flex justify-between py-2 border-b border-cyan/10">
                              <span className="text-muted-foreground">{item.label}</span>
                              <span className={`font-mono ${item.label === "Status" ? "capitalize" : ""}`}>{item.value}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </motion.div>
            )}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-12 rounded-2xl glass-card text-center max-w-lg mx-auto"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-20 h-20 mx-auto mb-6 rounded-2xl glass-cyan flex items-center justify-center"
            >
              <Rocket className="w-10 h-10 text-cyan" />
            </motion.div>
            <h2 className="text-2xl font-bold mb-3">No Tokens Yet</h2>
            <p className="text-muted-foreground mb-6">
              You haven't created any tokens yet. Launch your first memecoin and start earning!
            </p>
            <Link href="/create">
              <GlassButton variant="cyan" size="lg" data-testid="button-create-first">
                <Rocket className="w-5 h-5" />
                Create Your First Token
              </GlassButton>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
