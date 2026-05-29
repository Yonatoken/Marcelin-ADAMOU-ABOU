/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Heart, Upload, HandHelping, Landmark, CheckCircle, Smartphone, HelpCircle, ArrowRight } from 'lucide-react';
import { Language } from '../types';

interface GetInvolvedProps {
  lang: Language;
}

export default function GetInvolved({ lang }: GetInvolvedProps) {
  const [activeTab, setActiveTab] = useState<'donate' | 'volunteer' | 'internship'>('donate');
  
  // Donation States
  const [selectedAmount, setSelectedAmount] = useState<number>(35);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [selectedProgram, setSelectedProgram] = useState<string>('pangolin');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [isSubmitDonation, setIsSubmitDonation] = useState(false);
  const [transactionCode, setTransactionCode] = useState('');
  const [donationResultMsg, setDonationResultMsg] = useState('');

  // Form states for Volunteering
  const [vName, setVName] = useState('');
  const [vEmail, setVEmail] = useState('');
  const [vSkills, setVSkills] = useState('');
  const [vSuccess, setVSuccess] = useState(false);

  // File Upload states for Internship (Drag and Drop as required by guidelines)
  const [dragActive, setDragActive] = useState(false);
  const [fileUploaded, setFileUploaded] = useState<File | null>(null);
  const [isApplyingIntern, setIsApplyingIntern] = useState(false);
  const [applySuccess, setApplySuccess] = useState(false);

  const donationAmounts = [15, 35, 75, 150];

  const currentAmount = customAmount !== '' ? Number(customAmount) : selectedAmount;

  // Render direct impact metric text matching amount and selected program
  const getImpactExplanation = () => {
    const euro = currentAmount || 0;
    if (selectedProgram === 'pangolin') {
      return lang === 'fr'
        ? `Avec ${euro} €, vous financez environ ${Math.ceil(euro / 15)} rations quotidiennes ou équipements pour les éco-gardes patrouillant le Parc National de Mpem-Djim, démantelant directement les collets métalliques.`
        : `With ${euro} €, you effectively finance ${Math.ceil(euro / 15)} daily field field rations or maps equipment for local rangers patrolling Mpem-Djim, directly removing poachers steel traps.`;
    } else if (selectedProgram === 'reforestation') {
      return lang === 'fr'
        ? `Votre don de ${euro} € permet de planter et d'assurer le suivi hydrogel biodégradable de ${Math.ceil(euro * 1.5)} jeunes arbres (Neem, Moringa) contre l'avance du désert dans l'Extrême-Nord du Cameroun.`
        : `Your gift of ${euro} € installs and guarantees native organic hydrogel follow-ups for ${Math.ceil(euro * 1.5)} Sahel seedlings (Neem, Moringa) resisting desert advances.`;
    } else if (selectedProgram === 'planetar') {
      return lang === 'fr'
        ? `Avec ${euro} €, vous soutenez l'expédition de guides éducatifs VR solaires à près de ${Math.ceil(euro / 5)} écoliers de quartiers vulnérables de Douala ou Yaoundé.`
        : `With ${euro} €, you sponsor solar-driven VR canopy educational tours for ${Math.ceil(euro / 5)} schools pupils inside urban Douala or Yaoundé districts.`;
    } else {
      return lang === 'fr'
        ? `Avec ${euro} €, vous soutenez la logistique et l'aide juridique d'ARPE pour les minorités autochtones Baka luttant contre l'exploitation forestière abusive.`
        : `With ${euro} €, you assist ARPE logistics and legal assistance representations for forest indigenous Baka peoples resisting abusive timber logging.`;
    }
  };

  const handleDonationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!vEmail && !donorEmail) return;
    setIsSubmitDonation(true);
    try {
      const res = await fetch('/api/donate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: currentAmount,
          programId: selectedProgram,
          donorName: donorName || 'Anonyme',
          email: donorEmail,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setTransactionCode(data.transactionId);
        setDonationResultMsg(data.receiptMsg);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFileUploaded(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileUploaded(e.target.files[0]);
    }
  };

  const handleVolunteerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setVSuccess(true);
    setVName('');
    setVEmail('');
    setVSkills('');
  };

  const handleInternSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsApplyingIntern(true);
    // Simulate API work
    setTimeout(() => {
      setApplySuccess(true);
      setIsApplyingIntern(false);
      setFileUploaded(null);
    }, 1500);
  };

  return (
    <div className="space-y-8" id="get-involved-section">
      {/* Upper toggle tabs */}
      <div className="flex border-b border-[#efe8df]">
        <button
          onClick={() => setActiveTab('donate')}
          className={`flex-1 py-4 text-center text-sm font-bold font-display transition-all cursor-pointer border-b-2 flex items-center justify-center gap-2 ${
            activeTab === 'donate' ? 'border-gold text-forest bg-beige/40' : 'border-transparent text-slate-500 hover:text-forest'
          }`}
        >
          <Heart className="w-4 h-4 fill-current text-gold" />
          <span>{lang === 'fr' ? 'Faire un Don d’Impact' : 'Emergency Giving'}</span>
        </button>
        <button
          onClick={() => setActiveTab('volunteer')}
          className={`flex-1 py-4 text-center text-sm font-bold font-display transition-all cursor-pointer border-b-2 flex items-center justify-center gap-2 ${
            activeTab === 'volunteer' ? 'border-gold text-forest bg-beige/40' : 'border-transparent text-slate-500 hover:text-forest'
          }`}
        >
          <HandHelping className="w-4 h-4 text-[#8C6239]" />
          <span>{lang === 'fr' ? 'Devenir Volontaire' : 'Become Volunteer'}</span>
        </button>
        <button
          onClick={() => setActiveTab('internship')}
          className={`flex-1 py-4 text-center text-sm font-bold font-display transition-all cursor-pointer border-b-2 flex items-center justify-center gap-2 ${
            activeTab === 'internship' ? 'border-gold text-forest bg-beige/40' : 'border-transparent text-slate-500 hover:text-forest'
          }`}
        >
          <Upload className="w-4 h-4 text-grass" />
          <span>{lang === 'fr' ? 'Postuler : Stages' : 'Internship Bureau'}</span>
        </button>
      </div>

      {/* Dynamic contents card */}
      <div className="bg-white border border-[#efe8df] rounded-3xl p-6 sm:p-10 shadow-xs">
        {/* Tab 1: Donation Platform */}
        {activeTab === 'donate' && (
          <div className="space-y-8">
            {!transactionCode ? (
              <form onSubmit={handleDonationSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Inputs block (Left) */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Select target Program */}
                  <div className="space-y-2">
                    <label className="text-xs uppercase font-mono text-slate-400 font-bold block">
                      {lang === 'fr' ? '1. Sélectionnez un programme d’impact ' : '1. Select Dedicated Program'}
                    </label>
                    <select
                      value={selectedProgram}
                      onChange={(e) => setSelectedProgram(e.target.value)}
                      className="w-full bg-beige border border-beige-dark/75 rounded-xl px-4 py-3 text-sm text-forest font-semibold focus:ring-1 focus:ring-gold focus:outline-hidden"
                    >
                      <option value="pangolin">{lang === 'fr' ? '🐼 Sauvegarde du Pangolin Géant (Mpem-Djim)' : '🐼 Giant Pangolin Protection (Mpem-Djim)'}</option>
                      <option value="reforestation">{lang === 'fr' ? '🌱 Reforestation Sahélienne (Barrière verte sainte)' : '🌱 Sahel Reforestation & Windbreaks'}</option>
                      <option value="planetar">{lang === 'fr' ? '💻 PlanetAR : Kits Virtuels dans les Écoles' : '💻 PlanetAR School Virtual Reality'}</option>
                      <option value="baka">{lang === 'fr' ? '🏹 Gouvernance Forestière des minorités Baka' : '🏹 Baka Indigenous Sovereignty'}</option>
                    </select>
                  </div>

                  {/* Predefined Amounts Selection */}
                  <div className="space-y-2.5">
                    <label className="text-xs uppercase font-mono text-slate-400 font-bold block">
                      {lang === 'fr' ? '2. Quel montant souhaitez-vous donner ?' : '2. Select Gift Amount'}
                    </label>
                    <div className="grid grid-cols-4 gap-2.5">
                      {donationAmounts.map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          onClick={() => {
                            setSelectedAmount(amt);
                            setCustomAmount('');
                          }}
                          className={`py-3 text-center rounded-xl font-mono text-xs sm:text-sm font-extrabold border transition-all cursor-pointer ${
                            selectedAmount === amt && customAmount === ''
                              ? 'bg-[#0D2B24] border-gold text-gold shadow-md'
                              : 'bg-beige border-[#EFE8DF] text-slate-650 hover:bg-[#EFE8DF]'
                          }`}
                        >
                          {amt} €
                        </button>
                      ))}
                    </div>

                    {/* Custom Amount form */}
                    <div className="flex bg-beige border border-beige-dark/75 rounded-xl overflow-hidden px-4 items-center mt-3">
                      <span className="text-xs font-mono font-bold text-slate-400 uppercase mr-3">
                        {lang === 'fr' ? 'Montant Libre : ' : 'Custom Value :'}
                      </span>
                      <input
                        type="number"
                        min="5"
                        placeholder="Ex: 50"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(0);
                        }}
                        className="bg-transparent flex-grow py-3 text-sm text-forest font-bold focus:outline-hidden"
                      />
                      <span className="text-xs font-mono font-bold text-forest">€</span>
                    </div>
                  </div>

                  {/* Donor Info */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-mono block uppercase">{lang === 'fr' ? 'Nom complet' : 'Full Name'}</label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Jean Cameroun"
                        value={donorName}
                        onChange={(e) => setDonorName(e.target.value)}
                        className="w-full bg-beige border border-beige-dark px-3 py-2.5 text-xs rounded-xl text-forest font-medium focus:outline-hidden"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-mono block uppercase">{lang === 'fr' ? 'Adresse E-mail' : 'Email Address'}</label>
                      <input
                        type="email"
                        required
                        placeholder="Ex: jean@mail.com"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        className="w-full bg-beige border border-beige-dark px-3 py-2.5 text-xs rounded-xl text-forest font-medium focus:outline-hidden"
                      />
                    </div>
                  </div>

                  {/* Form Trigger CTA */}
                  <button
                    type="submit"
                    disabled={isSubmitDonation}
                    className="w-full py-4 text-center bg-[#D4AF37] hover:bg-[#F2C335] text-[#0D2B24] font-bold rounded-xl font-display text-sm cursor-pointer dark-glow transition-all"
                  >
                    {isSubmitDonation 
                      ? (lang === 'fr' ? 'Validation cryptée...' : 'Securing gateway...') 
                      : (lang === 'fr' ? 'Valider le Don d’Impact' : 'Authorize Impact Gift')}
                  </button>
                </div>

                {/* Simulated Impact Display (Right) */}
                <div className="lg:col-span-5 bg-beige p-6 sm:p-8 rounded-2.5xl border border-[#efe8df] space-y-4">
                  <div className="flex items-center gap-2 text-earth">
                    <Smartphone className="w-5 h-5" />
                    <h4 className="font-display font-bold text-sm tracking-widest uppercase">
                      {lang === 'fr' ? 'Évaluation Directe d’Impact' : 'Direct Impact Translation'}
                    </h4>
                  </div>
                  
                  {/* Detailed paragraph */}
                  <p className="text-xs text-slate-650 leading-relaxed font-sans bg-white p-4 rounded-xl border border-beige-dark/60">
                    {getImpactExplanation()}
                  </p>

                  <div className="space-y-3 pt-3 border-t border-[#efe8df] text-[11px] text-slate-500">
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">✓</span>
                      <span>{lang === 'fr' ? 'Certificat de déduction fiscale envoyé par e-mail (Exonération UE / Cameroun de 66%).' : '66% Tax-deduction certificates sent automatically by mail.'}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-green-500 font-bold">✓</span>
                      <span>{lang === 'fr' ? 'Rapports d\'avancement du projet sélectionné envoyés chaque trimestre.' : 'Quarterly project progression letters sent for transparency audits.'}</span>
                    </div>
                  </div>
                </div>
              </form>
            ) : (
              /* Success Receipt display block (Fundraising Oriented Storytelling!) */
              <div className="text-center py-8 space-y-6 max-w-xl mx-auto animate-scaleIn">
                <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto border-2 border-green-200">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-2xl text-forest">
                    {lang === 'fr' ? 'Merci infiniment pour votre don !' : 'Thank you for your generous gift!'}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono tracking-wider">
                    {lang === 'fr' ? `CODE DE TRANSACTION : ${transactionCode}` : `TXN CODE : ${transactionCode}`}
                  </p>
                </div>
                <div className="bg-beige p-5 rounded-2.5xl border border-[#efe8df] text-xs text-slate-650 leading-relaxed text-left">
                  {donationResultMsg}
                </div>
                <button
                  onClick={() => {
                    setTransactionCode('');
                    setIsSubmitDonation(false);
                    setDonorName('');
                    setDonorEmail('');
                  }}
                  className="px-6 py-2.5 bg-forest hover:bg-forest-medium text-gold font-bold text-xs rounded-xl cursor-pointer"
                >
                  {lang === 'fr' ? 'Faire un autre don' : 'Make Another Gift'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Volunteering Bureau */}
        {activeTab === 'volunteer' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="space-y-2 text-center">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-forest">
                {lang === 'fr' ? 'Rejoignez la ligne de front écocitoyenne' : 'Join Our Field Rangers'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                {lang === 'fr'
                  ? 'Que ce soit pour les patrouilles à Mpem-Djim, l’aide logistique à Bastos or the Sahel schools, ARPE accueille toutes les forces volontaires.'
                  : 'Whether local scout patrols in central reserves or digital coaching in Douala, ARPE welcomes structural helpers.'}
              </p>
            </div>

            {vSuccess ? (
              <div className="bg-green-50 border border-green-250 p-5 rounded-2.5xl text-center space-y-3">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto" />
                <h4 className="font-bold text-forest text-sm">
                  {lang === 'fr' ? 'Candidature enregistrée !' : 'Application Saved!'}
                </h4>
                <p className="text-xs text-slate-600">
                  {lang === 'fr'
                    ? 'Notre coordonnateur local à Bastos (Yaoundé) étudiera vos dates de disponibilité sous 7 jours.'
                    : 'Our team in Bastos will review available timetables and retrieve contacts within 7 days.'}
                </p>
                <button onClick={() => setVSuccess(false)} className="text-xs font-bold text-grass hover:underline mt-2">
                  {lang === 'fr' ? 'Réessayer' : 'New form'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleVolunteerSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono block">{lang === 'fr' ? 'Prénom & Nom' : 'First & Last name'}</label>
                    <input
                      type="text"
                      required
                      value={vName}
                      onChange={(e) => setVName(e.target.value)}
                      placeholder="Ex: Marceline Abena"
                      className="w-full bg-beige border border-beige-dark px-3 py-2 text-xs rounded-lg text-forest focus:outline-hidden"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono block">{lang === 'fr' ? 'E-mail de contact' : 'Contact E-mail'}</label>
                    <input
                      type="email"
                      required
                      value={vEmail}
                      onChange={(e) => setVEmail(e.target.value)}
                      placeholder="Ex: abena@mail.cm"
                      className="w-full bg-beige border border-beige-dark px-3 py-2 text-xs rounded-lg text-forest focus:outline-hidden"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono block">{lang === 'fr' ? 'Décrivez vos compétences et motivations écologiques' : 'Skills / Climate inspirations'}</label>
                  <textarea
                    rows={4}
                    required
                    value={vSkills}
                    onChange={(e) => setVSkills(e.target.value)}
                    placeholder={lang === 'fr' ? 'Ex: Étudiant en biologie, disponible 2 mois pour des patrouilles de protection de faune...' : 'Example: Environmental student, eager to assist camera trapping grids...'}
                    className="w-full bg-beige border border-beige-dark px-3 py-2 text-xs rounded-lg text-forest focus:outline-hidden"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-grass hover:bg-forest text-white font-bold rounded-lg text-xs tracking-wider uppercase font-mono cursor-pointer transition-colors"
                >
                  {lang === 'fr' ? 'Soumettre ma candidature' : 'Submit Volunteer Form'}
                </button>
              </form>
            )}
          </div>
        )}

        {/* Tab 3: Internship Bureau with Manual + Drag-and-Drop file uploader */}
        {activeTab === 'internship' && (
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="space-y-2 text-center flex flex-col items-center">
              <h3 className="font-display font-bold text-xl sm:text-2xl text-forest">
                {lang === 'fr' ? 'Stages Professionnels Académiques d’ONG' : 'NGO Academic Internships & Careers'}
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed max-w-lg">
                {lang === 'fr'
                  ? 'ARPE recrute des stagiaires en sciences environnementales, communication sociale, développement communautaire, et ingénierie informatique pour l’Écologie Numérique.'
                  : 'We recruit interns in environmental physics, communication science, agronomy, and coding. Join our central digital ecological desk.'}
              </p>
            </div>

            {applySuccess ? (
              <div className="bg-green-50 border border-green-250 p-5 rounded-2.5xl text-center space-y-3">
                <CheckCircle className="w-8 h-8 text-green-500 mx-auto" />
                <h4 className="font-bold text-forest text-sm">
                  {lang === 'fr' ? 'CV & Candidature Reçus avec succès !' : 'Application Dossier Received!'}
                </h4>
                <p className="text-xs text-slate-600">
                  {lang === 'fr'
                    ? 'Un e-mail de confirmation d’expédition de dossier a été généré.'
                    : 'A structural receipt tracking code was dispatched to your mail.'}
                </p>
                <button onClick={() => setApplySuccess(false)} className="text-xs font-bold text-grass hover:underline mt-2">
                  {lang === 'fr' ? 'Nouvelle demande' : 'Apply again'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleInternSubmit} className="space-y-4">
                {/* Drag and Drop File Input Area */}
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono block">
                    {lang === 'fr' ? 'Déposez votre CV / Lettre de Motivation' : 'Upload CV / Resume'}
                  </label>
                  
                  {/* Outer drag container */}
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-8 text-center transition-all relative ${
                      dragActive ? 'border-gold bg-[#fcfaeb]' : 'border-[#efe8df] bg-beige'
                    }`}
                  >
                    <input
                      type="file"
                      id="file-upload-intern"
                      required
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    
                    <div className="space-y-3 pointer-events-none">
                      <div className="w-12 h-12 bg-[#efe8df]/60 text-slate-500 rounded-full flex items-center justify-center mx-auto">
                        <Upload className="w-6 h-6" />
                      </div>
                      
                      {fileUploaded ? (
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-forest truncate max-w-[280px] mx-auto">
                            {fileUploaded.name}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {Math.ceil(fileUploaded.size / 1024)} KB
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <p className="text-xs text-slate-650 font-semibold">
                            {lang === 'fr' 
                              ? 'Glissez et déposez votre fichier ici, ou cliquez pour parcourir' 
                              : 'Drag & Drop your file here, or click to browse'}
                          </p>
                          <p className="text-[10px] text-slate-450">
                            Supporte PDF, Word jusqu’à 10 Mo
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono block">{lang === 'fr' ? 'E-mail académique' : 'Academic Email'}</label>
                    <input type="email" required placeholder="m.nkoum@univ.cm" className="w-full bg-beige border border-beige-dark px-3 py-2 text-xs rounded-lg text-forest focus:outline-hidden" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-slate-400 font-mono block">{lang === 'fr' ? 'Spécialisation' : 'Academic Domain'}</label>
                    <input type="text" required placeholder="Ex: Bioscience ou Agroforesterie" className="w-full bg-beige border border-beige-dark px-3 py-2 text-xs rounded-lg text-forest focus:outline-hidden" />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isApplyingIntern}
                  className="w-full py-3 bg-grass hover:bg-forest text-white font-bold rounded-lg text-xs tracking-wider uppercase font-mono cursor-pointer transition-colors"
                >
                  {isApplyingIntern 
                    ? (lang === 'fr' ? 'Téléversement en cours...' : 'Saving file logs...') 
                    : (lang === 'fr' ? 'Soumettre mon Curriculum' : 'Submit Academic File')}
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
