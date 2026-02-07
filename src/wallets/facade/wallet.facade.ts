import { type WalletAdapter } from "../types/wallet.types";

export class WalletFacade {
  private adapter: WalletAdapter;

  constructor(adapter: WalletAdapter) {
    this.adapter = adapter;
  }

  async connect() {
    return this.adapter.connect();
  }
  

  async getAddress() {
    return this.adapter.getAddress();
  }

  async signMessage(message: string) {
    return this.adapter.signMessage(message);
  }

  
}
