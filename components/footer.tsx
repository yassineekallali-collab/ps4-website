import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-card border-t border-border py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-bold text-accent mb-4">PS4</h3>
            <p className="text-muted-foreground">The ultimate gaming console experience.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Products</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="https://www.youtube.com" className="hover:text-accent transition">
                  Console
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Accessories
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Plus Membership
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-accent transition">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Contact Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-accent transition">
                  Warranty
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <Facebook className="w-5 h-5 text-muted-foreground hover:text-accent cursor-pointer transition" />
              <Twitter className="w-5 h-5 text-muted-foreground hover:text-accent cursor-pointer transition" />
              <Instagram className="w-5 h-5 text-muted-foreground hover:text-accent cursor-pointer transition" />
              <Linkedin className="w-5 h-5 text-muted-foreground hover:text-accent cursor-pointer transition" />
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8">
          <p className="text-center text-muted-foreground">© 2025 PlayStation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
