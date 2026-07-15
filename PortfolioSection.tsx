import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import heroTherapy from "@/assets/hero-therapy.jpg";
import heroBrainScan from "@/assets/hero-brain-scan.jpg";
import heroMindfulness from "@/assets/hero-mindfulness.jpg";

const slides = [
  {
    image: heroTherapy,
    alt: "Professional therapy session",
  },
  {
    image: heroBrainScan,
    alt: "Advanced brain scan imaging",
  },
  {
    image: heroMindfulness,
    alt: "Mindfulness and wellness",
  },
];

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img src={slide.image} alt={slide.alt} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-medical-navy/80 to-medical-teal/60" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 animate-fade-in">
          Precision in Mental and Brain Health
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl animate-slide-up opacity-90">
          Therapy Session · Psychology Session · Brain-Centred Care
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
          <Button 
            variant="hero" 
            size="lg" 
            className="text-base"
            onClick={() => window.location.href = '/contact'}
          >
            Book a Session
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-base bg-white/10 backdrop-blur border-white text-white hover:bg-white hover:text-medical-teal"
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Services
          </Button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur p-3 rounded-full hover:bg-white/30 transition-colors"
        aria-label="Previous slide"
      >
        <FaChevronLeft className="text-white h-5 w-5" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 backdrop-blur p-3 rounded-full hover:bg-white/30 transition-colors"
        aria-label="Next slide"
      >
        <FaChevronRight className="text-white h-5 w-5" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide ? "bg-white w-8" : "bg-white/50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
