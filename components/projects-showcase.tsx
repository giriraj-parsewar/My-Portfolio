"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Play, Star } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Auditora – Auditorium Booking Platform",
    description:
      "A full-stack booking platform for 90+ clubs, handling 100+ daily venue requests with PostgreSQL-backed conflict resolution.",
    longDescription:
      "Engineered a comprehensive booking platform with Node.js/Express REST API, JWT authentication, and role-based access for Admin, Club Owner, and Student workflows. Features interactive calendar UI with React + Redux and real-time booking updates.",
    tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "Tailwind CSS", "Redux", "JWT Auth", "EmailJS"],
    category: "Full Stack",
    status: "Live",
    image: "/auditorium-booking-platform-university.jpg",
    github: "https://github.com/giriraj/auditora",
    live: "https://auditora-demo.vercel.app",
    features: [
      "PostgreSQL-backed conflict resolution",
      "JWT authentication with role-based access",
      "Interactive calendar UI with React + Redux",
      "Real-time booking updates",
      "Automated event notifications via EmailJS",
      "<200ms API latency under load",
    ],
    impact: "Serving 90+ clubs with 100+ daily venue requests",
  },
  {
    id: 2,
    title: "AlchainX – Decentralized AI Model Marketplace",
    description:
      "A Web3 marketplace MVP that tokenizes AI/ML models as ERC-1155 assets, enabling ownership, licensing, and royalties.",
    longDescription:
      "Built a decentralized marketplace for AI models using blockchain technology. Features smart contracts on Polygon Mumbai with MetaMask integration and IPFS/Filecoin for decentralized storage.",
    tech: ["React.js", "Solidity", "ethers.js", "Polygon Mumbai", "IPFS", "Filecoin", "ERC-1155"],
    category: "Web3",
    status: "Live",
    image: "/blockchain-ai-marketplace-web3.jpg",
    github: "https://github.com/giriraj/alchainx",
    live: "https://alchainx.vercel.app",
    features: [
      "ERC-1155 tokenization of AI models",
      "Smart contracts on Polygon Mumbai",
      "MetaMask integration",
      "IPFS/Filecoin decentralized storage",
      "Chainlink Functions for inference",
      "Real-time transaction verification",
    ],
    impact: "Pioneering decentralized AI model ownership and licensing",
  },
  {
    id: 3,
    title: "NutriScan Aahar",
    description:
      "Smart food label scanner with AI chat, CO₂ insights, and detailed nutrition analysis using computer vision.",
    longDescription:
      "An intelligent food analysis app that uses Google Vision API for label scanning and OpenAI for nutritional insights. Features CO₂ footprint tracking and personalized dietary recommendations.",
    tech: ["React", "Firebase", "Google Vision", "OpenAI", "Node.js"],
    category: "AI/ML",
    status: "Live",
    image: "/food-scanner-nutrition-ai-app.jpg",
    github: "https://github.com/giriraj/nutriscan",
    live: "https://nutriscan-aahar.vercel.app",
    features: [
      "AI-powered food label scanning",
      "Detailed nutrition analysis",
      "CO₂ footprint insights",
      "Personalized dietary recommendations",
      "Real-time chat with AI nutritionist",
      "Firebase backend integration",
    ],
    impact: "Helping users make informed dietary choices with AI insights",
  },
  {
    id: 4,
    title: "Personal Finance Tracker",
    description:
      "A full-stack app for tracking expenses and financial goals, generating monthly reports with data visualization.",
    longDescription:
      "Developed a comprehensive finance management platform with Firebase Authentication and Realtime Database. Features Chart.js integration for data visualization and helps users identify unnecessary expenses.",
    tech: ["React.js", "Firebase", "NoSQL", "Chart.js", "Vercel"],
    category: "Fintech",
    status: "Live",
    image: "/personal-finance-tracker-dashboard.jpg",
    github: "https://github.com/giriraj/finance-tracker",
    live: "https://yourfinancetracker.vercel.app",
    features: [
      "Firebase Authentication and Realtime Database",
      "Interactive data visualization with Chart.js",
      "Monthly financial reports generation",
      "Expense categorization and tracking",
      "Budget planning and goal setting",
      "Real-time transaction syncing",
    ],
    impact: "Helped 100+ users identify 20%+ unnecessary expenses",
  },
  {
    id: 5,
    title: "Generative AI Code Review Assistant",
    description: "A web tool that integrates with GitHub repositories to perform AI-assisted code reviews using GPT-4.",
    longDescription:
      "Built an intelligent code review system that integrates with GitHub API to provide automated code analysis. Uses GPT-4 to generate unit tests, suggest refactoring, and detect security vulnerabilities.",
    tech: ["React.js", "Node.js", "GitHub API", "OpenAI GPT-4"],
    category: "AI/ML",
    status: "In Development",
    image: "/ai-code-review-github-integration.jpg",
    github: "https://github.com/giriraj/ai-code-review",
    live: null,
    features: [
      "GitHub repository integration",
      "GPT-4 powered code analysis",
      "Automated unit test generation",
      "Security vulnerability detection",
      "Refactoring suggestions",
      "Comment-thread syncing for pull requests",
    ],
    impact: "Streamlining code review process with AI assistance",
  },
  {
    id: 6,
    title: "SmartNotes Pro",
    description:
      "Intelligent notes-making app with advanced search, sync, and tagging capabilities for enhanced productivity.",
    longDescription:
      "A comprehensive note-taking platform with intelligent search capabilities, real-time synchronization, and advanced tagging system. Built with modern web technologies for optimal user experience.",
    tech: ["React", "Firebase", "JWT Auth"],
    category: "Productivity",
    status: "Live",
    image: "/smart-notes-app-productivity.jpg",
    github: "https://github.com/giriraj/smartnotes",
    live: "https://smartnotes-pro.vercel.app",
    features: [
      "Intelligent search and filtering",
      "Real-time synchronization",
      "Advanced tagging system",
      "JWT authentication",
      "Rich text editor",
      "Cross-platform compatibility",
    ],
    impact: "Enhancing productivity for students and professionals",
  },
]

