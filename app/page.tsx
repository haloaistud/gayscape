"use client"

import { useState, useEffect } from "react"
import { ErrorBoundary } from "@/components/error-boundary"
import { SignIn } from "@/components/sign-in"
import { Onboarding } from "@/components/onboarding"
import { MainApp } from "@/components/main-app"

export default function Home() {
  const [currentView, setCurrentView] = useState<"signin" | "onboarding" | "main">("signin")
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check if user is already logged in
    const savedUser = localStorage.getItem("gayscape_user")
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setCurrentView("main")
      } catch (error) {
        console.error("[v0] Failed to parse saved user:", error)
        localStorage.removeItem("gayscape_user")
      }
    }
    setIsLoading(false)
  }, [])

  const handleSignIn = (userData: any) => {
    setUser(userData)
    localStorage.setItem("gayscape_user", JSON.stringify(userData))
    setCurrentView("onboarding")
  }

  const handleOnboardingComplete = (preferences: any) => {
    const updatedUser = { ...user, ...preferences }
    setUser(updatedUser)
    localStorage.setItem("gayscape_user", JSON.stringify(updatedUser))
    setCurrentView("main")
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem("gayscape_user")
    setCurrentView("signin")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center">
        <div className="card-3d p-12">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">Loading Gayscape...</p>
        </div>
      </div>
    )
  }

  return (
    <ErrorBoundary>
      <main>
        {currentView === "signin" && <SignIn onSignIn={handleSignIn} />}
        {currentView === "onboarding" && <Onboarding onComplete={handleOnboardingComplete} />}
        {currentView === "main" && <MainApp user={user} onLogout={handleLogout} />}
      </main>
    </ErrorBoundary>
  )
}
