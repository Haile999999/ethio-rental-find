import React from 'react';
import { Star, MapPin, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { formatCurrency } from '../lib/utils';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Link } from 'react-router-dom';

interface ListingCardProps {
  listing: {
    id: string;
    title: { en: string; am: string };
    type: string;
    price: number;
    location: { en: string; am: string };
    image: string;
    rating: number;
    reviews: number;
  };
}

export const ListingCard: React.FC<ListingCardProps> = ({ listing }) => {
  const { language, t } = useLanguage();

  return (
    <Card className="overflow-hidden group hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <img
          src={listing.image}
          alt={listing.title[language]}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded-md text-xs font-bold text-green-700">
          {listing.type}
        </div>
      </div>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-gray-900 line-clamp-1">
            {listing.title[language]}
          </h3>
          <div className="flex items-center text-yellow-500">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-xs font-bold ml-1">{listing.rating}</span>
          </div>
        </div>
        <div className="flex items-center text-gray-500 text-sm mb-4">
          <MapPin className="w-4 h-4 mr-1" />
          {listing.location[language]}
        </div>
        <div className="flex items-baseline space-x-1">
          <span className="text-xl font-bold text-green-600">
            {formatCurrency(listing.price, language)}
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 gap-2">
        <Button asChild variant="outline" className="flex-1 text-xs">
          <Link to={`/listing/${listing.id}`}>{t('bookNow')}</Link>
        </Button>
        <Button className="flex-1 bg-green-600 hover:bg-green-700 text-xs">
          {t('contactOwner')}
        </Button>
      </CardFooter>
    </Card>
  );
};