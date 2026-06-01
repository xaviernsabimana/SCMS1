import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const Supplier = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [form, setForm] = useState({
    supplierCode: '',
    supplierName: '',
    telephone: '',
    address: '',
    email: '',
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    try {
      const { data } = await api.get('/suppliers');
      setSuppliers(data);
    } catch {
      setMessage({ type: 'error', text: 'Failed to fetch suppliers' });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: '', text: '' });

    if (!form.supplierCode || !form.supplierName || !form.telephone || !form.address || !form.email) {
      setMessage({ type: 'error', text: 'All fields are required' });
      return;
    }

    try {
      await api.post('/suppliers', form);
      setMessage({ type: 'success', text: 'Supplier created successfully' });
      setForm({ supplierCode: '', supplierName: '', telephone: '', address: '', email: '' });
      fetchSuppliers();
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.error || 'Failed to create supplier' });
    }
  };

  const filtered = suppliers.filter((s) =>
    s.supplierName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.supplierCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Supplier Management</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-2">
          <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
            <h2 className="text-lg font-semibold text-slate-800 mb-4">Add Supplier</h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="supplierCode"
                value={form.supplierCode}
                onChange={handleChange}
                placeholder="Supplier Code"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <input
                name="supplierName"
                value={form.supplierName}
                onChange={handleChange}
                placeholder="Supplier Name"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <input
                name="telephone"
                value={form.telephone}
                onChange={handleChange}
                placeholder="Telephone"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <input
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Address"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                type="email"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-500 transition-colors"
              >
                Create Supplier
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
            <div className="p-4 border-b border-slate-200">
              <input
                type="text"
                placeholder="Search suppliers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full text-sm focus:outline-none"
              />
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Code</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Name</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Telephone</th>
                    <th className="text-left px-4 py-3 font-medium text-slate-600">Email</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan="4" className="px-4 py-8 text-center text-slate-400">
                        No suppliers found
                      </td>
                    </tr>
                  ) : (
                    filtered.map((s) => (
                      <tr key={s.supplierCode} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 font-medium text-slate-800">{s.supplierCode}</td>
                        <td className="px-4 py-3 text-slate-600">{s.supplierName}</td>
                        <td className="px-4 py-3 text-slate-600">{s.telephone}</td>
                        <td className="px-4 py-3 text-slate-600">{s.email}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-3 border-t border-slate-200 text-xs text-slate-400">
              {filtered.length} supplier(s)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Supplier;
