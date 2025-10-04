import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FoodCard from "@/components/food-card";
import ProfileEdit from "@/components/profile/profile-edit";
import { 
  ArrowLeft, User, Star, Trophy, Calendar, 
  MapPin, Phone, Mail, Plus, Clock, CheckCircle, Edit3
} from "lucide-react";
import { Link } from "wouter";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ["/api/profile"],
  });

  const { data: myPosts } = useQuery({
    queryKey: ["/api/my-posts"],
  });

  const { data: myReservations } = useQuery({
    queryKey: ["/api/my-reservations"],
  });

  const { data: leaderboard } = useQuery({
    queryKey: ["/api/leaderboard"],
  });

  // Calculate user rank
  const userRank = leaderboard?.findIndex(user => user.id === profile?.id) + 1 || 0;

  if (profileLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="h-8 w-32 bg-muted rounded mb-4 animate-pulse" />
          <div className="h-12 w-64 bg-muted rounded mb-8 animate-pulse" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-48 bg-muted rounded-lg animate-pulse" />
              ))}
            </div>
            <div className="space-y-6">
              {[1, 2].map(i => (
                <div key={i} className="h-32 bg-muted rounded-lg animate-pulse" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto text-center">
          <User className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-2">Profile Not Found</h2>
          <p className="text-muted-foreground mb-6">
            Unable to load your profile information. Please try again.
          </p>
          <Button asChild>
            <Link href="/">Go Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Button asChild variant="ghost" className="mb-4" data-testid="button-back">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Your Profile</h1>
              <p className="text-muted-foreground">
                Track your impact, manage your donations, and see your community contributions.
              </p>
            </div>
            <Button
              onClick={() => setIsEditing(true)}
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-white"
            >
              <Edit3 className="mr-2 h-4 w-4" />
              Edit Profile
            </Button>
          </div>
        </div>

        {isEditing ? (
          <ProfileEdit
            onCancel={() => setIsEditing(false)}
            onSuccess={() => setIsEditing(false)}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="overview" data-testid="tab-overview">Overview</TabsTrigger>
                <TabsTrigger value="donations" data-testid="tab-donations">My Donations</TabsTrigger>
                <TabsTrigger value="pickups" data-testid="tab-pickups">My Pickups</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                {/* User Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <User className="mr-2 h-5 w-5" />
                      Profile Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Full Name</div>
                        <div className="font-medium" data-testid="text-full-name">{profile.fullName}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Username</div>
                        <div className="font-medium" data-testid="text-username">{profile.username}</div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Email</div>
                        <div className="font-medium flex items-center">
                          <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                          {profile.email}
                        </div>
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">User Type</div>
                        <Badge className="capitalize">{profile.userType}</Badge>
                      </div>
                      {profile.phone && (
                        <div>
                          <div className="text-sm text-muted-foreground">Phone</div>
                          <div className="font-medium flex items-center">
                            <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                            {profile.phone}
                          </div>
                        </div>
                      )}
                      {profile.address && (
                        <div>
                          <div className="text-sm text-muted-foreground">Address</div>
                          <div className="font-medium flex items-center">
                            <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                            {profile.address}
                          </div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>

                {/* Impact Stats */}
                <Card>
                  <CardHeader>
                    <CardTitle>Your Impact</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary" data-testid="stat-donations">
                          {profile.totalDonations}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Donations</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-accent" data-testid="stat-pickups">
                          {profile.totalPickups}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Pickups</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-secondary" data-testid="stat-points">
                          {profile.points.toLocaleString()}
                        </div>
                        <div className="text-sm text-muted-foreground">Total Points</div>
                      </div>
                      {userRank > 0 && (
                        <div className="text-center">
                          <div className="text-2xl font-bold text-primary" data-testid="stat-rank">
                            #{userRank}
                          </div>
                          <div className="text-sm text-muted-foreground">Current Rank</div>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Donations Tab */}
              <TabsContent value="donations" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Your Food Donations</h3>
                  <Button asChild data-testid="button-create-donation">
                    <Link href="/donate">
                      <Plus className="mr-2 h-4 w-4" />
                      Create New
                    </Link>
                  </Button>
                </div>

                {myPosts && myPosts.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6" data-testid="donations-list">
                    {myPosts.map((post) => (
                      <FoodCard key={post.id} foodPost={post} />
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <Plus className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h4 className="text-lg font-semibold mb-2">No Donations Yet</h4>
                      <p className="text-muted-foreground mb-4">
                        Start making a difference by posting your first food donation.
                      </p>
                      <Button asChild data-testid="button-first-donation">
                        <Link href="/donate">Create Your First Donation</Link>
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Pickups Tab */}
              <TabsContent value="pickups" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Your Food Pickups</h3>
                  <Button asChild variant="outline" data-testid="button-find-more">
                    <Link href="/find-food">Find More Food</Link>
                  </Button>
                </div>

                {myReservations && myReservations.length > 0 ? (
                  <div className="space-y-4" data-testid="reservations-list">
                    {myReservations.map((reservation) => (
                      <Card key={reservation.id} className="card-hover">
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                              <h4 className="font-semibold text-lg">
                                {reservation.foodPost.title}
                              </h4>
                              <p className="text-sm text-muted-foreground">
                                {reservation.foodPost.description}
                              </p>
                            </div>
                            <Badge className={getStatusColor(reservation.status)}>
                              {reservation.status}
                            </Badge>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center">
                              <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                              <span>{reservation.foodPost.pickupAddress.split(',').slice(0, 2).join(', ')}</span>
                            </div>
                            <div className="flex items-center">
                              <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                              <span>Reserved {new Date(reservation.createdAt).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                              <span>Available until {new Date(reservation.foodPost.availableUntil).toLocaleString()}</span>
                            </div>
                            <div className="flex items-center">
                              <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                              <span>{reservation.foodPost.contactPhone}</span>
                            </div>
                          </div>

                          {reservation.notes && (
                            <div className="mt-4 p-3 bg-muted rounded-lg">
                              <div className="text-sm font-medium">Notes:</div>
                              <div className="text-sm text-muted-foreground">{reservation.notes}</div>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <Card>
                    <CardContent className="p-8 text-center">
                      <Calendar className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <h4 className="text-lg font-semibold mb-2">No Pickups Yet</h4>
                      <p className="text-muted-foreground mb-4">
                        Browse available food donations and make your first pickup reservation.
                      </p>
                      <Button asChild data-testid="button-first-pickup">
                        <Link href="/find-food">Find Food to Pickup</Link>
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Current Rank */}
            {userRank > 0 && (
              <Card className="bg-gradient-to-r from-primary to-accent text-white">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold mb-2" data-testid="sidebar-rank">
                      #{userRank}
                    </div>
                    <div className="text-lg mb-1">Your Current Rank</div>
                    <div className="text-sm opacity-90">
                      {profile.points.toLocaleString()} total points
                    </div>
                    <Button 
                      asChild 
                      variant="secondary" 
                      size="sm" 
                      className="mt-4"
                      data-testid="button-view-leaderboard"
                    >
                      <Link href="/leaderboard">View Leaderboard</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Trophy className="mr-2 h-5 w-5" />
                  Your Badges
                </CardTitle>
              </CardHeader>
              <CardContent>
                {profile.userBadges && profile.userBadges.length > 0 ? (
                  <div className="space-y-3" data-testid="user-badges">
                    {profile.userBadges.map((userBadge) => (
                      <div key={userBadge.id} className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
                        <div className="bg-gradient-to-r from-secondary to-primary p-2 rounded-full">
                          <Star className="text-white h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-medium text-sm">{userBadge.badge.name}</div>
                          <div className="text-xs text-muted-foreground">
                            Earned {new Date(userBadge.earnedAt).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4">
                    <Trophy className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">No badges earned yet</p>
                    <p className="text-xs text-muted-foreground">Make donations and pickups to earn your first badge!</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Member Since */}
            <Card>
              <CardContent className="p-6 text-center">
                <Calendar className="h-8 w-8 mx-auto text-primary mb-2" />
                <div className="text-sm text-muted-foreground">Member Since</div>
                <div className="font-semibold" data-testid="member-since">
                  {new Date(profile.createdAt).toLocaleDateString('en-US', { 
                    month: 'long', 
                    year: 'numeric' 
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button asChild className="w-full" data-testid="button-quick-donate">
                  <Link href="/donate">
                    <Plus className="mr-2 h-4 w-4" />
                    Post Food
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full" data-testid="button-quick-find">
                  <Link href="/find-food">
                    <Calendar className="mr-2 h-4 w-4" />
                    Find Food
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full" data-testid="button-quick-map">
                  <Link href="/map">
                    <MapPin className="mr-2 h-4 w-4" />
                    View Map
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
