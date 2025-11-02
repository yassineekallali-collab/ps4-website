export default function Community() {
  return (
    <section id="community" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6 text-balance">
          Join the <span className="text-accent">Community</span>
        </h2>
        <p className="text-lg text-muted-foreground mb-12 leading-relaxed">
          Connect with millions of passionate gamers. Share your gameplay, join tournaments, make new friends, and be
          part of the global PlayStation community.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="text-5xl font-bold text-accent mb-2">100M+</div>
            <p className="text-muted-foreground">Active Players</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="text-5xl font-bold text-accent mb-2">1000+</div>
            <p className="text-muted-foreground">Games Available</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-8">
            <div className="text-5xl font-bold text-accent mb-2">24/7</div>
            <p className="text-muted-foreground">Online Support</p>
          </div>
        </div>

        <button className="bg-accent text-accent-foreground px-8 py-3 rounded-lg hover:bg-accent/90 transition font-semibold text-lg">
          Join Us Today
        </button>
      </div>
    </section>
  )
}
