import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { listings } from '../constants';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Plus, LayoutDashboard, Car, Calendar, DollarSign, Settings, LogOut, Star } from 'lucide-react';
import { formatCurrency } from '../lib/utils';

export const DashboardPage = () => {
  const { t, language } = useLanguage();

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-gray-100 flex-col">
        <div className="p-6">
          <span className="font-bold text-xl text-green-700">Owner Dashboard</span>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-xl bg-green-50 text-green-700 font-bold">
            <LayoutDashboard className="w-5 h-5" />
            <span>Overview</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50">
            <Car className="w-5 h-5" />
            <span>My Listings</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50">
            <Calendar className="w-5 h-5" />
            <span>{t('bookings')}</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-50">
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </a>
        </nav>
        <div className="p-4 border-t">
          <Button variant="ghost" className="w-full justify-start text-red-600">
            <LogOut className="w-5 h-5 mr-3" />
            {t('logout')}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 overflow-y-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome Back, Abreham!</h1>
            <p className="text-gray-500">Here's what's happening with your rentals</p>
          </div>
          <Button className="bg-green-600 hover:bg-green-700 shadow-lg">
            <Plus className="w-5 h-5 mr-2" />
            {t('addListing')}
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          <Card>
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                <DollarSign className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-900">ETB 45,200</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-green-50 text-green-600 rounded-2xl">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Active Bookings</p>
                <p className="text-2xl font-bold text-gray-900">12</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 flex items-center space-x-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl">
                <Star className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-gray-500 font-medium">Avg. Rating</p>
                <p className="text-2xl font-bold text-gray-900">4.9 / 5.0</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Listings */}
        <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Listings</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {listings.slice(0, 2).map((item) => (
            <Card key={item.id} className="overflow-hidden">
              <div className="flex flex-col sm:flex-row h-full">
                <div className="sm:w-48 h-48 sm:h-auto">
                  <img src={item.image} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg">{item.title[language]}</h3>
                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">Active</span>
                  </div>
                  <p className="text-green-600 font-bold mb-4">{formatCurrency(item.price, language)}</p>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="flex-1">Edit</Button>
                    <Button variant="outline" size="sm" className="flex-1">View Stats</Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};