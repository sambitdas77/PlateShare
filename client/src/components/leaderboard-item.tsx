import { Badge } from "@/components/ui/badge";
import { Crown, Trophy, Medal } from "lucide-react";
import type { User } from "@shared/schema";

interface LeaderboardItemProps {
  user: User;
  rank: number;
}

export default function LeaderboardItem({ user, rank }: LeaderboardItemProps) {
  const getRankIcon = () => {
    switch (rank) {
      case 1:
        return <Crown className="w-5 h-5 text-yellow-600" />;
      case 2:
        return <Trophy className="w-5 h-5 text-gray-600" />;
      case 3:
        return <Medal className="w-5 h-5 text-orange-600" />;
      default:
        return null;
    }
  };

  const getRankStyle = () => {
    switch (rank) {
      case 1:
        return "badge-gold text-white border-yellow-400";
      case 2:
        return "badge-silver text-white border-gray-400";
      case 3:
        return "badge-bronze text-white border-orange-600";
      default:
        return "bg-muted text-foreground";
    }
  };

  const getContainerStyle = () => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-50 to-orange-50 border-l-4 border-l-yellow-400";
      case 2:
        return "bg-gradient-to-r from-gray-50 to-gray-100 border-l-4 border-l-gray-400";
      case 3:
        return "bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-l-orange-600";
      default:
        return "hover-elevate";
    }
  };

  return (
    <div 
      className={`flex items-center space-x-4 p-4 rounded-lg transition-colors ${getContainerStyle()}`}
      data-testid={`leaderboard-item-${rank}`}
    >
      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${getRankStyle()}`}>
        {rank <= 3 && getRankIcon() ? getRankIcon() : rank}
      </div>
      
      <div className="flex-grow">
        <div className="font-semibold" data-testid="text-user-name">
          {user.fullName}
        </div>
        <div className="text-sm text-muted-foreground" data-testid="text-user-type">
          {user.userType === 'donor' ? 'Food Donor' : 
           user.userType === 'ngo' ? 'NGO' : 'Volunteer'}
        </div>
      </div>
      
      <div className="text-right">
        <div className="font-bold text-lg" data-testid="text-user-points">
          {user.points.toLocaleString()} pts
        </div>
        <div className="text-sm text-muted-foreground" data-testid="text-user-activity">
          {user.totalDonations} donations • {user.totalPickups} pickups
        </div>
      </div>
    </div>
  );
}
