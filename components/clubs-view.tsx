"use client"

export function ClubsView() {
  const clubs = [
    { id: 1, name: "Pride Karaoke", icon: "🎵", members: 89, online: 15, gradient: "from-pink-500 to-purple-500" },
    { id: 2, name: "Game Night", icon: "🎮", members: 134, online: 28, gradient: "from-blue-500 to-cyan-500" },
    { id: 3, name: "Chill & Chat", icon: "☕", members: 267, online: 45, gradient: "from-orange-500 to-red-500" },
    { id: 4, name: "Creative Corner", icon: "🎨", members: 78, online: 12, gradient: "from-green-500 to-teal-500" },
  ]

  return (
    <div className="space-y-6">
      <div className="card-3d p-6 hover-lift">
        <h2 className="text-2xl font-bold mb-6">Discover Clubhouses</h2>
        <div className="grid md:grid-cols-2 gap-4">
          {clubs.map((club) => (
            <div key={club.id} className="card-3d p-6 hover:scale-105 transition-transform cursor-pointer">
              <div className="flex items-start gap-4">
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${club.gradient} flex items-center justify-center text-3xl shadow-lg-3d`}
                >
                  {club.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg mb-1">{club.name}</h3>
                  <p className="text-sm text-gray-600">
                    <span className="text-green-500">●</span> {club.online} online • {club.members} members
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
