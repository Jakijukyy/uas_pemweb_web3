# UAS Pemrograman Web - Integrasi Web3 & Blockchain

**Mata Kuliah:** Pemrograman Web (INF2101)  
**Dosen:** Restiadi Bayu Taruno, S.T., M.Eng.  



##  Identitas Mahasiswa
* **Nama:** [Muhammad Dzaki Yoga Pratama]
* **NIM:** [241111066]
* **Kelas:** [B]
* **Prodi:** Informatika



##  Deskripsi Proyek
Proyek ini adalah aplikasi web Full-Stack yang menggabungkan teknologi **Web2 (Node.js/Express)** dan **Web3 (Blockchain Ethereum)**. Aplikasi ini bertujuan untuk mendemonstrasikan bagaimana sebuah website dapat berinteraksi dengan API tradisional sekaligus membaca data dari Smart Contract di jaringan blockchain.

Aplikasi ini mensimulasikan platform donasi sederhana di mana pengguna dapat:
1.  Melihat riwayat transaksi (dari Database/API Server).
2.  Menghubungkan dompet digital (MetaMask).
3.  Melihat saldo ETH di dompet mereka.
4.  Melihat total donasi yang tercatat di Smart Contract (Jaringan Sepolia Testnet).



##  Teknologi yang Digunakan

### Frontend
* **React.js (Vite):** Framework UI utama.
* **Ethers.js (v6):** Library untuk berinteraksi dengan Ethereum Blockchain.
* **CSS3 (Flexbox & Grid):** Styling responsif.

### Backend
* **Node.js:** Runtime environment.
* **Express.js:** Framework server untuk membuat REST API.
* **CORS:** Middleware untuk mengizinkan akses dari frontend.

### Blockchain
* **Solidity:** Bahasa pemrograman Smart Contract.
* **Remix IDE:** Tools untuk deploy contract.
* **Sepolia Testnet:** Jaringan Ethereum untuk testing.



##  Fitur Utama

1.  **Integrasi MetaMask**
    * Tombol "Connect Wallet" yang mendeteksi ekstensi MetaMask.
    * Menampilkan alamat akun (Account Address) yang sedang aktif.
    * Menampilkan saldo (Balance) akun dalam satuan ETH.
    
2.  **Interaksi Smart Contract**
    * Membaca data `totalDonations` langsung dari blockchain secara *real-time*.
    * Konversi satuan Wei ke Ether secara otomatis.

3.  **Backend API Consumption**
    * Mengambil data dummy transaksi dari endpoint `/api/transactions`.
    * Menampilkan data dalam format Grid yang rapi.

4.  **Desain Responsif**
    * Tampilan menyesuaikan layar desktop dan mobile menggunakan CSS Grid dan Media Queries.
    * Indikator Error (Alert) jika koneksi wallet gagal atau API mati.



##  Prasyarat (Prerequisites)

Sebelum menjalankan proyek ini, pastikan Anda telah menginstal/memiliki:
1.  **Node.js** (Versi 16 atau terbaru) & **npm**.
2.  Browser dengan ekstensi **MetaMask**.
3.  Akun MetaMask yang terhubung ke **Jaringan Sepolia**.
4.  (Opsional) Sedikit saldo **Sepolia ETH** (bisa didapat dari faucet) untuk testing transaksi, meskipun untuk *read-only* tidak diperlukan gas fee.



##  Langkah Instalasi & Menjalankan

Ikuti langkah-langkah berikut secara berurutan:

### 1. Clone Repository
```bash
git clone [https://github.com/Jakijukyy/uas_pemweb_web3.git)

### 2. Buka di vscode

### 3. Jalankan backend
cd backend ketikkan "node server.js"

### 4. Jalankan frontend
cd frontend "npm run dev"