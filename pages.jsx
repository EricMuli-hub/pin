import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaWallet, FaChartLine, FaBell, FaClock, FaArrowRight } from 'react-icons/fa';
import { mockTransactions, weeklyData } from '../data';
import { BarChartComponent } from '../components/Charts';

const LandingPage = () => {
  const [netWorth] = useState(12450);
  const [todaySpend, setTodaySpend] = useState(0);
  const [budgetRemaining, setBudgetRemaining] = useState(300);
  const [inflationRate, setInflationRate] = useState(4.8);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    const todayTotal = mockTransactions.filter(t => t.date === today).reduce((sum, t) => sum + t.amount, 0);
    setTodaySpend(todayTotal);
    setBudgetRemaining(300 - todayTotal);
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    const inflationInterval = setInterval(() => {
      setInflationRate(prev => Math.max(0, Math.min(10, prev + (Math.random() - 0.5) * 0.2)));
    }, 10000);
    return () => { clearInterval(timer); clearInterval(inflationInterval); };
  }, []);

  return (
    <div className="pt-14 pb-20 min-h-screen">
      <div className="container mx-auto px-3 py-3 space-y-3">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-effect rounded-2xl p-4">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-xl font-bold text-white">👋 Eric</h2>
              <p className="text-xs text-gray-400">Your financial command center</p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-gray-400">Net Worth</p>
              <p className="text-xl font-bold text-green-400">${netWorth.toLocaleString()}<span className="text-xs text-green-300 ml-1">+2.3%</span></p>
            </div>
          </div>
        </motion.div>

        <AnimatePresence>
          {inflationRate > 3.5 && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} className="bg-red-900/30 border-l-4 border-red-500 p-3 rounded-lg glass-effect">
              <div className="flex items-center gap-2">
                <FaBell className="text-red-500 animate-pulse text-sm" />
                <div>
                  <span className="font-bold text-red-400 text-xs">🚨 URGENT:</span>
                  <span className="text-red-300 text-xs ml-1">Inflation {inflationRate.toFixed(1)}%</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-effect rounded-2xl p-4">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-sm font-bold text-white flex items-center gap-1"><FaChartLine className="text-blue-400 text-xs" />Today's Budget</h3>
            <div className="flex items-center gap-1 text-gray-400 text-xs"><FaClock className="text-green-400" /><span className="font-mono">{currentTime.toLocaleTimeString()}</span></div>
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-300"><span>Spent: <span className="text-yellow-400">${todaySpend}</span></span><span>Remaining: <span className="text-green-400">${budgetRemaining}</span></span></div>
            <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden">
              <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min((todaySpend / 300) * 100, 100)}%` }} className={`h-full ${todaySpend / 300 > 0.8 ? 'bg-red-500' : 'bg-gradient-to-r from-green-400 to-blue-500'}`} transition={{ duration: 0.5 }} />
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-effect rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white mb-2">📊 Weekly Spend</h3>
          <BarChartComponent data={weeklyData} dataKey="spent" nameKey="day" height={150} />
        </motion.div>

        <div className="grid grid-cols-4 gap-2">
          <Link to="/add-expense"><motion.button whileTap={{ scale: 0.95 }} className="w-full bg-green-500 p-3 rounded-xl font-bold text-white text-xs">➕ Add</motion.button></Link>
          <Link to="/savings"><motion.button whileTap={{ scale: 0.95 }} className="w-full bg-blue-500 p-3 rounded-xl font-bold text-white text-xs">🎯 Goals</motion.button></Link>
          <Link to="/alternatives"><motion.button whileTap={{ scale: 0.95 }} className="w-full bg-purple-500 p-3 rounded-xl font-bold text-white text-xs">💡 AI</motion.button></Link>
          <Link to="/income"><motion.button whileTap={{ scale: 0.95 }} className="w-full bg-orange-500 p-3 rounded-xl font-bold text-white text-xs">📈 Earn</motion.button></Link>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="bg-blue-900/20 border border-blue-700/50 rounded-2xl p-3">
          <h4 className="font-bold text-blue-300 text-xs">💡 Smart Tip</h4>
          <p className="text-blue-200 text-xs mt-1">You spent $25 on transport today. Try public transport to save 70%!</p>
          <Link to="/alternatives" className="inline-flex items-center gap-1 mt-2 text-green-400 text-xs">View all <FaArrowRight className="text-[10px]" /></Link>
        </motion.div>
      </div>
    </div>
  );
};

export default LandingPage;