"use client";

import { useState } from "react";
import {
  Shield,
  Users,
  TrendingUp,
  Award,
  AlertTriangle,
  CheckCircle,
  Clock,
  BookOpen,
  Target,
  BarChart3,
  ChevronRight,
  Play,
  Lock,
  Mail,
  Smartphone,
  Globe,
  Zap,
  Star,
  Trophy,
  Flame,
} from "lucide-react";

// ─── Mock Data ──────────────────────────────────────────────────────────────

const modules = [
  {
    id: 1,
    title: "SARS Phishing Awareness",
    description: "Recognize fake SARS emails, eFiling scams, and refund fraud.",
    duration: "12 min",
    type: "video",
    completed: true,
    score: 95,
    icon: Mail,
    color: "#00d4ff",
  },
  {
    id: 2,
    title: "BEE Certificate Fraud",
    description: "Spot fraudulent BEE certificates and supplier verification scams.",
    duration: "10 min",
    type: "interactive",
    completed: true,
    score: 88,
    icon: Shield,
    color: "#ff8c00",
  },
  {
    id: 3,
    title: "SIM-Swap Attack Defense",
    description: "Protect against SIM-swap attacks targeting mobile banking.",
    duration: "15 min",
    type: "video",
    completed: false,
    score: 0,
    icon: Smartphone,
    color: "#00d4ff",
  },
  {
    id: 4,
    title: "POPIA Fundamentals",
    description: "Understand your obligations under POPIA Sections 8, 19, 20.",
    duration: "20 min",
    type: "interactive",
    completed: false,
    score: 0,
    icon: Lock,
    color: "#ff8c00",
  },
  {
    id: 5,
    title: "Eskom Load-Shedding Scams",
    description: "Identify fake Eskom rebate and electricity token scams.",
    duration: "8 min",
    type: "video",
    completed: false,
    score: 0,
    icon: Zap,
    color: "#00d4ff",
  },
  {
    id: 6,
    title: "CEO Fraud & Wire Transfer",
    description: "Recognize business email compromise and fake executive requests.",
    duration: "14 min",
    type: "lab",
    completed: false,
    score: 0,
    icon: Target,
    color: "#ff4444",
  },
];

const leaderboard = [
  { rank: 1, name: "Thabo M.", dept: "Finance", points: 2840, streak: 12, avatar: "TM" },
  { rank: 2, name: "Sarah K.", dept: "IT", points: 2710, streak: 8, avatar: "SK" },
  { rank: 3, name: "Dumisani N.", dept: "HR", points: 2650, streak: 15, avatar: "DN" },
  { rank: 4, name: "You", dept: "Operations", points: 2340, streak: 5, avatar: "YO", isUser: true },
  { rank: 5, name: "Lerato P.", dept: "Legal", points: 2280, streak: 6, avatar: "LP" },
];

const complianceData = [
  { section: "Section 8", name: "Accountability", status: "compliant", progress: 100 },
  { section: "Section 19", name: "Processing", status: "compliant", progress: 100 },
  { section: "Section 20", name: "Purpose", status: "in_progress", progress: 67 },
  { section: "Section 21", name: "Information Quality", status: "in_progress", progress: 45 },
  { section: "Section 22", name: "Security", status: "not_started", progress: 0 },
  { section: "Section 55", name: "Direct Marketing", status: "not_started", progress: 0 },
];

const recentActivity = [
  { action: "Completed", item: "SARS Phishing Awareness", time: "2 hours ago", points: +95 },
  { action: "Completed", item: "BEE Certificate Fraud", time: "Yesterday", points: +88 },
  { action: "Started", item: "SIM-Swap Attack Defense", time: "2 days ago", points: 0 },
  { action: "Earned Badge", item: "Phishing Hunter", time: "2 hours ago", points: +50 },
];

// ─── Components ─────────────────────────────────────────────────────────────

function StatCard({ icon: Icon, label, value, sub, color }: any) {
  return (
    <div className="bg-[#111d32] rounded-xl p-5 border border-[#1a2744] hover:border-[#00d4ff]/30 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <Icon size={22} style={{ color }} />
        {sub && <span className="text-xs text-[#556677]">{sub}</span>}
      </div>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="text-sm text-[#8899aa] mt-1">{label}</div>
    </div>
  );
}

