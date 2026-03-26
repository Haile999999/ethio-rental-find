import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export const LoginPage = () => {
  const { t } = useLanguage();
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const navigate = useNavigate();

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) return toast.error('Please enter your phone number');
    toast.success('OTP sent to ' + phone);
    setStep(2);
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!otp) return toast.error('Please enter OTP');
    toast.success(t('success'));
    navigate('/dashboard');
  };

  return (
    <div className="min-h-[calc(100-64px)] flex items-center justify-center bg-gray-50 px-4 py-12">
      <Card className="w-full max-w-md shadow-2xl border-none">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-bold tracking-tight text-green-700">
            {step === 1 ? t('login') : t('verify')}
          </CardTitle>
          <p className="text-sm text-gray-500">
            {step === 1 ? 'Enter your phone number to continue' : 'Enter the code we sent to your phone'}
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={step === 1 ? handleSendOtp : handleVerify} className="space-y-4">
            {step === 1 ? (
              <div className="space-y-2">
                <label className="text-sm font-medium">{t('phone')}</label>
                <div className="flex gap-2">
                  <div className="flex items-center justify-center px-3 border rounded-md bg-gray-50 text-gray-500 font-mono">
                    +251
                  </div>
                  <Input 
                    placeholder="911 000 000" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    type="tel"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <label className="text-sm font-medium">{t('otp')}</label>
                <Input 
                  placeholder="123456" 
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                />
              </div>
            )}
            <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 h-11 text-lg font-bold">
              {step === 1 ? t('signup') : t('verify')}
            </Button>
            {step === 2 && (
              <Button 
                variant="ghost" 
                className="w-full text-green-600"
                onClick={() => setStep(1)}
              >
                Change Phone Number
              </Button>
            )}
          </form>
        </CardContent>
      </Card>
    </div>
  );
};