"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, Mail, MapPin, Calendar, Award, Heart } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-20 px-4 bg-card/20">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            About the <span className="text-primary">Protagonist</span>
          </h2>
          <p className="text-xl text-muted-foreground">The story behind the code</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <div className="lg:col-span-1">
            <Card className="bg-card border-border sticky top-8">
              <CardContent className="p-6 text-center">
                <div className="relative mb-6">
                  <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-primary to-primary/80 flex items-center justify-center text-4xl font-bold text-white">
                    GP
                  </div>
                  <div className="absolute inset-0 w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-primary to-primary/80 opacity-20 blur-xl" />
                </div>

                <h3 className="text-2xl font-bold mb-2">Giriraj Parsewar</h3>
                <p className="text-primary font-medium mb-4">B.Tech Computer Science Student</p>

                <div className="space-y-3 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="h-4 w-4" />
                    Mumbai, India
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Available for Internships
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Award className="h-4 w-4" />
                    2+ Years Experience
                  </div>
                </div>

                <div className="space-y-3">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    <Download className="mr-2 h-4 w-4" />
                    Download Resume
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent">
                    <Mail className="mr-2 h-4 w-4" />
                    Get In Touch
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Story Content */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="bg-card border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                  <Heart className="h-6 w-6 text-primary" />
                  My Story
                </h3>
                <div className="prose prose-invert max-w-none space-y-4 text-foreground/90 leading-relaxed">
                  <p>
                    Welcome to my digital universe! I'm Giriraj Parsewar, a passionate B.Tech Computer Science student
                    who believes that code is poetry and every project tells a story. My journey in tech began with
                    curiosity and has evolved into a deep love for creating solutions that make a difference.
                  </p>
                  <p>
                    From building my first "Hello World" program to developing full-stack applications that serve
                    thousands of users, I've been on an incredible adventure of continuous learning and growth. I
                    specialize in modern web technologies, with a particular fascination for AI/ML and its potential to
                    transform how we interact with technology.
                  </p>
                  <p>
                    When I'm not coding, you'll find me exploring the latest tech trends, contributing to open-source
                    projects, or capturing the world through my camera lens. I believe that the best solutions come from
                    understanding both the technical challenges and the human stories behind them.
                  </p>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold mb-4">What Drives Me</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      Building impactful solutions
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      Continuous learning & growth
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      Open source contribution
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      Mentoring fellow developers
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="bg-card border-border">
                <CardContent className="p-6">
                  <h4 className="text-lg font-bold mb-4">Fun Facts</h4>
                  <ul className="space-y-2 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      Coffee enthusiast ☕
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      Night owl programmer 🦉
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      Mechanical keyboard collector
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      Sci-fi movie buff 🚀
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-card border-border">
              <CardContent className="p-6">
                <h4 className="text-lg font-bold mb-4">Current Focus</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-primary text-primary-foreground">Full Stack Development</Badge>
                  <Badge className="bg-primary text-primary-foreground">Machine Learning</Badge>
                  <Badge className="bg-primary text-primary-foreground">Cloud Computing</Badge>
                  <Badge className="bg-primary text-primary-foreground">DevOps</Badge>
                  <Badge className="bg-primary text-primary-foreground">Open Source</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
