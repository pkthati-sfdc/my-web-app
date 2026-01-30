import { useEffect, useRef, useState } from 'react';
import { Star, Quote, BadgeCheck } from 'lucide-react';

const testimonials = [
  {
    name: 'Neelima Gudikandula',
    image: '/testimonial-1.jpg',
    rating: 5,
    text: 'The expert staff and management are very supportive and always focus on student success. They provide clear guidance, regular motivation, and a positive learning environment. Highly recommended!',
    badge: null,
  },
  {
    name: 'Kanth Chennupati',
    image: '/testimonial-2.jpg',
    rating: 5,
    text: 'Cream of best faculty with 30 years experience altogether started. They serve their best to those who come to realize their IIT & NEET dreams.',
    badge: 'Local Guide',
  },
  {
    name: 'Priya Sharma',
    image: '/testimonial-1.jpg',
    rating: 5,
    text: 'The personalized mentoring and regular test series helped me crack NEET in my first attempt. The faculty is always available to clear doubts.',
    badge: null,
  },
];

export default function Testimonials() {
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
      id="testimonials"
      ref={sectionRef}
      className="py-24 bg-white relative overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 
            className={`font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy mb-4 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            Student Testimonials & Reviews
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
            Hear from our students about their experience and success stories.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className={`group relative bg-light-gray rounded-2xl p-6 lg:p-8 transition-all duration-500 hover-lift ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'
              }`}
              style={{ 
                transitionDelay: `${200 + index * 150}ms`,
                marginTop: index === 1 ? '-20px' : index === 2 ? '-10px' : '0',
              }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-2 w-10 h-10 bg-accent rounded-full flex items-center justify-center animate-quote-float">
                <Quote className="w-5 h-5 text-white" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-5 h-5 fill-accent text-accent transition-transform duration-300"
                    style={{ 
                      transitionDelay: `${i * 80}ms`,
                      transform: isVisible ? 'scale(1)' : 'scale(0)'
                    }}
                  />
                ))}
              </div>

              {/* Text */}
              <p className="text-dark-gray leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="relative">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-md"
                  />
                  {testimonial.badge && (
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                      <BadgeCheck className="w-3 h-3 text-white" />
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-navy">
                    {testimonial.name}
                  </h4>
                  {testimonial.badge && (
                    <span className="text-xs text-primary font-medium">
                      {testimonial.badge}
                    </span>
                  )}
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-accent/20 transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
