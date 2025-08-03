import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Truck, CreditCard, Video, Upload, Users } from 'lucide-react';

const Home = () => {
  const featuredProducts = [
    {
      id: 1,
      name: 'iPhone 12 Pro',
      price: '৫৫,০০০',
      originalPrice: '৬৫,০০০',
      image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
      condition: 'চমৎকার',
      location: 'ঢাকা'
    },
    {
      id: 2,
      name: 'MacBook Air M1',
      price: '৮৫,০০০',
      originalPrice: '১,০৫,০০০',
      image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      condition: 'ভাল',
      location: 'চট্টগ্রাম'
    },
    {
      id: 3,
      name: 'Samsung Galaxy S21',
      price: '৪২,০০০',
      originalPrice: '৫৫,০০০',
      image: 'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
      condition: 'চমৎকার',
      location: 'সিলেট'
    },
    {
      id: 4,
      name: 'Dell XPS 13',
      price: '৬৮,০০০',
      originalPrice: '৮৫,০০০',
      image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg',
      condition: 'ভাল',
      location: 'ঢাকা'
    }
  ];

  const categories = [
    { name: 'মোবাইল', icon: '📱', count: '২৫০+', color: 'from-blue-500 to-purple-600' },
    { name: 'ল্যাপটপ', icon: '💻', count: '১৮০+', color: 'from-green-500 to-teal-600' },
    { name: 'গার্মেন্টস', icon: '👕', count: '৩২০+', color: 'from-pink-500 to-red-600' },
    { name: 'আসবাবপত্র', icon: '🪑', count: '১৫০+', color: 'from-yellow-500 to-orange-600' },
    { name: 'বই', icon: '📚', count: '৪০০+', color: 'from-indigo-500 to-blue-600' },
    { name: 'অন্যান্য', icon: '🎁', count: '৫০০+', color: 'from-purple-500 to-pink-600' }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-blue-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
                    Puran
                  </span>
                  <br />
                  পুরাতন জিনিসের
                  <br />
                  নতুন জীবন! 🚀
                </h1>
                <p className="text-xl text-gray-600 mt-6">
                  আপনার পুরান জিনিস বিক্রি করুন, নতুন কারো প্রয়োজন মেটান! 
                  নিরাপদ ও সহজ লেনদেনের নিশ্চয়তা।
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/sell"
                  className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-xl hover:from-green-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-xl"
                >
                  <Upload className="w-5 h-5 mr-2" />
                  পণ্য বিক্রি করুন
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center px-8 py-4 bg-white text-gray-700 font-semibold rounded-xl border-2 border-gray-200 hover:border-green-500 transition-all transform hover:scale-105"
                >
                  পণ্য দেখুন
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">১০,০০০+</div>
                  <div className="text-sm text-gray-600">পণ্য বিক্রি</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">৫,০০০+</div>
                  <div className="text-sm text-gray-600">সন্তুষ্ট গ্রাহক</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">১০০%</div>
                  <div className="text-sm text-gray-600">নিরাপদ</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg"
                  alt="Online Shopping"
                  className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-20 animate-pulse"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">কেন Puran বেছে নেবেন?</h2>
          <p className="text-lg text-gray-600">আমাদের বিশেষ সুবিধাসমূহ</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: Shield, title: '১০০% নিরাপদ', desc: 'সম্পূর্ণ নিরাপদ লেনদেন' },
            { icon: Video, title: 'ভিডিও কল', desc: 'ক্রেতার সাথে সরাসরি কথা বলুন' },
            { icon: CreditCard, title: 'সব পেমেন্ট', desc: 'বিকাশ, নগদ, কার্ড, ক্যাশ' },
            { icon: Truck, title: 'দ্রুত ডেলিভারি', desc: 'দ্রুত ও বিশ্বস্ত ডেলিভারি' }
          ].map((feature, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">জনপ্রিয় ক্যাটাগরি</h2>
          <p className="text-lg text-gray-600">আপনার পছন্দের ক্যাটাগরি বেছে নিন</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              to="/categories"
              className="group p-6 bg-white rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <span className="text-2xl">{category.icon}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 text-center mb-1">{category.name}</h3>
              <p className="text-sm text-gray-600 text-center">{category.count}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">ফিচারড পণ্য</h2>
            <p className="text-lg text-gray-600">সেরা ডিলসমূহ</p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all"
          >
            সব দেখুন
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product) => (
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
                <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors">
                  <Star className="w-4 h-4 text-gray-400" />
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl font-bold text-green-600">৳{product.price}</span>
                  <span className="text-sm text-gray-500 line-through">৳{product.originalPrice}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>📍 {product.location}</span>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 text-yellow-400 mr-1" />
                    <span>৪.৮</span>
                  </div>
                </div>
                <button className="w-full mt-4 px-4 py-2 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all">
                  বিস্তারিত দেখুন
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-500 to-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              আজই শুরু করুন আপনার পণ্য বিক্রি! 🎉
            </h2>
            <p className="text-xl text-green-50 mb-8 max-w-3xl mx-auto">
              শুধু ছবি বা ভিডিও আপলোড করুন, প্রোডাক্টের কন্ডিশন বাছুন, আর ক্রেতাদের কাছে পৌঁছে দিন!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/sell"
                className="inline-flex items-center px-8 py-4 bg-white text-green-600 font-semibold rounded-xl hover:bg-gray-50 transition-all transform hover:scale-105 shadow-xl"
              >
                <Upload className="w-5 h-5 mr-2" />
                পণ্য আপলোড করুন
              </Link>
              <Link
                to="/register"
                className="inline-flex items-center px-8 py-4 bg-transparent text-white font-semibold rounded-xl border-2 border-white hover:bg-white hover:text-green-600 transition-all"
              >
                <Users className="w-5 h-5 mr-2" />
                রেজিস্ট্রেশন করুন
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;