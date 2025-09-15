"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Award, Briefcase, GraduationCap, Users } from "lucide-react"

const timelineData = [
  {
    id: 1,
    type: "experience",
    title: "SDE Intern",
    organization: "Setu (by PineLabs)",
    location: "Bangalore, India",
    period: "December 2024 – March 2025",
    description:
      "Optimizing React.js and Next.js codebases, spearheading UI migrations, and integrating analytics tools for improved performance and user tracking.",
    achievements: [
      "Increased performance scores by 20% through lazy loading and image compression",
      "Enhanced accessibility scores to 95+ ensuring WCAG compliance",
      "Migrated 5+ web projects upgrading Fictoan UI from v0.39.1 to v1.11.1",
      "Integrated GTM, GA, and Microsoft Clarity for user data funnel tracking",
    ],
    icon: Briefcase,
  },
  {
    id: 2,
    type: "leadership",
    title: "President, Android Club",
    organization: "VIT Bhopal University",
    location: "Bhopal, India",
    period: "June 2023 – Present",
    description:
      "Leading a 150+ member team, organizing mobile development workshops and coding events, architecting club website with blog and payment gateway.",
    achievements: [
      "Led 150+ member technical team",
      "Organized mobile development workshops and coding events",
      "Architected club website with blog and payment gateway",
      "Engaged 3,500+ STEM students through community initiatives",
    ],
    icon: Users,
  },
  {
    id: 3,
    type: "leadership",
    title: "Technical Team Lead, Freelancing Club",
    organization: "VIT Bhopal University",
    location: "Bhopal, India",
    period: "January 2024 – Present",
    description:
      "Guided team to 300% attendance growth through QR-based registration, expanded departments and projects from 2 to 4.",
    achievements: [
      "Achieved 300% attendance growth through QR-based registration",
      "Expanded departments and projects from 2 to 4",
      "Led technical initiatives and project development",
      "Mentored team members in various technologies",
    ],
    icon: Users,
  },
  {
    id: 4,
    type: "education",
    title: "B.Tech Computer Science",
    organization: "VIT Bhopal University",
    location: "Bhopal, India",
    period: "September 2022 - May 2026",
    description:
      "Pursuing Bachelor of Technology in Computer Science with exceptional academic performance and active involvement in technical communities.",
    achievements: [
      "CGPA: 8.90/10",
      "President of Android Club",
      "Technical Team Lead of Freelancing Club",
      "Active in multiple technical initiatives",
    ],
    icon: GraduationCap,
  },
  {
    id: 5,
    type: "achievement",
    title: "Nokia Accelerate Her in Tech Hackathon",
    organization: "Nokia",
    location: "Global (Online)",
    period: "2024",
    description:
      "Qualified for Round 2 of prestigious hackathon, ranking among top participants from a massive global applicant pool.",
    achievements: [
      "Ranked 346 among 4,000+ selected participants",
      "Selected from global applicant pool of 33,000+",
      "Qualified for Round 2 of the competition",
      "Demonstrated exceptional technical and innovation skills",
    ],
    icon: Award,
  },
  {
    id: 6,
    type: "achievement",
    title: "JEE Advanced 2022",
    organization: "National Testing Agency",
    location: "India",
    period: "2022",
    description: "Secured All India Rank 23246 in one of India's most competitive engineering entrance examinations.",
    achievements: [
      "All India Rank: 23246",
      "Top percentile nationally",
      "Qualified for premier engineering institutes",
      "Demonstrated strong analytical and problem-solving skills",
    ],
    icon: Award,
  },
  {
    id: 7,
    type: "achievement",
    title: "Competitive Programming Excellence",
    organization: "LeetCode & GeeksforGeeks",
    location: "Online Platforms",
    period: "Ongoing",
    description:
      "Achieved top 10 percent ranking on major competitive programming platforms with consistent problem-solving practice.",
    achievements: [
      "Top 10% ranking on LeetCode",
      "Top 10% ranking on GeeksforGeeks",
      "200+ problems solved across DSA topics",
      "Strong foundation in algorithms and data structures",
    ],
    icon: Award,
  },
]

const typeColors = {
  education: "bg-blue-500",
  experience: "bg-green-500",
  leadership: "bg-purple-500",
  achievement: "bg-yellow-500",
}

const typeLabels = {
  education: "Education",
  experience: "Experience",
  leadership: "Leadership",
  achievement: "Achievement",
}

export function TimelineSection() {
  const [selectedItem, setSelectedItem] = useState<number | null>(null)

  return (
    <section className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            My <span className="text-primary">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground">Seasons of growth, learning, and achievements</p>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

          <div className="space-y-8">
            {timelineData.map((item, index) => {
              const Icon = item.icon
              const isSelected = selectedItem === item.id

              return (
                <div key={item.id} className={`relative transition-all duration-300 ${isSelected ? "scale-105" : ""}`}>
                  {/* Timeline dot */}
                  <div
                    className={`absolute left-6 w-4 h-4 rounded-full border-4 border-background ${typeColors[item.type as keyof typeof typeColors]} z-10`}
                  />

                  <div className="ml-20">
                    <Card
                      className={`bg-card border-border hover:border-primary/50 transition-all duration-300 cursor-pointer ${
                        isSelected ? "border-primary shadow-lg shadow-primary/20" : ""
                      }`}
                      onClick={() => setSelectedItem(isSelected ? null : item.id)}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${typeColors[item.type as keyof typeof typeColors]}`}>
                              <Icon className="h-5 w-5 text-white" />
                            </div>
                            <div>
                              <Badge variant="outline" className="mb-2">
                                {typeLabels[item.type as keyof typeof typeLabels]}
                              </Badge>
                              <h3 className="text-xl font-bold text-balance">{item.title}</h3>
                              <p className="text-primary font-medium">{item.organization}</p>
                            </div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {item.period}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {item.location}
                          </div>
                        </div>

                        <p className="text-foreground/80 mb-4 leading-relaxed">{item.description}</p>

                        {isSelected && (
                          <div className="fade-in-up">
                            <h4 className="font-semibold mb-2">Key Achievements:</h4>
                            <ul className="space-y-1">
                              {item.achievements.map((achievement, idx) => (
                                <li key={idx} className="flex items-center gap-2 text-sm">
                                  <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                                  {achievement}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
