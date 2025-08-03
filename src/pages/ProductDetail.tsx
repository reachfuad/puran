import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, MapPin, ShoppingCart, Video, MessageCircle, CreditCard, ArrowLeft, Heart, Share2 } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock product data - in real app this would come from API
  const product = {
    id: 1,
    name: 'iPhone 13 Pro Max',
    price: 75000,
    originalPrice: 120000,
    images: [
      'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
      'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg',
      'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg',
      'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg'
    ],
    condition: 'চমৎকার',
    location: 'ঢাকা',
    seller: 'রহিম আহমেদ',
    rating: 4.9,
    reviews: 127,
    posted: '২ দিন আগে',
    description: 'এই iPhone 13 Pro Max সম্পূর্ণ নতুন অবস্থায় আছে। সব ফিচার কাজ করছে। কোন স্ক্র্যাচ নেই। বক্স সহ সবকিছু আছে।',
    features: [
      '256GB Storage',
      'A15 Bionic Chip',
      'Pro Camera System',
      'Ceramic Shield',
      '5G Capable'
    ],
    specifications: {
      'স্ক্রিন সাইজ': '6.7 inch',
      'র‍্যাম': '6GB',
      'স্টোরেজ': '256GB',
      'ক্যামেরা': '12MP Triple Camera',
      'ব্যাটারি': '4352mAh'
    }
  };

  const handleAddToCart = () => {
    // In real app, this would add to cart state/context
    alert(`${quantity} টি ${product.name} কার্টে যোগ করা হয়েছে!`);
  };

  const handleOrderNow = () => {
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-4 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          পিছনে যান
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="mb-6">
              <img
                src={product.images[selectedImage]}
                alt={product.name}
                className="w-full h-96 object-cover rounded-lg"
              />
            </div>
            
            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`border-2 rounded-lg overflow-hidden ${
                    selectedImage === index ? 'border-green-500' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <h1 className="text-3xl font-bold text-gray-900">{product.name}</h1>
              <div className="flex items-center space-x-2">
                <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                  <Heart className="w-6 h-6" />
                </button>
                <button className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-center space-x-4">
                <span className="text-3xl font-bold text-green-600">৳{product.price.toLocaleString()}</span>
                <span className="text-xl text-gray-500 line-through">৳{product.originalPrice.toLocaleString()}</span>
                <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                  {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% ছাড়
                </span>
              </div>
            </div>

            {/* Rating and Reviews */}
            <div className="flex items-center space-x-4 mb-6">
              <div className="flex items-center">
                <Star className="w-5 h-5 text-yellow-400 mr-1" />
                <span className="font-semibold">{product.rating}</span>
              </div>
              <span className="text-gray-600">({product.reviews} রিভিউ)</span>
              <div className="flex items-center text-gray-600">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{product.location}</span>
              </div>
            </div>

            {/* Condition and Seller */}
            <div className="flex items-center justify-between mb-6">
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                {product.condition}
              </span>
              <span className="text-gray-600">বিক্রেতা: {product.seller}</span>
            </div>

            {/* Quantity */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">পরিমাণ</label>
              <div className="flex items-center border border-gray-300 rounded-lg w-32">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  -
                </button>
                <span className="flex-1 text-center py-2 font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 mb-6">
              <button
                onClick={handleAddToCart}
                className="w-full flex items-center justify-center px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-all"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                কার্টে যোগ করুন
              </button>
              <button
                onClick={handleOrderNow}
                className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all"
              >
                <CreditCard className="w-5 h-5 mr-2" />
                এখনই অর্ডার করুন
              </button>
            </div>

            {/* Communication Buttons */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button className="flex items-center justify-center px-4 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all">
                <Video className="w-4 h-4 mr-2" />
                ভিডিও কল
              </button>
              <button className="flex items-center justify-center px-4 py-3 bg-purple-500 text-white font-semibold rounded-lg hover:bg-purple-600 transition-all">
                <MessageCircle className="w-4 h-4 mr-2" />
                চ্যাট করুন
              </button>
            </div>

            {/* Posted Date */}
            <div className="text-sm text-gray-500">
              পোস্ট করা হয়েছে: {product.posted}
            </div>
          </div>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-12">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">পণ্যের বিবরণ</h2>
          <p className="text-gray-700 mb-6 leading-relaxed">{product.description}</p>

          {/* Features */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">মূল বৈশিষ্ট্য</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Specifications */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">স্পেসিফিকেশন</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="flex justify-between py-2 border-b border-gray-100">
                  <span className="text-gray-600">{key}</span>
                  <span className="font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail; 