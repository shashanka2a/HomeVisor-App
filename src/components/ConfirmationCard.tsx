'use client';

import { useState } from 'react';
import { CheckCircle, AlertCircle, Edit2, Check, Camera } from 'lucide-react';
import Image from 'next/image';
import type { Asset, AssetType } from '@/types';

interface ConfirmationCardProps {
  assetType: AssetType;
  image: string;
  onConfirm: (asset: Asset) => void;
  onRetake: () => void;
  onCancel: () => void;
}

// Mock AI extraction data
const mockExtractions: Record<AssetType, Omit<Asset, 'id' | 'image'>> = {
  'hvac': {
    type: 'hvac',
    manufacturer: 'Carrier Performance Series',
    modelNumber: '24ACC636A003',
    serialNumber: '2318G12345',
    manufactureDate: new Date('2018-05-01'),
    age: 7,
    averageLifespan: 15,
    remainingLife: 8,
    replacementCost: 5500,
    monthlySavings: 57,
    status: 'attention'
  },
  'water-heater': {
    type: 'water-heater',
    manufacturer: 'Rheem Performance Platinum',
    modelNumber: 'XE50T10H45U0',
    serialNumber: 'M171234567',
    manufactureDate: new Date('2017-01-01'),
    age: 8,
    averageLifespan: 12,
    remainingLife: 4,
    replacementCost: 1800,
    monthlySavings: 38,
    status: 'attention'
  },
  'furnace': {
    type: 'furnace',
    manufacturer: 'Trane XR95',
    modelNumber: 'TUD100C936H3',
    serialNumber: '2019F56789',
    manufactureDate: new Date('2019-01-01'),
    age: 6,
    averageLifespan: 20,
    remainingLife: 14,
    replacementCost: 4200,
    monthlySavings: 25,
    status: 'good'
  },
  'roof': {
    type: 'roof',
    manufacturer: 'CertainTeed Landmark',
    modelNumber: 'AR-SHGL-30',
    serialNumber: 'LOT-2015-4567',
    manufactureDate: new Date('2015-06-01'),
    age: 10,
    averageLifespan: 25,
    remainingLife: 15,
    replacementCost: 12000,
    monthlySavings: 67,
    status: 'good'
  },
  'dishwasher': {
    type: 'dishwasher',
    manufacturer: 'Bosch 300 Series',
    modelNumber: 'SHXM63WS5N',
    serialNumber: '2021K98765',
    manufactureDate: new Date('2021-01-01'),
    age: 4,
    averageLifespan: 10,
    remainingLife: 6,
    replacementCost: 900,
    monthlySavings: 13,
    status: 'good'
  }
};

