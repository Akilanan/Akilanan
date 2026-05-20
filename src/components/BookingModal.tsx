'use client';

import { useState } from 'react';
import { Provider } from '@/data/mockData';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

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
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col max-h-[90vh] relative z-10 border border-gray-100"
          >
            {/* Header */}
            <div className="bg-gray-900 text-white p-5 flex justify-between items-center flex-shrink-0">
              <h2 className="text-xl font-bold">Book Service</h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white transition-colors focus:outline-none bg-gray-800 hover:bg-gray-700 p-2 rounded-full"
                aria-label="Close"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>

            {/* Content */}
            <div className="p-6 overflow-y-auto flex-grow">
              <AnimatePresence mode="wait">
                {isBooked ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-10"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.1 }}
                      className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner"
                    >
                      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </motion.div>
                    <h3 className="text-3xl font-extrabold text-gray-900 mb-3">Confirmed!</h3>
                    <p className="text-gray-600 mb-8 text-lg">Your appointment with <strong className="text-gray-900">{provider.name}</strong> is set.</p>
                    <button
                      onClick={onClose}
                      className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-purple-600 transition-colors shadow-md w-full"
                    >
                      Done
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {/* Provider Info */}
                    <div className="flex items-center space-x-4 mb-8 pb-6 border-b border-gray-100">
                      <div className="relative w-20 h-20 rounded-full overflow-hidden flex-shrink-0 shadow-md">
                        <Image
                          src={provider.imageUrl}
                          alt={provider.name}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      <div>
                        <h3 className="font-extrabold text-gray-900 text-xl">{provider.name}</h3>
                        <p className="text-purple-600 text-sm font-bold uppercase tracking-wide mb-1">{provider.category}</p>
                        <p className="text-gray-500 text-sm flex items-center font-medium">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          {provider.location}
                        </p>
                      </div>
                    </div>

                    {/* Booking Controls */}
                    <div className="mb-8">
                      <label className="block text-sm font-bold text-gray-900 mb-3">Duration (Hours)</label>
                      <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-200 w-full max-w-[200px]">
                        <button
                          onClick={() => setHours(Math.max(1, hours - 1))}
                          className="w-12 h-12 rounded-lg flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm transition-all focus:outline-none"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" /></svg>
                        </button>
                        <div className="flex-1 flex items-center justify-center font-extrabold text-gray-900 text-xl">
                          {hours}
                        </div>
                        <button
                          onClick={() => setHours(Math.min(10, hours + 1))}
                          className="w-12 h-12 rounded-lg flex items-center justify-center text-gray-600 hover:bg-white hover:shadow-sm transition-all focus:outline-none"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                        </button>
                      </div>
                    </div>

                    {/* Cost Breakdown */}
                    <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-2xl mb-8 border border-gray-200/60">
                      <h4 className="font-bold text-gray-500 mb-4 text-xs uppercase tracking-wider">Cost Breakdown</h4>

                      <div className="flex justify-between text-gray-600 mb-3 font-medium">
                        <span>Provider Fee (${provider.pricePerHour}/hr × {hours})</span>
                        <span className="text-gray-900">${providerFee.toFixed(2)}</span>
                      </div>

                      <div className="flex justify-between text-gray-600 mb-4 pb-4 border-b border-gray-200 font-medium">
                        <span>Platform Fee (15%)</span>
                        <span className="text-gray-900">${platformCommission.toFixed(2)}</span>
                      </div>

                      <div className="flex justify-between font-extrabold text-gray-900 text-2xl">
                        <span>Total Due</span>
                        <span className="text-purple-600">${totalCost.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={handleBook}
                      className="w-full bg-gray-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-purple-600 transition-colors shadow-lg shadow-purple-900/20"
                    >
                      Confirm & Pay ${totalCost.toFixed(2)}
                    </motion.button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
