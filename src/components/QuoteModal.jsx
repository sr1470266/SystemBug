import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, PhoneCall, Mail, MessageCircle, Send } from 'lucide-react';
import { COMPANY_INFO, CORE_SERVICES } from '../data/siteData';

export default function QuoteModal({ isOpen, initialTopic = '', onClose }) {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: initialTopic || 'Desktop Support',
    details: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        service: initialTopic || prev.service || 'Desktop Support',
      }));
    }
  }, [isOpen, initialTopic]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappQueryUrl = `https://wa.me/91${COMPANY_INFO.phone}?text=${encodeURIComponent(
    `Hello SystemBug Solutions!\nName: ${form.name || 'Customer'}\nPhone: ${form.phone || 'N/A'}\nService / Item: ${form.service}\nDetails: ${form.details || 'Please share a quote.'}`
  )}`;

  const mailtoUrl = `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
    `Quote Request: ${form.service}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nPhone: ${form.phone}\nService / Item: ${form.service}\nDetails: ${form.details}`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy-950/75 backdrop-blur-sm"
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-navy-900 px-6 py-5 text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-sky-400">
                  SystemBug Solutions
                </p>
                <h3 className="mt-1 text-xl font-extrabold">
                  Request a Free Quote or Service
                </h3>
                <p className="mt-1 text-xs text-slate-300">
                  Fast response from {COMPANY_INFO.address}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-center py-4"
                >
                  <div className="mx-auto h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h4 className="text-lg font-bold text-slate-900">
                    Request Ready to Send!
                  </h4>
                  <p className="mt-2 text-sm text-slate-600">
                    Thank you, <span className="font-semibold">{form.name}</span>. Send your
                    inquiry directly on WhatsApp or Email for instant callback, or call us at{' '}
                    <span className="font-semibold">{COMPANY_INFO.phone}</span>.
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    <a
                      href={whatsappQueryUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-4 text-xs font-medium text-slate-500 hover:text-slate-800"
                  >
                    Close Window
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. 98XXXXXXXX"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Service or Hardware Needed
                    </label>
                    <select
                      value={form.service}
                      onChange={(e) => setForm({ ...form, service: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                    >
                      {CORE_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="Hardware Purchase / Upgrade">Hardware Purchase / Upgrade</option>
                      <option value="Data Recovery & Backup">Data Recovery &amp; Backup</option>
                      <option value="Printer / Peripheral Setup">Printer / Peripheral Setup</option>
                      <option value="Other IT Requirement">Other IT Requirement</option>
                      {initialTopic &&
                        !CORE_SERVICES.some((s) => s.title === initialTopic) && (
                          <option value={initialTopic}>{initialTopic}</option>
                        )}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Issue / Requirement Details
                    </label>
                    <textarea
                      rows={3}
                      value={form.details}
                      onChange={(e) => setForm({ ...form, details: e.target.value })}
                      placeholder="Describe your computer, network, CCTV, or hardware requirement..."
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-sky-700"
                    >
                      <PhoneCall className="w-4 h-4 text-red-600" />
                      <span>Or call {COMPANY_INFO.phone}</span>
                    </a>
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold shadow-sm transition-colors"
                    >
                      <Send className="w-4 h-4" />
                      <span>Submit Quote Request</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
