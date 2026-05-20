'use client';

import { useState } from 'react';
import { Provider } from '@/data/mockData';
import Image from 'next/image';

interface BookingModalProps {
  provider: Provider;
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ provider, isOpen, onClose }: BookingModalProps) {
  const [hours, setHours] = useState(1);
  const [isBooked, setIsBooked] = useState(false);

  if (!isOpen) return null;

  // Platform commission is 15%
  const commissionRate = 0.15;

  const providerFee = provider.pricePerHour * hours;
  const platformCommission = providerFee * commissionRate;
  const totalCost = providerFee + platformCommission;

  const handleBook = () => {
    // In a real app, this would integrate with a payment gateway (e.g., Stripe)
    setTimeout(() => {
      setIsBooked(true);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-blue-600 text-white p-4 flex justify-between items-center flex-shrink-0">
          <h2 className="text-xl font-bold">Book Service</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-200 focus:outline-none"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-grow">
          {isBooked ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h3>
              <p className="text-gray-600 mb-6">Your appointment with {provider.name} is set.</p>
              <button
                onClick={onClose}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
              >
                Close
              </button>
            </div>
          ) : (
            <>
              {/* Provider Info */}
              <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-100">
                <div className="relative w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={provider.imageUrl}
                    alt={provider.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-lg">{provider.name}</h3>
                  <p className="text-blue-600 text-sm font-medium">{provider.category}</p>
                  <p className="text-gray-500 text-sm flex items-center mt-1">
                    <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {provider.location}
                  </p>
                </div>
              </div>

              {/* Booking Controls */}
              <div className="mb-6">
                <label className="block text-sm font-bold text-gray-700 mb-2">Duration (Hours)</label>
                <div className="flex items-center">
                  <button
                    onClick={() => setHours(Math.max(1, hours - 1))}
                    className="w-10 h-10 rounded-l-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                  >
                    -
                  </button>
                  <div className="w-16 h-10 border-t border-b border-gray-300 flex items-center justify-center font-bold text-gray-900">
                    {hours}
                  </div>
                  <button
                    onClick={() => setHours(Math.min(10, hours + 1))}
                    className="w-10 h-10 rounded-r-lg border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-50"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Cost Breakdown */}
              <div className="bg-gray-50 p-4 rounded-xl mb-6 border border-gray-100">
                <h4 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wide">Cost Breakdown</h4>

                <div className="flex justify-between text-gray-600 mb-2">
                  <span>Provider Fee (${provider.pricePerHour}/hr × {hours})</span>
                  <span>${providerFee.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600 mb-4 pb-4 border-b border-gray-200">
                  <span>Platform Fee (15%)</span>
                  <span>${platformCommission.toFixed(2)}</span>
                </div>

                <div className="flex justify-between font-bold text-gray-900 text-lg">
                  <span>Total Due</span>
                  <span>${totalCost.toFixed(2)}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <button
                onClick={handleBook}
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-blue-700 transition shadow-md"
              >
                Confirm & Pay ${totalCost.toFixed(2)}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
