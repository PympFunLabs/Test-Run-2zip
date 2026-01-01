import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, real, boolean, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  walletAddress: text("wallet_address"),
});

export const tokens = pgTable("tokens", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  mint: text("mint").notNull().unique(),
  name: text("name").notNull(),
  symbol: text("symbol").notNull(),
  description: text("description"),
  imageUrl: text("image_url"),
  creatorWallet: text("creator_wallet").notNull(),
  totalSupply: real("total_supply").notNull(),
  currentPrice: real("current_price").notNull().default(0.0001),
  marketCap: real("market_cap").notNull().default(0),
  volume24h: real("volume_24h").notNull().default(0),
  priceChange24h: real("price_change_24h").notNull().default(0),
  holders: integer("holders").notNull().default(0),
  curveType: text("curve_type").notNull().default("linear"),
  tradingFee: real("trading_fee").notNull().default(1.0),
  platformFee: real("platform_fee").notNull().default(10),
  creatorFee: real("creator_fee").notNull().default(20),
  buybackFee: real("buyback_fee").notNull().default(40),
  stakingFee: real("staking_fee").notNull().default(25),
  reserveFee: real("reserve_fee").notNull().default(5),
  maxBuyLimit: real("max_buy_limit"),
  isGraduated: boolean("is_graduated").notNull().default(false),
  graduationThreshold: real("graduation_threshold").default(100000),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  status: text("status").notNull().default("active"),
});

export const trades = pgTable("trades", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tokenId: varchar("token_id").notNull().references(() => tokens.id),
  walletAddress: text("wallet_address").notNull(),
  type: text("type").notNull(),
  amount: real("amount").notNull(),
  price: real("price").notNull(),
  totalValue: real("total_value").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const stakes = pgTable("stakes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tokenId: varchar("token_id").notNull().references(() => tokens.id),
  walletAddress: text("wallet_address").notNull(),
  amount: real("amount").notNull(),
  rewards: real("rewards").notNull().default(0),
  stakedAt: timestamp("staked_at").notNull().defaultNow(),
  lastClaimAt: timestamp("last_claim_at"),
});

export const tokenMetrics = pgTable("token_metrics", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  tokenId: varchar("token_id").notNull().references(() => tokens.id),
  price: real("price").notNull(),
  volume: real("volume").notNull(),
  marketCap: real("market_cap").notNull(),
  holders: integer("holders").notNull(),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertTokenSchema = createInsertSchema(tokens).omit({
  id: true,
  createdAt: true,
  currentPrice: true,
  marketCap: true,
  volume24h: true,
  priceChange24h: true,
  holders: true,
  isGraduated: true,
  status: true,
});

export const insertTradeSchema = createInsertSchema(trades).omit({
  id: true,
  timestamp: true,
});

export const insertStakeSchema = createInsertSchema(stakes).omit({
  id: true,
  rewards: true,
  stakedAt: true,
  lastClaimAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertToken = z.infer<typeof insertTokenSchema>;
export type Token = typeof tokens.$inferSelect;
export type InsertTrade = z.infer<typeof insertTradeSchema>;
export type Trade = typeof trades.$inferSelect;
export type InsertStake = z.infer<typeof insertStakeSchema>;
export type Stake = typeof stakes.$inferSelect;
export type TokenMetric = typeof tokenMetrics.$inferSelect;

export interface TokenomicsTemplate {
  id: string;
  name: string;
  description: string;
  platformFee: number;
  creatorFee: number;
  buybackFee: number;
  stakingFee: number;
  reserveFee: number;
}

export interface FeeSplit {
  platformFee: number;
  creatorFee: number;
  buybackFee: number;
  stakingFee: number;
  reserveFee: number;
}

export interface PricePoint {
  timestamp: number;
  price: number;
  volume: number;
}

export interface HolderDistribution {
  address: string;
  balance: number;
  percentage: number;
}

export interface StakingStats {
  totalStaked: number;
  apy: number;
  yourStake: number;
  pendingRewards: number;
  totalRewardsEarned: number;
}

export interface PlatformStats {
  totalVolume: number;
  tokensLaunched: number;
  totalHolders: number;
  volume24h: number;
}

export interface WalletState {
  connected: boolean;
  address: string | null;
  balance: number;
}
