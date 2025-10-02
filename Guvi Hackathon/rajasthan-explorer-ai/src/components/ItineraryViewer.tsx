import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  ArrowLeft, 
  MapPin, 
  Clock, 
  IndianRupee, 
  Users, 
  Calendar,
  Edit3,
  Download,
  Share2,
  Star,
  Utensils,
  Bed,
  Camera
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Activity {
  time: string;
  name: string;
  duration: string;
  cost: number;
}

interface Day {
  day: number;
  city: string;
  title: string;
  activities: Activity[];
  accommodation: string;
  meals: string[];
}

interface Itinerary {
  id: string;
  title: string;
  duration: number;
  budget: number;
  travelers: number;
  summary: string;
  ai_content?: string;
  days: Day[];
  budget_breakdown?: {
    activities: number;
    accommodation: number;
    food: number;
    transportation: number;
  };
  travel_tips?: string[];
  emergency_info?: {
    tourist_helpline: string;
    police: string;
    medical: string;
    fire: string;
  };
}

interface ItineraryViewerProps {
  itinerary: Itinerary;
  onBack: () => void;
}

const ItineraryViewer = ({ itinerary, onBack }: ItineraryViewerProps) => {
  const { toast } = useToast();
  const [selectedDay, setSelectedDay] = useState<Day | null>(null);
  const [showReplanModal, setShowReplanModal] = useState(false);

  const totalCost = itinerary.days.reduce((total, day) => 
    total + day.activities.reduce((dayTotal, activity) => dayTotal + activity.cost, 0), 0
  );

  const handleReplan = () => {
    toast({
      title: "Replanning Trip",
      description: "AI is updating your itinerary with new suggestions...",
    });
    setShowReplanModal(false);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`Check out my ${itinerary.title} trip plan!`);
    toast({
      title: "Link Copied",
      description: "Trip link copied to clipboard",
    });
  };

  const handleDownload = () => {
    toast({
      title: "Downloading",
      description: "Your itinerary PDF is being prepared...",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-hero text-primary-foreground">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-primary-foreground hover:bg-white/20"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Planning
            </Button>
            
            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={handleShare}
                className="text-primary-foreground hover:bg-white/20"
              >
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button
                variant="ghost"
                onClick={handleDownload}
                className="text-primary-foreground hover:bg-white/20"
              >
                <Download className="w-4 h-4 mr-2" />
                Download
              </Button>
              <Button
                variant="ghost"
                onClick={() => setShowReplanModal(true)}
                className="text-primary-foreground hover:bg-white/20"
              >
                <Edit3 className="w-4 h-4 mr-2" />
                Replan
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">{itinerary.title}</h1>
              <p className="text-lg opacity-90 mb-6">{itinerary.summary}</p>
              
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1">
                  <Calendar className="w-4 h-4" />
                  {itinerary.duration} days
                </div>
                <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1">
                  <Users className="w-4 h-4" />
                  {itinerary.travelers} travelers
                </div>
                <div className="flex items-center gap-2 bg-white/20 rounded-full px-3 py-1">
                  <IndianRupee className="w-4 h-4" />
                  ₹{itinerary.budget.toLocaleString()}
                </div>
              </div>
            </div>

            <Card className="bg-white/10 border-white/20 text-primary-foreground">
              <CardHeader>
                <CardTitle className="text-lg">Trip Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Total Activities Cost:</span>
                    <span>₹{totalCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Est. Daily Budget:</span>
                    <span>₹{Math.round(itinerary.budget / itinerary.duration).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Budget Remaining:</span>
                    <span className="text-primary-glow">₹{(itinerary.budget - totalCost).toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Itinerary Days */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Days List */}
          <div className="lg:col-span-2 space-y-6">
            {itinerary.days.map((day, index) => (
              <Card key={day.day} className="group hover:shadow-glow transition-all duration-300 bg-gradient-card border-0">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-hero text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                          {day.day}
                        </div>
                        {day.city} - {day.title}
                      </CardTitle>
                      <CardDescription className="mt-2 flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {day.city}
                      </CardDescription>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedDay(day)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      View Details
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Activities Timeline */}
                    <div className="space-y-3">
                      {day.activities.map((activity, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-3 bg-background/50 rounded-lg">
                          <div className="text-sm font-mono bg-accent text-accent-foreground px-2 py-1 rounded">
                            {activity.time}
                          </div>
                          <div className="flex-1">
                            <div className="font-medium">{activity.name}</div>
                            <div className="text-sm text-muted-foreground flex items-center gap-4">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" />
                                {activity.duration}
                              </span>
                              <span className="flex items-center gap-1">
                                <IndianRupee className="w-3 h-3" />
                                ₹{activity.cost}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <Separator />

                    {/* Accommodation & Meals */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <Bed className="w-4 h-4 text-muted-foreground" />
                        <span>{day.accommodation}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Utensils className="w-4 h-4 text-muted-foreground" />
                        <span>{day.meals.length} meals planned</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={() => setShowReplanModal(true)}>
                  <Edit3 className="w-4 h-4 mr-2" />
                  Modify Trip
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Camera className="w-4 h-4 mr-2" />
                  Add to Gallery
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Star className="w-4 h-4 mr-2" />
                  Save as Template
                </Button>
              </CardContent>
            </Card>

            {/* Budget Breakdown */}
            <Card className="bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="text-lg">Budget Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span>Activities & Tours:</span>
                    <span>₹{totalCost.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Est. Food & Transport:</span>
                    <span>₹{Math.round((itinerary.budget - totalCost) * 0.6).toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Accommodation:</span>
                    <span>₹{Math.round((itinerary.budget - totalCost) * 0.4).toLocaleString()}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-medium">
                    <span>Total Budget:</span>
                    <span>₹{itinerary.budget.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Travel Tips */}
            <Card className="bg-gradient-card border-0">
              <CardHeader>
                <CardTitle className="text-lg">Travel Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>• Book accommodations 2-3 weeks in advance</p>
                  <p>• Carry valid ID for all monument visits</p>
                  <p>• Best time to visit: Oct-Mar</p>
                  <p>• Download offline maps before travel</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Day Detail Modal */}
      <Dialog open={!!selectedDay} onOpenChange={() => setSelectedDay(null)}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              Day {selectedDay?.day} - {selectedDay?.city}
            </DialogTitle>
          </DialogHeader>
          
          {selectedDay && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-semibold">Daily Schedule</h3>
                {selectedDay.activities.map((activity, idx) => (
                  <div key={idx} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{activity.name}</h4>
                      <Badge variant="secondary">₹{activity.cost}</Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{activity.time}</span>
                      <span>•</span>
                      <span>{activity.duration}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <h3 className="font-semibold mb-2">Accommodation</h3>
                <p className="text-muted-foreground">{selectedDay.accommodation}</p>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Recommended Meals</h3>
                <ul className="space-y-1">
                  {selectedDay.meals.map((meal, idx) => (
                    <li key={idx} className="text-muted-foreground">• {meal}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Replan Modal */}
      <Dialog open={showReplanModal} onOpenChange={setShowReplanModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Replan Your Trip</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <p className="text-muted-foreground">
              What would you like to adjust about your itinerary?
            </p>
            
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start" onClick={handleReplan}>
                Change budget or duration
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handleReplan}>
                Add more cultural activities
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handleReplan}>
                Include more adventure activities
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handleReplan}>
                Optimize for family-friendly options
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ItineraryViewer;