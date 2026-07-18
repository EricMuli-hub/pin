import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaExclamationTriangle, FaWallet } from 'react-icons/fa';
import { mockTransactions, weeklyData } from '../data';
import { BarChartComponent } from '../components/Charts';

const BudgetPage = () => {
  const [budget] = useState({ total: 3000, spent: 1450, remaining: 1550 });
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 6, minutes: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes } = prev;
        minutes--;
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        return { days, hours, minutes };
      });
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const categoryTotals = mockTransactions.reduce((acc, t) => { acc[t.category] = (acc[t.category] || 0) + t.amount; return acc; }, {});

  return (
    <div className="pt-14 pb-20 min-h-screen">
      <div className="container mx-auto px-3 py-3 space-y-3">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-effect rounded-2xl p-4">
          <h1 className="text-2xl font-bold text-white"><FaWallet className="inline text-green-400" /> Budget</h1>
          <div className="grid grid-cols-3 gap-2 my-3">
            <div className="bg-gray-900/50 rounded-xl p-2 text-center"><p className="text-gray-400 text-[10px]">Total</p><p className="text-lg font-bold text-white">${budget.total}</p></div>
            <div className="bg-gray-900/50 rounded-xl p-2 text-center"><p className="text-gray-400 text-[10px]">Spent</p><p className="text-lg font-bold text-yellow-400">${budget.spent}</p></div>
            <div className="bg-gray-900/50 rounded-xl p-2 text-center"><p className="text-gray-400 text-[10px]">Remaining</p><p className="text-lg font-bold text-green-400">${budget.remaining}</p></div>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
            <motion.div initial={{ width: 0 }} animate={{ width: `${(budget.spent / budget.total) * 100}%` }} className={`h-full ${(budget.spent / budget.total) > 0.8 ? 'bg-red-500' : 'bg-gradient-to-r from-green-400 to-blue-500'}`} />
          </div>
          <p className="text-right text-[10px] text-gray-400 mt-1">{Math.round((budget.spent / budget.total) * 100)}% used</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-effect rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white"><FaClock className="inline text-blue-400" /> Time Left</h3>
          <div className="grid grid-cols-3 gap-2 text-center mt-2">
            <div className="bg-gray-900/50 rounded-xl p-2"><div className="text-2xl font-bold text-blue-400">{timeLeft.days}</div><div className="text-[10px] text-gray-400">Days</div></div>
            <div className="bg-gray-900/50 rounded-xl p-2"><div className="text-2xl font-bold text-green-400">{timeLeft.hours}</div><div className="text-[10px] text-gray-400">Hours</div></div>
            <div className="bg-gray-900/50 rounded-xl p-2"><div className="text-2xl font-bold text-yellow-400">{timeLeft.minutes}</div><div className="text-[10px] text-gray-400">Min</div></div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-effect rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white mb-2">Weekly Trend</h3>
          <BarChartComponent data={weeklyData} dataKey="spent" nameKey="day" height={150} />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-effect rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white mb-2">Categories</h3>
          <div className="space-y-1.5">
            {Object.entries(categoryTotals).map(([name, value]) => (
              <div key={name} className="flex justify-between items-center bg-gray-900/50 rounded-lg px-3 py-2">
                <span className="text-xs text-gray-300">{name}</span>
                <span className="text-xs font-bold text-white">${value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {budget.spent / budget.total > 0.7 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-red-900/30 border border-red-700 rounded-2xl p-3">
            <div className="flex items-center gap-2"><FaExclamationTriangle className="text-red-500" /><p className="text-xs text-red-300 font-bold">70% budget used!</p></div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BudgetPage;