import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { listings } from '../constants';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Star, MapPin, Calendar, Phone, MessageSquare, ChevronLeft, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { toast } from 'sonner';

export const ListingDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const listing = listings.find(l => l.id === id) || listings[0];

  const handleBooking = () => {
    toast.success('Booking request sent to owner!');
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm">
              <img src={listing.image} className="w-full h-[400px] object-cover" />
              <div className="p-6 md:p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{listing.title[language]}</h1>
                    <div className="flex items-center text-gray-500">
                      <MapPin className="w-4 h-4 mr-1 text-green-600" />
                      {listing.location[language]}, Ethiopia
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <div className="flex items-center text-yellow-500 mb-1">
                      <Star className="w-5 h-5 fill-current" />
                      <span className="font-bold ml-1 text-lg">{listing.rating}</span>
                    </div>
                    <span className="text-gray-400 text-sm">({listing.reviews} reviews)</span>
                  </div>
                </div>

                <div className="border-t border-b border-gray-100 py-6 my-6 grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Type</p>
                    <p className="font-bold">{listing.type}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Fuel</p>
                    <p className="font-bold">Diesel</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Transmission</p>
                    <p className="font-bold">Manual</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-400 text-xs uppercase font-bold mb-1">Year</p>
                    <p className="font-bold">2022</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-4">Description</h3>
                  <p className="text-gray-600 leading-relaxed">
                    This {listing.title[language]} is in excellent condition and ready for your project or travel. 
                    Well maintained, fuel efficient, and comes with a full tank. 
                    Perfect for both urban and off-road conditions in {listing.location[language]}.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Booking */}
          <div className="lg:col-span-1">
            <Card className="sticky top-32 shadow-xl border-none">
              <CardContent className="p-6 space-y-6">
                <div>
                  <span className="text-3xl font-bold text-green-600">{formatCurrency(listing.price, language)}</span>
                  <span className="text-gray-500"> / day</span>
                </div>

                <div className="space-y-4">
                  <div className="p-3 border rounded-xl flex items-center justify-between cursor-pointer hover:border-green-300">
                    <div className="flex items-center">
                      <Calendar className="w-5 h-5 mr-3 text-green-600" />
                      <div>
                        <p className="text-xs text-gray-400 font-bold uppercase">Dates</p>
                        <p className="text-sm font-medium">Select dates</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Button onClick={handleBooking} className="w-full bg-green-600 hover:bg-green-700 h-12 text-lg font-bold rounded-xl">
                  {t('bookNow')}
                </Button>

                <div className="pt-4 border-t space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 rounded-full bg-gray-200 overflow-hidden">
                      <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Abreham" alt="Owner" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">Abreham T.</p>
                      <p className="text-xs text-gray-500">Owner since 2021</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="flex-1">
                      <Phone className="w-4 h-4 mr-2" />
                      Call
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Chat
                    </Button>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-xl flex items-start space-x-3">
                  <ShieldCheck className="w-5 h-5 text-green-600 mt-0.5" />
                  <p className="text-xs text-green-800">
                    EthioRent verified listing. Your payment is secure and protected until you pick up the vehicle.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};