/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Leaf, Menu, X, Globe, Heart } from 'lucide-react';
import { Language, Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

export default function Navbar({ currentPage, setCurrentPage, lang, setLang }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems: { id: Page; label: { fr: string; en: string } }[] = [
    { id: 'home', label: { fr: 'Accueil', en: 'Home' } },
    { id: 'about', label: { fr: 'À Propos', en: 'About US' } },
    { id: 'programs', label: { fr: 'Programmes', en: 'Programs' } },
    { id: 'impact', label: { fr: 'Notre Impact', en: 'Our Impact' } },
    { id: 'media', label: { fr: 'Médiathèque', en: 'Media Center' } },
    { id: 'involved', label: { fr: 'S\'engager', en: 'Get Involved' } },
    { id: 'contact', label: { fr: 'Contact', en: 'Contact' } },
  ];

  const handleNavClick = (pageId: Page) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleLanguage = () => {
    setLang(lang === 'fr' ? 'en' : 'fr');
  };

  return (
    <header className="sticky top-0 z-50 bg-[#0D2B24]/95 backdrop-blur-md border-b border-[#507E71]/20 text-white transition-all">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between">
        {/* Logo and Brand */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-3 cursor-pointer group"
          id="nav-logo"
        >
          <div className="p-2 bg-[#316E5D] rounded-xl text-gold group-hover:scale-105 transition-transform duration-350">
            <Leaf className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-gold transition-colors">ARPE</span>
              <span className="w-3 h-2 bg-[#007A5E] rounded-xs" title="Cameroon Green" />
              <span className="w-3 h-2 bg-[#FCD116] rounded-xs" title="Cameroon Yellow" />
              <span className="w-3 h-2 bg-[#E30010] rounded-xs" title="Cameroon Red" />
            </div>
            <p className="text-[9px] text-[#A2C3BA] uppercase tracking-widest leading-none hidden sm:block">Action Environnementale</p>
          </div>
        </div>

        {/* Desktop Navigation Link Block */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                currentPage === item.id
                  ? 'text-gold bg-[#1F453C]/50 border-b-2 border-gold font-semibold'
                  : 'text-[#A2C3BA] hover:text-white hover:bg-[#1F453C]/30'
              }`}
            >
              {lang === 'fr' ? item.label.fr : item.label.en}
            </button>
          ))}
        </nav>

        {/* Action Controls & Switcher */}
        <div className="hidden sm:flex items-center gap-4">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#A2C3BA] hover:text-white bg-[#1F453C]/30 hover:bg-[#1F453C]/60 rounded-full border border-[#507E71]/20 cursor-pointer transition-all"
            id="lang-switcher"
            title="Toggle Language"
          >
            <Globe className="w-3.5 h-3.5 text-gold" />
            <span className="uppercase">{lang === 'fr' ? 'EN' : 'FR'}</span>
          </button>

          {/* Quick Donate Button */}
          <button
            onClick={() => handleNavClick('involved')}
            className="flex items-center gap-2 px-5 py-2 text-sm font-bold bg-[#D4AF37] hover:bg-[#F2C335] text-[#0D2B24] rounded-xl font-display shadow-lg shadow-gold/10 hover:shadow-gold/25 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 transition-all border border-gold"
            id="donate-btn-nav"
          >
            <Heart className="w-4 h-4 fill-current" />
            {lang === 'fr' ? 'Faire un don' : 'Donate Now'}
          </button>
        </div>

        {/* Mobile Controls (Drawer Trigger) */}
        <div className="flex sm:hidden items-center gap-3">
          <button
            onClick={toggleLanguage}
            className="p-1 px-2.5 text-xs font-bold text-[#A2C3BA] bg-[#1F453C]/50 rounded-lg border border-[#507E71]/20 cursor-pointer"
          >
            <span className="uppercase">{lang === 'fr' ? 'EN' : 'FR'}</span>
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#A2C3BA] hover:text-white bg-[#1F453C]/50 rounded-lg border border-[#507E71]/20 cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="sm:hidden absolute top-full left-0 w-full bg-[#0D2B24] border-b border-[#507E71]/30 shadow-2xl transition-all">
          <div className="px-4 py-4 space-y-2 flex flex-col">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 text-base rounded-xl transition-all ${
                  currentPage === item.id
                    ? 'bg-[#316E5D] text-gold font-bold border-l-4 border-gold'
                    : 'text-[#A2C3BA] hover:text-white hover:bg-[#1F453C]'
                }`}
              >
                {lang === 'fr' ? item.label.fr : item.label.en}
              </button>
            ))}
            <div className="pt-2 border-t border-[#507E71]/30">
              <button
                onClick={() => handleNavClick('involved')}
                className="w-full flex items-center justify-center gap-2 px-5 py-3 text-base font-bold bg-gold text-[#0D2B24] rounded-xl font-display"
              >
                <Heart className="w-5 h-5 fill-current" />
                {lang === 'fr' ? 'Soutenir l’ONG' : 'Support the NGO'}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
