import React from 'react';
import { Car, Construction, Truck, Zap, HardHat, Drill } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const CategorySection = () => {
  const { t } = useLanguage();

  const categories = [
    { name: t('cars'), icon: Car, count: 45, color: 'bg-blue-100 text-blue-600' },
    { name: t('excavator'), icon: HardHat, count: 12, color: 'bg-orange-100 text-orange-600' },
    { name: t('generator'), icon: Zap, count: 8, color: 'bg-yellow-100 text-yellow-600' },
    { name: t('pickup'), icon: Truck, count: 24, color: 'bg-green-100 text-green-600' },
    { name: t('bulldozer'), icon: Drill, count: 5, color: 'bg-red-100 text-red-600' },
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">{t('categories')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {categories.map((cat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center p-6 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className={`p-4 rounded-full ${cat.color} mb-4 group-hover:scale-110 transition-transform`}>
                <cat.icon className="w-6 h-6" />
              </div>
              <span className="font-bold text-gray-800">{cat.name}</span>
              <span className="text-xs text-gray-400 mt-1">{cat.count} Listings</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};