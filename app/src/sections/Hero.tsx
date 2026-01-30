import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Award, Users, Home, Trophy } from 'lucide-react';

const features = [
  { icon: Award, text: 'Trusted Legacy' },
  { icon: Users, text: 'Experienced Staff' },
  { icon: Home, text: 'Flexible Living' },
  { icon: Trophy, text: 'Proven Results' },
];

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToEnquiry = () => {
    const element = document.querySelector('#enquiry');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src="/hero-bg.jpg" 
          alt="Students in classroom"
          className={`w-full h-full object-cover transition-transform duration-[2000ms] ${
            isVisible ? 'scale-100' : 'scale-110'
          }`}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-navy/30" />
      </div>

      {/* Floating Accent Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-primary/10 blur-3xl animate-gentle-float"
          style={{ animationDelay: '0s' }}
        />
        <div 
          className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full bg-accent/10 blur-3xl animate-gentle-float"
          style={{ animationDelay: '2s' }}
        />
        <div 
          className="absolute bottom-1/4 left-1/3 w-40 h-40 rounded-full bg-primary-light/10 blur-3xl animate-gentle-float"
          style={{ animationDelay: '4s' }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto text-center">
          {/* Title */}
          <h1 
            className={`font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span className="block">Excellence in</span>
            <span className="block text-gradient bg-gradient-to-r from-accent to-accent-gold bg-clip-text text-transparent">
              Education
            </span>
          </h1>

          {/* Subtitle */}
          <p 
            className={`text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-8 transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Building Tomorrow's Leaders Through Quality Education & Expert Guidance
          </p>

          {/* CTA Button */}
          <div 
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Button 
              size="lg"
              onClick={scrollToEnquiry}
              className="bg-accent hover:bg-accent-dark text-white text-lg px-8 py-6 rounded-xl font-semibold group transition-all duration-300 hover:scale-105 hover:shadow-glow-lg"
            >
              Enquire Now
              <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Feature Ticker */}
          <div 
            className={`mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {features.map((feature, index) => (
              <div 
                key={feature.text}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:bg-white/20 transition-all duration-300 group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <feature.icon className="w-8 h-8 text-accent mx-auto mb-2 transition-transform duration-300 group-hover:scale-110" />
                <p className="text-white font-medium text-sm">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-light-gray to-transparent" />
    </section>
  );
}
