import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, BookOpen, Users, Menu, Award, Briefcase, Code, Calendar, ArrowRight } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import Bali from "@/assets/Bali.jpg";
import { motion } from "framer-motion";
import heroLeft from "@/assets/hero-left.jpg";
import heroRight from "@/assets/hero-right.jpg";
import carousel1 from "@/assets/Building1.jpg";
import carousel2 from "@/assets/Computer lab.jpg";
import carousel3 from "@/assets/Practical.jpg";
import carousel4 from "@/assets/matric1.jpg";
import staffPrincipal from "@/assets/Rector.jpg";
import staffVicePrincipal from "@/assets/registrar.jpg";
import staffRegistrar from "@/assets/Dean.jpg";
import staffDean from "@/assets/bursar.jpg";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import Autoplay from "embla-carousel-autoplay";

const Welcome = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [news, setNews] = useState<any[]>([]);
  const plugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: true })
  );

  useEffect(() => {
    setIsVisible(true);
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const { data, error } = await supabase
        .from("news_updates")
        .select("*")
        .order("date", { ascending: false })
        .limit(6);

      if (error) throw error;
      setNews(data || []);
    } catch (error) {
      console.error("Error fetching news:", error);
      // Keep empty array if there's an error
    }
  };

  const handleNavigation = (path: string) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1s" }} />
      </div>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-6 flex justify-between items-center backdrop-blur-sm bg-background/80 sticky top-0 z-50 border-b border-border/50">
          <div className="flex items-center gap-3">
            {/* <GraduationCap className="h-10 w-10 text-primary" /> */}
            <img src={Bali} className="h-13 w-12" />
            <div>
              <h1 className="text-2xl font-bold text-foreground">Federal Polytechnic Bali</h1>
              <p className="text-sm text-muted-foreground">Academic Information System</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => navigate("/")}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Home
            </button>
            <button 
              onClick={() => navigate("/about")}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              About
            </button>
            <button 
              onClick={() => navigate("/contact")}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              Contact Us
            </button>
            <Button 
              onClick={() => navigate("/auth")}
              className="bg-primary hover:bg-primary/90"
            >
              Sign In
            </Button>
          </nav>
          
          {/* Mobile Menu */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] bg-background">
              <div className="flex flex-col gap-6 mt-8">
                <button 
                  onClick={() => handleNavigation("/")}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors text-left"
                >
                  Home
                </button>
                <button 
                  onClick={() => handleNavigation("/about")}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors text-left"
                >
                  About
                </button>
                <button 
                  onClick={() => handleNavigation("/contact")}
                  className="text-lg font-medium text-foreground hover:text-primary transition-colors text-left"
                >
                  Contact Us
                </button>
                <Button 
                  onClick={() => handleNavigation("/auth")}
                  className="bg-primary hover:bg-primary/90 w-full"
                >
                  Sign In
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </header>
         <div
      style={{
        height: "9vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#000", // dark background for glow
        overflow: "hidden",
      }}
    >
      <motion.h1
        animate={{
          x: ["-40%", "40%", "-40%"], // move left & right
          color: ["#ff0000", "#00ff00", "#0000ff", "#ff00ff"], // cycle through colors
          textShadow: [
            "0 0 10px #ff0000",
            "0 0 20px #00ff00",
            "0 0 20px #0000ff",
            "0 0 10px #ff00ff",
          ],
        }}
        transition={{
          repeat: Infinity,
          duration: 6,
          ease: "easeInOut",
        }}
        style={{
          fontSize: "2.5rem",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
      WELCOME TO FEDERAL POLYTECHNIC BALI, TARABA STATE
      </motion.h1>
    </div>

        {/* Carousel Hero Section */}
        <section className="relative py-16 overflow-hidden">
          <div className="container mx-auto px-6">
            <div className={`text-center mb-12 transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"
            }`}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Experience Campus Life
              </h2>
              <p className="text-xl text-muted-foreground">
                Discover the vibrant community at Federal Polytechnic Bali
              </p>
            </div>
            
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              plugins={[plugin.current]}
              className={`w-full max-w-6xl mx-auto transition-all duration-1000 delay-200 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <CarouselContent>
                <CarouselItem>
                  <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden group">
                    <img 
                      src={carousel1} 
                      alt="Modern Campus Building" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end">
                      <div className="p-8 md:p-12">
                        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                          State-of-the-Art Facilities
                        </h3>
                        <p className="text-lg text-muted-foreground">
                          Modern infrastructure designed for excellence in education
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
                
                <CarouselItem>
                  <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden group">
                    <img 
                      src={carousel2} 
                      alt="Students Learning" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end">
                      <div className="p-8 md:p-12">
                        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                          Digital Learning Resources
                        </h3>
                        <p className="text-lg text-muted-foreground">
                          Access cutting-edge technology and learning materials
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
                
                <CarouselItem>
                  <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden group">
                    <img 
                      src={carousel3} 
                      alt="Science Laboratory" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end">
                      <div className="p-8 md:p-12">
                        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                          Hands-On Experience
                        </h3>
                        <p className="text-lg text-muted-foreground">
                          Practical learning in world-class laboratories
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
                
                <CarouselItem>
                  <div className="relative h-[400px] md:h-[600px] rounded-2xl overflow-hidden group">
                    <img 
                      src={carousel4} 
                      alt="Graduation Ceremony" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent flex items-end">
                      <div className="p-8 md:p-12">
                        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
                          Celebrate Success
                        </h3>
                        <p className="text-lg text-muted-foreground">
                          Join our community of successful graduates
                        </p>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              </CarouselContent>
              <CarouselPrevious className="left-4" />
              <CarouselNext className="right-4" />
            </Carousel>
          </div>
        </section>

        {/* Management Staff Section */}
        <section className="py-20 bg-gradient-to-br from-secondary/5 via-background to-primary/5">
          <div className="container mx-auto px-6">
            <div className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"
            }`}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Our Leadership Team
              </h2>
              <p className="text-xl text-muted-foreground">
                Meet the dedicated professionals guiding our institution
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {[
                { name: "Dr. Muhammad Usman", position: "RECTOR", image: staffPrincipal },
                { name: "Mr. Umar Ibrahim Baba", position: "REGESTRER", image: staffVicePrincipal },
                { name: "Dr. Abdu Talaka", position: "DEAN OF SCHOOL", image: staffRegistrar },
                { name: "Alh. Abdulmumini Barkindo", position: "BURSER", image: staffDean },
              ].map((staff, index) => (
                <div 
                  key={index}
                  className={`group relative bg-background rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 ${
                    isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <img 
                      src={staff.image} 
                      alt={staff.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <div className="p-6 text-center">
                    <h3 className="text-xl font-bold text-foreground mb-2">
                      {staff.name}
                    </h3>
                    <p className="text-primary font-semibold mb-1">
                      {staff.position}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* School Programs Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
          <div className="container mx-auto px-6">
            <div className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"
            }`}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                Our Programs
              </h2>
              <p className="text-xl text-muted-foreground">
                Explore diverse academic programs designed for your success
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {[
                {
                  icon: Code,
                  title: "Computer Science",
                  description: "Master modern software development, AI, and cybersecurity",
                  duration: "ND & HND Programs",
                  color: "text-primary"
                },
                {
                  icon: Briefcase,
                  title: "Business Administration",
                  description: "Develop leadership skills and business acumen",
                  duration: "ND & HND Programs",
                  color: "text-secondary"
                },
                {
                  icon: Award,
                  title: "Engineering",
                  description: "Hands-on training in electrical and mechanical engineering",
                  duration: "ND & HND Programs",
                  color: "text-accent"
                },
                {
                  icon: BookOpen,
                  title: "Accounting",
                  description: "Professional accounting and financial management",
                  duration: "ND & HND Programs",
                  color: "text-primary"
                },
                {
                  icon: Users,
                  title: "Mass Communication",
                  description: "Modern journalism, public relations, and media production",
                  duration: "ND & HND Programs",
                  color: "text-secondary"
                },
                {
                  icon: GraduationCap,
                  title: "Science Laboratory Technology",
                  description: "Practical laboratory skills and scientific research",
                  duration: "ND & HND Programs",
                  color: "text-accent"
                }
              ].map((program, index) => (
                <div 
                  key={index}
                  className={`group relative bg-card border border-border rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 ${
                    isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`${program.color} mb-6 transition-transform duration-500 group-hover:scale-110`}>
                    <program.icon className="h-12 w-12" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-3">
                    {program.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {program.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-primary">
                      {program.duration}
                    </span>
                    <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-2 transition-all duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* News & Updates Section */}
        <section className="py-20 bg-gradient-to-br from-secondary/5 via-background to-primary/5">
          <div className="container mx-auto px-6">
            <div className={`text-center mb-16 transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"
            }`}>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
                News & Updates
              </h2>
              <p className="text-xl text-muted-foreground">
                Stay informed about the latest happenings at FPB
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              {news.length === 0 ? (
                <div className="col-span-3 text-center py-12">
                  <p className="text-muted-foreground text-lg">
                    No news updates available at the moment. Check back soon!
                  </p>
                </div>
              ) : (
                news.map((newsItem, index) => (
                  <div 
                    key={newsItem.id}
                    className={`group relative bg-card border border-border rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-500 ${
                      isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    {newsItem.urgent && (
                      <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground text-xs font-bold px-3 py-1 rounded-full">
                        URGENT
                      </div>
                    )}
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">
                          {new Date(newsItem.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </span>
                        <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-semibold">
                          {newsItem.category}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                        {newsItem.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed mb-4">
                        {newsItem.excerpt}
                      </p>
                      <button className="text-primary font-semibold flex items-center gap-2 group-hover:gap-3 transition-all">
                        Read More
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>

        {/* Split Screen Hero */}
        <div className="flex-1 grid md:grid-cols-2 gap-0">
          {/* Left Panel */}
          <div 
            className={`relative overflow-hidden transition-all duration-1000 ${
              isVisible ? "translate-x-0 opacity-100" : "-translate-x-full opacity-0"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
            <img 
              src={heroLeft} 
              alt="Modern Learning Environment" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="bg-background/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl max-w-md transform transition-all duration-700 hover:scale-105">
                <BookOpen className="h-16 w-16 text-primary mb-4" />
                <h2 className="text-3xl font-bold mb-4 text-foreground">Digital Learning Polytechnic</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Access your courses, track your progress, and achieve academic excellence through our modern platform.
                </p>
              </div>
            </div>
          </div>

          {/* Right Panel */}
          <div 
            className={`relative overflow-hidden transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
            }`}
          >
            <div className="absolute inset-0 bg-gradient-to-bl from-secondary/20 to-transparent" />
            <img 
              src={heroRight} 
              alt="Academic Excellence" 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="bg-background/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl max-w-md transform transition-all duration-700 hover:scale-105">
                <Users className="h-16 w-16 text-secondary mb-4" />
                <h2 className="text-3xl font-bold mb-4 text-foreground">Collaborative Excellence</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Connect with lecturers, manage classes, and experience seamless academic administration.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className={`p-8 text-center transition-all duration-1000 delay-500 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        }`}>
          <h3 className="text-xl font-semibold mb-4 text-foreground">Ready to get started?</h3>
          <Button 
            onClick={() => navigate("/auth")}
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-primary-foreground shadow-lg"
          >
            Access Your Dashboard
          </Button>
        </div>

        {/* Footer */}
        <footer className={`mt-auto bg-gradient-to-r from-primary/10 via-background to-secondary/10 border-t border-border transition-all duration-1000 delay-700 ${
          isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
        }`}>
          <div className="container mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {/* Institution Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <GraduationCap className="h-8 w-8 text-primary" />
                  <h3 className="text-lg font-bold text-foreground">FPB</h3>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Federal Polytechnic Bali - Empowering minds, shaping futures through quality education.
                </p>
              </div>

              {/* Quick Links */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">Quick Links</h4>
                <ul className="space-y-2">
                  <li>
                    <button onClick={() => navigate("/auth")} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Student Portal
                    </button>
                  </li>
                  <li>
                    <button onClick={() => navigate("/auth")} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Lecturer Portal
                    </button>
                  </li>
                  <li>
                    <button onClick={() => navigate("/auth")} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Admin Portal
                    </button>
                  </li>
                </ul>
              </div>

              {/* Resources */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">Resources</h4>
                <ul className="space-y-2">
                  <li>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Academic Calendar
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Course Catalog
                    </a>
                  </li>
                  <li>
                    <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      Help & Support
                    </a>
                  </li>
                </ul>
              </div>

              {/* Contact */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground uppercase tracking-wider">Contact</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>Bali, Taraba State</li>
                  <li>Nigeria</li>
                  <li className="pt-2">
                    <a href="mailto:info@fpb.edu.ng" className="hover:text-primary transition-colors">
                      info@fpb.edu.ng
                    </a>
                  </li>
                  <li>
                    <a href="tel:+234" className="hover:text-primary transition-colors">
                      +2348109599219
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-sm text-muted-foreground">
                  © {new Date().getFullYear()} Federal Polytechnic Bali. All rights reserved.
                </p>
                <div className="flex gap-6">
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Privacy Policy
                  </a>
                  <a href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    Terms of Service
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="text-center text-sm text-muted-foreground">  Designed by Usman Muhammad Tukur</div>
        </footer>
      </div>
    </div>
  );
};

export default Welcome;