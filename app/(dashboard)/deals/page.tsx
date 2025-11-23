"use client";

import { Plus, DollarSign, Calendar, User } from "lucide-react";

export default function DealsPage() {
  const deals = [
    { id: 1, title: "Enterprise License", value: "$50,000", stage: "Negotiation", contact: "John Doe", closeDate: "2024-02-15", probability: 75 },
    { id: 2, title: "Consulting Package", value: "$25,000", stage: "Proposal", contact: "Jane Smith", closeDate: "2024-02-20", probability: 60 },
    { id: 3, title: "Annual Subscription", value: "$15,000", stage: "Closed Won", contact: "Mike Johnson", closeDate: "2024-01-30", probability: 100 },
    { id: 4, title: "Custom Development", value: "$75,000", stage: "Discovery", contact: "Sarah Wilson", closeDate: "2024-03-10", probability: 30 },
  ];

  const stages = ["Discovery", "Proposal", "Negotiation", "Closed Won", "Closed Lost"];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Deals
          </h1>
          <p className="text-gray-600">Track your sales pipeline</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition">
          <Plus className="w-5 h-5" />
          New Deal
        </button>
      </div>

      {/* Pipeline Summary */}
      <div className="glass-card rounded-3xl p-6">
        <div className="flex gap-4 overflow-x-auto pb-2">
          {stages.map((stage) => (
            <div key={stage} className="flex-shrink-0 px-6 py-3 bg-white/50 rounded-xl border border-gray-200">
              <div className="text-sm text-gray-600 mb-1">{stage}</div>
              <div className="font-semibold">
                {deals.filter(d => d.stage === stage).length} deals
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deals List */}
      <div className="space-y-4">
        {deals.map((deal) => (
          <div key={deal.id} className="glass-card rounded-3xl p-6 hover:scale-[1.02] transition">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-xl font-semibold mb-1">{deal.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {deal.contact}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {deal.closeDate}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-green-600">{deal.value}</div>
                <div className="text-sm text-gray-600">{deal.probability}% probability</div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="px-4 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                {deal.stage}
              </span>
              <div className="flex-1 bg-gray-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-full transition-all"
                  style={{ width: `${deal.probability}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
