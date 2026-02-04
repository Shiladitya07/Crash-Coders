import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent } from '../ui/card';
import { ArrowLeft, MapPin, Navigation, Edit } from 'lucide-react';

interface LocationConfirmationProps {
  setCurrentScreen: (screen: any) => void;
  reportData: any;
  setReportData: (data: any) => void;
}

export function LocationConfirmation({ setCurrentScreen, reportData, setReportData }: LocationConfirmationProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [address, setAddress] = useState(reportData?.location || 'MG Road, Koramangala, Bangalore');

  const handleConfirm = () => {
    const updatedData = {
      ...reportData,
      location: address,
      coordinates: { lat: 12.9352, lng: 77.6245 }
    };
    setReportData(updatedData);
    setCurrentScreen('submission-success');
  };

  const handleGetCurrentLocation = () => {
    // Mock GPS location
    setAddress('123 MG Road, Near Coffee Day, Koramangala 4th Block, Bangalore - 560034');
    setIsEditing(false);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center p-4 bg-card border-b">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setCurrentScreen('issue-details')}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h2 className="ml-4">Confirm Location</h2>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-6">
        {/* Map View */}
        <Card className="h-64 bg-muted flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <MapPin className="w-12 h-12 mx-auto mb-2 text-primary" />
            <p className="text-sm">Interactive Map</p>
            <p className="text-xs">Tap to adjust pin location</p>
          </div>
        </Card>

        {/* GPS Button */}
        <Button 
          onClick={handleGetCurrentLocation}
          variant="outline"
          className="w-full h-12"
        >
          <Navigation className="w-5 h-5 mr-2" />
          Use Current Location
        </Button>

        {/* Address Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Label>Address Details</Label>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
          </div>

          {isEditing ? (
            <div className="space-y-3">
              <Input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter complete address"
                className="min-h-[80px]"
              />
              <div className="flex space-x-2">
                <Button 
                  variant="outline" 
                  onClick={() => setIsEditing(false)}
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={() => setIsEditing(false)}
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Save
                </Button>
              </div>
            </div>
          ) : (
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-5 h-5 text-primary mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm">{address}</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Coordinates: 12.9352°N, 77.6245°E
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Location Accuracy */}
        <Card className="bg-secondary/10 border-secondary/20">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-secondary rounded-full"></div>
              <span className="text-sm">High accuracy GPS signal</span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Location accuracy: ±3 meters
            </p>
          </CardContent>
        </Card>

        {/* Important Note */}
        <Card className="bg-accent/10 border-accent/20">
          <CardContent className="p-4">
            <h4 className="text-sm mb-2">📍 Location Tips</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Ensure the pin is exactly on the issue location</li>
              <li>• Include nearby landmarks in address</li>
              <li>• Double-check street name and area</li>
              <li>• This helps authorities find and fix the issue faster</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Confirm Button */}
      <div className="p-4 bg-card border-t">
        <Button 
          onClick={handleConfirm}
          className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Confirm & Submit Report
        </Button>
      </div>
    </div>
  );
}