function ModuleCard({ module }: { module: typeof modules[0] }) {
  const Icon = module.icon;
  return (
    <div className="bg-[#111d32] rounded-xl p-5 border border-[#1a2744] hover:border-[#00d4ff]/40 transition-all group cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${module.color}15` }}
        >
          <Icon size={20} style={{ color: module.color }} />
        </div>
        {module.completed ? (
          <CheckCircle size={20} className="text-green-400" />
        ) : (
          <div className="w-5 h-5 rounded-full border-2 border-[#334455]" />
        )}
      </div>
      <h3 className="font-semibold text-white mb-1 group-hover:text-[#00d4ff] transition-colors">
        {module.title}
      </h3>
      <p className="text-sm text-[#8899aa] mb-3 line-clamp-2">{module.description}</p>
      <div className="flex items-center justify-between text-xs text-[#556677]">
        <span className="flex items-center gap-1">
          <Clock size={12} />
          {module.duration}
        </span>
        <span
          className="px-2 py-0.5 rounded-full"
          style={{
            backgroundColor:
              module.type === "lab" ? "#ff444415" : module.type === "video" ? "#00d4ff15" : "#ff8c0015",
            color: module.type === "lab" ? "#ff4444" : module.type === "video" ? "#00d4ff" : "#ff8c00",
          }}
        >
          {module.type}
        </span>
      </div>
      {module.completed && (
        <div className="mt-3 pt-3 border-t border-[#1a2744]">
          <div className="flex items-center justify-between">
            <span className="text-xs text-[#8899aa]">Score</span>
            <span className="text-sm font-bold" style={{ color: module.score >= 80 ? "#00d4ff" : "#ff8c00" }}>
              {module.score}%
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

function LeaderboardRow({ entry }: { entry: typeof leaderboard[0] }) {
  return (
    <div
      className={`flex items-center gap-4 p-3 rounded-lg ${
        entry.isUser ? "bg-[#00d4ff]/10 border border-[#00d4ff]/30" : "hover:bg-[#1a2744]/50"
      } transition-colors`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
          entry.rank === 1
            ? "bg-yellow-500/20 text-yellow-400"
            : entry.rank === 2
            ? "bg-gray-400/20 text-gray-300"
            : entry.rank === 3
            ? "bg-orange-600/20 text-orange-400"
            : "bg-[#1a2744] text-[#8899aa]"
        }`}
      >
        {entry.rank}
      </div>
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#0099cc] flex items-center justify-center text-xs font-bold text-white">
        {entry.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium text-white truncate">{entry.name}</div>
        <div className="text-xs text-[#556677]">{entry.dept}</div>
      </div>
      <div className="text-right">
        <div className="text-sm font-bold text-white">{entry.points.toLocaleString()}</div>
        <div className="flex items-center gap-1 text-xs text-[#ff8c00]">
          <Flame size={10} />
          {entry.streak} day streak
        </div>
      </div>
    </div>
  );
}

function ComplianceBar({ item }: { item: typeof complianceData[0] }) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-white">{item.section}</span>
          <span className="text-xs text-[#556677]">{item.name}</span>
        </div>
        <span
          className={`text-xs px-2 py-0.5 rounded-full ${
            item.status === "compliant"
              ? "bg-green-500/15 text-green-400"
              : item.status === "in_progress"
              ? "bg-yellow-500/15 text-yellow-400"
              : "bg-red-500/15 text-red-400"
          }`}
        >
          {item.status.replace("_", " ")}
        </span>
      </div>
      <div className="h-2 bg-[#1a2744] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${item.progress}%`,
            backgroundColor: item.progress === 100 ? "#00d4ff" : item.progress > 0 ? "#ff8c00" : "#334455",
          }}
        />
      </div>
    </div>
  );
}

// ─── Main Page ──────────────────────────────────────────────────────────────

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const completedModules = modules.filter((m) => m.completed).length;
  const totalPoints = modules.filter((m) => m.completed).reduce((sum, m) => sum + m.score, 0) + 50;
  const complianceScore = Math.round(
    complianceData.reduce((sum, c) => sum + c.progress, 0) / complianceData.length
  );

  return (
    <div className="min-h-screen bg-[#0a1628]">
      {/* Top Navigation */}
      <nav className="border-b border-[#1a2744] bg-[#0a1628]/95 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-br from-[#00d4ff] to-[#0099cc] rounded-lg flex items-center justify-center">
              <Shield size={20} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">CyberSA</div>
              <div className="text-[10px] text-[#00d4ff] uppercase tracking-wider">Learning Suite</div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm text-[#8899aa]">
              <Trophy size={16} className="text-[#ff8c00]" />
              <span className="text-white font-semibold">{totalPoints}</span> pts
            </div>
            <div className="flex items-center gap-2 text-sm text-[#8899aa]">
              <Flame size={16} className="text-[#ff8c00]" />
              <span className="text-white font-semibold">5</span> day streak
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ff8c00] to-[#ff5500] flex items-center justify-center text-xs font-bold text-white">
              YO
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, <span className="text-[#00d4ff]">Operations Team</span>
          </h1>
          <p className="text-[#8899aa]">
            Your organization is <span className="text-[#00d4ff] font-semibold">{complianceScore}%</span> POPIA compliant.
            {complianceScore < 100 && " Complete the remaining modules to reach full compliance."}
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <StatCard icon={BookOpen} label="Modules Completed" value={`${completedModules}/${modules.length}`} sub="2 this week" color="#00d4ff" />
          <StatCard icon={Star} label="Total Points" value={totalPoints.toLocaleString()} sub="Top 15%" color="#ff8c00" />
          <StatCard icon={Shield} label="Compliance Score" value={`${complianceScore}%`} sub="POPIA" color="#00d4ff" />
          <StatCard icon={Users} label="Team Rank" value="#4" sub="of 42 learners" color="#ff8c00" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content - Modules */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen size={20} className="text-[#00d4ff]" />
                Your Learning Path
              </h2>
              <button className="text-sm text-[#00d4ff] hover:underline flex items-center gap-1">
                View all <ChevronRight size={14} />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {modules.map((module) => (
                <ModuleCard key={module.id} module={module} />
              ))}
            </div>

            {/* Cyber Range CTA */}
            <div className="mt-6 bg-gradient-to-r from-[#ff4444]/10 to-[#ff8c00]/10 border border-[#ff4444]/30 rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
                    <Target size={20} className="text-[#ff4444]" />
                    Live Cyber Range
                  </h3>
                  <p className="text-sm text-[#8899aa]">
                    Practice defending against real SA attack scenarios in a safe environment.
                  </p>
                </div>
                <button className="bg-[#ff4444] hover:bg-[#ff5555] text-white px-5 py-2.5 rounded-lg font-semibold text-sm flex items-center gap-2 transition-colors">
                  <Play size={16} />
                  Enter Range
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Leaderboard */}
            <div className="bg-[#111d32] rounded-xl border border-[#1a2744] p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Trophy size={16} className="text-[#ff8c00]" />
                Leaderboard
              </h3>
              <div className="space-y-1">
                {leaderboard.map((entry) => (
                  <LeaderboardRow key={entry.rank} entry={entry} />
                ))}
              </div>
            </div>

            {/* Compliance */}
            <div className="bg-[#111d32] rounded-xl border border-[#1a2744] p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Shield size={16} className="text-[#00d4ff]" />
                POPIA Compliance
              </h3>
              {complianceData.map((item) => (
                <ComplianceBar key={item.section} item={item} />
              ))}
              <button className="w-full mt-2 text-xs text-[#00d4ff] hover:underline text-center">
                View full compliance report →
              </button>
            </div>

            {/* Recent Activity */}
            <div className="bg-[#111d32] rounded-xl border border-[#1a2744] p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Zap size={16} className="text-[#ff8c00]" />
                Recent Activity
              </h3>
              <div className="space-y-3">
                {recentActivity.map((activity, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 ${
                        activity.points > 0 ? "bg-[#00d4ff]" : "bg-[#334455]"
                      }`}
                    />
                    <div className="flex-1">
                      <div className="text-sm text-white">
                        {activity.action} <span className="text-[#00d4ff]">{activity.item}</span>
                      </div>
                      <div className="flex items-center justify-between mt-0.5">
                        <span className="text-xs text-[#556677]">{activity.time}</span>
                        {activity.points > 0 && (
                          <span className="text-xs text-[#00d4ff] font-semibold">+{activity.points} pts</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="bg-[#111d32] rounded-xl border border-[#1a2744] p-5">
              <h3 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                <Award size={16} className="text-[#ff8c00]" />
                Your Badges
              </h3>
              <div className="flex gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00d4ff] to-[#0099cc] flex items-center justify-center" title="Phishing Hunter">
                  <Mail size={20} className="text-white" />
                </div>
                <div className="w-12 h-12 rounded-full bg-[#1a2744] border-2 border-dashed border-[#334455] flex items-center justify-center" title="Complete 3 more modules">
                  <Lock size={20} className="text-[#556677]" />
                </div>
                <div className="w-12 h-12 rounded-full bg-[#1a2744] border-2 border-dashed border-[#334455] flex items-center justify-center" title="7-day streak">
                  <Flame size={20} className="text-[#556677]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
