'use client';

import { ArrowLeft, Calendar, DollarSign, TrendingUp, AlertCircle, CheckCircle, Edit2 } from 'lucide-react';
import type { Asset } from '@/types';

interface AssetDetailProps {
  asset: Asset;
  onBack: () => void;
  onEdit: (asset: Asset) => void;
}

export function AssetDetail({ asset, onBack }: AssetDetailProps) {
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

  const getStatusInfo = (status: Asset['status']) => {
    switch (status) {
      case 'good':
        return {
          icon: <CheckCircle className="w-6 h-6" />,
          label: 'Good Condition',
          color: 'text-green-600 bg-green-50',
          description: 'Your system is operating within expected lifespan'
        };
      case 'attention':
        return {
          icon: <AlertCircle className="w-6 h-6" />,
          label: 'Attention Needed',
          color: 'text-yellow-600 bg-yellow-50',
          description: 'Start planning for replacement in the next few years'
        };
      case 'critical':
        return {
          icon: <AlertCircle className="w-6 h-6" />,
          label: 'Critical',
          color: 'text-red-600 bg-red-50',
          description: 'Replacement should be scheduled soon'
        };
    }
  };

  const statusInfo = getStatusInfo(asset.status);
  const targetYear = new Date().getFullYear() + asset.remainingLife;
  const lifespanPercentage = ((asset.averageLifespan - asset.remainingLife) / asset.averageLifespan) * 100;
  const monthsRemaining = asset.remainingLife * 12;
  const totalSavingsNeeded = asset.replacementCost;
  const savedSoFar = 0; // This would come from actual tracking

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <div className="flex items-start justify-between">
            <div>
              <div className="text-sm text-gray-600 mb-1">{getAssetLabel(asset.type)}</div>
              <h1 className="text-xl mb-2">{asset.manufacturer}</h1>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Edit2 className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Image */}
        {asset.image && (
          <img 
            src={asset.image} 
            alt={asset.manufacturer}
            className="w-full h-48 object-cover border-t border-gray-200"
          />
        )}
      </div>

      <div className="px-4 py-6 space-y-6">
        {/* Status Card */}
        <div className={`${statusInfo.color} rounded-xl p-4`}>
          <div className="flex items-center gap-3 mb-2">
            {statusInfo.icon}
            <span className="text-lg">{statusInfo.label}</span>
          </div>
          <p className="text-sm">{statusInfo.description}</p>
        </div>

        {/* Lifespan Progress */}
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600">Lifespan Progress</span>
            <span className="text-sm">{asset.age} of {asset.averageLifespan} years</span>
          </div>
          <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-2">
            <div 
              className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"
              style={{ width: `${lifespanPercentage}%` }}
            ></div>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{asset.remainingLife} years remaining</span>
          </div>
        </div>

        {/* Savings Tracker */}
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl p-6 text-white">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="w-5 h-5" />
            <span>Monthly Savings Plan</span>
          </div>
          
          <div className="text-4xl mb-2">${asset.monthlySavings}/mo</div>
          <p className="text-sm text-white/80 mb-6">
            Save this amount monthly to be ready by {targetYear}
          </p>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-white/80">Saved so far</span>
              <span>${savedSoFar.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-white/80">Target amount</span>
              <span>${totalSavingsNeeded.toLocaleString()}</span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white"
                style={{ width: `${(savedSoFar / totalSavingsNeeded) * 100}%` }}
              ></div>
            </div>
            <div className="text-xs text-white/70">
              {monthsRemaining} months until target date
            </div>
          </div>
        </div>

        {/* System Details */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
            <span className="text-sm">System Information</span>
          </div>
          <div className="divide-y divide-gray-200">
            <div className="px-4 py-3 flex justify-between">
              <span className="text-sm text-gray-600">Manufacturer</span>
              <span className="text-sm">{asset.manufacturer}</span>
            </div>
            <div className="px-4 py-3 flex justify-between">
              <span className="text-sm text-gray-600">Model Number</span>
              <span className="text-sm font-mono">{asset.modelNumber}</span>
            </div>
            <div className="px-4 py-3 flex justify-between">
              <span className="text-sm text-gray-600">Serial Number</span>
              <span className="text-sm font-mono">{asset.serialNumber}</span>
            </div>
            <div className="px-4 py-3 flex justify-between">
              <span className="text-sm text-gray-600">Install Date</span>
              <span className="text-sm">
                {asset.manufactureDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
              </span>
            </div>
            <div className="px-4 py-3 flex justify-between">
              <span className="text-sm text-gray-600">Age</span>
              <span className="text-sm">{asset.age} years</span>
            </div>
            <div className="px-4 py-3 flex justify-between">
              <span className="text-sm text-gray-600">Expected Lifespan</span>
              <span className="text-sm">{asset.averageLifespan} years</span>
            </div>
          </div>
        </div>

        {/* Action Insights */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="flex gap-3">
            <TrendingUp className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <div className="text-sm mb-1 text-blue-900">Financial Forecast</div>
              <p className="text-sm text-blue-800">
                By saving ${asset.monthlySavings}/month, you'll have ${totalSavingsNeeded.toLocaleString()} 
                ready when it's time to replace your {getAssetLabel(asset.type).toLowerCase()} in {asset.remainingLife} years.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
