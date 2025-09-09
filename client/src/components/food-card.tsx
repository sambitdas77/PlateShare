import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Clock, MapPin } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { FoodPostWithDonor } from "@shared/schema";

interface FoodCardProps {
  foodPost: FoodPostWithDonor;
}

const foodTypeColors = {
  prepared_meals: "bg-primary/10 text-primary",
  baked_goods: "bg-secondary/10 text-secondary",
  fresh_produce: "bg-accent/10 text-accent",
  dairy: "bg-purple-100 text-purple-800",
  other: "bg-muted text-muted-foreground",
};

const foodTypeLabels = {
  prepared_meals: "Prepared Meals",
  baked_goods: "Baked Goods", 
  fresh_produce: "Fresh Produce",
  dairy: "Dairy Products",
  other: "Other",
};

export default function FoodCard({ foodPost }: FoodCardProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const reserveMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("POST", "/api/reservations", {
        foodPostId: foodPost.id,
        notes: ""
      });
    },
    onSuccess: () => {
      toast({
        title: "Reservation Successful!",
        description: "You have reserved this food. Check your profile for pickup details.",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/food-posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/my-reservations"] });
    },
    onError: (error: any) => {
      toast({
        title: "Reservation Failed",
        description: error.message || "Unable to reserve this food item.",
        variant: "destructive",
      });
    },
  });

  const timeLeft = () => {
    const now = new Date();
    const available = new Date(foodPost.availableUntil);
    const diff = available.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours <= 0) return "Expired";
    if (hours < 24) return `${hours} hrs left`;
    return `${Math.floor(hours / 24)} days left`;
  };

  const isExpired = new Date() > new Date(foodPost.availableUntil);
  const isUnavailable = !foodPost.isActive || foodPost.isReserved || isExpired;

  return (
    <Card className="card-hover" data-testid={`card-food-${foodPost.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <Badge 
            className={foodTypeColors[foodPost.foodType as keyof typeof foodTypeColors] || foodTypeColors.other}
            data-testid="badge-food-type"
          >
            {foodTypeLabels[foodPost.foodType as keyof typeof foodTypeLabels] || "Other"}
          </Badge>
          <span className="text-sm text-muted-foreground" data-testid="text-time-posted">
            {new Date(foodPost.createdAt).toLocaleDateString()}
          </span>
        </div>
        
        <h3 className="text-lg font-semibold mb-2" data-testid="text-food-title">
          {foodPost.title}
        </h3>
        <p className="text-muted-foreground text-sm mb-4" data-testid="text-food-description">
          {foodPost.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <div className="flex items-center" data-testid="text-servings">
              <Users className="text-muted-foreground mr-1 w-4 h-4" />
              <span className="text-sm">~{foodPost.quantity} servings</span>
            </div>
            <div className="flex items-center" data-testid="text-time-left">
              <Clock className="text-muted-foreground mr-1 w-4 h-4" />
              <span className={`text-sm ${isExpired ? "text-destructive" : ""}`}>
                {timeLeft()}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center" data-testid="text-location">
            <MapPin className="text-muted-foreground mr-1 w-4 h-4" />
            <span className="text-sm text-muted-foreground">
              {foodPost.pickupAddress.split(',').slice(0, 2).join(', ')}
            </span>
          </div>
          <Button 
            disabled={isUnavailable || reserveMutation.isPending}
            onClick={() => reserveMutation.mutate()}
            data-testid={`button-reserve-${foodPost.id}`}
          >
            {reserveMutation.isPending ? "Reserving..." : 
             isUnavailable ? "Unavailable" : "Reserve"}
          </Button>
        </div>

        {foodPost.isReserved && (
          <div className="mt-3 p-2 bg-muted rounded-lg">
            <span className="text-sm text-muted-foreground">This food has been reserved</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
