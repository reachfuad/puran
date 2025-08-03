import React, { useState } from 'react';
import { Search, Filter, Grid, List, Star, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const AllProducts = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('newest');

  const products = [
    {
      id: 1,
      name: 'iPhone 13 Pro Max',
      price: '৭৫,০০০',
      originalPrice: '১,২০,০০০',
      image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
      condition: 'চমৎকার',
      location: 'ঢাকা',
      seller: 'রহিম আহমেদ',
      rating: 4.9,
      posted: '২ দিন আগে'
    },
    {
      id: 2,
      name: 'MacBook Pro M2',
      price: '১,৫০,০০০',
      originalPrice: '২,২০,০০০',
      image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      condition: 'ভাল',
      location: 'চট্টগ্রাম',
      seller: 'সারা খান',
      rating: 4.8,
      posted: '১ দিন আগে'
    },
    {
      id: 3,
      name: 'Samsung Galaxy S23',
      price: '৫৫,০০০',
      originalPrice: '৮৫,০০০',
      image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
      condition: 'চমৎকার',
      location: 'সিলেট',
      seller: 'করিম হাসান',
      rating: 4.7,
      posted: '৩ দিন আগে'
    },
    {
      id: 4,
      name: 'Dell Inspiron 15',
      price: '৪৫,০০০',
      originalPrice: '৬৮,০০০',
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
      condition: 'ভাল',
      location: 'ঢাকা',
      seller: 'ফাতিমা বেগম',
      rating: 4.6,
      posted: '৪ দিন আগে'
    },
    {
      id: 5,
      name: 'iPad Air',
      price: '৬২,০০০',
      originalPrice: '৮৫,০০০',
      image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
      condition: 'চমৎকার',
      location: 'রাজশাহী',
      seller: 'নাসির উদ্দিন',
      rating: 4.8,
      posted: '১ সপ্তাহ আগে'
    },
    {
      id: 6,
      name: 'Gaming Chair',
      price: '১৮,০০০',
      originalPrice: '২৮,০০০',
      image: 'https://images.pexels.com/photos/4226122/pexels-photo-4226122.jpeg',
      condition: 'ভাল',
      location: 'খুলনা',
      seller: 'তানভীর রহমান',
      rating: 4.5,
      posted: '৫ দিন আগে'
    }
  ];

  const categories = ['সব', 'মোবাইল', 'ল্যাপটপ', 'ট্যাবলেট', 'আসবাবপত্র', 'গার্মেন্টস'];
  const conditions = ['সব', 'নতুন', 'চমৎকার', 'ভাল', 'গ্রহণযোগ্য'];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">সব পণ্য</h1>
        <p className="text-lg text-gray-600">আমাদের সব পণ্য এক জায়গায়</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Search */}
          <div className="relative">
            <input
              type="text"
              placeholder="পণ্য খুঁজুন..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent pr-10"
            />
            <Search className="absolute right-3 top-2.5 w-5 h-5 text-gray-400" />
          </div>

          {/* Category */}
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
            {categories.map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          {/* Condition */}
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent">
            {conditions.map((condition) => (
              <option key={condition} value={condition}>{condition}</option>
            ))}
          </select>

          {/* Sort */}
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            <option value="newest">নতুন আগে</option>
            <option value="price-low">কম দাম আগে</option>
            <option value="price-high">বেশি দাম আগে</option>
            <option value="rating">রেটিং অনুযায়ী</option>
          </select>
        </div>
      </div>

      {/* View Toggle & Results */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-gray-600">
          <span className="font-semibold text-gray-900">{products.length}</span> টি পণ্য পাওয়া গেছে
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-green-100 text-green-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-green-100 text-green-600' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Products Grid */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                  {product.condition}
                </div>
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs text-gray-600">
                  {product.posted}
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xl font-bold text-green-600">৳{product.price}</span>
                  <span className="text-sm text-gray-500 line-through">৳{product.originalPrice}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600 mb-3">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>{product.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span>{product.rating}</span>
                  </div>
                </div>
                <div className="text-sm text-gray-600 mb-3">
                  বিক্রেতা: {product.seller}
                </div>
                <Link 
                  to={`/product/${product.id}`}
                  className="w-full px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all text-center block"
                >
                  বিস্তারিত দেখুন
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Products List */
        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
            >
              <div className="flex items-center space-x-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">{product.condition}</span>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 mr-1" />
                          <span>{product.location}</span>
                        </div>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-400 mr-1" />
                          <span>{product.rating}</span>
                        </div>
                        <span>{product.posted}</span>
                      </div>
                      <div className="text-sm text-gray-600">
                        বিক্রেতা: {product.seller}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600 mb-1">৳{product.price}</div>
                      <div className="text-sm text-gray-500 line-through">৳{product.originalPrice}</div>
                      <Link 
                        to={`/product/${product.id}`}
                        className="mt-3 px-6 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all inline-block"
                      >
                        বিস্তারিত দেখুন
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="px-8 py-3 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-200 hover:border-green-500 hover:text-green-600 transition-all">
          আরো পণ্য দেখুন
        </button>
      </div>
    </div>
  );
};

export default AllProducts;