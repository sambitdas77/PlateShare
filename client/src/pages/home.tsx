import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";
import StatsDisplay from "@/components/stats-display";
import FoodCard from "@/components/food-card";
import { 
  Plus, Bell, MapPin, Star, 
  Utensils, Home as HomeIcon, TrendingUp 
} from "lucide-react";

export default function Home() {
  const { data: profile } = useQuery({
    queryKey: ["/api/profile"],
  });

  const { data: recentFoodPosts } = useQuery({
    queryKey: ["/api/food-posts"],
  });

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
            <Button asChild size="lg" variant="outline" className="bg-transparent border-black text-black hover:bg-black/10" data-testid="button-donate-hero">
              <Link href="/donate">
                <Plus className="mr-2 h-5 w-5" />
                Donate Food
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white/10" data-testid="button-find-hero">
              <Link href="/find-food">
                <Utensils className="mr-2 h-5 w-5" />
                Find Food
              </Link>
            </Button>
          </div>
          
          {/* Stats */}
          <div className="mt-16">
            <StatsDisplay />
          </div>
        </div>
      </section>

      {/* Quick Actions Dashboard */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Quick Actions</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Post Food Card */}
            <Card className="card-hover" data-testid="card-post-food">
              <CardContent className="p-6">
                <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Plus className="text-primary text-xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Post Surplus Food</h3>
                <p className="text-muted-foreground text-sm mb-4">Share details about available food for pickup</p>
                <Button asChild className="w-full" data-testid="button-create-post">
                  <Link href="/donate">Create Post</Link>
                </Button>
              </CardContent>
            </Card>

            {/* View Food Card */}
            <Card className="card-hover" data-testid="card-find-food">
              <CardContent className="p-6">
                <div className="bg-accent/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Bell className="text-accent text-xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Find Available Food</h3>
                <p className="text-muted-foreground text-sm mb-4">Browse and reserve food donations near you</p>
                <Button asChild variant="outline" className="w-full" data-testid="button-browse-food">
                  <Link href="/find-food">Browse Food</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Map View Card */}
            <Card className="card-hover" data-testid="card-map">
              <CardContent className="p-6">
                <div className="bg-secondary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <MapPin className="text-secondary text-xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Pickup Locations</h3>
                <p className="text-muted-foreground text-sm mb-4">Interactive map of available food locations</p>
                <Button asChild variant="outline" className="w-full" data-testid="button-view-map">
                  <Link href="/map">View Map</Link>
                </Button>
              </CardContent>
            </Card>

            {/* Points Card */}
            <Card className="card-hover" data-testid="card-impact">
              <CardContent className="p-6">
                <div className="bg-gradient-to-r from-secondary to-primary w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Star className="text-white text-xl" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Your Impact</h3>
                <p className="text-muted-foreground text-sm mb-2">Points earned this month</p>
                {profile ? (
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary" data-testid="text-monthly-points">
                      {profile.points}
                    </span>
                    <Button asChild variant="outline" size="sm" data-testid="button-leaderboard">
                      <Link href="/leaderboard">View Ranking</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-12">
                    <span className="text-muted-foreground">Sign in to view</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Food Posts */}
      {recentFoodPosts && recentFoodPosts.length > 0 && (
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold">Recent Food Donations</h2>
              <Button asChild variant="outline" data-testid="button-view-all">
                <Link href="/find-food">View All</Link>
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {recentFoodPosts.slice(0, 3).map((foodPost) => (
                <FoodCard key={foodPost.id} foodPost={foodPost} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Call to Action */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of donors and volunteers in the fight against food waste
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" data-testid="button-get-started">
              <Link href="/donate">Get Started</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="bg-transparent border-black text-black hover:bg-black/10" data-testid="button-learn-more">
              <Link href="/leaderboard">View Leaderboard</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
