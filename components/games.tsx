export default function Games() {
  const games = [
    {
      name: "God of War Ragnarök",
      image: "/god-of-war-ragnarok-game-cover.jpg",
      genre: "Action/Adventure",
    },
    {
      name: "Elden Ring",
      image: "/elden-ring-inspired-cover.png",
      genre: "RPG",
    },
    {
      name: "Cyberpunk 2077",
      image: "/cyberpunk-game-cover.png",
      genre: "Action RPG",
    },
    {
      name: "Spider-Man: Miles Morales",
      image: "/spider-man-miles-morales-game-cover.jpg",
      genre: "Action",
    },
  ]

  return (
    <section id="games" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-balance">
          Epic <span className="text-accent">Games</span> Await
        </h2>
        <p className="text-muted-foreground mb-16 max-w-2xl">
          Play award-winning titles and blockbuster exclusives on PlayStation
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {games.map((game, idx) => (
            <div key={idx} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 aspect-square bg-card border border-border">
                <img
                  src={game.image || "/placeholder.svg"}
                  alt={game.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition"></div>
              </div>
              <h3 className="font-semibold text-lg">{game.name}</h3>
              <p className="text-muted-foreground text-sm">{game.genre}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
