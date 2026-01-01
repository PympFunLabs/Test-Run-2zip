import { useState } from "react";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { TokenWizard, type PumpFunTokenData } from "@/components/token-wizard";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useWallet } from "@/components/wallet-context";
import { VersionedTransaction, Keypair } from "@solana/web3.js";

export default function Create() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { wallet, signTransaction } = useWallet();
  const [isLaunching, setIsLaunching] = useState(false);

  const createPumpFunToken = async (data: PumpFunTokenData) => {
    if (!wallet.connected || !wallet.address) {
      throw new Error("Wallet not connected");
    }

    setIsLaunching(true);

    try {
      const mintKeypair = Keypair.generate();
      const mintPublicKey = mintKeypair.publicKey.toBase58();

      toast({
        title: "Uploading to Pump.fun",
        description: "Creating your token metadata...",
      });

      const response = await apiRequest("POST", "/api/pumpfun/create", {
        metadata: data.metadata,
        imageBase64: data.imageBase64,
        imageMimeType: data.imageMimeType,
        creatorPublicKey: data.creatorPublicKey,
        mintPublicKey,
        initialBuyAmountSol: data.initialBuyAmountSol,
        slippage: 10,
        priorityFee: 0.0005,
      });

      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error || "Failed to create token");
      }

      toast({
        title: "Sign Transaction",
        description: "Please approve the transaction in your wallet...",
      });

      const transactionBuffer = Uint8Array.from(
        atob(result.transactionBase64),
        (c) => c.charCodeAt(0)
      );
      const transaction = VersionedTransaction.deserialize(transactionBuffer);

      transaction.sign([mintKeypair]);

      const signedTransaction = await signTransaction(transaction);

      if (!signedTransaction) {
        throw new Error("Transaction signing was cancelled");
      }

      toast({
        title: "Broadcasting",
        description: "Sending transaction to Solana network...",
      });

      const serialized = signedTransaction.serialize();
      const signedTxBase64 = btoa(
        Array.from(serialized).map(b => String.fromCharCode(b)).join('')
      );

      const sendResponse = await apiRequest("POST", "/api/pumpfun/send", {
        signedTransactionBase64: signedTxBase64,
      });

      const sendResult = await sendResponse.json();

      if (!sendResult.success) {
        throw new Error(sendResult.error || "Failed to send transaction");
      }

      // Save token to local storage for Creator Console
      try {
        await apiRequest("POST", "/api/tokens", {
          mint: result.mintAddress,
          name: data.metadata.name,
          symbol: data.metadata.symbol,
          description: data.metadata.description || "",
          imageUrl: result.metadataUri ? `https://pump.fun/coin/${result.mintAddress}` : "",
          creatorAddress: wallet.address,
          totalSupply: "1000000000",
          decimals: 6,
          curveType: "linear",
          tradingFee: 1,
          platformFee: 30,
          creatorFee: 20,
          buybackFee: 25,
          stakingFee: 15,
          reserveFee: 10,
          priceUsd: 0.00001,
          priceNative: 0.0000001,
          marketCap: 10000,
          volume24h: 0,
          priceChange24h: 0,
          holders: 1,
          liquidity: 0,
          bondingProgress: 0,
          graduationThreshold: 69000,
          isGraduated: false,
        });
      } catch (saveError) {
        console.error("Failed to save token to local storage:", saveError);
        // Don't throw - token is still created on Pump.fun
      }

      return {
        mintAddress: result.mintAddress,
        signature: sendResult.signature,
        name: data.metadata.name,
        symbol: data.metadata.symbol,
      };
    } finally {
      setIsLaunching(false);
    }
  };

  const createToken = useMutation({
    mutationFn: createPumpFunToken,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/tokens"] });
      queryClient.invalidateQueries({ queryKey: ["/api/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/tokens/my"] });

      const pumpFunUrl = `https://pump.fun/coin/${data.mintAddress}`;

      toast({
        title: "Token Launched on Pump.fun!",
        description: (
          <div className="flex flex-col gap-2">
            <span>{data.name} (${data.symbol}) is now live!</span>
            <a 
              href={pumpFunUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline font-medium"
              data-testid="link-pumpfun-token"
            >
              View on Pump.fun
            </a>
            <span className="text-xs text-muted-foreground break-all">
              Mint: {data.mintAddress}
            </span>
          </div>
        ),
        duration: 30000,
      });

      try {
        window.open(pumpFunUrl, "_blank");
      } catch (e) {
        console.log("Popup blocked, user can use link in toast");
      }
      
      setLocation("/console");
    },
    onError: (error: Error) => {
      toast({
        title: "Launch Failed",
        description: error.message || "There was an error launching your token. Please try again.",
        variant: "destructive",
      });
    },
  });

  return (
    <TokenWizard
      onComplete={(data) => createToken.mutate(data)}
      isLoading={isLaunching || createToken.isPending}
    />
  );
}
