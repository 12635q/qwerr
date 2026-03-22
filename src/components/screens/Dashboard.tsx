import React from 'react';
import { useSettings } from '../../context/SettingsContext';
import { iconMap } from '../common/Icons';

const Dashboard: React.FC = () => {
  const {
    theme,
    goals,
    habits,
    routines,
    workoutRecords,
    bodyParams,
    getWorkoutsThisMonth,
    getCurrentStreak,
    getTodayWaterIntake,
    formatDate,
    activeTab,
    setActiveTab,
  } = useSettings();

  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const workoutsThisMonth = getWorkoutsThisMonth();
  const currentStreak = getCurrentStreak();
  const todayWater = getTodayWaterIntake();

  // Get today's routine
  const todayDayOfWeek = today.getDay();
  const todayRoutine = routines.find(r => r.dayOfWeek === todayDayOfWeek && !r.isRestDay);

  // Calculate goals progress
  const activeGoals = goals.filter(g => !g.completed);
  const completedGoals = goals.filter(g => g.completed);

  // Get active habits
  const activeHabits = habits.slice(0, 4);

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon size={20} /> : null;
  };

  return (
    <div className="p-4 lg:p-6 pb-24 md:pb-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Welcome Back!</h1>
          <p className="text-gray-400 mt-1">{dateString}</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white font-bold">
          FL
        </div>
      </div>

      {/* Goals Progress */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Goals Progress</h2>
        {activeGoals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeGoals.slice(0, 3).map((goal) => {
              const progress = Math.min((goal.current / goal.target) * 100, 100);
              return (
                <div key={goal.id} className="bg-dark-900 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-white font-medium">{goal.title}</span>
                    <span className="text-gray-400 text-sm">{Math.round(progress)}%</span>
                  </div>
                  <div className="relative h-3 bg-dark-700 rounded-full overflow-hidden">
                    <div
                      className="absolute h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${progress}%`,
                        backgroundColor: theme.primary,
                      }}
                    />
                  </div>
                  <div className="flex items-center justify-between mt-2 text-sm">
                    <span className="text-gray-500">{goal.current} / {goal.target} {goal.unit}</span>
                    <span className="text-gray-500">Due: {formatDate(goal.deadline)}</span>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700 flex items-center justify-center">
              <span style={{ color: theme.primary }}>{getIcon('target')}</span>
            </div>
            <p className="text-gray-400">No active goals</p>
            <button
              onClick={() => setActiveTab('motivation')}
              className="mt-3 px-4 py-2 rounded-lg text-white text-sm font-medium transition-opacity hover:opacity-80"
              style={{ backgroundColor: theme.primary }}
            >
              Set New Goal
            </button>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-dark-800 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center" style={{ backgroundColor: `${theme.primary}20` }}>
              <span style={{ color: theme.primary }}>{getIcon('activity')}</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Workouts</p>
              <p className="text-white text-xl font-bold">{workoutsThisMonth}</p>
              <p className="text-gray-500 text-xs">This month</p>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <span className="text-blue-500">{getIcon('wallet')}</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Balance</p>
              <p className="text-white text-xl font-bold">{bodyParams.weight} <span className="text-sm font-normal text-gray-400">kg</span></p>
              <p className="text-gray-500 text-xs">Current</p>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
              <span className="text-orange-500">{getIcon('flame')}</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Streak</p>
              <p className="text-white text-xl font-bold">{currentStreak} <span className="text-sm font-normal text-gray-400">days</span></p>
              <p className="text-gray-500 text-xs">Current</p>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center">
              <span className="text-cyan-500">{getIcon('droplet')}</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Water</p>
              <p className="text-white text-xl font-bold">{todayWater} <span className="text-sm font-normal text-gray-400">ml</span></p>
              <p className="text-gray-500 text-xs">Today</p>
            </div>
          </div>
        </div>
      </div>

      {/* Today's Routine */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Today's Routine</h2>
        {todayRoutine && todayRoutine.exercises.length > 0 ? (
          <div className="space-y-3">
            {todayRoutine.exercises.slice(0, 4).map((exercise, index) => (
              <div key={index} className="flex items-center gap-4 p-3 bg-dark-900 rounded-xl">
                <div className="w-8 h-8 rounded-lg bg-dark-700 flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="text-white font-medium">Exercise {index + 1}</p>
                  <p className="text-gray-400 text-sm">{exercise.sets} sets × {exercise.reps} reps</p>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">{exercise.weight} kg</p>
                  <p className="text-gray-400 text-sm">{exercise.restSeconds}s rest</p>
                </div>
              </div>
            ))}
            {todayRoutine.exercises.length > 4 && (
              <button
                onClick={() => setActiveTab('workout')}
                className="w-full py-3 text-center text-gray-400 hover:text-white transition-colors"
              >
                + {todayRoutine.exercises.length - 4} more exercises
              </button>
            )}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700 flex items-center justify-center">
              <span className="text-gray-400">{getIcon('calendar')}</span>
            </div>
            <p className="text-gray-400">No workout scheduled for today</p>
            <button
              onClick={() => setActiveTab('workout')}
              className="mt-3 px-4 py-2 rounded-lg text-white text-sm font-medium transition-opacity hover:opacity-80"
              style={{ backgroundColor: theme.primary }}
            >
              Plan Workout
            </button>
          </div>
        )}
      </div>

      {/* Habits */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Daily Habits</h2>
          <button
            onClick={() => setActiveTab('motivation')}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            View All
          </button>
        </div>
        {activeHabits.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {activeHabits.map((habit) => (
              <div
                key={habit.id}
                className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                  habit.completedToday ? 'bg-green-500/20' : 'bg-dark-900'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    habit.completedToday ? 'bg-green-500' : 'bg-dark-700'
                  }`}
                >
                  <span className={habit.completedToday ? 'text-white' : 'text-gray-400'}>
                    {getIcon(habit.icon)}
                  </span>
                </div>
                <div className="flex-1">
                  <p className={`font-medium ${habit.completedToday ? 'text-white' : 'text-gray-300'}`}>
                    {habit.name}
                  </p>
                  <p className="text-gray-500 text-sm">{habit.streak} day streak</p>
                </div>
                {habit.completedToday && (
                  <span className="text-green-500">{getIcon('check')}</span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-gray-400">No habits tracked yet</p>
            <button
              onClick={() => setActiveTab('motivation')}
              className="mt-3 px-4 py-2 rounded-lg text-white text-sm font-medium transition-opacity hover:opacity-80"
              style={{ backgroundColor: theme.primary }}
            >
              Add Habit
            </button>
          </div>
        )}
      </div>

      {/* Body Visualization */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Body Overview</h2>
        <div className="flex flex-col md:flex-row gap-6">
          {/* Front View */}
          <div className="flex-1 bg-dark-900 rounded-xl p-4">
            <p className="text-gray-400 text-sm mb-3 text-center">Front</p>
            <svg viewBox="0 0 100 200" className="w-full h-64">
              {/* Head */}
              <circle cx="50" cy="20" r="12" fill="#3b3a3e" />
              {/* Neck */}
              <rect x="45" y="32" width="10" height="8" fill="#3b3a3e" />
              {/* Shoulders */}
              <path d="M25 45 Q50 40 75 45 L80 55 Q50 50 20 55 Z" fill="#3b3a3e" />
              {/* Chest */}
              <path d="M25 55 Q50 50 75 55 L75 85 Q50 80 25 85 Z" fill="#3b3a3e" />
              {/* Waist */}
              <path d="M28 85 Q50 80 72 85 L72 105 Q50 100 28 105 Z" fill="#3b3a3e" />
              {/* Hips */}
              <path d="M28 105 Q50 100 72 105 L75 125 Q50 120 25 125 Z" fill="#3b3a3e" />
              {/* Left Arm */}
              <path d="M20 50 L15 80 L18 80 L22 55 Z" fill="#3b3a3e" />
              <path d="M15 80 L12 110 L16 110 L18 80 Z" fill="#3b3a3e" />
              {/* Right Arm */}
              <path d="M80 50 L85 80 L82 80 L78 55 Z" fill="#3b3a3e" />
              <path d="M85 80 L88 110 L84 110 L82 80 Z" fill="#3b3a3e" />
              {/* Left Leg */}
              <path d="M25 125 L22 160 L28 160 L32 125 Z" fill="#3b3a3e" />
              <path d="M22 160 L20 195 L28 195 L28 160 Z" fill="#3b3a3e" />
              {/* Right Leg */}
              <path d="M75 125 L78 160 L72 160 L68 125 Z" fill="#3b3a3e" />
              <path d="M78 160 L80 195 L72 195 L72 160 Z" fill="#3b3a3e" />
            </svg>
          </div>

          {/* Back View */}
          <div className="flex-1 bg-dark-900 rounded-xl p-4">
            <p className="text-gray-400 text-sm mb-3 text-center">Back</p>
            <svg viewBox="0 0 100 200" className="w-full h-64">
              {/* Head */}
              <circle cx="50" cy="20" r="12" fill="#3b3a3e" />
              {/* Neck */}
              <rect x="45" y="32" width="10" height="8" fill="#3b3a3e" />
              {/* Shoulders */}
              <path d="M25 45 Q50 40 75 45 L80 55 Q50 50 20 55 Z" fill="#3b3a3e" />
              {/* Upper Back */}
              <path d="M25 55 Q50 50 75 55 L75 85 Q50 80 25 85 Z" fill="#3b3a3e" />
              {/* Lower Back */}
              <path d="M28 85 Q50 80 72 85 L72 105 Q50 100 28 105 Z" fill="#3b3a3e" />
              {/* Glutes */}
              <path d="M28 105 Q50 100 72 105 L75 125 Q50 120 25 125 Z" fill="#3b3a3e" />
              {/* Left Arm */}
              <path d="M20 50 L15 80 L18 80 L22 55 Z" fill="#3b3a3e" />
              <path d="M15 80 L12 110 L16 110 L18 80 Z" fill="#3b3a3e" />
              {/* Right Arm */}
              <path d="M80 50 L85 80 L82 80 L78 55 Z" fill="#3b3a3e" />
              <path d="M85 80 L88 110 L84 110 L82 80 Z" fill="#3b3a3e" />
              {/* Left Leg */}
              <path d="M25 125 L22 160 L28 160 L32 125 Z" fill="#3b3a3e" />
              <path d="M22 160 L20 195 L28 195 L28 160 Z" fill="#3b3a3e" />
              {/* Right Leg */}
              <path d="M75 125 L78 160 L72 160 L68 125 Z" fill="#3b3a3e" />
              <path d="M78 160 L80 195 L72 195 L72 160 Z" fill="#3b3a3e" />
            </svg>
          </div>
        </div>

        {/* Quick Measurements */}
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mt-4">
          <div className="bg-dark-900 rounded-lg p-3 text-center">
            <p className="text-gray-400 text-xs">Weight</p>
            <p className="text-white font-bold">{bodyParams.weight} kg</p>
          </div>
          <div className="bg-dark-900 rounded-lg p-3 text-center">
            <p className="text-gray-400 text-xs">Height</p>
            <p className="text-white font-bold">{bodyParams.height} cm</p>
          </div>
          <div className="bg-dark-900 rounded-lg p-3 text-center">
            <p className="text-gray-400 text-xs">Chest</p>
            <p className="text-white font-bold">{bodyParams.chest} cm</p>
          </div>
          <div className="bg-dark-900 rounded-lg p-3 text-center">
            <p className="text-gray-400 text-xs">Waist</p>
            <p className="text-white font-bold">{bodyParams.waist} cm</p>
          </div>
          <div className="bg-dark-900 rounded-lg p-3 text-center">
            <p className="text-gray-400 text-xs">Hips</p>
            <p className="text-white font-bold">{bodyParams.hips} cm</p>
          </div>
          <div className="bg-dark-900 rounded-lg p-3 text-center">
            <p className="text-gray-400 text-xs">Body Fat</p>
            <p className="text-white font-bold">{bodyParams.bodyFat}%</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => setActiveTab('workout')}
          className="flex items-center justify-center gap-2 p-4 rounded-2xl transition-opacity hover:opacity-80"
          style={{ backgroundColor: theme.primary }}
        >
          <span className="text-white">{getIcon('play')}</span>
          <span className="text-white font-medium">Start Workout</span>
        </button>
        <button
          onClick={() => setActiveTab('water')}
          className="flex items-center justify-center gap-2 p-4 rounded-2xl bg-cyan-500/20"
        >
          <span className="text-cyan-500">{getIcon('droplet')}</span>
          <span className="text-white font-medium">Log Water</span>
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
