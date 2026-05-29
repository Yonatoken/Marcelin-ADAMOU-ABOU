/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Send, MapPin, Mail, Phone, MessageSquare, CheckCircle, HelpCircle } from 'lucide-react';
import { Language } from '../types';

interface ContactFormProps {
  lang: Language;
}

export default function ContactForm({ lang }: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('collaboration');
  const [message, setMessage] = useState('');
  const [ticketId, setTicketId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (data.success) {
        setTicketId(data.ticketId);
        setName('');
        setEmail('');
        setMessage('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="contact-form-component">
      {/* 1. Contact Form block (Left - 7 columns) */}
      <div className="lg:col-span-7 bg-white border border-[#efe8df] rounded-3xl p-6 sm:p-8 space-y-6 flex flex-col justify-between">
        <div className="space-y-2">
          <span className="text-[10px] text-earth font-mono tracking-widest uppercase block">
            {lang === 'fr' ? 'Écrivez-nous' : 'Send Message'}
          </span>
          <h3 className="font-display font-bold text-2xl text-forest">
            {lang === 'fr' ? 'Formulaire de Contact Sécurisé' : 'Direct Inquiry Terminal'}
          </h3>
          <p className="text-xs text-slate-500">
            {lang === 'fr'
              ? 'Pour les demandes scolaires, les partenariats gouvernementaux ou l’accréditation de nouveaux bailleurs.'
              : 'For educational inquiries, govermental partnerships, foundation clearances or donor relations.'}
          </p>
        </div>

        {ticketId ? (
          <div className="bg-green-50 border border-green-250 p-6 rounded-2xl text-center space-y-4 animate-scaleIn">
            <CheckCircle className="w-10 h-10 text-green-500 mx-auto" />
            <div className="space-y-1">
              <h4 className="font-bold text-forest text-sm sm:text-base">
                {lang === 'fr' ? 'Votre message a été transmis !' : 'Inquiry Received!'}
              </h4>
              <p className="text-[11px] text-slate-500 font-mono tracking-wider">
                {lang === 'fr' ? `NUMÉRO DE SUIVI : ${ticketId}` : `TICKET TRACKING CODE : ${ticketId}`}
              </p>
            </div>
            <p className="text-xs text-slate-650 max-w-sm mx-auto leading-relaxed">
              {lang === 'fr'
                ? 'Un accusé de réception officiel crypté a été transmis à votre adresse e-mail. Le bureau de Yaoundé Bastos vous recontactera sous 48 heures ouvrées.'
                : 'A formal secure receipt card was transmitted to your mailbox. Our Yaoundé Bastos department will review and contact you in 48 business hours.'}
            </p>
            <button
              onClick={() => setTicketId('')}
              className="px-5 py-2 bg-forest hover:bg-forest-medium text-gold font-bold text-xs rounded-xl cursor-pointer"
            >
              {lang === 'fr' ? 'Nouveau message' : 'New Inquiry'}
            </button>
          </div>
        ) : (
          <form onSubmit={handleContactSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-slate-400 block">{lang === 'fr' ? 'Votre Nom complet' : 'Full Name'}</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Dr. Abega"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-beige border border-beige-dark px-3 py-2.5 text-xs text-forest focus:outline-hidden rounded-xl"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-mono text-slate-400 block">{lang === 'fr' ? 'Votre adresse E-mail' : 'Email Address'}</label>
                <input
                  type="email"
                  required
                  placeholder="Ex: abega@mail.cm"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-beige border border-beige-dark px-3 py-2.5 text-xs text-forest focus:outline-hidden rounded-xl"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono text-slate-400 block">{lang === 'fr' ? 'Sujet du Message' : 'Subject Core'}</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full bg-beige border border-beige-dark px-3 py-2.5 text-xs text-forest focus:outline-hidden rounded-xl font-medium"
              >
                <option value="collaboration">{lang === 'fr' ? '🤝 Partenariat ou Convention de Recherche' : '🤝 Research partnership or Treaty'}</option>
                <option value="schools">{lang === 'fr' ? '🏫 Écoles Vertes et PlanetAR (Caravanes VR)' : '🏫 Green Schools & PlanetAR VR Caravan'}</option>
                <option value="press">{lang === 'fr' ? '📢 Relations Médias et Mécénat' : '📢 Media center / Press clearances'}</option>
                <option value="donation_info">{lang === 'fr' ? '💳 Informations fiscales de Donation' : '💳 Fiscal queries regarding tax deduction'}</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] uppercase font-mono text-slate-400 block">{lang === 'fr' ? 'Votre Message' : 'Inquiry Message'}</label>
              <textarea
                rows={4}
                required
                placeholder={lang === 'fr' ? 'Rédigez vos interrogations ou propositions...' : 'Type your details or proposals...'}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-beige border border-beige-dark px-3 py-2.5 text-xs text-forest focus:outline-hidden rounded-xl"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-grass hover:bg-forest text-white font-bold rounded-xl text-xs font-mono uppercase tracking-widest cursor-pointer transition-colors flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>{isSubmitting ? (lang === 'fr' ? 'Envoi...' : 'Sending...') : (lang === 'fr' ? 'Transmettre le Message' : 'Send Messages')}</span>
            </button>
          </form>
        )}
      </div>

      {/* 2. Map and Quick Link columns (Right - 5 columns) */}
      <div className="lg:col-span-5 bg-forest text-white border border-[#507E71]/30 rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-gold" />
            <h4 className="font-display font-bold text-sm tracking-widest uppercase text-gold">
              {lang === 'fr' ? 'Siège National Cameroun' : 'Cameroon Local Bureau'}
            </h4>
          </div>
          
          <div className="text-xs space-y-2.5 text-[#D0E2DD] leading-relaxed">
            <p><strong>ARPE NGO Secretariat</strong></p>
            <p>Bastos (derrière l’Ambassade de Chine), Yaoundé, Centre, Cameroun</p>
            <p>BP 16401 Yaoundé, Cameroun</p>
            <p>{lang === 'fr' ? 'Horaires : Lun - Ven • 08:30 - 16:30' : 'Hours: Mon - Fri • 08:30 AM - 16:30 PM'}</p>
          </div>
        </div>

        {/* WhatsApp Floating link simulator */}
        <div className="bg-[#1C3E36] p-4 rounded-xl border border-[#316E5D]/40 space-y-2.5">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-green-400 fill-current" />
            <span className="text-[10px] text-green-400 font-mono tracking-wider font-extrabold uppercase">
              {lang === 'fr' ? 'Service Instantané WhatsApp' : 'Live WhatsApp Inquiries'}
            </span>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            {lang === 'fr'
              ? 'Pour un échange immédiat avec nos éco-conseillers à Yaoundé Bastos, cliquez ci-dessous.'
              : 'Direct connection link to chat with ARPE agents based in Yaoundé Bastos.'}
          </p>
          <a
            href="https://wa.me/237674125590"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] hover:bg-[#20ba5a] text-white rounded-lg text-xs font-bold transition-all"
          >
            <span>WhatsApp (+237) 674 125 590</span>
          </a>
        </div>

        {/* Visual Map Backdrop */}
        <div className="h-[140px] w-full bg-[#1C2220] rounded-xl relative overflow-hidden border border-[#507E71]/20 flex flex-col justify-center items-center text-center p-4">
          {/* Subtle stylized vector pattern background */}
          <div className="absolute inset-x-0 h-0.5 bg-gold/15" />
          <div className="absolute inset-y-0 w-0.5 bg-gold/15" />
          <div className="absolute top-1/4 left-1/3 p-2 bg-[#316E5D] text-gold rounded-full border-2 border-white animate-bounce">
            <MapPin className="w-4 h-4 fill-current" />
          </div>
          <div className="relative space-y-1">
            <p className="text-[11px] text-white font-bold">Yaoundé Bastos</p>
            <p className="text-[9px] text-[#A2C3BA] font-mono">B.P. 16401 Yaoundé, Cameroun</p>
            <p className="text-[9px] text-slate-400 italic">Latitude 3.89&deg;, Longitude 11.51&deg;</p>
          </div>
        </div>
      </div>
    </div>
  );
}
