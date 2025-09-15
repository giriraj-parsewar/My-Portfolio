"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Code, Gamepad2, Camera, Music, Plane } from "lucide-react"

const interests = [
  {
    title: "Artificial Intelligence",
    description: "Exploring machine learning, neural networks, and the future of AI in software development.",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    relatedSkills: ["TensorFlow", "PyTorch", "Computer Vision", "NLP"],
  },
  {
    title: "Open Source",
    description: "Contributing to open source projects and building tools that help the developer community.",
    icon: Code,
    color: "from-green-500 to-blue-500",
    relatedSkills: ["GitHub", "Community Building", "Documentation", "Code Review"],
  },
  {
    title: "Game Development",
    description: "Creating interactive experiences and exploring game mechanics in my spare time.",
    icon: Gamepad2,
    color: "from-orange-500 to-red-500",
    relatedSkills: ["Unity", "C#", "Game Design", "3D Modeling"],
  },
  {
    title: "Photography",
    description: "Capturing moments and exploring the intersection of technology and visual storytelling.",
    icon: Camera,
    color: "from-blue-500 to-cyan-500",
    relatedSkills: ["Adobe Lightroom", "Composition", "Digital Art", "Visual Design"],
  },
  {
    title: "Music Production",
    description: "Creating electronic music and experimenting with audio programming and synthesis.",
    icon: Music,
    color: "from-yellow-500 to-orange-500",
    relatedSkills: ["Ableton Live", "Audio Programming", "Sound Design", "MIDI"],
  },
  {
    title: "Travel & Culture",
    description: "Exploring different cultures and finding inspiration for creative projects worldwide.",
    icon: Plane,
    color: "from-indigo-500 to-purple-500",
    relatedSkills: ["Cultural Awareness", "Adaptability", "Language Learning", "Global Perspective"],
  },
]

export function InterestsSection() {
  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Because You Watched <span className="text-primary">"My Journey"</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            You might also be interested in these areas I'm passionate about
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {interests.map((interest, index) => {
            const Icon = interest.icon
            return (
              <Card
                key={interest.title}
                className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 group overflow-hidden"
              >
                <CardContent className="p-6">
                  <div className="relative mb-4">
                    <div
                      className={`w-16 h-16 rounded-full bg-gradient-to-r ${interest.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <div
                      className={`absolute inset-0 w-16 h-16 rounded-full bg-gradient-to-r ${interest.color} opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-300`}
                    />
                  </div>

                  <h3 className="text-xl font-bold mb-3 text-balance">{interest.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{interest.description}</p>

                  <div className="space-y-2">
                    <p className="text-sm font-medium text-foreground/80">Related Skills:</p>
                    <div className="flex flex-wrap gap-2">
                      {interest.relatedSkills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="outline"
                          className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
