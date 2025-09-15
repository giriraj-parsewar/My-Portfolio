"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, Play } from "lucide-react"
import dynamic from "next/dynamic"

const HeroCanvas = dynamic(() => import("./HeroCanvas"), { ssr: false })

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-black px-6">
  <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 max-w-7xl mx-auto w-full">
    
    {/* Left: Model */}
    <div className="flex justify-center items-center">
      <HeroCanvas />
    </div>

    {/* Right: Content */}
    
        <div className="relative z-10 text-center md:text-left">
          <div
            className={`transition-all duration-1000 ${isLoaded ? "fade-in-up" : "opacity-0"}`}
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 glow-text">
              GIRIRAJ PARSEWAR
            </h1>
            <p className="text-lg md:text-2xl text-muted-foreground mb-6 font-mono">
              {"<"} Now Streaming: SDE Intern @ Setu (PineLabs) {" />"}
            </p>
            <p className="text-base md:text-lg text-foreground/80 mb-10 max-w-xl leading-relaxed">
              VIT Bhopal B.Tech CS Student (CGPA: 8.90) | President of Android
              Club | Optimizing React.js codebases and leading 150+ member tech
              communities.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 text-lg">
                <Play className="mr-2 h-5 w-5" />
                Watch My Story
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/20 text-white hover:bg-white/10 px-8 py-3 text-lg"
              >
                View Projects
              </Button>
            </div>
          </div>

          {/* Scroll Down Chevron */}
          {/* <div
            className={`absolute bottom-8 left-1/2 md:left-0 md:translate-x-0 -translate-x-1/2 transition-all duration-1000 delay-500 ${
              isLoaded ? "slide-in" : "opacity-0"
            }`}
          >
            <ChevronDown className="h-8 w-8 text-red-500 animate-bounce" />
          </div> */}
        </div>
      </div>
    </section>
  )
}
