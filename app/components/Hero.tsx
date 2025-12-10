"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, startTransition } from "react";

const Hero = () => {
  const [currentLang, setCurrentLang] = useState<"fr" | "en">("fr");
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [animationType, setAnimationType] = useState<"fade" | "slide">("fade");

  const slides = [
    {
      image: { src: "/digital1.jpg", alt: "Digitalisation" },
      title: {
        fr: "Digitalisation",
        en: "Digitalization"
      },
      subtitle: {
        fr: "Transformation",
        en: "Transformation"
      },
      description: {
        fr: "Transformez vos processus métier avec nos solutions de digitalisation innovantes. Automatisez vos workflows et optimisez votre productivité.",
        en: "Transform your business processes with our innovative digitalization solutions. Automate your workflows and optimize your productivity."
      },
      badge: {
        fr: "Digitalisation",
        en: "Digitalization"
      }
    },
    {
      image: { src: "/lottery.jpg", alt: "Jeux & Loterie" },
      title: {
        fr: "Jeux & Loterie",
        en: "Games & Lottery"
      },
      subtitle: {
        fr: "Plateformes de Jeux",
        en: "Gaming Platforms"
      },
      description: {
        fr: "Développez des plateformes de jeux en ligne sécurisées et performantes. Créez des expériences de jeu captivantes pour vos utilisateurs.",
        en: "Develop secure and high-performance online gaming platforms. Create captivating gaming experiences for your users."
      },
      badge: {
        fr: "Jeux en ligne",
        en: "Online Games"
      }
    },
    {
      image: { src: "/ussd.jpg", alt: "USSD / Mobile" },
      title: {
        fr: "USSD / Mobile",
        en: "USSD / Mobile"
      },
      subtitle: {
        fr: "Solutions Mobiles",
        en: "Mobile Solutions"
      },
      description: {
        fr: "Créez des applications mobiles et des services USSD innovants. Connectez-vous avec vos clients via leurs appareils mobiles.",
        en: "Create innovative mobile applications and USSD services. Connect with your customers through their mobile devices."
      },
      badge: {
        fr: "Mobile First",
        en: "Mobile First"
      }
    },
  ];

  useEffect(() => {
    // Load language preference from localStorage after mount to avoid hydration mismatch
    const savedLang = localStorage.getItem("language") as "fr" | "en" | null;
    if (savedLang && (savedLang === "fr" || savedLang === "en")) {
      startTransition(() => {
        setCurrentLang(savedLang);
      });
    }

    // Listen for language changes from Header
    const handleStorageChange = () => {
      const lang = localStorage.getItem("language") as "fr" | "en" | null;
      if (lang && (lang === "fr" || lang === "en")) {
        setCurrentLang(lang);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    
    // Also listen for custom event from Header
    window.addEventListener("languageChange", handleStorageChange);

    // Slideshow interval
    const slideInterval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % slides.length);
      // Alternate between fade and slide animations
      setAnimationType((prev) => (prev === "fade" ? "slide" : "fade"));
    }, 5000); // Change slide every 5 seconds

    return () => {
      clearInterval(slideInterval);
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("languageChange", handleStorageChange);
    };
  }, [slides.length]);

  const translations = {
    ctaPrimary: {
      fr: "Découvrir nos services",
      en: "Discover our services"
    },
    ctaSecondary: {
      fr: "Nous contacter",
      en: "Contact us"
    },
    scrollText: {
      fr: "Défiler pour explorer",
      en: "Scroll to explore"
    },
  };

  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 lg:pt-32"
    >
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-linear-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-blue-950 dark:to-purple-950">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-400/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-linear-to-r from-blue-300/10 via-purple-300/10 to-pink-300/10 dark:from-blue-600/5 dark:via-purple-600/5 dark:to-pink-600/5 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px] dark:bg-[linear-gradient(to_right,#80808020_1px,transparent_1px),linear-gradient(to_bottom,#80808020_1px,transparent_1px)]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Column - Text Content */}
          <div className="relative h-full min-h-[500px] flex items-center">
            {/* Slides for Text Content */}
            {slides.map((slide, index) => {
              const isActive = index === currentSlideIndex;
              const prevIndex = currentSlideIndex === 0 ? slides.length - 1 : currentSlideIndex - 1;
              const isNext = index === (currentSlideIndex + 1) % slides.length;
              const isPrev = index === prevIndex;
              
              return (
                <div
                  key={index}
                  className={`absolute inset-0 flex flex-col justify-center text-center lg:text-left space-y-8 transition-all duration-1000 ease-in-out ${
                    isActive
                      ? animationType === "fade"
                        ? "opacity-100 translate-y-0 z-10"
                        : "opacity-100 translate-x-0 translate-y-0 z-10"
                      : animationType === "fade"
                      ? "opacity-0 translate-y-10 z-0"
                      : isNext
                      ? "translate-x-full opacity-0 z-0"
                      : isPrev
                      ? "-translate-x-full opacity-0 z-0"
                      : "opacity-0 z-0"
                  }`}
                >
                  {/* Badge */}
                  <div className="inline-flex items-center space-x-2 px-4 py-2 bg-blue-100/80 dark:bg-blue-900/30 backdrop-blur-sm rounded-full border border-blue-200/50 dark:border-blue-800/50">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                    <span className="text-sm font-semibold text-blue-700 dark:text-blue-300">
                      {slide.badge[currentLang]}
                    </span>
                  </div>

                  {/* Main Title */}
                  <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight">
                    <span className="block bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 dark:from-blue-400 dark:via-purple-400 dark:to-pink-400 bg-clip-text text-transparent">
                      {slide.title[currentLang]}
                    </span>
                    <span className="block mt-2 text-gray-800 dark:text-gray-100">
                      {slide.subtitle[currentLang]}
                    </span>
                  </h1>

                  {/* Description */}
                  <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                    {slide.description[currentLang]}
                  </p>
                </div>
              );
            })}

            {/* CTA Buttons - Fixed Position */}
            <div className="absolute bottom-0 left-0 right-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-12">
              <Link
                href="#digitalisation"
                className="group relative px-8 py-4 bg-linear-to-r from-blue-600 via-blue-500 to-purple-600 dark:from-blue-500 dark:via-blue-400 dark:to-purple-500 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:via-blue-600 hover:to-purple-700 dark:hover:from-blue-600 dark:hover:via-blue-500 dark:hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/50 dark:hover:shadow-blue-400/50 hover:scale-105 active:scale-95 overflow-hidden"
              >
                <span className="relative z-10">{translations.ctaPrimary[currentLang]}</span>
                <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
              </Link>
              <Link
                href="#contact"
                className="group px-8 py-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-2 border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 rounded-xl font-bold text-lg hover:bg-white dark:hover:bg-gray-800 hover:border-blue-500 dark:hover:border-blue-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                {translations.ctaSecondary[currentLang]}
              </Link>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative flex items-center justify-center h-full min-h-[500px]">
            <div className="relative w-full max-w-lg">
              {/* Glowing background effect */}
              <div className="absolute inset-0 bg-linear-to-r from-blue-400 via-purple-400 to-pink-400 rounded-3xl blur-3xl opacity-30 dark:opacity-20 animate-pulse"></div>
              
              {/* Rotating gradient ring */}
              <div className="absolute inset-0 rounded-3xl bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 p-1 animate-spin-slow" style={{ animationDuration: "20s" }}>
                <div className="h-full w-full rounded-3xl bg-white dark:bg-gray-900"></div>
              </div>

              {/* Main Image Container */}
              <div className="relative rounded-3xl overflow-hidden bg-white dark:bg-gray-900 shadow-2xl">
                <div className="relative aspect-square w-full">
                  {/* Image Slideshow - Synced with Text */}
                  {slides.map((slide, index) => {
                    const isActive = index === currentSlideIndex;
                    const prevIndex = currentSlideIndex === 0 ? slides.length - 1 : currentSlideIndex - 1;
                    const isNext = index === (currentSlideIndex + 1) % slides.length;
                    const isPrev = index === prevIndex;
                    
                    return (
                      <div
                        key={index}
                        className={`absolute inset-0 transition-all duration-1000 ease-in-out p-4 sm:p-6 lg:p-8 ${
                          isActive
                            ? animationType === "fade"
                              ? "opacity-100 scale-100 z-10"
                              : "opacity-100 translate-x-0 scale-100 z-10"
                            : animationType === "fade"
                            ? "opacity-0 scale-95 z-0"
                            : isNext
                            ? "translate-x-full opacity-0 z-0"
                            : isPrev
                            ? "-translate-x-full opacity-0 z-0"
                            : "opacity-0 z-0"
                        }`}
                      >
                        <Image
                          src={slide.image.src}
                          alt={slide.image.alt}
                          fill
                          className={`object-contain rounded-2xl ${
                            isActive ? "animate-float" : ""
                          }`}
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          priority={index === 0}
                        />
                      </div>
                    );
                  })}
                  
                  {/* Slide Indicators */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-20 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm px-3 py-2 rounded-full">
                    {slides.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setCurrentSlideIndex(index);
                          setAnimationType(index % 2 === 0 ? "fade" : "slide");
                        }}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          index === currentSlideIndex
                            ? "w-8 bg-blue-600 dark:bg-blue-400"
                            : "w-2 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating decorative elements */}
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-blue-500/20 dark:bg-blue-400/10 rounded-full blur-xl animate-bounce" style={{ animationDuration: "3s" }}></div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-purple-500/20 dark:bg-purple-400/10 rounded-full blur-xl animate-bounce" style={{ animationDuration: "4s", animationDelay: "1s" }}></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
    
      </div>
    </section>
  );
};

export default Hero;
