export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card to-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-balance">
              <span className="text-accent">Yassine</span> Next-Gen Gaming
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Play legendary games in stunning 4K. Connect with millions of players worldwide. Experience gaming like
              never before with PlayStation 4.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-accent text-accent-foreground px-8 py-3 rounded-lg hover:bg-accent/90 transition font-semibold text-lg">
                Buy Now
              </button>
              <button className="border border-accent text-accent px-8 py-3 rounded-lg hover:bg-accent/10 transition font-semibold text-lg">
                Watch Demo
              </button>
            </div>
          </div>

          {/* Image Placeholder */}
          <div className="relative">
            <div className="w-full aspect-square bg-card rounded-xl border border-border overflow-hidden">
              <img src="/playstation-4-console-white-background.jpg" alt="PS4 Console" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-accent/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
