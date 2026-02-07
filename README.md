# Wallet Adapter + Facade Project

A React + TypeScript application demonstrating multi-wallet integration using the Adapter, Facade, and Factory design patterns. Connect to MetaMask or Hedera wallets through a unified interface.

## 🎯 What It Solves

This project addresses the complexity of integrating multiple blockchain wallets by:
- Providing a **unified interface** for different wallet providers
- Abstracting wallet-specific implementation details
- Making it easy to add new wallets without modifying existing code
- Ensuring type-safe wallet operations

## 🏗️ Architecture

### Design Patterns

**Adapter Pattern**
- Converts incompatible wallet APIs into a common interface
- Each wallet (MetaMask, Hedera) has its own adapter implementing `WalletAdapter`

**Facade Pattern**
- Simplifies interaction with the wallet subsystem
- `WalletFacade` provides a clean API for wallet operations

**Factory Pattern**
- Centralizes wallet creation logic
- `createWallet()` returns the appropriate wallet instance based on type

### Project Structure

```
src/
├── wallets/
│   ├── adapters/           # Wallet-specific implementations
│   │   ├── metamask.adapter.ts
│   │   └── HederaWalletConnect.adapter.ts
│   ├── facade/             # Unified wallet interface
│   │   └── wallet.facade.ts
│   ├── factory/            # Wallet creation logic
│   │   └── wallet.factory.ts
│   ├── types/              # TypeScript interfaces
│   │   └── wallet.types.ts
│   └── ui/                 # React components
│       └── WalletConnectButton.tsx
├── App.tsx
└── main.tsx
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- MetaMask browser extension (for MetaMask wallet)
- WalletConnect Project ID from [cloud.walletconnect.com](https://cloud.walletconnect.com)

### Installation

```bash
npm install
```

### Configuration

Update the WalletConnect Project ID in `src/wallets/adapters/HederaWalletConnect.adapter.ts`:

```typescript
"YOUR_PROJECT_ID_HERE" // Get from cloud.walletconnect.com
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## 🔌 Supported Wallets

- **MetaMask**: Ethereum wallet via browser extension
- **Hedera**: Hedera network wallets via WalletConnect (HashPack, Blade, etc.)

## 💻 Usage

### Basic Example

```typescript
import { createWallet } from './wallets/factory/wallet.factory';

// Create a wallet instance
const wallet = createWallet('metamask');

// Connect to wallet
await wallet.connect();

// Get wallet address
const address = await wallet.getAddress();

// Sign a message
const signature = await wallet.signMessage('Hello World');
```

### Adding a New Wallet

1. Create a new adapter implementing `WalletAdapter`:

```typescript
// src/wallets/adapters/newwallet.adapter.ts
export class NewWalletAdapter implements WalletAdapter {
  async connect(): Promise<void> { /* ... */ }
  async getAddress(): Promise<string | null> { /* ... */ }
  async signMessage(message: string): Promise<string> { /* ... */ }
}
```

2. Add to factory:

```typescript
// src/wallets/factory/wallet.factory.ts
export type WalletType = "metamask" | "HederaWalletConnect" | "newwallet";

export function createWallet(type: WalletType): WalletFacade {
  switch (type) {
    case "newwallet":
      return new WalletFacade(new NewWalletAdapter());
    // ...
  }
}
```

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Hedera WalletConnect SDK** - Hedera wallet integration

## 📝 API Reference

### WalletAdapter Interface

```typescript
interface WalletAdapter {
  connect(): Promise<void>;
  getAddress(): Promise<string | null>;
  signMessage(message: string): Promise<string>;
}
```

### WalletFacade

```typescript
class WalletFacade {
  async connect(): Promise<void>
  async getAddress(): Promise<string | null>
  async signMessage(message: string): Promise<string>
}
```

### Factory

```typescript
createWallet(type: WalletType): WalletFacade
```

## 🎨 Features

- ✅ Multi-wallet support
- ✅ Type-safe wallet operations
- ✅ Clean architecture with design patterns
- ✅ Modern React with hooks
- ✅ Responsive UI with Tailwind CSS
- ✅ Error handling and loading states
- ✅ Easy to extend with new wallets

## 📄 License

MIT

## 🤝 Contributing

Contributions welcome! Feel free to submit issues or pull requests.
