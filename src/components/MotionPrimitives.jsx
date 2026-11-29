import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

export const viewportOnce = { once: true, amount: 0.18 };

export function FadeUp({ children, delay = 0, duration = 0.5, className = '', y = 20 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = '', staggerDelay = 0.08 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerCard({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeader({ eyebrow, title, subtitle, align = 'left', dark = false, rightAction = null }) {
  const isCenter = align === 'center';
  return (
    <FadeUp className={`flex flex-col ${isCenter ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'} gap-4 mb-10`}>
      <div className={isCenter ? 'max-w-2xl' : 'max-w-2xl'}>
        {eyebrow && (
          <p className={`text-xs font-bold tracking-[0.18em] uppercase mb-2.5 ${dark ? 'text-sky-400' : 'text-sky-600'}`}>
            {eyebrow}
          </p>
        )}
        <h2 className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`}>
          {title}
        </h2>
        {subtitle && (
          <p className={`mt-3 text-base sm:text-lg leading-relaxed ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
            {subtitle}
          </p>
        )}
      </div>
      {rightAction && <div className="shrink-0">{rightAction}</div>}
    </FadeUp>
  );
}

export function CountUpStat({ target, suffix = '', label, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();

    let rafId;
    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const nextValue = Math.round(start + (target - start) * eased);
      setCount(nextValue);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };
    const timeoutId = setTimeout(() => {
      rafId = requestAnimationFrame(step);
    }, delay * 1000);

    return () => {
      clearTimeout(timeoutId);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, target, delay]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.45, delay }}
      className="text-center px-4 py-2"
    >
      <div className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
        {count}
        <span className="text-sky-400">{suffix}</span>
      </div>
      <div className="mt-1 text-xs sm:text-sm font-medium text-slate-300 tracking-wide">
        {label}
      </div>
    </motion.div>
  );
}
