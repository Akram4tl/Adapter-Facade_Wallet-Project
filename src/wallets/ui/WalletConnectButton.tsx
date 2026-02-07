import { useState } from "react";
import { createWallet, type WalletType } from "../factory/wallet.factory";

export function WalletConnectButton() {
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConnect = async (selectedType: WalletType) => {
    setIsConnecting(true);
    setError(null);
    
    try {
      // Instantiate the wallet only when needed
      const wallet = createWallet(selectedType);
      
      await wallet.connect();
      const addr = await wallet.getAddress();
      setAddress(addr);
    } catch (err) {
      console.error(err);
      setError("Failed to connect. Please try again.");
    } finally {
      setIsConnecting(false);
    }
  };

  // State: Connected
  if (address) {
    return (
      <div className="flex flex-col items-center gap-4 p-6 bg-green-50 rounded-xl border border-green-200">
        <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">
          ✅
        </div>
        <div className="text-center">
          <p className="text-sm text-green-800 font-medium">Wallet Connected</p>
          <p className="font-mono text-gray-700 mt-1 bg-white px-3 py-1 rounded border border-green-200 shadow-sm">
            {address}
          </p>
        </div>
        <button 
          onClick={() => setAddress(null)} 
          className="text-sm text-gray-500 hover:text-red-500 underline"
        >
          Disconnect
        </button>
      </div>
    );
  }

  // State: Selecting Wallet
  return (
    <div className="flex flex-col gap-6 max-w-md mx-auto p-6 bg-white rounded-2xl shadow-xl border border-gray-100">
      <div className="text-center">
        <h2 className="text-xl font-bold text-gray-800">Connect Wallet</h2>
        <p className="text-gray-500 text-sm mt-1">Choose how you want to connect</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* MetaMask Button */}
        <button
          onClick={() => handleConnect("metamask")}
          disabled={isConnecting}
          className="group relative flex flex-col items-center justify-center p-4 h-32 rounded-xl border-2 border-gray-100 hover:border-orange-500 hover:bg-orange-50 transition-all duration-200 disabled:opacity-50"
        >
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg" 
            alt="MetaMask" 
            className="w-10 h-10 mb-2 group-hover:scale-110 transition-transform"
          />
          <span className="font-semibold text-gray-700 group-hover:text-orange-700">MetaMask</span>
        </button>

        {/* Hedera Button */}
        <button
          onClick={() => handleConnect("HederaWalletConnect")}
          disabled={isConnecting}
          className="group relative flex flex-col items-center justify-center p-4 h-32 rounded-xl border-2 border-gray-100 hover:border-black hover:bg-gray-50 transition-all duration-200 disabled:opacity-50"
        >
          <img 
            src="https://cryptologos.cc/logos/hedera-hbar-logo.svg?v=026" 
            alt="Hedera" 
            className="w-10 h-10 mb-2 group-hover:scale-110 transition-transform"
          />
          <span className="font-semibold text-gray-700 group-hover:text-black">Hedera</span>
        </button>
      </div>

      {isConnecting && (
        <div className="flex items-center justify-center gap-2 text-blue-600 bg-blue-50 p-3 rounded-lg animate-pulse">
          <span className="text-sm font-medium">Connecting to wallet...</span>
        </div>
      )}

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 rounded-lg text-center border border-red-100">
          {error}
        </div>
      )}
    </div>
  );
}