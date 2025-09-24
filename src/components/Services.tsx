import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, Star } from 'lucide-react';

// Import service icons
import cleaningIcon from '@/assets/cleaning-icon.png';
import plumbingIcon from '@/assets/plumbing-icon.png';
import electricalIcon from '@/assets/electrical-icon.png';
import paintingIcon from '@/assets/painting-icon.png';
import handymanIcon from '@/assets/handyman-icon.png';
import maidIcon from '@/assets/maid-icon.png';

const Services = () => {
  const services = [
    {
      title: 'House Cleaning',
      description: 'Professional cleaning services for homes and offices',
      icon: cleaningIcon,
      price: 'Starting from ₹299',
      rating: 4.8,
      bookings: '2000+',
      color: 'service-cleaning'
    },
    {
      title: 'Plumbing',
      description: 'Expert plumbers for repairs and installations',
      icon: plumbingIcon,
      price: 'Starting from ₹199',
      rating: 4.9,
      bookings: '1500+',
      color: 'service-plumbing'
    },
    {
      title: 'Electrical Work',
      description: 'Licensed electricians for all electrical needs',
      icon: electricalIcon,
      price: 'Starting from ₹249',
      rating: 4.7,
      bookings: '1200+',
      color: 'service-electrical'
    },
    {
      title: 'Painting',
      description: 'Professional painters for interior and exterior',
      icon: paintingIcon,
      price: 'Starting from ₹99/sq ft',
      rating: 4.8,
      bookings: '800+',
      color: 'service-painting'
    },
    {
      title: 'Handyman',
      description: 'General repairs and maintenance services',
      icon: handymanIcon,
      price: 'Starting from ₹149',
      rating: 4.9,
      bookings: '1800+',
      color: 'service-handyman'
    },
    {
      title: 'Maid Service',
      description: 'Regular housekeeping and domestic help',
      icon: maidIcon,
      price: 'Starting from ₹199',
      rating: 4.6,
      bookings: '2500+',
      color: 'service-maid'
    }
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Professional services delivered by verified experts. Book instantly and get quality work done at your convenience.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className="group hover:shadow-card transition-all duration-300 hover:-translate-y-2 border-2 hover:border-primary/20 bg-gradient-card"
            >
              <CardHeader className="text-center pb-4">
                <div className="w-20 h-20 mx-auto mb-4 p-4 bg-white rounded-2xl shadow-soft group-hover:scale-110 transition-transform duration-300">
                  <img 
                    src={service.icon} 
                    alt={`${service.title} icon`}
                    className="w-full h-full object-contain"
                  />
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="pt-0">
                {/* Stats */}
                <div className="flex items-center justify-between mb-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{service.rating}</span>
                  </div>
                  <span className="text-muted-foreground">{service.bookings} bookings</span>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <span className="text-lg font-bold text-primary">{service.price}</span>
                </div>

                {/* Book Button */}
                <Button 
                  className="w-full bg-gradient-primary hover:shadow-button transition-all duration-300 group-hover:scale-105"
                  size="sm"
                >
                  Book Now
                  <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            className="border-primary text-primary hover:bg-primary hover:text-white transition-all duration-300"
          >
            View All Services
            <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;