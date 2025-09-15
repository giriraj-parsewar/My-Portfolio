"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skillCategories = [
  {
    title: "Programming Languages",
    skills: [
      { name: "JavaScript", level: 95, icon: "🟨" },
      { name: "Python", level: 90, icon: "🐍" },
      { name: "Java", level: 85, icon: "☕" },
      { name: "C++", level: 80, icon: "⚡" },
      { name: "TypeScript", level: 90, icon: "🔷" },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "React.js", level: 95, icon: "⚛️" },
      { name: "Next.js", level: 90, icon: "▲" },
      { name: "Node.js", level: 85, icon: "🟢" },
      { name: "Express.js", level: 85, icon: "🚀" },
      { name: "Redux", level: 80, icon: "🔄" },
      { name: "Tailwind CSS", level: 90, icon: "🎨" },
    ],
  },
  {
    title: "Database & Cloud",
    skills: [
      { name: "MySQL", level: 85, icon: "🗄️" },
      { name: "MongoDB", level: 80, icon: "🍃" },
      { name: "PostgreSQL", level: 85, icon: "🐘" },
      { name: "Firebase", level: 85, icon: "🔥" },
      { name: "AWS", level: 75, icon: "☁️" },
      { name: "Supabase", level: 80, icon: "⚡" },
    ],
  },
  {
    title: "Dev Tools & Others",
    skills: [
      { name: "Git", level: 95, icon: "📝" },
      { name: "Docker", level: 75, icon: "🐳" },
      { name: "VS Code", level: 95, icon: "💻" },
      { name: "Postman", level: 85, icon: "📮" },
      { name: "GitHub", level: 90, icon: "🐙" },
      { name: "Vercel", level: 85, icon: "▲" },
    ],
  },
]

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState(0)

  return (
    <section className="py-20 px-4 bg-card/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            My <span className="text-primary">Tech Stack</span>
          </h2>
          <p className="text-xl text-muted-foreground">Technologies I've mastered in my journey</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {skillCategories.map((category, index) => (
            <button
              key={index}
              onClick={() => setSelectedCategory(index)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === index
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories[selectedCategory].skills.map((skill, index) => (
            <Card
              key={skill.name}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 group"
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{skill.icon}</span>
                  <h3 className="text-lg font-bold">{skill.name}</h3>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Proficiency</span>
                    <Badge variant="outline" className="text-primary border-primary">
                      {skill.level}%
                    </Badge>
                  </div>

                  <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
