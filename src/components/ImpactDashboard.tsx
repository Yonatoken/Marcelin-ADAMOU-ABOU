/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { TreePine, ShieldAlert, GraduationCap, Users, Sparkles, Sprout, Flame } from 'lucide-react';
import { statCards } from '../data';
import { Language } from '../types';

interface ImpactProps {
  lang: Language;
}

export default function ImpactDashboard({ lang }: ImpactProps) {
  const [activeSdg, setActiveSdg] = useState<number | null>(15);

  const icons: { [key: string]: any } = {
    TreePine: TreePine,
    ShieldAlert: ShieldAlert,
    Users: Users,
    GraduationCap: GraduationCap,
  };

  const arpeSdgs = [
    {
      id: 4,
      name: { fr: 'Éducation de Qualité', en: 'Quality Education' },
      color: 'bg-[#C71B2F]',
      badge: 'SDG 4',
      arpeAction: {
        fr: 'PlanetAR déploie des casques de réalité virtuelle solaires pour éduquer les écoliers camerounais de la canopée profonde.',
        en: 'PlanetAR deploys solar-powered VR headsets to educate urban students about Cameroon’s rich equatorial canopy.'
      }
    },
    {
      id: 5,
      name: { fr: 'Égalité entre les Sexes', en: 'Gender Equality' },
      color: 'bg-[#FF3A21]',
      badge: 'SDG 5',
      arpeAction: {
        fr: 'Intégration d’un quota obligatoire de femmes rurales et autochtones Baka dans les commissions de gestion foncière.',
        en: 'Mandatory quota integrations for indigenous Baka women inside community lands and farming boards.'
      }
    },
    {
      id: 8,
      name: { fr: 'Travail Décence & Croissance', en: 'Decent Work' },
      color: 'bg-[#A21942]',
      badge: 'SDG 8',
      arpeAction: {
        fr: 'Reconversion des braconniers sylvicoles en écoguides salariés et création de coopératives de Moringa de commerce équitable.',
        en: 'Retraining poachers into salaried wildlife eco-rangers and funding fair-trade Moringa cooperatives.'
      }
    },
    {
      id: 13,
      name: { fr: 'Action pour le Climat', en: 'Climate Action' },
      color: 'bg-[#3F7E44]',
      badge: 'SDG 13',
      arpeAction: {
        fr: 'Séquestration de carbone mesurable via la plantation d’une barrière d’Acacias et de Neem contre l’avancée du Sahara.',
        en: 'Measurable green carbon sequestration via a green wall of Acacia and Neem to retard Sahara advances.'
      }
    },
    {
      id: 15,
      name: { fr: 'Vie Terrestre', en: 'Life on Land' },
      color: 'bg-[#56C02B]',
      badge: 'SDG 15',
      arpeAction: {
        fr: 'Protection intégrale du pangolin géant contre le trafic illégal de faune dans l’écotone forestier au centre du pays.',
        en: 'Comprehensive giant pangolin safeguards against logging and bushmeat trade in central ecotone reserves.'
      }
    },
    {
      id: 17,
      name: { fr: 'Partenariats pour les Objectifs', en: 'Partnerships' },
      color: 'bg-[#19486A]',
      badge: 'SDG 17',
      arpeAction: {
        fr: 'Coopération stratégique permanente avec ONU ECOSOC, UNFCCC, UICN, et MINEPDED.',
        en: 'Active alignments with UN ECOSOC, UNFCCC, UNEP, IUCN, and Cameroon governances.'
      }
    }
  ];

  return (
    <div className="space-y-12">
      {/* 1. Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
        {statCards.map((stat) => {
          const IconComp = icons[stat.iconName] || Sprout;
          return (
            <div
              key={stat.id}
              className="bg-white border border-[#efe8df] rounded-2.5xl p-6 shadow-xs hover:shadow-lg transition-all duration-300 relative overflow-hidden group"
            >
              {/* Gold/emerald decorative blur */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-2xl group-hover:bg-gold/10 transition-colors" />
              
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-forest/5 text-forest rounded-2xl group-hover:bg-forest group-hover:text-gold transition-colors duration-300">
                  <IconComp className="w-5.5 h-5.5" />
                </div>
                <span className="font-mono text-xs text-slate-400 font-bold tracking-widest">{stat.value.includes('+') ? 'CUMUL' : 'AUDIT'}</span>
              </div>
              <h4 className="font-display font-bold text-3xl text-forest tracking-tight mb-1">
                {stat.value}
              </h4>
              <p className="font-display font-medium text-xs text-earth uppercase tracking-wider mb-2">
                {stat.label[lang]}
              </p>
              <p className="text-slate-500 text-[11px] leading-relaxed">
                {stat.description[lang]}
              </p>
            </div>
          );
        })}
      </div>

      {/* 2. Visual Environmental Indicators and Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Carbon Sequestration and Survival Rates */}
        <div className="lg:col-span-7 bg-[#0D2B24] text-white rounded-3xl p-6 sm:p-8 border border-[#507E71]/25 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sprout className="w-4 h-4 text-gold" />
              <span className="text-[10px] text-emerald-400 font-mono tracking-widest uppercase">{lang === 'fr' ? 'Mesures vérifiées' : 'Carbon Metrics & Audits'}</span>
            </div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
              {lang === 'fr' ? 'Séquestration Carbone & Survie Sylvicole' : 'Validated CO2 Offset & Seed survival'}
            </h3>
            <p className="text-xs text-[#A2C3BA] leading-relaxed">
              {lang === 'fr'
                ? 'Nos programmes de reboisement dans le bassin du Congo et l’Extrême-Nord utilisent des techniques d’hydrogels organiques préservant l’eau locale.'
                : 'Our forestation networks inside Congo rainforest buffers and northern Sahel boundaries utilise bio-hydrogels to assure stellar survival rates.'}
            </p>
          </div>

          {/* Svg custom chart visualizing annual targets against achieved carbon sequestration in metric tons */}
          <div className="my-6 space-y-4">
            <div className="h-[180px] w-full flex items-end justify-between font-mono text-[9px] text-[#A2C3BA] border-b border-white/10 pb-2 relative">
              {/* Baseline markers */}
              <div className="absolute left-0 right-0 top-0 border-t border-white/5" />
              <div className="absolute left-0 right-0 top-1/2 border-t border-white/5" />
              
              {/* Bar 1 */}
              <div className="flex flex-col items-center gap-2 flex-1">
                <span className="text-gold font-bold">2.4K T</span>
                <div className="w-8 sm:w-12 bg-[#507E71]/40 rounded-t h-[40px] transition-all" />
                <span className="text-[9px] text-slate-400">2023</span>
              </div>
              {/* Bar 2 */}
              <div className="flex flex-col items-center gap-2 flex-1">
                <span className="text-gold font-bold">7.1K T</span>
                <div className="w-8 sm:w-12 bg-[#507E71]/60 rounded-t h-[80px] transition-all" />
                <span className="text-[9px] text-slate-400">2024</span>
              </div>
              {/* Bar 3 */}
              <div className="flex flex-col items-center gap-2 flex-1">
                <span className="text-gold font-bold">15.4K T</span>
                <div className="w-8 sm:w-12 bg-grass rounded-t h-[140px] border border-gold/40 transition-all shadow-lg" />
                <span className="text-[9px] text-white font-semibold">2025</span>
              </div>
            </div>
            <div className="flex items-center justify-around text-xs text-[#D0E2DD] py-1">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 bg-grass rounded-xs" />
                <span>{lang === 'fr' ? 'CO2 Équivalent capturé (Tonnes)' : 'Equivalent sequestered CO2 (Tons)'}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 bg-gold/25 border border-gold rounded-xs" />
                <span>{lang === 'fr' ? 'Taux de survie moyen : 85%' : 'Average survival rate: 85%'}</span>
              </div>
            </div>
          </div>

          <p className="text-[10px] text-slate-450 italic leading-snug">
            {lang === 'fr'
              ? '✦ Ces valeurs carbone sont calculées sur la base d’équivalence d’absorption annuelle du Moringa oleifera et de l’Acacia senegal à l’âge adulte.'
              : '✦ Carbon equivalents computed on maturity metrics of Sahelian Moringa oleifera and Acacia senegal species.'}
          </p>
        </div>

        {/* SDGs Interactive section (Right) */}
        <div className="lg:col-span-5 bg-white border border-[#efe8df] rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
          <div className="space-y-2">
            <span className="text-[10px] text-earth font-mono tracking-widest uppercase block mb-1">
              {lang === 'fr' ? 'Alignement ONU' : 'United Nations Accordance'}
            </span>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-forest">
              {lang === 'fr' ? 'Alignement avec les ODD' : 'Impact Alignment with SDGs'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              {lang === 'fr'
                ? 'Nos programmes s’inscrivent rigoureusement dans les indicateurs des Objectifs de Développement Durable (ODD) des Nations Unies.'
                : 'ARPE projects are meticulously evaluated against United Nations Sustainable Development Goals (SDGs).'}
            </p>
          </div>

          {/* Visual SDGS Grid block */}
          <div className="grid grid-cols-3 gap-3 my-5">
            {arpeSdgs.map((sdg) => (
              <button
                key={sdg.id}
                onClick={() => setActiveSdg(sdg.id)}
                className={`relative p-3.5 rounded-xl text-white font-display font-extrabold text-left h-20 transition-all cursor-pointer flex flex-col justify-between ${sdg.color} ${
                  activeSdg === sdg.id ? 'ring-4 ring-offset-2 ring-forest scale-102' : 'hover:scale-102 opacity-80'
                }`}
              >
                <span className="text-lg leading-none">{sdg.id}</span>
                <span className="text-[9px] tracking-tight leading-tight leading-none uppercase select-none">{sdg.name[lang].slice(0, 15)}...</span>
              </button>
            ))}
          </div>

          {/* Active SDG details display */}
          <div className="bg-beige-dark/45 p-4 rounded-xl border border-beige-dark">
            {activeSdg !== null ? (
              (() => {
                const item = arpeSdgs.find((s) => s.id === activeSdg);
                if (!item) return null;
                return (
                  <div className="space-y-1.5 animate-fadeIn">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-widest text-[#8C6239] font-bold">
                        {item.badge}
                      </span>
                      <h4 className="text-xs font-bold text-forest uppercase">{item.name[lang]}</h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {item.arpeAction[lang]}
                    </p>
                  </div>
                );
              })()
            ) : (
              <p className="text-xs text-center text-slate-500 py-3">
                {lang === 'fr' ? 'Cliquez sur un ODD ci-dessus pour lire nos réalisations.' : 'Click any SDG tile above to see details on our work.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
