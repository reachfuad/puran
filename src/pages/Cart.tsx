import React, { useState } from 'react';
import { Minus, Plus, ShoppingCart, Video, MessageCircle, CreditCard, Trash2, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'iPhone 13 Pro Max',
      price: 75000,
      originalPrice: 120000,
      image: 'https://images.pexels.com/photos/1275229/pexels-photo-1275229.jpeg',
      condition: 'চমৎকার',
      location: 'ঢাকা',
      seller: 'রহিম আহমেদ',
      rating: 4.9,
      quantity: 1
    },
    {
      id: 2,
      name: 'MacBook Pro M2',
      price: 150000,
      originalPrice: 220000,
      image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg',
      condition: 'ভাল',
      location: 'চট্টগ্রাম',
      seller: 'সারা খান',
      rating: 4.8,
      quantity: 1
    }
  ]);

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalSavings = cartItems.reduce((sum, item) => sum + ((item.originalPrice - item.price) * item.quantity), 0);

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
        <h1 className="text-3xl font-bold text-gray-900 mb-2">আপনার কার্ট</h1>
        <p className="text-lg text-gray-600">আপনার নির্বাচিত পণ্যগুলি দেখুন এবং অর্ডার করুন</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
              <ShoppingCart className="w-6 h-6 mr-2 text-green-600" />
              কার্ট আইটেম ({cartItems.length})
            </h2>

            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">আপনার কার্ট খালি</h3>
                <p className="text-gray-500 mb-6">কিছু পণ্য যোগ করুন আপনার কার্টে</p>
                <button
                  onClick={() => navigate('/products')}
                  className="px-6 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all"
                >
                  পণ্য দেখুন
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {cartItems.map((item) => (
                  <div key={item.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                    <div className="flex items-start space-x-4">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.name}</h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-3">
                          <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full">{item.condition}</span>
                          <span>{item.location}</span>
                          <span>বিক্রেতা: {item.seller}</span>
                        </div>
                        
                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4">
                            <span className="text-sm font-medium text-gray-700">পরিমাণ:</span>
                            <div className="flex items-center border border-gray-300 rounded-lg">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="px-3 py-1 hover:bg-gray-100 transition-colors"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="px-4 py-1 border-x border-gray-300 font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="px-3 py-1 hover:bg-gray-100 transition-colors"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-xl font-bold text-green-600">৳{item.price * item.quantity}</div>
                            <div className="text-sm text-gray-500 line-through">৳{item.originalPrice * item.quantity}</div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center space-x-3 mt-4">
                          <button className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors">
                            <ShoppingCart className="w-4 h-4 mr-2" />
                            কার্টে যোগ করুন
                          </button>
                          <button className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
                            <Video className="w-4 h-4 mr-2" />
                            ভিডিও কল
                          </button>
                          <button className="flex items-center px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            চ্যাট করুন
                          </button>
                          <button className="flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors">
                            <CreditCard className="w-4 h-4 mr-2" />
                            অর্ডার করুন
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="flex items-center px-3 py-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">অর্ডার সারসংক্ষেপ</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>মোট আইটেম:</span>
                <span>{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>মূল্য:</span>
                <span>৳{totalPrice.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>সঞ্চয়:</span>
                <span>-৳{totalSavings.toLocaleString()}</span>
              </div>
              <div className="border-t border-gray-200 pt-4">
                <div className="flex justify-between text-xl font-bold text-gray-900">
                  <span>মোট:</span>
                  <span>৳{totalPrice.toLocaleString()}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-3 mb-6">
              <button className="w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-green-500 to-blue-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-blue-700 transition-all">
                <CreditCard className="w-5 h-5 mr-2" />
                এখনই অর্ডার করুন
              </button>
              <button className="w-full flex items-center justify-center px-4 py-3 bg-purple-500 text-white font-semibold rounded-lg hover:bg-purple-600 transition-all">
                <MessageCircle className="w-5 h-5 mr-2" />
                বিক্রেতার সাথে চ্যাট করুন
              </button>
              <button className="w-full flex items-center justify-center px-4 py-3 bg-blue-500 text-white font-semibold rounded-lg hover:bg-blue-600 transition-all">
                <Video className="w-5 h-5 mr-2" />
                ভিডিও কল করুন
              </button>
            </div>

            {/* Additional Info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">ডেলিভারি তথ্য</h3>
              <p className="text-sm text-gray-600 mb-2">• বিনামূল্যে হোম ডেলিভারি</p>
              <p className="text-sm text-gray-600 mb-2">• ৩-৫ কর্মদিবসে ডেলিভারি</p>
              <p className="text-sm text-gray-600">• ৭ দিনের রিটার্ন পলিসি</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart; 