import React, { useState, useEffect } from 'react';
import svgPaths from "./imports/svg-7xofnwkc9f";
import imgBackground from "figma:asset/b78e2ee003a445e5490ad4eaa4beb3a74459d6bb.png";
import imgImage29 from "figma:asset/97bc1b6aa953956f53f6c2781b82f9950a4609b9.png";
import imgImage27 from "figma:asset/5be7b30f1023e0bec0dfa8fb71138b45f6a9580f.png";
import imgImage28 from "figma:asset/3e44cc82c69df7b9e4b510c71fff0a209463d571.png";
import imgImage30 from "figma:asset/93eab2e4591129a0da8f52c9f1a7d572f9687906.png";
import imgImage31 from "figma:asset/4f2465dafa9cf98505aee683a11cee00c358c509.png";
import imgImage from "figma:asset/4df447f25c9b58a49866bd51dae57eeaf8e22ba8.png";
import imgRectangle17 from "figma:asset/bdc4e9e798bb7e15ae87fe31c13c5b3cc6d31461.png";
import imgImage32 from "figma:asset/4f1ac6b99571c17f5174483992ddbfb998e97efe.png";
import imgRectangle14 from "figma:asset/1119f8e879b2e4cb46bd33155639a62530f9a579.png";
import imgRectangle15 from "figma:asset/32e1459ae49e57046b9c9bf320fe245919168bb0.png";
import imgRectangle16 from "figma:asset/599d5437ff6f71a7522170940c3ac66332ac8d2f.png";
import imgImage25 from "figma:asset/d0d8526022e21349487e00b57498708013a7bb90.png";
import imgTraveller1 from "figma:asset/c8dfa6312c2d8ae9f9373b8ebeb680371e67d3a1.png";
import { imgGroup42, imgGroup43, imgImage33 } from "./imports/svg-zcrf2";
import { Menu, X, ChevronDown, Star, ArrowRight, Play } from 'lucide-react';
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { toast } from "sonner@2.0.3";

// Navigation Component
function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const navItems = [
    { label: 'Destinations', href: '#destinations' },
    { label: 'Hotels', href: '#hotels' },
    { label: 'Flights', href: '#flights' },
    { label: 'Bookings', href: '#bookings' },
  ];

  return (
    <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('#hero')}>
            <div className="h-[34px] w-[115px]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 115 34">
                <g>
                  <path d={svgPaths.p22990080} fill="#F1A501" />
                  <g>
                    <path d={svgPaths.p2f65df80} fill="black" />
                    <path d={svgPaths.p4ac2900} fill="black" />
                    <path d={svgPaths.p31d6e180} fill="black" />
                    <path d={svgPaths.p155ce0c0} fill="black" />
                    <path d={svgPaths.pd405300} fill="black" />
                  </g>
                </g>
              </svg>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => scrollToSection(item.href)}
                className="text-gray-700 hover:text-orange-500 transition-colors duration-200 font-medium"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Desktop Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-gray-700 hover:text-orange-500 transition-colors font-medium">
              Login
            </button>
            <Button variant="outline" className="border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white">
              Sign up
            </Button>
            <div className="flex items-center space-x-2">
              <span className="text-gray-700 font-medium">EN</span>
              <ChevronDown className="w-4 h-4 text-gray-700" />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  onClick={() => scrollToSection(item.href)}
                  className="text-left text-gray-700 hover:text-orange-500 transition-colors font-medium py-2"
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-100">
                <button className="text-gray-700 hover:text-orange-500 transition-colors font-medium py-2 block w-full text-left">
                  Login
                </button>
                <Button variant="outline" className="mt-2 w-full border-gray-800 text-gray-800 hover:bg-gray-800 hover:text-white">
                  Sign up
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

// Hero Section Component
function HeroSection() {
  const handleFindOutMore = () => {
    const servicesSection = document.querySelector('#services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePlayDemo = () => {
    toast.success("Demo video would play here!");
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-orange-50 to-blue-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Content */}
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-orange-500 font-semibold text-lg uppercase tracking-wide">
              Best Destinations around the world
            </p>
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Travel, enjoy and live a new and full life
            </h1>
          </div>
          
          <p className="text-gray-600 text-lg leading-relaxed max-w-md">
            Built Wicket longer admire do barton vanity itself do in it. Preferred to sportsmen it engrossed listening. Park gate sell they west hard for the.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <Button 
              onClick={handleFindOutMore}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg font-medium rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Find out more
            </Button>
            
            <button 
              onClick={handlePlayDemo}
              className="flex items-center gap-3 text-gray-700 hover:text-orange-500 transition-colors group"
            >
              <div className="w-12 h-12 bg-orange-500 hover:bg-orange-600 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                <Play className="w-5 h-5 text-white ml-1" />
              </div>
              <span className="font-medium">Play Demo</span>
            </button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <img 
            src={imgTraveller1} 
            alt="Traveller" 
            className="w-full h-auto max-w-lg mx-auto"
          />
          {/* Floating elements can be added here */}
        </div>
      </div>
    </section>
  );
}

