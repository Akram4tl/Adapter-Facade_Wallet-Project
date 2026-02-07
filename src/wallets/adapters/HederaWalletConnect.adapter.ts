import { type WalletAdapter } from "../types/wallet.types";
import { 
  DAppConnector, 
  HederaSessionEvent, 
  HederaJsonRpcMethod 
} from "@hashgraph/hedera-wallet-connect";
import { LedgerId } from "@hashgraph/sdk"; // Ensure you have @hashgraph/sdk installed

export class HederaWalletConnectAdapter implements WalletAdapter {
  private dAppConnector: DAppConnector | null = null;
  
  async connect(): Promise<void> {
    // 1. Initialize the DAppConnector
    this.dAppConnector = new DAppConnector(
      {
        name: "Wallet Project",
        description: "A wallet integration project",
        url: "https://wallet-project.com",
        icons: ["https://www.hashpack.app/img/logo.svg"],
      },
      LedgerId.TESTNET, // Or "testnet"
      "b340d8c277ef7ae4a3824bbb67099937", // REQ: Get this from cloud.walletconnect.com
      Object.values(HederaJsonRpcMethod), // Supported methods
      [HederaSessionEvent.ChainChanged, HederaSessionEvent.AccountsChanged], // Supported events
    );

    // 2. Init and Open Modal
    await this.dAppConnector.init();
    await this.dAppConnector.openModal();
  }

  async getAddress(): Promise<string | null> {
    if (!this.dAppConnector || this.dAppConnector.signers.length === 0) {
      return null;
    }
    // The connector manages signers automatically after connection
    return this.dAppConnector.signers[0].getAccountId().toString();
  }

  async signMessage(message: string): Promise<string> {
    if (!this.dAppConnector || this.dAppConnector.signers.length === 0) {
      throw new Error("Wallet not connected");
    }

    const signer = this.dAppConnector.signers[0];
    
    // The signer expects Uint8Array messages
    const messageBytes = new TextEncoder().encode(message);
    
    // Sign returns an array of SignatureMap
    const signatureMap = await signer.sign([messageBytes]);
    
    // Return the signature (hex string or formatted as needed)
    return signatureMap[0].signature.toString(); 
  }
  
}