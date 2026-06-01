import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const Shipment = () => {
  const [shipments, setShipments] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  const blankForm = { shipmentNumber: '', shipmentDate: '', shipmentStatus: '', destination: '', supplierCode: '' };
  const [form, setForm] = useState(blankForm);

  useEffect(() => {
    fetchShipments();
    fetchSuppliers();
  }, []);

  const fetchShipments = async () => {
    try {
      const { data } = await api.get('/shipments');
      setShipments(data);
    } catch {
      setMessage({ type: 'error', text: 'Failed to fetch shipments' });
    }
  };

  const fetchSuppliers = async () => {
    try {
      const { data } = await api.get('/suppliers');
      setSuppliers(data);
    } catch {
      // silent
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(blankForm);
    setEditingId(null);
    setMessage({ type: '', text: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!form.shipmentNumber || !form.shipmentDate || !form.shipmentStatus || !form.destination || !form.supplierCode) {
      setMessage({ type: 'error', text: 'All fields are required' });
      return;
    }

    try {
      if (editingId) {
        await api.put(`/shipments/${editingId}`, form);
        setMessage({ type: 'success', text: 'Shipment updated successfully' });
      } else {
        await api.post('/shipments', form);
        setMessage({ type: 'success', text: 'Shipment created successfully' });
      }
      resetForm();
      fetchShipments();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Operation failed' });
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.shipmentNumber);
    setForm({
      shipmentNumber: item.shipmentNumber,
      shipmentDate: item.shipmentDate ? item.shipmentDate.split('T')[0] : '',
      shipmentStatus: item.shipmentStatus,
      destination: item.destination,
      supplierCode: item.supplierCode,
    });
    setMessage({ type: '', text: '' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this shipment?')) return;
    try {
      await api.delete(`/shipments/${id}`);
      fetchShipments();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Delete failed' });
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Pending: 'bg-yellow-100 text-yellow-800',
      Shipped: 'bg-blue-100 text-blue-800',
      'In Transit': 'bg-indigo-100 text-indigo-800',
      Delivered: 'bg-green-100 text-green-800',
      Cancelled: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-slate-100 text-slate-800';
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Shipment Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">{editingId ? 'Edit Shipment' : 'Add Shipment'}</h2>
              {editingId && (
                <button onClick={resetForm} className="text-sm text-slate-400 hover:text-slate-600">
                  Cancel
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="shipmentNumber"
                value={form.shipmentNumber}
                onChange={handleChange}
                placeholder="Shipment Number"
                disabled={!!editingId}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none disabled:bg-slate-100 disabled:text-slate-400"
              />
              <input
                name="shipmentDate"
                type="date"
                value={form.shipmentDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <select
                name="shipmentStatus"
                value={form.shipmentStatus}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              >
                <option value="">Select Status</option>
                <option value="Pending">Pending</option>
                <option value="Shipped">Shipped</option>
                <option value="In Transit">In Transit</option>
                <option value="Delivered">Delivered</option>
                <option value="Cancelled">Cancelled</option>
              </select>
              <input
                name="destination"
                value={form.destination}
                onChange={handleChange}
                placeholder="Destination"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <select
                name="supplierCode"
                value={form.supplierCode}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              >
                <option value="">Select Supplier</option>
                {suppliers.map((s) => (
                  <option key={s.supplierCode} value={s.supplierCode}>
                    {s.supplierCode} - {s.supplierName}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className={`w-full rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors ${
                  editingId ? 'bg-amber-600 hover:bg-amber-500' : 'bg-emerald-600 hover:bg-emerald-500'
                }`}
              >
                {editingId ? 'Update Shipment' : 'Create Shipment'}
              </button>
            </form>

            {message.text && (
              <div
                className={`mt-3 rounded-lg px-3 py-2 text-sm ${
                  message.type === 'success'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-red-50 text-red-700 border border-red-200'
                }`}
              >
                {message.text}
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="rounded-xl bg-white shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Number</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Date</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Destination</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Supplier</th>
                    <th className="text-right px-4 py-3 font-medium text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {shipments.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-4 py-8 text-center text-slate-400">No shipments found</td>
                    </tr>
                  ) : (
                    shipments.map((s) => (
                      <tr key={s.shipmentNumber} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-800">{s.shipmentNumber}</td>
                        <td className="px-4 py-3 text-slate-600">
                          {new Date(s.shipmentDate).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(s.shipmentStatus)}`}>
                            {s.shipmentStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{s.destination}</td>
                        <td className="px-4 py-3 text-slate-600">{s.supplierName || s.supplierCode}</td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleEdit(s)}
                              className="rounded-lg px-2 py-1 text-xs font-medium text-amber-600 hover:bg-amber-50 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(s.shipmentNumber)}
                              className="rounded-lg px-2 py-1 text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-slate-200 text-xs text-slate-400">
              {shipments.length} shipment(s)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shipment;
