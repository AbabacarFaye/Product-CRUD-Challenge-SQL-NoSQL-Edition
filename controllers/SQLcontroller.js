const pool = require('../config/dbMysql');

// CREATE Table initially (helper)
const initializeDatabase = async () => {
    try {
        const query = `
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                category VARCHAR(255),
                inStock BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
        `;
        await pool.query(query);
    } catch (err) {
        console.error('Error creating MySQL table:', err);
    }
};
initializeDatabase();

// POST /products → Create product
exports.createProduct = async (req, res) => {
    const { name, price, category, inStock } = req.body;
    const initialInStock = inStock !== undefined ? inStock : true;
    try {
        const [result] = await pool.query(
            'INSERT INTO products (name, price, category, inStock) VALUES (?, ?, ?, ?)',
            [name, price, category, initialInStock]
        );
        res.status(201).json({ id: result.insertId, name, price, category, inStock: initialInStock });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET /products → Read all products
exports.getProducts = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM products');
        res.status(200).json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// GET /products/:id → Read one product
exports.getProductById = async (req, res) => {
    const { id } = req.params;
    try {
        const [rows] = await pool.query('SELECT * FROM products WHERE id = ?', [id]);
        if (rows.length === 0) return res.status(404).json({ message: 'Product not found' });
        res.status(200).json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// PUT /products/:id → Update product
exports.updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, category, inStock } = req.body;
    try {
        const [result] = await pool.query(
            'UPDATE products SET name = ?, price = ?, category = ?, inStock = ? WHERE id = ?',
            [name, price, category, inStock, id]
        );
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Product not found' });
        res.status(200).json({ id, name, price, category, inStock });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// DELETE /products/:id → Delete product
exports.deleteProduct = async (req, res) => {
    const { id } = req.params;
    try {
        const [result] = await pool.query('DELETE FROM products WHERE id = ?', [id]);
        if (result.affectedRows === 0) return res.status(404).json({ message: 'Product not found' });
        res.status(200).json({ message: 'Product deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
