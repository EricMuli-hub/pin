import React from 'react';
import { motion } from 'framer-motion';
import { FaLightbulb, FaCheck, FaTimes } from 'react-icons/fa';
import { mockSuggestions } from '../data';

const AlternativesPage = () => {
  const totalSavings = mockSuggestions.reduce((sum, s) => sum + s.savings, 0);

  return (
    <div className="pt-14 pb-20 min-h-screen">
      <div className="container mx-auto px-3 py-3 space-y-3">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-2xl font-bold text-white"><FaLightbulb className="inline text-yellow-400" /> AI Tips</h1>
          <div className="mt-2 bg-green-500/20 border border-green-500/50 rounded-xl p-2"><span className="text-base font-bold text-green-400">💰 ${totalSavings}/day saved</span></div>
        </motion.div>

        <div className="space-y-3">
          {mockSuggestions.map((s, index) => (
            <motion.div key={s.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="glass-effect rounded-2xl p-4">
              <div className="flex justify-between items-start">
                <span className="text-[10px] bg-gray-700/50 px-2 py-0.5 rounded-full text-gray-300">{s.category}</span>
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${s.impact === 'high' ? 'bg-red-500/30 text-red-300' : s.impact === 'medium' ? 'bg-yellow-500/30 text-yellow-300' : 'bg-blue-500/30 text-blue-300'}`}>{s.impact.toUpperCase()}</span>
              </div>
              <div className="space-y-1 mt-2">
                <div className="flex items-center gap-2 text-red-400 text-xs"><FaTimes className="text-xs" /> Current: {s.current}</div>
                <div className="flex items-center gap-2 text-green-400 text-xs"><FaCheck className="text-xs" /> Alternative: {s.alternative}</div>
                <div className="flex items-center gap-2 text-yellow-400 font-bold text-xs">Save ${s.savings}/day</div>
              </div>
              <button onClick={() => alert(`✅ Applied: ${s.action}`)} className="mt-2 w-full bg-gradient-to-r from-green-500 to-blue-500 py-2 rounded-xl font-bold text-sm">Apply: {s.action}</button>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-700/50 rounded-2xl p-4">
          <h3 className="text-sm font-bold text-white mb-2">📊 Monthly Impact</h3>
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-gray-900/50 rounded-xl p-2 text-center"><p className="text-[8px] text-gray-400">Current</p><p className="text-sm font-bold text-red-400">${totalSavings * 30 + 2000}</p></div>
            <div className="bg-gray-900/50 rounded-xl p-2 text-center"><p className="text-[8px] text-gray-400">With Tips</p><p className="text-sm font-bold text-green-400">${(totalSavings * 30 + 2000) - totalSavings * 30}</p></div>
            <div className="bg-gray-900/50 rounded-xl p-2 text-center"><p className="text-[8px] text-gray-400">Monthly Save</p><p className="text-sm font-bold text-yellow-400">${totalSavings * 30}</p></div>
            <div className="bg-gray-900/50 rounded-xl p-2 text-center"><p className="text-[8px] text-gray-400">Yearly</p><p className="text-sm font-bold text-blue-400">${totalSavings * 365}</p></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AlternativesPage;