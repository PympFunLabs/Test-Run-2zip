import { GlassBadge } from "@/components/glass-card";
import { ParticleField, PulseGlow } from "@/components/animated-card";
import { motion } from "framer-motion";
import {
  Gift,
  Lock,
  Clock,
  Sparkles,
  Shield,
  Coins,
} from "lucide-react";

export default function Staking() {
  const features = [
    {
      icon: <Lock className="w-6 h-6 text-cyan" />,
      title: "Stake Tokens",
      description: "Lock your tokens to earn a share of trading fee revenue from the platform.",
    },
    {
      icon: <Gift className="w-6 h-6 text-cyan" />,
      title: "Earn Rewards",
      description: "Time-weighted rewards distributed on-chain with no expensive per-transfer reflections.",
    },
    {
      icon: <Clock className="w-6 h-6 text-cyan" />,
      title: "Flexible Lock Periods",
      description: "Choose your staking duration - longer locks earn higher APY rewards.",
    },
    {
      icon: <Shield className="w-6 h-6 text-cyan" />,
      title: "Secure & Transparent",
      description: "All staking contracts are audited and rewards are verifiable on-chain.",
    },
  ];

  return (
    <div className="min-h-full">
      <section className="relative py-12 lg:py-20 overflow-hidden bg-gradient-to-br from-white via-white to-cyan/20">
        <ParticleField count={20} />
        <PulseGlow className="w-[500px] h-[500px] top-0 right-0 -translate-y-1/4 translate-x-1/4" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <GlassBadge variant="cyan" animate className="mb-4 mx-auto">
              <Sparkles className="w-3 h-3" />
              Coming Soon
            </GlassBadge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
              Staking <span className="text-cyan">Rewards</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-sm sm:text-base mb-8">
              Stake your tokens to earn a share of trading fee revenue. Time-weighted rewards distributed on-chain with no expensive per-transfer reflections.
            </p>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-2xl p-8 sm:p-12 max-w-xl mx-auto mb-12"
            >
              <div className="w-20 h-20 rounded-full glass-cyan flex items-center justify-center mx-auto mb-6">
                <Coins className="w-10 h-10 text-cyan" />
              </div>
              <h2 className="text-xl sm:text-2xl font-bold mb-3">Staking Coming Soon</h2>
              <p className="text-muted-foreground text-sm sm:text-base">
                We're building a secure and transparent staking system. Stay tuned for updates on when you can start earning rewards by staking your tokens.
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid sm:grid-cols-2 gap-4 sm:gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="glass-card rounded-xl p-6 text-left"
              >
                <div className="w-12 h-12 rounded-lg glass-cyan flex items-center justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
