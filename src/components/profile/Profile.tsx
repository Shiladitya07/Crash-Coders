import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';
import { ArrowLeft, Edit, Trophy, Calendar, MapPin, Settings, Bell, Globe, Shield, LogOut, Home, Camera, Clock, User } from 'lucide-react';

interface ProfileProps {
  setCurrentScreen: (screen: any) => void;
  userData: any;
}

export function Profile({ setCurrentScreen, userData }: ProfileProps) {
  const achievements = [
    { name: 'Champion Reporter', icon: '🏆' },
    { name: 'Star Citizen', icon: '⭐' },
    { name: 'Eagle Eye', icon: '👁️' }
  ];

  const stats = [
    { label: 'Issues Reported', value: userData?.reports || 45, icon: Camera },
    { label: 'Issues Resolved', value: userData?.resolved || 38, icon: Trophy },
    { label: 'Total Points', value: userData?.points || 1250, icon: Calendar },
    { label: 'Current Streak', value: `${userData?.streak || 23} days`, icon: MapPin }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-card border-b">
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setCurrentScreen('dashboard')}
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h2 className="ml-4">Profile</h2>
        </div>
        
        <Button variant="ghost" size="icon">
          <Edit className="w-5 h-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6 pb-20">
        {/* Profile Info */}
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4 mb-6">
              <Avatar className="w-20 h-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  {userData?.name?.charAt(0) || 'R'}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <h2 className="text-xl">{userData?.name || 'Raj Patel'}</h2>
                <p className="text-muted-foreground">{userData?.phoneNumber || '+91 98765 43210'}</p>
                <div className="flex items-center space-x-2 mt-2">
                  <Badge className="bg-accent text-accent-foreground">
                    {userData?.level || 'Civic Champion'}
                  </Badge>
                  <span className="text-sm text-muted-foreground">
                    Since {userData?.joinDate ? new Date(userData.joinDate).toLocaleDateString() : 'Jan 2024'}
                  </span>
                </div>
              </div>
            </div>

            {/* Top Achievements */}
            <div>
              <h3 className="text-sm mb-3 flex items-center">
                <Trophy className="w-4 h-4 mr-2 text-accent" />
                Top Achievements
              </h3>
              <div className="flex space-x-2">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-1 bg-muted px-3 py-1 rounded-full">
                    <span>{achievement.icon}</span>
                    <span className="text-xs">{achievement.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <Card key={index}>
              <CardContent className="p-4 text-center">
                <stat.icon className="w-6 h-6 mx-auto mb-2 text-primary" />
                <div className="text-xl mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-3 gap-3">
          <Button 
            variant="outline" 
            className="h-20 flex flex-col space-y-2"
            onClick={() => setCurrentScreen('points-dashboard')}
          >
            <Trophy className="w-6 h-6 text-accent" />
            <span className="text-xs">View Rewards</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col space-y-2"
            onClick={() => setCurrentScreen('badges')}
          >
            <Badge className="w-6 h-6" />
            <span className="text-xs">My Badges</span>
          </Button>
          
          <Button 
            variant="outline" 
            className="h-20 flex flex-col space-y-2"
            onClick={() => setCurrentScreen('tracking-dashboard')}
          >
            <Clock className="w-6 h-6 text-primary" />
            <span className="text-xs">My Reports</span>
          </Button>
        </div>

        {/* Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Notifications */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <div>
                  <Label>Push Notifications</Label>
                  <p className="text-xs text-muted-foreground">Get updates on your reports</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            
            <Separator />
            
            {/* Language */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Globe className="w-5 h-5 text-muted-foreground" />
                <div>
                  <Label>Language</Label>
                  <p className="text-xs text-muted-foreground">English</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                Change
              </Button>
            </div>
            
            <Separator />
            
            {/* Privacy */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Shield className="w-5 h-5 text-muted-foreground" />
                <div>
                  <Label>Privacy Settings</Label>
                  <p className="text-xs text-muted-foreground">Manage your data</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                Manage
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* App Info */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">About</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">App Version</span>
              <span>2.1.0</span>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Terms of Service</span>
              <Button variant="link" className="p-0 h-auto text-sm">
                View
              </Button>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Privacy Policy</span>
              <Button variant="link" className="p-0 h-auto text-sm">
                View
              </Button>
            </div>
            
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Support</span>
              <Button variant="link" className="p-0 h-auto text-sm">
                Contact
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Logout */}
        <Button 
          variant="outline" 
          className="w-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
          onClick={() => setCurrentScreen('welcome')}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Sign Out
        </Button>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="grid grid-cols-5 py-2">
          {[
            { icon: Home, label: 'Home', screen: 'dashboard' },
            { icon: Camera, label: 'Report', screen: 'report-issue' },
            { icon: Clock, label: 'Track', screen: 'tracking-dashboard' },
            { icon: Trophy, label: 'Rewards', screen: 'points-dashboard' },
            { icon: User, label: 'Profile', screen: 'profile', active: true }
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