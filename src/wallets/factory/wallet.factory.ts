import { WalletFacade } from "../facade/wallet.facade";
import { MetaMaskAdapter } from "../adapters/metamask.adapter";
import { HederaWalletConnectAdapter } from "../adapters/HederaWalletConnect.adapter";

export type WalletType = "metamask" | "HederaWalletConnect";

// factory/wallet.factory.ts
let instance: WalletFacade | null = null;
let currentType: WalletType | null = null;

export function createWallet(type: WalletType): WalletFacade {
  // If we already have this wallet connected, don't create a new one!
  if (instance && currentType === type) {
    return instance;
  }

  const adapter =
    type === "metamask"
      ? new MetaMaskAdapter()
      : new HederaWalletConnectAdapter();

  instance = new WalletFacade(adapter);
  currentType = type;

  return instance;
}
