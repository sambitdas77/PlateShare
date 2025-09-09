import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Home, HandHeart, Map as MapIcon } from "lucide-react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";

export default function Map() {
  const [selectedFilter, setSelectedFilter] = useState("all");

  const { data: foodPosts } = useQuery({
    queryKey: ["/api/food-posts"],
  });

  const activeDonations = foodPosts?.length || 0;
  const communityFridges = 8; // Mock data - would come from API
  const ngoCenter = 5; // Mock data - would come from API

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Button asChild variant="ghost" className="mb-4" data-testid="button-back">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
        <h1 className="text-3xl font-bold mb-2">Food Pickup Map</h1>
        <p className="text-muted-foreground">
          Interactive map showing food donation locations, community fridges, and NGO centers in your area.
        </p>
      </div>

      {/* Map Container */}
      <Card className="mb-8">
        <CardContent className="p-0">
          {/* Map Controls */}
          <div className="absolute top-4 left-4 z-10 bg-card p-3 rounded-lg shadow-sm border border-border">
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-primary rounded-full"></div>
                <span className="text-sm">Active Donations ({activeDonations})</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-accent rounded-full"></div>
                <span className="text-sm">Community Fridges ({communityFridges})</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-secondary rounded-full"></div>
                <span className="text-sm">NGO Centers ({ngoCenter})</span>
              </div>
            </div>
          </div>
          
          {/* Mock Map Interface */}
          <div className="relative h-96 bg-muted flex items-center justify-center rounded-t-lg">
            <div className="text-center">
              <MapIcon className="h-16 w-16 text-muted-foreground mb-4 mx-auto" />
              <p className="text-lg text-muted-foreground font-medium">Interactive Map View</p>
              <p className="text-sm text-muted-foreground">
                Showing pickup locations and community fridges
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Map integration with Google Maps or Mapbox would be implemented here
              </p>
            </div>
            
            {/* Mock Location Pins */}
            <div className="absolute top-20 left-20">
              <div className="bg-primary text-white p-2 rounded-full shadow-lg animate-bounce">
                <MapPin className="h-4 w-4" />
              </div>
            </div>
            <div className="absolute bottom-20 right-32">
              <div className="bg-accent text-white p-2 rounded-full shadow-lg">
                <Home className="h-4 w-4" />
              </div>
            </div>
            <div className="absolute top-32 right-20">
              <div className="bg-secondary text-white p-2 rounded-full shadow-lg">
                <HandHeart className="h-4 w-4" />
              </div>
            </div>
          </div>
          
          {/* Map Info Cards */}
          <div className="p-6 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div 
                className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedFilter === "donations" ? "bg-primary/10 border border-primary" : "bg-muted hover-elevate"
                }`}
                onClick={() => setSelectedFilter(selectedFilter === "donations" ? "all" : "donations")}
                data-testid="filter-donations"
              >
                <div className="bg-primary text-white p-2 rounded-full">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-medium">Active Donations</div>
                  <div className="text-sm text-muted-foreground">{activeDonations} locations</div>
                </div>
              </div>
              
              <div 
                className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedFilter === "fridges" ? "bg-accent/10 border border-accent" : "bg-muted hover-elevate"
                }`}
                onClick={() => setSelectedFilter(selectedFilter === "fridges" ? "all" : "fridges")}
                data-testid="filter-fridges"
              >
                <div className="bg-accent text-white p-2 rounded-full">
                  <Home className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-medium">Community Fridges</div>
                  <div className="text-sm text-muted-foreground">{communityFridges} locations</div>
                </div>
              </div>
              
              <div 
                className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedFilter === "ngos" ? "bg-secondary/10 border border-secondary" : "bg-muted hover-elevate"
                }`}
                onClick={() => setSelectedFilter(selectedFilter === "ngos" ? "all" : "ngos")}
                data-testid="filter-ngos"
              >
                <div className="bg-secondary text-white p-2 rounded-full">
                  <HandHeart className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-medium">NGO Centers</div>
                  <div className="text-sm text-muted-foreground">{ngoCenter} locations</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Nearby Active Donations */}
        {(selectedFilter === "all" || selectedFilter === "donations") && (
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <MapPin className="mr-2 h-5 w-5 text-primary" />
                Nearby Active Donations
              </h3>
              <div className="space-y-3">
                {foodPosts?.slice(0, 3).map((post, index) => (
                  <div key={post.id} className="flex items-start justify-between p-3 bg-muted rounded-lg">
                    <div className="flex-1">
                      <div className="font-medium">{post.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {post.pickupAddress.split(',').slice(0, 2).join(', ')}
                      </div>
                      <Badge className="text-xs mt-1" variant="secondary">
                        {post.quantity} servings
                      </Badge>
                    </div>
                    <div className="text-right text-sm text-muted-foreground">
                      {(index * 0.5 + 0.3).toFixed(1)} mi
                    </div>
                  </div>
                )) || (
                  <div className="text-center py-4 text-muted-foreground">
                    <MapPin className="h-8 w-8 mx-auto mb-2 opacity-50" />
                    <p>No active donations nearby</p>
                  </div>
                )}
              </div>
              <Button asChild className="w-full mt-4" data-testid="button-view-all-donations">
                <Link href="/find-food">View All Donations</Link>
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Community Resources */}
        {(selectedFilter === "all" || selectedFilter === "fridges" || selectedFilter === "ngos") && (
          <Card>
            <CardContent className="p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <Home className="mr-2 h-5 w-5 text-accent" />
                Community Resources
              </h3>
              <div className="space-y-3">
                {/* Mock Community Fridge */}
                <div className="flex items-start justify-between p-3 bg-muted rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">Community Fridge - Downtown</div>
                    <div className="text-sm text-muted-foreground">123 Main St, Downtown</div>
                    <Badge className="text-xs mt-1 bg-accent/10 text-accent">
                      24/7 Access
                    </Badge>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">0.8 mi</div>
                </div>

                {/* Mock NGO Center */}
                <div className="flex items-start justify-between p-3 bg-muted rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">Hope Community Center</div>
                    <div className="text-sm text-muted-foreground">456 Oak Ave, Midtown</div>
                    <Badge className="text-xs mt-1 bg-secondary/10 text-secondary">
                      Mon-Fri 9AM-5PM
                    </Badge>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">1.2 mi</div>
                </div>

                {/* Mock Community Kitchen */}
                <div className="flex items-start justify-between p-3 bg-muted rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium">City Community Kitchen</div>
                    <div className="text-sm text-muted-foreground">789 Pine St, Uptown</div>
                    <Badge className="text-xs mt-1 bg-primary/10 text-primary">
                      Meals: 12PM-2PM
                    </Badge>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">2.1 mi</div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Map Instructions */}
      <Card className="mt-6 bg-primary/5">
        <CardContent className="p-6">
          <h3 className="text-lg font-semibold mb-2">How to Use the Map</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
            <div>
              <p className="mb-2">
                <strong>🍽️ Food Donations:</strong> Click on green markers to see available food details and reserve items.
              </p>
              <p>
                <strong>🏠 Community Fridges:</strong> Blue markers show 24/7 accessible community fridges where you can take or leave food.
              </p>
            </div>
            <div>
              <p className="mb-2">
                <strong>🤝 NGO Centers:</strong> Yellow markers indicate partner organizations and community kitchens.
              </p>
              <p>
                <strong>📍 Real-time Updates:</strong> Map refreshes automatically to show the latest available food donations.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
