const pool = require('../config/db');

const shipmentController = {
  async create(req, res) {
    try {
      const { shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
      if (!shipmentNumber || !shipmentDate || !shipmentStatus || !destination || !supplierCode) {
        return res.status(400).json({ error: 'All fields are required' });
      }
      await pool.execute(
        'INSERT INTO Shipment (shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode) VALUES (?, ?, ?, ?, ?)',
        [shipmentNumber, shipmentDate, shipmentStatus, destination, supplierCode]
      );
      res.status(201).json({ message: 'Shipment created', shipmentNumber });
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'Shipment number already exists' });
      }
      res.status(500).json({ error: err.message });
    }
  },

  async getAll(req, res) {
    try {
      const [rows] = await pool.query(
        'SELECT s.*, sp.supplierName FROM Shipment s LEFT JOIN Supplier sp ON s.supplierCode = sp.supplierCode ORDER BY s.shipmentDate DESC'
      );
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const [rows] = await pool.execute('SELECT * FROM Shipment WHERE shipmentNumber = ?', [id]);
      if (rows.length === 0) return res.status(404).json({ error: 'Shipment not found' });
      res.json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { shipmentDate, shipmentStatus, destination, supplierCode } = req.body;
      if (!shipmentDate || !shipmentStatus || !destination || !supplierCode) {
        return res.status(400).json({ error: 'All fields are required' });
      }
      const [result] = await pool.execute(
        'UPDATE Shipment SET shipmentDate = ?, shipmentStatus = ?, destination = ?, supplierCode = ? WHERE shipmentNumber = ?',
        [shipmentDate, shipmentStatus, destination, supplierCode, id]
      );
      if (result.affectedRows === 0) return res.status(404).json({ error: 'Shipment not found' });
      res.json({ message: 'Shipment updated' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const [result] = await pool.execute('DELETE FROM Shipment WHERE shipmentNumber = ?', [id]);
      if (result.affectedRows === 0) return res.status(404).json({ error: 'Shipment not found' });
      res.json({ message: 'Shipment deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = shipmentController;
