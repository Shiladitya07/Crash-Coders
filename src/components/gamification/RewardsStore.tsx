import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, MapPin, ShoppingBag, Coffee, Star, Gift } from 'lucide-react';

interface RewardsStoreProps {
  setCurrentScreen: (screen: any) => void;
  userData: any;
}

export function RewardsStore({ setCurrentScreen, userData }: RewardsStoreProps) {
  const currentPoints = userData?.points || 1250;

  const rewards = {
    transport: [
      {
        id: 1,
        title: 'Metro Ride',
        description: 'Free metro ride (any distance)',
        points: 200,
        icon: '🚇',
        available: true,
        popular: true
      },
      {
        id: 2,
        title: 'Bus Pass (Day)',
        description: '24-hour unlimited bus rides',
        points: 150,
        icon: '🚌',
        available: true
      },
      {
        id: 3,
        title: 'Auto Rickshaw Voucher',
        description: '₹50 off on auto rides',
        points: 180,
        icon: '🛺',
        available: true
      },
      {
        id: 4,
        title: 'Cab Ride Discount',
        description: '25% off on app-based cabs',
        points: 300,
        icon: '🚗',
        available: false
      }
    ],
    shopping: [
      {
        id: 5,
        title: 'Grocery Voucher',
        description: '₹100 off at partner stores',
        points: 250,
        icon: '🛒',
        available: true,
        popular: true
      },
      {
        id: 6,
        title: 'Book Store Discount',
        description: '20% off on books',
        points: 120,
        icon: '📚',
        available: true
      },
      {
        id: 7,
        title: 'Electronics Store',
        description: '₹200 off on electronics',
        points: 400,
        icon: '📱',
        available: false
      }
    ],
    dining: [
      {
        id: 8,
        title: 'Coffee Shop',
        description: 'Free coffee at partner cafes',
        points: 80,
        icon: '☕',
        available: true,
        popular: true
      },
      {
        id: 9,
        title: 'Restaurant Meal',
        description: '₹150 off on dining',
        points: 220,
        icon: '🍽️',
        available: true
      },
      {
        id: 10,
        title: 'Pizza Delivery',
        description: 'Free pizza delivery',
        points: 180,
        icon: '🍕',
        available: true
      }
    ],
    experiences: [
      {
        id: 11,
        title: 'Movie Ticket',
        description: 'Free movie ticket',
        points: 250,
        icon: '🎬',
        available: true
      },
      {
        id: 12,
        title: 'Park Entry',
        description: 'Free entry to city parks',
        points: 50,
        icon: '🌳',
        available: true,
        popular: true
      },
      {
        id: 13,
        title: 'Museum Visit',
        description: 'Free museum entry',
        points: 100,
        icon: '🏛️',
        available: true
      }
    ]
  };

  const handleRedeem = (reward: any) => {
    if (currentPoints >= reward.points && reward.available) {
      // Mock redemption
      alert(`Successfully redeemed: ${reward.title}! Check your profile for the voucher.`);
    }
  };

  const renderRewardCard = (reward: any) => (
    <Card key={reward.id} className="relative">
      {reward.popular && (
        <Badge className="absolute -top-2 -right-2 bg-accent text-accent-foreground">
          Popular
        </Badge>
      )}
      
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <div className="text-3xl">{reward.icon}</div>
          
          <div className="flex-1">
            <h3 className="text-sm mb-1">{reward.title}</h3>
            <p className="text-xs text-muted-foreground mb-3">
              {reward.description}
            </p>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-1">
                <Star className="w-4 h-4 text-accent" />
                <span className="text-sm">{reward.points}</span>
              </div>
              
              <Button
                size="sm"
                onClick={() => handleRedeem(reward)}
                disabled={!reward.available || currentPoints < reward.points}
                className={`text-xs ${
                  reward.available && currentPoints >= reward.points
                    ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                    : ''
                }`}
                variant={reward.available && currentPoints >= reward.points ? "default" : "outline"}
              >
                {!reward.available 
                  ? 'Unavailable' 
                  : currentPoints >= reward.points 
                    ? 'Redeem' 
                    : `Need ${reward.points - currentPoints} more`
                }
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center p-4 bg-card border-b">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setCurrentScreen('points-dashboard')}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h2 className="ml-4">Rewards Store</h2>
      </div>

      {/* Points Balance */}
      <Card className="m-4 bg-accent/10 border-accent/20">
        <CardContent className="p-4 text-center">
          <div className="text-2xl text-accent mb-1">{currentPoints.toLocaleString()}</div>
          <div className="text-sm text-muted-foreground">Available Points</div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="p-4">
        <Tabs defaultValue="transport" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="transport" className="text-xs">
              <MapPin className="w-4 h-4 mr-1" />
              Transport
            </TabsTrigger>
            <TabsTrigger value="shopping" className="text-xs">
              <ShoppingBag className="w-4 h-4 mr-1" />
              Shopping
            </TabsTrigger>
            <TabsTrigger value="dining" className="text-xs">
              <Coffee className="w-4 h-4 mr-1" />
              Dining
            </TabsTrigger>
            <TabsTrigger value="experiences" className="text-xs">
              <Gift className="w-4 h-4 mr-1" />
              Experiences
            </TabsTrigger>
          </TabsList>

          <TabsContent value="transport" className="space-y-3">
            <h3 className="text-lg mb-3">🚇 Transport Rewards</h3>
            {rewards.transport.map(renderRewardCard)}
          </TabsContent>

          <TabsContent value="shopping" className="space-y-3">
            <h3 className="text-lg mb-3">🛒 Shopping Rewards</h3>
            {rewards.shopping.map(renderRewardCard)}
          </TabsContent>

          <TabsContent value="dining" className="space-y-3">
            <h3 className="text-lg mb-3">🍽️ Dining Rewards</h3>
            {rewards.dining.map(renderRewardCard)}
          </TabsContent>

          <TabsContent value="experiences" className="space-y-3">
            <h3 className="text-lg mb-3">🎭 Experience Rewards</h3>
            {rewards.experiences.map(renderRewardCard)}
          </TabsContent>
        </Tabs>
      </div>

      {/* Tips */}
      <Card className="mx-4 mb-4 bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg">💡 Earning More Points</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            • Report issues: +50 points each
          </p>
          <p className="text-sm text-muted-foreground">
            • Issue gets resolved: +100 bonus points
          </p>
          <p className="text-sm text-muted-foreground">
            • Daily login: +5 points
          </p>
          <p className="text-sm text-muted-foreground">
            • Community voting: +10 points
          </p>
        </CardContent>
      </Card>
    </div>
  );
}