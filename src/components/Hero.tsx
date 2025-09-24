import { Button } from '@/components/ui/button';
import { Search, Star, Users, CheckCircle } from 'lucide-react';
import heroImage from '@/assets/hero-image.jpg';

const Hero = () => {
  return (
    <section id="home" className="relative pt-16 bg-gradient-hero overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Find Trusted
              <span className="block text-accent">Service Professionals</span>
            </h2>
            
            <p className="text-xl text-white/90 mb-8 max-w-2xl">
              Connect with skilled cleaners, plumbers, electricians, painters, and more. 
              Quality service at your doorstep, verified professionals you can trust.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-primary-light shadow-button text-lg px-8 py-4 transition-all duration-300 hover:scale-105"
              >
                <Search className="h-5 w-5 mr-2" />
                Book a Service
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-4 transition-all duration-300"
              >
                Join as Professional
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 text-white/90">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                <span className="font-semibold">10,000+ Customers</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5" />
                <span className="font-semibold">Verified Professionals</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-current" />
                <span className="font-semibold">4.8 Rating</span>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              <img 
                src={heroImage} 
                alt="Professional service providers at work" 
                className="w-full h-auto rounded-2xl shadow-card transform hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            {/* Floating Cards */}
            <div className="absolute -top-4 -left-4 bg-white p-4 rounded-xl shadow-card z-20 animate-bounce">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">Available Now</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -right-4 bg-accent text-white p-4 rounded-xl shadow-card z-20">
              <div className="text-center">
                <div className="text-2xl font-bold">4.9</div>
                <div className="text-sm">★★★★★</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 rounded-l-full"></div>
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-accent/10 rounded-tr-full"></div>
    </section>
  );
};

export default Hero;