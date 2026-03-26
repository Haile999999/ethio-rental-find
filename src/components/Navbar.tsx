import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Globe, User, Menu, X, Car, Construction } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { cn } from '../lib/utils';
import { Button } from './ui/button';

export const Navbar = () => {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = React.useState(false);
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-green-600 p-1.5 rounded-lg">
                <Car className="w-6 h-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-900">
                Ethio<span className="text-yellow-500">Rent</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => setLanguage(language === 'en' ? 'am' : 'en')}
              className="flex items-center space-x-1 text-gray-600 hover:text-green-600 transition-colors"
            >
              <Globe className="w-5 h-5" />
              <span className="text-sm font-medium">{language === 'en' ? 'አማርኛ' : 'English'}</span>
            </button>
            <Link to="/listings" className="text-gray-600 hover:text-green-600 font-medium">
              {t('featured')}
            </Link>
            <Link to="/dashboard" className="text-gray-600 hover:text-green-600 font-medium">
              {t('ownerDashboard')}
            </Link>
            <Button 
              onClick={() => navigate('/login')}
              variant="default" 
              className="bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              {t('login')}
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 pb-4">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/listings"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-600"
              onClick={() => setIsOpen(false)}
            >
              {t('featured')}
            </Link>
            <Link
              to="/dashboard"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-600"
              onClick={() => setIsOpen(false)}
            >
              {t('ownerDashboard')}
            </Link>
            <button
              onClick={() => {
                setLanguage(language === 'en' ? 'am' : 'en');
                setIsOpen(false);
              }}
              className="w-full text-left px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-green-600"
            >
              {language === 'en' ? 'አማርኛ' : 'English'}
            </button>
            <div className="px-3 pt-2">
              <Button 
                onClick={() => {
                  navigate('/login');
                  setIsOpen(false);
                }}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {t('login')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};