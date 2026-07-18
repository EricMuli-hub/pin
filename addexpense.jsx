import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaMicrophone, FaUpload, FaDollarSign, FaTag, FaCalendarAlt } from 'react-icons/fa';

const AddExpense = () => {
  const navigate = useNavigate();
  const [expense, setExpense] = useState({ amount: '', category: 'Food', description: '', date: new Date().toISOString().split('T')[0] });
  const [isRecording, setIsRecording] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const categories = ['Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Education', 'Other'];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    const amount = parseFloat(expense.amount);
    setTimeout(() => {
      if (amount > 50) {
        setPrediction({ alert: '⚠️ High spending!', alternative: `Try reducing to $${Math.round(amount * 0.6)}`, savings: Math.round(amount * 0.4), color: 'red' });
      } else {
        setPrediction({ alert: '✅ Great habit!', alternative: 'Keep it up!', savings: 0, color: 'green' });
      }
      setIsLoading(false);
      setTimeout(() => navigate('/'), 3000);
    }, 1500);
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.webkitSpeechRecognition || window.SpeechRecognition;
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      recognition.onstart = () => setIsRecording(true);
      recognition.onend = () => setIsRecording(false);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        const match = transcript.match(/\d+/);
        if (match) setExpense({...expense, amount: match[0], description: transcript});
      };
      recognition.start();
    } else {
      alert('Voice works on Chrome mobile');
    }
  };

  return (
    <div className="pt-14 pb-20 min-h-screen">
      <div className="container mx-auto px-3 py-3">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="glass-effect rounded-2xl p-4">
          <h1 className="text-2xl font-bold mb-4 gradient-text">Add Expense</h1>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-gray-300 text-xs mb-1"><FaDollarSign className="inline text-green-400" /> Amount ($)</label>
              <input type="number" value={expense.amount} onChange={(e) => setExpense({...expense, amount: e.target.value})} className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white text-lg focus:border-green-500 focus:outline-none" placeholder="0.00" required step="0.01" min="0.01" autoFocus />
            </div>
            <div>
              <label className="block text-gray-300 text-xs mb-1"><FaTag className="inline text-blue-400" /> Category</label>
              <select value={expense.category} onChange={(e) => setExpense({...expense, category: e.target.value})} className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-green-500 focus:outline-none">
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-gray-300 text-xs mb-1">Description</label>
              <input type="text" value={expense.description} onChange={(e) => setExpense({...expense, description: e.target.value})} className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-green-500 focus:outline-none" placeholder="What did you buy?" />
            </div>
            <div>
              <label className="block text-gray-300 text-xs mb-1"><FaCalendarAlt className="inline text-purple-400" /> Date</label>
              <input type="date" value={expense.date} onChange={(e) => setExpense({...expense, date: e.target.value})} className="w-full bg-gray-900/50 border border-gray-700 rounded-xl px-4 py-3 text-white focus:border-green-500 focus:outline-none" />
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={handleVoiceInput} className={`flex-1 px-4 py-3 rounded-xl font-bold transition-all ${isRecording ? 'bg-red-500 animate-pulse' : 'bg-blue-500'}`}>
                <FaMicrophone className="inline mr-2" />{isRecording ? '...' : 'Voice'}
              </button>
              <motion.button whileTap={{ scale: 0.95 }} type="submit" disabled={isLoading} className="flex-[2] bg-gradient-to-r from-green-500 to-blue-500 py-3 rounded-xl font-bold shadow-lg disabled:opacity-50">
                <FaUpload className="inline mr-2" />{isLoading ? '...' : 'Save'}
              </motion.button>
            </div>
          </form>
          {isLoading && <div className="mt-4 text-center"><div className="inline-block w-8 h-8 border-4 border-green-400 border-t-transparent rounded-full animate-spin"></div><p className="text-gray-400 text-xs mt-1">AI analyzing...</p></div>}
          {prediction && !isLoading && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 bg-gray-900/50 rounded-xl p-3 border ${prediction.color === 'red' ? 'border-red-500/50' : 'border-green-500/50'}`}>
              <p className={`text-sm font-bold ${prediction.color === 'red' ? 'text-red-400' : 'text-green-400'}`}>{prediction.alert}</p>
              <p className="text-xs text-gray-300 mt-1">{prediction.alternative}</p>
              {prediction.savings > 0 && <p className="text-yellow-400 font-bold text-xs mt-1">💰 Save ${prediction.savings}</p>}
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default AddExpense;