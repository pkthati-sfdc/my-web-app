import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar, Users, BookOpen, Trophy } from 'lucide-react';

const stats = [
  { icon: Calendar, value: 30, suffix: '+', label: 'Years of Excellence' },
  { icon: Users, value: 50, suffix: '+', label: 'Expert Faculty' },
  { icon: BookOpen, value: 500000, suffix: '+', label: 'Students' },
  { icon: Trophy, value: 50000, suffix: '+', label: 'Success Stories' },
];

function AnimatedCounter({ value, suffix, isVisible }: { value: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const duration = value > 1000 ? 2500 : 2000;
    const steps = 60;
    const increment = value / steps;
    const stepDuration = duration / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [value, isVisible]);

  const formatNumber = (num: number) => {
    if (num >= 100000) {
      return `${(num / 100000).toFixed(0)},${String(num % 100000).padStart(5, '0')}`;
    }
    return num.toLocaleString();
  };

  return (
    <span className="tabular-nums">
      {formatNumber(count)}{suffix}
    </span>
  );
}

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="about"
      ref={sectionRef}
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Background Number Decoration */}
      <div 
        className={`absolute top-1/2 left-0 -translate-y-1/2 text-[20rem] font-heading font-bold text-primary/5 leading-none select-none pointer-events-none transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'
        }`}
      >
        30+
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <div>
            <span 
              className={`inline-block text-accent font-semibold text-sm uppercase tracking-wider mb-4 transition-all duration-500 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
              }`}
            >
              About Our Institution
            </span>
            
            <h2 
              className={`font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-6 leading-tight transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              Best College For{' '}
              <span className="text-gradient bg-gradient-to-r from-primary to-primary-light bg-clip-text text-transparent">
                Intermediate
              </span>{' '}
              Education
            </h2>
            
            <p 
              className={`text-medium-gray text-lg leading-relaxed mb-8 transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              We support students with regular tests and focused doubt-clearing sessions to build clarity and confidence. Our faculty mentor each student personally, ensuring academic success and lifelong skills.
            </p>

            <Button 
              variant="outline"
              className={`border-primary text-primary hover:bg-primary hover:text-white group transition-all duration-500 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              View Our Gallery
              <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
          </div>

          {/* Right Stats Grid */}
          <div 
            className={`grid grid-cols-2 gap-4 lg:gap-6 transition-all duration-700 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="bg-light-gray rounded-2xl p-6 lg:p-8 text-center group hover:bg-white hover:shadow-card-hover transition-all duration-300 hover:-translate-y-2"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <stat.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors duration-300" />
                </div>
                <div className="font-heading text-3xl lg:text-4xl font-bold text-navy mb-2 group-hover:text-accent transition-colors duration-300">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} isVisible={isVisible} />
                </div>
                <p className="text-medium-gray text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
