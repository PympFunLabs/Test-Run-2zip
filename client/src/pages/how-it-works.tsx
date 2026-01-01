import { Link } from "wouter";
import { GlassCard, GlassButton, GlassBadge } from "@/components/glass-card";
import { ParticleField, PulseGlow } from "@/components/animated-card";
import { motion } from "framer-motion";
import {
  Rocket,
  Settings,
  TrendingUp,
  Gift,
  Shield,
  Globe,
  ArrowRight,
  Zap,
  Lock,
  BarChart3,
  Users,
  Coins,
  Layers,
  Code,
  FileCode,
  Sparkles,
  HelpCircle,
  Image,
  Sliders,
  Building,
  User,
  RefreshCw,
  Vault,
  LineChart,
  History,
  ArrowUpCircle,
  Droplets,
} from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function HowItWorks() {
  const launchSteps = [
    {
      step: 1,
      icon: Rocket,
      title: "Create Your Token",
      description: "Launch your memecoin in minutes with our no-code wizard. No liquidity setup, no complicated contracts required.",
      details: [
        { icon: FileCode, text: "Choose token name, symbol & supply" },
        { icon: Image, text: "Upload your logo" },
        { icon: Sliders, text: "Set initial price parameters" },
      ],
    },
    {
      step: 2,
      icon: Settings,
      title: "Configure Tokenomics",
      description: "Choose from pre-built templates or customize your own fee distribution structure.",
      details: [
        { icon: Building, text: "Platform fee (10%)" },
        { icon: User, text: "Creator fee (15-40%)" },
        { icon: RefreshCw, text: "Buyback pool (25-55%)" },
        { icon: Gift, text: "Staking rewards (15-45%)" },
        { icon: Vault, text: "Reserve fund (5%)" },
      ],
    },
    {
      step: 3,
      icon: TrendingUp,
      title: "Launch & Trade",
      description: "Your token goes live instantly with a bonding curve for price discovery. Trading begins immediately.",
      details: [
        { icon: Zap, text: "Instant liquidity via bonding curve" },
        { icon: LineChart, text: "Real-time price charts" },
        { icon: History, text: "Trade history tracking" },
      ],
    },
    {
      step: 4,
      icon: Globe,
      title: "Graduate to AMM",
      description: "When your token reaches graduation criteria, migrate to Raydium or Orca for deeper liquidity.",
      details: [
        { icon: ArrowUpCircle, text: "Automated graduation flow" },
        { icon: Droplets, text: "Liquidity pool seeding" },
        { icon: Lock, text: "Optional liquidity locking" },
      ],
    },
  ];

  const features = [
    {
      icon: Layers,
      title: "Transparent Fee Routing",
      description: "All trading fees are transparently split on-chain via Program Derived Addresses (PDAs). Every fee flow is verifiable and auditable.",
    },
    {
      icon: TrendingUp,
      title: "Automated Buyback & Burn",
      description: "The buyback treasury accumulates a portion of fees and executes controlled token purchases and burns based on preset thresholds.",
    },
    {
      icon: Gift,
      title: "Stake-to-Earn Rewards",
      description: "Holders stake tokens to earn a share of trading fee revenue. Time-weighted, gas-efficient rewards without expensive per-transfer reflections.",
    },
    {
      icon: Shield,
      title: "Safety Features",
      description: "Immutable launch parameters, optional creator vesting, timelocks on admin actions, anti-whale limits, and clear risk disclaimers built-in.",
    },
    {
      icon: BarChart3,
      title: "Market Maker Tools",
      description: "Access prebuilt MM strategies with a simulator for testing. Professional tools for managing token liquidity and price stability.",
    },
    {
      icon: Code,
      title: "Developer SDK",
      description: "Full SDK with Anchor IDLs, OpenAPI indexer documentation, and TypeScript/Python SDKs for building on top of PympFun.",
    },
  ];

  const faqItems = [
    {
      question: "What is PympFun?",
      answer: "PympFun is a Solana-native memecoin launchpad that combines instant one-click token creation with real, verifiable utility features like automated buyback, staking rewards, and transparent fee splits.",
    },
    {
      question: "How much does it cost to launch a token?",
      answer: "Launching a token on PympFun only requires paying Solana network transaction fees (typically less than 0.01 SOL). There are no upfront platform fees - we earn from the trading fee splits you configure.",
    },
    {
      question: "What is a bonding curve?",
      answer: "A bonding curve is a mathematical formula that determines token price based on supply. As more tokens are bought, the price increases predictably. This provides instant liquidity without needing traditional order books.",
    },
    {
      question: "How do creator fees work?",
      answer: "When you launch a token, you configure a creator fee percentage (15-40%). This percentage of every trade is automatically sent to your wallet. You earn passive income as your community trades.",
    },
    {
      question: "What is token graduation?",
      answer: "Graduation is when a token transitions from the bonding curve to a decentralized AMM like Raydium or Orca. This happens when the token reaches certain criteria (market cap, volume, etc.) and provides deeper liquidity.",
    },
    {
      question: "Is PympFun audited?",
      answer: "PympFun's smart contracts are designed with security as a priority with audit-ready architecture. All fee flows use immutable PDAs and admin actions have timelocks for transparency.",
    },
    {
      question: "How do staking rewards work?",
      answer: "A portion of trading fees goes to the staking pool. Token holders can stake their tokens to earn a proportional share of these fees. Rewards are time-weighted and claimable on-chain.",
    },
    {
      question: "Can I customize the fee structure?",
      answer: "Yes! You can choose from pre-built tokenomics templates or fully customize the fee distribution between platform, creator, buyback pool, staking rewards, and reserve fund.",
    },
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

  return (
    <div className="min-h-full">
      <section className="relative py-16 lg:py-24 overflow-hidden bg-gradient-to-br from-white via-white to-cyan/20">
        <ParticleField count={25} />
        <PulseGlow className="w-[600px] h-[600px] top-0 right-0 -translate-y-1/4 translate-x-1/4" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GlassBadge variant="cyan" animate className="mb-4 mx-auto">
              <HelpCircle className="w-3 h-3" />
              Learn More
            </GlassBadge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              How <span className="text-cyan">PympFun</span> Works
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              The responsible launchpad for Solana. Launch your memecoin in minutes with built-in utility that actually rewards your community.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/create">
                <GlassButton variant="cyan" size="lg">
                  <Rocket className="w-4 h-4" />
                  Launch Your Token
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>
              </Link>
              <Link href="/tokens">
                <GlassButton variant="outline" size="lg">
                  Explore Tokens
                </GlassButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Launch in 4 Simple Steps</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From idea to live token in minutes. No coding required.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {launchSteps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative"
              >
                {index < launchSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-cyan/50 to-transparent z-0" />
                )}
                <div className="glass-card p-6 rounded-xl h-full relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <motion.div
                      whileHover={{ rotate: 360, scale: 1.1 }}
                      transition={{ duration: 0.5 }}
                      className="w-12 h-12 rounded-xl glass-cyan flex items-center justify-center"
                    >
                      <step.icon className="w-6 h-6 text-cyan" />
                    </motion.div>
                    <div className="w-8 h-8 rounded-full bg-cyan/10 flex items-center justify-center">
                      <span className="text-cyan font-bold">{step.step}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{step.description}</p>
                  <ul className="space-y-2">
                    {step.details.map((detail, i) => (
                      <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                        <detail.icon className="w-3 h-3 text-cyan flex-shrink-0" />
                        {detail.text}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-gradient-to-b from-cyan/5 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Platform Features</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Everything you need to launch and grow your memecoin community
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card p-6 rounded-xl"
              >
                <motion.div
                  whileHover={{ rotate: 10, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="w-12 h-12 rounded-xl glass-cyan flex items-center justify-center mb-4"
                >
                  <feature.icon className="w-6 h-6 text-cyan" />
                </motion.div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-4">Frequently Asked Questions</h2>
            <p className="text-muted-foreground">
              Got questions? We've got answers.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Accordion type="single" collapsible className="space-y-3">
              {faqItems.map((item, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="glass-card rounded-xl px-6 border-0"
                >
                  <AccordionTrigger className="text-left font-medium hover:text-cyan transition-colors">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </section>

      <section className="py-16 sm:py-20 bg-gradient-to-br from-cyan/5 via-white to-cyan/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card p-8 sm:p-12 rounded-2xl text-center relative overflow-hidden"
          >
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan/10 via-transparent to-cyan/10"
              animate={{ x: ["-100%", "100%"] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="inline-flex items-center justify-center w-20 h-20 mb-6"
              >
                <img src="/logo.png" alt="PympFun" className="w-full h-full object-contain drop-shadow-lg" />
              </motion.div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                Ready to Launch?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Be among the first creators to launch your memecoin on PympFun. Get started in just a few clicks.
              </p>
              <Link href="/create">
                <GlassButton variant="cyan" size="lg">
                  <Sparkles className="w-4 h-4" />
                  Create Your Token Now
                  <ArrowRight className="w-4 h-4" />
                </GlassButton>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
