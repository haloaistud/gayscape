"use client"

import { useState } from "react"
import { Home, Users, Video, MessageCircle, User, Search, Bell, Plus } from "lucide-react"
import { HomeFeed } from "@/components/home-feed"
import { ClubsView } from "@/components/clubs-view"
import { VideoView } from "@/components/video-view"
import { MessagesView } from "@/components/messages-view"
import { ProfileView } from "@/components/profile-view"

interface MainAppProps {
  user: any
  onLogout: () => void
}

export function MainApp({ user, onLogout }: MainAppProps) {
  const [activeTab, setActiveTab] = useState("home")

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <div className="glass-3d sticky top-0 z-50 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Gayscape
          </h1>
          <div className="flex items-center gap-3">
            <button className="icon-btn-3d">
              <Search size={20} />
            </button>
            <button className="icon-btn-3d relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white"></span>
            </button>
            <button
              onClick={onLogout}
              className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-lg-3d hover:scale-110 transition-transform"
            >
              {user.avatar}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto p-4 pb-24">
        {activeTab === "home" && <HomeFeed user={user} />}
        {activeTab === "clubs" && <ClubsView />}
        {activeTab === "video" && <VideoView />}
        {activeTab === "messages" && <MessagesView />}
        {activeTab === "profile" && <ProfileView user={user} onLogout={onLogout} />}
      </div>

      {/* Bottom Navigation */}
      <div className="glass-3d fixed bottom-0 left-0 right-0 border-t border-white/20 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-around">
            {[
              { id: "home", icon: Home, label: "Home" },
              { id: "clubs", icon: Users, label: "Clubs" },
              { id: "video", icon: Video, label: "Live" },
              { id: "messages", icon: MessageCircle, label: "Messages" },
              { id: "profile", icon: User, label: "Profile" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all ${
                  activeTab === tab.id ? "text-blue-600" : "text-gray-600 hover:text-blue-500"
                }`}
              >
                <tab.icon size={24} className={activeTab === tab.id ? "animate-bounce-subtle" : ""} />
                <span className="text-xs font-semibold">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <button className="fab-3d fixed bottom-24 right-6 w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-xl-3d hover:scale-110 transition-transform z-40">
        <Plus size={28} />
      </button>
    </div>
  )
}
