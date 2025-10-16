import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { GraduationCap, Target, Users, Award, BookOpen } from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="p-6 flex justify-between items-center backdrop-blur-sm bg-background/80 sticky top-0 z-50 border-b border-border/50">
        <div className="flex items-center gap-3">
          <GraduationCap className="h-10 w-10 text-primary" />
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
            className="text-sm font-medium text-primary transition-colors"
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
        
        <Button 
          onClick={() => navigate("/auth")}
          className="md:hidden bg-primary hover:bg-primary/90"
        >
          Sign In
        </Button>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About Federal Polytechnic Bali</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Committed to excellence in technical and vocational education, shaping the future of Nigeria's workforce.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-card p-8 rounded-2xl shadow-lg border border-border hover:shadow-xl transition-shadow">
            <Target className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
            <p className="text-muted-foreground leading-relaxed">
              To provide quality technical and vocational education that empowers students with practical skills, 
              innovative thinking, and professional excellence to meet the demands of a dynamic global economy.
            </p>
          </div>
          
          <div className="bg-card p-8 rounded-2xl shadow-lg border border-border hover:shadow-xl transition-shadow">
            <Award className="h-12 w-12 text-secondary mb-4" />
            <h3 className="text-2xl font-bold text-foreground mb-4">Our Vision</h3>
            <p className="text-muted-foreground leading-relaxed">
              To be a leading polytechnic institution in Nigeria, recognized for academic excellence, 
              research innovation, and producing graduates who are industry-ready and globally competitive.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-card p-8 rounded-2xl shadow-lg border border-border mb-16">
          <h3 className="text-2xl font-bold text-foreground mb-6 text-center">Our Core Values</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <BookOpen className="h-10 w-10 text-primary mx-auto mb-3" />
              <h4 className="font-semibold text-foreground mb-2">Excellence</h4>
              <p className="text-sm text-muted-foreground">
                Striving for the highest standards in education and service delivery
              </p>
            </div>
            <div className="text-center">
              <Users className="h-10 w-10 text-secondary mx-auto mb-3" />
              <h4 className="font-semibold text-foreground mb-2">Integrity</h4>
              <p className="text-sm text-muted-foreground">
                Upholding honesty, transparency, and ethical conduct in all our activities
              </p>
            </div>
            <div className="text-center">
              <GraduationCap className="h-10 w-10 text-primary mx-auto mb-3" />
              <h4 className="font-semibold text-foreground mb-2">Innovation</h4>
              <p className="text-sm text-muted-foreground">
                Encouraging creative thinking and practical solutions to real-world challenges
              </p>
            </div>
          </div>
        </div>

        {/* About the System */}
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 p-8 rounded-2xl border border-border">
          <h3 className="text-2xl font-bold text-foreground mb-4 text-center">Academic Information System</h3>
          <p className="text-muted-foreground leading-relaxed max-w-3xl mx-auto text-center mb-6">
            Our modern Academic Information System streamlines the educational experience for students, lecturers, and administrators. 
            Access course materials, manage registrations, track academic progress, and facilitate seamless communication—all in one platform.
          </p>
          <div className="text-center">
            <Button 
              onClick={() => navigate("/auth")}
              size="lg"
              className="bg-primary hover:bg-primary/90"
            >
              Get Started
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
