import React from 'react';
import { Award, MapPin, Zap } from 'lucide-react';
import { WHY_PILLARS } from '../data/siteData';
import { SectionHeader, StaggerGrid, StaggerCard } from './MotionPrimitives';

const PILLAR_ICONS = {
  Award,
  MapPin,
  Zap,
};

export default function WhySystemBug() {
  return (
    <section className="py-16 sm:py-24 bg-slate-100/80 border-y border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="WHY SYSTEMBUG"
          title="Built on Trust, Delivered with Precision"
          align="center"
        />

        <StaggerGrid className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {WHY_PILLARS.map((pillar) => {
            const IconComp = PILLAR_ICONS[pillar.icon] || Award;
            return (
              <StaggerCard
                key={pillar.title}
                className="bg-white rounded-2xl border border-slate-200/80 p-7 sm:p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-100 text-sky-700 text-xs font-semibold mb-4">
                  <IconComp className="w-3.5 h-3.5 text-red-600" />
                  <span>{pillar.badge}</span>
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                  {pillar.badge}
                </div>
                <div className="mt-1 text-base font-bold text-slate-800">
                  {pillar.title}
                </div>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </StaggerCard>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
