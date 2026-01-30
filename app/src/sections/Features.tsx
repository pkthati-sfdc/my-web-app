import { useEffect, useRef, useState } from 'react';
import { Users, GraduationCap, Building2, Monitor, MessageCircle, FlaskConical } from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Experienced Management',
    description: 'Strong leadership with years of educational expertise guiding our institution.',
    color: 'from-blue-500 to-blue-600',
  },
  {
    icon: GraduationCap,
    title: 'Expert Faculty',
    description: 'Clear guidance with personal mentoring for every student.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: Building2,
    title: 'AC Campus',
    description: 'Comfortable & stress-free learning environment for all students.',
    color: 'from-green-500 to-green-600',
  },
  {
    icon: Monitor,
    title: 'Smart Classrooms',
    description: 'Digital boards & modern teaching tools for effective learning.',
    color: 'from-purple-500 to-purple-600',
  },
  {
    icon: MessageCircle,
    title: 'Interactive Learning',
    description: 'Encouraging questions & active discussion in every class.',
    color: 'from-pink-500 to-pink-600',
  },
  {
    icon: FlaskConical,
    title: 'Advanced Labs',
    description: 'Hands-on practical learning experience with modern equipment.',
    color: 'from-teal-500 to-teal-600',
  },
];

export default function Features() {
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
      ref={sectionRef}
      className="py-24 bg-gradient-to-b from-light-blue to-light-gray relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 
            className={`font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            What Makes Us Different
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
            At our academy, learning is structured and goal-oriented. We guide students to reach their goals in board and competitive exams.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={`group bg-white rounded-2xl p-6 lg:p-8 shadow-card hover:shadow-card-hover transition-all duration-500 card-3d hover-lift ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ 
                transitionDelay: `${200 + index * 100}ms`,
                transform: isVisible ? undefined : 'translateY(80px) rotateX(30deg)'
              }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="font-heading text-xl font-semibold text-navy mb-3 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              <p className="text-medium-gray leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Border Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
