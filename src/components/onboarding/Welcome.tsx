import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Users, MapPin, Megaphone } from 'lucide-react';

interface WelcomeProps {
  setCurrentScreen: (screen: any) => void;
}

export function Welcome({ setCurrentScreen }: WelcomeProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-8">
        {/* Illustration */}
        <div className="text-center">
          <div className="w-48 h-48 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
            <div className="space-y-4">
              <MapPin className="w-16 h-16 text-primary mx-auto" />
              <div className="flex justify-center space-x-2">
                <Users className="w-8 h-8 text-secondary" />
                <Megaphone className="w-8 h-8 text-accent" />
              </div>
            </div>
          </div>
          
          <h1 className="text-2xl mb-4 text-foreground">
            Make Your City Better, One Report at a Time
          </h1>
          
          <p className="text-muted-foreground mb-8">
            Report civic issues, track their progress, and earn rewards for making your community better.
          </p>
        </div>

        {/* CTA Button */}
        <Button 
          onClick={() => setCurrentScreen('features')}
          className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Get Started
        </Button>

        {/* Trust indicators */}
        <div className="text-center">
          <p className="text-xs text-muted-foreground">
            Trusted by thousands of citizens across India
          </p>
        </div>
      </div>
    </div>
  );
}