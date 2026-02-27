'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import './elegant-carousel.css';

interface SlideData {
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  imageUrl: string;
}

const slides: SlideData[] = [
  {
    title: 'Hiranya Hesara',
    subtitle: 'Chief Systems Engineer',
    description:
      'BSc Aerospace Engineering (First Class, Kingston University, UK). Experienced in electric propulsion, fuel cell tech, Advanced Air Mobility, and Future Flight initiatives in the UK.',
    accent: '#0582CA',
    imageUrl: '/team-hiranya.jpg',
  },
  {
    title: 'Mohammed Akib Tharik',
    subtitle: 'Mission Systems Engineer',
    description:
      'MSc Aerospace Dynamics (Cranfield University, UK); BSc Aerospace Engineering (Kingston University, UK). Experienced in UAV aerodynamics, CFD projects, and morphing-airfoil research.',
    accent: '#8BA7B8',
    imageUrl: '/team-akib.jpg',
  },
  {
    title: 'Lasani Jayasinghe',
    subtitle: 'Mission Operations Engineer',
    description:
      'BSc Astronomy (San Diego State University, USA). Worked with AstroCamp (Guided Discoveries), combining astronomy education, observational science, and mission operations expertise.',
    accent: '#7A9E7E',
    imageUrl: '/team-lasani.jpg',
  },
  {
    title: 'Pamudu Amarasinghe',
    subtitle: 'Mission Operations Research Specialist',
    description:
      'BSc Computational Physics (University of Colombo, Sri Lanka). President, Astronomical Society; experienced in Python, ML, and orbital simulations for astronomy and space research.',
    accent: '#D4A955',
    imageUrl: '/team-pamudu.jpg',
  },
  {
    title: 'Pamodya Rangasooriya',
    subtitle: 'Payload Systems Engineer',
    description:
      'MSc Astronautics & Space Engineering (Cranfield University, UK); BSc Aerospace Engineering. Worked at Airbus, SriLankan Airlines, and Viasat; specializing in LEO satellite communications and AI-enabled payload systems.',
    accent: '#C4956A',
    imageUrl: '/team-pamodya.jpg',
  },
  {
    title: 'Tharindu Yapa',
    subtitle: 'Spacecraft Structural Engineer',
    description:
      'BSc Mechanical Engineering (SLIIT, Sri Lanka). Experienced in aircraft maintenance at SriLankan Airlines, structural design, mechanical systems, and aerospace component engineering.',
    accent: '#9B8EC4',
    imageUrl: '/team-tharindu.jpg',
  },
  {
    title: 'Kavindu Sandeepana',
    subtitle: 'Spacecraft Thermal Engineer',
    description:
      'MSc Computational Fluid Dynamics (Cranfield University, UK); BSc Aerospace Engineering (Kingston University, UK). Contributed to Space Generation Advisory Council Small Satellites Project Group.',
    accent: '#D4A955',
    imageUrl: '/team-kavindu.jpg',
  },
  {
    title: 'Shaman Karunaratne',
    subtitle: 'Avionics & Electrical Systems Engineer',
    description:
      'BSc Electrical & Electronic Engineering (University of Peradeniya, Sri Lanka). Experienced in embedded systems, avionics, onboard data handling, and real-time aerospace computation projects.',
    accent: '#0582CA',
    imageUrl: '/team-shaman.jpg',
  },
  {
    title: 'Sharukshan Niranjan',
    subtitle: 'AI Systems Engineer',
    description:
      'BSc Electrical & Electronic Engineering (University of Peradeniya, Sri Lanka). Experienced in ML, signal processing, and AI-driven network slicing for aerospace SAGIN communications.',
    accent: '#8BA7B8',
    imageUrl: '/team-sharukshan.jpg',
  },
  {
    title: 'Yusuf Farhan',
    subtitle: 'AI Systems Research Specialist',
    description:
      'Founder/CTO, Anexodos Pvt Ltd; creator of Apola AI. Experienced in AI systems engineering, ML pipelines, edge deployment, and national syllabus AI tutoring.',
    accent: '#7A9E7E',
    imageUrl: '/team-yusuf.jpg',
  },
];

