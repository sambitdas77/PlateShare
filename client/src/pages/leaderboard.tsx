import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import LeaderboardItem from "@/components/leaderboard-item";
import { ArrowLeft, Trophy, Star, Users, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

export default function Leaderboard() {
  const [timeFilter, setTimeFilter] = useState("this-month");

  const { data: leaderboard, isLoading } = useQuery({
    queryKey: ["/api/leaderboard"],
  });

  const { data: profile } = useQuery({
    queryKey: ["/api/profile"],
  });

  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
  });

  const { data: badges } = useQuery({
    queryKey: ["/api/badges"],
  });

  // Find current user's rank
  const currentUserRank = leaderboard?.findIndex(user => user.id === profile?.id) + 1 || 0;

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
        <h1 className="text-3xl font-bold mb-2">Community Impact Leaderboard</h1>
        <p className="text-muted-foreground">
          See how our community is making a difference in reducing food waste and helping those in need.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Leaderboard */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center">
                  <Trophy className="mr-2 h-5 w-5" />
                  Top Contributors
                </CardTitle>
                <Select value={timeFilter} onValueChange={setTimeFilter}>
                  <SelectTrigger className="w-32" data-testid="select-time-filter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="this-month">This Month</SelectItem>
                    <SelectItem value="this-week">This Week</SelectItem>
                    <SelectItem value="all-time">All Time</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="space-y-4">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className="h-20 bg-muted rounded-lg animate-pulse" />
                  ))}
                </div>
              )}

              {!isLoading && leaderboard && (
                <div className="space-y-4" data-testid="leaderboard-list">
                  {leaderboard.map((user, index) => (
                    <LeaderboardItem
                      key={user.id}
                      user={user}
                      rank={index + 1}
                    />
                  ))}
                </div>
              )}

              {!isLoading && (!leaderboard || leaderboard.length === 0) && (
                <div className="text-center py-8">
                  <Trophy className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No leaderboard data available yet.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Your Rank */}
          {profile && currentUserRank > 0 && (
            <Card className="bg-gradient-to-r from-primary to-accent text-white">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2" data-testid="text-current-rank">
                    #{currentUserRank}
                  </div>
                  <div className="text-lg mb-1">Your Current Rank</div>
                  <div className="text-sm opacity-90" data-testid="text-total-points">
                    {profile.points.toLocaleString()} total points
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Your Achievements */}
          {profile?.userBadges && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Your Achievements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4" data-testid="user-achievements">
                  {profile.userBadges.length > 0 ? (
                    profile.userBadges.map((userBadge) => (
                      <div key={userBadge.id} className="flex items-center space-x-3">
                        <div className="bg-gradient-to-r from-primary to-accent p-3 rounded-full">
                          <Star className="text-white h-4 w-4" />
                        </div>
                        <div>
                          <div className="font-medium">{userBadge.badge.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {userBadge.badge.description}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-4">
                      <Star className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                      <p className="text-sm text-muted-foreground">No achievements yet</p>
                      <p className="text-xs text-muted-foreground">Start donating or volunteering to earn badges!</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Points System */}
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Points System</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span>Food Donation</span>
                  <span className="font-medium text-primary">+50 pts</span>
                </div>
                <div className="flex justify-between">
                  <span>Food Pickup</span>
                  <span className="font-medium text-primary">+25 pts</span>
                </div>
                <div className="flex justify-between">
                  <span>Completed Pickup</span>
                  <span className="font-medium text-primary">+10 pts</span>
                </div>
                <div className="flex justify-between">
                  <span>Community Referral</span>
                  <span className="font-medium text-primary">+100 pts</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Community Stats */}
          {stats && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <TrendingUp className="mr-2 h-5 w-5" />
                  Community Impact
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary" data-testid="community-meals">
                      {stats.totalMeals.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">Total Meals Shared</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-lg font-semibold" data-testid="community-users">
                        {stats.totalUsers}
                      </div>
                      <div className="text-xs text-muted-foreground">Active Users</div>
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-semibold" data-testid="community-waste">
                        {stats.totalWasteSaved}kg
                      </div>
                      <div className="text-xs text-muted-foreground">Waste Saved</div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Available Badges */}
          {badges && badges.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Available Badges</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3" data-testid="available-badges">
                  {badges.slice(0, 3).map((badge) => (
                    <div key={badge.id} className="flex items-center space-x-3 opacity-50">
                      <div className="bg-muted p-3 rounded-full">
                        <Star className="text-muted-foreground h-4 w-4" />
                      </div>
                      <div>
                        <div className="font-medium">{badge.name}</div>
                        <div className="text-sm text-muted-foreground">
                          {badge.requirement} {badge.type}{badge.type === 'points' ? '' : 's'} needed
                        </div>
                      </div>
                    </div>
                  ))}
                  {badges.length > 3 && (
                    <p className="text-xs text-muted-foreground text-center">
                      +{badges.length - 3} more badges to earn
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Call to Action */}
      <Card className="mt-8 bg-primary/5">
        <CardContent className="p-8 text-center">
          <h3 className="text-xl font-semibold mb-2">Want to Climb the Leaderboard?</h3>
          <p className="text-muted-foreground mb-6">
            Every donation and pickup helps reduce food waste and feeds communities in need
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild data-testid="button-donate-cta">
              <Link href="/donate">Make a Donation</Link>
            </Button>
            <Button asChild variant="outline" data-testid="button-find-food-cta">
              <Link href="/find-food">Find Food to Rescue</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
