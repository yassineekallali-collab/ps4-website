import { Gamepad2, Zap, Users, Trophy } from "lucide-react"

export default function Features() {
  const features = [
    {
      icon: Gamepad2,
      title: "4K Gaming",
      description: "Play games in stunning 4K resolution with enhanced graphics and smooth 60fps performance.",
    },
    {
      icon: Zap,
      title: "Ultra-Fast SSD",
      description: "Lightning-quick load times and seamless gameplay with advanced solid-state drive technology.",
    },
    {
      icon: Users,
      title: "Online Multiplayer",
      description: "Connect with friends and millions of players worldwide for epic gaming sessions.",
    },
    {
      icon: Trophy,
      title: "Exclusive Titles",
      description: "Access to exclusive games and franchises only available on PlayStation.",
    },
  ]

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-balance">
          Why Choose <span className="text-accent">PS4</span>
        </h2>
        <p className="text-center text-muted-foreground mb-16 max-w-2xl mx-auto">
          The ultimate gaming console with cutting-edge technology and the best games
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-card border border-border rounded-xl p-6 hover:border-accent transition">
              <feature.icon className="w-12 h-12 text-accent mb-4" />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
