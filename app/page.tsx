import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BarChart3, Users, Target, Shield } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100">
      {/* Hero Section */}
      <nav className="glass-card fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-7xl z-50 rounded-2xl px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Once
          </div>
          <div className="flex gap-6 items-center">
            <Link
              href="/login"
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-6 py-2.5 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Hero Content */}
          <div className="text-center mb-20">
            <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-600 bg-clip-text text-transparent">
              Premium CRM
              <br />
              Made Simple
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Experience the future of customer relationship management with our
              glass-inspired, minimal design platform.
            </p>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 px-8 py-4 bg-black text-white rounded-full text-lg font-medium hover:bg-gray-800 transition group"
            >
              Enter Dashboard
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {[
              { icon: BarChart3, title: "Analytics", desc: "Real-time insights" },
              { icon: Users, title: "CRM", desc: "Manage contacts" },
              { icon: Target, title: "Goals", desc: "Track progress" },
              { icon: Shield, title: "Secure", desc: "Enterprise-grade" },
            ].map((feature, i) => (
              <div
                key={i}
                className="glass-card rounded-3xl p-8 hover:scale-105 transition"
              >
                <feature.icon className="w-12 h-12 mb-4 text-gray-800" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Dashboard Preview */}
          <div className="glass-card rounded-3xl p-8">
            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center">
              <div className="text-gray-400 text-center">
                <BarChart3 className="w-20 h-20 mx-auto mb-4" />
                <p className="text-lg">Dashboard Preview</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
