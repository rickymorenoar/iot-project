import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Thermometer, Droplets, Move, RefreshCw } from 'lucide-react';

function App() {
  const [data, setData] = useState([]);
  const [latest, setLatest] = useState({ suhu: 0, suara: 0, jarak: 0 });

  // Fungsi ambil data dari Laravel
  const fetchData = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/data');
      setData(response.data);
      if (response.data.length > 0) {
        setLatest(response.data[response.data.length - 1]);
      }
    } catch (error) {
      console.error("Gagal ambil data. Pastikan Laravel (php artisan serve) jalan!", error);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000); // Update tiap 5 detik
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8">
      <h1 className="text-3xl font-bold mb-8 text-blue-400 flex items-center gap-2">
        <RefreshCw className="animate-spin" /> IoT Monitoring Dashboard
      </h1>

      {/* Baris Kartu Sensor */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-slate-800 p-6 rounded-2xl border border-blue-500/30">
          <div className="flex justify-between items-center text-orange-400 mb-2">
            <span className="font-semibold uppercase">Suhu</span>
            <Thermometer />
          </div>
          <div className="text-4xl font-bold">{latest.suhu}°C</div>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl border border-blue-500/30">
          <div className="flex justify-between items-center text-blue-400 mb-2">
            <span className="font-semibold uppercase">Suara</span>
            <Droplets />
          </div>
          <div className="text-4xl font-bold">{latest.suara} dB</div>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl border border-blue-500/30">
          <div className="flex justify-between items-center text-green-400 mb-2">
            <span className="font-semibold uppercase">Jarak</span>
            <Move />
          </div>
          <div className="text-4xl font-bold">{latest.jarak} cm</div>
        </div>
      </div>

      {/* Grafik */}
      <div className="bg-slate-800 p-6 rounded-2xl border border-blue-500/30">
        <h2 className="text-xl font-semibold mb-6">Riwayat Data Sensor</h2>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="created_at" stroke="#94a3b8" fontSize={12} />
              <YAxis stroke="#94a3b8" />
              <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none' }} />
              <Line type="monotone" dataKey="suhu" stroke="#f97316" strokeWidth={3} />
              <Line type="monotone" dataKey="suara" stroke="#3b82f6" strokeWidth={3} />
              <Line type="monotone" dataKey="jarak" stroke="#22c55e" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

export default App;