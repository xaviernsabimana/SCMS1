const pool = require('../config/db');

const reportController = {
  async getReports(req, res) {
    try {
      const today = new Date();
      const todayStr = today.toISOString().split('T')[0];

      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());
      const startOfWeekStr = startOfWeek.toISOString().split('T')[0];

      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      const startOfMonthStr = startOfMonth.toISOString().split('T')[0];

      const [dailyShipments] = await pool.execute(
        'SELECT * FROM Shipment WHERE shipmentDate = ?',
        [todayStr]
      );
      const [weeklyShipments] = await pool.execute(
        'SELECT * FROM Shipment WHERE shipmentDate >= ? AND shipmentDate <= ?',
        [startOfWeekStr, todayStr]
      );
      const [monthlyShipments] = await pool.execute(
        'SELECT * FROM Shipment WHERE shipmentDate >= ? AND shipmentDate <= ?',
        [startOfMonthStr, todayStr]
      );
      const [allShipments] = await pool.query('SELECT * FROM Shipment');

      const [dailyDeliveries] = await pool.execute(
        'SELECT * FROM Delivery WHERE deliveryDate = ?',
        [todayStr]
      );
      const [weeklyDeliveries] = await pool.execute(
        'SELECT * FROM Delivery WHERE deliveryDate >= ? AND deliveryDate <= ?',
        [startOfWeekStr, todayStr]
      );
      const [monthlyDeliveries] = await pool.execute(
        'SELECT * FROM Delivery WHERE deliveryDate >= ? AND deliveryDate <= ?',
        [startOfMonthStr, todayStr]
      );
      const [allDeliveries] = await pool.query('SELECT * FROM Delivery');

      const [suppliers] = await pool.query('SELECT * FROM Supplier');

      res.json({
        daily: {
          shipments: dailyShipments,
          deliveries: dailyDeliveries,
          suppliers: [],
          shipmentCount: dailyShipments.length,
          deliveryCount: dailyDeliveries.length,
        },
        weekly: {
          shipments: weeklyShipments,
          deliveries: weeklyDeliveries,
          suppliers: [],
          shipmentCount: weeklyShipments.length,
          deliveryCount: weeklyDeliveries.length,
        },
        monthly: {
          shipments: monthlyShipments,
          deliveries: monthlyDeliveries,
          suppliers: [],
          shipmentCount: monthlyShipments.length,
          deliveryCount: monthlyDeliveries.length,
        },
        allSuppliers: suppliers,
        allShipments,
        allDeliveries,
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  },
};

module.exports = reportController;
