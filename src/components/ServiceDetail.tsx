'use client';

import { useState } from 'react';
import { ArrowLeft, Star, Clock, DollarSign, Shield, Calendar, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import type { Service, Booking } from '@/types';

interface ServiceDetailProps {
  service: Service;
  onBack: () => void;
  onBook: (booking: Booking) => void;
}

export function ServiceDetail({ service, onBack, onBook }: ServiceDetailProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Generate next 7 days
  const availableDates = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i + 1);
    return date;
  });

  const availableTimes = [
    '8:00 AM',
    '10:00 AM',
    '12:00 PM',
    '2:00 PM',
    '4:00 PM',
    '6:00 PM'
  ];

  const handleBookService = () => {
    if (selectedDate && selectedTime) {
      const booking: Booking = {
        id: Date.now().toString(),
        serviceId: service.id,
        serviceName: service.name,
        date: new Date(selectedDate),
        time: selectedTime,
        status: 'upcoming',
        price: service.price,
        provider: service.provider
      };
      onBook(booking);
      setShowConfirmation(true);
      setTimeout(() => {
        setShowConfirmation(false);
      }, 2000);
    }
  };

  const canBook = selectedDate && selectedTime;

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      routine: 'Routine Service',
      technical: 'Technical Service',
      inspection: 'Inspection'
    };
    return labels[category] || category;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-3"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Services
        </button>
      </div>

      {/* Service Image */}
      <Image 
        src={service.image} 
        alt={service.name}
        width={800}
        height={256}
        className="w-full h-64 object-cover"
      />

      <div className="px-4 py-6 md:px-6 md:max-w-4xl md:mx-auto">
        {/* Service Info */}
        <div className="mb-6">
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <div className="text-sm text-purple-600 mb-1">{getCategoryLabel(service.category)}</div>
              <h1 className="text-2xl mb-2">{service.name}</h1>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span>{service.rating}</span>
                  <span className="text-gray-400">({service.reviewCount} reviews)</span>
                </div>
              </div>
            </div>
          </div>
          <p className="text-gray-600 mb-4">{service.description}</p>
          <div className="text-sm text-gray-600">Provided by <span className="text-gray-900">{service.provider}</span></div>
        </div>

        {/* Key Details */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
              <div className="text-sm text-gray-600 mb-1">Price</div>
              <div className="text-lg">${service.price}</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div className="text-sm text-gray-600 mb-1">Duration</div>
              <div className="text-sm">{service.duration}</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                <Shield className="w-6 h-6 text-green-600" />
              </div>
              <div className="text-sm text-gray-600 mb-1">Insured</div>
              <div className="text-sm">Licensed</div>
            </div>
          </div>
        </div>

        {/* What's Included */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <h2 className="text-lg mb-3">What's Included</h2>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-sm">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>Professional service by licensed technician</span>
            </li>
            <li className="flex items-start gap-2 text-sm">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>All necessary tools and equipment</span>
            </li>
            <li className="flex items-start gap-2 text-sm">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>Detailed service report</span>
            </li>
            <li className="flex items-start gap-2 text-sm">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span>90-day service guarantee</span>
            </li>
          </ul>
        </div>

        {/* Booking Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
          <h2 className="text-lg mb-4">Select Date & Time</h2>
          
          {/* Date Selection */}
          <div className="mb-4">
            <label className="text-sm text-gray-600 mb-2 block">Choose a date</label>
            <div className="grid grid-cols-7 gap-2">
              {availableDates.map((date) => {
                const dateStr = date.toISOString().split('T')[0];
                const isSelected = selectedDate === dateStr;
                return (
                  <button
                    key={dateStr}
                    onClick={() => setSelectedDate(dateStr)}
                    className={`flex flex-col items-center p-2 rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <span className="text-xs mb-1">
                      {date.toLocaleDateString('en-US', { weekday: 'short' })}
                    </span>
                    <span className="text-lg">
                      {date.getDate()}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Selection */}
          <div>
            <label className="text-sm text-gray-600 mb-2 block">Choose a time</label>
            <div className="grid grid-cols-3 gap-2">
              {availableTimes.map((time) => {
                const isSelected = selectedTime === time;
                return (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`px-4 py-2 rounded-lg border text-sm transition-colors ${
                      isSelected
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    {time}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        {canBook && (
          <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl p-6 text-white mb-6">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5" />
              <span>Booking Summary</span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-white/80">Service</span>
                <span>{service.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Date</span>
                <span>{new Date(selectedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/80">Time</span>
                <span>{selectedTime}</span>
              </div>
              <div className="border-t border-white/20 pt-2 mt-2 flex justify-between">
                <span className="text-white/80">Total</span>
                <span className="text-xl">${service.price}</span>
              </div>
            </div>
          </div>
        )}

        {/* Book Button */}
        <button
          onClick={handleBookService}
          disabled={!canBook || showConfirmation}
          className="w-full py-4 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {showConfirmation ? (
            <>
              <CheckCircle className="w-5 h-5" />
              Booked Successfully!
            </>
          ) : (
            <>
              <Calendar className="w-5 h-5" />
              {canBook ? 'Confirm Booking' : 'Select Date & Time'}
            </>
          )}
        </button>

        <p className="text-xs text-center text-gray-500 mt-3">
          You will be charged after service completion. Cancel anytime up to 24 hours before.
        </p>
      </div>
    </div>
  );
}
