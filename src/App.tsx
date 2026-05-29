/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowRight, Heart, Sparkles, ShieldAlert, CheckCircle, 
  Award, BookOpen, Users, Leaf, Globe, Sprout, Quote, 
  HelpCircle, ExternalLink, Calendar 
} from 'lucide-react';

import { Language, Page, Program } from './types';
import { programs, teamMembers, partners } from './data';

// Import Custom Modular Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import InterventionMap from './components/InterventionMap';
import ImpactDashboard from './components/ImpactDashboard';
import MediaCenter from './components/MediaCenter';
import GetInvolved from './components/GetInvolved';
import ContactForm from './components/ContactForm';
import EcoAssistant from './components/EcoAssistant';

export default function App() {
  const [lang, setLang] = useState<Language>('fr');
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);

  const activeProgram = programs.find((p) => p.id === selectedProgramId);

  const navigateToProgramDetail = (progId: string) => {
    setSelectedProgramId(progId);
    setCurrentPage('programs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-beige font-sans text-charcoal antialiased transition-colors duration-300">
      
      {/* 1. Header Navigation */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={setCurrentPage} 
        lang={lang} 
        setLang={setLang} 
      />

      {/* 2. Page Render Switcher */}
      <main className="flex-grow">
        
        {/* ========================================================
            HOME PAGE LAYOUT
           ======================================================== */}
        {currentPage === 'home' && (
          <div className="space-y-16 pb-16 animate-fadeIn">
            {/* Immersive cinematic hero visual slider */}
            <HeroSection lang={lang} setCurrentPage={setCurrentPage} />

            {/* NGO Mission statement */}
            <div className="max-w-7xl mx-auto px-6 md:px-8">
              <div className="bg-white border border-[#efe8df] rounded-3xl p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-8 space-y-4">
                  <div className="flex items-center gap-2 text-earth">
                    <Award className="w-5 h-5" />
                    <span className="text-[10px] uppercase font-mono tracking-widest font-bold">
                      {lang === 'fr' ? 'Manifeste Écologique' : 'Ecological Manifesto'}
                    </span>
                  </div>
                  <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest leading-tight">
                    {lang === 'fr' 
                      ? 'L’Action Citoyenne et l’Écologie Numérique face aux urgences du Bassin du Congo'
                      : 'Community Sovereignty and Digital Tech facing Congo Basin Emergencies'}
                  </h2>
                  <p className="text-slate-600 text-sm leading-relaxed font-sans">
                    {lang === 'fr'
                      ? 'Fondée en 2016 à Yaoundé, ARPE (Action pour le Respect et la Protection de l’Environnement) s’élève comme un acteur de confiance fédérant la recherche et l’écocitoyenneté. Nous croyons que la préservation de la biodiversité d’Afrique Centrale nécessite la souveraineté territoriale des peuples forestiers et l’intégration d’innovations numériques open-source de surveillance.'
                      : 'Established in Yaoundé in 2016, ARPE stands as an accredited credible catalyst marrying environmental sciences with grassroots. We defend that Central African biodiversity requires the absolute territorial sovereignty of jungle caretakers and robust open-source digital technologies for forest monitoring.'}
                  </p>
                  
                  {/* Founder personal quote */}
                  <div className="pt-3 border-t border-[#efe8df] flex gap-3.5 items-start">
                    <Quote className="w-8 h-8 text-gold flex-shrink-0 opacity-60" />
                    <div>
                      <p className="text-xs text-slate-500 italic leading-relaxed">
                        {lang === 'fr'
                          ? '« Notre but ultime est d’outiller informatiquement et juridiquement la jeunesse et les peuples riverains pour qu’ils soient eux-mêmes les observateurs et protecteurs de leur biosphère. »'
                          : '“Our primary path is to computationally and legally equip local youth and indigenous communities to act directly as monitors and defenders of their home biosphere.”'}
                      </p>
                      <p className="text-[11px] font-bold text-forest mt-1.5">— Adamou Marcelin, Fondateur d’ARPE</p>
                    </div>
                  </div>
                </div>

                {/* Left high-quality visual accent box */}
                <div className="lg:col-span-4 bg-[#0D2B24] text-white rounded-2.5xl p-6 border border-[#507E71]/25 space-y-4 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl" />
                  <span className="text-[9px] text-emerald-400 font-mono tracking-widest block uppercase">Certification</span>
                  <h4 className="font-display font-bold text-base text-white">{lang === 'fr' ? 'Position Stratégique' : 'Strategic Alliances'}</h4>
                  <ul className="space-y-3.5 text-xs text-[#D0E2DD]">
                    <li className="flex gap-2 items-start">
                      <span className="text-gold font-bold">✔</span>
                      <span>{lang === 'fr' ? 'Accrédité ECOSOC des Nations Unies' : 'Accredited with United Nations ECOSOC'}</span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <span className="text-gold font-bold">✔</span>
                      <span>{lang === 'fr' ? 'Membre actif UNFCCC observateur' : 'UNFCCC Accredited Observer Body'}</span>
                    </li>
                    <li className="flex gap-2 items-start">
                      <span className="text-gold font-bold">✔</span>
                      <span>{lang === 'fr' ? 'Co-tutelle MINEPDED / MINFOF Cameroun' : 'Recognised by Cameroon Ministries'}</span>
                    </li>
                  </ul>
                  <button 
                    onClick={() => setCurrentPage('about')}
                    className="w-full mt-4 flex items-center justify-center gap-1 py-2 bg-grass select-none text-white text-xs font-bold rounded-lg hover:bg-[#1F453C] transition-all cursor-pointer"
                  >
                    <span>{lang === 'fr' ? 'Voir nos documents officiels' : 'Inspect Credentials'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Interactive Intervention Map section */}
            <div className="max-w-7xl mx-auto px-6 md:px-8">
              <InterventionMap lang={lang} />
            </div>

            {/* Quick dashboard indicators */}
            <div className="max-w-7xl mx-auto px-6 md:px-8">
              <div className="bg-white border border-[#efe8df] rounded-3xl p-6 sm:p-10 shadow-xs space-y-8">
                <div className="text-center md:text-left">
                  <h3 className="font-display font-bold text-xl sm:text-2xl text-forest">
                    {lang === 'fr' ? 'Bilan de notre Action sur le terrain' : 'Field Performance Ledgers'}
                  </h3>
                  <p className="text-slate-500 text-xs mt-1">
                    {lang === 'fr' ? 'Chambres d’impact auditées et validées' : 'Audited ecological modules and results ledger'}
                  </p>
                </div>
                <ImpactDashboard lang={lang} />
              </div>
            </div>

            {/* Selected Programs Highlights (WWF inspired carousel blocks) */}
            <div className="max-w-7xl mx-auto px-6 md:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-earth font-mono tracking-widest uppercase block">
                    {lang === 'fr' ? 'Nos piliers d’intervention' : 'Core Programs'}
                  </span>
                  <h3 className="font-display font-bold text-2xl sm:text-3xl text-forest">
                    {lang === 'fr' ? 'Des Actions Concrètes et Durables' : 'Active Ecological Forestry & Conservation'}
                  </h3>
                </div>
                <button
                  onClick={() => { setSelectedProgramId(null); setCurrentPage('programs'); }}
                  className="flex items-center gap-1.5 text-xs font-bold text-[#8C6239] hover:text-forest select-none transition-all cursor-pointer"
                >
                  <span>{lang === 'fr' ? 'Parcourir tous les programmes' : 'Browse all programs'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {programs.slice(0, 2).map((prog) => (
                  <div 
                    key={prog.id} 
                    className="bg-white border border-[#efe8df] rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                  >
                    <div className="aspect-video relative bg-forest overflow-hidden">
                      <img 
                        src={prog.heroImage} 
                        alt={prog.title[lang]} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover select-none"
                      />
                      <div className="absolute top-4 left-4 bg-[#0D2B24]/80 text-gold text-[10px] font-mono tracking-widest font-extrabold uppercase px-2.5 py-1 rounded-md border border-gold/45">
                        {prog.category.toUpperCase()}
                      </div>
                    </div>
                    <div className="p-6 space-y-4">
                      <div>
                        <h4 className="font-display font-bold text-lg text-forest leading-tight">{prog.title[lang]}</h4>
                        <p className="text-xs text-[#8C6239] mt-0.5 italic">{prog.subtitle[lang]}</p>
                      </div>
                      <p className="text-slate-500 text-xs leading-relaxed">{prog.summary[lang]}</p>
                      <button
                        onClick={() => navigateToProgramDetail(prog.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-grass hover:text-earth cursor-pointer transition-colors"
                      >
                        <span>{lang === 'fr' ? 'Ouvrir la fiche de projet' : 'Open project charter'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="max-w-7xl mx-auto px-6 md:px-8">
              <div className="bg-[#0D2B24] rounded-3xl p-6 sm:p-10 border border-[#507E71]/25 text-white">
                <div className="text-center max-w-2xl mx-auto space-y-3 mb-10">
                  <span className="text-[10px] text-emerald-400 font-mono tracking-widest uppercase">{lang === 'fr' ? 'Témoignages du terrain' : 'Voices from the wild'}</span>
                  <h3 className="font-display font-bold text-2xl text-white">{lang === 'fr' ? 'Paroles de nos Bénéficiaires' : 'Community Assertions'}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch font-sans">
                  <div className="bg-forest-medium/55 p-6 rounded-2.5xl border border-[#507E71]/20 flex flex-col justify-between">
                    <Quote className="w-8 h-8 text-gold mb-3 opacity-60" />
                    <p className="text-xs text-[#D0E2DD] leading-relaxed italic mb-4">
                      {lang === 'fr'
                        ? '« Grâce aux patrouilles conjointes d ARPE et à la reconversion de nos jeunes braconniers, la forêt de Mpem-Djim retrouve son harmonie d antan. Le pangolin géant est enfin protégé. »'
                        : '“Thanks to ARPE’s co-managed forest patrols and retraining of poachers, Mpem-Djim jungle recovers its peace. Giant pangolins are finally safe.”'}
                    </p>
                    <div className="flex items-center gap-3">
                      <img src="https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=60&h=60" alt="Nnomo" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <h4 className="text-xs font-bold text-white">S.E. Chef Nnomo Amédée</h4>
                        <p className="text-[10px] text-slate-400">Ntui, Centre Cameroun</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-forest-medium/55 p-6 rounded-2.5xl border border-[#507E71]/20 flex flex-col justify-between">
                    <Quote className="w-8 h-8 text-gold mb-3 opacity-60" />
                    <p className="text-xs text-[#D0E2DD] leading-relaxed italic mb-4">
                      {lang === 'fr'
                        ? '« Les lunettes virtuelles PlanetAR ont allumé des étincelles d’écologistes dans les yeux de mes élèves. Ils plantent fièrement des espèces d’arbre dans la cour. »'
                        : '“PlanetAR virtual headset tours ignited a deep love for science inside my classroom. The kids proudly re-seeded indigenous shrubs in our school yard.”'}
                    </p>
                    <div className="flex items-center gap-3">
                      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=60&h=60" alt="Jeanne" referrerPolicy="no-referrer" className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <h4 className="text-xs font-bold text-white">Jeanne Abena</h4>
                        <p className="text-[10px] text-slate-400">Institutrice, Club Verts Yaoundé</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Strategic Partners carousel logo block */}
            <div className="max-w-7xl mx-auto px-6 md:px-8 border-t border-[#efe8df] pt-12 space-y-6 text-center">
              <span className="text-[10px] text-earth font-mono tracking-widest uppercase block">
                {lang === 'fr' ? 'Nos Partenaires et Bailleurs Stratégiques' : 'Strategic Alliances & Backers'}
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 font-mono text-[10px] text-slate-650 justify-center">
                {partners.slice(0, 6).map((part, index) => (
                  <div key={index} className="bg-white border border-[#efe8df] px-4 py-3 rounded-xl flex items-center justify-center font-bold text-center select-none hover:border-gold hover:text-forest transition-colors">
                    {part.name}
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ========================================================
            ABOUT PAGE LAYOUT (UN Accredited credentials details)
           ======================================================== */}
        {currentPage === 'about' && (
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 space-y-12 animate-fadeIn">
            {/* Header Page Title */}
            <div className="text-center sm:text-left space-y-2 max-w-xl">
              <span className="text-xs text-earth uppercase font-mono font-bold tracking-widest">{lang === 'fr' ? 'Qui sommes-nous ?' : 'Identity & History'}</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest">{lang === 'fr' ? 'L’Engagement ARPE Cameroun' : 'About ARPE Governance'}</h2>
              <p className="text-slate-600 text-sm hidden sm:block">
                {lang === 'fr'
                  ? 'Découvrez l’histoire d’ARPE, fondée en 2016 pour unir sciences environnementales et écocitoyenneté d’Afrique centrale.'
                  : 'Empowering local communities with ecological tech tools since 2016.'}
              </p>
            </div>

            {/* Founder story with Adamou Marcelin */}
            <div className="bg-white border border-[#efe8df] rounded-3xl p-6 sm:p-10 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-4 max-w-[280px] mx-auto overflow-hidden rounded-2.5xl border border-[#efe8df] bg-beige drop-shadow-md">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=450" 
                  alt="Adamou Marcelin Executive Director" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-8 space-y-4">
                <div className="inline px-2 py-0.5 bg-gold/15 text-gold border border-gold/45 text-[10px] font-mono font-bold rounded">
                  {lang === 'fr' ? 'PORTRAIT DU FONDATEUR' : 'FOUNDER INTEGRALITY'}
                </div>
                <h3 className="font-display font-bold text-2xl text-forest">Adamou Marcelin</h3>
                <p className="text-xs text-earth font-mono tracking-widest uppercase leading-none mt-1">
                  {lang === 'fr' ? 'Fondateur & Directeur Exécutif d’ARPE' : 'Founder & Executive Director of ARPE'}
                </p>
                <p className="text-slate-600 text-xs leading-relaxed font-sans">
                  {lang === 'fr'
                    ? 'Ingénieur en sciences de l’environnement diplômé du Cameroun et fervent défenseur d’une informatique alternative libre. Choqué par la vitesse de disparition du couvert forestier dans les massifs côtiers et sahéliens, Adamou Marcelin fonde l’Action pour le Respect et la Protection de l’Environnement (ARPE) en 2016.'
                    : 'A graduated environmental science engineer, passionate web developer, and persistent advocate of open technology models. Touched by the drastic acceleration of timber deforestation in Cameroon’s Littoral and Sahel basins, Adamou Marcelin established ARPE in 2016 to bridge digital toolkits with community rights.'}
                </p>
                <p className="text-slate-605 text-xs leading-relaxed font-sans font-medium">
                  {lang === 'fr'
                    ? 'Le constat d’ARPE est limpide : sans l’autonomie juridique des minorités autochtones (Baka, peuples Bantous ruraux) et l’éveil des jeunes par des solutions immersives (PlanetAR), la restauration climatique ne peut réussir.'
                    : 'ARPE’s core paradigm is straightforward: without securing legal sovereignty blocks for indigenous populations (like Baka or Bantu farmers) and raising ecological tech curiosity in public classrooms (PlanetAR VR cartridges), lasting climate recovery cannot succeed.'}
                </p>
              </div>
            </div>

            {/* Accreditations detailing cards (ECOSOC, UNFCCC, UNEP, CBD, UNCCD, IPCC) */}
            <div className="space-y-6">
              <h3 className="font-display font-bold text-xl text-forest">{lang === 'fr' ? 'Accréditations & Reconnaissances Globales d’ONG' : 'Global UN Accreditations & Recognitions'}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
                {/* 1 */}
                <div className="bg-white border border-[#efe8df] p-5 rounded-2.5xl space-y-3 shadow-2xs hover:border-gold transition-colors">
                  <div className="w-10 h-10 bg-[#1F453C]/10 text-forest rounded-xl flex items-center justify-center font-bold font-mono">ECOSOC</div>
                  <h4 className="font-bold text-xs sm:text-sm text-forest">{lang === 'fr' ? 'Statut Consultatif Spécial' : 'Special Consultative Status'}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {lang === 'fr' 
                      ? 'Accrédité auprès du Conseil Économique et Social de l’ONU depuis 2018. Permet de soumettre des bilans écrits aux commissions des Nations Unies.' 
                      : 'Accredited with United Nations ECOSOC since 2018. Entitles ARPE to submit written statements to active UN agencies.'}
                  </p>
                </div>
                {/* 2 */}
                <div className="bg-white border border-[#efe8df] p-5 rounded-2.5xl space-y-3 shadow-2xs hover:border-gold transition-colors">
                  <div className="w-10 h-10 bg-[#1F453C]/10 text-forest rounded-xl flex items-center justify-center font-bold font-mono">UNFCCC</div>
                  <h4 className="font-bold text-xs sm:text-sm text-forest">{lang === 'fr' ? 'Garde-Climat Observateur' : 'Observer Status'}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {lang === 'fr' 
                      ? 'Reconnu observateur permanent aux COP climat, nous y portons fièrement la voix des sentinelles écologiques d’Afrique centrale.' 
                      : 'Recognized as an official observer at COP climate forums, advocating sovereign community adaptations inside central African basins.'}
                  </p>
                </div>
                {/* 3 */}
                <div className="bg-white border border-[#efe8df] p-5 rounded-2.5xl space-y-3 shadow-2xs hover:border-gold transition-colors">
                  <div className="w-10 h-10 bg-[#1F453C]/10 text-forest rounded-xl flex items-center justify-center font-bold font-mono">UNEP</div>
                  <h4 className="font-bold text-xs sm:text-sm text-forest">{lang === 'fr' ? 'Alliance d’Éducation PNUE' : 'UNEP Alliance'}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    {lang === 'fr' 
                      ? 'Partenaire d’action pour l’éducation environnementale de la jeunesse dans l’Extrême-Nord Camerounais.' 
                      : 'Educational cooperative nodes for Sahel schools reforestation curriculum validation.'}
                  </p>
                </div>
              </div>
            </div>

            {/* Active Executive board */}
            <div className="space-y-6">
              <h3 className="font-display font-bold text-xl text-forest">{lang === 'fr' ? 'Le Conseil d’Administration d’ARPE' : 'ARPE Executive Trustees'}</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-sans">
                {teamMembers.map((memb, idx) => (
                  <div key={idx} className="bg-white border border-[#efe8df] rounded-2.5xl p-5 shadow-2xs text-center space-y-3.5 hover:shadow hover:border-gold transition-all duration-300">
                    <img src={memb.image} alt={memb.name} referrerPolicy="no-referrer" className="w-20 h-20 rounded-full mx-auto object-cover border border-[#efe8df] shadow-xs" />
                    <div>
                      <h4 className="font-bold text-sm text-forest">{memb.name}</h4>
                      <p className="text-[10px] text-earth uppercase font-mono tracking-wider font-semibold mt-0.5">{memb.role[lang]}</p>
                    </div>
                    <p className="text-[11px] text-slate-500 leading-relaxed max-w-[240px] mx-auto">{memb.bio[lang]}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ========================================================
            PROGRAMS & PROJECTS LAYOUT
           ======================================================== */}
        {currentPage === 'programs' && (
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 animate-fadeIn">
            
            {/* If NO special program is selected, list them all */}
            {!activeProgram ? (
              <div className="space-y-12">
                <div className="text-center sm:text-left space-y-2 max-w-xl">
                  <span className="text-xs text-earth uppercase font-mono font-bold tracking-widest">{lang === 'fr' ? 'Fiches Projet ONG' : 'Active Charters'}</span>
                  <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest">{lang === 'fr' ? 'Nos Programmes Écologiques' : 'All Programs & Charters'}</h2>
                  <p className="text-slate-600 text-sm hidden sm:block">
                    {lang === 'fr'
                      ? 'L’ensemble de nos chantiers d’impact d’agroforesterie et surveillance de la faune sauvage au Cameroun.'
                      : 'Comprehensive registry of physical conservation and digital monitoring actions.'}
                  </p>
                </div>

                {/* Programs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {programs.map((prog) => (
                    <div 
                      key={prog.id}
                      className="bg-white border border-[#efe8df] rounded-3xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="aspect-video relative bg-forest overflow-hidden">
                        <img src={prog.heroImage} alt={prog.title[lang]} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                        <span className="absolute top-4 left-4 bg-forest text-gold text-[10px] font-mono tracking-widest font-extrabold uppercase px-2.5 py-1 rounded border border-gold/40">
                          {prog.category.toUpperCase()}
                        </span>
                      </div>
                      <div className="p-6 space-y-4">
                        <div>
                          <h3 className="font-display font-bold text-lg text-forest tracking-tight">{prog.title[lang]}</h3>
                          <p className="text-xs text-[#8C6239] mt-0.5 italic">{prog.subtitle[lang]}</p>
                        </div>
                        <p className="text-slate-500 text-xs leading-relaxed">{prog.summary[lang]}</p>
                        
                        <div className="flex gap-2 flex-wrap pt-2">
                          {prog.sdgs.map((sdg) => (
                            <span key={sdg} className="px-2 py-0.5 bg-slate-100 text-slate-700 font-mono text-[9px] font-bold rounded">
                              ODD {sdg}
                            </span>
                          ))}
                        </div>

                        <button 
                          onClick={() => setSelectedProgramId(prog.id)}
                          className="pt-4 border-t border-[#efe8df] w-full text-left inline-flex items-center gap-1.5 text-xs font-bold text-grass hover:text-earth cursor-pointer"
                        >
                          <span>{lang === 'fr' ? 'Inspecter la charte de projet' : 'Inspect project charter'}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              /* ACTIVE SINGLE PROGRAM DETAIL VIEW (UN Charter Style!) */
              <div className="space-y-12 animate-fadeIn">
                
                {/* Back Link Option */}
                <button 
                  onClick={() => setSelectedProgramId(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-earth hover:text-forest select-none cursor-pointer"
                  id="back-to-programs"
                >
                  <span>{lang === 'fr' ? '← Revenir à la liste des programmes' : '← Back to programs list'}</span>
                </button>

                {/* Giant Charter Details */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                  
                  {/* Photo & timeline column (Left - 5 cols) */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="aspect-video rounded-3xl overflow-hidden border border-[#efe8df] shadow-md bg-forest">
                      <img src={activeProgram.heroImage} alt={activeProgram.title[lang]} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    </div>
                    
                    {/* Sdg targets indicators icon array */}
                    <div className="bg-[#0D2B24] text-white p-5 rounded-2.5xl border border-[#507E71]/35 space-y-3">
                      <h4 className="text-xs font-mono text-gold font-bold tracking-wider uppercase border-b border-white/10 pb-2">
                        {lang === 'fr' ? '🎯 Alignement Objectifs Onu ODD' : '🎯 UN SDG Alignments'}
                      </h4>
                      <p className="text-slate-300 text-[11px] leading-relaxed">
                        {lang === 'fr'
                          ? 'Ce projet intègre directement les indicateurs et bilans de :'
                          : 'This program targets verified index outcomes for :'}
                      </p>
                      <div className="flex gap-2">
                        {activeProgram.sdgs.map((sdg) => (
                          <span key={sdg} className="px-2.5 py-1 bg-grass rounded font-mono text-[10px] font-bold text-white border border-white/10">
                            ODD {sdg}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Timeline */}
                    <div className="bg-white border border-[#efe8df] p-5 rounded-s-2.5xl rounded-e-2.5xl space-y-4">
                      <h4 className="font-display font-bold text-xs uppercase tracking-widest text-earth">
                        {lang === 'fr' ? 'Chronologie des jalons' : 'Chronology timeline'}
                      </h4>
                      <div className="space-y-4 font-sans text-xs">
                        {activeProgram.timeline.map((time, idx) => (
                          <div key={idx} className="flex gap-3 leading-relaxed relative border-l border-[#efe8df] pb-2 pl-4">
                            <span className="w-3 h-3 rounded-full bg-gold inline-block absolute -left-1.5 top-1 z-10 border border-white" />
                            <div>
                              <span className="font-mono font-extrabold text-forest">{time.year}</span>
                              <h5 className="font-semibold text-slate-800 text-[11px]">{time.title[lang]}</h5>
                              <p className="text-slate-500 text-[10px] leading-snug">{time.desc[lang]}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Copywriting Details column (Right - 7 cols) */}
                  <div className="lg:col-span-7 space-y-6">
                    <span className="inline-block px-2.5 py-1 bg-grass/15 text-grass text-[11px] font-bold font-mono uppercase rounded-full">
                      {activeProgram.category.toUpperCase()}
                    </span>
                    <h2 className="font-display font-bold text-2xl sm:text-3xl text-forest tracking-tight">
                      {activeProgram.title[lang]}
                    </h2>
                    <p className="text-xs text-earth font-mono tracking-widest uppercase">
                      {activeProgram.subtitle[lang]}
                    </p>
                    
                    <p className="text-slate-600 text-xs leading-relaxed font-sans border-b border-[#efe8df] pb-6">
                      {activeProgram.description[lang]}
                    </p>

                    {/* Double objectives / achievements columns */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                      <div className="space-y-3 bg-white p-4 rounded-xl border border-beige-dark/50 shadow-2xs">
                        <h4 className="font-display font-semibold text-xs text-[#8C6239] uppercase tracking-wider block border-b border-[#efe8df] pb-1.5">
                          {lang === 'fr' ? 'Objectifs Techniques' : 'Technical Targets'}
                        </h4>
                        <ul className="space-y-2 text-[11px] text-slate-600 leading-relaxed list-outside pl-3 list-disc">
                          {activeProgram.objectives[lang].map((obj, i) => (
                            <li key={i}>{obj}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="space-y-3 bg-white p-4 rounded-xl border border-[#efe8df] shadow-2xs">
                        <h4 className="font-display font-semibold text-xs text-[#8C6239] uppercase tracking-wider block border-b border-[#efe8df] pb-1.5">
                          {lang === 'fr' ? 'Indicateurs de réussite' : 'Verified Outcomes'}
                        </h4>
                        <ul className="space-y-2 text-[11px] text-slate-600 leading-relaxed list-outside pl-3 list-disc">
                          {activeProgram.impactIndicators[lang].map((ind, i) => (
                            <li key={i}>{ind}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Donation Prompt block inside Programs page */}
                    <div className="bg-[#fcfaeb] border border-gold/40 p-6 rounded-2.5xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-6">
                      <div className="space-y-1 text-center sm:text-left">
                        <h4 className="font-display font-bold text-sm text-forest">
                          {lang === 'fr' ? 'Soutenir directement ce projet' : 'Sponsor this core charter'}
                        </h4>
                        <p className="text-[11px] text-slate-500 leading-snug">
                          {lang === 'fr' 
                            ? 'Permettez à nos équipes d’accélérer le rythme des patrouilles et pépinières.' 
                            : 'Enable local crews to deploy additional tracking grids.'}
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setCurrentPage('involved');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold bg-[#D4AF37] hover:bg-[#F2C335] text-[#0D2B24] rounded-xl cursor-pointer shadow-md shadow-gold/10"
                        id="donate-btn-programs"
                      >
                        <Heart className="w-3.5 h-3.5 fill-current" />
                        <span>{lang === 'fr' ? 'Faire un don ciblé' : 'Donate specifically'}</span>
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            )}

          </div>
        )}

        {/* ========================================================
            IMPACT PAGE LAYOUT (Metrics dashboard)
           ======================================================== */}
        {currentPage === 'impact' && (
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 space-y-8 animate-fadeIn">
            <div className="text-center sm:text-left space-y-2 max-w-xl">
              <span className="text-xs text-earth uppercase font-mono font-bold tracking-widest">{lang === 'fr' ? 'Bilans d’impact' : 'Audited Achievements'}</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest">{lang === 'fr' ? 'Transparence et Chiffres Clés' : 'Our Environmental Impact'}</h2>
              <p className="text-slate-600 text-sm hidden sm:block">
                {lang === 'fr'
                  ? 'Retrouvez nos bilans et graphiques détaillés de séquestration carbone et d’espèces fauniques protégées.'
                  : 'Independent verifiable carbon tracking ledgers.'}
              </p>
            </div>

            <ImpactDashboard lang={lang} />
          </div>
        )}

        {/* ========================================================
            MEDIA CENTER PAGE LAYOUT (Blogs, reports CMS)
           ======================================================== */}
        {currentPage === 'media' && (
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 space-y-8 animate-fadeIn">
            <div className="text-center sm:text-left space-y-2 max-w-xl">
              <span className="text-xs text-earth uppercase font-mono font-bold tracking-widest">{lang === 'fr' ? 'Communiqués et Publications' : 'Pressroom & PDFs'}</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest">{lang === 'fr' ? 'Médiathèque et Documents' : 'Our Media Center'}</h2>
              <p className="text-slate-600 text-sm hidden sm:block">
                {lang === 'fr'
                  ? 'Retrouvez nos actualités de terrain, communiqués officiels, études scientifiques et rapports d’impact.'
                  : 'Download official audit charts, circular PDFs, and wildlife footage logs.'}
              </p>
            </div>

            <MediaCenter lang={lang} />
          </div>
        )}

        {/* ========================================================
            GET INVOLVED PAGE LAYOUT (Careers, donate)
           ======================================================== */}
        {currentPage === 'involved' && (
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 space-y-8 animate-fadeIn">
            <div className="text-center sm:text-left space-y-2 max-w-xl">
              <span className="text-xs text-earth uppercase font-mono font-bold tracking-widest">{lang === 'fr' ? 'Agir avec l’ONG' : 'Take Action Now'}</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest">{lang === 'fr' ? 'Comment nous soutenir ?' : 'Get Involved with ARPE'}</h2>
              <p className="text-slate-600 text-sm hidden sm:block">
                {lang === 'fr'
                  ? 'Devenez acteur de la transition par le biais de dons d’impact défiscalisés, du volontariat ou des stages.'
                  : 'Support central African green ecosystems through donations, volunteering, or academic research internships.'}
              </p>
            </div>

            <GetInvolved lang={lang} />
          </div>
        )}

        {/* ========================================================
            CONTACT PAGE LAYOUT (Contacts and Yaoundé map)
           ======================================================== */}
        {currentPage === 'contact' && (
          <div className="max-w-7xl mx-auto px-6 md:px-8 py-12 space-y-8 animate-fadeIn">
            <div className="text-center sm:text-left space-y-2 max-w-xl">
              <span className="text-xs text-earth uppercase font-mono font-bold tracking-widest">{lang === 'fr' ? 'Échanges permanents' : 'Connect'}</span>
              <h2 className="font-display font-bold text-3xl sm:text-4xl text-forest">{lang === 'fr' ? 'Contactez nos Bureaux' : 'Contact Our Desks'}</h2>
              <p className="text-slate-600 text-sm hidden sm:block">
                {lang === 'fr'
                  ? 'Une interrogation sur nos pépinières ou nos accréditations de recherche ? Nos agents à Bastos Yaoundé vous répondent.'
                  : 'Connect with our headquarters in Cameroon to foster scientific or donor partnerships.'}
              </p>
            </div>

            <ContactForm lang={lang} />
          </div>
        )}

      </main>

      {/* 3. Floating Eko-ARPE AI assistant widget */}
      <EcoAssistant lang={lang} />

      {/* 4. Footer */}
      <Footer setCurrentPage={setCurrentPage} lang={lang} />

    </div>
  );
}
