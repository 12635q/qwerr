import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { iconMap } from '../common/Icons';

const WaterTracker: React.FC = () => {
  const { theme, waterEntries, addWaterEntry, getTodayWaterIntake } = useSettings();
  const [customAmount, setCustomAmount] = useState(250);

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon size={20} /> : null;
  };

  const todayIntake = getTodayWaterIntake();
  const dailyGoal = 2500; // 2.5L default
  const progress = Math.min((todayIntake / dailyGoal) * 100, 100);

  const quickAmounts = [100, 200, 250, 500];

  const handleAddWater = (amount: number) => {
    addWaterEntry(amount);
  };

  return (
    <div className="p-4 lg:p-6 pb-24 md:pb-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Water Tracker</h1>
        <p className="text-gray-400 mt-1">Stay hydrated throughout the day</p>
      </div>

      {/* Progress Circle */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <div className="flex flex-col items-center">
          <div className="relative w-48 h-48">
            {/* Background Circle */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#3b3a3e"
                strokeWidth="12"
                fill="none"
              />
              {/* Progress Circle */}
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke={theme.primary}
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${progress * 5.52} 552`}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            {/* Center Text */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-cyan-500">{getIcon('droplet')}</span>
              <p className="text-4xl font-bold text-white mt-2">{todayIntake}</p>
              <p className="text-gray-400 text-sm">/ {dailyGoal} ml</p>
            </div>
          </div>
          <p className="text-gray-400 mt-4">{Math.round(progress)}% of daily goal</p>
        </div>
      </div>

      {/* Quick Add Buttons */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Quick Add</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickAmounts.map((amount) => (
            <button
              key={amount}
              onClick={() => handleAddWater(amount)}
              className="p-4 bg-dark-900 rounded-xl text-center hover:bg-dark-700 transition-colors"
            >
              <p className="text-white font-bold">{amount}</p>
              <p className="text-gray-400 text-xs">ml</p>
            </button>
          ))}
        </div>

        {/* Custom Amount */}
        <div className="mt-4 flex gap-3">
          <input
            type="number"
            value={customAmount}
            onChange={(e) => setCustomAmount(parseInt(e.target.value) || 0)}
            className="flex-1 bg-dark-900 text-white px-4 py-2 rounded-lg"
            placeholder="Custom amount"
          />
          <button
            onClick={() => handleAddWater(customAmount)}
            className="px-6 py-2 rounded-lg text-white font-medium"
            style={{ backgroundColor: theme.primary }}
          >
            Add
          </button>
        </div>
      </div>

      {/* Today's Entries */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Today's Entries</h2>
        {waterEntries.length > 0 ? (
          <div className="space-y-2">
            {waterEntries
              .filter(entry => entry.date === new Date().toISOString().split('T')[0])
              .sort((a, b) => b.time.localeCompare(a.time))
              .map((entry) => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-dark-900 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="text-cyan-500">{getIcon('droplet')}</span>
                    <span className="text-white font-medium">{entry.amount} ml</span>
                  </div>
                  <span className="text-gray-400 text-sm">{entry.time}</span>
                </div>
              ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700 flex items-center justify-center">
              <span className="text-gray-400">{getIcon('droplet')}</span>
            </div>
            <p className="text-gray-400">No water logged today</p>
            <p className="text-gray-500 text-sm mt-1">Start tracking your water intake</p>
          </div>
        )}
      </div>

      {/* Tips */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Hydration Tips</h2>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-dark-900 rounded-xl">
            <span className="text-cyan-500 mt-1">{getIcon('zap')}</span>
            <div>
              <p className="text-white font-medium">Drink water before meals</p>
              <p className="text-gray-400 text-sm">Hel with digestion and can reduce appetite</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-dark-900 rounded-xl">
            <span className="text-cyan-500 mt-1">{getIcon('flame')}</span>
            <div>
              <p className="text-white font-medium">Increase intake during exercise</p>
              <p className="text-gray-400 text-sm">Drink more water when you're active</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WaterTracker;
