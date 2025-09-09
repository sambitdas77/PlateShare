import { useQuery } from "@tanstack/react-query";

export default function StatsDisplay() {
  const { data: stats } = useQuery({
    queryKey: ["/api/stats"],
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  if (!stats) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
        {[1, 2, 3].map((i) => (
          <div key={i} className="text-center">
            <div className="text-3xl font-bold text-muted">--</div>
            <div className="text-lg opacity-80">Loading...</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
      <div className="text-center" data-testid="stat-meals">
        <div className="text-3xl font-bold">
          {stats.totalMeals.toLocaleString()}
        </div>
        <div className="text-lg opacity-80">Meals Shared</div>
      </div>
      
      <div className="text-center" data-testid="stat-users">
        <div className="text-3xl font-bold">
          {stats.totalUsers.toLocaleString()}
        </div>
        <div className="text-lg opacity-80">Active Partners</div>
      </div>
      
      <div className="text-center" data-testid="stat-waste">
        <div className="text-3xl font-bold">
          {stats.totalWasteSaved.toLocaleString()}kg
        </div>
        <div className="text-lg opacity-80">Waste Reduced</div>
      </div>
    </div>
  );
}
