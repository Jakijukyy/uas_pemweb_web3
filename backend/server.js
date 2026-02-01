const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); 
app.use(express.json());

// Dummy Data Transaksi
// Perbaikan: Gunakan alamat hex asli (42 karakter) agar tampilan UI konsisten
const dummyTransactions = [
    { 
        id: 1, 
        sender: "0xA3826158b83017C55a16875ca3904b114A7EAEb9", 
        amount: "0.5 ETH", 
        date: "2026-01-20" 
    },
    { 
        id: 2, 
        sender: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F", 
        amount: "1.2 ETH", 
        date: "2026-01-21" 
    },
    { 
        id: 3, 
        sender: "0x2546Be6E469Bd76426463991C63B7F670e281B24", 
        amount: "0.05 ETH", 
        date: "2026-01-22" 
    }
];

// Endpoint GET /api/transactions
app.get('/api/transactions', (req, res) => {
    try {
        res.status(200).json({
            status: "success",
            data: dummyTransactions
        });
    } catch (error) {
        res.status(500).json({
            status: "error",
            message: "Internal Server Error"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server Backend berjalan di http://localhost:${PORT}`);
});