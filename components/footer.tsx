import { Button } from "@/components/ui/button"
import { Github, Linkedin, Mail, Twitter, ExternalLink } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-black border-t border-border py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4 glow-text">GIRIRAJ PARSEWAR</h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              B.Tech Computer Science Student passionate about building innovative solutions and contributing to the
              tech community.
            </p>
            <p className="text-sm text-muted-foreground">"Code is poetry, and every project tells a story."</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-primary">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#hero" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#blogs" className="text-muted-foreground hover:text-primary transition-colors">
                  Blogs
                </a>
              </li>
              <li>
                <a href="#skills" className="text-muted-foreground hover:text-primary transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#timeline" className="text-muted-foreground hover:text-primary transition-colors">
                  Journey
                </a>
              </li>
              <li>
                <a href="#projects" className="text-muted-foreground hover:text-primary transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">
                  About
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-semibold mb-4 text-primary">Connect</h4>
            <div className="space-y-3">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start p-0 h-auto text-muted-foreground hover:text-primary"
              >
                <Github className="mr-2 h-4 w-4" />
                GitHub
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start p-0 h-auto text-muted-foreground hover:text-primary"
              >
                <Linkedin className="mr-2 h-4 w-4" />
                LinkedIn
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start p-0 h-auto text-muted-foreground hover:text-primary"
              >
                <Twitter className="mr-2 h-4 w-4" />
                Twitter
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start p-0 h-auto text-muted-foreground hover:text-primary"
              >
                <Mail className="mr-2 h-4 w-4" />
                Email
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© 2024 Giriraj Parsewar. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Built with Next.js & Tailwind CSS</span>
            <Button variant="ghost" size="sm" className="p-0 h-auto">
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  )
}
