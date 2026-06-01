import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const Delivery = () => {
  const [deliveries, setDeliveries] = useState([]);
  const [shipments, setShipments] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  const blankForm = { deliveryCode: '', deliveryDate: '', quantityDelivered: '', deliveryStatus: '', shipmentNumber: '' };
  const [form, setForm] = useState(blankForm);

  useEffect(() => {
    fetchDeliveries();
    fetchShipments();
  }, []);

  const fetchDeliveries = async () => {
    try {
      const { data } = await api.get('/deliveries');
      setDeliveries(data);
    } catch {
      setMessage({ type: 'error', text: 'Failed to fetch deliveries' });
    }
  };

  const fetchShipments = async () => {
    try {
      const { data } = await api.get('/shipments');
      setShipments(data);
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

    if (!form.deliveryCode || !form.deliveryDate || !form.quantityDelivered || !form.deliveryStatus || !form.shipmentNumber) {
      setMessage({ type: 'error', text: 'All fields are required' });
      return;
    }

    try {
      if (editingId) {
        await api.put(`/deliveries/${editingId}`, form);
        setMessage({ type: 'success', text: 'Delivery updated successfully' });
      } else {
        await api.post('/deliveries', form);
        setMessage({ type: 'success', text: 'Delivery created successfully' });
      }
      resetForm();
      fetchDeliveries();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Operation failed' });
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.deliveryCode);
    setForm({
      deliveryCode: item.deliveryCode,
      deliveryDate: item.deliveryDate ? item.deliveryDate.split('T')[0] : '',
      quantityDelivered: item.quantityDelivered,
      deliveryStatus: item.deliveryStatus,
      shipmentNumber: item.shipmentNumber,
    });
    setMessage({ type: '', text: '' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this delivery?')) return;
    try {
      await api.delete(`/deliveries/${id}`);
      fetchDeliveries();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Delete failed' });
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      Pending: 'bg-yellow-100 text-yellow-800',
      'In Progress': 'bg-blue-100 text-blue-800',
      Completed: 'bg-green-100 text-green-800',
      Failed: 'bg-red-100 text-red-800',
    };
    return colors[status] || 'bg-slate-100 text-slate-800';
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Delivery Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-800">{editingId ? 'Edit Delivery' : 'Add Delivery'}</h2>
              {editingId && (
                <button onClick={resetForm} className="text-sm text-slate-400 hover:text-slate-600">
                  Cancel
                </button>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="deliveryCode"
                value={form.deliveryCode}
                onChange={handleChange}
                placeholder="Delivery Code"
                disabled={!!editingId}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none disabled:bg-slate-100 disabled:text-slate-400"
              />
              <input
                name="deliveryDate"
                type="date"
                value={form.deliveryDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <input
                name="quantityDelivered"
                type="number"
                value={form.quantityDelivered}
                onChange={handleChange}
                placeholder="Quantity Delivered"
                min="0"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <select
                name="deliveryStatus"
                value={form.deliveryStatus}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              >
                <option value="">Select Status</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Failed">Failed</option>
              </select>
              <select
                name="shipmentNumber"
                value={form.shipmentNumber}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              >
                <option value="">Select Shipment</option>
                {shipments.map((s) => (
                  <option key={s.shipmentNumber} value={s.shipmentNumber}>
                    {s.shipmentNumber} - {s.destination}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className={`w-full rounded-lg px-4 py-2 text-sm font-medium text-white transition-colors ${
                  editingId ? 'bg-amber-600 hover:bg-amber-500' : 'bg-emerald-600 hover:bg-emerald-500'
                }`}
              >
                {editingId ? 'Update Delivery' : 'Create Delivery'}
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
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Code</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Date</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Qty</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Status</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Shipment</th>
                    <th className="text-right px-4 py-3 font-medium text-slate-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {deliveries.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-4 py-8 text-center text-slate-400">No deliveries found</td>
                    </tr>
                  ) : (
                    deliveries.map((d) => (
                      <tr key={d.deliveryCode} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-800">{d.deliveryCode}</td>
                        <td className="px-4 py-3 text-slate-600">
                          {new Date(d.deliveryDate).toLocaleDateString()}
                        </td>
                        <td className="px-4 py-3 text-slate-600">{d.quantityDelivered}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadge(d.deliveryStatus)}`}>
                            {d.deliveryStatus}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-slate-600">{d.shipmentNumber}</td>
                        <td className="px-4 py-3 text-right">
                          <div className="flex items-center justify-end gap-1">
                            <button
                              onClick={() => handleEdit(d)}
                              className="rounded-lg px-2 py-1 text-xs font-medium text-amber-600 hover:bg-amber-50 transition-colors"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(d.deliveryCode)}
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
              {deliveries.length} delivery(ies)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Delivery;
