"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Calendar, Clock } from "lucide-react"

const blogs = [
  {
    id: 1,
    title: "Building Scalable Web Applications with Next.js",
    excerpt: "Exploring the power of server-side rendering and static generation for modern web development.",
    category: "Web Development",
    readTime: "5 min read",
    date: "Dec 2024",
    image: "/modern-web-development.png",
  },
  {
    id: 2,
    title: "Machine Learning in JavaScript: TensorFlow.js Deep Dive",
    excerpt: "Implementing neural networks directly in the browser for real-time AI applications.",
    category: "AI/ML",
    readTime: "8 min read",
    date: "Nov 2024",
    image: "/ml-neural-network-visualization.png",
  },
  {
    id: 3,
    title: "Microservices Architecture: Lessons from Production",
    excerpt: "Real-world insights from building and deploying distributed systems at scale.",
    category: "Backend",
    readTime: "6 min read",
    date: "Oct 2024",
    image: "/microservices-architecture.png",
  },
  {
    id: 4,
    title: "The Future of Web3: Beyond the Hype",
    excerpt: "Analyzing practical applications of blockchain technology in modern software development.",
    category: "Blockchain",
    readTime: "7 min read",
    date: "Sep 2024",
    image: "/blockchain-web3-technology.jpg",
  },
]

export function BlogsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % blogs.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + blogs.length) % blogs.length)
  }

  return (
    <section className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Latest <span className="text-primary">Episodes</span>
          </h2>
          <p className="text-xl text-muted-foreground">My thoughts on technology, development, and innovation</p>
        </div>

        <div className="relative">
          <div className="flex gap-6 overflow-hidden">
            {blogs.map((blog, index) => {
              const offset = index - currentIndex
              return (
                <Card
                  key={blog.id}
                  className={`flex-shrink-0 w-80 bg-card border-border hover:border-primary/50 transition-all duration-500 transform ${
                    offset === 0 ? "scale-105 z-10" : "scale-95 opacity-70"
                  }`}
                  style={{
                    transform: `translateX(${offset * 320}px) scale(${offset === 0 ? 1.05 : 0.95})`,
                  }}
                >
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img
                      src={blog.image || "/placeholder.svg"}
                      alt={blog.title}
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge variant="secondary" className="bg-primary text-primary-foreground">
                        {blog.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-balance line-clamp-2">{blog.title}</h3>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{blog.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {blog.date}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {blog.readTime}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-black/80 hover:bg-black text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-black/80 hover:bg-black text-white p-3 rounded-full transition-all duration-200 hover:scale-110"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>

        <div className="flex justify-center mt-8 gap-2">
          {blogs.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentIndex ? "bg-primary" : "bg-muted"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
