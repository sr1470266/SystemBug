import React from 'react';
import { motion } from 'framer-motion';
import {
  Monitor,
  Network,
  Laptop,
  Camera,
  Cpu,
  ShieldCheck,
  HardDrive,
  Printer,
  Server,
  Fingerprint,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { CORE_SERVICES } from '../data/siteData';
import { SectionHeader, StaggerGrid, StaggerCard } from './MotionPrimitives';

const ICON_MAP = {
  Monitor,
  Network,
  Laptop,
  Camera,
  Cpu,
  ShieldCheck,
  HardDrive,
  Printer,
  Server,
  Fingerprint,
};

export function ServiceIcon({ name, className = 'w-5 h-5' }) {
  const IconComp = ICON_MAP[name] || Monitor;
  return <IconComp className={className} />;
}

export default function ServicesSection({ onSelectService, onViewAll }) {
  return (
    <section id="services" className="py-16 sm:py-24 bg-slate-50 bg-tech-grid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="WHAT WE DO"
          title="End-to-End IT Services"
          subtitle="From a single broken laptop to a full office network & CCTV setup — we handle every IT challenge with precision and speed."
          rightAction={
            <motion.button
              type="button"
              whileHover={{ x: 3 }}
              onClick={onViewAll}
              className="inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:text-sky-800 transition-colors"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          }
        />

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CORE_SERVICES.map((service) => (
            <StaggerCard
              key={service.id}
              className="group bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-7 shadow-sm hover:shadow-lg hover:border-sky-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="h-11 w-11 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition-colors duration-300">
                    <ServiceIcon name={service.icon} className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                    {service.category}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 group-hover:text-sky-700 transition-colors">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                  {service.shortDesc}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                  {service.highlights.slice(0, 3).map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-3">
                <button
                  type="button"
                  onClick={() => onSelectService(service)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-sky-600 hover:text-sky-800 transition-colors group/btn"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