export function ProjectsShowcase() {
  const [selectedProject, setSelectedProject] = useState<number | null>(null)
  const [filter, setFilter] = useState("All")

  const categories = ["All", "Full Stack", "Web3", "AI/ML", "Fintech", "Productivity"]
  const filteredProjects = filter === "All" ? projects : projects.filter((project) => project.category === filter)

  return (
    <section className="py-20 px-4 bg-card/20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Featured <span className="text-primary">Shows</span>
          </h2>
          <p className="text-xl text-muted-foreground">Binge-worthy projects that showcase my technical journey</p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                filter === category
                  ? "bg-primary text-primary-foreground shadow-lg scale-105"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 group overflow-hidden"
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    onClick={() => setSelectedProject(selectedProject === project.id ? null : project.id)}
                    className="bg-primary hover:bg-primary/90"
                  >
                    <Play className="mr-2 h-4 w-4" />
                    View Details
                  </Button>
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant="secondary" className="bg-primary text-primary-foreground">
                    {project.category}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={`${
                      project.status === "Live"
                        ? "border-green-500 text-green-500"
                        : project.status === "In Development"
                          ? "border-yellow-500 text-yellow-500"
                          : "border-blue-500 text-blue-500"
                    }`}
                  >
                    {project.status}
                  </Badge>
                </div>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-balance">{project.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 4).map((tech) => (
                    <Badge key={tech} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                  {project.tech.length > 4 && (
                    <Badge variant="outline" className="text-xs">
                      +{project.tech.length - 4} more
                    </Badge>
                  )}
                </div>

                {selectedProject === project.id && (
                  <div className="fade-in-up space-y-4 border-t border-border pt-4">
                    <p className="text-sm leading-relaxed">{project.longDescription}</p>

                    <div>
                      <h4 className="font-semibold mb-2">Key Features:</h4>
                      <ul className="space-y-1">
                        {project.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-sm">
                            <Star className="h-3 w-3 text-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="bg-muted/50 p-3 rounded-lg">
                      <p className="text-sm font-medium text-primary">Impact:</p>
                      <p className="text-sm">{project.impact}</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-3 mt-4">
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" />
                      Code
                    </a>
                  </Button>
                  {project.live && (
                    <Button size="sm" asChild>
                      <a href={project.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
