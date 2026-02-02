# UAS Pemrograman Web - Integrasi Web3 & Blockchain

**Mata Kuliah:** Pemrograman Web (INF2101)  
**Dosen:** Restiadi Bayu Taruno, S.T., M.Eng.  



##  Identitas Mahasiswa
* **Nama:** Muhammad Dzaki Yoga Pratama
* **NIM:** 241111066
* **Kelas:** B
* **Prodi:** Informatika



##  Deskripsi Proyek
Proyek ini adalah aplikasi web Full-Stack yang menggabungkan teknologi **Web2 (Node.js/Express)** dan **Web3 (Blockchain Ethereum)**. Aplikasi ini mendemonstrasikan bagaimana website modern berinteraksi dengan API tradisional sekaligus melakukan transaksi langsung ke Smart Contract di jaringan blockchain.

Aplikasi **CryptoCharity** ini memungkinkan pengguna untuk:
1. Menghubungkan dompet digital (**MetaMask**).
2. Melakukan donasi ETH secara real-time ke Smart Contract.
3. Membaca riwayat transaksi langsung dari Blockchain (Live).
4. Mengambil data transaksi tambahan dari REST API (Backend).
5. Fitur khusus **Withdraw** bagi pemilik kontrak (Owner).



##  Teknologi yang Digunakan

### Frontend
* **React.js (Vite):** Framework UI utama.
* **Ethers.js (v6):** Library interaksi Ethereum.
* **CSS3 (Custom Properties & Glassmorphism):** Styling modern dan responsif.

### Backend
* **Node.js & Express.js:** Server REST API untuk data transaksi dummy.
* **CORS:** Middleware keamanan akses antar-asal.

### Blockchain
* **Solidity:** Bahasa pemrograman Smart Contract.
* **Sepolia Testnet:** Jaringan Ethereum untuk pengujian transaksi.
* **Remix IDE:** Deployment & Verifikasi Kontrak.



##  Informasi Smart Contract
Kontrak telah berhasil dideploy dan diverifikasi pada jaringan Sepolia:
* **Contract Address:** `0xa6aE45BE75Aa67A698b9708d3e37ff81d8bb33F8`
* **EVM Version:** Paris
* **Compiler:** 0.8.18 / 0.8.19



##  Langkah Instalasi & Menjalankan

### 1. Clone Repository
```bash
git clone [https://github.com/Jakijukyy/uas_pemweb_web3.git](https://github.com/Jakijukyy/uas_pemweb_web3.git)
cd uas_web_web3
cd backend jalankan npm start
cd frontend jalan npm run dev