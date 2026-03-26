import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { listings } from '../constants';
import { ListingCard } from '../components/ListingCard';
import { Filter, Search } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

export const ListingsPage = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = React.useState('');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <h1 className="text-3xl font-bold text-gray-900">{t('all')} {t('featured')}</h1>
          
          <div className="flex w-full md:w-auto gap-4">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input 
                className="pl-10" 
                placeholder={t('search') + "..."} 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Button variant="outline">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {listings.map((listing) => (
            <ListingCard key={listing.id} listing={listing} />
          ))}
          {/* Repeat for visual volume */}
          {listings.map((listing) => (
            <ListingCard key={`repeat-${listing.id}`} listing={{...listing, id: `repeat-${listing.id}`}} />
          ))}
        </div>
      </div>
    </div>
  );
};