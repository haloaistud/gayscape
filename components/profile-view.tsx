"use client"

import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"

interface ProfileViewProps {
  user: any
  onLogout: () => void
}

export function ProfileView({ user, onLogout }: ProfileViewProps) {
  return (
    <div className="space-y-6">
      <div className="card-3d p-8 text-center hover-lift">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-5xl mx-auto mb-4 shadow-lg-3d">
          {user.avatar}
        </div>
        <h2 className="text-2xl font-bold mb-1">{user.name}</h2>
        <p className="text-gray-600 mb-2">@{user.username}</p>
        <span className="inline-block px-4 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white text-sm font-semibold rounded-full">
          ⭐ {user.badge}
        </span>
      </div>

      <div className="card-3d p-6">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-blue-600">0</div>
            <div className="text-sm text-gray-600">Posts</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-purple-600">0</div>
            <div className="text-sm text-gray-600">Friends</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-pink-600">0</div>
            <div className="text-sm text-gray-600">Clubs</div>
          </div>
        </div>
      </div>

      <Button onClick={onLogout} variant="outline" className="btn-3d w-full bg-transparent">
        <LogOut size={18} className="mr-2" />
        Sign Out
      </Button>
    </div>
  )
}
