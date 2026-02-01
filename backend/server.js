const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Mengizinkan frontend mengakses API ini
app.use(express.json());

// Dummy Data Transaksi
const dummyTransactions = [
    { id: 1, sender: "0x123...abc", amount: "0.5 ETH", date: "2024-01-20" },
    { id: 2, sender: "0x456...def", amount: "1.2 ETH", date: "2024-01-21" },
    { id: 3, sender: "0x789...ghi", amount: "0.05 ETH", date: "2024-01-22" }
];

// Endpoint GET /api/transactions
app.get('/api/transactions', (req, res) => {
    res.json({
        status: "success",
        data: dummyTransactions
    });
});

app.listen(PORT, () => {
    console.log(`Server Backend berjalan di http://localhost:${PORT}`);
});