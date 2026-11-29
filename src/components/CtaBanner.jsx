import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, PhoneCall, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { FadeUp } from './MotionPrimitives';

export default function CtaBanner({ onOpenQuote }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-16 sm:py-20">
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-sky-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-10 h-64 w-64 rounded-full bg-red-600/10 blur-3xl"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Ready to Fix It Right?
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
              Get in touch for a free assessment. No jargon, no surprises — just reliable IT
              support at your doorstep in Faridabad &amp; Delhi NCR.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
                Trusted by 10+ Delhi NCR &amp; Faridabad businesses
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-sky-400" />
                Same-day doorstep visit available
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-3 shrink-0">
            <div className="flex flex-wrap items-center gap-3">
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenQuote()}
                className="px-7 py-3.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm sm:text-base font-semibold shadow-lg shadow-sky-600/25 transition-colors"
              >
                Get a Free Quote
              </motion.button>

              <a
                href={COMPANY_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-emerald-400" />
                <span>WhatsApp Us</span>
              </a>
            </div>

            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span>No commitment required</span>
              <span>•</span>
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1 text-sky-300 hover:text-white transition-colors"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
