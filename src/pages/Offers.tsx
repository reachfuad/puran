import React from 'react';
import { Clock, Star, Tag, Zap, Gift, TrendingUp } from 'lucide-react';

const Offers = () => {
  const flashDeals = [
    {
      id: 1,
      name: 'iPhone 12 Pro',
      originalPrice: '৮৫,০০০',
      salePrice: '৬৫,০০০',
      discount: '২৪%',
      image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
      timeLeft: '২৩:৪৫:১২',
      stock: 3,
      sold: 15
    },
    {
      id: 2,
      name: 'MacBook Air M1',
      originalPrice: '১,২০,০০০',
      salePrice: '৯৫,০০০',
      discount: '২১%',
      image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      timeLeft: '১৮:২৩:৪৫',
      stock: 2,
      sold: 8
    },
    {
      id: 3,
      name: 'Samsung Galaxy S22',
      originalPrice: '৬৫,০০০',
      salePrice: '৪৮,০০০',
      discount: '২৬%',
      image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
      timeLeft: '১২:১৫:৩০',
      stock: 5,
      sold: 12
    }
  ];

  const weeklyDeals = [
    {
      id: 1,
      title: 'মোবাইল মেগা সেল',
      subtitle: 'সব ব্র্যান্ডের মোবাইলে ৩০% পর্যন্ত ছাড়',
      image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
      validTill: '৩১ ডিসেম্বর পর্যন্ত',
      color: 'from-blue-500 to-purple-600'
    },
    {
      id: 2,
      title: 'ল্যাপটপ বোনাস অফার',
      subtitle: 'প্রতি ল্যাপটপের সাথে ফ্রি মাউস ও ব্যাগ',
      image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      validTill: '১৫ জানুয়ারি পর্যন্ত',
      color: 'from-green-500 to-teal-600'
    },
    {
      id: 3,
      title: 'ফ্যাশন ফেস্টিভ্যাল',
      subtitle: 'গার্মেন্টস পণ্যে বিশেষ ছাড় ও অফার',
      image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg',
      validTill: '২৮ ডিসেম্বর পর্যন্ত',
      color: 'from-pink-500 to-red-600'
    }
  ];

  const couponCodes = [
    {
      code: 'PURAN50',
      discount: '৫০ টাকা ছাড়',
      minPurchase: '৫০০ টাকা',
      validTill: '৩১ ডিসেম্বর',
      type: 'primary'
    },
    {
      code: 'MOBILE20',
      discount: '২০% ছাড়',
      minPurchase: '২,০০০ টাকা',
      validTill: '১৫ জানুয়ারি',
      type: 'success'
    },
    {
      code: 'LAPTOP100',
      discount: '১০০ টাকা ছাড়',
      minPurchase: '৫,০০০ টাকা',
      validTill: '২৮ ডিসেম্বর',
      type: 'warning'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-pink-600">
            অফার ও ডিল
          </span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          সীমিত সময়ের জন্য বিশেষ ছাড় ও অফার। এখনই কিনে নিন আপনার পছন্দের পণ্য!
        </p>
      </div>

      {/* Flash Deals */}
      <section className="mb-16">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-600 rounded-full flex items-center justify-center mr-4">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">ফ্ল্যাশ ডিল</h2>
              <p className="text-gray-600">সীমিত সময়ের জন্য বিশেষ ছাড়</p>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-gray-600">শেষ হবে</div>
            <div className="text-2xl font-bold text-red-600">২৩:৪৫:১২</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {flashDeals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className="relative">
                <img
                  src={deal.image}
                  alt={deal.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  -{deal.discount}
                </div>
                <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-xs">
                  <Clock className="w-3 h-3 inline mr-1" />
                  {deal.timeLeft}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{deal.name}</h3>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-2xl font-bold text-red-600">৳{deal.salePrice}</span>
                    <span className="text-sm text-gray-500 line-through ml-2">৳{deal.originalPrice}</span>
                  </div>
                </div>
                
                {/* Progress Bar */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm text-gray-600 mb-1">
                    <span>বিক্রি: {deal.sold}</span>
                    <span>স্টক: {deal.stock}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-red-500 to-pink-600 h-2 rounded-full"
                      style={{ width: `${(deal.sold / (deal.sold + deal.stock)) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <button className="w-full px-4 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold rounded-lg hover:from-red-600 hover:to-pink-700 transition-all">
                  এখনই কিনুন
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Weekly Deals */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mr-4">
            <Gift className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">সাপ্তাহিক ডিল</h2>
            <p className="text-gray-600">এই সপ্তাহের বিশেষ অফারসমূহ</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {weeklyDeals.map((deal) => (
            <div
              key={deal.id}
              className="group relative bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${deal.color} opacity-80`}></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <h3 className="text-xl font-bold mb-2">{deal.title}</h3>
                  <p className="text-sm opacity-90">{deal.subtitle}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">বৈধ: {deal.validTill}</span>
                  <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-teal-700 transition-all">
                    দেখুন
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coupon Codes */}
      <section className="mb-16">
        <div className="flex items-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-full flex items-center justify-center mr-4">
            <Tag className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">কুপন কোড</h2>
            <p className="text-gray-600">বিশেষ ছাড়ের জন্য এই কোডগুলো ব্যবহার করুন</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {couponCodes.map((coupon, index) => (
            <div
              key={index}
              className={`relative bg-white rounded-xl shadow-lg p-6 border-l-4 ${
                coupon.type === 'primary' ? 'border-blue-500' :
                coupon.type === 'success' ? 'border-green-500' : 'border-yellow-500'
              } hover:shadow-xl transition-all`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`text-2xl font-bold ${
                  coupon.type === 'primary' ? 'text-blue-600' :
                  coupon.type === 'success' ? 'text-green-600' : 'text-yellow-600'
                }`}>
                  {coupon.code}
                </div>
                <button className="text-xs text-gray-500 hover:text-gray-700 border border-gray-300 px-2 py-1 rounded">
                  কপি
                </button>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>ছাড়:</span>
                  <span className="font-semibold text-green-600">{coupon.discount}</span>
                </div>
                <div className="flex justify-between">
                  <span>ন্যূনতম:</span>
                  <span className="font-medium">{coupon.minPurchase}</span>
                </div>
                <div className="flex justify-between">
                  <span>বৈধতা:</span>
                  <span className="font-medium">{coupon.validTill}</span>
                </div>
              </div>

              <button className={`w-full mt-4 px-4 py-2 text-white font-semibold rounded-lg transition-all ${
                coupon.type === 'primary' ? 'bg-blue-500 hover:bg-blue-600' :
                coupon.type === 'success' ? 'bg-green-500 hover:bg-green-600' : 'bg-yellow-500 hover:bg-yellow-600'
              }`}>
                ব্যবহার করুন
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Banner */}
      <section className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded-2xl p-12 text-center text-white">
        <div className="max-w-3xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
              <TrendingUp className="w-10 h-10" />
            </div>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            আরো বেশি সাশ্রয় করুন! 💰
          </h2>
          <p className="text-xl mb-8 opacity-90">
            নিয়মিত আপডেট পেতে আমাদের নিউজলেটার সাবস্ক্রাইব করুন এবং প্রথমেই জেনে নিন সব অফারের খবর!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <input
              type="email"
              placeholder="আপনার ইমেইল লিখুন..."
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="px-8 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-all">
              সাবস্ক্রাইব
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Offers;