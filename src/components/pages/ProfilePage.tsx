import React from 'react';
import { motion } from 'framer-motion';

const ProfilePage: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div
      className="p-5 pb-20 space-y-6"
      variants={container}
      initial="hidden"
      animate="show"
    >
      {/* Profile Header */}
      <motion.div variants={item} className="bg-gradient-to-br from-orange-500/20 to-orange-600/10 backdrop-blur-xl rounded-2xl p-6 border border-orange-500/20">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-3xl font-bold text-white">
            JD
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">John Doe</h1>
            <p className="text-gray-400">Administrator</p>
            <p className="text-sm text-gray-500 mt-1">john.doe@company.com</p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-white">42</p>
            <p className="text-xs text-gray-400">Items Created</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">89%</p>
            <p className="text-xs text-gray-400">Resolution Rate</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-white">3.2d</p>
            <p className="text-xs text-gray-400">Avg Response</p>
          </div>
        </div>
      </motion.div>

      {/* Quick Settings */}
      <motion.div variants={item}>
        <h2 className="text-lg font-semibold text-white mb-4">Quick Settings</h2>
        <div className="space-y-3">
          <motion.button
            className="w-full flex items-center justify-between p-4 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">🔔</span>
              <span className="text-white">Notifications</span>
            </div>
            <span className="text-gray-400">→</span>
          </motion.button>
          
          <motion.button
            className="w-full flex items-center justify-between p-4 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">🔐</span>
              <span className="text-white">Security</span>
            </div>
            <span className="text-gray-400">→</span>
          </motion.button>
          
          <motion.button
            className="w-full flex items-center justify-between p-4 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">🎨</span>
              <span className="text-white">Appearance</span>
            </div>
            <span className="text-gray-400">→</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Account Actions */}
      <motion.div variants={item}>
        <h2 className="text-lg font-semibold text-white mb-4">Account</h2>
        <div className="space-y-3">
          <motion.button
            className="w-full flex items-center justify-between p-4 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">📝</span>
              <span className="text-white">Edit Profile</span>
            </div>
            <span className="text-gray-400">→</span>
          </motion.button>
          
          <motion.button
            className="w-full flex items-center justify-between p-4 bg-white/5 backdrop-blur-xl rounded-xl border border-white/10"
            whileTap={{ scale: 0.98 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xl">💾</span>
              <span className="text-white">Backup Data</span>
            </div>
            <span className="text-gray-400">→</span>
          </motion.button>
          
          <motion.button
            className="w-full flex items-center justify-center p-4 bg-red-500/10 backdrop-blur-xl rounded-xl border border-red-500/20"
            whileTap={{ scale: 0.98 }}
          >
            <span className="text-red-400 font-medium">Sign Out</span>
          </motion.button>
        </div>
      </motion.div>

      {/* App Info */}
      <motion.div variants={item} className="text-center pt-6">
        <p className="text-xs text-gray-500">RAIDMaster v2.0.0</p>
        <p className="text-xs text-gray-600 mt-1">© 2024 All rights reserved</p>
      </motion.div>
    </motion.div>
  );
};

export default ProfilePage;