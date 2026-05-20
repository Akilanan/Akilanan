'use client';

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { mockProviders, Category } from '@/data/mockData';
import Image from 'next/image';
import Link from 'next/link';
import BookingModal from '@/components/BookingModal';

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
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-md p-6 sticky top-8 border border-gray-100">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Filter by Category</h2>
            <div className="space-y-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as Category | 'All')}
                  className={`block w-full text-left px-4 py-2 rounded-lg transition ${
                    selectedCategory === cat
                      ? 'bg-blue-100 text-blue-700 font-semibold'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Listings */}
        <section className="flex-grow">
          <h1 className="text-3xl font-bold mb-6 text-gray-800">
            {selectedCategory === 'All' ? 'All Providers' : `${selectedCategory}s`} Nearby
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredProviders.map((provider) => (
              <div key={provider.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col sm:flex-row border border-gray-100">
                <div className="relative h-48 sm:h-auto sm:w-48 flex-shrink-0">
                  <Image
                    src={provider.imageUrl}
                    alt={provider.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  {provider.featured && (
                    <div className="absolute top-2 left-2 bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded shadow">
                      Featured
                    </div>
                  )}
                </div>
                <div className="p-5 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-1">
                    <div className="text-sm text-blue-600 font-semibold">{provider.category}</div>
                    <div className="flex items-center text-yellow-500 font-bold text-sm">
                      ★ {provider.rating.toFixed(1)} <span className="text-gray-400 font-normal ml-1">({provider.reviewsCount})</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{provider.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{provider.bio}</p>

                  <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-gray-500 text-sm block mb-1">{provider.location}</span>
                      <span className="font-bold text-gray-900">${provider.pricePerHour}/hr</span>
                    </div>
                    <button
                      onClick={() => setSelectedProviderId(provider.id)}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition"
                    >
                      Book Now
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {filteredProviders.length === 0 && (
              <div className="col-span-full py-12 text-center bg-white rounded-xl shadow-md border border-gray-100">
                <p className="text-xl text-gray-500">No providers found for this category.</p>
              </div>
            )}
          </div>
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
