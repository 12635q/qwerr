import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { Goal, Habit } from '../../types';
import { iconMap } from '../common/Icons';

const Motivation: React.FC = () => {
  const { theme, goals, habits, addGoal, updateGoal, deleteGoal, addHabit, toggleHabit, deleteHabit, formatDate } = useSettings();
  const [showGoalForm, setShowGoalForm] = useState(false);
  const [showHabitForm, setShowHabitForm] = useState(false);
  const [newGoal, setNewGoal] = useState({ title: '', target: 0, unit: '', deadline: '', category: 'weight' as Goal['category'] });
  const [newHabit, setNewHabit] = useState({ name: '', icon: 'check', color: theme.primary });

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon size={20} /> : null;
  };

  const habitIcons = ['check', 'flame', 'target', 'heart', 'zap', 'star', 'sun', 'moon'];
  const habitColors = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];

  const handleAddGoal = () => {
    if (!newGoal.title || !newGoal.unit || !newGoal.deadline) return;
    addGoal({
      title: newGoal.title,
      target: newGoal.target,
      current: 0,
      unit: newGoal.unit,
      deadline: newGoal.deadline,
      category: newGoal.category,
    });
    setNewGoal({ title: '', target: 0, unit: '', deadline: '', category: 'weight' });
    setShowGoalForm(false);
  };

  const handleAddHabit = () => {
    if (!newHabit.name) return;
    addHabit({
      name: newHabit.name,
      icon: newHabit.icon,
      color: newHabit.color,
    });
    setNewHabit({ name: '', icon: 'check', color: theme.primary });
    setShowHabitForm(false);
  };

  const activeGoals = goals.filter(g => !g.completed);
  const completedGoals = goals.filter(g => g.completed);

  return (
    <div className="p-4 lg:p-6 pb-24 md:pb-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Motivation</h1>
        <p className="text-gray-400 mt-1">Track your goals and habits</p>
      </div>

      {/* Goals Section */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Goals</h2>
          <button
            onClick={() => setShowGoalForm(!showGoalForm)}
            className="p-2 rounded-lg transition-colors"
            style={{ backgroundColor: theme.primary, color: 'white' }}
          >
            {getIcon('plus')}
          </button>
        </div>

        {/* Add Goal Form */}
        {showGoalForm && (
          <div className="bg-dark-900 rounded-xl p-4 mb-4 space-y-3">
            <input
              type="text"
              placeholder="Goal title"
              value={newGoal.title}
              onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
              className="w-full bg-dark-800 text-white px-4 py-2 rounded-lg"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="number"
                placeholder="Target"
                value={newGoal.target || ''}
                onChange={(e) => setNewGoal({ ...newGoal, target: parseFloat(e.target.value) || 0 })}
                className="bg-dark-800 text-white px-4 py-2 rounded-lg"
              />
              <input
                type="text"
                placeholder="Unit (kg, reps, etc)"
                value={newGoal.unit}
                onChange={(e) => setNewGoal({ ...newGoal, unit: e.target.value })}
                className="bg-dark-800 text-white px-4 py-2 rounded-lg"
              />
            </div>
            <input
              type="date"
              value={newGoal.deadline}
              onChange={(e) => setNewGoal({ ...newGoal, deadline: e.target.value })}
              className="w-full bg-dark-800 text-white px-4 py-2 rounded-lg"
            />
            <select
              value={newGoal.category}
              onChange={(e) => setNewGoal({ ...newGoal, category: e.target.value as Goal['category'] })}
              className="w-full bg-dark-800 text-white px-4 py-2 rounded-lg"
            >
              <option value="weight">Weight</option>
              <option value="workout">Workout</option>
              <option value="habit">Habit</option>
              <option value="custom">Custom</option>
            </select>
            <div className="flex gap-2">
              <button
                onClick={handleAddGoal}
                className="flex-1 py-2 rounded-lg text-white font-medium"
                style={{ backgroundColor: theme.primary }}
              >
                Add Goal
              </button>
              <button
                onClick={() => setShowGoalForm(false)}
                className="px-4 py-2 rounded-lg bg-dark-700 text-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Active Goals */}
        <div className="space-y-3">
          {activeGoals.map((goal) => {
            const progress = Math.min((goal.current / goal.target) * 100, 100);
            return (
              <div key={goal.id} className="bg-dark-900 rounded-xl p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-medium">{goal.title}</h3>
                    <p className="text-gray-400 text-sm">
                      {goal.current} / {goal.target} {goal.unit}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateGoal(goal.id, { completed: true })}
                      className="p-1 text-green-500"
                    >
                      {getIcon('check')}
                    </button>
                    <button
                      onClick={() => deleteGoal(goal.id)}
                      className="p-1 text-gray-400 hover:text-red-500"
                    >
                      {getIcon('trash')}
                    </button>
                  </div>
                </div>
                <div className="relative h-2 bg-dark-700 rounded-full overflow-hidden">
                  <div
                    className="absolute h-full rounded-full transition-all"
                    style={{ width: `${progress}%`, backgroundColor: theme.primary }}
                  />
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>{Math.round(progress)}% complete</span>
                  <span>Due: {formatDate(goal.deadline)}</span>
                </div>
              </div>
            );
          })}
          {activeGoals.length === 0 && !showGoalForm && (
            <div className="text-center py-8">
              <p className="text-gray-400">No active goals</p>
            </div>
          )}
        </div>

        {/* Completed Goals */}
        {completedGoals.length > 0 && (
          <div className="mt-4 pt-4 border-t border-dark-700">
            <h3 className="text-gray-400 text-sm mb-3">Completed ({completedGoals.length})</h3>
            <div className="space-y-2">
              {completedGoals.map((goal) => (
                <div key={goal.id} className="flex items-center justify-between p-3 bg-dark-900 rounded-xl">
                  <div className="flex items-center gap-3">
                    <span className="text-green-500">{getIcon('check')}</span>
                    <span className="text-gray-300">{goal.title}</span>
                  </div>
                  <button
                    onClick={() => deleteGoal(goal.id)}
                    className="p-1 text-gray-400 hover:text-red-500"
                  >
                    {getIcon('trash')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Habits Section */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Daily Habits</h2>
          <button
            onClick={() => setShowHabitForm(!showHabitForm)}
            className="p-2 rounded-lg transition-colors"
            style={{ backgroundColor: theme.primary, color: 'white' }}
          >
            {getIcon('plus')}
          </button>
        </div>

        {/* Add Habit Form */}
        {showHabitForm && (
          <div className="bg-dark-900 rounded-xl p-4 mb-4 space-y-3">
            <input
              type="text"
              placeholder="Habit name"
              value={newHabit.name}
              onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
              className="w-full bg-dark-800 text-white px-4 py-2 rounded-lg"
            />
            <div>
              <p className="text-gray-400 text-sm mb-2">Icon</p>
              <div className="flex gap-2 flex-wrap">
                {habitIcons.map((icon) => (
                  <button
                    key={icon}
                    onClick={() => setNewHabit({ ...newHabit, icon })}
                    className={`p-2 rounded-lg ${
                      newHabit.icon === icon ? 'bg-dark-700' : ''
                    }`}
                  >
                    <span className={newHabit.icon === icon ? 'text-white' : 'text-gray-400'}>
                      {getIcon(icon)}
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-gray-400 text-sm mb-2">Color</p>
              <div className="flex gap-2">
                {habitColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setNewHabit({ ...newHabit, color })}
                    className={`w-8 h-8 rounded-full ${
                      newHabit.color === color ? 'ring-2 ring-white ring-offset-2 ring-offset-dark-900' : ''
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleAddHabit}
                className="flex-1 py-2 rounded-lg text-white font-medium"
                style={{ backgroundColor: theme.primary }}
              >
                Add Habit
              </button>
              <button
                onClick={() => setShowHabitForm(false)}
                className="px-4 py-2 rounded-lg bg-dark-700 text-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Habits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {habits.map((habit) => (
            <div
              key={habit.id}
              className={`p-4 rounded-xl transition-all ${
                habit.completedToday ? 'bg-green-500/20' : 'bg-dark-900'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => toggleHabit(habit.id)}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all"
                    style={{
                      backgroundColor: habit.completedToday ? habit.color : '#3b3a3e',
                    }}
                  >
                    <span className={habit.completedToday ? 'text-white' : 'text-gray-400'}>
                      {getIcon(habit.icon)}
                    </span>
                  </button>
                  <div>
                    <p className={`font-medium ${habit.completedToday ? 'text-white' : 'text-gray-300'}`}>
                      {habit.name}
                    </p>
                    <p className="text-gray-500 text-sm">
                      🔥 {habit.streak} day streak
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => deleteHabit(habit.id)}
                  className="p-1 text-gray-400 hover:text-red-500"
                >
                  {getIcon('trash')}
                </button>
              </div>
            </div>
          ))}
          {habits.length === 0 && !showHabitForm && (
            <div className="col-span-2 text-center py-8">
              <p className="text-gray-400">No habits tracked yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Progress Overview */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Today's Progress</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-dark-900 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold" style={{ color: theme.primary }}>
              {habits.filter(h => h.completedToday).length}
            </p>
            <p className="text-gray-400 text-sm">Habits Completed</p>
          </div>
          <div className="bg-dark-900 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-green-500">
              {activeGoals.length}
            </p>
            <p className="text-gray-400 text-sm">Active Goals</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Motivation;
