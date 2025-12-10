"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, startTransition } from "react";

export default function Footer() {
  const [currentLang, setCurrentLang] = useState<"fr" | "en">("fr");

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

  const translations = {
    fr: {
      quickLinks: "Liens Rapides",
      services: "Services",
      company: "Entreprise",
      contact: "Contact",
      address: "Adresse",
      phone: "Téléphone",
      email: "Email",
      followUs: "Suivez-nous",
      rights: "Tous droits réservés",
      digitalisation: "Digitalisation",
      jeuxLoterie: "Jeux & Loterie",
      ussdMobile: "USSD / Mobile",
      about: "À propos",
      home: "Accueil",
      location: "OUAGADOUGOU, Secteur 52, Parcelle 09, Lot 15",
      poBox: "11 BP 1739 OUAGA CMS 11",
    },
    en: {
      quickLinks: "Quick Links",
      services: "Services",
      company: "Company",
      contact: "Contact",
      address: "Address",
      phone: "Phone",
      email: "Email",
      followUs: "Follow Us",
      rights: "All rights reserved",
      digitalisation: "Digitalization",
      jeuxLoterie: "Games & Lottery",
      ussdMobile: "USSD / Mobile",
      about: "About",
      home: "Home",
      location: "OUAGADOUGOU, Sector 52, Parcel 09, Lot 15",
      poBox: "11 BP 1739 OUAGA CMS 11",
    },
  };

  const t = translations[currentLang];

  return (
    <footer className="relative bg-linear-to-br from-gray-900 via-blue-900 to-purple-900 dark:from-black dark:via-gray-900 dark:to-blue-900 text-white overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 bg-linear-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 animate-pulse"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_80%,rgba(147,51,234,0.1),transparent_50%)]"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center space-x-2 mb-2 group">
              <div className="relative w-28 h-28 lg:w-36 lg:h-36 group-hover:scale-110 transition-transform duration-300">
                <Image
                  src="/logo4.jpg"
                  alt="JakoTech Logo"
                  fill
                  className="object-contain rounded-full shadow-lg"
                />
              </div>
              <div>
                <h3 className="text-xl lg:text-2xl font-bold bg-linear-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  JakoTech
                </h3>
                <p className="text-sm text-gray-300">Digital Innovation</p>
              </div>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed mb-2 -mt-4">
              {currentLang === "fr"
                ? "Solutions numériques innovantes pour votre transformation digitale."
                : "Innovative digital solutions for your digital transformation."}
            </p>
            {/* Social Media Links */}
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-blue-500 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-500/50 group"
                aria-label="Facebook"
              >
                <svg
                  className="w-5 h-5 group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-blue-400 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-400/50 group"
                aria-label="Twitter"
              >
                <svg
                  className="w-5 h-5 group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-blue-600 flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg hover:shadow-blue-600/50 group"
                aria-label="LinkedIn"
              >
                <svg
                  className="w-5 h-5 group-hover:scale-110 transition-transform"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-blue-400">{t.quickLinks}</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#accueil"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  {t.home}
                </Link>
              </li>
              <li>
                <Link
                  href="#apropos"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  {t.about}
                </Link>
              </li>
              <li>
                <Link
                  href="#contact"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  {t.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-blue-400">{t.services}</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="#digitalisation"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  {t.digitalisation}
                </Link>
              </li>
              <li>
                <Link
                  href="#jeux-loterie"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  {t.jeuxLoterie}
                </Link>
              </li>
              <li>
                <Link
                  href="#ussd-mobile"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300 flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                  {t.ussdMobile}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-blue-400">{t.contact}</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <span className="text-blue-400 mt-1">📍</span>
                <div>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    {t.location}
                  </p>
                  <p className="text-gray-400 text-xs mt-1">{t.poBox}</p>
                </div>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-blue-400">📞</span>
                <a
                  href="tel:+22666495554"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300"
                >
                  (+226) 66-49-55-54
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <span className="text-blue-400">📧</span>
                <a
                  href="mailto:contact@djakotech.com"
                  className="text-gray-300 hover:text-blue-400 transition-colors duration-300 break-all"
                >
                  contact@djakotech.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} Digital Jakotech. {t.rights}.
            </p>
            <div className="flex items-center space-x-6 text-sm">
              <Link
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
              >
                {currentLang === "fr" ? "Politique de confidentialité" : "Privacy Policy"}
              </Link>
              <Link
                href="#"
                className="text-gray-400 hover:text-blue-400 transition-colors duration-300"
              >
                {currentLang === "fr" ? "Conditions d'utilisation" : "Terms of Service"}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative gradient line at the top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-blue-500 to-transparent"></div>
    </footer>
  );
}
