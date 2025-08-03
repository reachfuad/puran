import React from 'react';
import { Users, Target, Heart, Award, Zap, Shield, Globe, TrendingUp } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: 'মোহাম্মদ রহিম',
      role: 'সিইও ও প্রতিষ্ঠাতা',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
      description: 'টেক উদ্যোক্তা, ১০+ বছরের অভিজ্ঞতা'
    },
    {
      name: 'ফাতিমা খান',
      role: 'প্রোডাক্ট ম্যানেজার',
      image: 'https://images.pexels.com/photos/3785079/pexels-photo-3785079.jpeg',
      description: 'UX/UI ডিজাইন ও প্রোডাক্ট স্ট্র্যাটেজি বিশেষজ্ঞ'
    },
    {
      name: 'আহমেদ হাসান',
      role: 'টেক লিড',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg',
      description: 'ফুল স্ট্যাক ডেভেলপার ও সিস্টেম আর্কিটেক্ট'
    },
    {
      name: 'নাসরিন আক্তার',
      role: 'মার্কেটিং হেড',
      image: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg',
      description: 'ডিজিটাল মার্কেটিং ও ব্র্যান্ড কমিউনিকেশন'
    }
  ];

  const values = [
    {
      icon: Heart,
      title: 'গ্রাহক সেবা',
      description: 'আমাদের গ্রাহকরাই আমাদের সম্পদ। তাদের সন্তুষ্টিই আমাদের সাফল্য।',
      color: 'from-red-500 to-pink-600'
    },
    {
      icon: Shield,
      title: 'নিরাপত্তা',
      description: 'প্রতিটি লেনদেনে ১০০% নিরাপত্তা নিশ্চিত করাই আমাদের প্রতিশ্রুতি।',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: Zap,
      title: 'দ্রুততা',
      description: 'দ্রুত ও সহজ প্রক্রিয়ায় আপনার পণ্য কিনুন বা বিক্রি করুন।',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: Globe,
      title: 'স্বচ্ছতা',
      description: 'সব তথ্য স্পষ্ট ও স্বচ্ছভাবে উপস্থাপন করি, কোনো লুকানো খরচ নেই।',
      color: 'from-blue-500 to-indigo-600'
    }
  ];

  const stats = [
    { label: 'সন্তুষ্ট গ্রাহক', value: '৫০,০০০+', icon: Users },
    { label: 'পণ্য বিক্রি', value: '২,০০,০০০+', icon: TrendingUp },
    { label: 'সক্রিয় বিক্রেতা', value: '১৫,০০০+', icon: Award },
    { label: 'মাসিক ভিজিটর', value: '১০ লাখ+', icon: Globe }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          আমাদের সম্পর্কে
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600 font-semibold">
            Puran
          </span> হলো বাংলাদেশের সবচেয়ে বিশ্বস্ত অনলাইন মার্কেটপ্লেস যেখানে আপনি আপনার 
          ব্যবহৃত পণ্য সহজেই বিক্রি করতে এবং কিনতে পারেন।
        </p>
        <div className="relative max-w-4xl mx-auto">
          <img
            src="https://images.pexels.com/photos/3184460/pexels-photo-3184460.jpeg"
            alt="Team Working"
            className="w-full h-64 md:h-96 object-cover rounded-2xl shadow-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-2xl"></div>
        </div>
      </div>

      {/* Mission & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <div className="bg-gradient-to-br from-green-50 to-blue-50 rounded-2xl p-8">
          <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center mb-6">
            <Target className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">আমাদের লক্ষ্য</h2>
          <p className="text-gray-700 leading-relaxed">
            পুরাতন জিনিসের নতুন জীবন দেওয়া এবং একটি টেকসই ভবিষ্যৎ গড়ে তোলা। 
            আমরা চাই প্রতিটি ব্যবহৃত পণ্য যেন নতুন কারো কাজে আসে, যাতে পরিবেশ 
            রক্ষা পায় এবং অর্থনৈতিক সাশ্রয় হয়।
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center mb-6">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">আমাদের দৃষ্টিভঙ্গি</h2>
          <p className="text-gray-700 leading-relaxed">
            বাংলাদেশের প্রতিটি মানুষের কাছে পৌঁছে যাওয়া এবং একটি বিশ্বস্ত, 
            নিরাপদ অনলাইন কেনাবেচার প্ল্যাটফর্ম হয়ে ওঠা। আমাদের স্বপ্ন হলো 
            একটি ডিজিটাল বাংলাদেশ গড়ে তোলা যেখানে সবাই উপকৃত হবে।
          </p>
        </div>
      </div>

      {/* Values */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">আমাদের মূল্যবোধ</h2>
          <p className="text-lg text-gray-600">যে নীতিমালা আমাদের পথ দেখায়</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 text-center hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${value.color} rounded-full flex items-center justify-center mx-auto mb-4`}>
                <value.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats */}
      <div className="bg-gradient-to-r from-green-500 to-blue-600 rounded-2xl p-12 mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">আমাদের অর্জন</h2>
          <p className="text-green-50 text-lg">সংখ্যায় আমাদের সাফল্যের গল্প</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-green-50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Team */}
      <div className="mb-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">আমাদের টিম</h2>
          <p className="text-lg text-gray-600">যারা Puran কে এগিয়ে নিয়ে যাচ্ছেন</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:-translate-y-2"
            >
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Story */}
      <div className="bg-gray-50 rounded-2xl p-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">আমাদের গল্প</h2>
            <p className="text-lg text-gray-600">কীভাবে শুরু হলো Puran এর যাত্রা</p>
          </div>

          <div className="space-y-6 text-gray-700 leading-relaxed">
            <p>
              ২০২৩ সালে, আমাদের প্রতিষ্ঠাতা মোহাম্মদ রহিম লক্ষ্য করলেন যে অনেক মানুষের কাছে 
              ভাল অবস্থায় থাকা পুরানো জিনিস আছে যা তারা ব্যবহার করেন না, আবার অনেকেই 
              কম দামে সেই জিনিসগুলো কিনতে আগ্রহী।
            </p>
            
            <p>
              এই সমস্যার সমাধানে তিনি ফাতিমা খান ও আহমেদ হাসানের সাথে মিলে গড়ে তুলেন 
              <span className="font-semibold text-green-600"> Puran</span> - একটি বিশ্বস্ত 
              অনলাইন মার্কেটপ্লেস যেখানে মানুষ নিরাপদে তাদের ব্যবহৃত পণ্য বিক্রি ও কিনতে পারে।
            </p>

            <p>
              আজ আমরা গর্বিত যে হাজার হাজার মানুষ আমাদের প্ল্যাটফর্মের মাধ্যমে উপকৃত হয়েছেন। 
              আমাদের লক্ষ্য হলো বাংলাদেশের প্রতিটি জেলায় পৌঁছে যাওয়া এবং একটি পরিবেশবান্ধব, 
              টেকসই অর্থনীতি গড়ে তোলা।
            </p>
          </div>

          <div className="text-center mt-8">
            <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all">
              আমাদের সাথে যোগ দিন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;