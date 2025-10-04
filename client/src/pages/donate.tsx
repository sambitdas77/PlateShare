import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertFoodPostSchema } from "@shared/schema";
import { z } from "zod";
import { Share, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import LocationPicker from "@/components/maps/location-picker";

const donateFormSchema = insertFoodPostSchema.extend({
  availableUntil: z.string().min(1, "Please select an expiry time"),
}).omit({ donorId: true });

type DonateFormData = z.infer<typeof donateFormSchema>;

export default function Donate() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedLocation, setSelectedLocation] = useState<{
    address: string;
    lat: number;
    lng: number;
  } | null>(null);
  
  const form = useForm<DonateFormData>({
    resolver: zodResolver(donateFormSchema),
    defaultValues: {
      title: "",
      description: "",
      foodType: "",
      quantity: 0,
      pickupAddress: "",
      contactPhone: "",
      availableUntil: "",
    },
  });

  const createPostMutation = useMutation({
    mutationFn: async (data: DonateFormData) => {
      return await apiRequest("POST", "/api/food-posts", {
        ...data,
        availableUntil: new Date(data.availableUntil).toISOString(),
        latitude: selectedLocation?.lat.toString() || '',
        longitude: selectedLocation?.lng.toString() || '',
        pickupAddress: selectedLocation?.address || data.pickupAddress,
      });
    },
    onSuccess: () => {
      toast({
        title: "Food Post Created!",
        description: "Your food donation has been posted successfully.",
      });
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/food-posts"] });
      queryClient.invalidateQueries({ queryKey: ["/api/my-posts"] });
    },
    onError: (error: any) => {
      toast({
        title: "Failed to Create Post",
        description: error.message || "There was an error creating your food post.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: DonateFormData) => {
    createPostMutation.mutate(data);
  };

  const getMinDateTime = () => {
    const now = new Date();
    now.setHours(now.getHours() + 1); // Minimum 1 hour from now
    return now.toISOString().slice(0, 16);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4" data-testid="button-back">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <h1 className="text-3xl font-bold mb-2">Post Surplus Food</h1>
          <p className="text-muted-foreground">
            Share details about your available food to help reduce waste and feed communities.
          </p>
        </div>

        {/* Form */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Share className="mr-2 h-5 w-5" />
              Food Donation Details
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <FormField
                    control={form.control}
                    name="foodType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Food Type</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger data-testid="select-food-type">
                              <SelectValue placeholder="Select food type" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="prepared_meals">Prepared Meals</SelectItem>
                            <SelectItem value="fresh_produce">Fresh Produce</SelectItem>
                            <SelectItem value="baked_goods">Baked Goods</SelectItem>
                            <SelectItem value="dairy">Dairy Products</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Quantity (servings)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="e.g., 50" 
                            {...field}
                            onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                            data-testid="input-quantity"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Title</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="e.g., Fresh pasta dishes and salads" 
                          {...field}
                          data-testid="input-title"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Textarea 
                          rows={3} 
                          placeholder="Describe the food, any dietary information, storage requirements..." 
                          {...field}
                          data-testid="textarea-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                {/* Location Picker */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Pickup Location</h3>
                  <LocationPicker
                    onLocationSelect={(location) => {
                      setSelectedLocation(location);
                      form.setValue("pickupAddress", location.address);
                    }}
                    initialLocation={selectedLocation}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="availableUntil"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Available Until</FormLabel>
                      <FormControl>
                        <Input 
                          type="datetime-local" 
                          min={getMinDateTime()}
                          {...field}
                          data-testid="input-expiry"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="contactPhone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Contact Phone</FormLabel>
                      <FormControl>
                        <Input 
                          type="tel" 
                          placeholder="Phone number for coordination" 
                          {...field}
                          data-testid="input-phone"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex items-center space-x-2">
                  <Checkbox id="terms" required data-testid="checkbox-terms" />
                  <label 
                    htmlFor="terms" 
                    className="text-sm text-muted-foreground leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    I confirm this food is safe for consumption and follows health guidelines
                  </label>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  size="lg"
                  disabled={createPostMutation.isPending}
                  data-testid="button-submit"
                >
                  {createPostMutation.isPending ? "Posting..." : (
                    <>
                      <Share className="mr-2 h-5 w-5" />
                      Post Food Donation
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
