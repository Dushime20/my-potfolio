import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, Smartphone } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "Full-stack e-commerce solution with real-time inventory management, payment integration, and admin dashboard.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=500&h=300&fit=crop",
    technologies: ["React.js", "Node.js", "Express", "Firebase", "Tailwind CSS"],
    demoUrl: "#",
    githubUrl: "#",
    type: "Web Application"
  },
  {
    id: 2,
    title: "Task Management API",
    description: "RESTful API built with Spring Boot for team collaboration with JWT authentication and real-time notifications.",
    image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=500&h=300&fit=crop",
    technologies: ["Spring Boot", "Java", "PostgreSQL", "JWT", "WebSocket"],
    demoUrl: "#",
    githubUrl: "#",
    type: "Backend API"
  },
  {
    id: 3,
    title: "Mobile Fitness Tracker",
    description: "Cross-platform mobile app for tracking workouts and nutrition with offline capability and data synchronization.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop",
    technologies: ["Flutter", "Dart", "Firebase", "SQLite", "Provider"],
    demoUrl: "#",
    githubUrl: "#",
    type: "Mobile App"
  },
  {
    id: 4,
    title: "Real-time Chat Application",
    description: "Modern chat app with end-to-end encryption, file sharing, and video calling built with React and Socket.io.",
    image: "https://images.unsplash.com/photo-1577563908411-5077b6dc7624?w=500&h=300&fit=crop",
    technologies: ["React.js", "Socket.io", "Node.js", "MongoDB", "TypeScript"],
    demoUrl: "#",
    githubUrl: "#",
    type: "Web Application"
  },
  {
    id: 5,
    title: "Portfolio Dashboard",
    description: "Next.js dashboard for tracking investments and portfolio performance with interactive charts and market data.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    technologies: ["Next.js", "TypeScript", "Chart.js", "Prisma", "Vercel"],
    demoUrl: "#",
    githubUrl: "#",
    type: "Web Application"
  },
  {
    id: 6,
    title: "Microservices Architecture",
    description: "Scalable microservices system with Docker containers, API Gateway, and service discovery for enterprise clients.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=500&h=300&fit=crop",
    technologies: ["Spring Boot", "Docker", "Kubernetes", "Redis", "RabbitMQ"],
    demoUrl: "#",
    githubUrl: "#",
    type: "Architecture"
  }
]

export function Projects() {
  return (
    <section className="py-20 px-4" id="projects">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A collection of projects showcasing my full-stack development skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={project.id} 
              className="glass-card group hover:shadow-2xl transition-all duration-500 hover:scale-105 overflow-hidden"
              style={{
                animationDelay: `${index * 150}ms`
              }}
            >
              <div className="relative overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <Badge variant="secondary" className="backdrop-blur-sm bg-background/80">
                    {project.type}
                  </Badge>
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl font-bold group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground line-clamp-3">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge 
                      key={tech} 
                      variant="outline" 
                      className="text-xs border-primary/30 hover:border-primary/60 transition-colors"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3 pt-4">
                  <Button 
                    size="sm" 
                    className="flex-1 bg-primary hover:bg-primary/90 transition-all duration-300 hover:scale-105"
                    asChild
                  >
                    <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {project.type === "Mobile App" ? (
                        <>
                          <Smartphone className="mr-1 h-4 w-4" />
                          Demo
                        </>
                      ) : (
                        "Live Demo"
                      )}
                    </a>
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="border-primary/50 hover:bg-primary/10 transition-all duration-300 hover:scale-105"
                    asChild
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-16">
          <Button 
            size="lg" 
            variant="outline" 
            className="border-2 border-primary/50 hover:bg-primary/10 px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105"
          >
            <Github className="mr-2 h-5 w-5" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  )
}