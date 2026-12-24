import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Mail, Send, ShieldCheck } from 'lucide-react';
import { usePageMeta } from '../hooks/useCmsData';
import { useToast } from '../contexts/ToastContext';
import { submitContactMessage } from '../lib/cmsService';
import { INQUIRY_TYPES, type InquiryType } from '../types/cms';

export const ContactPage: React.FC = () => {
  const location = useLocation();
  const routeState = (location.state || {}) as { inquiryType?: InquiryType; subject?: string };
  const { showToast } = useToast();

  usePageMeta(
    'Contact — DWP Solutions',
    'Submit a general inquiry, project inquiry, business collaboration, technology consultation, or application development request to DWP Solutions.'
  );

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>(
    routeState.inquiryType && INQUIRY_TYPES.includes(routeState.inquiryType)
      ? routeState.inquiryType
      : 'Project Inquiry'
  );
  const [message, setMessage] = useState(
    routeState.subject ? `Regarding: ${routeState.subject}\n\n` : ''
  );
  const [submitting, setSubmitting] = useState(false);
  const [receiptId, setReceiptId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please include at least 10 characters describing your inquiry.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitContactMessage({
        fullName,
        email,
        company,
        inquiryType,
        message,
      });
      setReceiptId(id);
      setFullName('');
      setEmail('');
      setCompany('');
      setMessage('');
      showToast('Inquiry received and stored securely.', 'success');
    } catch {
      setErrorMsg(
        'Could not submit your inquiry right now. Please check your connection and try again.'
      );
      showToast('Submission failed. Please retry.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="panel-enter max-w-5xl w-full mx-auto px-4 md:px-6 py-12 flex flex-col gap-10">
      <div className="flex flex-col gap-2 border-b border-dark-outline-variant pb-6">
        <span className="font-mono text-xs text-info dark:text-cyan-accent">Contact</span>
        <h1 className="font-headline text-2xl md:text-3xl font-bold text-dark-on-surface">
          Start a Conversation with DWP Solutions
        </h1>
        <p className="text-sm text-dark-on-surface-variant max-w-2xl">
          Share your business process challenge, integration concept, or application development
          inquiry. Messages are stored securely for founder review.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 md:p-8">
          {receiptId ? (
            <div className="flex flex-col items-start gap-4 py-4">
              <span className="w-12 h-12 rounded-xl bg-success/15 border border-success/30 text-success dark:text-emerald-300 flex items-center justify-center">
                <CheckCircle2 className="w-6 h-6" />
              </span>
              <h2 className="font-headline text-xl font-bold text-dark-on-surface">
                Inquiry Submitted Successfully
              </h2>
              <p className="text-sm text-dark-on-surface-variant leading-relaxed">
                Thank you for reaching out. Your message has been securely logged for review by Dwi
                Prastanto at DWP Solutions.
              </p>
              <div className="font-mono text-xs bg-dark-surface-container border border-dark-outline-variant rounded-lg px-3 py-2 text-dark-on-surface">
                Reference ID: {receiptId}
              </div>
              <button
                type="button"
                onClick={() => setReceiptId(null)}
                className="mt-2 px-5 py-2.5 rounded-full bg-cyan-accent text-deep-navy font-semibold text-sm cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
              {errorMsg && (
                <div
                  role="alert"
                  className="text-sm text-error dark:text-rose-300 bg-error/10 border border-error/30 rounded-lg px-4 py-3"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-dark-on-surface">Full Name *</span>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="h-11 px-3.5 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-dark-on-surface"
                  />
                </label>
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-dark-on-surface">Email Address *</span>
                  <input
                    type="email"
                    required
                    maxLength={180}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-11 px-3.5 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-dark-on-surface"
                  />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-dark-on-surface">
                    Organization <span className="text-dark-outline">(optional)</span>
                  </span>
                  <input
                    type="text"
                    maxLength={140}
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Company or team"
                    className="h-11 px-3.5 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-dark-on-surface"
                  />
                </label>
                <label className="flex flex-col gap-1.5 text-sm">
                  <span className="font-medium text-dark-on-surface">Inquiry Type *</span>
                  <select
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value as InquiryType)}
                    className="h-11 px-3.5 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-dark-on-surface"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-1.5 text-sm">
                <span className="font-medium text-dark-on-surface">Message *</span>
                <textarea
                  required
                  rows={6}
                  maxLength={4000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your operational context, system scope, or questions..."
                  className="p-3.5 rounded-lg bg-dark-section border border-dark-outline-variant focus:border-cyan-accent focus:outline-none text-dark-on-surface resize-y"
                />
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-cyan-accent text-deep-navy hover:bg-electric-blue hover:text-white disabled:opacity-60 font-semibold text-sm transition-colors cursor-pointer w-full sm:w-fit"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Submitting...' : 'Submit Inquiry'}</span>
              </button>
            </form>
          )}
        </div>

        <aside className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-3">
            <div className="flex items-center gap-2.5 text-info dark:text-cyan-accent">
              <Mail className="w-5 h-5" />
              <h2 className="font-headline text-base font-bold text-dark-on-surface">
                Inquiry Categories
              </h2>
            </div>
            <ul className="flex flex-col gap-2 text-sm text-dark-on-surface-variant">
              {INQUIRY_TYPES.map((type) => (
                <li key={type} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-accent shrink-0" />
                  <span>{type}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 flex flex-col gap-2.5">
            <div className="flex items-center gap-2.5 text-info dark:text-cyan-accent">
              <ShieldCheck className="w-5 h-5" />
              <h2 className="font-headline text-base font-bold text-dark-on-surface">
                Privacy &amp; Security
              </h2>
            </div>
            <p className="text-sm text-dark-on-surface-variant leading-relaxed">
              Submitted inquiries are strictly private and accessible only to authorized DWP
              Solutions administrators. Personal contact details of the founder are kept off public
              pages by default.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
