import React, { useState } from 'react';
import { Upload, Camera, Video, MapPin, DollarSign, Tag, FileText, Star, Shield } from 'lucide-react';

const SellProduct = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedImages, setSelectedImages] = useState([]);
  const [productData, setProductData] = useState({
    title: '',
    category: '',
    condition: '',
    price: '',
    description: '',
    location: '',
    negotiable: false
  });

  const categories = [
    'মোবাইল ও ট্যাবলেট',
    'কম্পিউটার ও ল্যাপটপ',
    'গার্মেন্টস ও ফ্যাশন',
    'আসবাবপত্র',
    'বই ও স্টেশনারি',
    'খেলাধুলা ও ফিটনেস',
    'গাড়ি ও যন্ত্রাংশ',
    'ইলেকট্রনিক্স'
  ];

  const conditions = [
    { value: 'new', label: 'নতুন', desc: 'সম্পূর্ণ নতুন, অব্যবহৃত' },
    { value: 'excellent', label: 'চমৎকার', desc: 'খুবই ভাল অবস্থায়, সামান্য ব্যবহার' },
    { value: 'good', label: 'ভাল', desc: 'ভাল অবস্থায়, নিয়মিত ব্যবহৃত' },
    { value: 'fair', label: 'গ্রহণযোগ্য', desc: 'কিছু ক্ষতি আছে কিন্তু কাজ করে' }
  ];

  const handleInputChange = (field, value) => {
    setProductData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-blue-600">
            পণ্য বিক্রি করুন
          </span>
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          মাত্র কয়েক ধাপে আপনার পণ্য আপলোড করুন এবং হাজারো ক্রেতার কাছে পৌঁছে দিন
        </p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-center mb-12">
        <div className="flex items-center space-x-4">
          {[1, 2, 3].map((step) => (
            <div key={step} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  currentStep >= step
                    ? 'bg-gradient-to-r from-green-500 to-blue-600 text-white'
                    : 'bg-gray-200 text-gray-600'
                }`}
              >
                {step}
              </div>
              {step < 3 && (
                <div
                  className={`w-16 h-1 mx-2 ${
                    currentStep > step ? 'bg-gradient-to-r from-green-500 to-blue-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xl p-8">
        {/* Step 1: Basic Information */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">মৌলিক তথ্য</h2>
              <p className="text-gray-600">আপনার পণ্যের বিস্তারিত তথ্য দিন</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Product Title */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  পণ্যের নাম *
                </label>
                <input
                  type="text"
                  value={productData.title}
                  onChange={(e) => handleInputChange('title', e.target.value)}
                  placeholder="যেমন: iPhone 13 Pro Max - 256GB"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ক্যাটাগরি *
                </label>
                <select
                  value={productData.category}
                  onChange={(e) => handleInputChange('category', e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="">ক্যাটাগরি বেছে নিন</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Location */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  অবস্থান *
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={productData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    placeholder="যেমন: ঢাকা, গুলশান"
                    className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <MapPin className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
              </div>

              {/* Price */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  দাম (টাকা) *
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={productData.price}
                    onChange={(e) => handleInputChange('price', e.target.value)}
                    placeholder="৫০,০০০"
                    className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <DollarSign className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
                </div>
                <label className="flex items-center mt-2">
                  <input
                    type="checkbox"
                    checked={productData.negotiable}
                    onChange={(e) => handleInputChange('negotiable', e.target.checked)}
                    className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                  />
                  <span className="ml-2 text-sm text-gray-600">দাম নিয়ে আলোচনা করা যাবে</span>
                </label>
              </div>

              {/* Condition */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  পণ্যের অবস্থা *
                </label>
                <div className="space-y-2">
                  {conditions.map((condition) => (
                    <label key={condition.value} className="flex items-start">
                      <input
                        type="radio"
                        name="condition"
                        value={condition.value}
                        checked={productData.condition === condition.value}
                        onChange={(e) => handleInputChange('condition', e.target.value)}
                        className="w-4 h-4 text-green-600 mt-1 focus:ring-green-500"
                      />
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{condition.label}</div>
                        <div className="text-xs text-gray-500">{condition.desc}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                পণ্যের বর্ণনা *
              </label>
              <textarea
                value={productData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={4}
                placeholder="আপনার পণ্য সম্পর্কে বিস্তারিত লিখুন..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        )}

        {/* Step 2: Photos & Videos */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">ছবি ও ভিডিও</h2>
              <p className="text-gray-600">আপনার পণ্যের স্পষ্ট ছবি আপলোড করুন</p>
            </div>

            {/* Upload Area */}
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-green-500 transition-colors">
              <div className="space-y-4">
                <div className="flex justify-center space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">ছবি আপলোড করুন</h3>
                  <p className="text-gray-600 mb-4">সর্বোচ্চ ১০টি ছবি আপলোড করতে পারবেন</p>
                  <div className="flex justify-center space-x-4">
                    <button className="flex items-center px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all">
                      <Camera className="w-5 h-5 mr-2" />
                      ছবি নিন
                    </button>
                    <button className="flex items-center px-6 py-3 bg-white text-gray-700 font-semibold rounded-lg border-2 border-gray-200 hover:border-green-500 transition-all">
                      <Video className="w-5 h-5 mr-2" />
                      ভিডিও আপলোড
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-blue-50 rounded-xl p-6">
              <h4 className="font-semibold text-blue-900 mb-3 flex items-center">
                <Star className="w-5 h-5 mr-2" />
                ভাল ছবির জন্য টিপস
              </h4>
              <ul className="space-y-2 text-sm text-blue-800">
                <li>• ভাল আলোতে স্পষ্ট ছবি তুলুন</li>
                <li>• পণ্যের সব দিক থেকে ছবি নিন</li>
                <li>• কোনো ক্ষতি বা দাগ থাকলে সেটাও দেখান</li>
                <li>• ছবির আকার ৫ এমবির কম রাখুন</li>
              </ul>
            </div>
          </div>
        )}

        {/* Step 3: Review & Publish */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">পর্যালোচনা ও প্রকাশ</h2>
              <p className="text-gray-600">আপনার পণ্যের তথ্য চূড়ান্ত করুন</p>
            </div>

            {/* Product Preview */}
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">পণ্যের পূর্বরূপ</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-600">পণ্যের নাম:</span>
                    <div className="font-medium">{productData.title || 'নির্দিষ্ট করা হয়নি'}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">ক্যাটাগরি:</span>
                    <div className="font-medium">{productData.category || 'নির্দিষ্ট করা হয়নি'}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">দাম:</span>
                    <div className="font-medium text-green-600">
                      ৳{productData.price || '0'} {productData.negotiable && '(দর দাম চলবে)'}
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-600">অবস্থান:</span>
                    <div className="font-medium">{productData.location || 'নির্দিষ্ট করা হয়নি'}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">পণ্যের অবস্থা:</span>
                    <div className="font-medium">
                      {conditions.find(c => c.value === productData.condition)?.label || 'নির্দিষ্ট করা হয়নি'}
                    </div>
                  </div>
                </div>
              </div>
              {productData.description && (
                <div className="mt-4">
                  <span className="text-sm text-gray-600">বর্ণনা:</span>
                  <div className="mt-1 text-gray-800">{productData.description}</div>
                </div>
              )}
            </div>

            {/* Safety Tips */}
            <div className="bg-green-50 rounded-xl p-6">
              <h4 className="font-semibold text-green-900 mb-3 flex items-center">
                <Shield className="w-5 h-5 mr-2" />
                নিরাপত্তা নির্দেশনা
              </h4>
              <ul className="space-y-2 text-sm text-green-800">
                <li>• শুধুমাত্র সত্যিকারের পণ্যের তথ্য দিন</li>
                <li>• ক্রেতার সাথে দেখা করার সময় নিরাপদ স্থান বেছে নিন</li>
                <li>• পেমেন্ট পাওয়ার আগে পণ্য হস্তান্তর করবেন না</li>
                <li>• সন্দেহজনক যোগাযোগ এড়িয়ে চলুন</li>
              </ul>
            </div>

            {/* Publish Button */}
            <div className="text-center">
              <button className="px-12 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white font-bold text-lg rounded-xl hover:from-green-600 hover:to-blue-700 transition-all transform hover:scale-105 shadow-xl">
                পণ্য প্রকাশ করুন 🚀
              </button>
              <p className="text-sm text-gray-600 mt-3">
                প্রকাশের পর ২৪ ঘন্টার মধ্যে আপনার পণ্য অনুমোদিত হবে
              </p>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-12 pt-6 border-t border-gray-200">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              currentStep === 1
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            পূর্ববর্তী
          </button>

          {currentStep < 3 ? (
            <button
              onClick={nextStep}
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all"
            >
              পরবর্তী
            </button>
          ) : (
            <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all">
              সম্পূর্ণ করুন
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellProduct;