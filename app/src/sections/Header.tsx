import { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Courses', href: '#courses' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Enquiry', href: '#enquiry' },
  { name: 'Contact', href: '#contact' },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Top Bar */}
      <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'opacity-0 -translate-y-full' : 'opacity-100 translate-y-0'
      }`}>
        <div className="bg-primary text-white py-2">
          <div className="container mx-auto px-4 flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <a href="mailto:info@educationacademy.in" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Mail className="w-4 h-4" />
                <span className="hidden sm:inline">info@educationacademy.in</span>
              </a>
              <a href="tel:+917996814999" className="flex items-center gap-2 hover:text-accent transition-colors">
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">+91 79968 14999</span>
              </a>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-accent transition-colors">Instagram</a>
              <a href="#" className="hover:text-accent transition-colors">Facebook</a>
              <a href="#" className="hover:text-accent transition-colors">YouTube</a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className={`fixed left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled 
          ? 'top-0 bg-white/95 backdrop-blur-xl shadow-lg' 
          : 'top-10 bg-transparent'
      }`}>
        <div className="container mx-auto px-4">
          <div className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled ? 'py-3' : 'py-4'
          }`}>
            {/* Logo */}
            <a 
              href="#home" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#home'); }}
              className="flex items-center gap-3 group"
              style={{ perspective: '500px' }}
            >
              <div className={`rounded-xl flex items-center justify-center transition-all duration-300 ${
                isScrolled 
                  ? 'bg-primary w-10 h-10' 
                  : 'bg-white w-12 h-12'
              }`}>
                <GraduationCap className={`transition-all duration-300 ${
                  isScrolled ? 'w-6 h-6 text-white' : 'w-7 h-7 text-primary'
                }`} />
              </div>
              <div className="hidden sm:block">
                <h1 className={`font-heading font-bold transition-all duration-300 ${
                  isScrolled ? 'text-lg text-navy' : 'text-xl text-white'
                }`}>
                  Education Academy
                </h1>
                <p className={`text-xs transition-all duration-300 ${
                  isScrolled ? 'text-medium-gray' : 'text-white/80'
                }`}>
                  Excellence in Education
                </p>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 underline-draw ${
                    isScrolled 
                      ? 'text-dark-gray hover:text-primary' 
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Button 
                onClick={() => scrollToSection('#enquiry')}
                className={`font-medium transition-all duration-300 animate-breathe ${
                  isScrolled 
                    ? 'bg-accent hover:bg-accent-dark text-white' 
                    : 'bg-white text-primary hover:bg-white/90'
                }`}
              >
                Enquire Now
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-navy' : 'text-white'
              }`}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl transition-all duration-300 ${
          isMobileMenuOpen 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}>
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollToSection(link.href); }}
                className="px-4 py-3 rounded-lg font-medium text-dark-gray hover:bg-light-blue hover:text-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <Button 
              onClick={() => scrollToSection('#enquiry')}
              className="mt-2 bg-accent hover:bg-accent-dark text-white w-full"
            >
              Enquire Now
            </Button>
          </nav>
        </div>
      </header>
    </>
  );
}
