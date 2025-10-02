import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Users, Calendar, Sparkles, Star, Clock } from "lucide-react";
import heroImage from "@/assets/hero-rajasthan.jpg";
import OnboardingModal from "@/components/OnboardingModal";
import ItineraryViewer from "@/components/ItineraryViewer";

const Index = () => {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [currentItinerary, setCurrentItinerary] = useState(null);

  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI-Powered Planning",
      description: "Smart itineraries crafted by advanced AI, tailored to your preferences and budget"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Local Expertise",
      description: "Discover hidden gems and authentic experiences across India's rich heritage"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Family-Friendly",
      description: "Perfect for families, couples, and solo travelers with customized recommendations"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Real-time Updates",
      description: "Adaptive planning that adjusts to changes and keeps your journey smooth"
    }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      rating: 5,
      text: "Our Rajasthan trip was magical! The AI understood our family needs perfectly."
    },
    {
      name: "Amit Patel",
      location: "Delhi",
      rating: 5,
      text: "Discovered places we never would have found on our own. Incredible experience!"
    },
    {
      name: "Sarah Johnson",
      location: "London",
      rating: 5,
      text: "As first-time visitors to India, this platform made everything seamless and safe."
    }
  ];

  if (currentItinerary) {
    return <ItineraryViewer itinerary={currentItinerary} onBack={() => setCurrentItinerary(null)} />;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-black/40" />
        
        <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            Discover India with
            <span className="block bg-gradient-to-r from-primary-glow to-heritage bg-clip-text text-transparent">
              AI-Powered Magic
            </span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 animate-slide-up delay-200">
            Experience the beauty of India through personalized itineraries crafted by advanced AI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up delay-400">
            <Button 
              size="lg" 
              className="bg-gradient-hero text-primary-foreground hover:shadow-glow transition-all duration-300 text-lg px-8 py-4"
              onClick={() => setShowOnboarding(true)}
            >
              Plan Your Journey
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-foreground transition-all duration-300 text-lg px-8 py-4"
            >
              View Sample Trip
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Why Choose Our Platform?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Combining cutting-edge AI with deep local knowledge to create unforgettable travel experiences
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="group hover:shadow-glow transition-all duration-300 bg-gradient-card border-0">
                <CardHeader className="text-center">
                  <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center text-primary-foreground mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Sample Destinations */}
      <section className="py-20 px-6 bg-gradient-subtle">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Popular Destinations</h2>
            <p className="text-xl text-muted-foreground">
              Explore India's most captivating regions with AI-curated experiences
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {["Rajasthan Royal Heritage", "Kerala Backwaters", "Himachal Adventures"].map((destination, index) => (
              <Card key={index} className="group cursor-pointer hover:shadow-glow transition-all duration-300 overflow-hidden">
                <div className="h-48 bg-gradient-hero"></div>
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors">{destination}</CardTitle>
                  <CardDescription>7-10 days • From ₹35,000</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Traveler Stories</h2>
            <p className="text-xl text-muted-foreground">
              Real experiences from families who trusted us with their Indian adventure
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="bg-gradient-card border-0 shadow-card">
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                    ))}
                  </div>
                  <CardDescription className="text-base leading-relaxed">
                    "{testimonial.text}"
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.location}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-hero text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready for Your Indian Adventure?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of travelers who have discovered India through our AI-powered platform
          </p>
          <Button 
            size="lg" 
            variant="secondary"
            className="text-lg px-8 py-4 hover:scale-105 transition-all duration-300"
            onClick={() => setShowOnboarding(true)}
          >
            Start Planning Now
          </Button>
        </div>
      </section>

      <OnboardingModal 
        open={showOnboarding} 
        onClose={() => setShowOnboarding(false)}
        onComplete={(itinerary) => {
          setCurrentItinerary(itinerary);
          setShowOnboarding(false);
        }}
      />
    </div>
  );
};

export default Index;