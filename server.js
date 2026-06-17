import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const app = express();
app.use(cors());
app.use(express.json());

let db;

// 1. CONNECT TO SQLITE & CREATE TABLE
async function initDB() {
    db = await open({
        filename: './dreamglosses.db',
        driver: sqlite3.Database
    });
    console.log('✅ Connected to SQLite Database safely!');

    await db.exec(`
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            date TEXT,
            name TEXT,
            address TEXT,
            items TEXT,
            total TEXT,
            payment TEXT
        )
    `);
}
initDB();

// 2. API ENDPOINTS
app.get('/api/orders', async (req, res) => {
    try {
        const orders = await db.all('SELECT * FROM orders ORDER BY id DESC');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching orders' });
    }
});

app.post('/api/orders', async (req, res) => {
    try {
        const { date, name, address, items, total, payment } = req.body;
        await db.run(
            'INSERT INTO orders (date, name, address, items, total, payment) VALUES (?, ?, ?, ?, ?, ?)',
            [date, name, address, items, total, payment]
        );
        res.status(201).json({ message: 'Order saved successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error saving order' });
    }
});

app.delete('/api/orders/:id', async (req, res) => {
    try {
        await db.run('DELETE FROM orders WHERE id = ?', req.params.id);
        res.json({ message: 'Order deleted successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting order' });
    }
});

app.put('/api/orders/:id', async (req, res) => {
    try {
        const { name, address, items, total, payment } = req.body;
        await db.run(
            'UPDATE orders SET name = ?, address = ?, items = ?, total = ?, payment = ? WHERE id = ?',
            [name, address, items, total, payment, req.params.id]
        );
        res.json({ message: 'Order updated successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating order' });
    }
});

app.listen(3001, () => {
    console.log('🚀 Backend running perfectly on http://localhost:3001');
});