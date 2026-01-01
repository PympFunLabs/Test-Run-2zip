import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { HolderDistribution } from "@shared/schema";

interface HolderTableProps {
  holders: HolderDistribution[];
  tokenSymbol: string;
}

export function HolderTable({ holders, tokenSymbol }: HolderTableProps) {
  const { toast } = useToast();

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  };

  const copyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    toast({
      title: "Address copied",
      description: "Wallet address copied to clipboard",
    });
  };

  const formatBalance = (balance: number) => {
    if (balance >= 1000000) return `${(balance / 1000000).toFixed(2)}M`;
    if (balance >= 1000) return `${(balance / 1000).toFixed(2)}K`;
    return balance.toFixed(2);
  };

  return (
    <Card className="border border-border overflow-hidden" data-testid="table-holders">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-secondary/50">
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Rank
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Address
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Balance
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Share
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {holders.map((holder, index) => (
              <tr
                key={holder.address}
                className="border-t border-border hover:bg-secondary/30 transition-colors"
                data-testid={`row-holder-${index}`}
              >
                <td className="px-4 py-3">
                  <span className="font-medium">#{index + 1}</span>
                </td>
                <td className="px-4 py-3">
                  <span className="font-mono text-cyan">{truncateAddress(holder.address)}</span>
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="font-mono">
                    {formatBalance(holder.balance)} {tokenSymbol}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <div className="w-16 h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-cyan"
                        style={{ width: `${Math.min(holder.percentage, 100)}%` }}
                      />
                    </div>
                    <span className="font-mono text-sm">{holder.percentage.toFixed(2)}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => copyAddress(holder.address)}
                      data-testid={`button-copy-holder-${index}`}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        window.open(`https://solscan.io/account/${holder.address}`, "_blank")
                      }
                      data-testid={`button-view-holder-${index}`}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
