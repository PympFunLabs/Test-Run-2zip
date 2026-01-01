import { type User, type InsertUser, type Token, type InsertToken, type Trade, type InsertTrade, type Stake, type InsertStake, type PricePoint, type HolderDistribution, type StakingStats, type PlatformStats } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getTokens(): Promise<Token[]>;
  getToken(mint: string): Promise<Token | undefined>;
  getTokensByCreator(walletAddress: string): Promise<Token[]>;
  createToken(token: InsertToken): Promise<Token>;
  updateToken(mint: string, updates: Partial<Token>): Promise<Token | undefined>;
  
  getTrades(tokenId: string): Promise<Trade[]>;
  createTrade(trade: InsertTrade): Promise<Trade>;
  
  getStakes(tokenId: string, walletAddress?: string): Promise<Stake[]>;
  createStake(stake: InsertStake): Promise<Stake>;
  updateStake(id: string, updates: Partial<Stake>): Promise<Stake | undefined>;
  
  getPriceHistory(tokenId: string): Promise<PricePoint[]>;
  getHolders(tokenId: string): Promise<HolderDistribution[]>;
  getStakingStats(tokenId: string, walletAddress?: string): Promise<StakingStats>;
  getPlatformStats(): Promise<PlatformStats>;
}

function generateMockAddress(): string {
  const chars = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
  let result = "";
  for (let i = 0; i < 44; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

function generatePriceHistory(currentPrice: number): PricePoint[] {
  const data: PricePoint[] = [];
  const now = Date.now();
  let price = currentPrice * (0.5 + Math.random() * 0.5);
  
  for (let i = 48; i >= 0; i--) {
    const change = (Math.random() - 0.45) * 0.1;
    price = Math.max(0.000001, price * (1 + change));
    data.push({
      timestamp: now - i * 30 * 60 * 1000,
      price,
      volume: Math.random() * 10000 + 1000,
    });
  }
  
  data[data.length - 1].price = currentPrice;
  return data;
}

function generateHolders(count: number, symbol: string): HolderDistribution[] {
  const holders: HolderDistribution[] = [];
  let remainingPercentage = 100;
  
  for (let i = 0; i < Math.min(count, 20); i++) {
    const percentage = i === count - 1 
      ? remainingPercentage 
      : Math.min(remainingPercentage * (0.3 + Math.random() * 0.3), remainingPercentage);
    
    remainingPercentage -= percentage;
    
    holders.push({
      address: generateMockAddress(),
      balance: percentage * 10000000,
      percentage,
    });
  }
  
  return holders.sort((a, b) => b.percentage - a.percentage);
}

function generateTrades(tokenId: string, symbol: string): Trade[] {
  const trades: Trade[] = [];
  const now = Date.now();
  
  for (let i = 0; i < 15; i++) {
    const isBuy = Math.random() > 0.4;
    const amount = Math.random() * 10000 + 100;
    const price = Math.random() * 0.001 + 0.0001;
    
    trades.push({
      id: randomUUID(),
      tokenId,
      walletAddress: generateMockAddress(),
      type: isBuy ? "buy" : "sell",
      amount,
      price,
      totalValue: amount * price,
      timestamp: new Date(now - i * Math.random() * 3600000),
    });
  }
  
  return trades;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private tokens: Map<string, Token>;
  private trades: Map<string, Trade[]>;
  private stakes: Map<string, Stake>;

  constructor() {
    this.users = new Map();
    this.tokens = new Map();
    this.trades = new Map();
    this.stakes = new Map();
    
    this.initializeMockData();
  }

  private initializeMockData() {
    const mockTokens: Partial<Token>[] = [
      {
        name: "Pymp Coin",
        symbol: "PYMP",
        description: "The official token of PympFun launchpad",
        totalSupply: 1000000000,
        currentPrice: 0.000542,
        marketCap: 542000,
        volume24h: 125000,
        priceChange24h: 12.5,
        holders: 5420,
        tradingFee: 1.0,
        platformFee: 10,
        creatorFee: 20,
        buybackFee: 40,
        stakingFee: 25,
        reserveFee: 5,
        curveType: "linear",
        graduationThreshold: 100000,
      },
      {
        name: "Degen Token",
        symbol: "DEGEN",
        description: "For the true degens of Solana",
        totalSupply: 500000000,
        currentPrice: 0.000234,
        marketCap: 117000,
        volume24h: 45000,
        priceChange24h: -5.2,
        holders: 3210,
        tradingFee: 1.5,
        platformFee: 10,
        creatorFee: 15,
        buybackFee: 55,
        stakingFee: 15,
        reserveFee: 5,
        curveType: "exponential",
        graduationThreshold: 100000,
      },
      {
        name: "Moon Mission",
        symbol: "MOON",
        description: "To the moon and beyond",
        totalSupply: 10000000000,
        currentPrice: 0.0000089,
        marketCap: 89000,
        volume24h: 32000,
        priceChange24h: 8.7,
        holders: 2890,
        tradingFee: 1.0,
        platformFee: 10,
        creatorFee: 40,
        buybackFee: 25,
        stakingFee: 20,
        reserveFee: 5,
        curveType: "linear",
        graduationThreshold: 50000,
      },
      {
        name: "WAGMI Token",
        symbol: "WAGMI",
        description: "We're All Gonna Make It",
        totalSupply: 420000000,
        currentPrice: 0.000156,
        marketCap: 65520,
        volume24h: 28000,
        priceChange24h: 15.3,
        holders: 2150,
        tradingFee: 1.0,
        platformFee: 10,
        creatorFee: 15,
        buybackFee: 25,
        stakingFee: 45,
        reserveFee: 5,
        curveType: "bancor",
        graduationThreshold: 75000,
      },
      {
        name: "NGMI Coin",
        symbol: "NGMI",
        description: "Self-aware pessimism token",
        totalSupply: 69000000,
        currentPrice: 0.000678,
        marketCap: 46782,
        volume24h: 15000,
        priceChange24h: -3.1,
        holders: 1820,
        tradingFee: 2.0,
        platformFee: 10,
        creatorFee: 20,
        buybackFee: 40,
        stakingFee: 25,
        reserveFee: 5,
        curveType: "linear",
        graduationThreshold: 100000,
      },
      {
        name: "Solana Shiba",
        symbol: "SSHIB",
        description: "The Shiba of Solana ecosystem",
        totalSupply: 100000000000,
        currentPrice: 0.00000012,
        marketCap: 12000,
        volume24h: 8500,
        priceChange24h: 25.4,
        holders: 950,
        tradingFee: 1.0,
        platformFee: 10,
        creatorFee: 20,
        buybackFee: 40,
        stakingFee: 25,
        reserveFee: 5,
        curveType: "exponential",
        graduationThreshold: 100000,
      },
    ];

    mockTokens.forEach((mockToken, index) => {
      const id = randomUUID();
      const mint = `${mockToken.symbol}${Date.now() + index}`;
      const token: Token = {
        id,
        mint,
        name: mockToken.name!,
        symbol: mockToken.symbol!,
        description: mockToken.description || null,
        imageUrl: null,
        creatorWallet: generateMockAddress(),
        totalSupply: mockToken.totalSupply!,
        currentPrice: mockToken.currentPrice!,
        marketCap: mockToken.marketCap!,
        volume24h: mockToken.volume24h!,
        priceChange24h: mockToken.priceChange24h!,
        holders: mockToken.holders!,
        curveType: mockToken.curveType!,
        tradingFee: mockToken.tradingFee!,
        platformFee: mockToken.platformFee!,
        creatorFee: mockToken.creatorFee!,
        buybackFee: mockToken.buybackFee!,
        stakingFee: mockToken.stakingFee!,
        reserveFee: mockToken.reserveFee!,
        maxBuyLimit: null,
        isGraduated: mockToken.marketCap! > 100000,
        graduationThreshold: mockToken.graduationThreshold!,
        createdAt: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
        status: "active",
      };
      
      this.tokens.set(mint, token);
      this.trades.set(id, generateTrades(id, token.symbol));
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id, walletAddress: null };
    this.users.set(id, user);
    return user;
  }

  async getTokens(): Promise<Token[]> {
    return Array.from(this.tokens.values()).sort(
      (a, b) => b.marketCap - a.marketCap
    );
  }

  async getToken(mint: string): Promise<Token | undefined> {
    return this.tokens.get(mint);
  }

  async getTokensByCreator(walletAddress: string): Promise<Token[]> {
    return Array.from(this.tokens.values()).filter(
      (token) => token.creatorWallet === walletAddress
    );
  }

  async createToken(insertToken: InsertToken): Promise<Token> {
    const id = randomUUID();
    const token: Token = {
      id,
      mint: insertToken.mint,
      name: insertToken.name,
      symbol: insertToken.symbol,
      description: insertToken.description || null,
      imageUrl: insertToken.imageUrl || null,
      creatorWallet: insertToken.creatorWallet,
      totalSupply: insertToken.totalSupply,
      curveType: insertToken.curveType || "linear",
      tradingFee: insertToken.tradingFee || 1.0,
      platformFee: insertToken.platformFee || 10,
      creatorFee: insertToken.creatorFee || 20,
      buybackFee: insertToken.buybackFee || 40,
      stakingFee: insertToken.stakingFee || 25,
      reserveFee: insertToken.reserveFee || 5,
      maxBuyLimit: insertToken.maxBuyLimit || null,
      graduationThreshold: insertToken.graduationThreshold || 100000,
      currentPrice: 0.0001,
      marketCap: insertToken.totalSupply * 0.0001,
      volume24h: 0,
      priceChange24h: 0,
      holders: 1,
      isGraduated: false,
      status: "active",
      createdAt: new Date(),
    };
    
    this.tokens.set(insertToken.mint, token);
    this.trades.set(id, []);
    return token;
  }

  async updateToken(mint: string, updates: Partial<Token>): Promise<Token | undefined> {
    const token = this.tokens.get(mint);
    if (!token) return undefined;
    
    const updated = { ...token, ...updates };
    this.tokens.set(mint, updated);
    return updated;
  }

  async getTrades(tokenId: string): Promise<Trade[]> {
    return this.trades.get(tokenId) || [];
  }

  async createTrade(insertTrade: InsertTrade): Promise<Trade> {
    const id = randomUUID();
    const trade: Trade = {
      id,
      ...insertTrade,
      timestamp: new Date(),
    };
    
    const tokenTrades = this.trades.get(insertTrade.tokenId) || [];
    tokenTrades.unshift(trade);
    this.trades.set(insertTrade.tokenId, tokenTrades);
    
    return trade;
  }

  async getStakes(tokenId: string, walletAddress?: string): Promise<Stake[]> {
    return Array.from(this.stakes.values()).filter(
      (stake) =>
        stake.tokenId === tokenId &&
        (!walletAddress || stake.walletAddress === walletAddress)
    );
  }

  async createStake(insertStake: InsertStake): Promise<Stake> {
    const id = randomUUID();
    const stake: Stake = {
      id,
      ...insertStake,
      rewards: 0,
      stakedAt: new Date(),
      lastClaimAt: null,
    };
    
    this.stakes.set(id, stake);
    return stake;
  }

  async updateStake(id: string, updates: Partial<Stake>): Promise<Stake | undefined> {
    const stake = this.stakes.get(id);
    if (!stake) return undefined;
    
    const updated = { ...stake, ...updates };
    this.stakes.set(id, updated);
    return updated;
  }

  async getPriceHistory(tokenId: string): Promise<PricePoint[]> {
    const tokens = Array.from(this.tokens.values());
    const token = tokens.find((t) => t.id === tokenId || t.mint === tokenId);
    if (!token) return [];
    
    return generatePriceHistory(token.currentPrice);
  }

  async getHolders(tokenId: string): Promise<HolderDistribution[]> {
    const tokens = Array.from(this.tokens.values());
    const token = tokens.find((t) => t.id === tokenId || t.mint === tokenId);
    if (!token) return [];
    
    return generateHolders(token.holders, token.symbol);
  }

  async getStakingStats(tokenId: string, walletAddress?: string): Promise<StakingStats> {
    const stakes = await this.getStakes(tokenId, walletAddress);
    const totalStaked = stakes.reduce((sum, s) => sum + s.amount, 0);
    const yourStake = walletAddress
      ? stakes.filter((s) => s.walletAddress === walletAddress).reduce((sum, s) => sum + s.amount, 0)
      : 0;
    
    return {
      totalStaked: totalStaked || Math.random() * 100000000,
      apy: 12.5 + Math.random() * 10,
      yourStake,
      pendingRewards: yourStake * 0.001,
      totalRewardsEarned: yourStake * 0.01,
    };
  }

  async getPlatformStats(): Promise<PlatformStats> {
    const tokens = Array.from(this.tokens.values());
    const totalVolume = tokens.reduce((sum, t) => sum + t.volume24h * 30, 0);
    const volume24h = tokens.reduce((sum, t) => sum + t.volume24h, 0);
    const totalHolders = tokens.reduce((sum, t) => sum + t.holders, 0);
    
    return {
      totalVolume,
      tokensLaunched: tokens.length,
      totalHolders,
      volume24h,
    };
  }
}

export const storage = new MemStorage();
