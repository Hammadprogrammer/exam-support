"use client";

import React, { useState, useEffect } from 'react';
import { preload } from 'react-dom';
import Link from 'next/link';
import { motion, AnimatePresence, Variants } from 'framer-motion';

export interface SlideData {
  topText?: string;
  heading: React.ReactNode;
  subText: React.ReactNode;
  bgImage: string;
  bullets?: string[];
  ctaText?: string;
}

interface HeroProps {
  slides?: SlideData[];
  // Backwards compatibility props
  topText?: string;
  heading?: React.ReactNode;
  subText?: React.ReactNode;
  bullets?: string[];
  bgImages?: string[];
}

const defaultBgImages = [
  "/home/hero.webp",
  "/home/1.webp",
  "/home/9.webp"
];

const slideVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0.5
  }),
  center: {
    zIndex: 1,
    x: 0,
    opacity: 1,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 },
      staggerChildren: 0.15,
      delayChildren: 0.1
    }
  },
  exit: (direction: number) => ({
    zIndex: 0,
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0.5,
    transition: {
      x: { type: "spring", stiffness: 300, damping: 30 },
      opacity: { duration: 0.3 }
    }
  })
};

const childVariants: Variants = {
  enter: { opacity: 0, y: 20 },
  center: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
};

const Hero: React.FC<HeroProps> = ({ 
  slides,
  topText,
  heading, 
  subText, 
  bullets = [],
  bgImages = defaultBgImages 
}) => {
  const [tuple, setTuple] = useState([0, 0]); // [page, direction]
  const page = tuple[0];
  const direction = tuple[1];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill in all fields.");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch('https://contact-a-pi-one.vercel.app/api/allexamhelp-contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setShowSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          message: ''
        });
        setTimeout(() => {
          setShowSuccess(false);
        }, 3000);
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Failed to submit request. Please try again later.");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("An error occurred. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  // If `slides` array is provided, use it. Otherwise, create slides from legacy props to maintain backwards compatibility.
  const actualSlides: SlideData[] = slides && slides.length > 0 
    ? slides 
    : bgImages.map(img => ({
        topText,
        heading,
        subText,
        bgImage: img,
        bullets
      }));

  const slideIndex = ((page % actualSlides.length) + actualSlides.length) % actualSlides.length;
  const current = actualSlides[slideIndex];

  // Render plain elements until the first slide change so the initial load skips framer-motion work.
  const [animated, setAnimated] = useState(false);
  const Slide: React.ElementType = animated ? motion.div : 'div';
  const Child: React.ElementType = animated ? motion.div : 'div';
  const Heading: React.ElementType = animated ? motion.h1 : 'h1';
  const slideProps = animated ? { custom: direction, variants: slideVariants, initial: 'enter', animate: 'center', exit: 'exit' } : {};
  const childProps = animated ? { variants: childVariants } : {};

  const paginate = (newDirection: number) => {
    setAnimated(true);
    setTuple([page + newDirection, newDirection]);
  };


  if (actualSlides.length === 0) return null;
  preload(actualSlides[0].bgImage, { as: 'image', fetchPriority: 'high' });

  return (
    <div className="relative w-full min-h-[100svh] flex items-center justify-center overflow-hidden bg-[#061f3a] group py-8 md:py-0">
      {/* Background Images Slider */}
      <AnimatePresence initial={false} custom={direction}>
        <Slide
          key={page}
          {...slideProps}
          {...(animated && {
            transition: {
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.3 }
            }
          })}
          className="absolute inset-0 w-full h-full bg-cover bg-center lg:bg-[length:100%_auto] lg:bg-top bg-no-repeat"
          style={{ backgroundImage: `url('${current.bgImage}')` }}
        />
      </AnimatePresence>
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/70 z-[1]"></div>

      {/* Content Wrapper */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid items-center">
        <AnimatePresence initial={false} custom={direction}>
          <Slide
            key={page}
            {...slideProps}
            className="col-start-1 row-start-1 w-full flex flex-col lg:flex-row items-start lg:items-center justify-between gap-12"
          >
            {/* Left Side - Text Content Slider */}
            <div className="flex-1 w-full lg:pr-10 flex flex-col justify-center text-left py-6 md:py-10">
              {current.topText && (
                 <Child {...childProps} className="mb-4">
                    <span className="text-[#FFC107] font-bold text-base sm:text-lg md:text-xl relative inline-block pb-2 tracking-wider">
                      {current.topText}
                      <svg className="absolute -bottom-1 left-0 w-full h-2 z-[-1]" viewBox="0 0 100 20" preserveAspectRatio="none">
                        <path d="M0,10 Q12.5,20 25,10 T50,10 T75,10 T100,10" fill="none" stroke="#FFC107" strokeWidth="4" />
                      </svg>
                    </span>
                 </Child>
              )}
              
              <Heading {...childProps} className="text-[28px] leading-[1.2] sm:text-4xl md:text-5xl lg:text-1xl font-extrabold mb-4 text-white">
                {current.heading}
              </Heading>
              
              <Child {...childProps} className="text-sm sm:text-base md:text-lg text-[#c9d4ea] mb-6 max-w-2xl lg:mx-0 leading-relaxed font-medium">
                {current.subText}
              </Child>

                <Child {...childProps} className="mb-8 flex flex-col items-start">
                  <ul className="space-y-3 text-left">
                    {current.bullets && current.bullets.map((point, index) => (
                      <li key={index} className="text-sm sm:text-base md:text-lg font-medium text-white tracking-wide flex items-start">
                        <span className="shrink-0 w-2 h-2 bg-[#FFC107] rounded-full mt-1.5 mr-3"></span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Child>

              <Child {...childProps}>
                <Link 
                  href="/contact/" 
                  className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-[#FFC107] rounded-lg hover:bg-[#e09500] transition-all shadow-lg hover:shadow-xl hover:-translate-y-1 active:scale-95"
                >
                  {current.ctaText ?? 'Get Started'} ➜
                </Link>
              </Child>
            </div>

            {/* Right Side - Lead Form */}
            <Child {...childProps} className="w-full max-w-md lg:mx-0 relative z-20">
              {/* Deal of the Day Badge */}
              <div className="absolute -top-5 left-6 bg-[#FFC107] text-white font-bold py-2 px-6 rounded-t-xl rounded-br-xl shadow-lg z-20">
                Deal of the Day
              </div>
              
              <div className="bg-white rounded-2xl shadow-2xl p-6 sm:p-8 pt-10 sm:pt-12 relative z-10">
                <div className="text-center mb-6">
                  <h3 className="text-[#16305c] text-lg md:text-xl font-bold relative inline-block uppercase tracking-wide pb-2 z-10">
                    GET 50% FLAT DISCOUNT!
                    <svg className="absolute -bottom-2 left-0 w-full h-3 z-[-1]" viewBox="0 0 100 20" preserveAspectRatio="none">
                      <path d="M0,10 Q12.5,20 25,10 T50,10 T75,10 T100,10" fill="none" stroke="#FFC107" strokeWidth="3" />
                    </svg>
                  </h3>
                </div>
                
                  <form className="space-y-4" onSubmit={handleSubmit}>
                    <div>
                      <input 
                        type="text" 
                        placeholder="Full Name" 
                        name="name" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-[#dbe2f0] focus:outline-none focus:border-[#f9a825] focus:ring-1 focus:ring-[#f9a825] transition-colors placeholder-[#8a97b8] text-[#1f2a44] text-sm"
                        required 
                      />
                    </div>
                    <div>
                      <input 
                        type="email" 
                        placeholder="Email" 
                        name="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-[#dbe2f0] focus:outline-none focus:border-[#f9a825] focus:ring-1 focus:ring-[#f9a825] transition-colors placeholder-[#8a97b8] text-[#1f2a44] text-sm"
                        required 
                      />
                    </div>
                    <div>
                      <input 
                        type="tel" 
                        placeholder="Phone No" 
                        name="phone" 
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-4 py-3 rounded-lg border border-[#dbe2f0] focus:outline-none focus:border-[#f9a825] focus:ring-1 focus:ring-[#f9a825] transition-colors placeholder-[#8a97b8] text-[#1f2a44] text-sm"
                        required 
                      />
                    </div>
                    
                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-4 text-white font-bold text-lg rounded-lg transition-all mt-4 bg-[#f9a825] hover:bg-[#e09500] disabled:bg-[#c9d4ea] shadow-md hover:shadow-lg active:scale-[0.98]"
                    >
                      {loading ? "Submitting..." : "Get Instant Quote"}
                    </button>

                    <AnimatePresence>
                      {showSuccess && (
                        <motion.div 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex items-center justify-center gap-2 text-[#16305c] bg-[#eef2fa] border border-[#dbe2f0] rounded-lg py-3 px-4 mt-4 font-semibold text-sm"
                        >
                          <svg className="w-5 h-5 text-[#e09500] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span>Form submitted successfully!</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </form>
              </div>
            </Child>
          </Slide>
        </AnimatePresence>
      </div>
      
      {/* Navigation Arrows */}
      {actualSlides.length > 1 && (
        <>
          <button 
            onClick={() => paginate(-1)} 
            className="hidden md:flex absolute left-2 md:left-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/80 transition-all z-30"
          >
            <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button 
            onClick={() => paginate(1)} 
            className="hidden md:flex absolute right-2 md:right-6 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/80 transition-all z-30"
          >
            <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      )}

          </div>
  );
};

export default Hero;
