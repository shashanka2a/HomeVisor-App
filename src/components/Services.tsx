'use client';

import { useState } from 'react';
import { Search, Star, Clock, Calendar, Sparkles, Wrench, ClipboardCheck, Package } from 'lucide-react';
import Image from 'next/image';
import type { Service, Booking } from '@/types';

interface ServicesProps {
  onServiceSelect: (service: Service) => void;
  bookings: Booking[];
}

const mockServices: Service[] = [
  // Routine Services
  {
    id: '1',
    name: 'Window Washing',
    category: 'routine',
    description: 'Professional interior and exterior window cleaning',
    price: 120,
    duration: '2-3 hours',
    rating: 4.8,
    reviewCount: 234,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400',
    provider: 'CleanView Pros'
  },
  {
    id: '2',
    name: 'Gutter Cleaning',
    category: 'routine',
    description: 'Complete gutter cleaning and debris removal',
    price: 150,
    duration: '1-2 hours',
    rating: 4.9,
    reviewCount: 189,
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400',
    provider: 'GutterGuard Services'
  },
  {
    id: '3',
    name: 'Lawn Care & Maintenance',
    category: 'routine',
    description: 'Mowing, edging, trimming, and basic landscaping',
    price: 80,
    duration: '1-2 hours',
    rating: 4.7,
    reviewCount: 312,
    image: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=400',
    provider: 'Green Thumb Lawn Care'
  },
  // Technical Services
  {
    id: '4',
    name: 'Plumbing Inspection & Repair',
    category: 'technical',
    description: 'Licensed plumber for leaks, fixtures, and pipe issues',
    price: 95,
    duration: '1 hour minimum',
    rating: 4.9,
    reviewCount: 445,
    image: 'https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?w=400',
    provider: 'Master Plumbing Co.'
  },
  {
    id: '5',
    name: 'Electrical Service',
    category: 'technical',
    description: 'Licensed electrician for wiring, outlets, and fixtures',
    price: 110,
    duration: '1 hour minimum',
    rating: 4.8,
    reviewCount: 367,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400',
    provider: 'Bright Electric'
  },
  {
    id: '6',
    name: 'HVAC Servicing',
    category: 'technical',
    description: 'AC and heating maintenance, filter replacement',
    price: 125,
    duration: '1-2 hours',
    rating: 4.9,
    reviewCount: 523,
    image: 'https://images.unsplash.com/photo-1545280405-f06710f1779d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxIVkFDJTIwdGVjaG5pY2lhbiUyMGFpciUyMGNvbmRpdGlvbmluZ3xlbnwxfHx8fDE3NjQ4MjYzNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    provider: 'Climate Control Experts'
  },
  // Inspection Services
  {
    id: '7',
    name: 'Annual Home Inspection',
    category: 'inspection',
    description: 'Comprehensive home system checkup and report',
    price: 350,
    duration: '3-4 hours',
    rating: 4.9,
    reviewCount: 678,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400',
    provider: 'HomeCheck Inspectors'
  },
  {
    id: '8',
    name: 'HVAC System Inspection',
    category: 'inspection',
    description: 'Detailed AC and heating system inspection',
    price: 175,
    duration: '2 hours',
    rating: 4.8,
    reviewCount: 289,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400',
    provider: 'Climate Control Experts'
  },
  {
    id: '9',
    name: 'Plumbing System Inspection',
    category: 'inspection',
    description: 'Full plumbing system check and water heater inspection',
    price: 145,
    duration: '1-2 hours',
    rating: 4.7,
    reviewCount: 156,
    image: 'https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400',
    provider: 'Master Plumbing Co.'
  }
];

export function Services({ onServiceSelect, bookings }: ServicesProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'All Services', icon: Package },
    { id: 'routine', label: 'Routine', icon: Clock },
    { id: 'technical', label: 'Technical', icon: Wrench },
    { id: 'inspection', label: 'Inspections', icon: ClipboardCheck }
  ];

  const filteredServices = mockServices.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const upcomingBookings = bookings.filter(b => b.status === 'upcoming');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-black animate-fade-in pt-[57px] md:pt-0">
      {/* Header - Only visible on desktop */}
      <div className="hidden md:block bg-white dark:bg-black border-b border-gray-200 dark:border-gray-800 px-4 py-4 md:px-6">
        <h1 className="text-xl md:text-2xl mb-2 text-gray-900 dark:text-white">Services</h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">Professional home services, managed for you</p>
      </div>

      {/* Upcoming Bookings */}
      {upcomingBookings.length > 0 && (
        <div className="px-4 py-4 md:px-6 max-w-7xl md:mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-500" />
            <h2 className="text-lg text-gray-900 dark:text-white">Upcoming Services</h2>
          </div>
          <div className="space-y-3">
            {upcomingBookings.map((booking) => (
              <div key={booking.id} className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-4 hover:border-purple-300 dark:hover:border-purple-800 transition-all">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="mb-1 text-gray-900 dark:text-white">{booking.serviceName}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{booking.provider}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-purple-600 dark:text-purple-500">${booking.price}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {booking.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {booking.time}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Search */}
      <div className="px-4 py-4 md:px-6 max-w-7xl md:mx-auto">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500" />
          <input
            type="text"
            placeholder="Search services..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-4 pb-4 md:px-6 max-w-7xl md:mx-auto">
        <div className="flex gap-2 overflow-x-auto pb-2 -mb-2 scrollbar-hide">
          {categories.map((category) => {
            const Icon = category.icon;
            const isActive = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all duration-300 ${
                  isActive
                    ? 'bg-purple-600 dark:bg-purple-700 text-white shadow-sm'
                    : 'bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:border-purple-300 dark:hover:border-purple-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm">{category.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-4 pb-6 md:px-6 max-w-7xl md:mx-auto">
        <div className="mb-3 text-sm text-gray-600 dark:text-gray-400">
          {filteredServices.length} {filteredServices.length === 1 ? 'service' : 'services'} available
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredServices.map((service, index) => (
            <button
              key={service.id}
              onClick={() => onServiceSelect(service)}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden hover:border-purple-300 dark:hover:border-purple-800 hover:shadow-sm transition-all text-left group animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className="relative overflow-hidden">
                <Image 
                  src={service.image} 
                  alt={service.name}
                  width={400}
                  height={192}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-gray-900 dark:text-white">{service.rating}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="mb-2 text-gray-900 dark:text-white font-semibold">{service.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{service.description}</p>
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {service.duration}
                  </div>
                  <div className="text-purple-600 dark:text-purple-500 font-bold">
                    ${service.price}
                  </div>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-500 font-medium">{service.provider}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}