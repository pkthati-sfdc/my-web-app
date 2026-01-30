import { useEffect, useRef, useState } from 'react';
import { GraduationCap, Phone, Mail, MapPin, Instagram, Facebook, Youtube, ArrowUp } from 'lucide-react';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about' },
  { name: 'Courses', href: '#courses' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Enquiry', href: '#enquiry' },
  { name: 'Contact', href: '#contact' },
];

const departments = [
  'Mathematics',
  'Physics',
  'Chemistry',
  'Humanities & Communication',
];

const exams = [
  'IIT-JEE (Main & Advanced)',
  'NEET',
  'EAPCET',
];

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <footer 
        id="contact"
        ref={footerRef}
        className="bg-navy text-white pt-20 pb-8 relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
            {/* About Column */}
            <div 
              className={`transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-xl">Education Academy</h3>
                  <p className="text-white/60 text-sm">Excellence in Education</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed mb-6">
                We are dedicated to providing quality education, expert guidance, and a supportive environment that helps students succeed in academics and beyond.
              </p>
              {/* Social Links */}
              <div className="flex gap-3">
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300"
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-accent transition-colors duration-300"
                >
                  <Youtube className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div 
              className={`transition-all duration-700 delay-100 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <h4 className="font-heading font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a 
                      href={link.href}
                      onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                      className="text-white/70 hover:text-accent transition-colors duration-300 inline-flex items-center gap-2 group"
                    >
                      <span className="w-0 h-0.5 bg-accent transition-all duration-300 group-hover:w-4" />
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Academic Departments */}
            <div 
              className={`transition-all duration-700 delay-200 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <h4 className="font-heading font-semibold text-lg mb-6">Academic Departments</h4>
              <ul className="space-y-3 mb-8">
                {departments.map((dept) => (
                  <li key={dept} className="text-white/70">
                    {dept}
                  </li>
                ))}
              </ul>
              <h4 className="font-heading font-semibold text-lg mb-4">Competitive Exams</h4>
              <ul className="space-y-3">
                {exams.map((exam) => (
                  <li key={exam} className="text-white/70">
                    {exam}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Details */}
            <div 
              className={`transition-all duration-700 delay-300 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
            >
              <h4 className="font-heading font-semibold text-lg mb-6">Contact Details</h4>
              <ul className="space-y-4">
                <li>
                  <span className="text-white/50 text-sm block mb-1">Call Us:</span>
                  <a href="tel:+917996814999" className="text-white hover:text-accent transition-colors flex items-center gap-2">
                    <Phone className="w-4 h-4" />
                    +91 79968 14999
                  </a>
                  <a href="tel:+917996815999" className="text-white hover:text-accent transition-colors flex items-center gap-2 mt-1">
                    <Phone className="w-4 h-4" />
                    +91 79968 15999
                  </a>
                </li>
                <li>
                  <span className="text-white/50 text-sm block mb-1">Email Us:</span>
                  <a href="mailto:info@educationacademy.in" className="text-white hover:text-accent transition-colors flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    info@educationacademy.in
                  </a>
                </li>
                <li>
                  <span className="text-white/50 text-sm block mb-1">Address:</span>
                  <div className="text-white/70 flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                    <span>
                      10th Lane, Education Colony,<br />
                      City - 522006
                    </span>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div 
            className={`border-t border-white/10 pt-8 transition-all duration-700 delay-400 ${
              isVisible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/50 text-sm text-center md:text-left">
                © 2026 Education Academy. All Rights Reserved.
              </p>
              <p className="text-white/50 text-sm">
                Designed with care for students
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 w-12 h-12 bg-accent hover:bg-accent-dark text-white rounded-full shadow-lg flex items-center justify-center transition-all duration-300 z-50 ${
          showScrollTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-5 h-5" />
      </button>
    </>
  );
}
