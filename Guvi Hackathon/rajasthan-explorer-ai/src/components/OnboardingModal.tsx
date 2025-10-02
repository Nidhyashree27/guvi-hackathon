import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Calendar, IndianRupee, MapPin, Heart, Camera, Mountain, Building2, Car, Plane } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface OnboardingModalProps {
  open: boolean;
  onClose: () => void;
  onComplete: (itinerary: any) => void;
}

const OnboardingModal = ({ open, onClose, onComplete }: OnboardingModalProps) => {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    travelers: 2,
    kids_ages: [] as number[],
    language: "en",
    preferences: [] as string[],
    budget: 50000,
    currency: "INR",
    start_date: "",
    end_date: "",
    region: "Rajasthan",
    max_daily_travel_minutes: 240
  });

  const preferences = [
    { id: "culture", label: "Cultural Heritage", icon: <Building2 className="w-4 h-4" /> },
    { id: "adventure", label: "Adventure", icon: <Mountain className="w-4 h-4" /> },
    { id: "photography", label: "Photography", icon: <Camera className="w-4 h-4" /> },
    { id: "romance", label: "Romantic", icon: <Heart className="w-4 h-4" /> },
    { id: "family", label: "Family-Friendly", icon: <Users className="w-4 h-4" /> },
    { id: "moderate_pace", label: "Moderate Pace", icon: <Car className="w-4 h-4" /> },
    { id: "luxury", label: "Luxury", icon: <Plane className="w-4 h-4" /> },
  ];

  const handlePreferenceToggle = (prefId: string) => {
    setFormData(prev => ({
      ...prev,
      preferences: prev.preferences.includes(prefId)
        ? prev.preferences.filter(p => p !== prefId)
        : [...prev.preferences, prefId]
    }));
  };

  const generateItinerary = async () => {
    setLoading(true);
    try {
      console.log("Generating itinerary with data:", formData);
      
      const { data, error } = await supabase.functions.invoke('generate-itinerary', {
        body: {
          userPreferences: {
            name: formData.name,
            travelers: formData.travelers,
            kids_ages: formData.kids_ages,
            language: formData.language,
            preferences: formData.preferences
          },
          constraints: {
            budget: formData.budget,
            currency: formData.currency,
            start_date: formData.start_date,
            end_date: formData.end_date,
            region: formData.region,
            max_daily_travel_minutes: formData.max_daily_travel_minutes
          }
        }
      });

      if (error) {
        throw new Error(error.message || 'Failed to generate itinerary');
      }

      if (!data?.success) {
        throw new Error(data?.error || 'Failed to generate itinerary');
      }

      setLoading(false);
      onComplete(data.itinerary);
      toast({
        title: "Itinerary Generated!",
        description: "Your personalized travel plan is ready to explore.",
      });
    } catch (error) {
      console.error("Error generating itinerary:", error);
      setLoading(false);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to generate itinerary. Please try again.",
        variant: "destructive",
      });
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Your Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <Label htmlFor="travelers">Number of Travelers</Label>
                <Select
                  value={formData.travelers.toString()}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, travelers: parseInt(value) }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'Person' : 'People'}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="start_date">Start Date</Label>
                <Input
                  id="start_date"
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData(prev => ({ ...prev, start_date: e.target.value }))}
                />
              </div>
              <div>
                <Label htmlFor="end_date">End Date</Label>
                <Input
                  id="end_date"
                  type="date"
                  value={formData.end_date}
                  onChange={(e) => setFormData(prev => ({ ...prev, end_date: e.target.value }))}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="budget">Budget (₹)</Label>
              <Input
                id="budget"
                type="number"
                value={formData.budget}
                onChange={(e) => setFormData(prev => ({ ...prev, budget: parseInt(e.target.value) || 0 }))}
                placeholder="Enter total budget"
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label>Preferred Region</Label>
              <Select
                value={formData.region}
                onValueChange={(value) => setFormData(prev => ({ ...prev, region: value }))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Rajasthan">Rajasthan</SelectItem>
                  <SelectItem value="Kerala">Kerala</SelectItem>
                  <SelectItem value="Himachal Pradesh">Himachal Pradesh</SelectItem>
                  <SelectItem value="Goa">Goa</SelectItem>
                  <SelectItem value="Karnataka">Karnataka</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label>Travel Preferences</Label>
              <div className="grid grid-cols-2 gap-3 mt-2">
                {preferences.map((pref) => (
                  <Card
                    key={pref.id}
                    className={`cursor-pointer transition-all duration-200 ${
                      formData.preferences.includes(pref.id)
                        ? 'bg-gradient-hero text-primary-foreground border-primary'
                        : 'hover:border-primary'
                    }`}
                    onClick={() => handlePreferenceToggle(pref.id)}
                  >
                    <CardContent className="p-3">
                      <div className="flex items-center gap-2">
                        {pref.icon}
                        <span className="text-sm font-medium">{pref.label}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <Card className="bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Your Trip Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <strong>Destination:</strong> {formData.region}
                  </div>
                  <div>
                    <strong>Travelers:</strong> {formData.travelers} people
                  </div>
                  <div>
                    <strong>Duration:</strong> {
                      formData.start_date && formData.end_date
                        ? Math.ceil((new Date(formData.end_date).getTime() - new Date(formData.start_date).getTime()) / (1000 * 60 * 60 * 24))
                        : 0
                    } days
                  </div>
                  <div>
                    <strong>Budget:</strong> ₹{formData.budget.toLocaleString()}
                  </div>
                </div>
                
                <div>
                  <strong>Preferences:</strong>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {formData.preferences.map(pref => (
                      <Badge key={pref} variant="secondary">
                        {preferences.find(p => p.id === pref)?.label}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Ready to generate your personalized itinerary? Our AI will create a detailed plan just for you.
              </p>
              <Button
                onClick={generateItinerary}
                disabled={loading}
                className="bg-gradient-hero text-primary-foreground hover:shadow-glow transition-all duration-300"
                size="lg"
              >
                {loading ? "Generating Your Trip..." : "Generate Itinerary"}
              </Button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">
            Plan Your Perfect Indian Journey
          </DialogTitle>
          <div className="flex items-center gap-2 mt-2">
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className={`h-2 flex-1 rounded-full transition-colors ${
                  num <= step ? 'bg-gradient-hero' : 'bg-muted'
                }`}
              />
            ))}
          </div>
        </DialogHeader>

        <div className="py-6">
          {renderStep()}
        </div>

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={() => step > 1 ? setStep(step - 1) : onClose()}
          >
            {step > 1 ? 'Previous' : 'Cancel'}
          </Button>
          
          {step < 3 && (
            <Button
              onClick={() => setStep(step + 1)}
              disabled={
                (step === 1 && (!formData.name || !formData.start_date || !formData.end_date)) ||
                (step === 2 && formData.preferences.length === 0)
              }
              className="bg-gradient-hero text-primary-foreground"
            >
              Next
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OnboardingModal;