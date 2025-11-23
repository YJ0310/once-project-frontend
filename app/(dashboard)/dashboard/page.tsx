import { BarChart3, TrendingUp, Users, Target, ArrowUp, ArrowDown } from "lucide-react";

export default function DashboardPage() {
  const stats = [
    { title: "Total Revenue", value: "$45,231", change: "+20.1%", trend: "up", icon: BarChart3 },
    { title: "Active Deals", value: "342", change: "+12.5%", trend: "up", icon: Target },
    { title: "New Contacts", value: "2,420", change: "+18.2%", trend: "up", icon: Users },
    { title: "Conversion Rate", value: "3.24%", change: "-2.4%", trend: "down", icon: TrendingUp },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-gray-600">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="glass-card rounded-3xl p-6">
            <div className="flex items-start justify-between mb-4">
              <stat.icon className="w-10 h-10 text-gray-700" />
              <span className={`flex items-center gap-1 text-sm font-medium ${
                stat.trend === "up" ? "text-green-600" : "text-red-600"
              }`}>
                {stat.trend === "up" ? <ArrowUp className="w-4 h-4" /> : <ArrowDown className="w-4 h-4" />}
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
              <p className="text-3xl font-bold">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card rounded-3xl p-6">
          <h3 className="text-xl font-semibold mb-4">Revenue Overview</h3>
          <div className="h-64 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl">
            <p className="text-gray-400">Chart Placeholder</p>
          </div>
        </div>

        <div className="glass-card rounded-3xl p-6">
          <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-white/50 rounded-xl">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-200 to-gray-300" />
                <div className="flex-1">
                  <p className="font-medium">New deal created</p>
                  <p className="text-sm text-gray-600">2 hours ago</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
