import { Button } from "@/components/ui/button";

import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}

      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20" />

      {/* Floating elements */}

      <div className="absolute top-20 left-20 w-72 h-72 bg-primary/30 rounded-full blur-3xl animate-pulse" />

      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10 ">
        <div className="flex gap-3  justify-center mt-20">
          <div className="ml-8 mt-10 transition-all duration-300 hover:scale-105">
            <img
              src="/fab.jpg"
              alt="Avatar"
              className="w-64 h-64 md:w-80 md:h-80 mb-6 rounded-md shadow-lg object-cover mx-auto bg-blue-300"
            />
          </div>

          <div className=" max-w-4xl mx-auto fade-in">
            <div className="mb-12  px-4">
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
                <span className="block">Hi, I'm</span>
                <span className="block bg-gradient-to-r from-blue-500 via-indigo-700 to-purple-600 bg-clip-text text-transparent">
                  DUSHIMIMANA Fabrice
                </span>
                <span className="block bg-gradient-to-r from-purple-700 via-sky-500 to-teal-400 bg-clip-text text-transparent">
                  Full Stack Developer
                </span>
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed">
                Crafting digital experiences with modern technologies.
                <br />
                From responsive frontends to scalable backends.
              </p>
            </div>

            <div className="flex flex-wrap  gap-4 mb-12">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary/50 hover:bg-primary/10 px-8 py-6 text-lg rounded-xl transition-all duration-300 hover:scale-105"
              >
                <Github className="mr-2 h-5 w-5" />
                View Projects
              </Button>
            </div>

            <div className="flex  gap-6 mb-16">
              <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 rounded-full hover:bg-primary/10 hover:scale-110 transition-all duration-300"
              >
                <Github className="h-6 w-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 rounded-full hover:bg-primary/10 hover:scale-110 transition-all duration-300"
              >
                <Linkedin className="h-6 w-6" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                className="h-12 w-12 rounded-full hover:bg-primary/10 hover:scale-110 transition-all duration-300"
              >
                <Mail className="h-6 w-6" />
              </Button>
            </div>

            <div className="animate-bounce">
              <ArrowDown className="h-8 w-8 mx-auto text-muted-foreground" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