export default function ElegantCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const SLIDE_DURATION = 6000;
  const TRANSITION_DURATION = 800;

  const goToSlide = useCallback(
    (index: number, dir?: 'next' | 'prev') => {
      if (isTransitioning || index === currentIndex) return;
      setDirection(dir || (index > currentIndex ? 'next' : 'prev'));
      setIsTransitioning(true);
      setProgress(0);

      setTimeout(() => {
        setCurrentIndex(index);
        setTimeout(() => {
          setIsTransitioning(false);
        }, 50);
      }, TRANSITION_DURATION / 2);
    },
    [isTransitioning, currentIndex]
  );

  const goNext = useCallback(() => {
    const nextIndex = (currentIndex + 1) % slides.length;
    goToSlide(nextIndex, 'next');
  }, [currentIndex, goToSlide]);

  const goPrev = useCallback(() => {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    goToSlide(prevIndex, 'prev');
  }, [currentIndex, goToSlide]);

  useEffect(() => {
    if (isPaused) return;

    progressRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + 100 / (SLIDE_DURATION / 50);
      });
    }, 50);

    intervalRef.current = setInterval(() => {
      goNext();
    }, SLIDE_DURATION);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (progressRef.current) clearInterval(progressRef.current);
    };
  }, [currentIndex, isPaused, goNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 60) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const currentSlide = slides[currentIndex];

  return (
    <div
      className="carousel-wrapper"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Background accent wash */}
      <div
        className="carousel-bg-wash"
        style={{
          background: `radial-gradient(ellipse at 70% 50%, ${currentSlide.accent}18 0%, transparent 70%)`,
        }}
      />

      <div className="carousel-inner">
        {/* Left: Text Content */}
        <div className="carousel-content">
          <div className="carousel-content-inner">
            {/* Collection number */}
            <div
              className={`carousel-collection-num ${isTransitioning ? 'transitioning' : 'visible'}`}
            >
              <span className="carousel-num-line" />
              <span className="carousel-num-text">
                {String(currentIndex + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
              </span>
            </div>

            {/* Title */}
            <h2
              className={`carousel-title ${isTransitioning ? 'transitioning' : 'visible'}`}
            >
              {currentSlide.title}
            </h2>

            {/* Subtitle */}
            <p
              className={`carousel-subtitle ${isTransitioning ? 'transitioning' : 'visible'}`}
              style={{ color: currentSlide.accent }}
            >
              {currentSlide.subtitle}
            </p>

            {/* Description */}
            <p
              className={`carousel-description ${isTransitioning ? 'transitioning' : 'visible'}`}
            >
              {currentSlide.description}
            </p>

            {/* Navigation Arrows */}
            <div className="carousel-nav-arrows">
              <button
                onClick={goPrev}
                className="carousel-arrow-btn"
                aria-label="Previous slide"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={goNext}
                className="carousel-arrow-btn"
                aria-label="Next slide"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Right: Image */}
        <div className="carousel-image-container">
          <div
            className={`carousel-image-frame ${isTransitioning ? 'transitioning' : 'visible'}`}
          >
            <img
              src={currentSlide.imageUrl}
              alt={currentSlide.title}
              className="carousel-image"
            />
            <div
              className="carousel-image-overlay"
              style={{
                background: `linear-gradient(135deg, ${currentSlide.accent}22 0%, transparent 50%)`,
              }}
            />
          </div>

          {/* Decorative frame corner */}
          <div className="carousel-frame-corner carousel-frame-corner--tl" style={{ borderColor: currentSlide.accent }} />
          <div className="carousel-frame-corner carousel-frame-corner--br" style={{ borderColor: currentSlide.accent }} />
        </div>
      </div>

      {/* Progress Indicators */}
      <div className="carousel-progress-bar">
        {slides.map((slide, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`carousel-progress-item ${index === currentIndex ? 'active' : ''}`}
            aria-label={`Go to slide ${index + 1}`}
          >
            <div className="carousel-progress-track">
              <div
                className="carousel-progress-fill"
                style={{
                  width: index === currentIndex ? `${progress}%` : index < currentIndex ? '100%' : '0%',
                  backgroundColor: index === currentIndex ? currentSlide.accent : undefined,
                }}
              />
            </div>
            <span className="carousel-progress-label">{slide.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
