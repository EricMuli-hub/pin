import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaBitcoin, FaSearch } from 'react-icons/fa';
import { incomeOpportunities } from '../data';

const IncomePage = () => {
  const [opportunities] = useState(incomeOpportunities);
  const [searchTerm, setSearchTerm] = useState('');
  const [cryptoPrice, setCryptoPrice] = useState({ btc: 67500, eth: 3500 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCryptoPrice({
        btc: 67500 + (Math.random() - 0.5) * 1000,
        eth: 3500 + (Math.random() - 0.5) * 100
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const filtered = opportunities.filter(o => o.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="pt-14 pb-20 min-h-screen">
      <div className="container mx-auto px-3 py-3 space-y-3">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white"><FaBriefcase className="inline text-green-400" /> Income</h1>
        </motion.div>

        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400 text-xs" />
          <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-9 py-3 text-white text-sm focus:border-green-500 focus:outline-none" />
        </div>

        <div className="space-y-3">
          {filtered.map((opp, index) => (
            <motion.div key={opp.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.05 }} className="glass-effect rounded-2xl p-4">
              <div className="flex justify-between items-start">
                <div><h3 className="text-sm font-bold text-white">{opp.title}</h3><p className="text-[10px] text-gray-400">{opp.source}</p></div>
                <div className="text-right"><p className="text-base font-bold text-green-400">{opp.rate}</p></div>
              </div>
              <button className="mt-2 w-full bg-green-500 py-2 rounded-xl font-bold text-sm">Apply Now</button>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-effect rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white"><FaBitcoin className="inline text-yellow-400" /> Live Crypto</h3>
          <div className="space-y-2 mt-2">
            <div className="flex justify-between items-center bg-gray-900/50 rounded-xl p-3"><span className="text-white font-bold text-sm">BTC</span><span className="text-green-400 font-bold text-sm">${cryptoPrice.btc.toFixed(0)}</span></div>
            <div className="flex justify-between items-center bg-gray-900/50 rounded-xl p-3"><span className="text-white font-bold text-sm">ETH</span><span className="text-green-400 font-bold text-sm">${cryptoPrice.eth.toFixed(0)}</span></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default IncomePage;