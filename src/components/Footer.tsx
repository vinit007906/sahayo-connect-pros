import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin,
  Download
} from 'lucide-react';

const Footer = () => {
  const serviceLinks = [
    'House Cleaning',
    'Plumbing',
    'Electrical Work', 
    'Painting',
    'Handyman',
    'Maid Service'
  ];

  const companyLinks = [
    'About Us',
    'How it Works',
    'Careers',
    'Press',
    'Blog',
    'Privacy Policy',
    'Terms of Service'
  ];

  const supportLinks = [
    'Help Center',
    'Contact Us',
    'FAQs',
    'Safety',
    'Trust & Safety',
    'Community Guidelines'
  ];

  return (
    <footer className="bg-foreground text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Sahayogi
            </h2>
            <p className="text-white/80 mb-6 max-w-md">
              Your trusted platform for connecting with skilled service professionals. 
              Quality service at your doorstep, whenever you need it.
            </p>
            
            {/* App Download */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <Button 
                variant="outline" 
                className="border-white/20 text-white hover:bg-white hover:text-foreground"
              >
                <Download className="h-4 w-4 mr-2" />
                Download App
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <Button size="icon" variant="ghost" className="hover:bg-primary/20">
                <Facebook className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary/20">
                <Twitter className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary/20">
                <Instagram className="h-5 w-5" />
              </Button>
              <Button size="icon" variant="ghost" className="hover:bg-primary/20">
                <Linkedin className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-white/70 hover:text-primary transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-white/70 hover:text-primary transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-white/70 hover:text-primary transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        {/* Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-primary" />
            <div>
              <div className="font-medium">Call Us</div>
              <div className="text-white/70">+91 1800-123-456</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-primary" />
            <div>
              <div className="font-medium">Email Us</div>
              <div className="text-white/70">support@sahayogi.com</div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-primary" />
            <div>
              <div className="font-medium">Office</div>
              <div className="text-white/70">Mumbai, India</div>
            </div>
          </div>
        </div>

        <Separator className="my-8 bg-white/20" />

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-white/70">
            © 2024 Sahayogi. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-white/70 hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/70 hover:text-primary transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/70 hover:text-primary transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;