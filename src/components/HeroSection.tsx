/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ChevronRight, ArrowRight, ShieldAlert, Heart, TreePine } from 'lucide-react';
import { Language, Page } from '../types';

interface HeroSectionProps {
  lang: Language;
  setCurrentPage: (page: Page) => void;
}

export default function HeroSection({ lang, setCurrentPage }: HeroSectionProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1600&h=900', // Deep dense Congo Basin forest
      badge: { fr: 'REFORESTATION', en: 'FOREST REGENERATION' },
      title: {
        fr: 'Protéger le Poumon Vert de l’Afrique',
        en: 'Defending the Green Lung of Africa'
      },
      subtitle: {
        fr: 'Lutte contre la désertification sahélienne et reforestation active du Bassin du Congo au Cameroun.',
        en: 'Halting Sahelian desertification and driving active reforestation across the Congo Basin boundaries.'
      }
    },
    {
      image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1600&h=900', // Green sustainable canopy
      badge: { fr: 'BIODIVERSITÉ', en: 'WILDLIFE PROTECTION' },
      title: {
        fr: 'Le Sanctuaire des Pangolins Géants',
        en: 'The Sanctuary of Giant Pangolins'
      },
      subtitle: {
        fr: 'Mise en œuvre de patrouilles éco-citoyennes intelligentes pour sauvegarder nos espèces les plus vulnérables.',
        en: 'Enforcing smart community-led forest patrols to preserve our most vulnerable mammal species.'
      }
    },
    {
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1600&h=900', // Sustainable solar power
      badge: { fr: 'INNOVATION NUMÉRIQUE', en: 'DIGITAL ECOLOGY' },
      title: {
        fr: 'PlanetAR: L’Éducation Immersive',
        en: 'PlanetAR: Immersive VR Education'
      },
      subtitle: {
        fr: 'Initier la jeunesse via des casques VR solaires et des formations cartographiques citoyennes.',
        en: 'Initiating local youth nodes via solar-powered VR goggles and participative mapping apps.'
      }
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[85vh] sm:h-[90vh] bg-[#0D2B24] overflow-hidden" id="hero-carousel">
      {/* Background Slides */}
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Parallax Image Overlay */}
          <div className="absolute inset-0 bg-linear-to-b from-[#0D2B24]/40 via-[#0D2B24]/75 to-[#0D2B24] z-10" />
          <img
            src={slide.image}
            alt={slide.title[lang]}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transform scale-102 transition-transform duration-[6000ms] ease-out"
          />
        </div>
      ))}

      {/* Floating green nature details (visual particles) */}
      <div className="absolute inset-0 z-15 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-4 h-4 bg-grass/30 rounded-full blur-xs animate-float-slow" />
        <div className="absolute top-[60%] right-[15%] w-6 h-6 bg-gold/25 rounded-full blur-xs animate-float-slower" />
        <div className="absolute bottom-[30%] left-[45%] w-3 h-3 bg-forest-light/40 rounded-full blur-2xs animate-float-slow" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-8 h-full flex flex-col justify-center">
        <div className="max-w-3xl space-y-5">
          {/* Interactive Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gold/15 border border-gold/40 text-gold rounded-full text-[11px] font-mono tracking-widest uppercase font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
            {slides[currentSlide].badge[lang]}
          </div>

          {/* Subtitle Accent */}
          <span className="block text-xs uppercase tracking-widest text-emerald-400 font-mono">
            {lang === 'fr' 
              ? 'ONG Internationale • Fondée en 2016 • Cameroun' 
              : 'International NGO • Founded in 2016 • Cameroon'}
          </span>

          {/* Big display title */}
          <h1 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] transition-all">
            {slides[currentSlide].title[lang]}
          </h1>

          {/* Slide Description Paragraph */}
          <p className="text-sm sm:text-base text-[#D0E2DD] max-w-2xl leading-relaxed">
            {slides[currentSlide].subtitle[lang]}
          </p>

          {/* Dual Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-4">
            <button
              onClick={() => setCurrentPage('programs')}
              className="flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white bg-grass border border-[#507E71]/40 hover:bg-[#1F453C] rounded-xl text-sm transition-all shadow-lg hover:shadow-emerald-950/40 cursor-pointer transform hover:-translate-y-0.5"
            >
              <span>{lang === 'fr' ? 'Découvrir nos Actions' : 'Explore Our Actions'}</span>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentPage('involved')}
              className="flex items-center justify-center gap-2 px-6 py-3 font-bold text-[#0D2B24] bg-gold hover:bg-[#F2C335] rounded-xl text-sm transition-all shadow-xl shadow-gold/10 hover:shadow-gold/25 cursor-pointer transform hover:-translate-y-0.5"
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>{lang === 'fr' ? 'Faire un Don d’Impact' : 'Gift a Tree / Donation'}</span>
            </button>
          </div>
        </div>

        {/* Global consult status bottom bar */}
        <div className="absolute bottom-10 left-6 right-6 md:left-8 md:right-8 bg-charcoal/85 backdrop-blur-md rounded-2xl border border-[#507E71]/25 p-4 flex flex-col md:flex-row items-center justify-between gap-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-950/80 rounded-lg text-emerald-400">
              <TreePine className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-wider text-slate-400 font-mono leading-none">
                {lang === 'fr' ? 'Organisme Certifié' : 'Accredited Status'}
              </p>
              <h4 className="text-xs sm:text-sm text-white font-semibold">
                {lang === 'fr' 
                  ? 'Statut Consultatif Spécial auprès de l’ONU ECOSOC' 
                  : 'Special Consultative Status with United Nations ECOSOC'}
              </h4>
            </div>
          </div>
          <div className="hidden sm:flex gap-6 text-center divide-x divide-slate-700/60 font-mono">
            <div className="px-4">
              <p className="text-[10px] text-slate-400 uppercase">{lang === 'fr' ? 'Fondée en' : 'Founded In'}</p>
              <p className="font-bold text-gold text-sm sm:text-base">2016 (Yaoundé)</p>
            </div>
            <div className="px-4">
              <p className="text-[10px] text-slate-400 uppercase">{lang === 'fr' ? 'Secteurs Clés' : 'Key Sectors'}</p>
              <p className="font-bold text-emerald-400 text-sm sm:text-base">8 + Innov. Digital</p>
            </div>
          </div>
        </div>
      </div>

      {/* Manual Slide Toggles (Dots) */}
      <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
              idx === currentSlide ? 'bg-gold scale-125' : 'bg-[#A2C3BA]/40 hover:bg-white'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
