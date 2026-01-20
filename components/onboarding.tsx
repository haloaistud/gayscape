"use client"

import { useState } from "react"
import { Check, ArrowRight, ArrowLeft, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface OnboardingProps {
  onComplete: (preferences: any) => void
}

export function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0)
  const [preferences, setPreferences] = useState({
    interests: [] as string[],
    mood: "",
    community: "",
  })

  const screens = [
    {
      title: "What interests you?",
      subtitle: "Select all that apply",
      options: [
        { id: "gaming", label: "Gaming", icon: "🎮" },
        { id: "music", label: "Music & Arts", icon: "🎵" },
        { id: "social", label: "Social Chats", icon: "💬" },
        { id: "creative", label: "Creative Projects", icon: "🎨" },
        { id: "sports", label: "Sports & Fitness", icon: "⚽" },
        { id: "food", label: "Food & Cooking", icon: "🍳" },
      ],
      field: "interests",
      multiple: true,
    },
    {
      title: "How are you feeling?",
      subtitle: "Set your current vibe",
      options: [
        { id: "excited", label: "Excited", icon: "✨" },
        { id: "chill", label: "Chill", icon: "😌" },
        { id: "creative", label: "Creative", icon: "🎨" },
        { id: "social", label: "Social", icon: "🎉" },
      ],
      field: "mood",
      multiple: false,
    },
    {
      title: "Find your community",
      subtitle: "Choose your primary identity",
      options: [
        { id: "gay", label: "Gay", icon: "🌈" },
        { id: "lesbian", label: "Lesbian", icon: "💖" },
        { id: "bi", label: "Bisexual", icon: "💜" },
        { id: "trans", label: "Transgender", icon: "🏳️‍⚧️" },
        { id: "queer", label: "Queer", icon: "✨" },
        { id: "ally", label: "Ally", icon: "🤝" },
      ],
      field: "community",
      multiple: false,
    },
  ]

  const currentScreen = screens[step]

  const handleSelect = (optionId: string) => {
    const field = currentScreen.field as keyof typeof preferences

    if (currentScreen.multiple) {
      const current = preferences[field] as string[]
      const updated = current.includes(optionId) ? current.filter((id) => id !== optionId) : [...current, optionId]
      setPreferences({ ...preferences, [field]: updated })
    } else {
      setPreferences({ ...preferences, [field]: optionId })
    }
  }

  const isSelected = (optionId: string) => {
    const field = currentScreen.field as keyof typeof preferences
    if (currentScreen.multiple) {
      return (preferences[field] as string[]).includes(optionId)
    }
    return preferences[field] === optionId
  }

  const canContinue = () => {
    const field = currentScreen.field as keyof typeof preferences
    if (currentScreen.multiple) {
      return (preferences[field] as string[]).length > 0
    }
    return preferences[field] !== ""
  }

  const handleNext = () => {
    if (step < screens.length - 1) {
      setStep(step + 1)
    } else {
      onComplete(preferences)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center p-4">
      <div className="card-3d p-10 max-w-2xl w-full hover-lift">
        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {screens.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full flex-1 transition-all duration-300 ${
                index <= step ? "bg-gradient-to-r from-blue-500 to-purple-500 shadow-md" : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        {/* Content */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">{currentScreen.title}</h2>
          <p className="text-gray-600">{currentScreen.subtitle}</p>
        </div>

        {/* Options Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {currentScreen.options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleSelect(option.id)}
              className={`card-3d p-6 text-center transition-all duration-300 hover:scale-105 ${
                isSelected(option.id) ? "ring-4 ring-blue-500 bg-gradient-to-br from-blue-50 to-purple-50" : ""
              }`}
            >
              <div className="text-4xl mb-3">{option.icon}</div>
              <div className="font-semibold text-gray-900">{option.label}</div>
              {isSelected(option.id) && (
                <div className="mt-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center mx-auto">
                    <Check size={16} className="text-white" />
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex gap-4">
          {step > 0 && (
            <Button onClick={() => setStep(step - 1)} variant="outline" className="btn-3d">
              <ArrowLeft size={18} className="mr-2" />
              Back
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={!canContinue()}
            className="btn-3d flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === screens.length - 1 ? (
              <>
                Complete
                <Sparkles size={18} className="ml-2" />
              </>
            ) : (
              <>
                Continue
                <ArrowRight size={18} className="ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
