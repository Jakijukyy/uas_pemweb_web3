import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';

// 1. Masukkan Contract Address & ABI dari Remix di sini
const CONTRACT_ADDRESS = "0xYourContractAddressHere"; 
const CONTRACT_ABI = [
  {
    "inputs": [],
    "name": "getTotalDonations",
    "outputs": [{"internalType": "uint256","name": "","type": "uint256"}],
    "stateMutability": "view","type": "function"
  }
];

function App() {
  // State Management
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState(null);
  const [contractValue, setContractValue] = useState(null);
  const [apiTransactions, setApiTransactions] = useState([]);
  const [error, setError] = useState(null);

  // Fungsi: Koneksi ke MetaMask
  const connectWallet = async () => {
    setError(null);
    if (window.ethereum) {
      try {
        // Request akses akun
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);

        // Ambil Saldo
        const balanceBigInt = await provider.getBalance(address);
        const balanceEth = ethers.formatEther(balanceBigInt);
        setBalance(balanceEth);

        // Baca Smart Contract
        readSmartContract(provider);

      } catch (err) {
        setError("Gagal terkoneksi: " + err.message);
      }
    } else {
      setError("MetaMask tidak terdeteksi! Silakan install ekstensi browser.");
    }
  };

  // Fungsi: Baca Data Smart Contract
  const readSmartContract = async (provider) => {
    try {
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      // Panggil fungsi di contract (misal: getTotalDonations)
      const data = await contract.getTotalDonations(); 
      setContractValue(ethers.formatEther(data)); // Konversi Wei ke ETH
    } catch (err) {
      console.error("Gagal membaca contract:", err);
      // Tidak set error UI agar user tetap bisa melihat data lain jika contract belum dideploy
      setContractValue("Contract not found/deployed");
    }
  };

  // Fungsi: Ambil Data dari Backend API
  useEffect(() => {
    fetch('http://localhost:5000/api/transactions')
      .then(res => res.json())
      .then(data => setApiTransactions(data.data))
      .catch(err => console.error("Gagal ambil data backend:", err));
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Web3 Dashboard</h1>
        {error && <div className="error-box">{error}</div>}
      </header>

      {/* Bagian Wallet & Blockchain */}
      <section className="card wallet-section">
        <h2>Koneksi Wallet</h2>
        {!account ? (
          <button onClick={connectWallet} className="btn-connect">
            Connect MetaMask
          </button>
        ) : (
          <div className="wallet-info">
            <p><strong>Akun:</strong> {account}</p>
            <p><strong>Saldo Wallet:</strong> {balance} ETH</p>
            <p><strong>Total Donasi (Smart Contract):</strong> {contractValue} ETH</p>
          </div>
        )}
      </section>

      {/* Bagian Transaksi dari Backend */}
      <section className="transactions-section">
        <h2>Riwayat Transaksi (dari Backend)</h2>
        <div className="grid-container">
          {apiTransactions.map((tx) => (
            <div key={tx.id} className="card transaction-card">
              <p><strong>Sender:</strong> {tx.sender}</p>
              <p><strong>Amount:</strong> {tx.amount}</p>
              <p><strong>Date:</strong> {tx.date}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;