import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Shield,
  Wrench,
  Sparkles,
} from 'lucide-react';
import logoImg from '../assets/logo.jpg';
import {
  COMPANY_INFO,
  CORE_SERVICES,
  EXTENDED_SERVICES,
  WHY_PILLARS,
} from '../data/siteData';
import { FadeUp } from '../components/MotionPrimitives';
import { ServiceIcon } from '../components/ServicesSection';

function PageBanner({ eyebrow, title, subtitle }) {
  return (
    <section className="bg-navy-900 text-white py-14 sm:py-16 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeUp className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.18em] uppercase text-sky-400 mb-2.5">
            {eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight">
            {title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-slate-300 leading-relaxed">
            {subtitle}
          </p>
        </FadeUp>
      </div>
    </section>
  );
}

export function ServicesPage({ onOpenQuote }) {
  const allServices = [...CORE_SERVICES, ...EXTENDED_SERVICES];
  const categories = ['All', 'Repair & Support', 'Networking & Security', 'Hardware & Supply', 'Business & AMC'];
  const [selectedCat, setSelectedCat] = useState('All');

  const filtered =
    selectedCat === 'All'
      ? allServices
      : allServices.filter((s) => s.category === selectedCat);

  return (
    <div>
      <PageBanner
        eyebrow="COMPLETE IT SOLUTIONS"
        title="All IT Services Under One Roof"
        subtitle="Desktop Support, Network Support, Computer & Laptop Repairing, CCTV Installation, Hardware Upgrades, Data Recovery, and Managed AMC across Faridabad & Delhi NCR."
      />

      <section className="py-12 sm:py-16 bg-slate-50 bg-tech-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => {
              const active = selectedCat === cat;
              const count =
                cat === 'All'
                  ? allServices.length
                  : allServices.filter((s) => s.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                    active
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-sky-300 hover:text-slate-900'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={selectedCat}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.06 },
              },
            }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {filtered.map((service) => (
              <motion.div
                key={service.id}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="h-12 w-12 rounded-xl bg-sky-50 border border-sky-100 text-sky-600 flex items-center justify-center">
                      <ServiceIcon name={service.icon} className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                      {service.category}
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-slate-900">{service.title}</h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {service.shortDesc}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {service.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(service.title)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-semibold transition-colors"
                  >
                    <span>Book {service.title}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="text-xs font-semibold text-slate-500 hover:text-sky-700"
                  >
                    Call {COMPANY_INFO.phone}
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export function AboutPage({ onOpenQuote }) {
  return (
    <div>
      <PageBanner
        eyebrow="ABOUT SYSTEMBUG SOLUTIONS"
        title="Detect. Fix. Improve."
        subtitle="Your trusted local technology partner in Parvatiya Colony, Faridabad — helping homes, shops, and growing businesses stay productive without IT headaches."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <FadeUp className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 flex flex-col items-center text-center shadow-sm">
                <img
                  src={logoImg}
                  alt="SystemBug Solutions"
                  className="w-56 h-56 object-contain rounded-xl bg-white p-3 shadow-sm border border-slate-200"
                />
                <p className="mt-5 text-sm font-semibold text-slate-700">
                  {COMPANY_INFO.address}
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Serving Faridabad, Ballabgarh, Gurgaon, Noida &amp; Delhi NCR
                </p>
              </div>
            </FadeUp>

            <FadeUp delay={0.1} className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Practical IT Expertise Without the Jargon
                </h2>
                <p className="mt-3 text-slate-600 leading-relaxed">
                  At <span className="font-semibold text-slate-900">SystemBug Solutions</span>,
                  we believe IT support should be fast, transparent, and built to last. Whether
                  it is a laptop that refuses to boot, an office Wi-Fi network dropping calls, or
                  a multi-camera CCTV installation for your premises, our team diagnoses the root
                  cause first — then fixes it cleanly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { icon: Shield, title: 'Detect', text: 'Accurate hardware & network root-cause diagnostics.' },
                  { icon: Wrench, title: 'Fix', text: 'Clean component repair, cabling, & OS restoration.' },
                  { icon: Sparkles, title: 'Improve', text: 'Upgrades & preventive AMC to stop repeat issues.' },
                ].map((step) => (
                  <div
                    key={step.title}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    <step.icon className="w-5 h-5 text-sky-600 mb-2" />
                    <h3 className="font-bold text-slate-900 text-sm">{step.title}</h3>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{step.text}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {WHY_PILLARS.map((p) => (
                  <div key={p.title} className="border-l-2 border-red-600 pl-3">
                    <div className="font-extrabold text-slate-900">{p.badge}</div>
                    <div className="text-xs font-medium text-slate-600">{p.title}</div>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>Schedule a Free Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'Desktop Support',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div>
      <PageBanner
        eyebrow="GET IN TOUCH"
        title="Contact SystemBug Solutions"
        subtitle="Visit our Faridabad center, call us directly for urgent IT support, or send your requirements below."
      />

      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Contact Details Card */}
            <FadeUp className="lg:col-span-5 space-y-6">
              <div className="bg-navy-900 text-white rounded-2xl p-7 shadow-lg space-y-6">
                <div>
                  <h2 className="text-xl font-extrabold">Direct Contact Details</h2>
                  <p className="mt-1 text-sm text-slate-300">
                    Quick response for home users, shops, and corporate offices.
                  </p>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4 text-red-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Mobile / WhatsApp</div>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="font-bold text-base text-white hover:text-sky-400 transition-colors"
                      >
                        {COMPANY_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4 text-sky-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Email Address</div>
                      <a
                        href={COMPANY_INFO.emailHref}
                        className="font-bold text-base text-white hover:text-sky-400 transition-colors"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-sky-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Office Address</div>
                      <p className="font-medium text-slate-100 leading-relaxed">
                        {COMPANY_INFO.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                      <Clock className="w-4 h-4 text-sky-400" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Working Hours</div>
                      <p className="text-slate-200">{COMPANY_INFO.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={COMPANY_INFO.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </FadeUp>

            {/* Contact Form */}
            <FadeUp delay={0.1} className="lg:col-span-7">
              <div className="bg-white rounded-2xl border border-slate-200 p-7 sm:p-8 shadow-sm">
                {sent ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-8"
                  >
                    <div className="mx-auto h-12 w-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900">
                      Inquiry Prepared!
                    </h3>
                    <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
                      Click below to dispatch your message directly to our team via WhatsApp or
                      Email, or call <span className="font-semibold">{COMPANY_INFO.phone}</span>.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3 justify-center">
                      <a
                        href={`https://wa.me/91${COMPANY_INFO.phone}?text=${encodeURIComponent(
                          `Hi SystemBug Solutions, I am ${form.name} (${form.phone}). Service: ${form.service}. ${form.message}`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold"
                      >
                        Open WhatsApp
                      </a>
                      <a
                        href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(
                          `IT Service Enquiry: ${form.service}`
                        )}&body=${encodeURIComponent(
                          `Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\nMessage: ${form.message}`
                        )}`}
                        className="px-5 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold"
                      >
                        Send Email
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <h2 className="text-xl font-bold text-slate-900 mb-2">
                      Send Us a Message
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Your name"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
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
                          placeholder="10-digit mobile"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Email (Optional)
                        </label>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Service Needed
                        </label>
                        <select
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                        >
                          {CORE_SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                          <option value="All IT Services & AMC">All IT Services &amp; AMC</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Message / Location *
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Tell us what issue you are facing or what setup you need..."
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold shadow-sm transition-colors"
                    >
                      <span>Send Enquiry</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </section>
    </div>
  );
}
