import './App.css';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Features from './sections/Features';
import About from './sections/About';
import Courses from './sections/Courses';
import Testimonials from './sections/Testimonials';
import EnquiryForm from './sections/EnquiryForm';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-light-gray">
      <Header />
      <main>
        <Hero />
        <Features />
        <About />
        <Courses />
        <Testimonials />
        <EnquiryForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
