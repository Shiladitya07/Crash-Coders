import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Card, CardContent } from '../ui/card';
import { ArrowLeft, MapPin, AlertCircle, AlertTriangle, Zap } from 'lucide-react';

interface IssueDetailsProps {
  setCurrentScreen: (screen: any) => void;
  reportData: any;
  setReportData: (data: any) => void;
}

export function IssueDetails({ setCurrentScreen, reportData, setReportData }: IssueDetailsProps) {
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');

  const categories = [
    'Pothole',
    'Garbage/Sanitation',
    'Streetlight',
    'Water Supply',
    'Traffic Signal',
    'Road Damage',
    'Drainage',
    'Public Transport',
    'Other'
  ];

  const priorities = [
    { value: 'low', label: 'Low', icon: AlertCircle, color: 'text-green-500' },
    { value: 'medium', label: 'Medium', icon: AlertTriangle, color: 'text-yellow-500' },
    { value: 'high', label: 'High', icon: Zap, color: 'text-red-500' }
  ];

  const handleContinue = () => {
    const updatedData = {
      ...reportData,
      category,
      description,
      priority,
      location: 'MG Road, Koramangala, Bangalore',
      coordinates: { lat: 12.9352, lng: 77.6245 }
    };
    setReportData(updatedData);
    setCurrentScreen('location-confirmation');
  };

  const isFormValid = category && description.trim().length > 10;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center p-4 bg-card border-b">
        <Button 
          variant="ghost" 
          size="icon"
          onClick={() => setCurrentScreen('report-issue')}
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <h2 className="ml-4">Issue Details</h2>
      </div>

      {/* Content */}
      <div className="flex-1 p-4 space-y-6">
        {/* Photo Preview */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              {reportData?.image && (
                <img 
                  src={reportData.image} 
                  alt="Issue photo" 
                  className="w-20 h-15 object-cover rounded-lg border"
                />
              )}
              <div className="flex-1">
                <h3 className="text-sm">Photo captured</h3>
                <p className="text-xs text-muted-foreground">
                  {new Date(reportData?.timestamp).toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category Selection */}
        <div className="space-y-2">
          <Label htmlFor="category">Category *</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Select issue category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat.toLowerCase()}>
                  {cat}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Description *</Label>
          <Textarea
            id="description"
            placeholder="Describe the issue in detail..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[100px]"
          />
          <p className="text-xs text-muted-foreground">
            {description.length}/500 characters (minimum 10)
          </p>
        </div>

        {/* Priority */}
        <div className="space-y-3">
          <Label>Priority Level</Label>
          <div className="grid grid-cols-3 gap-2">
            {priorities.map((priorityOption) => (
              <Button
                key={priorityOption.value}
                variant={priority === priorityOption.value ? "default" : "outline"}
                onClick={() => setPriority(priorityOption.value)}
                className="flex flex-col space-y-1 h-auto py-3"
              >
                <priorityOption.icon className={`w-5 h-5 ${priorityOption.color}`} />
                <span className="text-xs">{priorityOption.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Auto-detected Location */}
        <Card className="bg-muted/50">
          <CardContent className="p-4">
            <div className="flex items-start space-x-3">
              <MapPin className="w-5 h-5 text-primary mt-0.5" />
              <div className="flex-1">
                <h4 className="text-sm">Auto-detected Location</h4>
                <p className="text-sm text-muted-foreground">
                  MG Road, Koramangala, Bangalore
                </p>
                <Button 
                  variant="link" 
                  className="p-0 h-auto text-primary text-xs"
                  onClick={() => setCurrentScreen('location-confirmation')}
                >
                  Edit location
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tips */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="p-4">
            <h4 className="text-sm mb-2">💡 Tips for better reports</h4>
            <ul className="text-xs text-muted-foreground space-y-1">
              <li>• Be specific about the exact location</li>
              <li>• Mention any safety concerns</li>
              <li>• Include landmark references</li>
              <li>• Describe the impact on community</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Continue Button */}
      <div className="p-4 bg-card border-t">
        <Button 
          onClick={handleContinue}
          disabled={!isFormValid}
          className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Continue to Location
        </Button>
      </div>
    </div>
  );
}