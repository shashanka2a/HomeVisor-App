'use client';

import { Plus, Home, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import Image from 'next/image';
import type { Asset } from '@/types';

interface DashboardProps {
  assets: Asset[];
  onAddAsset: () => void;
  onViewAsset: (asset: Asset) => void;
}

export function Dashboard({ assets, onAddAsset, onViewAsset }: DashboardProps) {
  const totalMonthlySavings = assets.reduce((sum, asset) => sum + asset.monthlySavings, 0);

  const getStatusIcon = (status: Asset['status']) => {
    switch (status) {
      case 'good':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'attention':
        return <AlertCircle className="w-5 h-5 text-yellow-500" />;
      case 'critical':
        return <AlertCircle className="w-5 h-5 text-red-500" />;
    }
  };

  const getAssetLabel = (type: string) => {
    const labels: Record<string, string> = {
      'hvac': 'HVAC System',
      'water-heater': 'Water Heater',
      'furnace': 'Furnace',
      'roof': 'Roof',
      'dishwasher': 'Dishwasher'
    };
    return labels[type] || type;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black animate-fade-in pt-[57px] md:pt-0">
      {/* Savings Summary - Minimal, Classy Design */}
      <div className="px-4 py-8 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 md:px-6">
        <div className="max-w-7xl md:mx-auto">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
              <Clock className="w-4 h-4 text-purple-600 dark:text-purple-500" />
              Monthly Savings Goal
            </span>
          </div>
          <div className="text-4xl md:text-5xl mb-2 font-semibold tracking-tight text-gray-900 dark:text-white">
            ${totalMonthlySavings.toFixed(0)}<span className="text-2xl text-gray-500 dark:text-gray-400">/mo</span>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {assets.length === 0 
              ? 'Add your first system to start tracking'
              : `Tracking ${assets.length} ${assets.length === 1 ? 'system' : 'systems'}`
            }
          </p>
        </div>
      </div>

      {/* Assets List */}
      <div className="px-4 py-6 md:px-6">
        <div className="max-w-7xl md:mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl text-gray-900 dark:text-white mb-1">Your Systems</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">Manage and monitor your home assets</p>
            </div>
            <button
              onClick={onAddAsset}
              className="flex items-center gap-2 px-4 py-2.5 bg-purple-600 dark:bg-purple-700 text-white rounded-xl hover:bg-purple-700 dark:hover:bg-purple-600 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add System</span>
            </button>
          </div>

          {assets.length === 0 ? (
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-12 text-center animate-slide-up">
              <div className="w-20 h-20 bg-purple-50 dark:bg-purple-950/30 rounded-2xl flex items-center justify-center mx-auto mb-6 animate-scale-up">
                <Home className="w-10 h-10 text-purple-600 dark:text-purple-500" />
              </div>
              <h3 className="text-xl text-gray-900 dark:text-white mb-2">No Systems Yet</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                Start by adding your first home system. Just point and shoot! 
                Our AI will extract all the details automatically.
              </p>
              <button
                onClick={onAddAsset}
                className="px-8 py-3.5 bg-purple-600 dark:bg-purple-700 text-white rounded-xl hover:bg-purple-700 dark:hover:bg-purple-600 transition-all duration-300 inline-flex items-center gap-2 shadow-sm hover:shadow-md"
              >
                <Plus className="w-5 h-5" />
                Add Your First System
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {assets.map((asset, index) => (
                <button
                  key={asset.id}
                  onClick={() => onViewAsset(asset)}
                  className="w-full bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5 hover:border-purple-300 dark:hover:border-purple-800 hover:shadow-sm transition-all duration-300 text-left group animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4 mb-4">
                    {asset.image && (
                      <div className="relative">
                        <Image 
                          src={asset.image} 
                          alt={asset.manufacturer}
                          width={80}
                          height={80}
                          className="w-20 h-20 rounded-xl object-cover ring-2 ring-gray-100 dark:ring-gray-800 group-hover:ring-purple-100 dark:group-hover:ring-purple-900/50 transition-all"
                        />
                        <div className="absolute -top-2 -right-2">
                          {getStatusIcon(asset.status)}
                        </div>
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="text-xs text-purple-600 dark:text-purple-500 mb-1 uppercase tracking-wide">
                        {getAssetLabel(asset.type)}
                      </div>
                      <div className="mb-2 truncate font-medium text-gray-900 dark:text-white">
                        {asset.manufacturer}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5" />
                          {asset.age} years old
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-3.5 h-3.5 flex items-center justify-center text-xs">⏳</span>
                          {asset.remainingLife} years left
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                    <div className="text-sm text-gray-600 dark:text-gray-400">Monthly savings</div>
                    <div className="text-lg text-purple-600 dark:text-purple-500 font-semibold">
                      ${asset.monthlySavings}/mo
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}