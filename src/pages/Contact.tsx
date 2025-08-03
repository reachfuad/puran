import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Facebook, Youtube, Instagram } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'ইমেইল',
      info: 'ornobo851@gmail.com',
      description: 'যেকোনো প্রশ্নের জন্য আমাদের ইমেইল করুন',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: Phone,
      title: 'ফোন',
      info: '০১৭৫৪৯৫৮০০৮',
      description: 'সরাসরি কথা বলতে আমাদের কল করুন',
      color: 'from-green-500 to-teal-600'
    },
    {
      icon: MapPin,
      title: 'ঠিকানা',
      info: 'ঢাকা, বাংলাদেশ',
      description: 'আমাদের অফিসে সরাসরি আসতে পারেন',
      color: 'from-red-500 to-pink-600'
    },
    {
      icon: Clock,
      title: 'সময়সূচি',
      info: 'সকাল ৯টা - রাত ৯টা',
      description: 'সপ্তাহের ৭ দিনই আমরা আছি',
      color: 'from-purple-500 to-indigo-600'
    }
  ];

  const faqs = [
    {
      question: 'কীভাবে পণ্য বিক্রি করব?',
      answer: 'আমাদের ওয়েবসাইটে একাউন্ট তৈরি করুন, তারপর "পণ্য বিক্রি করুন" পেজে গিয়ে আপনার পণ্যের তথ্য ও ছবি দিন।'
    },
    {
      question: 'পেমেন্ট কীভাবে করব?',
      answer: 'আমরা বিকাশ, নগদ, ব্যাংক কার্ড এবং ক্যাশ অন ডেলিভারি - সব ধরনের পেমেন্ট মেথড গ্রহণ করি।'
    },
    {
      question: 'ডেলিভারি কত সময় লাগে?',
      answer: 'ঢাকার ভিতরে ২-৩ দিন এবং ঢাকার বাইরে ৫-৭ দিন সময় লাগে। জরুরি ডেলিভারি সেবাও আছে।'
    },
    {
      question: 'রিটার্ন পলিসি কী?',
      answer: 'পণ্য পাওয়ার ৭ দিনের মধ্যে কোনো সমস্যা থাকলে রিটার্ন করতে পারবেন।'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            যোগাযোগ করুন
          </span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          আমাদের সাথে যোগাযোগ করুন। আমরা সর্বদা আপনার সেবায় প্রস্তুত।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Contact Info */}
        <div className="lg:col-span-1">
          <div className="space-y-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${info.color} rounded-full flex items-center justify-center mb-4`}>
                  <info.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{info.title}</h3>
                <p className="text-xl font-bold text-gray-900 mb-2">{info.info}</p>
                <p className="text-gray-600 text-sm">{info.description}</p>
              </div>
            ))}
          </div>

          {/* Social Media */}
          <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">সোশ্যাল মিডিয়া</h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white hover:bg-blue-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center text-white hover:bg-pink-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">আমাদের কাছে লিখুন</h2>
              <p className="text-gray-600">আপনার প্রশ্ন বা মতামত জানান, আমরা শীঘ্রই উত্তর দেব।</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    নাম *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="আপনার নাম লিখুন"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    ফোন নম্বর
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="০১XXXXXXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ইমেইল *
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  বিষয় *
                </label>
                <select
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">বিষয় নির্বাচন করুন</option>
                  <option value="general">সাধারণ প্রশ্ন</option>
                  <option value="technical">টেকনিক্যাল সমস্যা</option>
                  <option value="account">অ্যাকাউন্ট সংক্রান্ত</option>
                  <option value="payment">পেমেন্ট সমস্যা</option>
                  <option value="suggestion">পরামর্শ</option>
                  <option value="complaint">অভিযোগ</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  বার্তা *
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="আপনার বার্তা লিখুন..."
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full px-6 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all transform hover:scale-105 flex items-center justify-center"
              >
                <Send className="w-5 h-5 mr-2" />
                বার্তা পাঠান
              </button>
            </form>
          </div>

          {/* Quick Support */}
          <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-2xl p-8 mt-8 text-white">
            <div className="text-center">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MessageCircle className="w-8 h-8" />
              </div>
              <h3 className="text-2xl font-bold mb-4">দ্রুত সাহায্য চান?</h3>
              <p className="mb-6 opacity-90">
                তাৎক্ষণিক সাহায্যের জন্য আমাদের হটলাইনে কল করুন বা WhatsApp করুন
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="tel:01754958008"
                  className="px-6 py-3 bg-white text-green-600 font-semibold rounded-lg hover:bg-gray-100 transition-all"
                >
                  এখনই কল করুন
                </a>
                <a
                  href="https://wa.me/8801754958008"
                  className="px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all"
                >
                  WhatsApp করুন
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="mt-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">প্রায়শই জিজ্ঞাসিত প্রশ্ন</h2>
          <p className="text-lg text-gray-600">সাধারণ প্রশ্নগুলোর উত্তর এখানে দেখুন</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
              <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <p className="text-gray-600 mb-4">আপনার প্রশ্নের উত্তর খুঁজে পাননি?</p>
          <button className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
            আরো প্রশ্ন দেখুন
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;