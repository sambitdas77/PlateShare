import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import FoodCard from "@/components/food-card";
import { Search, Filter, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import type { FoodPostWithDonor } from "@shared/schema";

export default function FindFood() {
  const [searchTerm, setSearchTerm] = useState("");
  const [foodTypeFilter, setFoodTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  const { data: foodPosts, isLoading } = useQuery({
    queryKey: ["/api/food-posts"],
    refetchInterval: 30000, // Refresh every 30 seconds for real-time updates
  });

  // Filter and sort food posts
  const filteredAndSortedPosts = (foodPosts || [])
    .filter((post: FoodPostWithDonor) => {
      const matchesSearch = searchTerm === "" || 
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.description.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = foodTypeFilter === "all" || post.foodType === foodTypeFilter;
      
      return matchesSearch && matchesType;
    })
    .sort((a: FoodPostWithDonor, b: FoodPostWithDonor) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "expiring-soon":
          return new Date(a.availableUntil).getTime() - new Date(b.availableUntil).getTime();
        case "quantity-high":
          return b.quantity - a.quantity;
        case "quantity-low":
          return a.quantity - b.quantity;
        default:
          return 0;
      }
    });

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
        <h1 className="text-3xl font-bold mb-2">Find Available Food</h1>
        <p className="text-muted-foreground">
          Browse and reserve food donations from local donors. Help reduce waste while getting fresh meals.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="bg-muted p-6 rounded-lg mb-8">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="search"
              placeholder="Search food types, descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          
          <Select value={foodTypeFilter} onValueChange={setFoodTypeFilter}>
            <SelectTrigger className="w-full md:w-48" data-testid="select-food-type-filter">
              <SelectValue placeholder="All Food Types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Food Types</SelectItem>
              <SelectItem value="prepared_meals">Prepared Meals</SelectItem>
              <SelectItem value="baked_goods">Baked Goods</SelectItem>
              <SelectItem value="fresh_produce">Fresh Produce</SelectItem>
              <SelectItem value="dairy">Dairy Products</SelectItem>
              <SelectItem value="other">Other</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full md:w-48" data-testid="select-sort">
              <SelectValue placeholder="Sort By" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="expiring-soon">Expiring Soon</SelectItem>
              <SelectItem value="quantity-high">Most Servings</SelectItem>
              <SelectItem value="quantity-low">Least Servings</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Filter className="h-5 w-5 text-muted-foreground" />
          <span className="text-muted-foreground" data-testid="text-results-count">
            {filteredAndSortedPosts.length} food {filteredAndSortedPosts.length === 1 ? 'donation' : 'donations'} found
          </span>
        </div>
        {searchTerm && (
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => {
              setSearchTerm("");
              setFoodTypeFilter("all");
              setSortBy("newest");
            }}
            data-testid="button-clear-filters"
          >
            Clear Filters
          </Button>
        )}
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="h-64 bg-muted rounded-lg animate-pulse" />
          ))}
        </div>
      )}

      {/* Food Posts Grid */}
      {!isLoading && filteredAndSortedPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedPosts.map((foodPost) => (
            <FoodCard key={foodPost.id} foodPost={foodPost} />
          ))}
        </div>
      )}

      {/* No Results */}
      {!isLoading && filteredAndSortedPosts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🍽️</div>
          <h3 className="text-2xl font-semibold mb-2">No Food Found</h3>
          <p className="text-muted-foreground mb-6">
            {searchTerm || foodTypeFilter !== "all" 
              ? "Try adjusting your search criteria or filters."
              : "There are no food donations available at the moment. Check back soon!"}
          </p>
          {(searchTerm || foodTypeFilter !== "all") && (
            <Button 
              onClick={() => {
                setSearchTerm("");
                setFoodTypeFilter("all");
                setSortBy("newest");
              }}
              data-testid="button-view-all-results"
            >
              View All Available Food
            </Button>
          )}
        </div>
      )}

      {/* Call to Action */}
      {!isLoading && filteredAndSortedPosts.length > 0 && (
        <div className="text-center mt-12 p-8 bg-primary/5 rounded-lg">
          <h3 className="text-xl font-semibold mb-2">Want to Help More?</h3>
          <p className="text-muted-foreground mb-4">
            Share your own surplus food or invite others to join the platform
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild data-testid="button-donate-cta">
              <Link href="/donate">Post Food Donation</Link>
            </Button>
            <Button asChild variant="outline" data-testid="button-leaderboard-cta">
              <Link href="/leaderboard">View Community Impact</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
