import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import logoImg from '../assets/logo.jpg';
import { COMPANY_INFO } from '../data/siteData';

export default function Footer({ onNavigate, onOpenQuote }) {
  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl overflow-hidden bg-white p-0.5 shrink-0 shadow">
                <img
                  src={logoImg}
                  alt="SystemBug Solutions"
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <div className="text-xl font-extrabold text-white tracking-tight">
                  System<span className="text-red-500">Bug</span> Solutions
                </div>
                <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-sky-400">
                  {COMPANY_INFO.tagline}
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-slate-400 leading-relaxed max-w-sm">
              Professional desktop support, network support, computer &amp; laptop repairing,
              CCTV installation, and genuine IT hardware serving Faridabad &amp; Delhi NCR
              businesses and individuals.
            </p>
          </div>

          {/* Services Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-slate-400 mb-4">
              SERVICES
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                'Desktop Support',
                'Network Support',
                'Computer & Laptop Repairing',
                'CCTV Installation',
                'IT Hardware & Upgrades',
                'All IT Services & AMC',
              ].map((serviceName) => (
                <li key={serviceName}>
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-slate-300 hover:text-sky-400 transition-colors text-left"
                  >
                    {serviceName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-[0.18em] uppercase text-slate-400 mb-4">
              CONTACT
            </h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                <span className="text-slate-300 leading-relaxed">
                  {COMPANY_INFO.address}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-red-400 shrink-0" />
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="text-slate-200 hover:text-sky-400 font-medium transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <a
                  href={COMPANY_INFO.emailHref}
                  className="text-slate-200 hover:text-sky-400 font-medium transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                <span className="text-xs text-slate-400 leading-relaxed">
                  {COMPANY_INFO.hours}
                </span>
              </li>
            </ul>

            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="mt-5 inline-flex items-center px-4 py-2 rounded-lg bg-sky-600/20 hover:bg-sky-600 border border-sky-500/30 text-sky-300 hover:text-white text-xs font-semibold transition-colors"
            >
              Request Callback →
            </button>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} SystemBug Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            {['services', 'about', 'contact'].map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => onNavigate(page)}
                className="capitalize hover:text-white transition-colors"
              >
                {page}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
