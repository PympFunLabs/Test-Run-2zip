import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { useWallet, useWalletModal } from "@/components/wallet-context";
import { useToast } from "@/hooks/use-toast";
import { Coins, TrendingUp, Clock, Gift } from "lucide-react";
import type { Token, StakingStats } from "@shared/schema";

interface StakingPanelProps {
  token: Token;
  stats: StakingStats;
  onStake?: (amount: number) => void;
  onUnstake?: (amount: number) => void;
  onClaim?: () => void;
}

export function StakingPanel({
  token,
  stats,
  onStake,
  onUnstake,
  onClaim,
}: StakingPanelProps) {
  const [mode, setMode] = useState<"stake" | "unstake">("stake");
  const [amount, setAmount] = useState("");
  const { wallet } = useWallet();
  const { setVisible } = useWalletModal();
  const { toast } = useToast();

  const isStake = mode === "stake";

  const handleAction = () => {
    if (!wallet.connected) {
      setVisible(true);
      return;
    }

    const inputAmount = parseFloat(amount);
    if (!inputAmount || inputAmount <= 0) {
      toast({
        title: "Invalid amount",
        description: "Please enter a valid amount",
        variant: "destructive",
      });
      return;
    }

    if (isStake) {
      onStake?.(inputAmount);
      toast({
        title: "Staked successfully",
        description: `Staked ${inputAmount} ${token.symbol}`,
      });
    } else {
      onUnstake?.(inputAmount);
      toast({
        title: "Unstaked successfully",
        description: `Unstaked ${inputAmount} ${token.symbol}`,
      });
    }
    setAmount("");
  };

  const handleClaim = () => {
    if (!wallet.connected) {
      setVisible(true);
      return;
    }

    onClaim?.();
    toast({
      title: "Rewards claimed",
      description: `Claimed ${stats.pendingRewards.toFixed(4)} ${token.symbol}`,
    });
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(2)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(2)}K`;
    return num.toFixed(4);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 border border-border" data-testid="stat-total-staked">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
              <Coins className="w-5 h-5 text-cyan" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Total Staked</p>
              <p className="text-lg font-bold">{formatNumber(stats.totalStaked)}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border border-border" data-testid="stat-apy">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-cyan" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">APY</p>
              <p className="text-lg font-bold text-cyan">{stats.apy.toFixed(1)}%</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border border-border" data-testid="stat-your-stake">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-cyan" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Your Stake</p>
              <p className="text-lg font-bold">{formatNumber(stats.yourStake)}</p>
            </div>
          </div>
        </Card>

        <Card className="p-4 border border-border" data-testid="stat-pending-rewards">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-cyan/10 flex items-center justify-center">
              <Gift className="w-5 h-5 text-cyan" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Pending</p>
              <p className="text-lg font-bold text-cyan">{formatNumber(stats.pendingRewards)}</p>
            </div>
          </div>
        </Card>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 border border-border" data-testid="panel-stake-unstake">
          <div className="flex rounded-lg border border-border overflow-hidden mb-6">
            <button
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                isStake
                  ? "bg-cyan text-cyan-foreground"
                  : "bg-transparent text-foreground hover:bg-secondary"
              }`}
              onClick={() => setMode("stake")}
              data-testid="button-stake-mode"
            >
              Stake
            </button>
            <button
              className={`flex-1 px-4 py-2 text-sm font-medium transition-colors ${
                !isStake
                  ? "bg-cyan text-cyan-foreground"
                  : "bg-transparent text-foreground hover:bg-secondary"
              }`}
              onClick={() => setMode("unstake")}
              data-testid="button-unstake-mode"
            >
              Unstake
            </button>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block">
                Amount ({token.symbol})
              </Label>
              <Input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                className="text-lg font-mono h-12"
                data-testid="input-stake-amount"
              />
            </div>

            <div className="flex gap-2">
              {[25, 50, 75, 100].map((pct) => (
                <Button
                  key={pct}
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    const max = isStake ? 1000 : stats.yourStake;
                    setAmount(((max * pct) / 100).toString());
                  }}
                  className="flex-1 text-xs"
                  data-testid={`button-stake-pct-${pct}`}
                >
                  {pct}%
                </Button>
              ))}
            </div>

            <Button
              className="w-full h-12 text-base bg-cyan text-cyan-foreground"
              onClick={handleAction}
              data-testid="button-stake-action"
            >
              {wallet.connected
                ? isStake
                  ? "Stake"
                  : "Unstake"
                : "Connect Wallet"}
            </Button>
          </div>
        </Card>

        <Card className="p-6 border border-border" data-testid="panel-rewards">
          <h3 className="text-lg font-semibold mb-4">Rewards</h3>

          <div className="space-y-4">
            <div className="p-4 bg-secondary/30 rounded-lg">
              <p className="text-sm text-muted-foreground mb-1">Pending Rewards</p>
              <p className="text-2xl font-bold text-cyan">
                {stats.pendingRewards.toFixed(4)} {token.symbol}
              </p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Earned</span>
                <span className="font-mono">
                  {stats.totalRewardsEarned.toFixed(4)} {token.symbol}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Estimated Daily</span>
                <span className="font-mono">
                  {((stats.yourStake * stats.apy) / 100 / 365).toFixed(4)} {token.symbol}
                </span>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Next Distribution</span>
                <span>In 4h 23m</span>
              </div>
              <Progress value={65} className="h-2" />
            </div>

            <Button
              className="w-full h-12 text-base bg-cyan text-cyan-foreground"
              onClick={handleClaim}
              disabled={stats.pendingRewards <= 0}
              data-testid="button-claim-rewards"
            >
              {wallet.connected ? "Claim Rewards" : "Connect Wallet"}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
