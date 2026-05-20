'use client';

import Link from 'next/link';
import { mockProviders } from '@/data/mockData';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Hero3D from '@/components/Hero3D';
import { Zap, Dumbbell, Camera, BookOpen } from 'lucide-react';

export default function Home() {
  const featuredProviders = mockProviders.filter((p) => p.featured);

  const categoryIcons: Record<string, React.ReactNode> = {
    'Electrician': <Zap className="w-8 h-8" />,
    'Gym Trainer': <Dumbbell className="w-8 h-8" />,
    'Photographer': <Camera className="w-8 h-8" />,
    'Tutor': <BookOpen className="w-8 h-8" />
  };

  const categories = ['Electrician', 'Gym Trainer', 'Photographer', 'Tutor'];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      {/* Hero Section with 3D Background */}
      <header className="relative bg-gray-900 text-white min-h-[70vh] flex items-center justify-center overflow-hidden">
        {/* 3D Canvas Background */}
        <Hero3D />

        {/* Overlay to ensure text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900/80 via-gray-900/50 to-gray-900/90 z-0"></div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Elevate Your Life with Local Experts
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl mb-10 text-gray-300 font-light"
          >
            Connect seamlessly with top-rated electricians, trainers, photographers, and tutors in your area.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, type: "spring" }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link
              href="/search"
              className="bg-white text-gray-900 px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-[0_0_40px_rgba(255,255,255,0.3)] inline-block"
            >
              Explore Services
            </Link>
          </motion.div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-20">
        {/* Categories Section */}
        <section className="mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Browse by Category</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8"
          >
            {categories.map((category) => (
              <motion.div key={category} variants={itemVariants}>
                <Link
                  href={`/search?category=${encodeURIComponent(category)}`}
                  className="group bg-white rounded-2xl shadow-sm hover:shadow-xl p-8 text-center flex flex-col items-center border border-gray-100 transition-all duration-300 transform hover:-translate-y-2 relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative z-10 w-20 h-20 bg-white shadow-md text-blue-600 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    {categoryIcons[category]}
                  </div>
                  <h3 className="font-bold text-xl text-gray-800 relative z-10">{category}</h3>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Featured Listings Section */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Experts</h2>
            <div className="w-24 h-1 bg-purple-600 mx-auto rounded-full"></div>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {featuredProviders.map((provider) => (
              <motion.div
                key={provider.id}
                variants={itemVariants}
                whileHover={{ y: -10 }}
                className="bg-white rounded-2xl shadow-sm hover:shadow-2xl overflow-hidden flex flex-col border border-gray-100 transition-shadow duration-300"
              >
                <div className="relative h-56 w-full overflow-hidden group">
                  <Image
                    src={provider.imageUrl}
                    alt={provider.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    unoptimized
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur text-yellow-600 text-sm font-bold px-3 py-1.5 rounded-full flex items-center shadow-lg">
                    ★ {provider.rating.toFixed(1)}
                  </div>
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <div className="text-sm text-purple-600 font-bold mb-2 uppercase tracking-wider">{provider.category}</div>
                  <h3 className="text-xl font-extrabold text-gray-900 mb-2">{provider.name}</h3>
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2 leading-relaxed">{provider.bio}</p>

                  <div className="mt-auto flex items-center justify-between pb-4 border-b border-gray-100">
                    <span className="text-gray-500 text-sm flex items-center font-medium">
                      <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {provider.location}
                    </span>
                    <span className="font-extrabold text-gray-900 text-lg">${provider.pricePerHour}<span className="text-sm text-gray-400 font-normal">/hr</span></span>
                  </div>
                </div>
                <div className="p-4 bg-gray-50">
                  <Link
                    href={`/search?provider=${provider.id}`}
                    className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-purple-600 transition-colors duration-300"
                  >
                    View Profile
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </section>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-12 text-center border-t border-gray-800">
        <p className="text-lg">© {new Date().getFullYear()} Local Service Marketplace. All rights reserved.</p>
      </footer>
    </div>
  );
}
