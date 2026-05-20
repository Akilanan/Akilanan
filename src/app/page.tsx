import Link from 'next/link';
import { mockProviders } from '@/data/mockData';
import Image from 'next/image';

export default function Home() {
  const featuredProviders = mockProviders.filter((p) => p.featured);
  const categories = ['Electrician', 'Gym Trainer', 'Photographer', 'Tutor'];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <header className="bg-blue-600 text-white py-20 px-4 text-center">
        <h1 className="text-5xl font-bold mb-4">Find Local Services Near You</h1>
        <p className="text-xl mb-8 text-blue-100">Connect with the best electricians, trainers, photographers, and tutors in your area.</p>
        <Link
          href="/search"
          className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition shadow-lg inline-block"
        >
          Explore Services
        </Link>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-12">
        {/* Categories Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category}
                href={`/search?category=${encodeURIComponent(category)}`}
                className="bg-white rounded-xl shadow-md p-6 text-center hover:shadow-xl transition flex flex-col items-center border border-gray-100"
              >
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4 text-2xl font-bold">
                  {category.charAt(0)}
                </div>
                <h3 className="font-semibold text-gray-800">{category}</h3>
              </Link>
            ))}
          </div>
        </section>

        {/* Featured Listings Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Featured Listings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProviders.map((provider) => (
              <div key={provider.id} className="bg-white rounded-xl shadow-md overflow-hidden flex flex-col border border-gray-100">
                <div className="relative h-48 w-full">
                  <Image
                    src={provider.imageUrl}
                    alt={provider.name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                  <div className="absolute top-2 right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full flex items-center shadow">
                    ★ {provider.rating.toFixed(1)}
                  </div>
                </div>
                <div className="p-5 flex-grow flex flex-col">
                  <div className="text-sm text-blue-600 font-semibold mb-1">{provider.category}</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{provider.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{provider.bio}</p>

                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-gray-500 text-sm flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {provider.location}
                    </span>
                    <span className="font-bold text-gray-900">${provider.pricePerHour}/hr</span>
                  </div>
                </div>
                <div className="p-4 border-t border-gray-100 bg-gray-50">
                  <Link
                    href={`/search?provider=${provider.id}`}
                    className="block w-full text-center bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition"
                  >
                    View & Book
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center">
        <p>© {new Date().getFullYear()} Local Service Marketplace. All rights reserved.</p>
      </footer>
    </div>
  );
}
