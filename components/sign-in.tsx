"use client"

import type React from "react"

import { useState } from "react"
import { ArrowRight, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface SignInProps {
  onSignIn: (userData: any) => void
}

export function SignIn({ onSignIn }: SignInProps) {
  const [username, setUsername] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!username.trim()) {
      setError("Please enter a username")
      return
    }

    if (username.length < 3) {
      setError("Username must be at least 3 characters")
      return
    }

    setIsLoading(true)

    // Simulate API call
    setTimeout(() => {
      const userData = {
        username: username.trim(),
        name: username.trim(),
        avatar: "💙",
        badge: "New Member",
        joinedAt: new Date().toISOString(),
      }
      onSignIn(userData)
      setIsLoading(false)
    }, 800)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-delayed"></div>
      </div>

      <div className="card-3d p-10 max-w-md w-full relative z-10 hover-lift">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mx-auto mb-4 shadow-lg-3d">
            <Heart size={40} className="text-white" fill="white" />
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Welcome to Gayscape
          </h1>
          <p className="text-gray-600 text-lg">Your virtual queer community awaits</p>
        </div>

        {/* Sign In Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-semibold text-gray-700 mb-2">
              Choose your username
            </label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
              className="input-3d text-lg"
              disabled={isLoading}
            />
            {error && (
              <p className="text-red-500 text-sm mt-2 flex items-center gap-1">
                <span className="w-1 h-1 bg-red-500 rounded-full"></span>
                {error}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isLoading}
            className="btn-3d w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-lg py-6 hover:scale-105"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                Getting Started...
              </>
            ) : (
              <>
                Continue
                <ArrowRight size={20} className="ml-2" />
              </>
            )}
          </Button>
        </form>

        {/* Features */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="space-y-3">
            {[
              { icon: "🌈", text: "Connect with LGBTQ+ friends" },
              { icon: "🎮", text: "Join clubhouses & games" },
              { icon: "💬", text: "Video chat & voice rooms" },
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-600">
                <span className="text-2xl">{feature.icon}</span>
                <span className="text-sm font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
