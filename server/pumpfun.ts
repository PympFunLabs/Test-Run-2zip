import { Connection, VersionedTransaction } from "@solana/web3.js";

const PUMP_FUN_IPFS_ENDPOINT = "https://pump.fun/api/ipfs";
const PUMP_PORTAL_API = "https://pumpportal.fun/api";
const SOLANA_RPC = process.env.SOLANA_RPC_URL || "https://api.mainnet-beta.solana.com";

export interface TokenMetadata {
  name: string;
  symbol: string;
  description: string;
  twitter?: string;
  telegram?: string;
  website?: string;
  showName?: boolean;
}

export interface CreateTokenRequest {
  metadata: TokenMetadata;
  imageBase64?: string;
  imageMimeType?: string;
  creatorPublicKey: string;
  mintPublicKey: string;
  initialBuyAmountSol?: number;
  slippage?: number;
  priorityFee?: number;
}

export interface PumpFunTokenResult {
  success: boolean;
  mintAddress?: string;
  metadataUri?: string;
  transactionBase64?: string;
  error?: string;
}

export async function uploadMetadataToIPFS(
  metadata: TokenMetadata,
  imageBase64?: string,
  imageMimeType?: string
): Promise<{ metadataUri: string } | { error: string }> {
  try {
    const formData = new FormData();
    
    if (imageBase64 && imageMimeType) {
      const base64Data = imageBase64.replace(/^data:[^;]+;base64,/, "");
      const binaryData = Buffer.from(base64Data, "base64");
      const extension = imageMimeType.split("/")[1] || "png";
      const blob = new Blob([binaryData], { type: imageMimeType });
      formData.append("file", blob, `token.${extension}`);
    }
    
    formData.append("name", metadata.name);
    formData.append("symbol", metadata.symbol);
    formData.append("description", metadata.description || "");
    formData.append("showName", "true");
    
    if (metadata.twitter) formData.append("twitter", metadata.twitter);
    if (metadata.telegram) formData.append("telegram", metadata.telegram);
    if (metadata.website) formData.append("website", metadata.website);

    const response = await fetch(PUMP_FUN_IPFS_ENDPOINT, {
      method: "POST",
      body: formData,
      headers: {
        "Accept": "application/json",
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("IPFS upload failed:", response.status, errorText);
      return { error: `IPFS upload failed: ${response.status} - ${errorText}` };
    }

    const result = await response.json();
    
    if (!result.metadataUri) {
      console.error("IPFS response missing metadataUri:", result);
      return { error: "IPFS upload succeeded but no metadata URI returned" };
    }
    
    return { metadataUri: result.metadataUri };
  } catch (error) {
    console.error("IPFS upload error:", error);
    return { error: `IPFS upload error: ${(error as Error).message}` };
  }
}

export async function createPumpFunTransaction(
  request: CreateTokenRequest
): Promise<PumpFunTokenResult> {
  try {
    const ipfsResult = await uploadMetadataToIPFS(
      request.metadata,
      request.imageBase64,
      request.imageMimeType
    );

    if ("error" in ipfsResult) {
      return { success: false, error: ipfsResult.error };
    }

    const tokenMetadata = {
      name: request.metadata.name,
      symbol: request.metadata.symbol,
      uri: ipfsResult.metadataUri,
    };

    const tradeRequest = {
      publicKey: request.creatorPublicKey,
      action: "create",
      tokenMetadata,
      mint: request.mintPublicKey,
      denominatedInSol: "true",
      amount: request.initialBuyAmountSol || 0,
      slippage: request.slippage || 10,
      priorityFee: request.priorityFee || 0.0005,
      pool: "pump",
    };

    const response = await fetch(`${PUMP_PORTAL_API}/trade-local`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(tradeRequest),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("PumpPortal API error:", errorText);
      return { success: false, error: `PumpPortal API error: ${response.status} - ${errorText}` };
    }

    const transactionBuffer = await response.arrayBuffer();
    const transactionBase64 = Buffer.from(transactionBuffer).toString("base64");

    return {
      success: true,
      mintAddress: request.mintPublicKey,
      metadataUri: ipfsResult.metadataUri,
      transactionBase64,
    };
  } catch (error) {
    console.error("Create token error:", error);
    return { success: false, error: `Create token error: ${(error as Error).message}` };
  }
}

export async function sendSignedTransaction(
  signedTransactionBase64: string
): Promise<{ signature: string } | { error: string }> {
  try {
    const connection = new Connection(SOLANA_RPC, "confirmed");
    const transactionBuffer = Buffer.from(signedTransactionBase64, "base64");
    const transaction = VersionedTransaction.deserialize(transactionBuffer);
    
    const signature = await connection.sendTransaction(transaction, {
      skipPreflight: false,
      preflightCommitment: "confirmed",
    });

    await connection.confirmTransaction(signature, "confirmed");
    
    return { signature };
  } catch (error) {
    console.error("Send transaction error:", error);
    return { error: `Send transaction error: ${(error as Error).message}` };
  }
}
