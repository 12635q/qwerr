import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { Tab, ColorTheme } from '../../types';
import { iconMap } from '../common/Icons';

const Settings: React.FC = () => {
  const {
    theme,
    setTheme,
    navItems,
    toggleNavItem,
    bodyParams,
    setBodyParams,
    currency,
    setCurrency,
    language,
    setLanguage,
  } = useSettings();

  const [activeSection, setActiveSection] = useState<'sections' | 'colors' | 'body'>('sections');

  const sections = [
    { id: 'sections', label: 'Navigation' },
    { id: 'colors', label: 'Colors' },
    { id: 'body', label: 'Body' },
  ];

  const colorPresets = [
    '#ef4444', // Red
    '#3b82f6', // Blue
    '#22c55e', // Green
    '#f59e0b', // Yellow
    '#8b5cf6', // Purple
    '#ec4899', // Pink
    '#14b8a6', // Teal
    '#f97316', // Orange
  ];

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon size={20} /> : null;
  };

  const navLabels: Record<Tab, string> = {
    dashboard: 'Dashboard',
    statistics: 'Statistics',
    workout: 'Workout',
    motivation: 'Motivation',
    finance: 'Finance',
    body: 'Body',
    water: 'Water',
    reminders: 'Reminders',
    settings: 'Settings',
  };

  return (
    <div className="p-4 lg:p-6 pb-24 md:pb-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-gray-400 mt-1">Customize your FitLife experience</p>
      </div>

      {/* Section Tabs */}
      <div className="bg-dark-800 rounded-xl p-1 flex overflow-x-auto">
        {sections.map((section) => (
          <button
            key={section.id}
            onClick={() => setActiveSection(section.id as typeof activeSection)}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeSection === section.id ? 'text-white' : 'text-gray-400 hover:text-white'
            }`}
            style={{
              backgroundColor: activeSection === section.id ? theme.primary : 'transparent',
            }}
          >
            {section.label}
          </button>
        ))}
      </div>

      {/* Navigation Sections */}
      {activeSection === 'sections' && (
        <div className="bg-dark-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Navigation Items</h2>
          <p className="text-gray-400 text-sm">Enable or disable navigation items</p>
          
          <div className="space-y-2">
            {navItems.filter(item => item.id !== 'settings').map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 bg-dark-900 rounded-xl"
              >
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">{getIcon(item.icon)}</span>
                  <span className="text-white">{navLabels[item.id]}</span>
                </div>
                <button
                  onClick={() => toggleNavItem(item.id)}
                  className={`w-12 h-6 rounded-full transition-colors relative`}
                  style={{
                    backgroundColor: item.enabled ? theme.primary : '#3b3a3e',
                  }}
                >
                  <div
                    className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                      item.enabled ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            ))}
          </div>

          {/* Language & Currency */}
          <div className="pt-4 border-t border-dark-700 space-y-4">
            <h3 className="text-white font-medium">Language & Currency</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-sm block mb-2">Language</label>
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'en' | 'uk')}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                >
                  <option value="en">English</option>
                  <option value="uk">Ukrainian</option>
                </select>
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Currency</label>
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as 'USD' | 'EUR' | 'UAH')}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="UAH">UAH (₴)</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Colors Section */}
      {activeSection === 'colors' && (
        <div className="bg-dark-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Theme Colors</h2>
          <p className="text-gray-400 text-sm">Choose your primary accent color</p>
          
          <div className="grid grid-cols-4 gap-3">
            {colorPresets.map((color) => (
              <button
                key={color}
                onClick={() => setTheme({ ...theme, primary: color })}
                className={`w-full aspect-square rounded-xl transition-all ${
                  theme.primary === color ? 'ring-2 ring-white ring-offset-2 ring-offset-dark-800' : ''
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>

          {/* Preview */}
          <div className="pt-4 border-t border-dark-700">
            <h3 className="text-white font-medium mb-3">Preview</h3>
            <div className="bg-dark-900 rounded-xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${theme.primary}20` }}
                >
                  <span style={{ color: theme.primary }}>{getIcon('activity')}</span>
                </div>
                <div>
                  <p className="text-white font-medium">Sample Card</p>
                  <p className="text-gray-400 text-sm">Preview of your theme</p>
                </div>
              </div>
              <button
                className="w-full py-2 rounded-lg text-white font-medium"
                style={{ backgroundColor: theme.primary }}
              >
                Primary Button
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Body Section */}
      {activeSection === 'body' && (
        <div className="bg-dark-800 rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Body Measurements</h2>
          <p className="text-gray-400 text-sm">Track your body measurements (cm)</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-sm block mb-2">Weight (kg)</label>
              <input
                type="number"
                value={bodyParams.weight}
                onChange={(e) => setBodyParams({ ...bodyParams, weight: parseFloat(e.target.value) || 0 })}
                className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm block mb-2">Height (cm)</label>
              <input
                type="number"
                value={bodyParams.height}
                onChange={(e) => setBodyParams({ ...bodyParams, height: parseFloat(e.target.value) || 0 })}
                className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm block mb-2">Chest (cm)</label>
              <input
                type="number"
                value={bodyParams.chest}
                onChange={(e) => setBodyParams({ ...bodyParams, chest: parseFloat(e.target.value) || 0 })}
                className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm block mb-2">Waist (cm)</label>
              <input
                type="number"
                value={bodyParams.waist}
                onChange={(e) => setBodyParams({ ...bodyParams, waist: parseFloat(e.target.value) || 0 })}
                className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm block mb-2">Hips (cm)</label>
              <input
                type="number"
                value={bodyParams.hips}
                onChange={(e) => setBodyParams({ ...bodyParams, hips: parseFloat(e.target.value) || 0 })}
                className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm block mb-2">Neck (cm)</label>
              <input
                type="number"
                value={bodyParams.neck}
                onChange={(e) => setBodyParams({ ...bodyParams, neck: parseFloat(e.target.value) || 0 })}
                className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm block mb-2">Shoulders (cm)</label>
              <input
                type="number"
                value={bodyParams.shoulders}
                onChange={(e) => setBodyParams({ ...bodyParams, shoulders: parseFloat(e.target.value) || 0 })}
                className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
              />
            </div>
            <div>
              <label className="text-gray-400 text-sm block mb-2">Body Fat (%)</label>
              <input
                type="number"
                value={bodyParams.bodyFat}
                onChange={(e) => setBodyParams({ ...bodyParams, bodyFat: parseFloat(e.target.value) || 0 })}
                className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
              />
            </div>
          </div>

          {/* Arms */}
          <div className="pt-4 border-t border-dark-700">
            <h3 className="text-white font-medium mb-3">Arms</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-sm block mb-2">Left Biceps (cm)</label>
                <input
                  type="number"
                  value={bodyParams.bicepsLeft}
                  onChange={(e) => setBodyParams({ ...bodyParams, bicepsLeft: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Right Biceps (cm)</label>
                <input
                  type="number"
                  value={bodyParams.bicepsRight}
                  onChange={(e) => setBodyParams({ ...bodyParams, bicepsRight: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Left Forearm (cm)</label>
                <input
                  type="number"
                  value={bodyParams.forearmLeft}
                  onChange={(e) => setBodyParams({ ...bodyParams, forearmLeft: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Right Forearm (cm)</label>
                <input
                  type="number"
                  value={bodyParams.forearmRight}
                  onChange={(e) => setBodyParams({ ...bodyParams, forearmRight: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* Legs */}
          <div className="pt-4 border-t border-dark-700">
            <h3 className="text-white font-medium mb-3">Legs</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-sm block mb-2">Left Thigh (cm)</label>
                <input
                  type="number"
                  value={bodyParams.thighsLeft}
                  onChange={(e) => setBodyParams({ ...bodyParams, thighsLeft: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Right Thigh (cm)</label>
                <input
                  type="number"
                  value={bodyParams.thighsRight}
                  onChange={(e) => setBodyParams({ ...bodyParams, thighsRight: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Left Calf (cm)</label>
                <input
                  type="number"
                  value={bodyParams.calvesLeft}
                  onChange={(e) => setBodyParams({ ...bodyParams, calvesLeft: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm block mb-2">Right Calf (cm)</label>
                <input
                  type="number"
                  value={bodyParams.calvesRight}
                  onChange={(e) => setBodyParams({ ...bodyParams, calvesRight: parseFloat(e.target.value) || 0 })}
                  className="w-full bg-dark-900 text-white px-4 py-2 rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
