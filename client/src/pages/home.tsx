import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { PumpFunTokenCard, type PumpFunToken } from "@/components/pumpfun-token-card";
import { ParticleField, PulseGlow } from "@/components/animated-card";
import { GlassButton, GlassBadge } from "@/components/glass-card";
import { AnimatedStatCard } from "@/components/animated-stats";
import { motion } from "framer-motion";
import {
  Rocket,
  TrendingUp,
  ArrowRight,
  Zap,
  Shield,
  Gift,
  Code,
  FileCode,
  Globe,
  Lock,
  BarChart3,
  Layers,
  Cpu,
  Sparkles,
  Droplets,
} from "lucide-react";

export default function Home() {
  const { data: trendingTokens = [], isLoading: tokensLoading } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/trending"],
    refetchInterval: 30000,
  });

  const { data: bondingTokens = [] } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/bonding"],
    refetchInterval: 30000,
  });

  const { data: graduatedTokens = [] } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/graduated"],
    refetchInterval: 30000,
  });

  const displayTokens = trendingTokens.slice(0, 6);
  
  const totalLiquidity = [...trendingTokens, ...graduatedTokens].reduce((sum, t) => sum + t.liquidity, 0);
  const totalTokens = new Set([
    ...trendingTokens.map(t => t.mint),
    ...bondingTokens.map(t => t.mint),
    ...graduatedTokens.map(t => t.mint),
  ]).size;

  const keyCapabilities = [
    { icon: Layers, title: "Verifiable Fee Routing", desc: "Transparent on-chain PDAs for all fee flows" },
    { icon: TrendingUp, title: "Buyback Engine", desc: "Deterministic buyback with DEX CPI (auditable)" },
    { icon: Gift, title: "Stake-to-Earn Pools", desc: "Gas-efficient holder rewards on Solana" },
    { icon: Globe, title: "AMM Migration", desc: "Assisted graduation + liquidity locking" },
    { icon: BarChart3, title: "MM Strategies", desc: "Prebuilt strategies with simulator" },
    { icon: Shield, title: "Anti-Rug Guards", desc: "Anti-whale and safety by default" },
  ];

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

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1);
    if (num >= 1000) return (num / 1000).toFixed(0);
    return num.toFixed(0);
  };

  return (
    <div className="min-h-full">
      <section className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-white via-white to-cyan/20">
        <ParticleField count={30} />
        <PulseGlow className="w-[600px] h-[600px] top-0 right-0 -translate-y-1/4 translate-x-1/4" />
        <PulseGlow className="w-[400px] h-[400px] bottom-0 left-0 translate-y-1/4 -translate-x-1/4" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, type: "spring" }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <GlassBadge variant="cyan" animate className="mb-4">
                  <Sparkles className="w-3 h-3" />
                  Solana Native Launchpad
                </GlassBadge>
              </motion.div>
              
              <motion.h1 
                className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <span className="text-foreground">Pymp</span>
                <motion.span 
                  className="text-cyan inline-block"
                  animate={{ 
                    textShadow: [
                      "0 0 20px rgba(0,245,255,0.5)",
                      "0 0 40px rgba(0,245,255,0.8)",
                      "0 0 20px rgba(0,245,255,0.5)",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Fun
                </motion.span>
              </motion.h1>
              
              <motion.p 
                className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-lg"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Next-gen memecoin launchpad. One-click token creation with 10+ built-in utility features that actually reward your community.
              </motion.p>
              <motion.p 
                className="text-sm text-muted-foreground mb-8 max-w-lg italic"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
              >
                Instant Meme Launches, Real Holder Utility - The Responsible Launchpad for Solana
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Link href="/create">
                  <GlassButton variant="cyan" size="lg" data-testid="button-start-now">
                    <Rocket className="w-4 h-4" />
                    Start Now
                    <ArrowRight className="w-4 h-4" />
                  </GlassButton>
                </Link>
                <Link href="/tokens">
                  <GlassButton variant="outline" size="lg" data-testid="button-explore">
                    Explore Tokens
                  </GlassButton>
                </Link>
              </motion.div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotateY: -30 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 1, delay: 0.4, type: "spring" }}
              className="flex justify-center"
              style={{ perspective: 1000 }}
            >
              <div className="relative">
                <motion.img 
                  src="/logo.png" 
                  alt="PympFun" 
                  className="w-48 h-48 sm:w-64 sm:h-64 lg:w-80 lg:h-80 object-contain drop-shadow-2xl"
                  animate={{ 
                    y: [0, -15, 0],
                    rotateZ: [-2, 2, -2],
                  }}
                  transition={{ 
                    duration: 4, 
                    repeat: Infinity, 
                    ease: "easeInOut" 
                  }}
                />
                <motion.div
                  className="absolute -inset-8 rounded-full bg-gradient-to-r from-cyan/30 to-cyan/10 blur-3xl -z-10"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-10 glass-header relative overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan/5 via-transparent to-cyan/5"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <AnimatedStatCard
              icon={<TrendingUp className="w-4 h-4 text-cyan" />}
              label="Total Liquidity"
              value={totalLiquidity}
              prefix="$"
              delay={0.1}
            />
            <AnimatedStatCard
              icon={<Zap className="w-4 h-4 text-cyan" />}
              label="Live Tokens"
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
              icon={<BarChart3 className="w-4 h-4 text-cyan" />}
              label="Graduated"
              value={graduatedTokens.length}
              delay={0.4}
            />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gradient-to-b from-white to-cyan/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div 
            className="flex items-center justify-between gap-4 mb-8"
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-2">Live from Pump.fun</h2>
              <p className="text-muted-foreground">Real-time tokens with highest liquidity</p>
            </div>
            <Link href="/tokens">
              <GlassButton variant="outline" data-testid="button-view-all">
                View All
                <ArrowRight className="w-4 h-4" />
              </GlassButton>
            </Link>
          </motion.div>
          
          {tokensLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="p-4 rounded-xl glass-card animate-pulse">
                  <div className="h-16 bg-white/30 dark:bg-white/10 rounded mb-4" />
                  <div className="h-4 bg-white/30 dark:bg-white/10 rounded w-2/3 mb-2" />
                  <div className="h-4 bg-white/30 dark:bg-white/10 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : displayTokens.length > 0 ? (
            <motion.div 
              className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {displayTokens.map((token, index) => (
                <motion.div
                  key={token.mint}
                  variants={itemVariants}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <PumpFunTokenCard token={token} index={index} />
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <div className="text-center py-12 glass-card rounded-xl">
              <p className="text-muted-foreground">Loading live tokens from Pump.fun...</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-white/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Key Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to launch and grow your memecoin community
            </p>
          </motion.div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Rocket, title: "One-Click Token Launch", desc: "Deploy a new token and bonding-curve market in minutes. Choose a tokenomics template or customize fee splits before launch." },
              { icon: Layers, title: "Configurable Fee Splits", desc: "Trading fees are transparently split on-chain between platform treasury, creator allotment, buyback pool, and staking rewards." },
              { icon: TrendingUp, title: "Automated Buyback & Burn", desc: "Accumulated buyback treasury executes controlled purchases and burns based on verifiable thresholds and swap strategies." },
              { icon: Gift, title: "Stake-to-Earn Rewards", desc: "Holders stake tokens to earn a share of fee revenue - time-weighted and claimable on-chain. No expensive per-transfer reflections." },
              { icon: Globe, title: "AMM Graduation", desc: "When criteria are met, tokens can 'graduate' to AMM pools (Raydium/Orca) with helper flows for pool seeding and liquidity locking." },
              { icon: Shield, title: "Safety Built-In", desc: "Immutable launch parameters, optional creator vesting/locking, timelocks on admin actions, and clear risk disclaimers." },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  boxShadow: "0 12px 40px rgba(0, 245, 255, 0.15)",
                }}
                className="relative"
              >
                <motion.div
                  className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan/20 via-cyan/5 to-cyan/20 opacity-0 blur-xl -z-10"
                  whileHover={{ opacity: 1 }}
                />
                <div className="p-6 h-full rounded-xl glass-card">
                  <div className="w-12 h-12 rounded-lg glass-cyan flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-cyan" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-gradient-to-br from-cyan/5 via-white to-cyan/10 relative overflow-hidden">
        <ParticleField count={15} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <GlassBadge variant="cyan" className="mb-4">
                <Cpu className="w-3 h-3" />
                About PympFun
              </GlassBadge>
              
              <h2 className="text-2xl sm:text-3xl font-bold mb-6">
                The Responsible Launchpad for Solana
              </h2>
              
              <p className="text-muted-foreground mb-6">
                PympFun is a Solana-native launchpad and aggregator that keeps the one-click spirit 
                of PumpFun while adding real, verifiable utility for creators and holders.
              </p>
              
              <p className="text-muted-foreground mb-6">
                Anyone can create a memecoin instantly - no code, no liquidity setup, no complicated contracts - 
                but every launch ships with configurable, on-chain economics: transparent fee splits, 
                automated buyback & burn, staking pools for holder rewards, and optional migration to AMM liquidity.
              </p>

              <motion.div 
                className="space-y-3"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                {[
                  { icon: Code, text: "Anchor programs on Solana", desc: "with CPI integrations for Raydium/Orca DEXs" },
                  { icon: FileCode, text: "Full SDK & documentation", desc: "Anchor IDLs, OpenAPI indexer, and TS/Python SDKs" },
                  { icon: Lock, text: "Built for safety", desc: "Anti-rug guardrails, timelocks, and audit-ready architecture" },
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    className="flex items-start gap-3 p-3 rounded-lg glass-light"
                    variants={itemVariants}
                    whileHover={{ boxShadow: "0 6px 20px rgba(0, 245, 255, 0.12)" }}
                  >
                    <item.icon className="w-5 h-5 text-cyan mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-muted-foreground">
                      <span className="font-medium text-foreground">{item.text}</span> {item.desc}
                    </p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="grid grid-cols-2 gap-4">
                {keyCapabilities.map((cap, index) => (
                  <motion.div 
                    key={cap.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ boxShadow: "0 8px 28px rgba(0, 245, 255, 0.15)" }}
                    className="p-4 rounded-xl glass-card"
                  >
                    <div className="w-8 h-8 rounded-lg glass-cyan flex items-center justify-center mb-2">
                      <cap.icon className="w-4 h-4 text-cyan" />
                    </div>
                    <h4 className="font-medium text-sm mb-1">{cap.title}</h4>
                    <p className="text-xs text-muted-foreground">{cap.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-r from-cyan/20 via-cyan/10 to-cyan/20 blur-2xl -z-10"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
            
            <div className="p-8 sm:p-12 rounded-2xl glass-card relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyan/10 via-transparent to-cyan/10"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
              />
              <div className="text-center max-w-2xl mx-auto relative">
                <motion.div
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="inline-flex items-center justify-center w-20 h-20 mb-6"
                >
                  <img src="/logo.png" alt="PympFun" className="w-full h-full object-contain drop-shadow-lg" />
                </motion.div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                  Ready to Launch Your Token?
                </h2>
                <p className="text-muted-foreground mb-8">
                  Be among the first creators to launch your memecoin on PympFun.
                  Get started in just a few clicks.
                </p>
                <Link href="/create">
                  <GlassButton variant="cyan" size="lg" data-testid="button-cta-create">
                    <Sparkles className="w-4 h-4" />
                    Create Your Token
                    <ArrowRight className="w-4 h-4" />
                  </GlassButton>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
