import './App.css'
import { WalletConnectButton } from './wallets/ui/WalletConnectButton'

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Wallet Adapter + Facade</h1>
        <p>Choose a wallet and connect</p>
      </header>

      <main>
        <WalletConnectButton />
      </main>
    </div>
  )
}

export default App
