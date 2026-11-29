import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, PhoneCall } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';
import { COMPANY_INFO, HERO_STATS } from '../data/siteData';
import { CountUpStat } from './MotionPrimitives';

export default function Hero({ onNavigate }) {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      {/* Main Hero Area */}
      <div className="relative min-h-[520px] lg:min-h-[580px] flex items-center">
        {/* Background Photo */}
        <motion.img
          src={heroBg}
          alt="IT engineers managing server and network infrastructure"
          initial={{ scale: 1.06, opacity: 0.7 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />

        {/* Deep Navy Overlay Gradient matching reference */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(7, 17, 31, 0.92) 0%, rgba(11, 24, 41, 0.78) 52%, rgba(11, 24, 41, 0.56) 100%)',
          }}
        />
        {/* Subtle bottom vignette */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-navy-900 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/15 border border-sky-400/25 mb-5"
            >
              <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-bold tracking-[0.16em] uppercase text-sky-300">
                Faridabad &amp; Delhi NCR IT Services
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.08]"
            >
              Your IT Problems,
              <br />
              <span className="text-white">Solved.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-5 text-base sm:text-lg text-slate-200/95 leading-relaxed max-w-xl"
            >
              Professional desktop support, network support, computer &amp; laptop repairing,
              CCTV installation, and genuine IT hardware — serving Faridabad &amp; Delhi NCR
              businesses and homes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-sm sm:text-base font-semibold shadow-lg shadow-sky-600/25 transition-colors"
              >
                <span>Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm sm:text-base font-semibold transition-colors"
              >
                <span>Contact Us</span>
              </motion.button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-sky-300 hover:text-white transition-colors"
              >
                <PhoneCall className="w-4 h-4 text-red-400" />
                <span>{COMPANY_INFO.phone}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Integrated Stats Bar matching video */}
      <div className="relative z-10 bg-navy-900 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {HERO_STATS.map((stat, idx) => (
              <CountUpStat
                key={stat.label}
                target={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                delay={idx * 0.08}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
