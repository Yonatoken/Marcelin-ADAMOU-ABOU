/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Calendar, User, Tag, Download, Play, Newspaper, ChevronRight, X, ExternalLink } from 'lucide-react';
import { blogItems } from '../data';
import { Language, BlogItem } from '../types';

interface MediaCenterProps {
  lang: Language;
}

export default function MediaCenter({ lang }: MediaCenterProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'news' | 'report' | 'press'>('all');
  const [readingItem, setReadingItem] = useState<BlogItem | null>(null);
  const [downloadState, setDownloadState] = useState<'idle' | 'static' | 'source'>('idle');

  const filteredItems = blogItems.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.type === activeFilter;
  });

  const handleDownload = async (url: string, type: 'static' | 'source') => {
    try {
      setDownloadState(type);
      window.location.href = url;
      setTimeout(() => {
        setDownloadState('idle');
      }, 5000);
    } catch (e) {
      console.error(e);
      setDownloadState('idle');
    }
  };

  return (
    <div className="space-y-8" id="media-center">
      {/* Search and Category Filter Ribbon */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#efe8df] pb-6">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'bg-[#0D2B24] border-gold text-gold shadow-md'
                : 'bg-white border-[#efe8df] text-slate-700 hover:bg-[#efe8df]/40'
            }`}
          >
            {lang === 'fr' ? '🌟 Tous les articles' : '🌟 All Content'}
          </button>
          <button
            onClick={() => setActiveFilter('news')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
              activeFilter === 'news'
                ? 'bg-[#0D2B24] border-gold text-gold shadow-md'
                : 'bg-white border-[#efe8df] text-slate-700 hover:bg-[#efe8df]/40'
            }`}
          >
            {lang === 'fr' ? '📰 Actualités' : '📰 News'}
          </button>
          <button
            onClick={() => setActiveFilter('report')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
              activeFilter === 'report'
                ? 'bg-[#0D2B24] border-gold text-gold shadow-md'
                : 'bg-white border-[#efe8df] text-slate-700 hover:bg-[#efe8df]/40'
            }`}
          >
            {lang === 'fr' ? '📊 Rapports & Guides' : '📊 Annual Reports'}
          </button>
          <button
            onClick={() => setActiveFilter('press')}
            className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
              activeFilter === 'press'
                ? 'bg-[#0D2B24] border-gold text-gold shadow-md'
                : 'bg-white border-[#efe8df] text-slate-700 hover:bg-[#efe8df]/40'
            }`}
          >
            {lang === 'fr' ? '📢 Communiqués de presse' : '📢 Press Releases'}
          </button>
        </div>
        
        <div className="text-xs text-slate-500 font-mono">
          {lang === 'fr'
            ? `Affichage de ${filteredItems.length} publication(s)`
            : `Listing ${filteredItems.length} publication(s)`}
        </div>
      </div>

      {/* Dynamic Exporter Dashboard */}
      <div className="bg-[#0D2B24] rounded-3xl p-6 border border-[#507E71]/35 text-white grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        <div className="md:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-gold/15 text-gold border border-gold/45 text-[10px] font-mono font-bold rounded uppercase">
            {lang === 'fr' ? '⚙️ Générateur et Exportation' : '⚙️ Site Packer & Exporter'}
          </div>
          <h3 className="font-display font-bold text-xl text-white">
            {lang === 'fr' ? "Télécharger l'intégralité de ce site" : 'Download Complete Digital Bundle'}
          </h3>
          <p className="text-[#D0E2DD] text-xs leading-relaxed font-sans">
            {lang === 'fr'
              ? "Générez et téléchargez instantanément toutes les fiches d'action, les composants interactifs, les feuilles de style de l'ONG ARPE dans une archive prête à l'emploi."
              : 'Compile and pack all interactive page components, state dashboards, raw CSS layouts and source files directly inside structured zip envelopes.'}
          </p>
        </div>
        
        <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Option 1: Compiled Static Build */}
          <button
            onClick={() => handleDownload('/api/export/static', 'static')}
            disabled={downloadState !== 'idle'}
            className="flex flex-col items-center justify-center p-4 bg-forest-medium/40 hover:bg-forest-medium/70 border border-[#507E71]/25 rounded-2xl text-center space-y-2 cursor-pointer transition-all hover:scale-[1.02] disabled:opacity-50 select-none"
          >
            <div className="w-10 h-10 bg-grass text-gold rounded-xl flex items-center justify-center">
              <Download className="w-5 h-5 animate-bounce" style={{ animationDuration: '3s' }} />
            </div>
            <div>
              <span className="font-bold text-xs text-white block">
                {lang === 'fr' ? 'Site Compilé Statique' : 'Static Compiled Site'}
              </span>
              <span className="text-[10.5px] text-[#A2C3BA] font-mono block mt-0.5">
                {downloadState === 'static' ? (lang === 'fr' ? 'Compilation...' : 'Compiling...') : 'HTML / CSS / JS'}
              </span>
            </div>
          </button>

          {/* Option 2: Full React Source Code */}
          <button
            onClick={() => handleDownload('/api/export/source', 'source')}
            disabled={downloadState !== 'idle'}
            className="flex flex-col items-center justify-center p-4 bg-forest-medium/40 hover:bg-forest-medium/70 border border-[#507E71]/25 rounded-2xl text-center space-y-2 cursor-pointer transition-all hover:scale-[1.02] disabled:opacity-50 select-none"
          >
            <div className="w-10 h-10 bg-gold text-[#0D2B24] rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-xs text-white block">
                {lang === 'fr' ? 'Code Source Complet' : 'Full Source Code'}
              </span>
              <span className="text-[10.5px] text-[#A2C3BA] font-mono block mt-0.5">
                {downloadState === 'source' ? (lang === 'fr' ? 'Emballage...' : 'Packaging...') : 'Vite + React (ZIP)'}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Grid displaying filtered media items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-[#efe8df] rounded-2.5xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Aspect card top photo */}
            <div className="relative aspect-video bg-[#0D2B24]">
              {item.type === 'report' && (
                <div className="absolute top-3 left-3 bg-[#8C6239] text-white text-[10px] uppercase font-mono tracking-wider font-bold px-2 py-0.5 rounded shadow-md z-10">
                  {lang === 'fr' ? 'Rapport PDF' : 'PDF Report'}
                </div>
              )}
              {item.type === 'press' && (
                <div className="absolute top-3 left-3 bg-[#1F453C] text-white text-[10px] uppercase font-mono tracking-wider font-bold px-2 py-0.5 rounded shadow-md z-10">
                  {lang === 'fr' ? 'Presse' : 'Press'}
                </div>
              )}
              {item.type === 'news' && (
                <div className="absolute top-3 left-3 bg-gold text-[#0D2B24] text-[10px] uppercase font-mono tracking-wider font-bold px-2 py-0.5 rounded shadow-md z-10">
                  {lang === 'fr' ? 'Actualité' : 'Field News'}
                </div>
              )}
              
              <img
                src={item.image}
                alt={item.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-90"
              />
            </div>

            {/* Body */}
            <div className="p-5 flex-grow flex flex-col justify-between">
              <div className="space-y-2.5">
                {/* Meta details */}
                <div className="flex items-center gap-3.5 text-[11px] text-slate-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
                    <span>{item.date}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
                    <span className="truncate max-w-[80px]">{item.author.split(' ')[0]}</span>
                  </div>
                </div>

                <h4 className="font-display font-bold text-base text-forest group-hover:text-gold line-clamp-2 leading-snug">
                  {item.title[lang]}
                </h4>
                <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                  {item.summary[lang]}
                </p>
              </div>

              {/* Read button / Download button */}
              <div className="pt-4 border-t border-[#efe8df] mt-4 flex items-center justify-between">
                <button
                  onClick={() => setReadingItem(item)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-grass hover:text-earth cursor-pointer transition-colors"
                >
                  <span>{lang === 'fr' ? 'Lire l’article' : 'Read Article'}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                {item.type === 'report' && (
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(
                        lang === 'fr'
                          ? 'Téléchargement simulé du rapport certifié d’ARPE en cours (PDF, 2.4 Mo).'
                          : 'Initiating simulated secure PDF download for ARPE certified balance (2.4 MB).'
                      );
                    }}
                    className="p-1.5 bg-beige hover:bg-beige-dark text-earth rounded-lg border border-beige-dark/50 transition-colors"
                    title={lang === 'fr' ? 'Télécharger' : 'Download Document'}
                  >
                    <Download className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Reader Modal (CMS Overlay) */}
      {readingItem && (
        <div className="fixed inset-0 bg-[#0D2B24]/70 backdrop-blur-md z-100 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col justify-between border border-[#efe8df] animate-scaleIn">
            {/* Modal photo header */}
            <div className="relative aspect-video bg-forest">
              <button
                onClick={() => setReadingItem(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-charcoal/80 text-white rounded-full hover:bg-black transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={readingItem.image}
                alt={readingItem.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <div className="inline-block px-2 py-0.5 bg-gold text-forest text-[9px] font-mono font-bold uppercase rounded mb-2">
                  {readingItem.category[lang]}
                </div>
                <h3 className="font-display font-bold text-base sm:text-lg tracking-tight leading-snug">
                  {readingItem.title[lang]}
                </h3>
              </div>
            </div>

            {/* Scrollable Reader content */}
            <div className="p-6 overflow-y-auto max-h-[45vh] space-y-4">
              <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{readingItem.date}</span>
                </div>
                <div>•</div>
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>{readingItem.author}</span>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed font-sans first-letter:text-3xl first-letter:font-bold first-letter:text-[#8C6239] first-letter:float-left first-letter:mr-2">
                {readingItem.content[lang]}
              </p>

              {readingItem.type === 'report' && (
                <div className="bg-beige-dark/35 border border-beige-dark/60 p-4 rounded-xl flex items-center justify-between mt-6">
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-forest uppercase">{lang === 'fr' ? 'Rapport Certifié PDF d’ARPE' : 'Certified ARPE PDF'}</p>
                    <p className="text-[11px] text-slate-500">{lang === 'fr' ? 'États financiers, rapports d’impact et bilans carbone.' : 'Financial statements and audited carbon results.'}</p>
                  </div>
                  <button
                    onClick={() => alert(lang === 'fr' ? 'Téléchargement lancé.' : 'Download initialized.')}
                    className="flex items-center gap-2 px-3 py-1.5 bg-grass hover:bg-forest text-white rounded-lg text-xs font-bold transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
              )}
            </div>

            {/* Footer close option */}
            <div className="p-4 bg-beige-dark/30 border-t border-[#efe8df] flex justify-end">
              <button
                onClick={() => setReadingItem(null)}
                className="px-4 py-2 bg-charcoal hover:bg-black text-white text-xs font-semibold rounded-xl cursor-pointer transition-colors"
              >
                {lang === 'fr' ? 'Fermer la lecture' : 'Close Reader'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
