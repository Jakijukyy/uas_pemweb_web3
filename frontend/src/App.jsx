import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';

// 1. PASTIKAN ALAMAT INI SESUAI DENGAN HASIL DEPLOY TERAKHIR ANDA
const CONTRACT_ADDRESS = "0xa6aE45BE75Aa67A698b9708d3e37ff81d8bb33F8"; 

const CONTRACT_ABI = [
  { "inputs": [], "name": "getTotalDonations", "outputs": [{ "type": "uint256" }], "stateMutability": "view", "type": "function" },
  { "inputs": [], "name": "donate", "outputs": [], "stateMutability": "payable", "type": "function" },
  { "inputs": [], "name": "withdraw", "outputs": [], "stateMutability": "nonpayable", "type": "function" },
  { "inputs": [], "name": "owner", "outputs": [{ "type": "address" }], "stateMutability": "view", "type": "function" },
  { 
    "inputs": [], 
    "name": "getAllTransactions", 
    "outputs": [{
      "components": [
        { "name": "donor", "type": "address" },
        { "name": "amount", "type": "uint256" },
        { "name": "timestamp", "type": "uint256" }
      ],
      "type": "tuple[]"
    }], 
    "stateMutability": "view", 
    "type": "function" 
  }
];

function App() {
  const [account, setAccount] = useState(null);
  const [balance, setBalance] = useState("0");
  const [contractValue, setContractValue] = useState("0");
  const [isOwner, setIsOwner] = useState(false);
  const [blockchainTxs, setBlockchainTxs] = useState([]);
  const [apiTransactions, setApiTransactions] = useState([]);
  const [donationAmount, setDonationAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setAccount(address);
        
        const balanceBigInt = await provider.getBalance(address);
        setBalance(ethers.formatEther(balanceBigInt));
        
        checkOwner(address, provider);
        readSmartContract(provider);
      } catch (err) { console.error("Koneksi gagal", err); }
    } else { alert("Install MetaMask!"); }
  };

  const checkOwner = async (userAddress, provider) => {
    try {
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      const contractOwner = await contract.owner();
      setIsOwner(userAddress.toLowerCase() === contractOwner.toLowerCase());
    } catch (err) { console.log("Gagal cek owner"); }
  };

  const readSmartContract = async (provider) => {
    try {
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      const total = await contract.getTotalDonations();
      setContractValue(ethers.formatEther(total));

      const txs = await contract.getAllTransactions();
      const formattedTxs = txs.map(t => ({
        donor: t.donor,
        amount: ethers.formatEther(t.amount),
        date: new Date(Number(t.timestamp) * 1000).toLocaleString()
      }));
      setBlockchainTxs(formattedTxs.reverse());
    } catch (err) { console.log("Gagal membaca smart contract"); }
  };

  const handleDonate = async () => {
    if (!donationAmount) return;
    try {
      setIsLoading(true);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      
      const tx = await contract.donate({ value: ethers.parseEther(donationAmount) });
      await tx.wait();
      
      alert("🎉 Donasi Berhasil!");
      setDonationAmount("");
      readSmartContract(provider);
    } catch (err) { alert("Transaksi gagal/dibatalkan"); }
    finally { setIsLoading(false); }
  };

  const handleWithdraw = async () => {
    try {
      setIsLoading(true);
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
      
      const tx = await contract.withdraw();
      await tx.wait();
      
      alert("💰 Dana berhasil ditarik ke wallet Owner!");
      readSmartContract(provider);
    } catch (err) { alert("Hanya Owner yang bisa menarik dana!"); }
    finally { setIsLoading(false); }
  };

  useEffect(() => {
    fetch('http://localhost:5000/api/transactions')
      .then(res => res.json())
      .then(data => setApiTransactions(data.data))
      .catch(() => console.log("Backend offline"));
  }, []);

  return (
    <div className="container">
      <header>
        <h1>CryptoCharity</h1>
        <p style={{ color: '#94a3b8' }}>Dashboard Donasi Web3 Terintegrasi</p>
      </header>

      <div className="card">
        {!account ? (
          <button onClick={connectWallet} className="btn-connect"> Connect MetaMask</button>
        ) : (
          <>
            <div className="stats-grid">
              <div className="stat-box">
                <div className="stat-label">Wallet Terhubung</div>
                <div className="address-pill">{account.substring(0, 6)}...{account.substring(38)}</div>
              </div>
              <div className="stat-box">
                <div className="stat-label">Saldo Anda | Saldo Kontrak</div>
                <div style={{ fontWeight: 'bold' }}>
                  {parseFloat(balance).toFixed(4)} ETH | <span style={{ color: '#10b981' }}>{contractValue} ETH</span>
                </div>
              </div>
            </div>

            <div className="donation-box">
              <div className="input-group">
                <input type="number" placeholder="Jumlah ETH" value={donationAmount} onChange={(e) => setDonationAmount(e.target.value)} />
                <button onClick={handleDonate} className="btn-donate" disabled={isLoading}>{isLoading ? "..." : "Donasi"}</button>
              </div>
              
              {/* TOMBOL WITHDRAW (Hanya muncul jika user adalah Owner) */}
              {isOwner && (
                <button onClick={handleWithdraw} className="btn-withdraw" style={{ marginTop: '15px', width: '100%', backgroundColor: '#ef4444' }}>
                   Tarik Dana Kontrak (Owner Only)
                </button>
              )}
            </div>
          </>
        )}
      </div>

      <div className="transactions-section">
        <h2 className="section-title"> Riwayat Blockchain (Live)</h2>
        <div className="grid-container">
          {blockchainTxs.length > 0 ? blockchainTxs.map((tx, i) => (
            <div key={i} className="transaction-card" style={{ borderLeft: '4px solid #6366f1' }}>
              <div className="tx-date">{tx.date}</div>
              <div className="tx-amount">{tx.amount} ETH</div>
              <div className="tx-sender">From: {tx.donor.substring(0, 12)}...</div>
            </div>
          )) : <p>Belum ada transaksi.</p>}
        </div>
      </div>

      <div className="transactions-section" style={{ marginTop: '40px' }}>
        <h2 className="section-title"> Riwayat Backend (API Dummy)</h2>
        <div className="grid-container">
          {apiTransactions.map((tx) => (
            <div key={tx.id} className="transaction-card">
              <div className="tx-date">ID: {tx.id} | {tx.date}</div>
              <div className="tx-amount">{tx.amount} ETH</div>
              <div className="tx-sender">Sender: {tx.sender.substring(0, 12)}...</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;