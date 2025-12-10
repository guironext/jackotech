"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, startTransition } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [currentLang, setCurrentLang] = useState<"fr" | "en">("fr");
  const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);

  useEffect(() => {
    // Load language preference from localStorage after mount to avoid hydration mismatch
    const savedLang = localStorage.getItem("language") as "fr" | "en" | null;
    if (savedLang && (savedLang === "fr" || savedLang === "en")) {
      startTransition(() => {
        setCurrentLang(savedLang);
      });
    }

    // Listen for language changes from other components
    const handleStorageChange = () => {
      const lang = localStorage.getItem("language") as "fr" | "en" | null;
      if (lang && (lang === "fr" || lang === "en")) {
        setCurrentLang(lang);
      }
    };
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("languageChange", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("languageChange", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLanguageChange = (lang: "fr" | "en") => {
    setCurrentLang(lang);
    localStorage.setItem("language", lang);
    setIsLangDropdownOpen(false);
    // Dispatch custom event for other components
    window.dispatchEvent(new Event("languageChange"));
  };

  const translations = {
    fr: {
      home: "Accueil",
      about: "À propos",
      digitalisation: "Digitalisation",
      jeuxLoterie: "Jeux & Loterie",
      ussdMobile: "USSD / Mobile",
      contact: "Contact",
    },
    en: {
      home: "Home",
      digitalisation: "Digitalization",
      jeuxLoterie: "Games & Lottery",
      ussdMobile: "USSD / Mobile",
      about: "About",
      contact: "Contact",
    },
  };

  const navLinks = [
    { href: "#accueil", label: translations[currentLang].home },
    { href: "#apropos", label: translations[currentLang].about },
    { href: "#digitalisation", label: translations[currentLang].digitalisation },
    { href: "#jeux-loterie", label: translations[currentLang].jeuxLoterie },
    { href: "#ussd-mobile", label: translations[currentLang].ussdMobile },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 text-2xl transition-all duration-500 ${
        isScrolled
          ? "bg-white/98 dark:bg-gray-900/98 backdrop-blur-xl shadow-xl border-b-2 border-blue-200/50 dark:border-blue-800/50"
          : "bg-white/85 dark:bg-gray-900/85 backdrop-blur-lg border-b border-blue-200/30 dark:border-blue-800/30"
      }`}
    >
      {/* Animated gradient background effect */}
      <div className="absolute inset-0 bg-linear-to-r from-blue-50/20 via-transparent to-purple-50/20 dark:from-blue-900/10 dark:via-transparent dark:to-purple-900/10 animate-pulse"></div>
      
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className={`flex items-center justify-between transition-all duration-500 ${isScrolled ? 'h-16 lg:h-20' : 'h-20 lg:h-24'}`}>
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center space-x-4 group relative"
          >
            {/* Glowing effect behind logo */}
            <div className="absolute inset-0 bg-blue-400/20 dark:bg-blue-500/20 rounded-full blur-xl group-hover:bg-blue-400/40 dark:group-hover:bg-blue-500/40 transition-all duration-500 scale-110 group-hover:scale-125 animate-pulse"></div>
            
            <div className={`relative transition-all duration-500 group-hover:scale-110 group-active:scale-95 ${
              isScrolled ? 'w-28 h-28 lg:w-36 lg:h-36' : 'w-32 h-32 lg:w-44 lg:h-44'
            }`}>
              <Image
                src="/logo4.jpg"
                alt="JakoTech Logo"
                fill
                className="object-contain rounded-full transition-all duration-500 shadow-sm  relative z-10"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2 ">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative px-5 py-2.5 text-lg  text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 rounded-lg hover:bg-blue-50/70 dark:hover:bg-blue-900/30 group overflow-hidden"
                style={{animationDelay: `${index * 100}ms`}}
              >
                <span className="relative z-10">{link.label}</span>
                {/* Animated underline */}
                <span className="absolute bottom-0 left-0 w-0 h-1 bg-linear-to-r from-blue-500 to-purple-500 dark:from-blue-400 dark:to-purple-400 transition-all duration-500 group-hover:w-full rounded-full"></span>
                {/* Background glow on hover */}
                <span className="absolute inset-0 bg-linear-to-r from-blue-100/0 to-purple-100/0 dark:from-blue-900/0 dark:to-purple-900/0 group-hover:from-blue-100/50 group-hover:to-purple-100/50 dark:group-hover:from-blue-900/30 dark:group-hover:to-purple-900/30 transition-all duration-500 rounded-lg"></span>
              </Link>
            ))}
            
            {/* Language Switcher */}
            <div className="relative ml-2">
              <button
                onClick={() => setIsLangDropdownOpen(!isLangDropdownOpen)}
                className="px-4 py-2.5 text-base font-semibold text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 rounded-lg hover:bg-blue-50/70 dark:hover:bg-blue-900/30 flex items-center space-x-1.5 group"
              >
                <span className="uppercase">{currentLang}</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-300 ${isLangDropdownOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              
              {/* Dropdown Menu */}
              {isLangDropdownOpen && (
                <>
                  <div
                    className="fixed inset-0 z-40"
                    onClick={() => setIsLangDropdownOpen(false)}
                  ></div>
                  <div className="absolute right-0 mt-2 w-24 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
                    <button
                      onClick={() => handleLanguageChange("fr")}
                      className={`w-full px-4 py-2.5 text-base font-semibold text-left transition-all duration-200 ${
                        currentLang === "fr"
                          ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                      }`}
                    >
                      <span className="uppercase">FR</span>
                    </button>
                    <button
                      onClick={() => handleLanguageChange("en")}
                      className={`w-full px-4 py-2.5 text-sm font-semibold text-left transition-all duration-200 border-t border-gray-200 dark:border-gray-700 ${
                        currentLang === "en"
                          ? "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                          : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
                      }`}
                    >
                      <span className="uppercase">EN</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            <Link
              href="#contact"
              className="ml-4 px-7 py-3 bg-linear-to-r from-blue-600 via-blue-500 to-purple-600 dark:from-blue-500 dark:via-blue-400 dark:to-purple-500 text-white rounded-xl font-bold text-lg hover:from-blue-700 hover:via-blue-600 hover:to-purple-700 dark:hover:from-blue-600 dark:hover:via-blue-500 dark:hover:to-purple-600 transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-blue-500/50 dark:hover:shadow-blue-400/50 hover:scale-110 active:scale-95 relative overflow-hidden group"
            >
              <span className="relative z-10">{translations[currentLang].contact}</span>
              {/* Shimmer effect */}
              <span className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-300 hover:scale-110 active:scale-95 relative group"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <div className="absolute inset-0 bg-blue-400/20 dark:bg-blue-500/20 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
            <svg
              className={`w-7 h-7 transition-all duration-500 relative z-10 ${isMenuOpen ? 'rotate-90' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100 pb-4" : "max-h-0 opacity-0"
          }`}
        >
          <div className="pt-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-base text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              className="block px-4 py-3 bg-linear-to-r from-blue-600 to-blue-700 dark:from-blue-500 dark:to-blue-600 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 dark:hover:from-blue-600 dark:hover:to-blue-700 transition-all duration-300 text-center font-semibold text-lg shadow-md"
              onClick={() => setIsMenuOpen(false)}
            >
              {translations[currentLang].contact}
            </Link>
            
            {/* Mobile Language Switcher */}
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700 mt-2">
              <div className="flex items-center justify-center space-x-4">
                <button
                  onClick={() => handleLanguageChange("fr")}
                  className={`px-6 py-2.5 rounded-lg text-base font-semibold transition-all duration-200 ${
                    currentLang === "fr"
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  <span className="uppercase">FR</span>
                </button>
                <button
                  onClick={() => handleLanguageChange("en")}
                  className={`px-6 py-2.5 rounded-lg text-base font-semibold transition-all duration-200 ${
                    currentLang === "en"
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                  }`}
                >
                  <span className="uppercase">EN</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