// Services Section Component
function ServicesSection() {
  const services = [
    {
      icon: imgImage25,
      title: "Calculated Weather",
      description: "Built Wicket longer admire do barton vanity itself do in it.",
      color: "bg-orange-100"
    },
    {
      icon: "✈️",
      title: "Best Flights",
      description: "Engrossed listening. Park gate sell they west hard for the.",
      color: "bg-blue-100",
      isActive: true
    },
    {
      icon: "🎤",
      title: "Local Events",
      description: "Barton vanity itself do in it. Preferd to men it engrossed listening.",
      color: "bg-green-100"
    },
    {
      icon: "⚙️",
      title: "Customization",
      description: "We deliver outsourced aviation services for military customers",
      color: "bg-purple-100"
    }
  ];

  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gray-600 font-semibold text-lg uppercase tracking-wide mb-4">
            CATEGORY
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 capitalize">
            We Offer Best Services
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative p-8 rounded-3xl text-center cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${
                service.isActive 
                  ? 'bg-white shadow-2xl transform -translate-y-2' 
                  : 'bg-white hover:bg-gray-50'
              }`}
            >
              {service.isActive && (
                <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-orange-500 rounded-br-3xl rounded-tl-xl" />
              )}
              
              <div className={`w-20 h-20 ${service.color} rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {typeof service.icon === 'string' ? (
                  <span className="text-3xl">{service.icon}</span>
                ) : (
                  <img src={service.icon} alt={service.title} className="w-12 h-12" />
                )}
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Destinations Section Component
function DestinationsSection() {
  const [selectedDestination, setSelectedDestination] = useState(null);

  const destinations = [
    {
      id: 1,
      image: imgRectangle15,
      title: "Rome, Italy",
      price: "$5,42k",
      duration: "10 Days Trip",
      rating: 4.8
    },
    {
      id: 2,
      image: imgRectangle16,
      title: "London, UK",
      price: "$4.2k",
      duration: "12 Days Trip",
      rating: 4.7
    },
    {
      id: 3,
      image: imgRectangle14,
      title: "Full Europe",
      price: "$15k",
      duration: "28 Days Trip",
      rating: 4.9
    }
  ];

  const handleDestinationClick = (destination) => {
    setSelectedDestination(destination);
    toast.success(`Selected ${destination.title}! Booking details would appear here.`);
  };

  return (
    <section id="destinations" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-gray-600 font-semibold text-lg uppercase tracking-wide mb-4">
            Top Selling
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 capitalize">
            Top Destinations
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination) => (
            <div
              key={destination.id}
              onClick={() => handleDestinationClick(destination)}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-300" />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{destination.title}</h3>
                    <p className="text-gray-600">{destination.duration}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-900">{destination.price}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-gray-600">{destination.rating}</span>
                    </div>
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white group-hover:bg-orange-600"
                >
                  Book Now
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Booking Steps Section
function BookingStepsSection() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      icon: "🏖️",
      title: "Choose Destination",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
      color: "bg-yellow-500"
    },
    {
      icon: "💳",
      title: "Make Payment",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
      color: "bg-orange-500"
    },
    {
      icon: "🚕",
      title: "Reach Airport on Selected Date",
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Urna, tortor tempus.",
      color: "bg-blue-600"
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Steps */}
          <div>
            <div className="mb-12">
              <p className="text-gray-600 font-semibold text-lg uppercase tracking-wide mb-4 text-center lg:text-left">
                Easy and Fast
              </p>
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 capitalize text-center lg:text-left">
                Book your next trip in 3 easy steps
              </h2>
            </div>

            <div className="space-y-8">
              {steps.map((step, index) => (
                <div
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`flex items-start gap-6 p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                    activeStep === index ? 'bg-gray-50 shadow-lg' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className={`w-12 h-12 ${step.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                    <span className="text-2xl">{step.icon}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trip Card */}
          <div className="relative">
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-sm mx-auto">
              <img
                src={imgRectangle17}
                alt="Trip to Greece"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Trip To Greece</h3>
                <p className="text-gray-600 mb-1">14-29 June | by Robbin joseph</p>
                <div className="flex items-center gap-4 mb-4">
                  <span className="flex items-center gap-1 text-gray-600">
                    <span>🏢</span> 24 people going
                  </span>
                </div>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="w-8 h-8 bg-gray-300 rounded-full border-2 border-white" />
                    ))}
                  </div>
                </div>

                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                  Book Trip
                </Button>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-6 -right-6 bg-blue-500 text-white p-4 rounded-2xl shadow-lg">
              <div className="text-center">
                <p className="text-sm">Ongoing</p>
                <p className="font-bold">Trip to Rome</p>
                <p className="text-xs">40% completed</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Newsletter Section
function NewsletterSection() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      toast.success("Successfully subscribed to Jadoo newsletter!");
      setEmail('');
    } else {
      toast.error("Please enter a valid email address");
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-purple-100 to-blue-100 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl lg:text-4xl font-bold text-gray-800 mb-4 leading-tight">
          Subscribe to get information, latest news and other interesting offers about Jadoo
        </h2>

        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto mt-8">
          <Input
            type="email"
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-6 py-4 rounded-xl border-gray-300 focus:border-orange-500 focus:ring-orange-500"
          />
          <Button 
            type="submit"
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white px-8 py-4 rounded-xl font-medium"
          >
            Subscribe
          </Button>
        </form>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg">
        <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
          <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
          <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
        </svg>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  const socialLinks = [
    { icon: "📘", name: "Facebook", href: "#" },
    { icon: "📷", name: "Instagram", href: "#" },
    { icon: "🐦", name: "Twitter", href: "#" }
  ];

  const footerLinks = {
    Company: ["About", "Careers", "Mobile"],
    Contact: ["Help/FAQ", "Press", "Affiliates"],
    More: ["Airlinefees", "Airline", "Low fare tips"]
  };

  return (
    <footer className="bg-white py-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="h-[34px] w-[115px]">
                <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 115 34">
                  <g>
                    <path d={svgPaths.p22990080} fill="#F1A501" />
                    <g>
                      <path d={svgPaths.p2f65df80} fill="black" />
                      <path d={svgPaths.p4ac2900} fill="black" />
                      <path d={svgPaths.p31d6e180} fill="black" />
                      <path d={svgPaths.p155ce0c0} fill="black" />
                      <path d={svgPaths.pd405300} fill="black" />
                    </g>
                  </g>
                </svg>
              </div>
            </div>
            <p className="text-gray-600 mb-6 max-w-xs">
              Book your trip in minute, get full Control for much longer.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4 mb-8">
              {socialLinks.map((link, index) => (
                <button
                  key={index}
                  className="w-12 h-12 bg-gray-100 hover:bg-orange-500 rounded-full flex items-center justify-center transition-colors duration-300 group"
                >
                  <span className="text-lg group-hover:filter group-hover:grayscale-0">{link.icon}</span>
                </button>
              ))}
            </div>

            {/* App Store Buttons */}
            <div className="flex space-x-4">
              <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors">
                <span className="text-xs">📱</span>
                <div className="text-left">
                  <div className="text-xs">Download on the</div>
                  <div className="text-sm font-semibold">App Store</div>
                </div>
              </button>
              <button className="bg-black text-white px-4 py-2 rounded-lg flex items-center space-x-2 hover:bg-gray-800 transition-colors">
                <span className="text-xs">🤖</span>
                <div className="text-left">
                  <div className="text-xs">Get it on</div>
                  <div className="text-sm font-semibold">Google Play</div>
                </div>
              </button>
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-bold text-gray-900 mb-6">{category}</h3>
              <ul className="space-y-3">
                {links.map((link, index) => (
                  <li key={index}>
                    <button className="text-gray-600 hover:text-orange-500 transition-colors">
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-100 mt-12 pt-8 text-center">
          <p className="text-gray-600">All rights reserved @jadoo.co</p>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
export default function App() {
  useEffect(() => {
    // Smooth scrolling for hash links
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const element = document.querySelector(hash);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <DestinationsSection />
      <BookingStepsSection />
      <NewsletterSection />
      <Footer />
    </div>
  );
}