export function ConfirmationCard({ assetType, image, onConfirm, onRetake, onCancel }: ConfirmationCardProps) {
  const mockData = mockExtractions[assetType];
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState(mockData);

  const handleConfirm = () => {
    const asset: Asset = {
      id: Date.now().toString(),
      image,
      ...editedData
    };
    onConfirm(asset);
  };

  const getStatusInfo = (status: Asset['status']) => {
    switch (status) {
      case 'good':
        return {
          icon: <CheckCircle className="w-5 h-5 text-green-500" />,
          label: 'Good Condition',
          color: 'text-green-700 bg-green-50 border-green-200'
        };
      case 'attention':
        return {
          icon: <AlertCircle className="w-5 h-5 text-yellow-500" />,
          label: 'Attention Needed',
          color: 'text-yellow-700 bg-yellow-50 border-yellow-200'
        };
      case 'critical':
        return {
          icon: <AlertCircle className="w-5 h-5 text-red-500" />,
          label: 'Critical',
          color: 'text-red-700 bg-red-50 border-red-200'
        };
    }
  };

  const statusInfo = getStatusInfo(editedData.status);
  const targetYear = new Date().getFullYear() + editedData.remainingLife;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black">
      {/* Header */}
      <div className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-4 py-4">
        <h1 className="text-lg text-gray-900 dark:text-white">Confirm Details</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">Review and edit if needed</p>
      </div>

      <div className="px-4 py-6 space-y-6 pb-32">
        {/* Image Preview */}
        <div className="relative">
          <Image 
            src={image} 
            alt="Captured data plate"
            width={800}
            height={192}
            className="w-full h-48 object-cover rounded-xl border border-gray-200 dark:border-gray-800"
          />
          <button
            onClick={onRetake}
            className="absolute top-3 right-3 px-3 py-2 bg-black/70 dark:bg-white/20 backdrop-blur-sm text-white text-sm rounded-lg hover:bg-black/80 dark:hover:bg-white/30 transition-colors flex items-center gap-2"
          >
            <Camera className="w-4 h-4" />
            Retake
          </button>
        </div>

        {/* Status Card */}
        <div className={`border rounded-xl p-4 ${statusInfo.color} dark:border-gray-800`}>
          <div className="flex items-center gap-2 mb-2">
            {statusInfo.icon}
            <span className="text-sm font-medium">{statusInfo.label}</span>
          </div>
          <div className="text-xl mb-1 font-semibold text-gray-900 dark:text-white">{editedData.manufacturer}</div>
          <div className="text-sm text-gray-700 dark:text-gray-300">
            {editedData.age} Years Old • {editedData.remainingLife} Years Remaining
          </div>
        </div>

        {/* Details */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
            <span className="text-sm font-medium text-gray-900 dark:text-white">Extracted Details</span>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-sm text-purple-600 dark:text-purple-500 hover:text-purple-700 dark:hover:text-purple-400 flex items-center gap-1"
            >
              <Edit2 className="w-4 h-4" />
              {isEditing ? 'Done' : 'Edit'}
            </button>
          </div>

          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            <div className="px-4 py-3">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Manufacturer</div>
              {isEditing ? (
                <input
                  type="text"
                  value={editedData.manufacturer}
                  onChange={(e) => setEditedData({ ...editedData, manufacturer: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                />
              ) : (
                <div className="text-gray-900 dark:text-white">{editedData.manufacturer}</div>
              )}
            </div>

            <div className="px-4 py-3">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Model Number</div>
              {isEditing ? (
                <input
                  type="text"
                  value={editedData.modelNumber}
                  onChange={(e) => setEditedData({ ...editedData, modelNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                />
              ) : (
                <div className="text-gray-900 dark:text-white">{editedData.modelNumber}</div>
              )}
            </div>

            <div className="px-4 py-3">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Serial Number</div>
              {isEditing ? (
                <input
                  type="text"
                  value={editedData.serialNumber}
                  onChange={(e) => setEditedData({ ...editedData, serialNumber: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-900 text-gray-900 dark:text-white"
                />
              ) : (
                <div className="font-mono text-sm text-gray-900 dark:text-white">{editedData.serialNumber}</div>
              )}
            </div>

            <div className="px-4 py-3">
              <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Manufacture Date</div>
              <div className="text-gray-900 dark:text-white">{editedData.manufactureDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
            </div>
          </div>
        </div>

        {/* Savings Plan */}
        <div className="bg-gradient-to-br from-purple-600 to-purple-700 dark:from-purple-700 dark:to-purple-800 rounded-xl p-6 text-white">
          <div className="text-sm opacity-90 mb-2">Your Savings Plan</div>
          <div className="text-3xl mb-3">${editedData.monthlySavings}/month</div>
          <p className="text-sm opacity-90">
            Start saving now to replace by {targetYear}. Total estimated cost: ${editedData.replacementCost.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 p-4 space-y-3">
        <button
          onClick={handleConfirm}
          className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 font-medium"
        >
          <Check className="w-5 h-5" />
          Confirm & Add to Dashboard
        </button>
        <button
          onClick={onCancel}
          className="w-full py-4 bg-white dark:bg-gray-900 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}