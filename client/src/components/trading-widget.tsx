import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useWallet, useWalletModal } from "@/components/wallet-context";
import { useToast } from "@/hooks/use-toast";
import { ArrowDownUp, Settings2, Info } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { Token } from "@shared/schema";

interface TradingWidgetProps {
  token: Token;
  onTrade?: (type: "buy" | "sell", amount: number) => void;
}

export function TradingWidget({ token, onTrade }: TradingWidgetProps) {
  const [tradeType, setTradeType] = useState<"buy" | "sell">("buy");
  const [amount, setAmount] = useState("");
  const [slippage, setSlippage] = useState(1);
  const [showSettings, setShowSettings] = useState(false);
  const { wallet } = useWallet();
  const { setVisible } = useWalletModal();
  const { toast } = useToast();

  const isBuy = tradeType === "buy";
  const inputLabel = isBuy ? "SOL" : token.symbol;
  const outputLabel = isBuy ? token.symbol : "SOL";

  const calculateOutput = () => {
    const inputAmount = parseFloat(amount) || 0;
    if (isBuy) {
      return inputAmount / token.currentPrice;
    }
    return inputAmount * token.currentPrice;
  };

  const outputAmount = calculateOutput();
  const feeAmount = (parseFloat(amount) || 0) * (token.tradingFee / 100);

  const handleTrade = () => {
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

    onTrade?.(tradeType, inputAmount);
    toast({
      title: `${isBuy ? "Buy" : "Sell"} order placed`,
      description: `${isBuy ? "Buying" : "Selling"} ${inputAmount} ${inputLabel}`,
    });
    setAmount("");
  };

  const quickAmounts = isBuy ? [0.1, 0.5, 1, 5] : [25, 50, 75, 100];

  return (
    <Card className="p-6 border border-border" data-testid="widget-trading">
      <div className="flex items-center justify-between mb-6">
        <div className="flex rounded-lg border border-border overflow-hidden">
          <button
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              isBuy
                ? "bg-cyan text-cyan-foreground"
                : "bg-transparent text-foreground hover:bg-secondary"
            }`}
            onClick={() => setTradeType("buy")}
            data-testid="button-trade-buy"
          >
            Buy
          </button>
          <button
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              !isBuy
                ? "bg-cyan text-cyan-foreground"
                : "bg-transparent text-foreground hover:bg-secondary"
            }`}
            onClick={() => setTradeType("sell")}
            data-testid="button-trade-sell"
          >
            Sell
          </button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          onClick={() => setShowSettings(!showSettings)}
          data-testid="button-trade-settings"
        >
          <Settings2 className="w-4 h-4" />
        </Button>
      </div>

      {showSettings && (
        <div className="mb-6 p-4 bg-secondary/50 rounded-lg">
          <div className="flex items-center gap-2 mb-3">
            <Label className="text-sm">Slippage Tolerance</Label>
            <Tooltip>
              <TooltipTrigger>
                <Info className="w-3.5 h-3.5 text-muted-foreground" />
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-sm">Maximum price movement you'll accept</p>
              </TooltipContent>
            </Tooltip>
          </div>
          <div className="flex items-center gap-4">
            <Slider
              value={[slippage]}
              onValueChange={([value]) => setSlippage(value)}
              min={0.1}
              max={5}
              step={0.1}
              className="flex-1"
              data-testid="slider-slippage"
            />
            <span className="text-sm font-mono w-12 text-right">{slippage}%</span>
          </div>
        </div>
      )}

      <div className="space-y-4">
        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block">
            You Pay
          </Label>
          <div className="relative">
            <Input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="pr-16 text-lg font-mono h-12"
              data-testid="input-trade-amount"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
              {inputLabel}
            </div>
          </div>

          <div className="flex gap-2 mt-2">
            {quickAmounts.map((qa) => (
              <Button
                key={qa}
                variant="outline"
                size="sm"
                onClick={() => setAmount(qa.toString())}
                className="flex-1 text-xs"
                data-testid={`button-quick-amount-${qa}`}
              >
                {isBuy ? `${qa} SOL` : `${qa}%`}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
            <ArrowDownUp className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        <div>
          <Label className="text-xs uppercase tracking-wide text-muted-foreground mb-2 block">
            You Receive
          </Label>
          <div className="relative">
            <Input
              type="text"
              value={outputAmount.toFixed(6)}
              readOnly
              className="pr-16 text-lg font-mono h-12 bg-secondary/30"
              data-testid="input-trade-output"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground">
              {outputLabel}
            </div>
          </div>
        </div>

        <div className="pt-4 space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Price</span>
            <span className="font-mono">
              1 {token.symbol} = ${token.currentPrice.toFixed(6)}
            </span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Trading Fee ({token.tradingFee}%)</span>
            <span className="font-mono">{feeAmount.toFixed(6)} {inputLabel}</span>
          </div>
          <div className="flex justify-between text-muted-foreground">
            <span>Max Slippage</span>
            <span className="font-mono">{slippage}%</span>
          </div>
        </div>

        <Button
          className="w-full h-12 text-base bg-cyan text-cyan-foreground"
          onClick={handleTrade}
          data-testid="button-execute-trade"
        >
          {wallet.connected
            ? `${isBuy ? "Buy" : "Sell"} ${token.symbol}`
            : "Connect Wallet"}
        </Button>
      </div>
    </Card>
  );
}
