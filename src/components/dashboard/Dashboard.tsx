import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Bell, Cloud, Camera, Wrench, Trash2, Lightbulb, Plus, Home, MapPin, Clock, Trophy, User } from 'lucide-react';

interface DashboardProps {
  setCurrentScreen: (screen: any) => void;
  userData: any;
}

export function Dashboard({ setCurrentScreen, userData }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('home');

  const quickActions = [
    { icon: Wrench, label: 'Pothole', color: 'text-orange-500' },
    { icon: Trash2, label: 'Garbage', color: 'text-green-500' },
    { icon: Lightbulb, label: 'Streetlight', color: 'text-yellow-500' },
    { icon: Plus, label: 'Other', color: 'text-gray-500' }
  ];

  const myReports = [
    { id: 1, title: 'Pothole on MG Road', status: 'In Progress', date: '2 days ago', image: '🕳️' },
    { id: 2, title: 'Broken streetlight', status: 'Resolved', date: '1 week ago', image: '💡' },
    { id: 3, title: 'Garbage pile near park', status: 'Reported', date: '3 days ago', image: '🗑️' }
  ];

  const nearbyIssues = [
    { id: 4, title: 'Water logging', distance: '0.5 km', votes: 12, image: '💧' },
    { id: 5, title: 'Traffic signal issue', distance: '1.2 km', votes: 8, image: '🚦' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved': return 'bg-secondary text-secondary-foreground';
      case 'In Progress': return 'bg-accent text-accent-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const renderHomeContent = () => (
    <>
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-card">
        <div className="flex items-center space-x-3">
          <Avatar className="w-10 h-10">
            <AvatarFallback className="bg-primary text-primary-foreground">
              {userData?.name?.charAt(0) || 'R'}
            </AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-lg">Good morning, {userData?.name || 'Raj'}</h2>
            <div className="flex items-center text-sm text-muted-foreground">
              <Cloud className="w-4 h-4 mr-1" />
              <span>26°C, Sunny</span>
            </div>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full"></div>
        </Button>
      </div>

      {/* Quick Actions */}
      <div className="p-4 space-y-4">
        <Button 
          onClick={() => setCurrentScreen('report-issue')}
          className="w-full h-16 bg-primary hover:bg-primary/90 text-primary-foreground text-lg"
        >
          <Camera className="w-6 h-6 mr-3" />
          Report Issue
        </Button>

        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action, index) => (
            <Button
              key={index}
              variant="outline"
              className="h-20 flex flex-col space-y-2"
              onClick={() => setCurrentScreen('report-issue')}
            >
              <action.icon className={`w-6 h-6 ${action.color}`} />
              <span className="text-xs">{action.label}</span>
            </Button>
          ))}
        </div>
      </div>

      {/* Gamification Panel */}
      <Card className="mx-4 mb-4">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Your Progress</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-accent/10 p-3 rounded-lg">
              <div className="text-2xl text-accent">{userData?.points || 1250}</div>
              <div className="text-sm text-muted-foreground">Points</div>
            </div>
            <div className="bg-secondary/10 p-3 rounded-lg">
              <div className="text-2xl text-secondary">🔥{userData?.streak || 23}</div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </div>
          </div>
          
          <div className="flex justify-between items-center">
            <div className="text-sm">
              <span className="text-muted-foreground">Rank: </span>
              <span>#{userData?.rank || 12}</span>
            </div>
            <div className="text-sm">
              <span className="text-muted-foreground">Badges: </span>
              <span>🏅{userData?.badges || 8}</span>
            </div>
          </div>
          
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => setCurrentScreen('points-dashboard')}
          >
            View Rewards
          </Button>
        </CardContent>
      </Card>

      {/* My Reports */}
      <Card className="mx-4 mb-4">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">My Reports</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {myReports.map((report) => (
            <div key={report.id} className="flex items-center space-x-3 p-2 border rounded-lg">
              <div className="text-2xl">{report.image}</div>
              <div className="flex-1">
                <div className="text-sm">{report.title}</div>
                <div className="text-xs text-muted-foreground">{report.date}</div>
              </div>
              <Badge className={getStatusColor(report.status)} variant="secondary">
                {report.status}
              </Badge>
            </div>
          ))}
          <Button 
            variant="ghost" 
            className="w-full"
            onClick={() => setCurrentScreen('tracking-dashboard')}
          >
            View All Reports
          </Button>
        </CardContent>
      </Card>

      {/* Nearby Issues */}
      <Card className="mx-4 mb-20">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">Nearby Issues</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {nearbyIssues.map((issue) => (
            <div key={issue.id} className="flex items-center space-x-3 p-2 border rounded-lg">
              <div className="text-2xl">{issue.image}</div>
              <div className="flex-1">
                <div className="text-sm">{issue.title}</div>
                <div className="text-xs text-muted-foreground">{issue.distance} • {issue.votes} votes</div>
              </div>
              <Button variant="outline" size="sm">
                Vote
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );

  return (
    <div className="min-h-screen bg-background">
      {activeTab === 'home' && renderHomeContent()}

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="grid grid-cols-5 py-2">
          {[
            { icon: Home, label: 'Home', tab: 'home' },
            { icon: Camera, label: 'Report', tab: 'report' },
            { icon: Clock, label: 'Track', tab: 'track' },
            { icon: Trophy, label: 'Rewards', tab: 'rewards' },
            { icon: User, label: 'Profile', tab: 'profile' }
          ].map((item) => (
            <Button
              key={item.tab}
              variant="ghost"
              className={`flex flex-col items-center space-y-1 h-auto py-2 ${
                activeTab === item.tab ? 'text-primary' : 'text-muted-foreground'
              }`}
              onClick={() => {
                setActiveTab(item.tab);
                if (item.tab === 'report') setCurrentScreen('report-issue');
                if (item.tab === 'track') setCurrentScreen('tracking-dashboard');
                if (item.tab === 'rewards') setCurrentScreen('points-dashboard');
                if (item.tab === 'profile') setCurrentScreen('profile');
              }}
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