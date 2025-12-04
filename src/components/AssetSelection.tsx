'use client';

import { ArrowLeft, Wind, Droplets, Flame, Home, Refrigerator } from 'lucide-react';
import type { AssetType } from '@/types';

interface AssetSelectionProps {
  onSelectAssetType: (type: AssetType) => void;
  onBack: () => void;
}

const assetTypes = [
  {
    type: 'hvac' as AssetType,
    label: 'HVAC / Air Conditioner',
    icon: Wind,
    description: 'Central air, heat pump, AC unit',
    color: 'bg-blue-100 text-blue-600'
  },
  {
    type: 'water-heater' as AssetType,
    label: 'Water Heater',
    icon: Droplets,
    description: 'Gas, electric, tankless',
    color: 'bg-cyan-100 text-cyan-600'
  },
  {
    type: 'furnace' as AssetType,
    label: 'Furnace',
    icon: Flame,
    description: 'Gas, oil, electric furnace',
    color: 'bg-orange-100 text-orange-600'
  },
  {
    type: 'roof' as AssetType,
    label: 'Roof',
    icon: Home,
    description: 'Shingles, tile, metal roofing',
    color: 'bg-gray-100 text-gray-600'
  },
  {
    type: 'dishwasher' as AssetType,
    label: 'Dishwasher',
    icon: Refrigerator,
    description: 'Built-in or portable',
    color: 'bg-purple-100 text-purple-600'
  }
];

export function AssetSelection({ onSelectAssetType, onBack }: AssetSelectionProps) {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black animate-fade-in">
      {/* Header */}
      <div className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-4 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-gray-900 dark:text-white" />
            </button>
            <div>
              <h1 className="text-xl text-gray-900 dark:text-white">Add System</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">Select system type</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 max-w-2xl mx-auto">
        <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-100 dark:border-purple-900/50 rounded-2xl p-5 mb-6 animate-slide-up">
          <div className="flex gap-3">
            <div className="w-10 h-10 bg-purple-600 dark:bg-purple-700 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-xl">💡</span>
            </div>
            <div>
              <p className="text-sm text-purple-900 dark:text-purple-200 font-medium mb-1">Quick Tip</p>
              <p className="text-sm text-purple-800 dark:text-purple-300">
                Find the data plate or sticker on your system. We'll extract all the info automatically using AI!
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {assetTypes.map((asset, index) => {
            const Icon = asset.icon;
            return (
              <button
                key={asset.type}
                onClick={() => onSelectAssetType(asset.type)}
                className="w-full bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:border-purple-300 dark:hover:border-purple-800 hover:shadow-sm transition-all duration-300 text-left group animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 ${asset.color} dark:bg-gray-800 rounded-2xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}>
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium mb-1 text-gray-900 dark:text-white">
                      {asset.label}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{asset.description}</div>
                  </div>
                  <div className="text-gray-400 dark:text-gray-600 group-hover:text-purple-600 dark:group-hover:text-purple-500 group-hover:translate-x-1 transition-all duration-300">
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}