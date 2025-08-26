import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const skills = [
  {
    category: "Frontend",
    technologies: [
      { name: "React.js", level: "Expert", color: "bg-blue-500" },
      { name: "Next.js", level: "Advanced", color: "bg-gray-900" },
      { name: "TypeScript", level: "Advanced", color: "bg-blue-600" },
      { name: "Tailwind CSS", level: "Expert", color: "bg-cyan-500" },
      { name: "Bootstrap", level: "Advanced", color: "bg-purple-600" },
      { name: "Flutter", level: "Intermediate", color: "bg-blue-400" },
    ]
  },
  {
    category: "Backend",
    technologies: [
      { name: "Node.js", level: "Expert", color: "bg-green-600" },
      { name: "Express.js", level: "Advanced", color: "bg-gray-700" },
      { name: "Spring Boot", level: "Intermediate", color: "bg-green-500" },
      { name: "Firebase", level: "Advanced", color: "bg-orange-500" },
    ]
  }
]

export function Skills() {
  return (
    <section className="py-20 px-4" id="skills">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Tech Stack
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Technologies I work with to bring ideas to life
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skillGroup, index) => (
            <Card key={skillGroup.category} className="glass-card group hover:shadow-2xl transition-all duration-500 hover:scale-105">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-center">
                  {skillGroup.category}
                </h3>
                <div className="space-y-4">
                  {skillGroup.technologies.map((tech, techIndex) => (
                    <div 
                      key={tech.name}
                      className="flex items-center justify-between p-4 rounded-lg bg-muted/50 hover:bg-muted transition-all duration-300 tech-badge"
                      style={{
                        animationDelay: `${index * 200 + techIndex * 100}ms`
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className={`w-3 h-3 rounded-full ${tech.color}`}
                        />
                        <span className="font-medium text-lg">
                          {tech.name}
                        </span>
                      </div>
                      <Badge variant="secondary" className="font-mono text-xs">
                        {tech.level}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-muted-foreground text-lg">
            Always learning and exploring new technologies
          </p>
        </div>
      </div>
    </section>
  )
}