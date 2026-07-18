import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaTarget, FaRocket, FaClock, FaPlus } from 'react-icons/fa';
import { mockGoals } from '../data';

const SavingsPage = () => {
  const [goals] = useState(mockGoals);
  const [showForm, setShowForm] = useState(false);
  const [newGoal, setNewGoal] = useState({ name: '', target: '', deadline: '' });
  const totalSaved = goals.reduce((sum, g) => sum + g.saved, 0);
  const totalTarget = goals.reduce((sum, g) => sum + g.target, 0);

  return (
    <div className="pt-14 pb-20 min-h-screen">
      <div className="container mx-auto px-3 py-3 space-y-3">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-white"><FaTarget className="inline text-green-400" /> Goals</h1>
          <button onClick={() => setShowForm(!showForm)} className="bg-gradient-to-r from-green-500 to-blue-500 px-3 py-2 rounded-lg font-bold text-white text-sm"><FaPlus className="inline text-xs" /> New</button>
        </div>

        {showForm && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-effect rounded-2xl p-4">
            <input type="text" placeholder="Goal name" value={newGoal.name} onChange={(e) => setNewGoal({...newGoal, name: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm mb-2 focus:border-green-500 focus:outline-none" />
            <input type="number" placeholder="Target ($)" value={newGoal.target} onChange={(e) => setNewGoal({...newGoal, target: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm mb-2 focus:border-green-500 focus:outline-none" />
            <input type="date" value={newGoal.deadline} onChange={(e) => setNewGoal({...newGoal, deadline: e.target.value})} className="w-full bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white text-sm mb-2 focus:border-green-500 focus:outline-none" />
            <button onClick={() => { if (newGoal.name && newGoal.target) { alert(`✅ Goal "${newGoal.name}" added!`); setShowForm(false); setNewGoal({ name: '', target: '', deadline: '' }); } }} className="w-full bg-green-500 py-2 rounded-xl font-bold text-sm">Save</button>
          </motion.div>
        )}
        
        <div className="space-y-3">
          {goals.map((goal, index) => {
            const progress = (goal.saved / goal.target) * 100;
            return (
              <motion.div key={goal.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * 0.1 }} className="glass-effect rounded-2xl p-4">
                <div className="flex justify-between items-start">
                  <div><h3 className="text-base font-bold text-white">{goal.name}</h3><p className="text-[10px] text-gray-400"><FaClock className="inline text-xs" /> Due: {goal.deadline}</p></div>
                  <div className="text-right"><p className="text-[10px] text-gray-400">Progress</p><p className="text-lg font-bold text-green-400">{Math.round(progress)}%</p></div>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2.5 overflow-hidden mt-2">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(progress, 100)}%` }} transition={{ duration: 1 }} className="h-full bg-gradient-to-r from-green-400 to-blue-500" />
                </div>
                <div className="flex justify-between mt-1 text-[10px]"><span className="text-gray-400">${goal.saved}</span><span className="text-gray-400">${goal.target}</span></div>
                <div className="mt-2 flex gap-2"><button className="flex-1 bg-green-500 py-2 rounded-lg font-bold text-xs">Add</button><button className="flex-1 bg-blue-500 py-2 rounded-lg font-bold text-xs">Adjust</button></div>
              </motion.div>
            );
          })}
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-700/50 rounded-2xl p-4">
          <h4 className="font-bold text-white text-sm"><FaRocket className="inline text-green-400" /> Total Progress</h4>
          <p className="text-xs text-gray-300 mt-1">Saved ${totalSaved} of ${totalTarget} ({Math.round((totalSaved/totalTarget)*100)}%)</p>
        </motion.div>
      </div>
    </div>
  );
};

export default SavingsPage;