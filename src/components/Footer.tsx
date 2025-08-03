import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Mail, Phone, MapPin, Facebook, Youtube, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-lg flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">Puran</span>
            </Link>
            <p className="text-gray-300 text-sm">
              পুরাতন জিনিসের নতুন জীবন! আপনার ব্যবহৃত পণ্য বিক্রি করুন এবং অন্যদের প্রয়োজন মেটান।
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">দ্রুত লিংক</h3>
            <ul className="space-y-2">
              <li><Link to="/products" className="text-gray-300 hover:text-white transition-colors">সব পণ্য</Link></li>
              <li><Link to="/categories" className="text-gray-300 hover:text-white transition-colors">ক্যাটাগরি</Link></li>
              <li><Link to="/sell" className="text-gray-300 hover:text-white transition-colors">পণ্য বিক্রি করুন</Link></li>
              <li><Link to="/offers" className="text-gray-300 hover:text-white transition-colors">অফার</Link></li>
              <li><Link to="/blog" className="text-gray-300 hover:text-white transition-colors">টিপস</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">সাপোর্ট</h3>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-300 hover:text-white transition-colors">যোগাযোগ</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-white transition-colors">আমাদের সম্পর্কে</Link></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">সাহায্য কেন্দ্র</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">নিরাপত্তা নীতি</a></li>
              <li><a href="#" className="text-gray-300 hover:text-white transition-colors">শর্তাবলী</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">যোগাযোগের তথ্য</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-green-500" />
                <a href="mailto:ornobo851@gmail.com" className="text-gray-300 hover:text-white transition-colors">
                  ornobo851@gmail.com
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-green-500" />
                <a href="tel:01754958008" className="text-gray-300 hover:text-white transition-colors">
                  ০১৭৫৪৯৫৮০০৮
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-green-500" />
                <span className="text-gray-300">ঢাকা, বাংলাদেশ</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; ২০২৫ Puran. সব অধিকার সংরক্ষিত।</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;