import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bus, MapPin, Clock, Users, CheckCircle, ArrowRight } from "lucide-react";
import { useState } from "react";
import heroBackground from "@/assets/hero-background.jpg";
import LoginForm from "@/components/LoginForm";
import RegisterForm from "@/components/RegisterForm";
import PassTypes from "@/components/PassTypes";
import RouteInfo from "@/components/RouteInfo";
import BusAvailability from "@/components/BusAvailability";
import BusPass from "@/components/BusPass";

const Index = () => {
  const [activeView, setActiveView] = useState<'home' | 'login' | 'register' | 'buspass'>('home');

  const features = [
    {
      icon: Bus,
      title: "Easy Pass Registration",
      description: "Register for your bus pass quickly and securely online",
    },
    {
      icon: MapPin,
      title: "Route Information",
      description: "Access detailed route maps and timetables",
    },
    {
      icon: Clock,
      title: "Real-time Updates",
      description: "Get live bus tracking and schedule updates",
    },
    {
      icon: Users,
      title: "Multiple Pass Types",
      description: "Student, senior, and regular passes available",
    },
  ];

  const stats = [
    { number: "50+", label: "Bus Routes" },
    { number: "500+", label: "Daily Trips" },
    { number: "10K+", label: "Active Users" },
    { number: "99%", label: "Satisfaction" },
  ];

  if (activeView === 'login') {
    return <LoginForm onBack={() => setActiveView('home')} onSwitchToRegister={() => setActiveView('register')} />;
  }

  if (activeView === 'register') {
    return <RegisterForm onBack={() => setActiveView('home')} onSwitchToLogin={() => setActiveView('login')} />;
  }

  if (activeView === 'buspass') {
    return (
      <div className="min-h-screen bg-background">
        <nav className="bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-50 print:hidden">
          <div className="container mx-auto px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Bus className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-foreground">TransitPass</span>
              </div>
              <Button 
                variant="outline" 
                onClick={() => setActiveView('home')}
                className="hover:bg-primary/10"
              >
                Back to Home
              </Button>
            </div>
          </div>
        </nav>
        <div className="print-section">
          <BusPass />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-card/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bus className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">TransitPass</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={() => setActiveView('buspass')}
                className="hover:bg-primary/10"
              >
                My Pass
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setActiveView('login')}
                className="hover:bg-primary/10"
              >
                Login
              </Button>
              <Button 
                onClick={() => setActiveView('register')}
                className="btn-hero"
              >
                Register
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        className="relative py-20 px-4 hero-gradient overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(rgba(33, 96, 194, 0.8), rgba(33, 96, 194, 0.9)), url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container mx-auto text-center relative z-10">
          <div className="max-w-4xl mx-auto animate-slide-up">
            <Badge className="mb-4 bg-primary-glow/20 text-primary-foreground border-primary-glow/30">
              New Digital Bus Pass System
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-primary-foreground mb-6">
              Your Journey Starts Here
            </h1>
            <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
              Register for your digital bus pass and enjoy seamless transportation across the city. 
              Fast, secure, and convenient.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => setActiveView('register')}
                className="btn-hero text-lg px-8 py-3"
              >
                Get Your Pass <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="text-primary-foreground border-primary-foreground/30 hover:bg-primary-foreground/10 text-lg px-8 py-3"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-glow/20 rounded-full animate-float" />
        <div className="absolute -top-10 -left-10 w-60 h-60 bg-transport-green/20 rounded-full animate-float" style={{ animationDelay: '1s' }} />
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center animate-fade-in-delayed" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose TransitPass?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Experience the future of public transportation with our comprehensive bus pass system
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="card-elegant text-center animate-scale-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <CardHeader>
                  <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4">
                    <feature.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pass Types Section */}
      <PassTypes />

      {/* Route Information Section */}
      <RouteInfo />

      {/* Bus Availability Section */}
      <BusAvailability />

      {/* CTA Section */}
      <section className="py-20 px-4 hero-gradient">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied commuters who have made the switch to digital bus passes
          </p>
          <Button 
            size="lg" 
            onClick={() => setActiveView('register')}
            className="btn-hero text-lg px-8 py-3"
          >
            Register Now <CheckCircle className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-transport-navy text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Bus className="h-6 w-6" />
                <span className="text-lg font-bold">TransitPass</span>
              </div>
              <p className="text-primary-foreground/80">
                Making public transportation accessible and convenient for everyone.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Pass Types</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Route Maps</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Schedules</a></li>
                <li><a href="#" className="hover:text-primary-foreground transition-colors">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact Info</h4>
              <ul className="space-y-2 text-primary-foreground/80">
                <li>📧 support@transitpass.com</li>
                <li>📞 91+ 954632211 </li>
                <li>📍 123 Transit Ave, City</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-primary-foreground/60">
            <p>&copy; 2024 TransitPass. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;