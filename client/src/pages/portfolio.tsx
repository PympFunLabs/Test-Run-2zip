import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GlassCard, GlassButton, GlassBadge } from "@/components/glass-card";
import { ParticleField, PulseGlow } from "@/components/animated-card";
import { motion } from "framer-motion";
import { useWallet } from "@/components/wallet-context";
import { useWalletModal } from "@solana/wallet-adapter-react-ui";
import {
  Wallet,
  Coins,
  TrendingUp,
  TrendingDown,
  ArrowUp,
  ArrowDown,
  Gift,
  Clock,
  BarChart3,
  History,
  ArrowRight,
  Sparkles,
  Lock,
  RefreshCw,
} from "lucide-react";

export default function Portfolio() {
  const { wallet } = useWallet();
  const { setVisible } = useWalletModal();
  const [solPrice, setSolPrice] = useState<number>(0);
  const [solPriceChange24h, setSolPriceChange24h] = useState<number>(0);
  const [isLoadingPrice, setIsLoadingPrice] = useState(true);

  // Fetch real-time SOL price from CoinGecko API
  useEffect(() => {
    const fetchSolPrice = async () => {
      try {
        setIsLoadingPrice(true);
        const response = await fetch(
          'https://api.coingecko.com/api/v3/simple/price?ids=solana&vs_currencies=usd&include_24hr_change=true'
        );
        const data = await response.json();
        if (data.solana) {
          setSolPrice(data.solana.usd);
          setSolPriceChange24h(data.solana.usd_24h_change || 0);
        }
      } catch (error) {
        console.error('Failed to fetch SOL price:', error);
        setSolPrice(0);
      } finally {
        setIsLoadingPrice(false);
      }
    };

    fetchSolPrice();
    // Refresh price every 60 seconds
    const interval = setInterval(fetchSolPrice, 60000);
    return () => clearInterval(interval);
  }, []);

  // Real SOL balance from wallet (converted from lamports to SOL)
  const solBalance = wallet.balance ? wallet.balance / 1e9 : 0;
  const solValueUsd = solBalance * solPrice;

  // Empty arrays for SPL token holdings (would need SPL token integration)
  const userStakes: { token: string; amount: number; value: number; rewards: number; apy: number }[] = [];
  const tradeHistory: { type: string; token: string; amount: number; price: number; total: number; time: string }[] = [];

  // Total portfolio value is the SOL balance value (real-time)
  const portfolioValue = solValueUsd;
  const stakingValue = userStakes.reduce((sum, s) => sum + s.value, 0);
  const totalRewards = userStakes.reduce((sum, s) => sum + s.rewards, 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  if (!wallet.connected) {
    return (
      <div className="min-h-full">
        <section className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-white via-white to-cyan/20">
          <ParticleField count={20} />
          <PulseGlow className="w-[500px] h-[500px] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
          
          <div className="relative max-w-lg mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass-card p-8 rounded-2xl"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-20 h-20 mx-auto mb-6 rounded-full glass-cyan flex items-center justify-center"
              >
                <Wallet className="w-10 h-10 text-cyan" />
              </motion.div>
              <h1 className="text-2xl sm:text-3xl font-bold mb-4">
                Connect Your <span className="text-cyan">Wallet</span>
              </h1>
              <p className="text-muted-foreground mb-8">
                Connect your Solana wallet to view your portfolio, holdings, staked positions, and trade history.
              </p>
              <GlassButton variant="cyan" size="lg" onClick={() => setVisible(true)}>
                <Wallet className="w-4 h-4" />
                Connect Wallet
              </GlassButton>
            </motion.div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="min-h-full">
      <section className="relative py-12 lg:py-16 overflow-hidden bg-gradient-to-br from-white via-white to-cyan/20">
        <ParticleField count={20} />
        <PulseGlow className="w-[500px] h-[500px] top-0 right-0 -translate-y-1/4 translate-x-1/4" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap items-center justify-between gap-4 mb-8"
          >
            <div>
              <GlassBadge variant="cyan" animate className="mb-4">
                <Wallet className="w-3 h-3" />
                Portfolio
              </GlassBadge>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2">
                Your <span className="text-cyan">Portfolio</span>
              </h1>
              <p className="text-muted-foreground font-mono text-sm">
                {wallet.address?.slice(0, 8)}...{wallet.address?.slice(-8)}
              </p>
            </div>
            <div className="flex gap-3">
              <Link href="/staking">
                <GlassButton variant="outline">
                  <Lock className="w-4 h-4" />
                  Stake Tokens
                </GlassButton>
              </Link>
              <Link href="/tokens">
                <GlassButton variant="cyan">
                  <Coins className="w-4 h-4" />
                  Buy Tokens
                </GlassButton>
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div
              className="text-center glass-card p-4 rounded-xl"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <Coins className="w-4 h-4 text-cyan" />
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Holdings Value</span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-foreground">${portfolioValue.toFixed(2)}</p>
            </motion.div>
            <motion.div
              className="text-center glass-card p-4 rounded-xl"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <Lock className="w-4 h-4 text-cyan" />
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Staked Value</span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-foreground">${stakingValue.toFixed(2)}</p>
            </motion.div>
            <motion.div
              className="text-center glass-card p-4 rounded-xl"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                {solPriceChange24h >= 0 ? <TrendingUp className="w-4 h-4 text-cyan" /> : <TrendingDown className="w-4 h-4 text-red-500" />}
                <span className="text-xs uppercase tracking-wider text-muted-foreground">24h Change</span>
              </div>
              <p className={`text-2xl sm:text-3xl font-bold ${solPriceChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {solPriceChange24h >= 0 ? '+' : ''}{solPriceChange24h.toFixed(2)}%
              </p>
            </motion.div>
            <motion.div
              className="text-center glass-card p-4 rounded-xl"
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <div className="flex items-center justify-center gap-2 mb-1">
                <Gift className="w-4 h-4 text-cyan" />
                <span className="text-xs uppercase tracking-wider text-muted-foreground">Claimable Rewards</span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-cyan">${totalRewards.toFixed(3)}</p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-8 sm:py-12 bg-gradient-to-b from-white to-cyan/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Tabs defaultValue="holdings" className="w-full">
            <TabsList className="grid w-full grid-cols-3 mb-6">
              <TabsTrigger value="holdings" className="flex items-center gap-2">
                <Coins className="w-4 h-4" />
                Holdings
              </TabsTrigger>
              <TabsTrigger value="staking" className="flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Staking
              </TabsTrigger>
              <TabsTrigger value="history" className="flex items-center gap-2">
                <History className="w-4 h-4" />
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="holdings">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                {/* SOL Balance - Real-time from wallet */}
                {solBalance > 0 && (
                  <motion.div
                    variants={itemVariants}
                    whileHover={{ scale: 1.01, x: 8 }}
                    className="glass-card p-4 rounded-xl"
                    data-testid="holding-sol"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-cyan flex items-center justify-center">
                        <img 
                          src="https://raw.githubusercontent.com/solana-labs/token-list/main/assets/mainnet/So11111111111111111111111111111111111111112/logo.png" 
                          alt="SOL" 
                          className="w-8 h-8"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="font-semibold">Solana</p>
                          <GlassBadge variant="cyan" className="text-xs">SOL</GlassBadge>
                          <GlassBadge variant="default" className="text-xs">
                            <RefreshCw className={`w-2 h-2 mr-1 ${isLoadingPrice ? 'animate-spin' : ''}`} />
                            Live
                          </GlassBadge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {solBalance.toFixed(4)} SOL @ ${solPrice.toFixed(2)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-lg">${solValueUsd.toFixed(2)}</p>
                        <p className={`text-sm flex items-center justify-end gap-1 ${solPriceChange24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                          {solPriceChange24h >= 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                          {Math.abs(solPriceChange24h).toFixed(2)}% (24h)
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Empty state when no SOL balance */}
                {solBalance === 0 && (
                  <div className="text-center py-12 glass-card rounded-xl">
                    <Coins className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-4">No holdings yet</p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Your wallet has 0 SOL. Add funds to see your balance here.
                    </p>
                    <Link href="/tokens">
                      <GlassButton variant="cyan">
                        <Sparkles className="w-4 h-4" />
                        Explore Tokens
                      </GlassButton>
                    </Link>
                  </div>
                )}
              </motion.div>
            </TabsContent>

            <TabsContent value="staking">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                {userStakes.length > 0 ? (
                  <>
                    {userStakes.map((stake, index) => (
                      <motion.div
                        key={stake.token}
                        variants={itemVariants}
                        whileHover={{ scale: 1.01, x: 8 }}
                        className="glass-card p-4 rounded-xl"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-full glass-cyan flex items-center justify-center">
                            <Lock className="w-5 h-5 text-cyan" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold">{stake.token}</p>
                              <GlassBadge variant="cyan" className="text-xs">{stake.apy}% APY</GlassBadge>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {stake.amount.toLocaleString()} staked
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">${stake.value.toFixed(2)}</p>
                            <p className="text-sm text-cyan flex items-center justify-end gap-1">
                              <Gift className="w-3 h-3" />
                              +${stake.rewards.toFixed(3)} rewards
                            </p>
                          </div>
                          <GlassButton variant="outline" size="sm">
                            Claim
                          </GlassButton>
                        </div>
                      </motion.div>
                    ))}
                    <div className="flex justify-end pt-4">
                      <GlassButton variant="cyan">
                        <Gift className="w-4 h-4" />
                        Claim All Rewards
                      </GlassButton>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 glass-card rounded-xl">
                    <Lock className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground mb-4">No staked positions yet</p>
                    <Link href="/staking">
                      <GlassButton variant="cyan">
                        <Lock className="w-4 h-4" />
                        Start Staking
                      </GlassButton>
                    </Link>
                  </div>
                )}
              </motion.div>
            </TabsContent>

            <TabsContent value="history">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="space-y-3"
              >
                {tradeHistory.length > 0 ? (
                  tradeHistory.map((trade, index) => (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="glass-card p-4 rounded-xl"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          trade.type === 'buy' ? 'bg-green-500/10' : 'bg-red-500/10'
                        }`}>
                          {trade.type === 'buy' ? (
                            <ArrowDown className="w-5 h-5 text-green-500" />
                          ) : (
                            <ArrowUp className="w-5 h-5 text-red-500" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="font-medium capitalize">{trade.type}</p>
                            <GlassBadge variant="cyan" className="text-xs">{trade.token}</GlassBadge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {trade.amount.toLocaleString()} @ ${trade.price.toFixed(6)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={`font-semibold ${trade.type === 'buy' ? 'text-green-500' : 'text-red-500'}`}>
                            {trade.type === 'buy' ? '-' : '+'}${trade.total.toFixed(2)}
                          </p>
                          <p className="text-xs text-muted-foreground flex items-center justify-end gap-1">
                            <Clock className="w-3 h-3" />
                            {trade.time}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="text-center py-12 glass-card rounded-xl">
                    <History className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No trade history yet</p>
                  </div>
                )}
              </motion.div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  );
}
