const pool = require('../config/db');

const supplierController = {
  async create(req, res) {
    try {
      const { supplierCode, supplierName, telephone, address, email } = req.body;
      if (!supplierCode || !supplierName || !telephone || !address || !email) {
        return res.status(400).json({ error: 'All fields are required' });
      }
      const [result] = await pool.execute(
        'INSERT INTO Supplier (supplierCode, supplierName, telephone, address, email) VALUES (?, ?, ?, ?, ?)',
        [supplierCode, supplierName, telephone, address, email]
      );
      res.status(201).json({ message: 'Supplier created', supplierCode });
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'Supplier code already exists' });
      }
      res.status(500).json({ error: err.message });
    }
  },

  async getAll(req, res) {
    try {
      const [rows] = await pool.query('SELECT * FROM Supplier ORDER BY supplierName');
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = supplierController;
