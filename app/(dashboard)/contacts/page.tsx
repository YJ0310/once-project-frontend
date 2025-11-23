"use client";

import { useState } from "react";
import { Plus, Search, Mail, Phone, Building } from "lucide-react";

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const contacts = [
    { id: 1, name: "John Doe", email: "john@example.com", phone: "+1 234 567 8900", company: "Tech Corp", avatar: "JD" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", phone: "+1 234 567 8901", company: "Design Inc", avatar: "JS" },
    { id: 3, name: "Mike Johnson", email: "mike@example.com", phone: "+1 234 567 8902", company: "StartupXYZ", avatar: "MJ" },
    { id: 4, name: "Sarah Wilson", email: "sarah@example.com", phone: "+1 234 567 8903", company: "Marketing Pro", avatar: "SW" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Contacts
          </h1>
          <p className="text-gray-600">Manage your customer relationships</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-xl font-medium hover:bg-gray-800 transition">
          <Plus className="w-5 h-5" />
          Add Contact
        </button>
      </div>

      {/* Search */}
      <div className="glass-card rounded-3xl p-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search contacts..."
            className="w-full pl-12 pr-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gray-900 transition"
          />
        </div>
      </div>

      {/* Contacts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {contacts.map((contact) => (
          <div key={contact.id} className="glass-card rounded-3xl p-6 hover:scale-105 transition">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center font-semibold text-gray-700">
                {contact.avatar}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{contact.name}</h3>
                <p className="text-sm text-gray-600">{contact.company}</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                {contact.email}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Phone className="w-4 h-4" />
                {contact.phone}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
