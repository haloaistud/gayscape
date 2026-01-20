"use client"

import { useState } from "react"
import { Heart, MessageCircle, Share2, MoreHorizontal, Sparkles } from "lucide-react"

interface HomeFeedProps {
  user: any
}

export function HomeFeed({ user }: HomeFeedProps) {
  const [posts] = useState([
    {
      id: 1,
      author: "Alex Rivera",
      username: "@alex",
      avatar: "🌈",
      content: "Just finished my first pride painting! So proud of how it turned out 🎨✨",
      likes: 234,
      comments: 45,
      shares: 12,
      timestamp: "2h ago",
      mood: "✨",
    },
    {
      id: 2,
      author: "Jordan Lee",
      username: "@jordan",
      avatar: "⭐",
      content: "Anyone up for karaoke tonight? Virtual Coffee Lounge at 8pm! 🎤",
      likes: 89,
      comments: 23,
      shares: 5,
      timestamp: "4h ago",
      mood: "🎵",
    },
  ])

  return (
    <div className="space-y-6">
      {/* Stories */}
      <div className="card-3d p-6 hover-lift">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <Sparkles size={20} className="text-purple-500" />
          Stories
        </h3>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {["Alex 🌈", "Jordan ⭐", "Sam 🎨", "Taylor 🎮"].map((name, i) => (
            <div key={i} className="flex-shrink-0 text-center cursor-pointer group">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500 to-purple-500 p-0.5 mb-2 group-hover:scale-110 transition-transform">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-2xl">
                  {name.split(" ")[1]}
                </div>
              </div>
              <p className="text-xs font-medium text-gray-700">{name.split(" ")[0]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Posts */}
      {posts.map((post) => (
        <div key={post.id} className="card-3d hover-lift">
          <div className="p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-2xl flex-shrink-0">
                {post.avatar}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold">{post.author}</h4>
                  <span className="text-purple-500">{post.mood}</span>
                </div>
                <p className="text-sm text-gray-500">
                  {post.username} • {post.timestamp}
                </p>
              </div>
              <button className="icon-btn-3d">
                <MoreHorizontal size={20} />
              </button>
            </div>

            <p className="text-gray-800 mb-4 leading-relaxed">{post.content}</p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <button className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-pink-50 transition-all group">
                <Heart size={20} className="text-pink-500 group-hover:fill-pink-500 transition-all" />
                <span className="font-medium text-gray-700">{post.likes}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-blue-50 transition-all">
                <MessageCircle size={20} className="text-blue-500" />
                <span className="font-medium text-gray-700">{post.comments}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-green-50 transition-all">
                <Share2 size={20} className="text-green-500" />
                <span className="font-medium text-gray-700">{post.shares}</span>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
