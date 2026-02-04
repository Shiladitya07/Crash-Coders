import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { ArrowLeft, Trophy, Award, Star, TrendingUp, Gift, Home, Camera, Clock, User } from 'lucide-react';

interface PointsDashboardProps {
  setCurrentScreen: (screen: any) => void;
  userData: any;
}

export function PointsDashboard({ setCurrentScreen, userData }: PointsDashboardProps) {
  const currentPoints = userData?.points || 1250;
  const nextLevelPoints = 1500;
  const progressPercentage = (currentPoints / nextLevelPoints) * 100;
  
  const weeklyProgress = [
    { day: 'Mon', points: 45 },
    { day: 'Tue', points: 80 },
    { day: 'Wed', points: 0 },
    { day: 'Thu', points: 65 },
    { day: 'Fri', points: 90 },
    { day: 'Sat', points: 120 },
    { day: 'Sun', points: 50 }
  ];

  const recentActivities = [
    { action: 'Issue Reported', points: 50, time: '2 hours ago', icon: Camera, color: 'text-primary' },
    { action: 'Issue Resolved', points: 100, time: '1 day ago', icon: Trophy, color: 'text-secondary' },
    { action: 'Community Vote', points: 10, time: '2 days ago', icon: Star, color: 'text-accent' },
    { action: 'Daily Login', points: 5, time: '3 days ago', icon: Gift, color: 'text-muted-foreground' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center p-4 bg-card border-b">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setCurrentScreen('dashboard')}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h2 className="ml-4">Points & Rewards</h2>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6 pb-20">
        {/* Points Balance */}
        <Card className="bg-gradient-to-br from-accent/20 to-accent/5">
          <CardContent className="p-6 text-center">
            <div className="text-4xl text-accent mb-2">{currentPoints.toLocaleString()}</div>
            <div className="text-sm text-muted-foreground mb-4">Total Points</div>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Progress to next level</span>
                <span>{currentPoints}/{nextLevelPoints}</span>
              </div>
              <Progress value={progressPercentage} className="h-2" />
            </div>
            
            <div className="text-xs text-muted-foreground mt-2">
              {nextLevelPoints - currentPoints} points to reach Civic Hero
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl text-secondary mb-1">🔥{userData?.streak || 23}</div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl mb-1">#{userData?.rank || 12}</div>
              <div className="text-sm text-muted-foreground">City Rank</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl mb-1">🏅{userData?.badges || 8}</div>
              <div className="text-sm text-muted-foreground">Badges Earned</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl text-primary mb-1">{userData?.resolved || 38}</div>
              <div className="text-sm text-muted-foreground">Issues Resolved</div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              This Week's Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-end h-20 space-x-1">
              {weeklyProgress.map((day, index) => (
                <div key={index} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-primary/20 rounded-t-sm"
                    style={{ 
                      height: `${Math.max((day.points / 120) * 60, 4)}px`,
                      backgroundColor: day.points > 0 ? '#2563EB' : '#E2E8F0'
                    }}
                  ></div>
                  <div className="text-xs text-muted-foreground mt-1">{day.day}</div>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <div className="text-lg">450 points</div>
              <div className="text-sm text-muted-foreground">earned this week</div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Button 
            variant="outline" 
            className="h-20 flex flex-col space-y-2"
            onClick={() => setCurrentScreen('badges')}
          >
            <Award className="w-6 h-6 text-accent" />
            <span className="text-xs">Badges</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col space-y-2"
            onClick={() => setCurrentScreen('rewards-store')}
          >
            <Gift className="w-6 h-6 text-secondary" />
            <span className="text-xs">Rewards</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col space-y-2"
            onClick={() => setCurrentScreen('leaderboard')}
          >
            <Trophy className="w-6 h-6 text-primary" />
            <span className="text-xs">Leaderboard</span>
          </Button>
        </div>

        {/* Recent Activities */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Recent Activities</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full bg-muted flex items-center justify-center ${activity.color}`}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-sm">{activity.action}</div>
                  <div className="text-xs text-muted-foreground">{activity.time}</div>
                </div>
                <div className="text-accent">+{activity.points}</div>
              </div>
            ))}
            
            <Button variant="ghost" className="w-full">
              View All Activities
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="grid grid-cols-5 py-2">
          {[
            { icon: Home, label: 'Home', screen: 'dashboard' },
            { icon: Camera, label: 'Report', screen: 'report-issue' },
            { icon: Clock, label: 'Track', screen: 'tracking-dashboard' },
            { icon: Trophy, label: 'Rewards', screen: 'points-dashboard', active: true },
            { icon: User, label: 'Profile', screen: 'profile' }
          ].map((item) => (
            <Button
              key={item.screen}
              variant="ghost"
              className={`flex flex-col items-center space-y-1 h-auto py-2 ${
                item.active ? 'text-primary' : 'text-muted-foreground'
              }`}
              onClick={() => setCurrentScreen(item.screen)}
            >
              <item.icon className="w-5 h-5" />
              <span className="text-xs">{item.label}</span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}