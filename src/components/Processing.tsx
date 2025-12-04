'use client';

import { Loader2, Sparkles } from 'lucide-react';

export function Processing() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        {/* Minimal Spinner */}
        <div className="relative inline-block mb-8">
          <div className="w-20 h-20 border-4 border-gray-200 dark:border-gray-800 border-t-purple-600 dark:border-t-purple-500 rounded-full animate-spin"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <Sparkles className="w-6 h-6 text-purple-600 dark:text-purple-500 animate-pulse" />
          </div>
        </div>
        
        <h2 className="text-xl mb-2 text-gray-900 dark:text-white">Analyzing specs...</h2>
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-8">
          Our AI is reading the data plate and identifying your system
        </p>

        {/* Minimal Progress Steps */}
        <div className="space-y-3 text-left">
          <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3">
            <div className="w-2 h-2 bg-purple-600 dark:bg-purple-500 rounded-full animate-pulse"></div>
            <span className="text-sm text-gray-900 dark:text-white">Extracting text from image</span>
          </div>
          <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3">
            <div className="w-2 h-2 bg-purple-600 dark:bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <span className="text-sm text-gray-900 dark:text-white">Identifying manufacturer</span>
          </div>
          <div className="flex items-center gap-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl px-4 py-3">
            <div className="w-2 h-2 bg-purple-600 dark:bg-purple-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            <span className="text-sm text-gray-900 dark:text-white">Calculating lifespan</span>
          </div>
        </div>
      </div>
    </div>
  );
}