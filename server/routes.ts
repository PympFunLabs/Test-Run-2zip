import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertTokenSchema } from "@shared/schema";
import { z } from "zod";
import {
  getNewPumpFunTokens,
  getGraduatedPumpFunTokens,
  getBondingPumpFunTokens,
  getTokenMetadata,
  getTokenPrice,
  getTokenSwaps,
  getTokenPairs,
  getTokenBondingStatus,
  transformPumpFunToken,
  transformSwapToTrade,
} from "./moralis";
import {
  createPumpFunTransaction,
  sendSignedTransaction,
  type CreateTokenRequest,
} from "./pumpfun";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get("/api/tokens", async (req, res) => {
    try {
      const tokens = await storage.getTokens();
      res.json(tokens);
    } catch (error) {
      console.error("Error fetching tokens:", error);
      res.status(500).json({ error: "Failed to fetch tokens" });
    }
  });

  app.get("/api/tokens/my", async (req, res) => {
    try {
      const walletAddress = req.query.wallet as string;
      if (!walletAddress) {
        // Return empty array if no wallet address provided - no mock data
        res.json([]);
        return;
      }
      
      const tokens = await storage.getTokensByCreator(walletAddress);
      res.json(tokens);
    } catch (error) {
      console.error("Error fetching user tokens:", error);
      res.status(500).json({ error: "Failed to fetch user tokens" });
    }
  });

  app.get("/api/tokens/:mint", async (req, res) => {
    try {
      const { mint } = req.params;
      const token = await storage.getToken(mint);
      
      if (!token) {
        res.status(404).json({ error: "Token not found" });
        return;
      }
      
      res.json(token);
    } catch (error) {
      console.error("Error fetching token:", error);
      res.status(500).json({ error: "Failed to fetch token" });
    }
  });

  app.post("/api/tokens", async (req, res) => {
    try {
      const validatedData = insertTokenSchema.parse(req.body);
      const token = await storage.createToken(validatedData);
      res.status(201).json(token);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid token data", details: error.errors });
        return;
      }
      console.error("Error creating token:", error);
      res.status(500).json({ error: "Failed to create token" });
    }
  });

  app.get("/api/tokens/:mint/chart", async (req, res) => {
    try {
      const { mint } = req.params;
      const priceHistory = await storage.getPriceHistory(mint);
      res.json(priceHistory);
    } catch (error) {
      console.error("Error fetching price history:", error);
      res.status(500).json({ error: "Failed to fetch price history" });
    }
  });

  app.get("/api/tokens/:mint/trades", async (req, res) => {
    try {
      const { mint } = req.params;
      const token = await storage.getToken(mint);
      
      if (!token) {
        res.status(404).json({ error: "Token not found" });
        return;
      }
      
      const trades = await storage.getTrades(token.id);
      res.json(trades);
    } catch (error) {
      console.error("Error fetching trades:", error);
      res.status(500).json({ error: "Failed to fetch trades" });
    }
  });

  app.get("/api/tokens/:mint/holders", async (req, res) => {
    try {
      const { mint } = req.params;
      const holders = await storage.getHolders(mint);
      res.json(holders);
    } catch (error) {
      console.error("Error fetching holders:", error);
      res.status(500).json({ error: "Failed to fetch holders" });
    }
  });

  // Pump.fun token creation - prepare transaction
  app.post("/api/pumpfun/create", async (req, res) => {
    try {
      const { metadata, imageBase64, imageMimeType, creatorPublicKey, mintPublicKey, initialBuyAmountSol, slippage, priorityFee } = req.body;

      if (!metadata?.name || !metadata?.symbol || !creatorPublicKey || !mintPublicKey) {
        res.status(400).json({ error: "Missing required fields: name, symbol, creatorPublicKey, mintPublicKey" });
        return;
      }

      const request: CreateTokenRequest = {
        metadata: {
          name: metadata.name,
          symbol: metadata.symbol,
          description: metadata.description || "",
          twitter: metadata.twitter,
          telegram: metadata.telegram,
          website: metadata.website,
        },
        imageBase64,
        imageMimeType,
        creatorPublicKey,
        mintPublicKey,
        initialBuyAmountSol: initialBuyAmountSol || 0,
        slippage: slippage || 10,
        priorityFee: priorityFee || 0.0005,
      };

      const result = await createPumpFunTransaction(request);

      if (!result.success) {
        res.status(500).json({ error: result.error });
        return;
      }

      res.json({
        success: true,
        mintAddress: result.mintAddress,
        metadataUri: result.metadataUri,
        transactionBase64: result.transactionBase64,
      });
    } catch (error) {
      console.error("Pump.fun create error:", error);
      res.status(500).json({ error: `Failed to create token: ${(error as Error).message}` });
    }
  });

  // Send signed transaction
  app.post("/api/pumpfun/send", async (req, res) => {
    try {
      const { signedTransactionBase64 } = req.body;

      if (!signedTransactionBase64) {
        res.status(400).json({ error: "Missing signedTransactionBase64" });
        return;
      }

      const result = await sendSignedTransaction(signedTransactionBase64);

      if ("error" in result) {
        res.status(500).json({ error: result.error });
        return;
      }

      res.json({ success: true, signature: result.signature });
    } catch (error) {
      console.error("Send transaction error:", error);
      res.status(500).json({ error: `Failed to send transaction: ${(error as Error).message}` });
    }
  });

  app.get("/api/tokens/:mint/staking", async (req, res) => {
    try {
      const { mint } = req.params;
      const wallet = req.query.wallet as string;
      const token = await storage.getToken(mint);
      
      if (!token) {
        res.status(404).json({ error: "Token not found" });
        return;
      }
      
      const stats = await storage.getStakingStats(token.id, wallet);
      res.json(stats);
    } catch (error) {
      console.error("Error fetching staking stats:", error);
      res.status(500).json({ error: "Failed to fetch staking stats" });
    }
  });

  app.post("/api/tokens/:mint/trade", async (req, res) => {
    try {
      const { mint } = req.params;
      const { type, amount, walletAddress } = req.body;
      
      const token = await storage.getToken(mint);
      if (!token) {
        res.status(404).json({ error: "Token not found" });
        return;
      }
      
      const trade = await storage.createTrade({
        tokenId: token.id,
        walletAddress,
        type,
        amount,
        price: token.currentPrice,
        totalValue: amount * token.currentPrice,
      });
      
      const volumeIncrease = trade.totalValue;
      await storage.updateToken(mint, {
        volume24h: token.volume24h + volumeIncrease,
        holders: token.holders + (type === "buy" ? 1 : 0),
      });
      
      res.status(201).json(trade);
    } catch (error) {
      console.error("Error creating trade:", error);
      res.status(500).json({ error: "Failed to create trade" });
    }
  });

  app.post("/api/tokens/:mint/stake", async (req, res) => {
    try {
      const { mint } = req.params;
      const { amount, walletAddress } = req.body;
      
      const token = await storage.getToken(mint);
      if (!token) {
        res.status(404).json({ error: "Token not found" });
        return;
      }
      
      const stake = await storage.createStake({
        tokenId: token.id,
        walletAddress,
        amount,
      });
      
      res.status(201).json(stake);
    } catch (error) {
      console.error("Error creating stake:", error);
      res.status(500).json({ error: "Failed to create stake" });
    }
  });

  app.get("/api/stats", async (req, res) => {
    try {
      const stats = await storage.getPlatformStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching platform stats:", error);
      res.status(500).json({ error: "Failed to fetch platform stats" });
    }
  });

  app.get("/api/pumpfun/new", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const tokens = await getNewPumpFunTokens(limit);
      const transformed = tokens.map(transformPumpFunToken);
      res.json(transformed);
    } catch (error) {
      console.error("Error fetching new Pump.fun tokens:", error);
      res.status(500).json({ error: "Failed to fetch new tokens" });
    }
  });

  app.get("/api/pumpfun/graduated", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const tokens = await getGraduatedPumpFunTokens(limit);
      const transformed = tokens.map(transformPumpFunToken);
      res.json(transformed);
    } catch (error) {
      console.error("Error fetching graduated Pump.fun tokens:", error);
      res.status(500).json({ error: "Failed to fetch graduated tokens" });
    }
  });

  app.get("/api/pumpfun/bonding", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 50;
      const tokens = await getBondingPumpFunTokens(limit);
      const transformed = tokens.map(transformPumpFunToken);
      res.json(transformed);
    } catch (error) {
      console.error("Error fetching bonding Pump.fun tokens:", error);
      res.status(500).json({ error: "Failed to fetch bonding tokens" });
    }
  });

  app.get("/api/pumpfun/token/:address", async (req, res) => {
    try {
      const { address } = req.params;
      const [metadata, price, pairs, bondingStatus] = await Promise.all([
        getTokenMetadata(address),
        getTokenPrice(address),
        getTokenPairs(address),
        getTokenBondingStatus(address),
      ]);

      if (!metadata) {
        res.status(404).json({ error: "Token not found" });
        return;
      }

      const mainPair = pairs[0];
      const priceChange24h = mainPair?.usdPrice24hrPercentChange || 0;
      const volume24h = mainPair?.volume24hrUsd || 0;
      const liquidity = mainPair?.liquidityUsd || 0;

      res.json({
        mint: metadata.mint,
        name: metadata.name?.trim() || "Unknown",
        symbol: metadata.symbol?.trim() || "???",
        logo: metadata.logo,
        description: metadata.description,
        decimals: parseInt(metadata.decimals) || 6,
        totalSupply: parseFloat(metadata.totalSupplyFormatted) || 0,
        priceUsd: price?.usdPrice || 0,
        priceNative: price?.nativePrice ? parseFloat(price.nativePrice.value) / Math.pow(10, price.nativePrice.decimals) : 0,
        marketCap: parseFloat(metadata.fullyDilutedValue) || 0,
        priceChange24h,
        volume24h,
        liquidity,
        bondingProgress: bondingStatus?.bondingProgress || 0,
        isGraduated: !bondingStatus || bondingStatus.bondingProgress >= 100,
        exchange: mainPair?.exchangeName || "Pump.fun",
        pairs: pairs.map(p => ({
          exchange: p.exchangeName,
          pairAddress: p.pairAddress,
          pairLabel: p.pairLabel,
          price: p.usdPrice,
          volume24h: p.volume24hrUsd,
          liquidity: p.liquidityUsd,
          priceChange24h: p.usdPrice24hrPercentChange,
        })),
      });
    } catch (error) {
      console.error("Error fetching Pump.fun token details:", error);
      res.status(500).json({ error: "Failed to fetch token details" });
    }
  });

  app.get("/api/pumpfun/token/:address/swaps", async (req, res) => {
    try {
      const { address } = req.params;
      const limit = parseInt(req.query.limit as string) || 50;
      const swaps = await getTokenSwaps(address, limit);
      const trades = swaps.map(transformSwapToTrade);
      res.json(trades);
    } catch (error) {
      console.error("Error fetching token swaps:", error);
      res.status(500).json({ error: "Failed to fetch swaps" });
    }
  });

  app.get("/api/pumpfun/trending", async (req, res) => {
    try {
      const [newTokens, bondingTokens, graduatedTokens] = await Promise.all([
        getNewPumpFunTokens(20),
        getBondingPumpFunTokens(20),
        getGraduatedPumpFunTokens(20),
      ]);

      const allTokens = [
        ...newTokens.map(transformPumpFunToken),
        ...bondingTokens.map(transformPumpFunToken),
        ...graduatedTokens.map(transformPumpFunToken),
      ];

      const uniqueTokens = allTokens.reduce((acc, token) => {
        if (!acc.find(t => t.mint === token.mint)) {
          acc.push(token);
        }
        return acc;
      }, [] as typeof allTokens);

      const trending = uniqueTokens
        .filter(t => t.liquidity > 1000)
        .sort((a, b) => b.liquidity - a.liquidity)
        .slice(0, 20);

      res.json(trending);
    } catch (error) {
      console.error("Error fetching trending tokens:", error);
      res.status(500).json({ error: "Failed to fetch trending tokens" });
    }
  });

  app.get("/api/pumpfun/leaderboard", async (req, res) => {
    try {
      const [newTokens, bondingTokens, graduatedTokens] = await Promise.all([
        getNewPumpFunTokens(50),
        getBondingPumpFunTokens(50),
        getGraduatedPumpFunTokens(50),
      ]);

      const allTokens = [
        ...newTokens.map(transformPumpFunToken),
        ...bondingTokens.map(transformPumpFunToken),
        ...graduatedTokens.map(transformPumpFunToken),
      ];

      const uniqueTokens = allTokens.reduce((acc, token) => {
        if (!acc.find(t => t.mint === token.mint)) {
          acc.push(token);
        }
        return acc;
      }, [] as typeof allTokens);

      const tokensWithPairs = await Promise.all(
        uniqueTokens.slice(0, 30).map(async (token) => {
          try {
            const pairs = await getTokenPairs(token.mint);
            const mainPair = pairs?.[0];
            return {
              ...token,
              volume24h: mainPair?.volume24hrUsd || 0,
              priceChange24h: mainPair?.usdPrice24hrPercentChange || 0,
              liquidity: mainPair?.liquidityUsd || token.liquidity,
            };
          } catch {
            return { ...token, volume24h: 0, priceChange24h: 0 };
          }
        })
      );

      res.json(tokensWithPairs.filter(t => t.liquidity > 100));
    } catch (error) {
      console.error("Error fetching leaderboard:", error);
      res.status(500).json({ error: "Failed to fetch leaderboard" });
    }
  });

  return httpServer;
}
