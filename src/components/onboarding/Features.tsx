import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Camera, Clock, Trophy, ArrowLeft } from 'lucide-react';

interface FeaturesProps {
  setCurrentScreen: (screen: any) => void;
}

export function Features({ setCurrentScreen }: FeaturesProps) {
  const features = [
    {
      icon: Camera,
      title: "Report",
      description: "Capture and report civic issues with photos and location details",
      color: "text-primary"
    },
    {
      icon: Clock,
      title: "Track",
      description: "Monitor the progress of your reports and see real-time updates",
      color: "text-secondary"
    },
    {
      icon: Trophy,
      title: "Rewards",
      description: "Earn points, badges, and unlock rewards for your civic contributions",
      color: "text-accent"
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center p-4">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setCurrentScreen('welcome')}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h2 className="ml-4">How it Works</h2>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm space-y-6">
          <div className="text-center mb-8">
            <h1 className="text-2xl mb-2">Three Simple Steps</h1>
            <p className="text-muted-foreground">
              Making a difference in your community has never been easier
            </p>
          </div>

          {/* Feature Cards */}
          <div className="space-y-4">
            {features.map((feature, index) => (
              <Card key={index} className="p-4 border border-border">
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className={`w-12 h-12 rounded-full bg-background border-2 flex items-center justify-center ${feature.color}`}>
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Continue Button */}
          <Button 
            onClick={() => setCurrentScreen('phone-verification')}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground mt-8"
          >
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
}