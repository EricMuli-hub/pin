import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaWallet, FaPiggyBank, FaLightbulb, FaChartLine, FaPlusCircle } from 'react-icons/fa';

const Navigation = () => {
  const location = useLocation();
  const navItems = [
    { path: '/', icon: FaHome, label: 'Home' },
    { path: '/budget', icon: FaWallet, label: 'Budget' },
    { path: '/savings', icon: FaPiggyBank, label: 'Goals' },
    { path: '/alternatives', icon: FaLightbulb, label: 'AI' },
    { path: '/income', icon: FaChartLine, label: 'Income' },
  ];

  return (
    <>
      {/* Top Header */}
      <motion.header initial={{ y: -100 }} animate={{ y: 0 }} className="fixed top-0 w-full z-40 glass-effect">
        <div className="flex justify-between items-center px-4 h-14">
          <Link to="/"><span className="text-xl font-bold gradient-text">MULI OS</span></Link>
          <Link to="/add-expense">
            <motion.button whileTap={{ scale: 0.9 }} className="bg-gradient-to-r from-green-500 to-blue-500 w-10 h-10 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
              <FaPlusCircle className="w-5 h-5" />
            </motion.button>
          </Link>
        </div>
      </motion.header>

      {/* Bottom Navigation */}
      <motion.nav initial={{ y: 100 }} animate={{ y: 0 }} className="fixed bottom-0 w-full z-40 glass-effect safe-bottom">
        <div className="flex justify-around items-center h-16 px-2">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-all ${isActive ? 'text-green-400' : 'text-gray-500'}`}>
                <item.icon className={`w-5 h-5 ${isActive ? 'text-green-400' : ''}`} />
                <span className={`text-[10px] ${isActive ? 'text-green-400' : 'text-gray-500'}`}>{item.label}</span>
                {isActive && <motion.div layoutId="mobileNav" className="w-1 h-1 bg-green-400 rounded-full mt-0.5" />}
              </Link>
            );
          })}
        </div>
      </motion.nav>
    </>
  );
};

export default Navigation;