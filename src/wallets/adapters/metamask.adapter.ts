import { type WalletAdapter } from "../types/wallet.types";

declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
    };
  }
}

export class MetaMaskAdapter implements WalletAdapter {
  private address: string | null = null;

  async connect(): Promise<void> {
    if (!window.ethereum) {
      throw new Error("MetaMask not found");
    }

    const accounts = await window.ethereum.request({
      method: "eth_requestAccounts",
    }) as string[];

    this.address = accounts[0];
  }

  async getAddress(): Promise<string | null> {
    return this.address;
  }

  async signMessage(message: string): Promise<string> {
    if (!this.address) {
      throw new Error("Wallet not connected");
    }

    if (!window.ethereum) {
      throw new Error("MetaMask not found");
    }

    const signature = await window.ethereum.request({
      method: "personal_sign",
      params: [message, this.address],
    });

    return signature as string;
  }
}
