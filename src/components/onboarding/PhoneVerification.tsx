import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent } from '../ui/card';
import { ArrowLeft, Phone } from 'lucide-react';

interface PhoneVerificationProps {
  setCurrentScreen: (screen: any) => void;
  setUserData: (data: any) => void;
}

export function PhoneVerification({ setCurrentScreen, setUserData }: PhoneVerificationProps) {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');

  const handleSendOtp = () => {
    if (phoneNumber.length === 10) {
      setStep('otp');
    }
  };

  const handleVerifyOtp = () => {
    if (otp.length === 6) {
      // Mock verification
      setUserData({
        phoneNumber: `+91${phoneNumber}`,
        name: 'Raj Patel',
        points: 1250,
        streak: 23,
        rank: 12,
        badges: 8,
        level: 'Civic Champion',
        joinDate: '2024-01-15',
        reports: 45,
        resolved: 38
      });
      setCurrentScreen('dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center p-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => step === 'phone' ? setCurrentScreen('features') : setStep('phone')}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h2 className="ml-4">Phone Verification</h2>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-6">
          <div className="text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
              <Phone className="w-10 h-10 text-primary" />
            </div>
            
            <h1 className="text-2xl mb-2">
              {step === 'phone' ? 'Enter Your Phone Number' : 'Verify OTP'}
            </h1>
            
            <p className="text-muted-foreground mb-8">
              {step === 'phone' 
                ? 'We\'ll send you a verification code to confirm your identity'
                : `We've sent a 6-digit code to +91${phoneNumber}`
              }
            </p>
          </div>

          <Card className="p-6">
            <CardContent className="p-0 space-y-4">
              {step === 'phone' ? (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="flex">
                      <div className="flex items-center px-3 bg-muted border border-r-0 rounded-l-md">
                        <span className="text-sm">+91</span>
                      </div>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="9876543210"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                        className="rounded-l-none"
                      />
                    </div>
                  </div>
                  
                  <Button 
                    onClick={handleSendOtp}
                    disabled={phoneNumber.length !== 10}
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Send OTP
                  </Button>
                </>
              ) : (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="otp">Enter 6-digit OTP</Label>
                    <Input
                      id="otp"
                      type="text"
                      placeholder="123456"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="text-center tracking-widest"
                    />
                  </div>
                  
                  <Button 
                    onClick={handleVerifyOtp}
                    disabled={otp.length !== 6}
                    className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Verify & Continue
                  </Button>
                  
                  <Button 
                    variant="ghost"
                    onClick={() => setStep('phone')}
                    className="w-full"
                  >
                    Change Phone Number
                  </Button>
                </>
              )}
            </CardContent>
          </Card>

          <p className="text-xs text-muted-foreground text-center">
            By continuing, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}