'use client';

import { useEffect, useState } from 'react';
import { Home, Sparkles } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 20);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-white dark:bg-black flex items-center justify-center z-50">
      {/* Minimal Background Pattern */}
      <div className="absolute inset-0 overflow-hidden opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-purple-400 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 text-center px-6">
        {/* Logo Container - Minimal Design with Purple Accent */}
        <div className="mb-8 relative">
          <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-purple-700 rounded-3xl flex items-center justify-center mx-auto shadow-lg animate-scale-in">
            <Home className="w-12 h-12 text-white" />
          </div>
        </div>

        {/* Brand Name */}
        <h1 className="text-4xl text-gray-900 dark:text-white mb-2 animate-fade-in-up font-semibold" style={{ animationDelay: '0.2s' }}>
          Homevisor
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 mb-12 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
          Your 24/7 Home Manager
        </p>

        {/* Loading Bar - With Purple Accent */}
        <div className="w-64 mx-auto animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="h-1 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-purple-600 dark:bg-purple-500 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-gray-500 dark:text-gray-500 text-xs mt-3">Loading your home dashboard...</p>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0.5);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        
        @keyframes fade-in-up {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        
        .animate-scale-in {
          animation: scale-in 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}