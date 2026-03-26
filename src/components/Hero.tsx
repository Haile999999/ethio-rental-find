import React from 'react';
import { Search, MapPin, Calendar, Briefcase } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from './ui/button';

export const Hero = () => {
  const { t, language } = useLanguage();

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-green-50 to-yellow-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 tracking-tight mb-4">
            {t('title')}
          </h1>
          <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>

          <div className="max-w-4xl mx-auto bg-white p-4 md:p-6 rounded-2xl shadow-xl flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <div className="flex items-center space-x-2 border-b md:border-b-0 md:border-r border-gray-200 p-2">
                <MapPin className="text-green-600 w-5 h-5 flex-shrink-0" />
                <select className="w-full bg-transparent outline-none text-gray-700 font-medium">
                  <option>{t('location')}</option>
                  <option>{t('addisAbaba')}</option>
                  <option>{t('adama')}</option>
                  <option>{t('bahirDar')}</option>
                </select>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="flex items-center space-x-2 border-b md:border-b-0 md:border-r border-gray-200 p-2">
                <Briefcase className="text-green-600 w-5 h-5 flex-shrink-0" />
                <select className="w-full bg-transparent outline-none text-gray-700 font-medium">
                  <option>{t('type')}</option>
                  <option>{t('cars')}</option>
                  <option>{t('machines')}</option>
                </select>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="flex items-center space-x-2 p-2">
                <Calendar className="text-green-600 w-5 h-5 flex-shrink-0" />
                <select className="w-full bg-transparent outline-none text-gray-700 font-medium">
                  <option>{t('daily')}</option>
                  <option>{t('weekly')}</option>
                  <option>{t('monthly')}</option>
                </select>
              </div>
            </div>
            <Button className="w-full md:w-auto px-8 bg-green-600 hover:bg-green-700 h-12">
              <Search className="w-5 h-5 mr-2" />
              {t('search')}
            </Button>
          </div>
        </div>
      </div>
      
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-yellow-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-green-200/20 rounded-full blur-3xl"></div>
    </div>
  );
};