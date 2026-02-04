import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { CheckCircle, Eye, Camera, Share, Copy } from 'lucide-react';
import { motion } from 'motion/react';

interface SubmissionSuccessProps {
  setCurrentScreen: (screen: any) => void;
  reportData: any;
  userData: any;
  setUserData: (data: any) => void;
}

export function SubmissionSuccess({ setCurrentScreen, reportData, userData, setUserData }: SubmissionSuccessProps) {
  const [issueId] = useState(() => `#${Math.random().toString(36).substr(2, 8).toUpperCase()}`);
  const [showAnimation, setShowAnimation] = useState(false);

  useEffect(() => {
    setShowAnimation(true);
    // Update user points
    setUserData({
      ...userData,
      points: (userData?.points || 1250) + 50
    });
  }, []);

  const handleTrack = () => {
    setCurrentScreen('tracking-dashboard');
  };

  const handleReportAnother = () => {
    setCurrentScreen('report-issue');
  };

  const handleShare = () => {
    // Mock share functionality
    if (navigator.share) {
      navigator.share({
        title: 'Civic Issue Reported',
        text: `I just reported a ${reportData?.category} issue in my area. Issue ID: ${issueId}`,
        url: window.location.href
      });
    }
  };

  const handleCopyId = () => {
    navigator.clipboard.writeText(issueId);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm space-y-6">
        {/* Success Animation */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: showAnimation ? 1 : 0 }}
            transition={{ duration: 0.5, ease: "backOut" }}
            className="w-24 h-24 mx-auto mb-6 bg-secondary/10 rounded-full flex items-center justify-center"
          >
            <CheckCircle className="w-12 h-12 text-secondary" />
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-2xl mb-2"
          >
            Reported Successfully!
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-muted-foreground mb-6"
          >
            Your civic contribution makes a difference. Thank you for helping improve our community!
          </motion.p>
        </div>

        {/* Issue Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Issue ID</span>
                <div className="flex items-center space-x-2">
                  <span className="font-mono text-sm">{issueId}</span>
                  <Button variant="ghost" size="icon" onClick={handleCopyId} className="w-6 h-6">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Category</span>
                <span className="text-sm capitalize">{reportData?.category}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Priority</span>
                <span className="text-sm capitalize">{reportData?.priority}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Location</span>
                <span className="text-xs text-right max-w-[60%]">{reportData?.location}</span>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Points Earned */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <Card className="bg-accent/10 border-accent/20">
            <CardContent className="p-4 text-center">
              <div className="text-3xl text-accent mb-1">+50</div>
              <div className="text-sm text-muted-foreground">Points Earned</div>
              <div className="text-xs text-muted-foreground mt-1">
                Total Points: {userData?.points || 1300}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="space-y-3"
        >
          <Button 
            onClick={handleTrack}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            <Eye className="w-5 h-5 mr-2" />
            Track Progress
          </Button>
          
          <div className="grid grid-cols-2 gap-3">
            <Button 
              onClick={handleReportAnother}
              variant="outline"
              className="h-12"
            >
              <Camera className="w-5 h-5 mr-2" />
              Report Another
            </Button>
            
            <Button 
              onClick={handleShare}
              variant="outline"
              className="h-12"
            >
              <Share className="w-5 h-5 mr-2" />
              Share
            </Button>
          </div>
        </motion.div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4">
              <h4 className="text-sm mb-2">🚀 What happens next?</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Your report is sent to local authorities</li>
                <li>• You'll get updates on progress</li>
                <li>• Community members can vote to prioritize</li>
                <li>• Earn bonus points when issue is resolved</li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Return to Dashboard */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <Button 
            variant="ghost" 
            onClick={() => setCurrentScreen('dashboard')}
            className="w-full"
          >
            Return to Dashboard
          </Button>
        </motion.div>
      </div>
    </div>
  );
}