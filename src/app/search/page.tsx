'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { mockProviders, Category } from '@/data/mockData';
import Image from 'next/image';
import Link from 'next/link';
import BookingModal from '@/components/BookingModal';
import { motion, AnimatePresence } from 'framer-motion';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') as Category | null;
  const providerIdParam = searchParams.get('provider');

  const defaultCategory = initialCategory && ['Electrician', 'Gym Trainer', 'Photographer', 'Tutor'].includes(initialCategory)
    ? initialCategory
    : 'All';

  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>(defaultCategory);
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(providerIdParam);

  const filteredProviders = selectedCategory === 'All'
    ? mockProviders
    : mockProviders.filter(p => p.category === selectedCategory);

  const categories = ['All', 'Electrician', 'Gym Trainer', 'Photographer', 'Tutor'];

  const selectedProvider = mockProviders.find(p => p.id === selectedProviderId);

  const closeBookingModal = () => {
    setSelectedProviderId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm py-4 px-6 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-blue-600">LocalMarket</Link>
        <nav>
          <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">Home</Link>
        </nav>
      </header>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 py-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filter */}
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full md:w-64 flex-shrink-0"
        >
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-8">
            <h2 className="text-xl font-bold mb-4 text-gray-900">Filter by Category</h2>
            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as Category | 'All')}
                  className={`block w-full text-left px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                    selectedCategory === cat
                      ? 'bg-blue-50 text-blue-700 shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </motion.aside>

        {/* Listings */}
        <section className="flex-grow">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold mb-8 text-gray-900"
          >
            {selectedCategory === 'All' ? 'All Providers' : `${selectedCategory}s`} Nearby
          </motion.h1>

          <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <AnimatePresence>
              {filteredProviders.map((provider) => (
                <motion.div
                  key={provider.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-xl overflow-hidden flex flex-col sm:flex-row border border-gray-100 transition-shadow duration-300"
                >
                  <div className="relative h-48 sm:h-auto sm:w-48 flex-shrink-0 group overflow-hidden">
                    <Image
                      src={provider.imageUrl}
                      alt={provider.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                      unoptimized
                    />
                    {provider.featured && (
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur text-purple-600 text-xs font-bold px-3 py-1.5 rounded-full shadow-md">
                        Featured
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <div className="text-sm text-blue-600 font-bold uppercase tracking-wider">{provider.category}</div>
                      <div className="flex items-center text-yellow-500 font-bold text-sm">
                        ★ {provider.rating.toFixed(1)} <span className="text-gray-400 font-normal ml-1">({provider.reviewsCount})</span>
                      </div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{provider.name}</h3>
                    <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed">{provider.bio}</p>

                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="text-gray-500 text-sm block mb-1 flex items-center">
                          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          {provider.location}
                        </span>
                        <span className="font-extrabold text-gray-900 text-lg">${provider.pricePerHour}<span className="text-sm text-gray-400 font-normal">/hr</span></span>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedProviderId(provider.id)}
                        className="bg-gray-900 text-white px-6 py-2.5 rounded-xl font-medium hover:bg-purple-600 transition-colors duration-300 shadow-md"
                      >
                        Book Now
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {filteredProviders.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-16 text-center bg-white rounded-2xl shadow-sm border border-gray-100"
              >
                <p className="text-xl text-gray-500 font-medium">No providers found for this category.</p>
              </motion.div>
            )}
          </motion.div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center mt-auto">
        <p>© {new Date().getFullYear()} Local Service Marketplace. All rights reserved.</p>
      </footer>

      {selectedProvider && (
        <BookingModal
          provider={selectedProvider}
          isOpen={true}
          onClose={closeBookingModal}
        />
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-xl text-gray-600">Loading...</div>}>
      <SearchContent />
    </Suspense>
  );
}
