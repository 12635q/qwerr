import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { Reminder } from '../../types';
import { iconMap } from '../common/Icons';

const Reminders: React.FC = () => {
  const { theme, reminders, setReminders } = useSettings();
  const [showForm, setShowForm] = useState(false);
  const [newReminder, setNewReminder] = useState({
    title: '',
    time: '08:00',
    days: [1, 2, 3, 4, 5], // Mon-Fri by default
    type: 'water' as Reminder['type'],
  });

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon size={20} /> : null;
  };

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const typeIcons: Record<string, string> = {
    water: 'dumbbell',
    workout: 'activity',
    habit: 'target',
    custom: 'bell',
  };

  const handleAddReminder = () => {
    if (!newReminder.title) return;
    
    const reminder: Reminder = {
      id: `reminder_${Date.now()}`,
      title: newReminder.title,
      time: newReminder.time,
      days: newReminder.days,
      enabled: true,
      type: newReminder.type,
    };
    
    setReminders([...reminders, reminder]);
    setNewReminder({ title: '', time: '08:00', days: [1, 2, 3, 4, 5], type: 'water' });
    setShowForm(false);
  };

  const toggleReminder = (id: string) => {
    setReminders(reminders.map(r =>
      r.id === id ? { ...r, enabled: !r.enabled } : r
    ));
  };

  const deleteReminder = (id: string) => {
    setReminders(reminders.filter(r => r.id !== id));
  };

  const toggleDay = (day: number) => {
    const days = newReminder.days.includes(day)
      ? newReminder.days.filter(d => d !== day)
      : [...newReminder.days, day].sort();
    setNewReminder({ ...newReminder, days });
  };

  return (
    <div className="p-4 lg:p-6 pb-24 md:pb-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Reminders</h1>
        <p className="text-gray-400 mt-1">Set reminders to stay on track</p>
      </div>

      {/* Add Reminder Button */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="w-full py-3 rounded-xl text-white font-medium flex items-center justify-center gap-2"
        style={{ backgroundColor: theme.primary }}
      >
        {getIcon('plus')}
        <span>Add Reminder</span>
      </button>

      {/* Add Reminder Form */}
      {showForm && (
        <div className="bg-dark-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">New Reminder</h2>
          
          <div>
            <label className="text-gray-400 text-sm block mb-2">Title</label>
            <input
              type="text"
              placeholder="Reminder title"
              value={newReminder.title}
              onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
              className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm block mb-2">Time</label>
            <input
              type="time"
              value={newReminder.time}
              onChange={(e) => setNewReminder({ ...newReminder, time: e.target.value })}
              className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm block mb-2">Days</label>
            <div className="flex gap-2">
              {dayNames.map((day, index) => (
                <button
                  key={day}
                  onClick={() => toggleDay(index)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    newReminder.days.includes(index)
                      ? 'text-white'
                      : 'text-gray-400 bg-dark-900'
                  }`}
                  style={{
                    backgroundColor: newReminder.days.includes(index) ? theme.primary : undefined,
                  }}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-gray-400 text-sm block mb-2">Type</label>
            <select
              value={newReminder.type}
              onChange={(e) => setNewReminder({ ...newReminder, type: e.target.value as Reminder['type'] })}
              className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
            >
              <option value="water">Water</option>
              <option value="workout">Workout</option>
              <option value="habit">Habit</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAddReminder}
              className="flex-1 py-2 rounded-lg text-white font-medium"
              style={{ backgroundColor: theme.primary }}
            >
              Add Reminder
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-lg bg-dark-700 text-gray-400"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Reminders List */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Your Reminders</h2>
        
        {reminders.length > 0 ? (
          <div className="space-y-3">
            {reminders.map((reminder) => (
              <div
                key={reminder.id}
                className={`flex items-center justify-between p-4 rounded-xl transition-all ${
                  reminder.enabled ? 'bg-dark-900' : 'bg-dark-900/50 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${theme.primary}20` }}
                  >
                    <span style={{ color: theme.primary }}>
                      {getIcon(typeIcons[reminder.type] || 'bell')}
                    </span>
                  </div>
                  <div>
                    <p className="text-white font-medium">{reminder.title}</p>
                    <p className="text-gray-400 text-sm">
                      {reminder.time} • {reminder.days.map(d => dayNames[d]).join(', ')}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleReminder(reminder.id)}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      reminder.enabled ? '' : 'bg-dark-700'
                    }`}
                    style={{
                      backgroundColor: reminder.enabled ? theme.primary : undefined,
                    }}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        reminder.enabled ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                  <button
                    onClick={() => deleteReminder(reminder.id)}
                    className="p-2 text-gray-400 hover:text-red-500"
                  >
                    {getIcon('trash')}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700 flex items-center justify-center">
              <span className="text-gray-400">{getIcon('bell')}</span>
            </div>
            <p className="text-gray-400">No reminders set</p>
            <p className="text-gray-500 text-sm mt-1">Add reminders to stay on track</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reminders;
