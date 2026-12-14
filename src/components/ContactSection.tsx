import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Languages, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SectionHeading } from './ui/SectionHeading';
import { TiltCard } from './ui/TiltCard';
import { MagneticButton } from './ui/MagneticButton';

export const ContactSection: React.FC = () => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopy = async (field: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleComposeMail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Visitor'}`
    );
    const mailBody = encodeURIComponent(
      `${message.trim()}\n\n— ${senderName.trim() || 'Sent via Alex Arputhanathan R Portfolio'}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 3500);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/4 bottom-0 h-96 w-96 rounded-full bg-blue-600/12 blur-[140px]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="09"
          eyebrow="Contact"
          title="Connect for Research & Academic Collaboration"
          subtitle="Open to academic faculty roles, thermal engineering research collaborations, consultancy, and scholarly exchange."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Contact Cards & Direct CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col gap-4"
          >
            {/* Email Card */}
            <TiltCard intensity={6} className="p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Email Address
                    </div>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate font-display text-base sm:text-lg font-semibold text-slate-100 hover:text-sky-300 transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('email', PROFILE.email)}
                  aria-label="Copy email address"
                  className="shrink-0 rounded-xl border border-white/10 bg-white/5 hover:border-sky-400/40 px-3 py-2 text-xs font-mono text-slate-300 hover:text-sky-200 transition-colors"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </TiltCard>

            {/* Phone Card */}
            <TiltCard intensity={6} className="p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Phone / Mobile
                    </div>
                    <a
                      href={PROFILE.phoneHref}
                      className="font-display text-base sm:text-lg font-semibold text-slate-100 hover:text-sky-300 transition-colors"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', PROFILE.phone)}
                  aria-label="Copy phone number"
                  className="shrink-0 rounded-xl border border-white/10 bg-white/5 hover:border-sky-400/40 px-3 py-2 text-xs font-mono text-slate-300 hover:text-sky-200 transition-colors"
                >
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </TiltCard>

            {/* Location & Languages Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <TiltCard intensity={6} className="p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Location
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-slate-100">
                      {PROFILE.location}
                    </div>
                  </div>
                </div>
              </TiltCard>

              <TiltCard intensity={6} className="p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                    <Languages className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Languages
                    </div>
                    <div className="mt-1 font-display text-base font-semibold text-slate-100">
                      {PROFILE.languages.join(' & ')}
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* Functional Action Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                variant="primary"
                ariaLabel="Email Alex Arputhanathan R"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.phoneHref}
                variant="secondary"
                ariaLabel="Call Alex Arputhanathan R"
              >
                <Phone className="h-4 w-4 text-sky-400" />
                <span>Call Me</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.resumeUrl}
                download="Alex_Arputhanathan_R_Resume.pdf"
                variant="ghost"
                ariaLabel="Download Original PDF Resume"
              >
                <Download className="h-4 w-4 text-sky-400" />
                <span>Resume PDF</span>
              </MagneticButton>
            </div>
          </motion.div>

          {/* Right Interactive Direct Mail Composer */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <form
              onSubmit={handleComposeMail}
              className="glass-panel rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between"
            >
              <div>
                <div className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-2">
                  Direct Dispatch
                </div>
                <h3 className="font-display text-2xl font-bold text-slate-100">
                  Send an Academic or Research Inquiry
                </h3>
                <p className="mt-2 text-sm text-slate-400">
                  Compose your message below to open your email client pre-addressed to{' '}
                  <span className="text-sky-300">{PROFILE.email}</span>.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block font-mono text-xs text-slate-300 mb-1.5">
                      Your Name / Affiliation
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Dr. / Prof. / Organization"
                      className="w-full rounded-xl bg-navy-950/80 border border-white/15 focus:border-sky-400/60 focus:outline-none px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block font-mono text-xs text-slate-300 mb-1.5">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Research Collaboration / Faculty Position / Inquiry"
                      className="w-full rounded-xl bg-navy-950/80 border border-white/15 focus:border-sky-400/60 focus:outline-none px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block font-mono text-xs text-slate-300 mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      placeholder="Write your message regarding research, teaching, or collaborations..."
                      className="w-full rounded-xl bg-navy-950/80 border border-white/15 focus:border-sky-400/60 focus:outline-none px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <MagneticButton type="submit" variant="primary" ariaLabel="Launch Email Composer">
                  <Send className="h-4 w-4" />
                  <span>Compose & Send Email</span>
                </MagneticButton>

                {sentNotice && (
                  <span className="font-mono text-xs text-emerald-400">
                    Opening your default email application...
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
