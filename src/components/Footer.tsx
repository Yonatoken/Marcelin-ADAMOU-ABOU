/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Leaf, MapPin, Mail, Phone, ArrowRight, ExternalLink } from 'lucide-react';
import { Language, Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  lang: Language;
}

export default function Footer({ setCurrentPage, lang }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subStatus, setSubStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubStatus('loading');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubStatus('success');
        setEmail('');
      } else {
        setSubStatus('error');
      }
    } catch {
      setSubStatus('error');
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white border-t-4 border-gold">
      {/* Upper Accreditations Ribbon */}
      <div className="bg-forest py-6 px-4 border-b border-[#507E71]/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="text-gold font-display font-bold text-xs uppercase tracking-widest block md:inline md:mr-3">
              {lang === 'fr' ? 'Accréditations Officielles :' : 'Official Accreditations :'}
            </span>
            <span className="text-xs text-[#A2C3BA] italic">
              {lang === 'fr' 
                ? 'ARPE coopère activement avec de multiples agences du système des Nations Unies.' 
                : 'ARPE actively cooperates with multiple bodies of the United Nations system.'}
            </span>
          </div>
          {/* Logo badge array representing international bodies */}
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5 text-[10px] font-mono tracking-wider text-white">
            <span className="px-2.5 py-1 bg-[#1F453C] rounded border border-gold/40" title="Economic and Social Council of the United Nations">UN ECOSOC</span>
            <span className="px-2.5 py-1 bg-[#1F453C] rounded border border-[#507E71]/45" title="United Nations Framework Convention on Climate Change">UNFCCC</span>
            <span className="px-2.5 py-1 bg-[#1F453C] rounded border border-[#507E71]/45" title="United Nations Environment Programme">UNEP Observer</span>
            <span className="px-2.5 py-1 bg-[#1F453C] rounded border border-[#507E71]/45" title="Convention on Biological Diversity">CBD Party</span>
            <span className="px-2.5 py-1 bg-[#1F453C] rounded border border-[#507E71]/45" title="United Nations Convention to Combat Desertification">UNCCD</span>
            <span className="px-2.5 py-1 bg-[#1F453C] rounded border border-[#507E71]/45" title="Intergovernmental Panel on Climate Change">IPCC Observer</span>
          </div>
        </div>
      </div>

      {/* Main Footer Block */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* NGO Info */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-grass rounded-lg text-gold">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-lg select-none">ARPE NGO</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            {lang === 'fr'
              ? 'Organisme non-gouvernemental camerounais à portée globale œuvrant pour l’action climatique innovante, la gouvernance de souveraineté forestière et la préservation de la biodiversité d’Afrique centrale.'
              : 'Cameroonian NGO with global leverage championing innovative climate actions, sovereign forest conservation governance, and the defense of central African wildlife.'}
          </p>
          <div className="space-y-2.5 pt-2 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gold flex-shrink-0" />
              <span>BP 16401, Bastos, Yaoundé, Cameroun</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-gold flex-shrink-0" />
              <span>(+237) 674 12 55 90</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-gold flex-shrink-0" />
              <span>contact@arpeplanet.org</span>
            </div>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display font-semibold text-sm text-gold tracking-widest uppercase mb-4">
            {lang === 'fr' ? 'Secteurs d’action' : 'Our Campaigns'}
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li className="hover:text-gold transition-colors cursor-pointer" onClick={() => { setCurrentPage('programs'); window.scrollTo({top:0, behavior:'smooth'}); }}>
              {lang === 'fr' ? '👉 Protection du Pangolin' : '👉 Pangolin Defense'}
            </li>
            <li className="hover:text-gold transition-colors cursor-pointer" onClick={() => { setCurrentPage('programs'); window.scrollTo({top:0, behavior:'smooth'}); }}>
              {lang === 'fr' ? '👉 Souveraineté Forestière Baka' : '👉 Baka Forest Rights'}
            </li>
            <li className="hover:text-gold transition-colors cursor-pointer" onClick={() => { setCurrentPage('programs'); window.scrollTo({top:0, behavior:'smooth'}); }}>
              {lang === 'fr' ? '👉 Ceintures Sahéliennes Sèches' : '👉 Sahelian Forest Buffers'}
            </li>
            <li className="hover:text-gold transition-colors cursor-pointer" onClick={() => { setCurrentPage('programs'); window.scrollTo({top:0, behavior:'smooth'}); }}>
              {lang === 'fr' ? '👉 PlanetAR: Éducation VR' : '👉 PlanetAR Immersive VR'}
            </li>
            <li className="hover:text-gold transition-colors cursor-pointer" onClick={() => { setCurrentPage('impact'); window.scrollTo({top:0, behavior:'smooth'}); }}>
              {lang === 'fr' ? '👉 Banques Carbone & Rapports' : '👉 Carbon Carbon Metrics'}
            </li>
          </ul>
        </div>

        {/* Dynamic Navigation Column */}
        <div>
          <h4 className="font-display font-semibold text-sm text-gold tracking-widest uppercase mb-4">
            {lang === 'fr' ? 'Ressources' : 'Resources'}
          </h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li className="hover:text-gold transition-colors cursor-pointer" onClick={() => { setCurrentPage('about'); window.scrollTo({top:0, behavior:'smooth'}); }}>
              {lang === 'fr' ? 'Histoire & Gouvernance' : 'History & Trustees'}
            </li>
            <li className="hover:text-gold transition-colors cursor-pointer" onClick={() => { setCurrentPage('media'); window.scrollTo({top:0, behavior:'smooth'}); }}>
              {lang === 'fr' ? 'Communiqués et Bilans PDF' : 'Press Releases & PDFs'}
            </li>
            <li className="hover:text-gold transition-colors cursor-pointer" onClick={() => { setCurrentPage('involved'); window.scrollTo({top:0, behavior:'smooth'}); }}>
              {lang === 'fr' ? 'Postuler : Stage & Volontariat' : 'Careers: Internships'}
            </li>
            <li className="hover:text-gold transition-colors cursor-pointer" onClick={() => { setCurrentPage('contact'); window.scrollTo({top:0, behavior:'smooth'}); }}>
              {lang === 'fr' ? 'Bureau Local et International' : 'Global & Local Offices'}
            </li>
            <li>
              <a href="https://aim.unido.org/participations/559730" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-gold transition-colors">
                <span>UNIDO Organization ID</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
          </ul>
        </div>

        {/* Global Newsletter Subscriptions block */}
        <div>
          <h4 className="font-display font-semibold text-sm text-gold tracking-widest uppercase mb-4">
            {lang === 'fr' ? 'Bulletin Écologique' : 'Ecology Bulletin'}
          </h4>
          <p className="text-xs text-slate-450 leading-relaxed mb-4">
            {lang === 'fr'
              ? 'Abonnez-vous à la circulaire officielle d’ARPE pour suivre l’état de la canopée et nos victoires contre le braconnage.'
              : 'Subscribe to our quarterly circular to receive canopy defense stats and wildlife updates directly from the field.'}
          </p>
          <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
            <div className="flex bg-[#1F453C] rounded-lg overflow-hidden border border-[#507E71]/30">
              <input
                type="email"
                required
                placeholder="ecolo@planet.org"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-transparent flex-grow px-3 py-2 text-xs text-white focus:outline-hidden"
              />
              <button
                type="submit"
                disabled={subStatus === 'loading'}
                className="bg-gold hover:bg-gold-hover text-[#0D2B24] px-3.5 flex items-center justify-center cursor-pointer transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {subStatus === 'success' && (
              <p className="text-[11px] text-green-400 font-medium">
                {lang === 'fr' ? '✓ Inscription confirmée ! merci.' : '✓ Saved! Thank you.'}
              </p>
            )}
            {subStatus === 'error' && (
              <p className="text-[11px] text-red-400 font-medium">
                {lang === 'fr' ? 'Une erreur est survenue.' : 'An error occurred.'}
              </p>
            )}
          </form>
        </div>
      </div>

      {/* Sub footer */}
      <div className="bg-[#121614] py-6 px-4 border-t border-[#1C2220]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} ARPE Cameroon NGO. Inspired by Planète Urgence and tropical African realities.</p>
          <div className="flex gap-4">
            <span className="hover:text-[#A2C3BA] cursor-pointer">
              {lang === 'fr' ? 'Mentions Légales' : 'Legal Notices'}
            </span>
            <span className="hover:text-[#A2C3BA] cursor-pointer">
              {lang === 'fr' ? 'Données Personnelles' : 'Privacy Policy'}
            </span>
            <span className="text-[#A2C3BA] select-all">BP 16401, Bastos Yaoundé</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
