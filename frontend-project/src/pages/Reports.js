import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const Reports = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const { data: res } = await api.get('/reports');
      setData(res);
    } catch {
      // silent
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-slate-400">Loading reports...</div>
      </div>
    );
  }

  const periods = [
    { key: 'daily', label: 'Daily', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700' },
    { key: 'weekly', label: 'Weekly', bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-700' },
    { key: 'monthly', label: 'Monthly', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700' },
  ];

  const StatCard = ({ label, count }) => (
    <div className="rounded-lg bg-white p-4 shadow-sm border border-slate-200">
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-xl font-bold text-slate-800">{count}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-800">Reports Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Suppliers" count={data?.allSuppliers?.length || 0} />
        <StatCard label="Total Shipments" count={data?.allShipments?.length || 0} />
        <StatCard label="Total Deliveries" count={data?.allDeliveries?.length || 0} />
        <StatCard label="Active Shipments" count={data?.allShipments?.filter(s => s.shipmentStatus !== 'Delivered' && s.shipmentStatus !== 'Cancelled').length || 0} />
      </div>

      {periods.map(({ key, label, bg, border, text }) => {
        const period = data?.[key];
        if (!period) return null;

        return (
          <div key={key} className="rounded-xl bg-white shadow-sm border border-slate-200 overflow-hidden">
            <div className={`flex items-center gap-2 px-4 py-3 border-b ${border} ${bg}`}>
              <h2 className={`font-semibold ${text}`}>{label} Overview</h2>
              <div className="ml-auto flex gap-4 text-xs">
                <span>Shipments: {period.shipmentCount}</span>
                <span>Deliveries: {period.deliveryCount}</span>
              </div>
            </div>

            {period.shipments.length > 0 && (
              <div className="px-4 py-3">
                <h3 className="text-sm font-medium text-slate-700 mb-2">Shipments</h3>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="text-left px-2 py-1.5 font-medium text-slate-500">Number</th>
                      <th className="text-left px-2 py-1.5 font-medium text-slate-500">Status</th>
                      <th className="text-left px-2 py-1.5 font-medium text-slate-500">Destination</th>
                    </tr>
                  </thead>
                  <tbody>
                    {period.shipments.map((s) => (
                      <tr key={s.shipmentNumber} className="border-t border-slate-100">
                        <td className="px-2 py-1.5 text-slate-700">{s.shipmentNumber}</td>
                        <td className="px-2 py-1.5 text-slate-600">{s.shipmentStatus}</td>
                        <td className="px-2 py-1.5 text-slate-600">{s.destination}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {period.deliveries.length > 0 && (
              <div className="px-4 py-3 border-t border-slate-100">
                <h3 className="text-sm font-medium text-slate-700 mb-2">Deliveries</h3>
                <table className="w-full text-xs">
                  <thead>
                    <tr className="bg-slate-50">
                      <th className="text-left px-2 py-1.5 font-medium text-slate-500">Code</th>
                      <th className="text-left px-2 py-1.5 font-medium text-slate-500">Qty</th>
                      <th className="text-left px-2 py-1.5 font-medium text-slate-500">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {period.deliveries.map((d) => (
                      <tr key={d.deliveryCode} className="border-t border-slate-100">
                        <td className="px-2 py-1.5 text-slate-700">{d.deliveryCode}</td>
                        <td className="px-2 py-1.5 text-slate-600">{d.quantityDelivered}</td>
                        <td className="px-2 py-1.5 text-slate-600">{d.deliveryStatus}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {period.shipments.length === 0 && period.deliveries.length === 0 && (
              <div className="px-4 py-6 text-center text-sm text-slate-400">
                No records for this period
              </div>
            )}
          </div>
        );
      })}

      {data?.allSuppliers && data.allSuppliers.length > 0 && (
        <div className="rounded-xl bg-white shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
            <h2 className="font-semibold text-slate-700">All Suppliers</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50">
                  <th className="text-left px-4 py-2.5 font-medium text-slate-500">Code</th>
                  <th className="text-left px-4 py-2.5 font-medium text-slate-500">Name</th>
                  <th className="text-left px-4 py-2.5 font-medium text-slate-500">Contact</th>
                </tr>
              </thead>
              <tbody>
                {data.allSuppliers.map((s) => (
                  <tr key={s.supplierCode} className="border-t border-slate-100">
                    <td className="px-4 py-2.5 text-slate-700">{s.supplierCode}</td>
                    <td className="px-4 py-2.5 text-slate-700">{s.supplierName}</td>
                    <td className="px-4 py-2.5 text-slate-600">{s.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;
