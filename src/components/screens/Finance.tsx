import React from 'react';
import { useSettings } from '../../context/SettingsContext';
import { iconMap } from '../common/Icons';

const Finance: React.FC = () => {
  const { theme, financeEntries, formatCurrency, formatDate } = useSettings();

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon size={20} /> : null;
  };

  const totalExpenses = financeEntries.reduce((sum, entry) => sum + entry.amount, 0);

  const categories = [
    { id: 'subscription', label: 'Subscriptions', icon: 'repeat', color: '#3b82f6' },
    { id: 'equipment', label: 'Equipment', icon: 'dumbbell', color: '#22c55e' },
    { id: 'supplements', label: 'Supplements', icon: 'heart', color: '#f59e0b' },
    { id: 'gym_membership', label: 'Gym Membership', icon: 'key', color: '#8b5cf6' },
    { id: 'other', label: 'Other', icon: 'more-vertical', color: '#6b7280' },
  ];

  const getCategoryColor = (category: string): string => {
    return categories.find(c => c.id === category)?.color || '#6b7280';
  };

  return (
    <div className="p-4 lg:p-6 pb-24 md:pb-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Finance</h1>
        <p className="text-gray-400 mt-1">Track your fitness expenses</p>
      </div>

      {/* Summary */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Total Expenses</h2>
        <div className="text-4xl font-bold" style={{ color: theme.primary }}>
          {formatCurrency(totalExpenses)}
        </div>
        <p className="text-gray-400 text-sm mt-2">All time</p>
      </div>

      {/* Categories */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Categories</h2>
        <div className="grid grid-cols-2 gap-3">
          {categories.map((category) => {
            const categoryTotal = financeEntries
              .filter(e => e.category === category.id)
              .reduce((sum, e) => sum + e.amount, 0);
            
            return (
              <div key={category.id} className="bg-dark-900 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span style={{ color: category.color }}>{getIcon(category.icon)}</span>
                  <span className="text-white font-medium">{category.label}</span>
                </div>
                <p className="text-gray-400">{formatCurrency(categoryTotal)}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Entries */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Recent Entries</h2>
        {financeEntries.length > 0 ? (
          <div className="space-y-3">
            {financeEntries.slice(0, 10).map((entry) => (
              <div key={entry.id} className="flex items-center justify-between p-3 bg-dark-900 rounded-xl">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${getCategoryColor(entry.category)}20` }}
                  >
                    <span style={{ color: getCategoryColor(entry.category) }}>
                      {getIcon(categories.find(c => c.id === entry.category)?.icon || 'more-vertical')}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{entry.description}</p>
                    <p className="text-gray-400 text-sm">{formatDate(entry.date)}</p>
                  </div>
                </div>
                <span className="text-white font-medium">{formatCurrency(entry.amount)}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700 flex items-center justify-center">
              <span className="text-gray-400">{getIcon('wallet')}</span>
            </div>
            <p className="text-gray-400">No expenses recorded</p>
            <p className="text-gray-500 text-sm mt-1">Add your fitness expenses to track</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Finance;
