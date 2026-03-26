import React from 'react';
import { Hero } from '../components/Hero';
import { CategorySection } from '../components/CategorySection';
import { ListingCard } from '../components/ListingCard';
import { listings } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const HomePage = () => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen">
      <Hero />
      <CategorySection />
      
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{t('featured')}</h2>
              <p className="text-gray-500">Hand-picked rentals for your needs</p>
            </div>
            <Button asChild variant="ghost" className="text-green-600 hover:text-green-700 font-bold">
              <Link to="/listings">
                {t('all')} <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {listings.slice(0, 4).map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-green-600 rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-white max-w-xl text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {language === 'en' ? 'List your vehicle and start earning today!' : 'ተሽከርካሪዎን ወይም ማሽንዎን ያስመዝግቡ እና ገቢ ማግኘት ይጀምሩ!'}
              </h2>
              <p className="text-green-50 text-lg opacity-90">
                Join thousands of owners across Ethiopia who are growing their rental business with us.
              </p>
            </div>
            <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 font-bold text-lg px-10 py-8 rounded-2xl shadow-xl hover:scale-105 transition-transform">
              {t('addListing')}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};