import React from 'react';
import { Calendar, User, Eye, ThumbsUp, Share2, BookOpen, Shield, TrendingUp } from 'lucide-react';

const Blog = () => {
  const featuredPost = {
    id: 1,
    title: 'নিরাপদে অনলাইনে পণ্য কেনাবেচার ১০টি গুরুত্বপূর্ণ টিপস',
    excerpt: 'অনলাইন মার্কেটপ্লেসে নিরাপদভাবে কেনাবেচা করার জন্য এই টিপসগুলো মেনে চলুন এবং প্রতারণা থেকে নিজেকে রক্ষা করুন।',
    image: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg',
    author: 'পুরান টিম',
    date: '১৫ ডিসেম্বর, ২০২৪',
    readTime: '৫ মিনিট',
    views: '২,৫৪৩',
    likes: '১৮৭'
  };

  const blogPosts = [
    {
      id: 2,
      title: 'পুরানো মোবাইল বিক্রি করার আগে যা যা করবেন',
      excerpt: 'আপনার পুরানো স্মার্টফোন বিক্রি করার আগে এই গুরুত্বপূর্ণ বিষয়গুলো মাথায় রাখুন।',
      image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
      category: 'মোবাইল',
      author: 'রহিম আহমেদ',
      date: '১২ ডিসেম্বর, ২০২৪',
      readTime: '৩ মিনিট',
      views: '১,৮৯৭',
      trending: true
    },
    {
      id: 3,
      title: 'ল্যাপটপ কেনার সময় যে বিষয়গুলো দেখবেন',
      excerpt: 'সেকেন্ড হ্যান্ড ল্যাপটপ কেনার সময় কি কি বিষয় খেয়াল রাখতে হবে তার বিস্তারিত গাইড।',
      image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      category: 'ল্যাপটপ',
      author: 'ফাতিমা খান',
      date: '১০ ডিসেম্বর, ২০২৪',
      readTime: '৭ মিনিট',
      views: '১,২৩৪',
      trending: false
    },
    {
      id: 4,
      title: 'অনলাইনে পেমেন্ট করার নিরাপদ উপায়',
      excerpt: 'বিকাশ, নগদ, কার্ড - কোন পেমেন্ট মেথড কখন ব্যবহার করবেন এবং কিভাবে নিরাপদ থাকবেন।',
      image: 'https://images.pexels.com/photos/4386433/pexels-photo-4386433.jpeg',
      category: 'পেমেন্ট',
      author: 'নাসির উদ্দিন',
      date: '৮ ডিসেম্বর, ২০২৪',
      readTime: '৪ মিনিট',
      views: '৩,১২১',
      trending: true
    },
    {
      id: 5,
      title: 'পণ্যের ছবি তোলার সেরা টেকনিক',
      excerpt: 'আপনার পণ্যের আকর্ষণীয় ছবি তুলে আরো দ্রুত বিক্রি করার টিপস।',
      image: 'https://images.pexels.com/photos/1144176/pexels-photo-1144176.jpeg',
      category: 'ফটোগ্রাফি',
      author: 'সারা বেগম',
      date: '৫ ডিসেম্বর, ২০২৪',
      readTime: '৬ মিনিট',
      views: '১,৬৭৮',
      trending: false
    },
    {
      id: 6,
      title: 'গার্মেন্টস পণ্য কেনার গাইডলাইন',
      excerpt: 'অনলাইনে কাপড় কেনার সময় সাইজ, কোয়ালিটি ও রিটার্ন পলিসি নিয়ে বিস্তারিত।',
      image: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg',
      category: 'ফ্যাশন',
      author: 'তানিয়া রহমান',
      date: '৩ ডিসেম্বর, ২০২৪',
      readTime: '৫ মিনিট',
      views: '৯৮৭',
      trending: false
    }
  ];

  const categories = [
    { name: 'সব', count: '২৫', active: true },
    { name: 'মোবাইল', count: '৮' },
    { name: 'ল্যাপটপ', count: '৬' },
    { name: 'পেমেন্ট', count: '৪' },
    { name: 'ফটোগ্রাফি', count: '৩' },
    { name: 'ফ্যাশন', count: '৪' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            ব্লগ ও টিপস
          </span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          কেনাবেচার সেরা টিপস, নিরাপত্তা গাইড এবং দরকারি পরামর্শ
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <BookOpen className="w-5 h-5 mr-2 text-blue-600" />
              ক্যাটাগরি
            </h3>
            <div className="space-y-2">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    category.active
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span>{category.name}</span>
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-8 p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white">
              <h4 className="font-semibold mb-2">নিউজলেটার</h4>
              <p className="text-sm mb-3 opacity-90">নতুন টিপস পেতে সাবস্ক্রাইব করুন</p>
              <input
                type="email"
                placeholder="আপনার ইমেইল"
                className="w-full px-3 py-2 rounded text-gray-900 text-sm mb-2"
              />
              <button className="w-full px-3 py-2 bg-white text-blue-600 rounded text-sm font-medium hover:bg-gray-100 transition-colors">
                সাবস্ক্রাইব
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Featured Post */}
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
            <div className="relative h-64 md:h-80">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                ফিচারড
              </div>
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <h2 className="text-2xl md:text-3xl font-bold mb-3 leading-tight">
                  {featuredPost.title}
                </h2>
                <p className="text-gray-200 mb-4 line-clamp-2">
                  {featuredPost.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <User className="w-4 h-4 mr-1" />
                      {featuredPost.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      {featuredPost.date}
                    </div>
                  </div>
                  <button className="px-6 py-2 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
                    পড়ুন
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Blog Posts Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2"
              >
                <div className="relative">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-blue-500 text-white px-2 py-1 rounded text-xs font-semibold">
                    {post.category}
                  </div>
                  {post.trending && (
                    <div className="absolute top-4 right-4 bg-red-500 text-white p-1 rounded-full">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                  )}
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 hover:text-blue-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        {post.author}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-3 h-3 mr-1" />
                        {post.date}
                      </div>
                    </div>
                    <div className="text-blue-600 font-medium">
                      {post.readTime}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <div className="flex items-center">
                        <Eye className="w-3 h-3 mr-1" />
                        {post.views}
                      </div>
                      <button className="flex items-center hover:text-blue-600 transition-colors">
                        <ThumbsUp className="w-3 h-3 mr-1" />
                        পছন্দ
                      </button>
                      <button className="flex items-center hover:text-blue-600 transition-colors">
                        <Share2 className="w-3 h-3 mr-1" />
                        শেয়ার
                      </button>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                      বিস্তারিত →
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
              আরো পোস্ট দেখুন
            </button>
          </div>
        </div>
      </div>

      {/* Security Tips Banner */}
      <div className="mt-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-8 text-white">
        <div className="text-center max-w-3xl mx-auto">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-3xl font-bold mb-4">নিরাপত্তা আমাদের অগ্রাধিকার</h2>
          <p className="text-xl opacity-90 mb-6">
            আমাদের সিকিওরিটি গাইড পড়ুন এবং নিরাপদে কেনাবেচা করুন। 
            আপনার সুরক্ষাই আমাদের প্রথম লক্ষ্য।
          </p>
          <button className="px-8 py-3 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-all">
            সিকিওরিটি গাইড পড়ুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default Blog;