import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { ArrowLeft, Trophy, Star, Eye, Zap, Users, Target, Clock, Camera } from 'lucide-react';

interface BadgesProps {
  setCurrentScreen: (screen: any) => void;
  userData: any;
}

export function Badges({ setCurrentScreen, userData }: BadgesProps) {
  const earnedBadges = [
    {
      id: 1,
      name: 'Champion Reporter',
      description: 'Report 50+ issues',
      icon: Trophy,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      earned: true,
      earnedDate: '2024-02-15',
      progress: 100,
      requirement: 50,
      current: 45
    },
    {
      id: 2,
      name: 'Star Citizen',
      description: 'Reach 1000 points',
      icon: Star,
      color: 'text-purple-500',
      bgColor: 'bg-purple-500/10',
      earned: true,
      earnedDate: '2024-02-10',
      progress: 100,
      requirement: 1000,
      current: 1250
    },
    {
      id: 3,
      name: 'Eagle Eye',
      description: 'First issue reported',
      icon: Eye,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      earned: true,
      earnedDate: '2024-01-20',
      progress: 100,
      requirement: 1,
      current: 1
    },
    {
      id: 4,
      name: 'Lightning Fast',
      description: 'Report issue within 1 hour of occurrence',
      icon: Zap,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      earned: true,
      earnedDate: '2024-02-08',
      progress: 100,
      requirement: 1,
      current: 3
    }
  ];

  const inProgressBadges = [
    {
      id: 5,
      name: 'Community Leader',
      description: 'Get 100+ votes on your reports',
      icon: Users,
      color: 'text-green-500',
      bgColor: 'bg-green-500/10',
      earned: false,
      progress: 67,
      requirement: 100,
      current: 67
    },
    {
      id: 6,
      name: 'Precision Master',
      description: 'Have 90% of your reports resolved',
      icon: Target,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
      earned: false,
      progress: 84,
      requirement: 90,
      current: 84
    },
    {
      id: 7,
      name: 'Streak Master',
      description: 'Maintain 30-day activity streak',
      icon: Clock,
      color: 'text-cyan-500',
      bgColor: 'bg-cyan-500/10',
      earned: false,
      progress: 77,
      requirement: 30,
      current: 23
    },
    {
      id: 8,
      name: 'Photo Pro',
      description: 'Upload 20 high-quality photos',
      icon: Camera,
      color: 'text-pink-500',
      bgColor: 'bg-pink-500/10',
      earned: false,
      progress: 60,
      requirement: 20,
      current: 12
    }
  ];

  const renderBadge = (badge: any, isEarned: boolean) => (
    <Card key={badge.id} className={`${isEarned ? 'border-accent/30' : 'border-border'}`}>
      <CardContent className="p-4">
        <div className="flex items-start space-x-3">
          <div className={`w-12 h-12 rounded-full ${badge.bgColor} flex items-center justify-center ${
            isEarned ? badge.color : 'text-muted-foreground'
          }`}>
            <badge.icon className="w-6 h-6" />
          </div>
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className={`text-sm ${isEarned ? 'text-foreground' : 'text-muted-foreground'}`}>
                {badge.name}
              </h3>
              {isEarned && (
                <Badge variant="secondary" className="text-xs bg-secondary/20 text-secondary">
                  Earned
                </Badge>
              )}
            </div>
            
            <p className="text-xs text-muted-foreground mb-2">
              {badge.description}
            </p>
            
            {isEarned ? (
              <p className="text-xs text-muted-foreground">
                Earned on {new Date(badge.earnedDate).toLocaleDateString()}
              </p>
            ) : (
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span>{badge.current}/{badge.requirement}</span>
                </div>
                <Progress value={badge.progress} className="h-1.5" />
              </div>
            )}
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
        <h2 className="ml-4">Badges</h2>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl text-accent mb-1">{earnedBadges.length}</div>
              <div className="text-xs text-muted-foreground">Earned</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl text-primary mb-1">{inProgressBadges.length}</div>
              <div className="text-xs text-muted-foreground">In Progress</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl text-secondary mb-1">{earnedBadges.length + inProgressBadges.length}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </CardContent>
          </Card>
        </div>

        {/* Earned Badges */}
        <div>
          <h3 className="text-lg mb-4 flex items-center">
            <Trophy className="w-5 h-5 mr-2 text-accent" />
            Earned Badges ({earnedBadges.length})
          </h3>
          <div className="space-y-3">
            {earnedBadges.map(badge => renderBadge(badge, true))}
          </div>
        </div>

        {/* In Progress Badges */}
        <div>
          <h3 className="text-lg mb-4 flex items-center">
            <Target className="w-5 h-5 mr-2 text-primary" />
            In Progress ({inProgressBadges.length})
          </h3>
          <div className="space-y-3">
            {inProgressBadges.map(badge => renderBadge(badge, false))}
          </div>
        </div>

        {/* Tips */}
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="text-lg">🎯 Badge Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <p className="text-sm text-muted-foreground">
              • Complete daily activities to maintain your streak
            </p>
            <p className="text-sm text-muted-foreground">
              • Take clear, well-lit photos for better ratings
            </p>
            <p className="text-sm text-muted-foreground">
              • Engage with community by voting on nearby issues
            </p>
            <p className="text-sm text-muted-foreground">
              • Report issues accurately for higher resolution rates
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}