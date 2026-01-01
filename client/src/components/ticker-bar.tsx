import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { TrendingUp } from "lucide-react";

interface PumpFunToken {
  mint: string;
  name: string;
  symbol: string;
  logo: string | null;
  priceUsd: number;
  priceNative: number;
  liquidity: number;
  marketCap: number;
  bondingProgress: number;
  isGraduated: boolean;
}

export function TickerBar() {
  const { data: tokens = [] } = useQuery<PumpFunToken[]>({
    queryKey: ["/api/pumpfun/trending"],
    refetchInterval: 30000,
  });

  const trendingTokens = tokens.slice(0, 12);

  if (trendingTokens.length === 0) {
    return null;
  }

  const formatPrice = (price: number) => {
    if (price < 0.000001) return price.toExponential(2);
    if (price < 0.01) return price.toFixed(6);
    if (price < 1) return price.toFixed(4);
    return price.toFixed(2);
  };

  const formatMarketCap = (mc: number) => {
    if (mc >= 1000000) return `$${(mc / 1000000).toFixed(1)}M`;
    if (mc >= 1000) return `$${(mc / 1000).toFixed(1)}K`;
    return `$${mc.toFixed(0)}`;
  };

  const TokenItem = ({ token, index }: { token: PumpFunToken; index: number }) => (
    <Link href={`/token/${token.mint}`}>
      <div 
        className="flex items-center gap-1.5 px-2 py-0.5 hover:bg-muted/50 rounded transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        data-testid={`ticker-token-${index}`}
      >
        {token.logo ? (
          <img 
            src={token.logo} 
            alt={token.symbol}
            className="w-4 h-4 rounded-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
        ) : null}
        <div className={`w-4 h-4 rounded-full bg-cyan flex items-center justify-center ${token.logo ? 'hidden' : ''}`}>
          <span className="text-[8px] font-bold text-white">
            {token.symbol.charAt(0).toUpperCase()}
          </span>
        </div>
        <span className="text-xs font-medium text-foreground">${token.symbol}</span>
        <span className="text-xs text-muted-foreground">
          ${formatPrice(token.priceUsd)}
        </span>
        <span className="text-xs text-cyan font-medium">
          {formatMarketCap(token.marketCap)}
        </span>
      </div>
    </Link>
  );

  return (
    <div className="overflow-hidden" data-testid="ticker-bar">
      <div className="flex items-center h-full gap-3">
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground shrink-0">
          <TrendingUp className="w-3 h-3 text-cyan" />
          <span className="font-medium">Live Pump.fun</span>
        </div>

        <div className="flex-1 overflow-hidden">
          <div className="flex items-center gap-4 animate-marquee">
            {trendingTokens.map((token, index) => (
              <TokenItem key={token.mint} token={token} index={index} />
            ))}
            {trendingTokens.map((token, index) => (
              <TokenItem key={`dup-${token.mint}`} token={token} index={index} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
