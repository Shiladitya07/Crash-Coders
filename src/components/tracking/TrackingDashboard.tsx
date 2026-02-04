import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { ArrowLeft, Eye, MapPin, Clock, CheckCircle, AlertCircle, Home, Camera, Trophy, User } from 'lucide-react';

interface TrackingDashboardProps {
  setCurrentScreen: (screen: any) => void;
  setSelectedIssue: (issue: any) => void;
}

export function TrackingDashboard({ setCurrentScreen, setSelectedIssue }: TrackingDashboardProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const issues = [
    {
      id: 'ISS-7A2B8F',
      title: 'Large pothole on MG Road',
      category: 'Road Damage',
      status: 'In Progress',
      priority: 'High',
      reportedDate: '2024-03-15',
      lastUpdate: '2024-03-18',
      location: 'MG Road, Koramangala',
      image: '🕳️',
      description: 'Deep pothole causing traffic issues and vehicle damage',
      timeline: [
        { status: 'Reported', date: '2024-03-15', time: '10:30 AM' },
        { status: 'Acknowledged', date: '2024-03-15', time: '2:15 PM' },
        { status: 'Under Review', date: '2024-03-16', time: '9:00 AM' },
        { status: 'Work Started', date: '2024-03-18', time: '8:00 AM', current: true }
      ]
    },
    {
      id: 'ISS-9C4E1A',
      title: 'Broken streetlight near park',
      category: 'Infrastructure',
      status: 'Resolved',
      priority: 'Medium',
      reportedDate: '2024-03-10',
      lastUpdate: '2024-03-17',
      location: 'Cubbon Park Entry Gate',
      image: '💡',
      description: 'Streetlight not working, causing safety concerns',
      timeline: [
        { status: 'Reported', date: '2024-03-10', time: '7:20 PM' },
        { status: 'Acknowledged', date: '2024-03-11', time: '9:00 AM' },
        { status: 'Work Started', date: '2024-03-14', time: '10:00 AM' },
        { status: 'Resolved', date: '2024-03-17', time: '4:30 PM', current: true }
      ]
    },
    {
      id: 'ISS-3F6B2D',
      title: 'Garbage pile near bus stop',
      category: 'Sanitation',
      status: 'Reported',
      priority: 'Medium',
      reportedDate: '2024-03-18',
      lastUpdate: '2024-03-18',
      location: 'Indiranagar Bus Stop',
      image: '🗑️',
      description: 'Large garbage accumulation causing hygiene issues',
      timeline: [
        { status: 'Reported', date: '2024-03-18', time: '11:45 AM', current: true }
      ]
    },
    {
      id: 'ISS-8D9A5C',
      title: 'Water logging on main road',
      category: 'Drainage',
      status: 'Under Review',
      priority: 'High',
      reportedDate: '2024-03-16',
      lastUpdate: '2024-03-17',
      location: 'Brigade Road Junction',
      image: '💧',
      description: 'Severe water logging during rain, traffic disruption',
      timeline: [
        { status: 'Reported', date: '2024-03-16', time: '3:15 PM' },
        { status: 'Acknowledged', date: '2024-03-16', time: '5:30 PM' },
        { status: 'Under Review', date: '2024-03-17', time: '10:00 AM', current: true }
      ]
    },
    {
      id: 'ISS-1E7B9F',
      title: 'Traffic signal malfunction',
      category: 'Traffic',
      status: 'Resolved',
      priority: 'High',
      reportedDate: '2024-03-12',
      lastUpdate: '2024-03-14',
      location: 'Whitefield Main Road',
      image: '🚦',
      description: 'Traffic lights not working properly, safety hazard',
      timeline: [
        { status: 'Reported', date: '2024-03-12', time: '8:00 AM' },
        { status: 'Emergency Response', date: '2024-03-12', time: '9:00 AM' },
        { status: 'Resolved', date: '2024-03-14', time: '6:00 PM', current: true }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Resolved': return 'bg-secondary text-secondary-foreground';
      case 'In Progress': return 'bg-accent text-accent-foreground';
      case 'Under Review': return 'bg-primary text-primary-foreground';
      case 'Reported': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High': return 'text-destructive';
      case 'Medium': return 'text-accent';
      case 'Low': return 'text-secondary';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Resolved': return CheckCircle;
      case 'In Progress': return Clock;
      default: return AlertCircle;
    }
  };

  const filteredIssues = issues.filter(issue => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'progress') return issue.status === 'In Progress' || issue.status === 'Under Review';
    if (activeFilter === 'resolved') return issue.status === 'Resolved';
    return true;
  });

  const handleIssueClick = (issue: any) => {
    setSelectedIssue(issue);
    setCurrentScreen('issue-detail-view');
  };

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
        <h2 className="ml-4">Track Issues</h2>
      </div>

      {/* Filter Tabs */}
      <div className="p-4">
        <Tabs value={activeFilter} onValueChange={setActiveFilter} className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">All ({issues.length})</TabsTrigger>
            <TabsTrigger value="progress">In Progress ({issues.filter(i => i.status === 'In Progress' || i.status === 'Under Review').length})</TabsTrigger>
            <TabsTrigger value="resolved">Resolved ({issues.filter(i => i.status === 'Resolved').length})</TabsTrigger>
          </TabsList>

          <TabsContent value={activeFilter} className="space-y-3 pb-20">
            {filteredIssues.map((issue) => {
              const StatusIcon = getStatusIcon(issue.status);
              
              return (
                <Card 
                  key={issue.id} 
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => handleIssueClick(issue)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="text-2xl">{issue.image}</div>
                      
                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-sm">{issue.title}</h3>
                            <p className="text-xs text-muted-foreground">
                              ID: {issue.id}
                            </p>
                          </div>
                          
                          <Badge className={getStatusColor(issue.status)} variant="secondary">
                            {issue.status}
                          </Badge>
                        </div>
                        
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <div className="flex items-center">
                            <MapPin className="w-3 h-3 mr-1" />
                            {issue.location}
                          </div>
                          <div className={`${getPriorityColor(issue.priority)}`}>
                            {issue.priority} Priority
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-xs text-muted-foreground">
                            Reported: {new Date(issue.reportedDate).toLocaleDateString()}
                          </div>
                          
                          <div className="flex items-center space-x-2">
                            <div className="flex space-x-1">
                              {issue.timeline.map((_, index) => (
                                <div 
                                  key={index}
                                  className={`w-2 h-2 rounded-full ${
                                    index < issue.timeline.length - 1 || issue.timeline[index].current
                                      ? 'bg-primary' 
                                      : 'bg-muted'
                                  }`}
                                />
                              ))}
                            </div>
                            <StatusIcon className={`w-4 h-4 ${
                              issue.status === 'Resolved' ? 'text-secondary' : 'text-primary'
                            }`} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
            
            {filteredIssues.length === 0 && (
              <div className="text-center py-8">
                <AlertCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg mb-2">No issues found</h3>
                <p className="text-muted-foreground mb-4">
                  {activeFilter === 'resolved' 
                    ? "You don't have any resolved issues yet" 
                    : "You haven't reported any issues yet"}
                </p>
                <Button 
                  onClick={() => setCurrentScreen('report-issue')}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <Camera className="w-4 h-4 mr-2" />
                  Report Your First Issue
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border">
        <div className="grid grid-cols-5 py-2">
          {[
            { icon: Home, label: 'Home', screen: 'dashboard' },
            { icon: Camera, label: 'Report', screen: 'report-issue' },
            { icon: Clock, label: 'Track', screen: 'tracking-dashboard', active: true },
            { icon: Trophy, label: 'Rewards', screen: 'points-dashboard' },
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