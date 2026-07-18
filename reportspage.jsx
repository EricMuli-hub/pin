import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFilePdf, FaDownload } from 'react-icons/fa';
import { mockTransactions, monthlyData } from '../data';
import { BarChartComponent } from '../components/Charts';

const ReportsPage = () => {
  const [reportType, setReportType] = useState('monthly');
  const totalSpent = mockTransactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="pt-14 pb-20 min-h-screen">
      <div className="container mx-auto px-3 py-3 space-y-3">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white"><FaFilePdf className="inline text-red-400" /> Reports</h1>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-effect rounded-2xl p-4">
          <div className="grid grid-cols-3 gap-2">
            <button onClick={() => setReportType('daily')} className={`px-3 py-2 rounded-xl font-bold text-xs ${reportType === 'daily' ? 'bg-green-500 text-white' : 'bg-gray-800/50 text-gray-300'}`}>Daily</button>
            <button onClick={() => setReportType('weekly')} className={`px-3 py-2 rounded-xl font-bold text-xs ${reportType === 'weekly' ? 'bg-green-500 text-white' : 'bg-gray-800/50 text-gray-300'}`}>Weekly</button>
            <button onClick={() => setReportType('monthly')} className={`px-3 py-2 rounded-xl font-bold text-xs ${reportType === 'monthly' ? 'bg-green-500 text-white' : 'bg-gray-800/50 text-gray-300'}`}>Monthly</button>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-effect rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white mb-3">{reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report</h3>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-900/50 rounded-xl p-3 text-center"><p className="text-[8px] text-gray-400">Total</p><p className="text-xl font-bold text-yellow-400">${totalSpent}</p></div>
            <div className="bg-gray-900/50 rounded-xl p-3 text-center"><p className="text-[8px] text-gray-400">Transactions</p><p className="text-xl font-bold text-blue-400">{mockTransactions.length}</p></div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-effect rounded-2xl p-4">
          <h4 className="text-xs font-bold text-white mb-2">Trend</h4>
          <BarChartComponent data={monthlyData} dataKey="spent" nameKey="week" height={150} />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-effect rounded-2xl p-4">
          <button onClick={() => alert('📄 Downloading PDF...')} className="w-full bg-red-500 py-3 rounded-xl font-bold text-sm"><FaDownload className="inline mr-2" /> Download PDF</button>
        </motion.div>
      </div>
    </div>
  );
};

export default ReportsPage;