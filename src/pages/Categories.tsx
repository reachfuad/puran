import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp } from 'lucide-react';

const Categories = () => {
  const categories = [
    {
      name: 'মোবাইল ও ট্যাবলেট',
      icon: '📱',
      count: '২,৫৪২',
      trending: true,
      subcategories: ['Android ফোন', 'iPhone', 'ট্যাবলেট', 'স্মার্টওয়াচ'],
      image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
      color: 'from-blue-500 to-purple-600'
    },
    {
      name: 'কম্পিউটার ও ল্যাপটপ',
      icon: '💻',
      count: '১,৮৭৫',
      trending: true,
      subcategories: ['ল্যাপটপ', 'ডেস্কটপ', 'গ্রাফিক্স কার্ড', 'মনিটর'],
      image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      color: 'from-green-500 to-teal-600'
    },
    {
      name: 'গার্মেন্টস ও ফ্যাশন',
      icon: '👕',
      count: '৩,২১৬',
      trending: false,
      subcategories: ['পুরুষের পোশাক', 'মহিলাদের পোশাক', 'জুতা', 'ব্যাগ'],
      image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg',
      color: 'from-pink-500 to-red-600'
    },
    {
      name: 'আসবাবপত্র',
      icon: '🪑',
      count: '১,৪৩৯',
      trending: false,
      subcategories: ['চেয়ার', 'টেবিল', 'বিছানা', 'সোফা'],
      image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      name: 'বই ও স্টেশনারি',
      icon: '📚',
      count: '৪,৬৮৭',
      trending: true,
      subcategories: ['একাডেমিক বই', 'উপন্যাস', 'কমিকস', 'স্টেশনারি'],
      image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg',
      color: 'from-indigo-500 to-blue-600'
    },
    {
      name: 'খেলাধুলা ও ফিটনেস',
      icon: '⚽',
      count: '৯৮৭',
      trending: false,
      subcategories: ['ফুটবল', 'ক্রিকেট', 'জিম সরঞ্জাম', 'সাইকেল'],
      image: 'https://images.pexels.com/photos/863988/pexels-photo-863988.jpeg',
      color: 'from-emerald-500 to-green-600'
    },
    {
      name: 'গাড়ি ও যন্ত্রাংশ',
      icon: '🚗',
      count: '৬৫৪',
      trending: true,
      subcategories: ['গাড়ি', 'বাইক', 'যন্ত্রাংশ', 'অ্যাক্সেসরিজ'],
      image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg',
      color: 'from-red-500 to-pink-600'
    },
    {
      name: 'ইলেকট্রনিক্স',
      icon: '🔌',
      count: '২,১০৮',
      trending: true,
      subcategories: ['টিভি', 'ফ্রিজ', 'এসি', 'ওয়াশিং মেশিন'],
      image: 'https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg',
      color: 'from-violet-500 to-purple-600'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">সব ক্যাটাগরি</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          আপনার পছন্দের পণ্যের ক্যাটাগরি বেছে নিন এবং সহজেই খুঁজে নিন আপনার প্রয়োজনীয় জিনিস
        </p>
      </div>

      {/* Trending Categories Banner */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-8 mb-12 text-white">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center mb-4">
              <TrendingUp className="w-6 h-6 mr-2" />
              <h2 className="text-2xl font-bold">ট্রেন্ডিং ক্যাটাগরি</h2>
            </div>
            <p className="text-green-50 mb-6">
              এই মাসের সবচেয়ে জনপ্রিয় ক্যাটাগরিসমূহ দেখুন
            </p>
            <div className="flex flex-wrap gap-3">
              {categories.filter(cat => cat.trending).map((cat, index) => (
                <span
                  key={index}
                  className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium"
                >
                  {cat.icon} {cat.name}
                </span>
              ))}
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="w-32 h-32 bg-white/10 rounded-full flex items-center justify-center">
              <span className="text-6xl">🔥</span>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {categories.map((category, index) => (
          <Link
            key={index}
            to="/products"
            className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2"
          >
            {/* Category Image */}
            <div className="relative h-48 overflow-hidden">
              <img
                src={category.image}
                alt={category.name}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80`}></div>
              
              {/* Trending Badge */}
              {category.trending && (
                <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  ট্রেন্ডিং
                </div>
              )}
              
              {/* Icon */}
              <div className="absolute top-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <span className="text-2xl">{category.icon}</span>
              </div>
            </div>

            {/* Category Info */}
            <div className="p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  {category.name}
                </h3>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-green-600 group-hover:translate-x-1 transition-all" />
              </div>
              
              <div className="text-sm text-gray-600 mb-4">
                <span className="font-semibold text-green-600">{category.count}</span> টি পণ্য
              </div>

              {/* Subcategories */}
              <div className="space-y-1">
                {category.subcategories.slice(0, 3).map((sub, subIndex) => (
                  <div key={subIndex} className="text-xs text-gray-500 flex items-center">
                    <div className="w-1 h-1 bg-gray-400 rounded-full mr-2"></div>
                    {sub}
                  </div>
                ))}
                {category.subcategories.length > 3 && (
                  <div className="text-xs text-green-600 font-medium">
                    +{category.subcategories.length - 3} আরো
                  </div>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="mt-16 bg-gray-50 rounded-2xl p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">পরিসংখ্যান</h2>
          <p className="text-gray-600">আমাদের প্ল্যাটফর্মের সর্বশেষ তথ্য</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">১৮,০০০+</div>
            <div className="text-sm text-gray-600">মোট পণ্য</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">৮</div>
            <div className="text-sm text-gray-600">ক্যাটাগরি</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">৫,০০০+</div>
            <div className="text-sm text-gray-600">সক্রিয় বিক্রেতা</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">৯৮%</div>
            <div className="text-sm text-gray-600">সন্তুষ্ট ক্রেতা</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;