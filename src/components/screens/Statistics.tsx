import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { StatsPeriod, StatsLocation, StatsSubTab } from '../../types';
import { iconMap } from '../common/Icons';

const Statistics: React.FC = () => {
  const { theme, workoutRecords, goals, widgets, setWidgets } = useSettings();
  const [period, setPeriod] = useState<StatsPeriod>('month');
  const [location, setLocation] = useState<StatsLocation>('all');
  const [activeSubTab, setActiveSubTab] = useState<StatsSubTab>('summary');

  const subTabs: { id: StatsSubTab; label: string }[] = [
    { id: 'summary', label: 'Summary' },
    { id: 'volume', label: 'Volume' },
    { id: 'exercises', label: 'Exercises' },
    { id: 'frequency', label: 'Frequency' },
    { id: 'streaks', label: 'Streaks' },
    { id: 'records', label: 'Records' },
    { id: 'strength', label: 'Strength' },
    { id: 'balance', label: 'Balance' },
    { id: 'quality', label: 'Quality' },
    { id: 'comparison', label: 'Comparison' },
    { id: 'insights', label: 'Insights' },
  ];

  const periods: { id: StatsPeriod; label: string }[] = [
    { id: 'week', label: 'Week' },
    { id: 'month', label: 'Month' },
    { id: '3months', label: '3 Months' },
    { id: '6months', label: '6 Months' },
    { id: 'year', label: 'Year' },
    { id: 'all_time', label: 'All Time' },
  ];

  const locations: { id: StatsLocation; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'gym', label: 'Gym' },
    { id: 'home', label: 'Home' },
    { id: 'outdoor', label: 'Outdoor' },
  ];

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon size={18} /> : null;
  };

  // Calculate statistics
  const filteredRecords = workoutRecords.filter(record => {
    if (location !== 'all' && record.location !== location) return false;
    return true;
  });

  const totalWorkouts = filteredRecords.filter(r => r.completed).length;
  const totalMinutes = filteredRecords.reduce((sum, r) => sum + r.duration, 0);
  const totalVolume = filteredRecords.reduce((sum, r) => {
    return sum + r.exercises.reduce((exSum, ex) => ex.totalVolume, 0);
  }, 0);

  const avgWorkoutDuration = totalWorkouts > 0 ? Math.round(totalMinutes / totalWorkouts) : 0;
  const avgVolumePerWorkout = totalWorkouts > 0 ? Math.round(totalVolume / totalWorkouts) : 0;

  // Get unique exercise count
  const uniqueExercises = new Set(
    filteredRecords.flatMap(r => r.exercises.map(e => e.exerciseId))
  ).size;

  const toggleWidget = (widgetId: string) => {
    setWidgets(widgets.map(w => 
      w.id === widgetId ? { ...w, visible: !w.visible } : w
    ));
  };

  return (
    <div className="p-4 lg:p-6 pb-24 md:pb-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Statistics</h1>
        <p className="text-gray-400 mt-1">Track your fitness journey</p>
      </div>

      {/* Period and Location Filters */}
      <div className="flex flex-col md:flex-row gap-4">
        {/* Period Selector */}
        <div className="flex-1 bg-dark-800 rounded-xl p-1 flex overflow-x-auto">
          {periods.map((p) => (
            <button
              key={p.id}
              onClick={() => setPeriod(p.id)}
              className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                period === p.id ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
              style={{
                backgroundColor: period === p.id ? theme.primary : 'transparent',
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        {/* Location Selector */}
        <div className="bg-dark-800 rounded-xl p-1 flex">
          {locations.map((loc) => (
            <button
              key={loc.id}
              onClick={() => setLocation(loc.id)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                location === loc.id ? 'text-white' : 'text-gray-400 hover:text-white'
              }`}
              style={{
                backgroundColor: location === loc.id ? theme.primary : 'transparent',
              }}
            >
              {loc.label}
            </button>
          ))}
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="bg-dark-800 rounded-xl p-1 flex overflow-x-auto">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeSubTab === tab.id ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
            style={{
              backgroundColor: activeSubTab === tab.id ? theme.primary : 'transparent',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Summary Content */}
      {activeSubTab === 'summary' && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-dark-800 rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${theme.primary}20` }}>
                  <span style={{ color: theme.primary }}>{getIcon('activity')}</span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Workouts</p>
                  <p className="text-white text-2xl font-bold">{totalWorkouts}</p>
                </div>
              </div>
            </div>

            <div className="bg-dark-800 rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                  <span className="text-blue-500">{getIcon('clock')}</span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Duration</p>
                  <p className="text-white text-2xl font-bold">{totalMinutes} <span className="text-sm font-normal">min</span></p>
                </div>
              </div>
            </div>

            <div className="bg-dark-800 rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <span className="text-green-500">{getIcon('trending-up')}</span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Volume</p>
                  <p className="text-white text-2xl font-bold">{totalVolume.toLocaleString()} <span className="text-sm font-normal">kg</span></p>
                </div>
              </div>
            </div>

            <div className="bg-dark-800 rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <span className="text-purple-500">{getIcon('target')}</span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Exercises</p>
                  <p className="text-white text-2xl font-bold">{uniqueExercises}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Average Stats */}
          <div className="bg-dark-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Average Per Workout</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-dark-900 rounded-xl p-4">
                <p className="text-gray-400 text-sm mb-1">Duration</p>
                <p className="text-white text-xl font-bold">{avgWorkoutDuration} min</p>
              </div>
              <div className="bg-dark-900 rounded-xl p-4">
                <p className="text-gray-400 text-sm mb-1">Volume</p>
                <p className="text-white text-xl font-bold">{avgVolumePerWorkout.toLocaleString()} kg</p>
              </div>
            </div>
          </div>

          {/* Weekly Activity Chart Placeholder */}
          <div className="bg-dark-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">Weekly Activity</h2>
            <div className="h-48 flex items-end justify-between gap-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                const height = Math.random() * 80 + 20;
                return (
                  <div key={day} className="flex-1 flex flex-col items-center gap-2">
                    <div
                      className="w-full rounded-t-lg transition-all"
                      style={{
                        height: `${height}%`,
                        backgroundColor: theme.primary,
                        opacity: 0.7,
                      }}
                    />
                    <span className="text-gray-400 text-xs">{day}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Volume Tab */}
      {activeSubTab === 'volume' && (
        <div className="bg-dark-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Volume Over Time</h2>
          <div className="h-64 flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700 flex items-center justify-center">
                <span className="text-gray-400">{getIcon('trending-up')}</span>
              </div>
              <p className="text-gray-400">Volume tracking chart</p>
              <p className="text-gray-500 text-sm mt-1">Total: {totalVolume.toLocaleString()} kg</p>
            </div>
          </div>
        </div>
      )}

      {/* Exercises Tab */}
      {activeSubTab === 'exercises' && (
        <div className="bg-dark-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Exercises Performed</h2>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((_, index) => (
              <div key={index} className="flex items-center gap-4 p-3 bg-dark-900 rounded-xl">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white" style={{ backgroundColor: theme.primary }}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">Exercise {index + 1}</p>
                  <p className="text-gray-400 text-sm">{Math.floor(Math.random() * 20) + 5} sets • {Math.floor(Math.random() * 100) + 20} reps</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">{Math.floor(Math.random() * 5000) + 1000} kg</p>
                  <p className="text-gray-500 text-sm">volume</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Streaks Tab */}
      {activeSubTab === 'streaks' && (
        <div className="bg-dark-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Streaks</h2>
          <div className="text-center py-8">
            <div className="w-20 h-20 mx-auto mb-4 rounded-full flex items-center justify-center" style={{ backgroundColor: `${theme.primary}20` }}>
              <span className="text-4xl" style={{ color: theme.primary }}>{getIcon('flame')}</span>
            </div>
            <p className="text-white text-3xl font-bold">{Math.floor(Math.random() * 30) + 5} days</p>
            <p className="text-gray-400 mt-2">Current streak</p>
          </div>
        </div>
      )}

      {/* Records Tab */}
      {activeSubTab === 'records' && (
        <div className="bg-dark-800 rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-white mb-4">Personal Records</h2>
          <div className="grid grid-cols-2 gap-4">
            {['Bench Press', 'Squat', 'Deadlift', 'Overhead Press'].map((exercise) => (
              <div key={exercise} className="bg-dark-900 rounded-xl p-4">
                <p className="text-gray-400 text-sm">{exercise}</p>
                <p className="text-white text-xl font-bold">{Math.floor(Math.random() * 100) + 50} kg</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Other tabs placeholder */}
      {['frequency', 'strength', 'balance', 'quality', 'comparison', 'insights'].includes(activeSubTab) && (
        <div className="bg-dark-800 rounded-2xl p-6">
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700 flex items-center justify-center">
              <span className="text-gray-400">{getIcon('chart')}</span>
            </div>
            <p className="text-gray-400">{subTabs.find(t => t.id === activeSubTab)?.label} coming soon</p>
          </div>
        </div>
      )}

      {/* Widgets Toggle */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Widgets</h2>
        <div className="space-y-2">
          {widgets.sort((a, b) => a.order - b.order).map((widget) => (
            <div key={widget.id} className="flex items-center justify-between p-3 bg-dark-900 rounded-xl">
              <span className="text-white">{widget.title}</span>
              <button
                onClick={() => toggleWidget(widget.id)}
                className={`w-12 h-6 rounded-full transition-colors relative ${
                  widget.visible ? '' : 'bg-dark-700'
                }`}
                style={{
                  backgroundColor: widget.visible ? theme.primary : undefined,
                }}
              >
                <div
                  className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    widget.visible ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Statistics;
