import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { ConnectionProvider, WalletProvider as SolanaWalletProvider, useWallet as useSolanaWallet, useConnection } from "@solana/wallet-adapter-react";
import { WalletModalProvider } from "@solana/wallet-adapter-react-ui";
import { PhantomWalletAdapter } from "@solana/wallet-adapter-phantom";
import { SolflareWalletAdapter } from "@solana/wallet-adapter-solflare";
import { clusterApiUrl, LAMPORTS_PER_SOL, type Transaction, type VersionedTransaction } from "@solana/web3.js";
import type { WalletState } from "@shared/schema";

import "@solana/wallet-adapter-react-ui/styles.css";

interface WalletContextType {
  wallet: WalletState;
  connect: () => Promise<void>;
  disconnect: () => void;
  signTransaction: <T extends Transaction | VersionedTransaction>(transaction: T) => Promise<T | null>;
  sendTransaction: (transaction: Transaction | VersionedTransaction) => Promise<string | null>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

function WalletContextProvider({ children }: { children: React.ReactNode }) {
  const { connection } = useConnection();
  const { 
    publicKey, 
    connected, 
    disconnect: solanaDisconnect, 
    select, 
    wallets, 
    signTransaction: solanaSignTransaction,
    sendTransaction: solanaSendTransaction,
  } = useSolanaWallet();
  const [balance, setBalance] = useState<number>(0);

  useEffect(() => {
    if (!publicKey || !connected) {
      setBalance(0);
      return;
    }

    const fetchBalance = async () => {
      try {
        const balanceInLamports = await connection.getBalance(publicKey);
        setBalance(balanceInLamports / LAMPORTS_PER_SOL);
      } catch (error) {
        console.error("Error fetching balance:", error);
        setBalance(0);
      }
    };

    fetchBalance();

    const subscriptionId = connection.onAccountChange(
      publicKey,
      (accountInfo) => {
        setBalance(accountInfo.lamports / LAMPORTS_PER_SOL);
      },
      "confirmed"
    );

    return () => {
      connection.removeAccountChangeListener(subscriptionId);
    };
  }, [publicKey, connected, connection]);

  const wallet: WalletState = useMemo(() => ({
    connected,
    address: publicKey?.toBase58() || null,
    balance,
  }), [connected, publicKey, balance]);

  const connect = useCallback(async () => {
    const phantomWallet = wallets.find(w => w.adapter.name === "Phantom");
    if (phantomWallet) {
      select(phantomWallet.adapter.name);
    }
  }, [wallets, select]);

  const disconnect = useCallback(() => {
    solanaDisconnect();
  }, [solanaDisconnect]);

  const signTransaction = useCallback(async <T extends Transaction | VersionedTransaction>(transaction: T): Promise<T | null> => {
    if (!solanaSignTransaction) {
      console.error("Wallet does not support signing transactions");
      return null;
    }
    try {
      return await solanaSignTransaction(transaction);
    } catch (error) {
      console.error("Failed to sign transaction:", error);
      return null;
    }
  }, [solanaSignTransaction]);

  const sendTransaction = useCallback(async (transaction: Transaction | VersionedTransaction): Promise<string | null> => {
    if (!solanaSendTransaction) {
      console.error("Wallet does not support sending transactions");
      return null;
    }
    try {
      const signature = await solanaSendTransaction(transaction, connection);
      return signature;
    } catch (error) {
      console.error("Failed to send transaction:", error);
      return null;
    }
  }, [solanaSendTransaction, connection]);

  return (
    <WalletContext.Provider value={{ wallet, connect, disconnect, signTransaction, sendTransaction }}>
      {children}
    </WalletContext.Provider>
  );
}

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const endpoint = useMemo(() => clusterApiUrl("mainnet-beta"), []);
  
  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new SolflareWalletAdapter(),
    ],
    []
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <WalletContextProvider>
            {children}
          </WalletContextProvider>
        </WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}

export { useWalletModal } from "@solana/wallet-adapter-react-ui";
