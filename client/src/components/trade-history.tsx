import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import type { Trade } from "@shared/schema";

interface TradeHistoryProps {
  trades: Trade[];
  tokenSymbol: string;
}

export function TradeHistory({ trades, tokenSymbol }: TradeHistoryProps) {
  const formatTime = (timestamp: Date | string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`;
  };

  return (
    <Card className="border border-border" data-testid="panel-trade-history">
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold">Recent Trades</h3>
      </div>

      <div className="divide-y divide-border max-h-96 overflow-y-auto">
        {trades.length === 0 ? (
          <div className="p-8 text-center text-muted-foreground">
            No trades yet
          </div>
        ) : (
          trades.map((trade, index) => {
            const isBuy = trade.type === "buy";
            return (
              <div
                key={trade.id}
                className="p-4 flex items-center justify-between gap-4 hover:bg-secondary/30 transition-colors"
                data-testid={`trade-item-${index}`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      isBuy ? "bg-cyan/20" : "bg-destructive/20"
                    }`}
                  >
                    {isBuy ? (
                      <ArrowUpRight className="w-4 h-4 text-cyan" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-destructive" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={isBuy ? "default" : "destructive"}
                        className={isBuy ? "bg-cyan text-cyan-foreground" : ""}
                      >
                        {isBuy ? "Buy" : "Sell"}
                      </Badge>
                      <span className="text-sm text-muted-foreground font-mono">
                        {truncateAddress(trade.walletAddress)}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {formatTime(trade.timestamp)}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-mono font-medium">
                    {trade.amount.toFixed(4)} {tokenSymbol}
                  </p>
                  <p className="text-sm text-muted-foreground font-mono">
                    ${trade.totalValue.toFixed(2)}
                  </p>
                </div>
              </div>
            );
          })
        )}
      </div>
    </Card>
  );
}
