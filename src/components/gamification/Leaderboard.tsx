import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Trophy, Medal, Award, TrendingUp, Crown } from 'lucide-react';

interface LeaderboardProps {
  setCurrentScreen: (screen: any) => void;
  userData: any;
}

export function Leaderboard({ setCurrentScreen, userData }: LeaderboardProps) {
  const monthlyLeaders = [
    {
      id: 1,
      name: 'Priya Sharma',
      points: 2150,
      rank: 1,
      reports: 68,
      resolved: 61,
      avatar: 'PS',
      badge: '🏆',
      isCurrentUser: false
    },
    {
      id: 2,
      name: 'Arjun Kumar',
      points: 1980,
      rank: 2,
      reports: 52,
      resolved: 48,
      avatar: 'AK',
      badge: '🥈',
      isCurrentUser: false
    },
    {
      id: 3,
      name: 'Sneha Patel',
      points: 1850,
      rank: 3,
      reports: 45,
      resolved: 42,
      avatar: 'SP',
      badge: '🥉',
      isCurrentUser: false
    },
    {
      id: 4,
      name: 'Rahul Singh',
      points: 1720,
      rank: 4,
      reports: 41,
      resolved: 38,
      avatar: 'RS',
      badge: '⭐',
      isCurrentUser: false
    },
    {
      id: 5,
      name: 'Maya Reddy',
      points: 1680,
      rank: 5,
      reports: 39,
      resolved: 36,
      avatar: 'MR',
      badge: '⭐',
      isCurrentUser: false
    },
    {
      id: 12,
      name: userData?.name || 'Raj Patel',
      points: userData?.points || 1250,
      rank: userData?.rank || 12,
      reports: userData?.reports || 45,
      resolved: userData?.resolved || 38,
      avatar: userData?.name?.charAt(0) || 'RP',
      badge: '🌟',
      isCurrentUser: true
    }
  ];

  const weeklyLeaders = [
    {
      id: 1,
      name: 'Vikram Joshi',
      points: 420,
      rank: 1,
      reports: 12,
      avatar: 'VJ',
      badge: '🚀'
    },
    {
      id: 2,
      name: 'Anita Gupta',
      points: 380,
      rank: 2,
      reports: 10,
      avatar: 'AG',
      badge: '⚡'
    },
    {
      id: 3,
      name: userData?.name || 'Raj Patel',
      points: 350,
      rank: 3,
      reports: 9,
      avatar: userData?.name?.charAt(0) || 'RP',
      badge: '🔥',
      isCurrentUser: true
    }
  ];

  const allTimeLeaders = [
    {
      id: 1,
      name: 'Dr. Rajesh Menon',
      points: 15680,
      rank: 1,
      reports: 312,
      resolved: 298,
      avatar: 'RM',
      badge: '👑',
      level: 'Civic Legend'
    },
    {
      id: 2,
      name: 'Kavya Nair',
      points: 12450,
      rank: 2,
      reports: 248,
      resolved: 235,
      avatar: 'KN',
      badge: '💎',
      level: 'Civic Master'
    },
    {
      id: 3,
      name: 'Amit Verma',
      points: 11200,
      rank: 3,
      reports: 224,
      resolved: 210,
      avatar: 'AV',
      badge: '🌟',
      level: 'Civic Hero'
    }
  ];

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1: return 'text-yellow-500';
      case 2: return 'text-gray-400';
      case 3: return 'text-orange-600';
      default: return 'text-muted-foreground';
    }
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1: return Crown;
      case 2: return Medal;
      case 3: return Award;
      default: return Trophy;
    }
  };

  const renderLeaderCard = (leader: any, showLevel: boolean = false) => {
    const RankIcon = getRankIcon(leader.rank);
    
    return (
      <Card 
        key={leader.id} 
        className={`${leader.isCurrentUser ? 'ring-2 ring-primary bg-primary/5' : ''}`}
      >
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <RankIcon className={`w-5 h-5 ${getRankColor(leader.rank)}`} />
              <span className="text-xl">{leader.badge}</span>
            </div>
            
            <Avatar className="w-10 h-10">
              <AvatarFallback className={leader.isCurrentUser ? 'bg-primary text-primary-foreground' : ''}>
                {leader.avatar}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h3 className="text-sm">{leader.name}</h3>
                {leader.isCurrentUser && (
                  <Badge variant="secondary" className="text-xs">You</Badge>
                )}
              </div>
              
              {showLevel && leader.level && (
                <p className="text-xs text-muted-foreground">{leader.level}</p>
              )}
              
              <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                <span>{leader.reports} reports</span>
                {leader.resolved && <span>{leader.resolved} resolved</span>}
              </div>
            </div>
            
            <div className="text-right">
              <div className="text-lg text-primary">#{leader.rank}</div>
              <div className="text-sm text-accent">{leader.points.toLocaleString()}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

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
        <h2 className="ml-4">Leaderboard</h2>
      </div>

      {/* Your Rank */}
      <Card className="m-4 bg-primary/10 border-primary/20">
        <CardContent className="p-4">
          <div className="text-center">
            <div className="text-2xl text-primary mb-1">#{userData?.rank || 12}</div>
            <div className="text-sm text-muted-foreground mb-2">Your Current Rank</div>
            <div className="text-xs text-muted-foreground">
              {150} points to rank up to #{(userData?.rank || 12) - 1}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <div className="p-4">
        <Tabs defaultValue="monthly" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="alltime">All Time</TabsTrigger>
          </TabsList>

          <TabsContent value="monthly" className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg">🏆 Monthly Champions</h3>
              <Badge variant="outline" className="text-xs">
                <TrendingUp className="w-3 h-3 mr-1" />
                March 2024
              </Badge>
            </div>
            {monthlyLeaders.map((leader) => renderLeaderCard(leader))}
            
            {userData?.rank > 5 && (
              <div className="text-center py-2">
                <span className="text-xs text-muted-foreground">...</span>
              </div>
            )}
          </TabsContent>

          <TabsContent value="weekly" className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg">⚡ Weekly Stars</h3>
              <Badge variant="outline" className="text-xs">
                This Week
              </Badge>
            </div>
            {weeklyLeaders.map((leader) => renderLeaderCard(leader))}
          </TabsContent>

          <TabsContent value="alltime" className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg">👑 All-Time Legends</h3>
              <Badge variant="outline" className="text-xs">
                Since 2023
              </Badge>
            </div>
            {allTimeLeaders.map((leader) => renderLeaderCard(leader, true))}
          </TabsContent>
        </Tabs>
      </div>

      {/* Achievement Info */}
      <Card className="mx-4 mb-4 bg-accent/10 border-accent/20">
        <CardHeader>
          <CardTitle className="text-lg">🎯 How to Climb the Ranks</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-muted-foreground">
            • Report more issues consistently
          </p>
          <p className="text-sm text-muted-foreground">
            • Focus on high-quality reports that get resolved
          </p>
          <p className="text-sm text-muted-foreground">
            • Engage with the community through voting
          </p>
          <p className="text-sm text-muted-foreground">
            • Maintain daily login streaks for bonus points
          </p>
        </CardContent>
      </Card>
    </div>
  );
}