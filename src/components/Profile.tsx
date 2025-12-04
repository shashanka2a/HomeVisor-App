'use client';

import { User, Mail, Phone, MapPin, Home, Calendar, DollarSign, Bell, Settings, LogOut, CreditCard, Moon, Sun } from 'lucide-react';
import type { Asset, Booking } from '@/types';
import { useTheme } from '@/hooks/useTheme';

interface ProfileProps {
  assets: Asset[];
  bookings: Booking[];
}

export function Profile({ assets, bookings }: ProfileProps) {
  const { theme, toggleTheme } = useTheme();
  const totalMonthlySavings = assets.reduce((sum, asset) => sum + asset.monthlySavings, 0);
  const totalBookings = bookings.length;
  const upcomingBookings = bookings.filter(b => b.status === 'upcoming').length;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black animate-fade-in pt-[57px] md:pt-0">
      {/* Header - Only visible on desktop */}
      <div className="hidden md:block bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-4 py-4 md:px-6">
        <h1 className="text-xl md:text-2xl mb-2 text-gray-900 dark:text-white">Profile</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">Manage your account and preferences</p>
      </div>

      {/* Profile Header - Minimal Design */}
      <div className="bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-4 py-8 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 bg-purple-100 dark:bg-purple-950/30 rounded-full flex items-center justify-center ring-2 ring-purple-200 dark:ring-purple-900/50">
              <User className="w-10 h-10 text-purple-600 dark:text-purple-500" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl mb-1 text-gray-900 dark:text-white">John Peterson</h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm">Member since December 2024</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-center border border-gray-200 dark:border-gray-700">
              <div className="text-2xl mb-1 text-gray-900 dark:text-white">{assets.length}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Systems</div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-center border border-gray-200 dark:border-gray-700">
              <div className="text-2xl mb-1 text-gray-900 dark:text-white">{upcomingBookings}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Upcoming</div>
            </div>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-3 text-center border border-gray-200 dark:border-gray-700">
              <div className="text-2xl mb-1 text-purple-600 dark:text-purple-500">${totalMonthlySavings}</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Monthly Goal</div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 py-6 md:px-6 max-w-4xl md:mx-auto space-y-6">
        {/* Account Information */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-sm text-gray-900 dark:text-white">Account Information</h3>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            <div className="px-4 py-3 flex items-center gap-3">
              <Mail className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <div className="flex-1">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Email</div>
                <div className="text-sm text-gray-900 dark:text-white">john.peterson@email.com</div>
              </div>
            </div>
            <div className="px-4 py-3 flex items-center gap-3">
              <Phone className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <div className="flex-1">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Phone</div>
                <div className="text-sm text-gray-900 dark:text-white">(555) 123-4567</div>
              </div>
            </div>
            <div className="px-4 py-3 flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <div className="flex-1">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Address</div>
                <div className="text-sm text-gray-900 dark:text-white">123 Main Street, Springfield, IL 62701</div>
              </div>
            </div>
          </div>
        </div>

        {/* Savings Overview */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-sm text-gray-900 dark:text-white">Savings Overview</h3>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600 dark:text-gray-400">Monthly Savings Goal</span>
              <span className="text-lg text-purple-600 dark:text-purple-500 font-semibold">${totalMonthlySavings}/mo</span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden mb-2">
              <div className="h-full bg-purple-600 dark:bg-purple-500" style={{ width: '35%' }}></div>
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-500">$0 saved of ${totalMonthlySavings * 12} annual goal</div>
          </div>
        </div>

        {/* Booking History */}
        {totalBookings > 0 && (
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
            <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
              <h3 className="text-sm text-gray-900 dark:text-white">Booking History</h3>
              <span className="text-xs text-gray-600 dark:text-gray-400">{totalBookings} total</span>
            </div>
            <div className="divide-y divide-gray-200 dark:divide-gray-800">
              {bookings.slice(0, 3).map((booking) => (
                <div key={booking.id} className="px-4 py-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <div className="text-sm mb-1 text-gray-900 dark:text-white">{booking.serviceName}</div>
                      <div className="text-xs text-gray-600 dark:text-gray-400">{booking.provider}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-900 dark:text-white">${booking.price}</div>
                      <div className={`text-xs ${
                        booking.status === 'upcoming' ? 'text-purple-600 dark:text-purple-500' :
                        booking.status === 'completed' ? 'text-green-600 dark:text-green-500' :
                        'text-gray-600 dark:text-gray-400'
                      }`}>
                        {booking.status}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
                    <Calendar className="w-3 h-3" />
                    {booking.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    • {booking.time}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings & Actions */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-sm text-gray-900 dark:text-white">Settings & Preferences</h3>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              ) : (
                <Sun className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              )}
              <div className="flex-1">
                <div className="text-sm text-gray-900 dark:text-white">Theme</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">
                  {theme === 'light' ? 'Light mode' : 'Dark mode'}
                </div>
              </div>
              <div className="text-gray-400 dark:text-gray-600">→</div>
            </button>
            <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left">
              <Bell className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <div className="flex-1">
                <div className="text-sm text-gray-900 dark:text-white">Notifications</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Manage alerts and reminders</div>
              </div>
              <div className="text-gray-400 dark:text-gray-600">→</div>
            </button>
            <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left">
              <CreditCard className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <div className="flex-1">
                <div className="text-sm text-gray-900 dark:text-white">Payment Methods</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Manage billing information</div>
              </div>
              <div className="text-gray-400 dark:text-gray-600">→</div>
            </button>
            <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left">
              <Home className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <div className="flex-1">
                <div className="text-sm text-gray-900 dark:text-white">Property Details</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Update home information</div>
              </div>
              <div className="text-gray-400 dark:text-gray-600">→</div>
            </button>
            <button className="w-full px-4 py-3 flex items-center gap-3 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left">
              <Settings className="w-5 h-5 text-gray-400 dark:text-gray-500" />
              <div className="flex-1">
                <div className="text-sm text-gray-900 dark:text-white">App Settings</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Customize your experience</div>
              </div>
              <div className="text-gray-400 dark:text-gray-600">→</div>
            </button>
          </div>
        </div>

        {/* Support */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-sm text-gray-900 dark:text-white">Support</h3>
          </div>
          <div className="divide-y divide-gray-200 dark:divide-gray-800">
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left">
              <span className="text-sm text-gray-900 dark:text-white">Help Center</span>
              <span className="text-gray-400 dark:text-gray-600">→</span>
            </button>
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left">
              <span className="text-sm text-gray-900 dark:text-white">Contact Support</span>
              <span className="text-gray-400 dark:text-gray-600">→</span>
            </button>
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left">
              <span className="text-sm text-gray-900 dark:text-white">Terms of Service</span>
              <span className="text-gray-400 dark:text-gray-600">→</span>
            </button>
            <button className="w-full px-4 py-3 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors text-left">
              <span className="text-sm text-gray-900 dark:text-white">Privacy Policy</span>
              <span className="text-gray-400 dark:text-gray-600">→</span>
            </button>
          </div>
        </div>

        {/* Logout */}
        <button className="w-full px-4 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 text-red-600 dark:text-red-500">
          <LogOut className="w-5 h-5" />
          <span>Sign Out</span>
        </button>

        <div className="text-center text-xs text-gray-500 dark:text-gray-500 py-4">
          App Version 1.0.0
        </div>
      </div>
    </div>
  );
}