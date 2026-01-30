import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Atom, HeartPulse, BookOpen } from 'lucide-react';

const courses = [
  {
    icon: Atom,
    title: 'IIT-JEE',
    description: 'Concept-focused coaching in Physics, Chemistry & Math with practice tests.',
    color: 'from-blue-600 to-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
  },
  {
    icon: HeartPulse,
    title: 'NEET',
    description: 'In-depth Biology, Physics & Chemistry coaching with regular tests.',
    color: 'from-green-600 to-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
  },
  {
    icon: BookOpen,
    title: 'EAPCET',
    description: 'State-level exam preparation with board integration & mentoring.',
    color: 'from-orange-500 to-orange-600',
    bgColor: 'bg-orange-50',
    borderColor: 'border-orange-200',
  },
];

export default function Courses() {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="courses"
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-cream to-[#fef3c7] relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 
            className={`font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Our Courses
          </h2>
          <div 
            className={`w-24 h-1 bg-accent mx-auto rounded-full mb-6 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}
          />
          <p 
            className={`text-medium-gray text-lg transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Well-planned, result-focused programs blending board preparation with competitive exam coaching.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {courses.map((course, index) => (
            <div
              key={course.title}
              className={`group relative bg-white rounded-2xl overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-500 hover-lift ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ 
                transitionDelay: `${200 + index * 150}ms`,
              }}
            >
              {/* Top Color Bar */}
              <div className={`h-2 bg-gradient-to-r ${course.color}`} />
              
              <div className="p-6 lg:p-8">
                {/* Icon */}
                <div className={`w-16 h-16 rounded-2xl ${course.bgColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <course.icon className={`w-8 h-8 bg-gradient-to-br ${course.color} bg-clip-text`} style={{ color: 'inherit' }} />
                  <div className={`absolute w-16 h-16 rounded-2xl bg-gradient-to-br ${course.color} opacity-10`} />
                  <course.icon className={`w-8 h-8 text-transparent bg-gradient-to-br ${course.color} bg-clip-text`} />
                </div>
                
                {/* Use a simpler approach for icons */}
                <div className={`w-16 h-16 rounded-2xl ${course.bgColor} border-2 ${course.borderColor} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <course.icon className="w-8 h-8 text-navy" />
                </div>

                {/* Content */}
                <h3 className="font-heading text-2xl font-bold text-navy mb-3 group-hover:text-primary transition-colors duration-300">
                  {course.title}
                </h3>
                <p className="text-medium-gray leading-relaxed mb-6">
                  {course.description}
                </p>

                {/* CTA */}
                <Button 
                  variant="ghost" 
                  className="p-0 h-auto text-primary hover:text-primary-dark font-semibold group/btn"
                >
                  Learn More
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-2" />
                </Button>
              </div>

              {/* Hover Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${course.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`} />
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div 
          className={`mt-16 text-center transition-all duration-700 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="bg-primary rounded-2xl p-8 lg:p-12 text-white relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-full h-full" style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '40px 40px'
              }} />
            </div>

            <div className="relative z-10">
              <h3 className="font-heading text-2xl lg:text-3xl font-bold mb-4">
                Ready to Start Your Journey?
              </h3>
              <p className="text-white/80 mb-6 max-w-xl mx-auto">
                Join thousands of successful students who achieved their dreams with us.
              </p>
              <Button 
                size="lg"
                className="bg-accent hover:bg-accent-dark text-white animate-glow-pulse"
              >
                <a href="tel:+917996814999" className="flex items-center">
                  Call Us Now: +91 79968 14999
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
