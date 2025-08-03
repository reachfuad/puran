import React, { useState } from 'react';
import { User, ShoppingBag, Heart, Bell, Settings, Package, TrendingUp, DollarSign, Star, Calendar } from 'lucide-react';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const userStats = [
    { label: 'বিক্রিত পণ্য', value: '২৪', icon: ShoppingBag, color: 'from-green-500 to-teal-600' },
    { label: 'আয়', value: '৮৫,০০০', icon: DollarSign, color: 'from-blue-500 to-indigo-600' },
    { label: 'পছন্দের তালিকা', value: '১২', icon: Heart, color: 'from-red-500 to-pink-600' },
    { label: 'রেটিং', value: '৪.৮', icon: Star, color: 'from-yellow-500 to-orange-600' }
  ];

  const recentProducts = [
    {
      id: 1,
      name: 'iPhone 12 Pro',
      price: '৬৫,০০০',
      image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
      status: 'বিক্রিত',
      views: 247,
      date: '১২ ডিসেম্বর'
    },
    {
      id: 2,
      name: 'MacBook Air',
      price: '৯৫,০০০',
      image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      status: 'সক্রিয়',
      views: 89,
      date: '১০ ডিসেম্বর'
    },
    {
      id: 3,
      name: 'Samsung Galaxy S22',
      price: '৪৮,০০০',
      image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
      status: 'বিক্রিত',
      views: 156,
      date: '৮ ডিসেম্বর'
    }
  ];

  const favoriteProducts = [
    {
      id: 1,
      name: 'Dell XPS 13',
      price: '৭২,০০০',
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
      seller: 'আহমেদ হাসান',
      location: 'ঢাকা'
    },
    {
      id: 2,
      name: 'Gaming Chair',
      price: '১৮,০০০',
      image: 'https://images.pexels.com/photos/4226122/pexels-photo-4226122.jpeg',
      seller: 'রহিমা খাতুন',
      location: 'চট্টগ্রাম'
    }
  ];

  const notifications = [
    {
      id: 1,
      message: 'আপনার iPhone 12 Pro এর জন্য একটি নতুন অফার এসেছে',
      time: '২ ঘন্টা আগে',
      type: 'offer'
    },
    {
      id: 2,
      message: 'MacBook Air পণ্যটি ১০০+ বার দেখা হয়েছে',
      time: '৫ ঘন্টা আগে',
      type: 'view'
    },
    {
      id: 3,
      message: 'নতুন পেমেন্ট পদ্ধতি যুক্ত হয়েছে',
      time: '১ দিন আগে',
      type: 'update'
    }
  ];

  const menuItems = [
    { id: 'overview', label: 'ওভারভিউ', icon: TrendingUp },
    { id: 'products', label: 'আমার পণ্য', icon: Package },
    { id: 'favorites', label: 'পছন্দের তালিকা', icon: Heart },
    { id: 'notifications', label: 'নোটিফিকেশন', icon: Bell },
    { id: 'profile', label: 'প্রোফাইল', icon: User },
    { id: 'settings', label: 'সেটিংস', icon: Settings }
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-8">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {userStats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
                      <p className="text-2xl font-bold text-gray-900">
                        {stat.label === 'আয়' ? '৳' : ''}{stat.value}
                      </p>
                    </div>
                    <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-full flex items-center justify-center`}>
                      <stat.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">সাম্প্রতিক কার্যকলাপ</h3>
              <div className="space-y-4">
                {recentProducts.slice(0, 3).map((product) => (
                  <div key={product.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{product.name}</p>
                      <p className="text-sm text-gray-600">৳{product.price} - {product.views} বার দেখা হয়েছে</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      product.status === 'বিক্রিত' 
                        ? 'bg-green-100 text-green-700' 
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {product.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'products':
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">আমার পণ্যসমূহ</h3>
              <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all">
                নতুন পণ্য যোগ করুন
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentProducts.map((product) => (
                <div
                  key={product.id}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-4">
                    <h4 className="font-medium text-gray-900 mb-2">{product.name}</h4>
                    <p className="text-lg font-bold text-green-600 mb-2">৳{product.price}</p>
                    <div className="flex justify-between items-center text-sm text-gray-600">
                      <span>{product.views} ভিউ</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        product.status === 'বিক্রিত' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {product.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'favorites':
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">পছন্দের পণ্য</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {favoriteProducts.map((product) => (
                <div
                  key={product.id}
                  className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-all"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-4">
                    <h4 className="font-medium text-gray-900 mb-2">{product.name}</h4>
                    <p className="text-lg font-bold text-green-600 mb-1">৳{product.price}</p>
                    <p className="text-sm text-gray-600 mb-1">বিক্রেতা: {product.seller}</p>
                    <p className="text-sm text-gray-600">📍 {product.location}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">নোটিফিকেশন</h3>
            <div className="space-y-4">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className="flex items-start space-x-4 p-4 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  <div className={`w-3 h-3 rounded-full mt-2 ${
                    notification.type === 'offer' ? 'bg-green-500' :
                    notification.type === 'view' ? 'bg-blue-500' : 'bg-gray-500'
                  }`}></div>
                  <div className="flex-1">
                    <p className="text-gray-900">{notification.message}</p>
                    <p className="text-sm text-gray-600 mt-1">{notification.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'profile':
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">প্রোফাইল তথ্য</h3>
            <div className="space-y-6">
              <div className="flex items-center space-x-6">
                <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xl font-semibold text-gray-900">মোহাম্মদ রহিম</h4>
                  <p className="text-gray-600">ornobo851@gmail.com</p>
                  <p className="text-gray-600">০১৭৫৪৯৫৮০০৮</p>
                </div>
                <button className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                  সম্পাদনা করুন
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">নাম</label>
                  <input
                    type="text"
                    value="মোহাম্মদ রহিম"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ফোন</label>
                  <input
                    type="tel"
                    value="০১৭৫৪৯৫৮০০৮"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">ইমেইল</label>
                  <input
                    type="email"
                    value="ornobo851@gmail.com"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">ঠিকানা</label>
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="আপনার ঠিকানা লিখুন..."
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-6">সেটিংস</h3>
            <div className="space-y-6">
              <div className="border-b border-gray-200 pb-4">
                <h4 className="font-medium text-gray-900 mb-3">নোটিফিকেশন সেটিংস</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                    <span className="ml-3 text-gray-700">নতুন অফারের নোটিফিকেশন</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                    <span className="ml-3 text-gray-700">পেমেন্ট আপডেট</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" />
                    <span className="ml-3 text-gray-700">মার্কেটিং ইমেইল</span>
                  </label>
                </div>
              </div>
              
              <div className="border-b border-gray-200 pb-4">
                <h4 className="font-medium text-gray-900 mb-3">গোপনীয়তা</h4>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                    <span className="ml-3 text-gray-700">প্রোফাইল অন্যদের কাছে দৃশ্যমান</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" className="w-4 h-4 text-blue-600 rounded" defaultChecked />
                    <span className="ml-3 text-gray-700">ফোন নম্বর দেখানো হবে</span>
                  </label>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-gray-900 mb-3">অ্যাকাউন্ট</h4>
                <div className="space-y-3">
                  <button className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                    পাসওয়ার্ড পরিবর্তন করুন
                  </button>
                  <button className="w-full text-left px-4 py-3 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg transition-colors">
                    অ্যাকাউন্ট মুছে ফেলুন
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">ড্যাশবোর্ড</h1>
        <p className="text-gray-600">আপনার অ্যাকাউন্ট ও কার্যকলাপ পরিচালনা করুন</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            <div className="flex items-center space-x-4 mb-6 pb-6 border-b border-gray-200">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">মোহাম্মদ রহিম</h3>
                <p className="text-sm text-gray-600">যাচাইকৃত সদস্য</p>
              </div>
            </div>

            <nav className="space-y-2">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    activeTab === item.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;