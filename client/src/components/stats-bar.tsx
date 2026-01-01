import { Card } from "@/components/ui/card";
import { TrendingUp, Coins, Users, Activity } from "lucide-react";
import type { PlatformStats } from "@shared/schema";
import { motion } from "framer-motion";

interface StatsBarProps {
  stats: PlatformStats;
}

export function StatsBar({ stats }: StatsBarProps) {
  const formatNumber = (num: number) => {
    if (num >= 1000000000) return `$${(num / 1000000000).toFixed(2)}B`;
    if (num >= 1000000) return `$${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `$${(num / 1000).toFixed(2)}K`;
    return `$${num.toFixed(2)}`;
  };

  const statItems = [
    {
      label: "Total Volume",
      value: formatNumber(stats.totalVolume),
      icon: TrendingUp,
      testId: "stat-total-volume",
    },
    {
      label: "Tokens Launched",
      value: stats.tokensLaunched.toLocaleString(),
      icon: Coins,
      testId: "stat-tokens-launched",
    },
    {
      label: "Total Holders",
      value: stats.totalHolders.toLocaleString(),
      icon: Users,
      testId: "stat-total-holders",
    },
    {
      label: "24h Volume",
      value: formatNumber(stats.volume24h),
      icon: Activity,
      testId: "stat-24h-volume",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {statItems.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
          >
            <Card className="p-4 border border-border" data-testid={stat.testId}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-cyan" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide font-semibold">
                    {stat.label}
                  </p>
                  <p className="text-xl font-bold text-foreground">{stat.value}</p>
                </div>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </div>
  );
}
