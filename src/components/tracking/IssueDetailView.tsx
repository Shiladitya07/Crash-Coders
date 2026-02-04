import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Textarea } from '../ui/textarea';
import { Separator } from '../ui/separator';
import { ArrowLeft, MapPin, Calendar, User, MessageCircle, Share, Eye, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface IssueDetailViewProps {
  setCurrentScreen: (screen: any) => void;
  selectedIssue: any;
}

export function IssueDetailView({ setCurrentScreen, selectedIssue }: IssueDetailViewProps) {
  const [newComment, setNewComment] = useState('');
  
  if (!selectedIssue) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p>No issue selected</p>
      </div>
    );
  }

  const comments = [
    {
      id: 1,
      author: 'BBMP Official',
      role: 'Authority',
      content: 'Thank you for reporting this issue. Our team has been assigned and will start work tomorrow morning.',
      timestamp: '2024-03-18 10:30 AM',
      isOfficial: true
    },
    {
      id: 2,
      author: 'Priya Sharma',
      role: 'Citizen',
      content: 'This pothole has been causing problems for weeks. Thank you for finally reporting it!',
      timestamp: '2024-03-15 3:45 PM',
      isOfficial: false
    },
    {
      id: 3,
      author: 'Traffic Police',
      role: 'Authority',
      content: 'We have placed temporary warning signs around the area for safety.',
      timestamp: '2024-03-16 11:15 AM',
      isOfficial: true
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

  const getTimelineIcon = (status: string, isCurrent: boolean) => {
    if (status === 'Resolved') return CheckCircle;
    if (isCurrent) return Clock;
    return CheckCircle;
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Civic Issue: ${selectedIssue.title}`,
        text: `Check out this civic issue report: ${selectedIssue.title} at ${selectedIssue.location}`,
        url: window.location.href
      });
    }
  };

  const handleAddComment = () => {
    if (newComment.trim()) {
      // Mock comment addition
      setNewComment('');
      alert('Comment added successfully!');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-card border-b">
        <div className="flex items-center">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={() => setCurrentScreen('tracking-dashboard')}
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h2 className="ml-4">Issue Details</h2>
        </div>
        
        <div className="flex space-x-2">
          <Button variant="ghost" size="icon" onClick={handleShare}>
            <Share className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Image Carousel */}
        <Card>
          <CardContent className="p-0">
            <div className="h-48 bg-muted flex items-center justify-center text-6xl">
              {selectedIssue.image}
            </div>
          </CardContent>
        </Card>

        {/* Issue Info */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-lg">{selectedIssue.title}</CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  ID: {selectedIssue.id}
                </p>
              </div>
              <Badge className={getStatusColor(selectedIssue.status)} variant="secondary">
                {selectedIssue.status}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-4">
            <p className="text-sm">{selectedIssue.description}</p>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Category:</span>
                <br />
                <span>{selectedIssue.category}</span>
              </div>
              <div>
                <span className="text-muted-foreground">Priority:</span>
                <br />
                <span className={getPriorityColor(selectedIssue.priority)}>
                  {selectedIssue.priority}
                </span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2 text-sm">
              <MapPin className="w-4 h-4 text-muted-foreground" />
              <span>{selectedIssue.location}</span>
            </div>
            
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Calendar className="w-4 h-4" />
              <span>Reported on {new Date(selectedIssue.reportedDate).toLocaleDateString()}</span>
            </div>
          </CardContent>
        </Card>

        {/* Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Progress Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {selectedIssue.timeline.map((item: any, index: number) => {
                const TimelineIcon = getTimelineIcon(item.status, item.current);
                const isLast = index === selectedIssue.timeline.length - 1;
                
                return (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex flex-col items-center">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        item.current ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                      }`}>
                        <TimelineIcon className="w-4 h-4" />
                      </div>
                      {!isLast && (
                        <div className="w-0.5 h-8 bg-border mt-2"></div>
                      )}
                    </div>
                    
                    <div className="flex-1 pb-4">
                      <h4 className="text-sm">{item.status}</h4>
                      <p className="text-xs text-muted-foreground">
                        {item.date} at {item.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Map View */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Location</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-32 bg-muted rounded-lg flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">Interactive Map View</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Comments */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Updates & Comments ({comments.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="space-y-2">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{comment.author}</span>
                    {comment.isOfficial && (
                      <Badge variant="secondary" className="text-xs">
                        Official
                      </Badge>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {comment.timestamp}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground pl-6">
                  {comment.content}
                </p>
                {comment.id !== comments[comments.length - 1].id && (
                  <Separator className="my-3" />
                )}
              </div>
            ))}
            
            {/* Add Comment */}
            <div className="space-y-3 pt-4 border-t">
              <Textarea
                placeholder="Add a comment or ask for updates..."
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                className="min-h-[80px]"
              />
              <Button 
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Add Comment
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pb-20">
          <Button 
            variant="outline"
            onClick={() => setCurrentScreen('tracking-dashboard')}
          >
            <Eye className="w-4 h-4 mr-2" />
            View All Issues
          </Button>
          
          <Button 
            onClick={handleShare}
            variant="outline"
          >
            <Share className="w-4 h-4 mr-2" />
            Share Issue
          </Button>
        </div>
      </div>
    </div>
  );
}