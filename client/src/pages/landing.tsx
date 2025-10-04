import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Plus, Utensils, MapPin, Star, 
  Users, Heart, TreePine, Award 
} from "lucide-react";
import AuthModal from "@/components/auth/auth-modal";

export default function Landing() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const handleAuthClick = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-bg text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Reduce Food Waste,<br/>
            <span className="text-secondary">Feed Communities</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            Connect surplus food from restaurants and events with NGOs and volunteers. 
            Every meal shared makes a difference in fighting hunger and reducing waste.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="bg-white text-black hover:bg-gray-100 font-semibold" 
              data-testid="button-login"
              onClick={() => handleAuthClick('register')}
            >
              <Users className="mr-2 h-5 w-5" />
              Join PlateShare
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10" data-testid="button-learn-more">
              <a href="#features">
                <Heart className="mr-2 h-5 w-5" />
                Learn More
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How PlateShare Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Donate Food */}
            <Card className="card-hover" data-testid="card-donate-feature">
              <CardContent className="p-6 text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Plus className="text-primary text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Share Surplus Food</h3>
                <p className="text-muted-foreground">
                  Restaurants, events, and individuals can easily post details about available surplus food for pickup.
                </p>
              </CardContent>
            </Card>

            {/* Find Food */}
            <Card className="card-hover" data-testid="card-find-feature">
              <CardContent className="p-6 text-center">
                <div className="bg-secondary/10 w-16 h-16 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Utensils className="text-secondary text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Find Available Food</h3>
                <p className="text-muted-foreground">
                  NGOs and volunteers can search for food donations near them and coordinate pickups with donors.
                </p>
              </CardContent>
            </Card>

            {/* Map Integration */}
            <Card className="card-hover" data-testid="card-map-feature">
              <CardContent className="p-6 text-center">
                <div className="bg-accent/10 w-16 h-16 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <MapPin className="text-accent text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Interactive Map</h3>
                <p className="text-muted-foreground">
                  View pickup locations on an interactive map to find food donations in your area quickly.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Join Our Growing Community</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Be part of a movement that's making a real difference in reducing food waste and fighting hunger
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Community Impact */}
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Users className="text-primary text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-primary mb-2">Growing Community</h3>
                <p className="text-muted-foreground">
                  Join restaurants, NGOs, and volunteers working together to reduce food waste
                </p>
              </CardContent>
            </Card>

            {/* Environmental Impact */}
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="bg-secondary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <TreePine className="text-secondary text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-2">Environmental Impact</h3>
                <p className="text-muted-foreground">
                  Every shared meal helps reduce food waste and benefits our environment
                </p>
              </CardContent>
            </Card>

            {/* Gamification */}
            <Card className="text-center">
              <CardContent className="p-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                  <Award className="text-accent text-xl" />
                </div>
                <h3 className="text-2xl font-bold text-accent mb-2">Earn Recognition</h3>
                <p className="text-muted-foreground">
                  Get points and badges for your contributions to the community
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join PlateShare today and help create a world with less food waste and more shared meals
          </p>
          <Button 
            size="lg" 
            className="bg-white text-black hover:bg-gray-100 font-semibold" 
            data-testid="button-join-cta"
            onClick={() => handleAuthClick('register')}
          >
            <Users className="mr-2 h-5 w-5" />
            Join PlateShare Now
          </Button>
        </div>
      </section>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultMode={authMode}
      />
    </div>
  );
}