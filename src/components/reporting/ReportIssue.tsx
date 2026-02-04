import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent } from '../ui/card';
import { ArrowLeft, Camera, Image, Zap, ZapOff, RotateCcw } from 'lucide-react';

interface ReportIssueProps {
  setCurrentScreen: (screen: any) => void;
  setReportData: (data: any) => void;
}

export function ReportIssue({ setCurrentScreen, setReportData }: ReportIssueProps) {
  const [flashEnabled, setFlashEnabled] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);

  const handleCapture = () => {
    // Mock image capture
    const mockImageUrl = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjE1MCIgZmlsbD0iI2Y1ZjVmNSIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LWZhbWlseT0ibW9ub3NwYWNlIiBmb250LXNpemU9IjE0cHgiIGZpbGw9IiM5OTkiPkNhcHR1cmVkIEltYWdlPC90ZXh0Pjwvc3ZnPg==';
    setCapturedImage(mockImageUrl);
  };

  const handleContinue = () => {
    setReportData({
      image: capturedImage,
      timestamp: new Date().toISOString(),
    });
    setCurrentScreen('issue-details');
  };

  const handleRetake = () => {
    setCapturedImage(null);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-black/50 text-white relative z-10">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setCurrentScreen('dashboard')}
          className="text-white hover:bg-white/20"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h2 className="text-white">Report Issue</h2>
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setFlashEnabled(!flashEnabled)}
          className="text-white hover:bg-white/20"
        >
          {flashEnabled ? (
            <Zap className="w-6 h-6" />
          ) : (
            <ZapOff className="w-6 h-6" />
          )}
        </Button>
      </div>

      {/* Camera View */}
      <div className="flex-1 relative">
        {capturedImage ? (
          <div className="h-full flex items-center justify-center bg-gray-900">
            <img 
              src={capturedImage} 
              alt="Captured issue" 
              className="max-w-full max-h-full object-contain"
            />
          </div>
        ) : (
          <div className="h-full bg-gray-900 flex items-center justify-center">
            <div className="text-center text-white/70">
              <Camera className="w-16 h-16 mx-auto mb-4" />
              <p>Point camera at the issue</p>
              <p className="text-sm mt-2">Make sure the issue is clearly visible</p>
            </div>
          </div>
        )}

        {/* Camera overlay grid */}
        {!capturedImage && (
          <div className="absolute inset-0 pointer-events-none">
            <div className="h-full w-full" style={{
              backgroundImage: `
                linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
              `,
              backgroundSize: '33.33% 33.33%'
            }}></div>
          </div>
        )}
      </div>

      {/* Bottom Controls */}
      <div className="p-6 bg-black/50">
        {capturedImage ? (
          <div className="space-y-4">
            <div className="flex space-x-4">
              <Button 
                variant="outline"
                onClick={handleRetake}
                className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Retake
              </Button>
              <Button 
                onClick={handleContinue}
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                Continue
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center space-x-8">
            <Button 
              variant="outline"
              size="icon"
              className="w-12 h-12 rounded-full bg-white/10 border-white/20 text-white hover:bg-white/20"
            >
              <Image className="w-6 h-6" />
            </Button>
            
            <Button 
              onClick={handleCapture}
              size="icon"
              className="w-20 h-20 rounded-full bg-white border-4 border-white/50 hover:bg-white/90"
            >
              <div className="w-16 h-16 rounded-full bg-white"></div>
            </Button>
            
            <div className="w-12 h-12"></div>
          </div>
        )}
      </div>

      {/* Instructions */}
      <Card className="mx-4 mb-4 bg-white/10 border-white/20">
        <CardContent className="p-4">
          <div className="text-white text-sm space-y-2">
            <p>📷 <strong>Take a clear photo</strong> of the issue</p>
            <p>📍 <strong>Include landmarks</strong> for easy identification</p>
            <p>☀️ <strong>Ensure good lighting</strong> for better visibility</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}