import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Github, Linkedin, Mail, Phone, MapPin } from "lucide-react"

export function Contact() {
  return (
    <section className="py-20 px-4" id="contact">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            Let's Connect
          </h2>
          <p className="text-xl text-muted-foreground">
            Ready to bring your ideas to life? Let's discuss your next project.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="glass-card hover:shadow-2xl transition-all duration-500">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                  <Mail className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-muted-foreground">fabdushime20@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                  <Phone className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-muted-foreground">+ (250)780626361/738618158</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors">
                  <MapPin className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-muted-foreground">Kigali City, Rwanda</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card hover:shadow-2xl transition-all duration-500">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-6">Follow Me</h3>
              <div className="space-y-4">
                <Button 
                  variant="ghost" 
                  className="w-full justify-start h-16 text-left hover:bg-primary/10 transition-all duration-300 hover:scale-105"
                >
                  <Github className="h-6 w-6 mr-4" />
                  <div>
                    <p className="font-medium">GitHub</p>
                    <p className="text-sm text-muted-foreground">Check out my repositories</p>
                  </div>
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start h-16 text-left hover:bg-primary/10 transition-all duration-300 hover:scale-105"
                >
                  <Linkedin className="h-6 w-6 mr-4" />
                  <div>
                    <p className="font-medium">LinkedIn</p>
                    <p className="text-sm text-muted-foreground">Professional network</p>
                  </div>
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start h-16 text-left hover:bg-primary/10 transition-all duration-300 hover:scale-105"
                >
                  <Mail className="h-6 w-6 mr-4" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-muted-foreground">Direct message</p>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

     
      </div>
    </section>
  )
}