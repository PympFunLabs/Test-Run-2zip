const MORALIS_API_KEY = process.env.MORALIS_API_KEY;
const BASE_URL = "https://solana-gateway.moralis.io";

interface MoralisTokenMetadata {
  mint: string;
  standard: string;
  name: string;
  symbol: string;
  logo: string | null;
  decimals: string;
  metaplex?: {
    metadataUri: string;
    masterEdition: boolean;
    isMutable: boolean;
    sellerFeeBasisPoints: number;
    updateAuthority: string;
    primarySaleHappened: number;
  };
  fullyDilutedValue: string;
  totalSupply: string;
  totalSupplyFormatted: string;
  links: string | null;
  description: string | null;
}

interface MoralisTokenPrice {
  tokenAddress: string;
  pairAddress: string;
  exchangeName: string;
  exchangeAddress: string;
  nativePrice: {
    value: string;
    symbol: string;
    name: string;
    decimals: number;
  };
  usdPrice: number;
}

interface MoralisPumpFunToken {
  tokenAddress: string;
  name: string;
  symbol: string;
  logo: string | null;
  decimals: string;
  priceNative: string;
  priceUsd: string;
  liquidity: string;
  fullyDilutedValuation: string;
  createdAt?: string;
  graduatedAt?: string;
  bondingCurveProgress?: number;
}

interface MoralisSwap {
  transactionHash: string;
  transactionType: "buy" | "sell";
  transactionIndex: number;
  subCategory: string;
  blockTimestamp: string;
  blockNumber: number;
  walletAddress: string;
  pairAddress: string;
  pairLabel: string;
  exchangeAddress: string;
  exchangeName: string;
  exchangeLogo: string;
  baseToken: string;
  quoteToken: string;
  bought: {
    address: string;
    name: string;
    symbol: string;
    logo: string | null;
    amount: string;
    usdPrice: number;
    usdAmount: number;
    tokenType: string;
  };
  sold: {
    address: string;
    name: string;
    symbol: string;
    logo: string | null;
    amount: string;
    usdPrice: number;
    usdAmount: number;
    tokenType: string;
  };
  baseQuotePrice: string;
  totalValueUsd: number;
}

interface MoralisTokenPair {
  exchangeAddress: string;
  exchangeName: string;
  exchangeLogo: string;
  pairAddress: string;
  pairLabel: string;
  usdPrice: number;
  usdPrice24hrPercentChange: number;
  usdPrice24hrUsdChange: number;
  volume24hrNative: number;
  volume24hrUsd: number;
  liquidityUsd: number;
  baseToken: string;
  quoteToken: string;
  inactivePair: boolean;
  pair: Array<{
    tokenAddress: string;
    tokenName: string;
    tokenSymbol: string;
    tokenLogo: string | null;
    tokenDecimals: string;
    pairTokenType: string;
    liquidityUsd: number;
  }>;
}

interface MoralisBondingStatus {
  mint: string;
  bondingProgress: number;
}

async function moralisFetch<T>(endpoint: string): Promise<T | null> {
  if (!MORALIS_API_KEY) {
    console.error("MORALIS_API_KEY not found");
    return null;
  }

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: {
        accept: "application/json",
        "X-API-Key": MORALIS_API_KEY,
      },
    });

    if (!response.ok) {
      console.error(`Moralis API error: ${response.status} ${response.statusText}`);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.error("Moralis fetch error:", error);
    return null;
  }
}

export async function getTokenMetadata(tokenAddress: string): Promise<MoralisTokenMetadata | null> {
  return moralisFetch<MoralisTokenMetadata>(`/token/mainnet/${tokenAddress}/metadata`);
}

export async function getTokenPrice(tokenAddress: string): Promise<MoralisTokenPrice | null> {
  return moralisFetch<MoralisTokenPrice>(`/token/mainnet/${tokenAddress}/price`);
}

export async function getNewPumpFunTokens(limit: number = 50): Promise<MoralisPumpFunToken[]> {
  const data = await moralisFetch<{ result: MoralisPumpFunToken[]; cursor?: string }>(
    `/token/mainnet/exchange/pumpfun/new?limit=${limit}`
  );
  return data?.result || [];
}

export async function getGraduatedPumpFunTokens(limit: number = 50): Promise<MoralisPumpFunToken[]> {
  const data = await moralisFetch<{ result: MoralisPumpFunToken[]; cursor?: string }>(
    `/token/mainnet/exchange/pumpfun/graduated?limit=${limit}`
  );
  return data?.result || [];
}

export async function getBondingPumpFunTokens(limit: number = 50): Promise<MoralisPumpFunToken[]> {
  const data = await moralisFetch<{ result: MoralisPumpFunToken[]; cursor?: string }>(
    `/token/mainnet/exchange/pumpfun/bonding?limit=${limit}`
  );
  return data?.result || [];
}

export async function getTokenBondingStatus(tokenAddress: string): Promise<MoralisBondingStatus | null> {
  return moralisFetch<MoralisBondingStatus>(`/token/mainnet/${tokenAddress}/bonding-status`);
}

export async function getTokenSwaps(tokenAddress: string, limit: number = 50): Promise<MoralisSwap[]> {
  const data = await moralisFetch<{ result: MoralisSwap[]; cursor?: string }>(
    `/token/mainnet/${tokenAddress}/swaps?order=DESC&limit=${limit}`
  );
  return data?.result || [];
}

export async function getTokenPairs(tokenAddress: string): Promise<MoralisTokenPair[]> {
  const data = await moralisFetch<{ pairs: MoralisTokenPair[] }>(
    `/token/mainnet/${tokenAddress}/pairs`
  );
  return data?.pairs || [];
}

export function transformPumpFunToken(token: MoralisPumpFunToken) {
  const priceUsd = parseFloat(token.priceUsd) || 0;
  const liquidity = parseFloat(token.liquidity) || 0;
  const fdv = parseFloat(token.fullyDilutedValuation) || 0;

  return {
    mint: token.tokenAddress,
    name: token.name || "Unknown",
    symbol: token.symbol || "???",
    logo: token.logo,
    decimals: parseInt(token.decimals) || 6,
    priceUsd,
    priceNative: parseFloat(token.priceNative) || 0,
    liquidity,
    marketCap: fdv,
    bondingProgress: token.bondingCurveProgress || 0,
    createdAt: token.createdAt ? new Date(token.createdAt) : null,
    graduatedAt: token.graduatedAt ? new Date(token.graduatedAt) : null,
    isGraduated: !!token.graduatedAt,
  };
}

export function transformSwapToTrade(swap: MoralisSwap) {
  return {
    id: swap.transactionHash,
    type: swap.transactionType,
    walletAddress: swap.walletAddress,
    amount: swap.transactionType === "buy" 
      ? parseFloat(swap.bought.amount) 
      : parseFloat(swap.sold.amount),
    price: swap.transactionType === "buy" 
      ? swap.bought.usdPrice 
      : swap.sold.usdPrice,
    totalValue: swap.totalValueUsd,
    timestamp: new Date(swap.blockTimestamp),
    exchange: swap.exchangeName,
    pairLabel: swap.pairLabel,
  };
}

export type {
  MoralisTokenMetadata,
  MoralisTokenPrice,
  MoralisPumpFunToken,
  MoralisSwap,
  MoralisTokenPair,
  MoralisBondingStatus,
};
