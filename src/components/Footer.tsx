import React from 'react';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center space-x-2 mb-6">
              <span className="font-bold text-2xl tracking-tight text-white">
                Ethio<span className="text-yellow-500">Rent</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed mb-6">
              The leading marketplace for car and machine rentals in Ethiopia. 
              Connecting owners and renters safely and easily.
            </p>
            <div className="flex space-x-4">
              <Globe className="w-5 h-5 hover:text-white transition-colors cursor-pointer" />
            </div>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">{t('categories')}</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('cars')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('machines')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('sedan')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('suv')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">{t('aboutUs')}</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">{t('terms')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('privacy')}</a></li>
              <li><a href="#" className="hover:text-white transition-colors">{t('contact')}</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-6">{t('contact')}</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-3 text-green-500" />
                +251 911 000 000
              </li>
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-3 text-green-500" />
                info@ethiorent.com
              </li>
              <li className="flex items-center">
                <MapPin className="w-4 h-4 mr-3 text-green-500" />
                Addis Ababa, Ethiopia
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>© 2024 EthioRent. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">English</a>
            <a href="#" className="hover:text-white transition-colors">አማርኛ</a>
          </div>
        </div>
      </div>
    </footer>
  );
};