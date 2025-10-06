import { Zap, Code, Trophy, Users, Github, Twitter, Linkedin, Award, Target, Layers, Sparkles, Palette, Move, Box, X, Send, Link as LinkIcon, User, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import heroVisual from "@/assets/hero-visual.jpg";
import project1 from "@/assets/project-1.jpg";
import project2 from "@/assets/project-2.jpg";
import project3 from "@/assets/project-3.jpg";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-['Inter']">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-float-rotate" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-float-rotate" style={{ animationDelay: "-5s" }} />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-float" style={{ animationDelay: "-10s" }} />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-white/10">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-7 h-7 text-primary" />
              <span className="text-2xl font-['Poppins'] font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                STRIKE
              </span>
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#themes" className="relative text-foreground hover:text-primary transition-colors group">
                Themes
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#about" className="relative text-foreground hover:text-primary transition-colors group">
                About
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#showcase" className="relative text-foreground hover:text-primary transition-colors group">
                Showcase
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
              </a>
              <Button 
                className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity animate-pulse-glow font-semibold"
                asChild
              >
                <a href="#submit-modal">Submit Project</a>
              </Button>
            </div>

            {/* Mobile Menu Toggle - CSS Only */}
            <input type="checkbox" id="menu-toggle" className="hidden peer" />
            <label 
              htmlFor="menu-toggle" 
              className="md:hidden flex flex-col gap-1.5 cursor-pointer z-50"
            >
              <span className="w-6 h-0.5 bg-foreground transition-all peer-checked:rotate-45 peer-checked:translate-y-2" />
              <span className="w-6 h-0.5 bg-foreground transition-all peer-checked:opacity-0" />
              <span className="w-6 h-0.5 bg-foreground transition-all peer-checked:-rotate-45 peer-checked:-translate-y-2" />
            </label>

            {/* Mobile Menu */}
            <div className="hidden peer-checked:flex md:hidden absolute top-full left-0 right-0 flex-col gap-4 p-6 backdrop-blur-xl bg-background/95 border-b border-white/10">
              <a href="#themes" className="text-lg hover:text-primary transition-colors">Themes</a>
              <a href="#about" className="text-lg hover:text-primary transition-colors">About</a>
              <a href="#showcase" className="text-lg hover:text-primary transition-colors">Showcase</a>
              <Button className="bg-gradient-to-r from-primary to-secondary w-full" asChild>
                <a href="#submit-modal">Submit Project</a>
              </Button>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center relative z-10">
            <div className="animate-fade-in-up">
              <div className="flex gap-2 mb-6">
                <span className="px-3 py-1 text-xs font-semibold bg-primary/10 border border-primary/20 rounded-full text-primary">
                  HTML + CSS Only
                </span>
                <span className="px-3 py-1 text-xs font-semibold bg-accent/10 border border-accent/20 rounded-full text-accent">
                  No JavaScript
                </span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-['Poppins'] font-bold mb-6 leading-tight">
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-300% animate-gradient-text bg-clip-text text-transparent">
                  Build Stunning
                </span>
                <br />
                <span className="text-foreground">Web Experiences</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Join the ultimate HTML+CSS hackathon. Showcase your creativity, push the boundaries of pure CSS, and win amazing prizes.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all text-lg font-semibold animate-pulse-glow"
                  asChild
                >
                  <a href="#submit-modal">Start Building</a>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-foreground/20 hover:border-primary hover:text-primary transition-all text-lg"
                  asChild
                >
                  <a href="#about">Learn More</a>
                </Button>
              </div>
            </div>

            <div className="relative animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />
                <img 
                  src={heroVisual} 
                  alt="Futuristic coding interface with neon elements"
                  className="relative rounded-2xl shadow-2xl w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features/Themes Section */}
      <section id="themes" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-['Poppins'] font-bold mb-4">
              Hackathon <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Themes</span>
            </h2>
            <p className="text-lg text-muted-foreground">Choose your challenge and start creating</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Layers, title: "Landing Pages", desc: "Create stunning hero sections", color: "primary" },
              { icon: Sparkles, title: "CSS Animations", desc: "Push animation limits", color: "secondary" },
              { icon: Target, title: "UI Components", desc: "Build reusable elements", color: "accent" },
              { icon: Code, title: "Creative Layouts", desc: "Break the grid", color: "primary" }
            ].map((theme, index) => (
              <Card 
                key={index}
                className="group relative p-6 bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2 overflow-hidden"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative z-10">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br from-${theme.color} to-${theme.color === 'primary' ? 'secondary' : 'accent'} p-3 mb-4 group-hover:scale-110 transition-transform`}>
                    <theme.icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-xl font-['Poppins'] font-semibold mb-2">{theme.title}</h3>
                  <p className="text-muted-foreground text-sm">{theme.desc}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Gallery */}
      <section id="showcase" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-['Poppins'] font-bold mb-4">
              Featured <span className="bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">Projects</span>
            </h2>
            <p className="text-lg text-muted-foreground">Inspiration from previous winners</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { img: project1, title: "Neon Dashboard", author: "CodeMaster" },
              { img: project2, title: "Cyber Portfolio", author: "DesignPro" },
              { img: project3, title: "Gradient Landing", author: "WebWizard" }
            ].map((project, index) => (
              <div 
                key={index}
                className="group relative overflow-hidden rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.img} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-['Poppins'] font-semibold mb-1">{project.title}</h3>
                    <p className="text-sm text-muted-foreground">by {project.author}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CSS Power Showcase - Unique Interactive Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-['Poppins'] font-bold mb-4">
              CSS <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Superpowers</span>
            </h2>
            <p className="text-lg text-muted-foreground">See what's possible with pure HTML & CSS</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Interactive Card 1 - 3D Flip */}
            <div className="perspective-card h-80">
              <input type="checkbox" id="flip1" className="hidden peer" />
              <label 
                htmlFor="flip1"
                className="block h-full cursor-pointer [transform-style:preserve-3d] transition-transform duration-700 peer-checked:[transform:rotateY(180deg)]"
              >
                {/* Front */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center [backface-visibility:hidden]">
                  <Box className="w-16 h-16 text-primary mb-4 animate-float" />
                  <h3 className="text-xl font-['Poppins'] font-bold mb-2">3D Transformations</h3>
                  <p className="text-sm text-muted-foreground text-center">Click to flip</p>
                </div>
                
                {/* Back */}
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/20 to-accent/20 backdrop-blur-sm border border-white/10 rounded-xl p-6 flex flex-col items-center justify-center [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <Code className="w-12 h-12 text-secondary mb-3" />
                  <h4 className="font-['Poppins'] font-semibold mb-2">Pure CSS Magic</h4>
                  <p className="text-xs text-muted-foreground text-center">Using transform: rotateY() & backface-visibility</p>
                  <p className="text-xs text-accent mt-2">Click to flip back</p>
                </div>
              </label>
            </div>

            {/* Interactive Card 2 - Gradient Animation */}
            <div className="relative h-80 rounded-xl overflow-hidden group border border-white/10">
              <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-accent bg-200% animate-gradient-shift" />
              <div className="absolute inset-0 bg-background/80 backdrop-blur-sm group-hover:bg-background/40 transition-all duration-500" />
              <div className="relative h-full flex flex-col items-center justify-center p-6">
                <Palette className="w-16 h-16 text-accent mb-4" />
                <h3 className="text-xl font-['Poppins'] font-bold mb-2">Animated Gradients</h3>
                <p className="text-sm text-muted-foreground text-center mb-4">Hover to reveal</p>
                <div className="w-full h-2 rounded-full bg-gradient-to-r from-primary via-secondary to-accent bg-200% animate-gradient-shift" />
              </div>
            </div>

            {/* Interactive Card 3 - Morphing Shape */}
            <div className="relative h-80 rounded-xl bg-gradient-to-br from-accent/20 to-primary/20 backdrop-blur-sm border border-white/10 p-6 flex flex-col items-center justify-center overflow-hidden group">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-br from-primary to-secondary rounded-full transition-all duration-1000 group-hover:rounded-none group-hover:rotate-45 group-hover:scale-150 opacity-30" />
              <Move className="w-16 h-16 text-primary mb-4 relative z-10 group-hover:rotate-180 transition-transform duration-700" />
              <h3 className="text-xl font-['Poppins'] font-bold mb-2 relative z-10">Shape Morphing</h3>
              <p className="text-sm text-muted-foreground text-center relative z-10">Hover to transform</p>
            </div>
          </div>

          {/* Code Example Banner */}
          <div className="mt-12 relative overflow-hidden rounded-xl border border-white/10 bg-background-secondary p-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[100px]" />
            <div className="relative z-10 text-center">
              <Code className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="text-2xl font-['Poppins'] font-bold mb-2">
                All Built with <span className="text-primary">Zero JavaScript</span>
              </h3>
              <p className="text-muted-foreground mb-4">
                3D flips, gradient animations, morphing shapes - all powered by HTML & CSS
              </p>
              <div className="inline-block bg-background/80 backdrop-blur-sm rounded-lg px-6 py-3 border border-primary/20">
                <code className="text-sm text-accent font-mono">
                  :hover + transform + animation = <span className="text-primary">✨ Magic</span>
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About/How It Works */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-['Poppins'] font-bold mb-6">
                How It <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Works</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Simple rules, maximum creativity. Build something amazing with just HTML and CSS.
              </p>

              <div className="space-y-6">
                {[
                  { step: "01", title: "Pick a Theme", desc: "Choose from our exciting categories" },
                  { step: "02", title: "Build Your Project", desc: "HTML + CSS only - no JavaScript allowed" },
                  { step: "03", title: "Deploy & Submit", desc: "Host on GitHub Pages and share your link" },
                  { step: "04", title: "Win Prizes", desc: "Get judged on creativity, design & code quality" }
                ].map((item, index) => (
                  <div key={index} className="flex gap-4 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-['Poppins'] font-bold text-sm group-hover:scale-110 transition-transform">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-lg font-['Poppins'] font-semibold mb-1">{item.title}</h3>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Card className="p-6 bg-white/5 backdrop-blur-sm border border-white/10">
                <Trophy className="w-10 h-10 text-primary mb-4" />
                <h3 className="text-xl font-['Poppins'] font-semibold mb-2">Amazing Prizes</h3>
                <p className="text-muted-foreground">Win cash prizes, swag, and recognition in the community</p>
              </Card>

              <Card className="p-6 bg-white/5 backdrop-blur-sm border border-white/10">
                <Users className="w-10 h-10 text-secondary mb-4" />
                <h3 className="text-xl font-['Poppins'] font-semibold mb-2">Join the Community</h3>
                <p className="text-muted-foreground">Connect with designers and developers worldwide</p>
              </Card>

              <Card className="p-6 bg-white/5 backdrop-blur-sm border border-white/10">
                <Award className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-xl font-['Poppins'] font-semibold mb-2">Build Your Portfolio</h3>
                <p className="text-muted-foreground">Showcase your skills and stand out from the crowd</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA/Submit Section */}
      <section id="submit" className="py-20 relative">
        <div className="container mx-auto px-6">
          <Card className="relative overflow-hidden bg-gradient-to-r from-primary via-secondary to-accent p-12 md:p-16 text-center border-0">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-['Poppins'] font-bold mb-4 text-white">
                Ready to Build Something Amazing?
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                Submit your project via GitHub repository. Make sure it's deployed and accessible online.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="bg-white text-primary hover:bg-white/90 text-lg font-semibold shadow-xl hover:shadow-2xl transition-all"
                  asChild
                >
                  <a href="#submit-modal">
                    <Github className="w-5 h-5 mr-2" />
                    Submit on GitHub
                  </a>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-white text-white hover:bg-white hover:text-primary text-lg font-semibold"
                >
                  View Guidelines
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="w-6 h-6 text-primary" />
                <span className="text-xl font-['Poppins'] font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  STRIKE
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                The ultimate HTML+CSS hackathon for creative developers
              </p>
            </div>

            <div>
              <h4 className="font-['Poppins'] font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#themes" className="text-muted-foreground hover:text-primary transition-colors">Themes</a></li>
                <li><a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</a></li>
                <li><a href="#showcase" className="text-muted-foreground hover:text-primary transition-colors">Showcase</a></li>
                <li><a href="#submit" className="text-muted-foreground hover:text-primary transition-colors">Submit</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-['Poppins'] font-semibold mb-4">Connect</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                  <Twitter className="w-5 h-5 text-muted-foreground group-hover:text-white" />
                </a>
                <a href="https://github.com/samirsingh67" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                  <Github className="w-5 h-5 text-muted-foreground group-hover:text-white" />
                </a>
                <a href="https://www.linkedin.com/in/samir-singh-240157339?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all group">
                  <Linkedin className="w-5 h-5 text-muted-foreground group-hover:text-white" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8">
            <div className="text-center mb-6">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-[#0077B5] to-[#00A0DC] hover:opacity-90 transition-all text-white font-semibold shadow-lg hover:shadow-xl"
                asChild
              >
                <a href="https://www.linkedin.com/posts/samir-singh-240157339_html-css-webdevelopment-activity-7380996255017086976-s_3G?utm_source=share&utm_medium=member_android&rcm=ACoAAFCdVr4Bf6sqRGIaKJqHGhOpiWqzf-6cWjg" target="_blank" rel="noopener noreferrer">
                  <Linkedin className="w-5 h-5 mr-2" />
                  View on LinkedIn
                </a>
              </Button>
            </div>
            <p className="text-center text-sm text-muted-foreground">&copy; 2025 STRIKE Hackathon. Built with ❤️ using HTML & CSS only.</p>
          </div>
        </div>
      </footer>

      {/* CSS-Only Submission Form Modal */}
      <div id="submit-modal" className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100] opacity-0 pointer-events-none transition-opacity duration-300 target:opacity-100 target:pointer-events-auto">
        {/* Click outside to close */}
        <a href="#" className="absolute inset-0" aria-label="Close modal" />
        
        <div className="min-h-screen flex items-center justify-center p-4">
          <div className="relative w-full max-w-2xl bg-background-secondary border-2 border-white/20 rounded-2xl shadow-2xl animate-fade-in-up overflow-hidden" onClick={(e) => e.stopPropagation()}>
            {/* Decorative Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-[100px]" />
            
            {/* Close Button */}
            <a 
              href="#" 
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 transition-all group"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 text-muted-foreground group-hover:text-foreground" />
            </a>

            {/* Modal Content */}
            <div className="relative z-10 p-8 md:p-12">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mb-4">
                  <Send className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl md:text-4xl font-['Poppins'] font-bold mb-2">
                  Submit Your <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Project</span>
                </h2>
                <p className="text-muted-foreground">Share your amazing HTML+CSS creation with us</p>
              </div>

              <form 
                action="https://formspree.io/f/YOUR_FORM_ID" 
                method="POST"
                className="space-y-6"
              >
                {/* Name Field */}
                <div className="space-y-2">
                  <label htmlFor="name" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <User className="w-4 h-4 text-primary" />
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* Email Field */}
                <div className="space-y-2">
                  <label htmlFor="email" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Mail className="w-4 h-4 text-secondary" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    maxLength={255}
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* GitHub Repo URL */}
                <div className="space-y-2">
                  <label htmlFor="repo-url" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Github className="w-4 h-4 text-accent" />
                    GitHub Repository URL
                  </label>
                  <input
                    type="url"
                    id="repo-url"
                    name="repo-url"
                    required
                    placeholder="https://github.com/username/project"
                    pattern="https://github\.com/.*"
                    title="Please enter a valid GitHub repository URL"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* Live Demo URL */}
                <div className="space-y-2">
                  <label htmlFor="demo-url" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <LinkIcon className="w-4 h-4 text-primary" />
                    Live Demo URL
                  </label>
                  <input
                    type="url"
                    id="demo-url"
                    name="demo-url"
                    required
                    placeholder="https://yourproject.github.io"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* Project Description */}
                <div className="space-y-2">
                  <label htmlFor="description" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Code className="w-4 h-4 text-secondary" />
                    Project Description
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    required
                    minLength={20}
                    maxLength={1000}
                    rows={4}
                    placeholder="Tell us about your project, techniques used, and what makes it unique..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 transition-all resize-none placeholder:text-muted-foreground/50"
                  />
                </div>

                {/* Theme Selection */}
                <div className="space-y-2">
                  <label htmlFor="theme" className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Target className="w-4 h-4 text-accent" />
                    Project Theme
                  </label>
                  <select
                    id="theme"
                    name="theme"
                    required
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all cursor-pointer"
                  >
                    <option value="" className="bg-background-secondary">Select a theme</option>
                    <option value="landing-pages" className="bg-background-secondary">Landing Pages</option>
                    <option value="css-animations" className="bg-background-secondary">CSS Animations</option>
                    <option value="ui-components" className="bg-background-secondary">UI Components</option>
                    <option value="creative-layouts" className="bg-background-secondary">Creative Layouts</option>
                  </select>
                </div>

                {/* Terms Checkbox */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="terms"
                    name="terms"
                    required
                    className="mt-1 w-4 h-4 rounded border-white/20 bg-white/5 accent-primary cursor-pointer"
                  />
                  <label htmlFor="terms" className="text-sm text-muted-foreground">
                    I confirm that my project uses only HTML and CSS (no JavaScript) and is deployed on GitHub Pages or similar platform
                  </label>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full px-6 py-4 bg-gradient-to-r from-primary via-secondary to-accent text-white font-['Poppins'] font-semibold text-lg rounded-lg hover:opacity-90 transition-all shadow-xl hover:shadow-2xl relative overflow-hidden group"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      <Send className="w-5 h-5" />
                      Submit Your Project
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-accent via-secondary to-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>

                {/* Help Text */}
                <p className="text-xs text-center text-muted-foreground">
                  Need help? Check our{" "}
                  <a href="#about" className="text-primary hover:underline">submission guidelines</a>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
