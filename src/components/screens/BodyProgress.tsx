import React from 'react';
import { useSettings } from '../../context/SettingsContext';
import { iconMap } from '../common/Icons';

const BodyProgress: React.FC = () => {
  const { theme, bodyParams, records, formatDate } = useSettings();

  const getIcon = (iconName: string) => {
    const Icon = iconMap[iconName];
    return Icon ? <Icon size={20} /> : null;
  };

  const measurementRecords = records.filter(r => r.type === 'measurement');

  return (
    <div className="p-4 lg:p-6 pb-24 md:pb-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Body Progress</h1>
        <p className="text-gray-400 mt-1">Track your body measurements over time</p>
      </div>

      {/* Current Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-dark-800 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
              <span className="text-blue-500">{getIcon('activity')}</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Weight</p>
              <p className="text-white text-xl font-bold">{bodyParams.weight} kg</p>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center">
              <span className="text-green-500">{getIcon('trending-up')}</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Height</p>
              <p className="text-white text-xl font-bold">{bodyParams.height} cm</p>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
              <span className="text-orange-500">{getIcon('flame')}</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Body Fat</p>
              <p className="text-white text-xl font-bold">{bodyParams.bodyFat}%</p>
            </div>
          </div>
        </div>

        <div className="bg-dark-800 rounded-2xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
              <span className="text-purple-500">{getIcon('heart')}</span>
            </div>
            <div>
              <p className="text-gray-400 text-sm">Muscle Mass</p>
              <p className="text-white text-xl font-bold">{bodyParams.muscleMass}%</p>
            </div>
          </div>
        </div>
      </div>

      {/* Body Visualization */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Body Overview</h2>
        
        <div className="flex flex-col md:flex-row gap-6">
          {/* Front View */}
          <div className="flex-1 bg-dark-900 rounded-xl p-4">
            <p className="text-gray-400 text-sm mb-3 text-center">Front View</p>
            <svg viewBox="0 0 100 200" className="w-full h-64">
              {/* Head */}
              <circle cx="50" cy="20" r="12" fill="#3b3a3e" />
              {/* Body parts with measurement indicators */}
              <rect x="45" y="32" width="10" height="8" fill="#3b3a3e" />
              <path d="M25 45 Q50 40 75 45 L80 55 Q50 50 20 55 Z" fill="#3b3a3e" />
              <path d="M25 55 Q50 50 75 55 L75 85 Q50 80 25 85 Z" fill="#3b3a3e" />
              <path d="M28 85 Q50 80 72 85 L72 105 Q50 100 28 105 Z" fill="#3b3a3e" />
              <path d="M28 105 Q50 100 72 105 L75 125 Q50 120 25 125 Z" fill="#3b3a3e" />
              <path d="M20 50 L15 80 L18 80 L22 55 Z" fill="#3b3a3e" />
              <path d="M15 80 L12 110 L16 110 L18 80 Z" fill="#3b3a3e" />
              <path d="M80 50 L85 80 L82 80 L78 55 Z" fill="#3b3a3e" />
              <path d="M85 80 L88 110 L84 110 L82 80 Z" fill="#3b3a3e" />
              <path d="M25 125 L22 160 L28 160 L32 125 Z" fill="#3b3a3e" />
              <path d="M22 160 L20 195 L28 195 L28 160 Z" fill="#3b3a3e" />
              <path d="M75 125 L78 160 L72 160 L68 125 Z" fill="#3b3a3e" />
              <path d="M78 160 L80 195 L72 195 L72 160 Z" fill="#3b3a3e" />
            </svg>
          </div>

          {/* Back View */}
          <div className="flex-1 bg-dark-900 rounded-xl p-4">
            <p className="text-gray-400 text-sm mb-3 text-center">Back View</p>
            <svg viewBox="0 0 100 200" className="w-full h-64">
              <circle cx="50" cy="20" r="12" fill="#3b3a3e" />
              <rect x="45" y="32" width="10" height="8" fill="#3b3a3e" />
              <path d="M25 45 Q50 40 75 45 L80 55 Q50 50 20 55 Z" fill="#3b3a3e" />
              <path d="M25 55 Q50 50 75 55 L75 85 Q50 80 25 85 Z" fill="#3b3a3e" />
              <path d="M28 85 Q50 80 72 85 L72 105 Q50 100 28 105 Z" fill="#3b3a3e" />
              <path d="M28 105 Q50 100 72 105 L75 125 Q50 120 25 125 Z" fill="#3b3a3e" />
              <path d="M20 50 L15 80 L18 80 L22 55 Z" fill="#3b3a3e" />
              <path d="M15 80 L12 110 L16 110 L18 80 Z" fill="#3b3a3e" />
              <path d="M80 50 L85 80 L82 80 L78 55 Z" fill="#3b3a3e" />
              <path d="M85 80 L88 110 L84 110 L82 80 Z" fill="#3b3a3e" />
              <path d="M25 125 L22 160 L28 160 L32 125 Z" fill="#3b3a3e" />
              <path d="M22 160 L20 195 L28 195 L28 160 Z" fill="#3b3a3e" />
              <path d="M75 125 L78 160 L72 160 L68 125 Z" fill="#3b3a3e" />
              <path d="M78 160 L80 195 L72 195 L72 160 Z" fill="#3b3a3e" />
            </svg>
          </div>
        </div>
      </div>

      {/* Measurements History */}
      <div className="bg-dark-800 rounded-2xl p-6">
        <h2 className="text-lg font-semibold text-white mb-4">Measurement History</h2>
        {measurementRecords.length > 0 ? (
          <div className="space-y-3">
            {measurementRecords.slice(0, 10).map((record) => (
              <div key={record.id} className="flex items-center justify-between p-3 bg-dark-900 rounded-xl">
                <div>
                  <p className="text-white font-medium">{record.value} {record.unit}</p>
                  <p className="text-gray-400 text-sm">{formatDate(record.date)}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dark-700 flex items-center justify-center">
              <span className="text-gray-400">{getIcon('body')}</span>
            </div>
            <p className="text-gray-400">No measurements recorded</p>
            <p className="text-gray-500 text-sm mt-1">Update your measurements in Settings</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BodyProgress;
