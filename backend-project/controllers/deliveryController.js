const pool = require('../config/db');

const deliveryController = {
  async create(req, res) {
    try {
      const { deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
      if (!deliveryCode || !deliveryDate || !quantityDelivered || !deliveryStatus || !shipmentNumber) {
        return res.status(400).json({ error: 'All fields are required' });
      }
      await pool.execute(
        'INSERT INTO Delivery (deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber) VALUES (?, ?, ?, ?, ?)',
        [deliveryCode, deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber]
      );
      res.status(201).json({ message: 'Delivery created', deliveryCode });
    } catch (err) {
      if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({ error: 'Delivery code already exists' });
      }
      res.status(500).json({ error: err.message });
    }
  },

  async getAll(req, res) {
    try {
      const [rows] = await pool.query(
        `SELECT d.*, s.shipmentDate, s.shipmentStatus as shipmentStatusRef
         FROM Delivery d
         LEFT JOIN Shipment s ON d.shipmentNumber = s.shipmentNumber
         ORDER BY d.deliveryDate DESC`
      );
      res.json(rows);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async getById(req, res) {
    try {
      const { id } = req.params;
      const [rows] = await pool.execute('SELECT * FROM Delivery WHERE deliveryCode = ?', [id]);
      if (rows.length === 0) return res.status(404).json({ error: 'Delivery not found' });
      res.json(rows[0]);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber } = req.body;
      if (!deliveryDate || !quantityDelivered || !deliveryStatus || !shipmentNumber) {
        return res.status(400).json({ error: 'All fields are required' });
      }
      const [result] = await pool.execute(
        'UPDATE Delivery SET deliveryDate = ?, quantityDelivered = ?, deliveryStatus = ?, shipmentNumber = ? WHERE deliveryCode = ?',
        [deliveryDate, quantityDelivered, deliveryStatus, shipmentNumber, id]
      );
      if (result.affectedRows === 0) return res.status(404).json({ error: 'Delivery not found' });
      res.json({ message: 'Delivery updated' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      const [result] = await pool.execute('DELETE FROM Delivery WHERE deliveryCode = ?', [id]);
      if (result.affectedRows === 0) return res.status(404).json({ error: 'Delivery not found' });
      res.json({ message: 'Delivery deleted' });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = deliveryController;
