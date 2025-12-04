'use client';

import { Home, Wrench, User, Moon, Sun } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

type Tab = 'home' | 'services' | 'profile';

interface NavigationProps {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
}

export function Navigation({ currentTab, onTabChange }: NavigationProps) {
  const { theme, toggleTheme } = useTheme();
  
  const tabs = [
    { id: 'home' as Tab, label: 'Home', icon: Home },
    { id: 'services' as Tab, label: 'Services', icon: Wrench },
    { id: 'profile' as Tab, label: 'Profile', icon: User },
  ];

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-black border-t border-gray-200 dark:border-gray-800 md:hidden z-50 animate-slide-up">
        <div className="flex items-center justify-around px-2 py-2 safe-area-inset-bottom">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`relative flex flex-col items-center justify-center px-4 py-2 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'text-purple-600 dark:text-purple-500'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-900'
                }`}
              >
                {isActive && (
                  <div className="absolute inset-0 bg-purple-50 dark:bg-purple-950/30 rounded-xl animate-scale-up"></div>
                )}
                <div className="relative">
                  <Icon className={`w-6 h-6 mb-1 transition-all duration-300 ${
                    isActive ? 'scale-110' : 'scale-100'
                  }`} />
                </div>
                <span className={`text-xs transition-all duration-300 relative ${
                  isActive ? 'font-medium' : ''
                }`}>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Top Bar with Theme Toggle */}
      <div className="fixed top-0 left-0 right-0 bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 md:hidden z-40 animate-slide-down">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center shadow-sm">
              <Home className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl text-gray-900 dark:text-white">Homevisor</span>
          </div>
          <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 transition-all duration-300"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? (
              <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            ) : (
              <Sun className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Top Navigation */}
      <nav className="hidden md:block fixed top-0 left-0 right-0 bg-white/80 dark:bg-black/80 backdrop-blur-lg border-b border-gray-200 dark:border-gray-800 z-50 animate-slide-down">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-purple-700 rounded-xl flex items-center justify-center shadow-sm">
                <Home className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-xl font-semibold text-gray-900 dark:text-white">Homevisor</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Your 24/7 Home Manager</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = currentTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => onTabChange(tab.id)}
                    className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-300 ${
                      isActive
                        ? 'bg-purple-600 dark:bg-purple-700 text-white shadow-sm'
                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-900 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    <Icon className={`w-5 h-5 transition-transform duration-300 ${
                      isActive ? 'scale-110' : 'scale-100'
                    }`} />
                    <span className={isActive ? 'font-medium' : ''}>{tab.label}</span>
                  </button>
                );
              })}
              
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="ml-2 w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 dark:hover:bg-gray-900 transition-all duration-300"
                aria-label="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                ) : (
                  <Sun className="w-5 h-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}