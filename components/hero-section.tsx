'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  accentColor: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: '/images/hero-1.jpg',
    title: 'Your Vision',
    subtitle: 'Energy You Can See.',
    accentColor: '#3b82f6', // Blue
  },
  {
    id: 2,
    image: '/images/hero-2.jpg',
    title: 'Join the Movement',
    subtitle: "Don't Just Hear the Music Live It.",
    accentColor: '#ef4444', // Red
  },
  {
    id: 3,
    image: '/images/hero-3.jpg',
    title: 'Feel the Energy',
    subtitle: 'Where every beam becomes energy.',
    accentColor: '#8b5cf6', // Purple
  },
];

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section 
      className="relative h-screen w-full overflow-hidden transition-colors duration-1000"
      style={{ backgroundColor: slide.accentColor }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={slide.id}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white">
        <motion.h1
          key={`title-${slide.id}`}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-6xl font-bold md:text-8xl"
        >
          {slide.title}
        </motion.h1>
        
        <motion.p
          key={`subtitle-${slide.id}`}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-4 text-2xl md:text-4xl"
        >
          {slide.subtitle}
        </motion.p>

        <motion.button
          key={`button-${slide.id}`}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 rounded-full bg-white px-8 py-4 text-lg font-semibold text-black transition-transform hover:scale-105"
        >
          Shop Now
        </motion.button>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide ? 'w-8 bg-white' : 'w-2 bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}