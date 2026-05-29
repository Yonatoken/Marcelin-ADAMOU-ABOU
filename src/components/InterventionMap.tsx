/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { MapPin, ShieldAlert, FileText, CheckCircle, Target, ArrowRight } from 'lucide-react';
import { projectRegions } from '../data';
import { Language, ProjectRegion } from '../types';

interface InterventionMapProps {
  lang: Language;
}

export default function InterventionMap({ lang }: InterventionMapProps) {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('region-center');

  // Find currently selected region data
  const selectedRegion = projectRegions.find((r) => r.id === selectedRegionId) || projectRegions[0];

  return (
    <div className="bg-beige-dark/25 border border-beet-dark/20 rounded-3xl p-6 sm:p-8" id="intervention-map">
      <div className="text-center sm:text-left mb-8 space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-grass/10 border border-grass/30 text-grass rounded-full text-xs font-mono tracking-widest uppercase">
          <Target className="w-3.5 h-3.5" />
          {lang === 'fr' ? 'Zones de présence' : 'Field Operations'}
        </div>
        <h3 className="font-display font-bold text-2xl sm:text-3xl text-forest">
          {lang === 'fr' ? 'Cartographie de nos Interventions' : 'Interactive Map of Interventions'}
        </h3>
        <p className="text-slate-600 text-sm max-w-2xl">
          {lang === 'fr'
            ? 'Cliquez sur une région clé pour découvrir nos actions d’impact sur le terrain, de la savane du Nord aux denses forêts équatoriales.'
            : 'Click on our prime operational sectors to inspect active ecological modules, from Sahelian boundaries to equatorial deep canopies.'}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Map column (Left) */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative p-4 bg-white/70 border border-[#efe8df] rounded-2.5xl shadow-xs min-h-[380px]">
          {/* Legend */}
          <div className="absolute top-4 left-4 bg-[#0D2B24] text-white p-3 rounded-xl shadow-md text-[10px] space-y-1.5 z-10 font-mono border border-gold/20">
            <p className="font-bold border-b border-white/20 pb-1 text-gold uppercase">{lang === 'fr' ? 'Légende' : 'Capitals'}</p>
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-gold inline-block animate-ping" />
              <span>{lang === 'fr' ? 'Projet ARPE Actif' : 'Active ARPE Site'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-400 inline-block" />
              <span>{lang === 'fr' ? 'Bureaux Régionaux' : 'Hub Offices'}</span>
            </div>
          </div>

          {/* Styled SVG Vector Representation of Cameroon */}
          <svg
            viewBox="0 0 400 500"
            className="w-full max-w-[340px] h-auto drop-shadow-lg filter translate-x-2"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outline of Cameroon */}
            <g className="fill-[#e8ebd3] stroke-[#A2C3BA] stroke-width-2 transition-all">
              <path d="M 120 400 Q 110 420 100 450 T 80 470 L 150 490 L 220 480 Q 250 440 280 410 T 320 380 L 320 300 L 280 250 Q 240 220 220 180 T 190 140 L 200 90 Q 220 80 230 40 L 210 10 L 170 30 L 155 70 Q 140 100 135 150 T 150 200 Q 140 220 110 250 T 100 300 Q 90 350 120 400 Z" />
            </g>

            {/* Region 1: Center - Mpem & Djim */}
            <g
              onClick={() => setSelectedRegionId('region-center')}
              className="cursor-pointer group"
            >
              <circle
                cx={195}
                cy={280}
                r={selectedRegionId === 'region-center' ? 14 : 9}
                className={`fill-gold ${selectedRegionId === 'region-center' ? 'stroke-forest stroke-3' : 'stroke-white stroke-2 hover:fill-grass'} transition-all`}
              />
              <text x={215} y={284} className="font-sans font-bold text-[10px] fill-forest pointer-events-none">
                {lang === 'fr' ? 'Mpem-Djim' : 'Center Zone'}
              </text>
            </g>

            {/* Region 2: East - Lomié */}
            <g
              onClick={() => setSelectedRegionId('region-east')}
              className="cursor-pointer group"
            >
              <circle
                cx={260}
                cy={330}
                r={selectedRegionId === 'region-east' ? 14 : 9}
                className={`fill-gold ${selectedRegionId === 'region-east' ? 'stroke-forest stroke-3' : 'stroke-white stroke-2 hover:fill-grass'} transition-all`}
              />
              <text x={220} y={345} className="font-sans font-bold text-[10px] fill-forest pointer-events-none">
                {lang === 'fr' ? 'Est (Baka)' : 'East Sector'}
              </text>
            </g>

            {/* Region 3: Far North - Sahel */}
            <g
              onClick={() => setSelectedRegionId('region-far-north')}
              className="cursor-pointer group"
            >
              <circle
                cx={205}
                cy={50}
                r={selectedRegionId === 'region-far-north' ? 14 : 9}
                className={`fill-gold ${selectedRegionId === 'region-far-north' ? 'stroke-forest stroke-3' : 'stroke-white stroke-2 hover:fill-grass'} transition-all`}
              />
              <text x={140} y={54} className="font-sans font-bold text-[10px] fill-forest pointer-events-none">
                {lang === 'fr' ? 'Grand Nord' : 'Sahel Region'}
              </text>
            </g>

            {/* Region 4: Littoral/West - Douala */}
            <g
              onClick={() => setSelectedRegionId('region-littoral')}
              className="cursor-pointer group"
            >
              <circle
                cx={135}
                cy={320}
                r={selectedRegionId === 'region-littoral' ? 14 : 9}
                className={`fill-gold ${selectedRegionId === 'region-littoral' ? 'stroke-forest stroke-3' : 'stroke-white stroke-2 hover:fill-grass'} transition-all`}
              />
              <text x={70} y={324} className="font-sans font-bold text-[10px] fill-forest pointer-events-none">
                {lang === 'fr' ? 'Mangroves' : 'Littoral Area'}
              </text>
            </g>
          </svg>

          <p className="text-[11px] text-slate-400 text-center mt-3 font-mono">
            {lang === 'fr'
              ? '✦ Représentation vectorielle géographique interactive.'
              : '✦ Interactive geographical vector model.'}
          </p>
        </div>

        {/* Dashboard Details Column (Right) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {projectRegions.map((region) => (
              <button
                key={region.id}
                onClick={() => setSelectedRegionId(region.id)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-all cursor-pointer ${
                  selectedRegionId === region.id
                    ? 'bg-[#0D2B24] border-gold text-gold shadow-md'
                    : 'bg-white border-[#efe8df] text-slate-600 hover:bg-[#efe8df]/40'
                }`}
              >
                {region.name[lang].split(' ')[0]}
              </button>
            ))}
          </div>

          {/* Detailed Selected Card Content */}
          <div className="bg-[#0D2B24] text-white rounded-2.5xl p-6 border border-[#507E71]/35 shadow-xl space-y-4">
            <div className="flex items-center gap-3 border-b border-white/10 pb-3">
              <div className="p-2 bg-gold/15 rounded-xl text-gold border border-gold/40">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-emerald-400 font-mono tracking-widest uppercase">
                  {lang === 'fr' ? 'Région d’intervention' : 'Target Region'}
                </span>
                <h4 className="font-display font-bold text-lg text-white">
                  {selectedRegion.name[lang]}
                </h4>
              </div>
            </div>

            {/* Impact Metric Accent */}
            <div className="bg-grass/30 p-4 rounded-xl border border-grass/40 flex items-center justify-between">
              <div>
                <p className="text-slate-300 text-[10px] uppercase font-mono tracking-wider">
                  {lang === 'fr' ? 'Chiffre Clé d’impact' : 'Audited Field Impact'}
                </p>
                <p className="text-[#FCD116] font-display font-medium text-lg leading-tight mt-0.5">
                  {selectedRegion.impactCount}
                </p>
              </div>
              <CheckCircle className="w-7 h-7 text-emerald-400 opacity-80" />
            </div>

            {/* Objectives Bullet points list */}
            <div className="space-y-2.5">
              <span className="text-xs uppercase font-mono text-slate-400 block tracking-wider">
                {lang === 'fr' ? 'Actions menées sur place :' : 'Core Actions Implemented :'}
              </span>
              <ul className="space-y-2 text-xs text-[#D0E2DD]">
                {selectedRegion.mainActivities[lang].map((act, index) => (
                  <li key={index} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="text-gold mt-1 text-sm flex-shrink-0">✦</span>
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer advice */}
            <p className="text-[11px] text-slate-400 italic pt-2 border-t border-white/5">
              {lang === 'fr'
                ? '* Les données sont auditées trimestriellement sous contrôle du comité scientifique d’ARPE.'
                : '* Field data are audited quarterly under supervision of ARPE’s scientific board.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
