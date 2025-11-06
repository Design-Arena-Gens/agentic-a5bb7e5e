'use client';

import { motion, type Transition } from 'framer-motion';

const shimmerTransition: Transition = {
  duration: 12,
  repeat: Infinity,
  ease: 'linear'
};

const pulseTransition: Transition = {
  duration: 4,
  repeat: Infinity,
  repeatType: 'mirror',
  ease: 'easeInOut'
};

export function HeroCanvas() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-3xl bg-gradient-to-br from-[#07080f] via-[#101632] to-[#0a0f23] shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(157,215,255,0.35),_transparent_60%)]" />

      <motion.div
        className="absolute -left-24 top-12 h-64 w-64 rounded-full bg-gradient-to-br from-[#68d8c1]/30 via-[#8ef7da]/20 to-transparent blur-3xl"
        animate={{ rotate: 360 }}
        transition={shimmerTransition}
      />

      <motion.div
        className="absolute -right-24 bottom-6 h-72 w-72 rounded-full bg-gradient-to-br from-[#f7b733]/40 via-[#ffd166]/20 to-transparent blur-3xl"
        animate={{ rotate: -360 }}
        transition={shimmerTransition}
      />

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6">
        <motion.div
          className="relative mb-6 h-40 w-40"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-[#f7b733]/70"
            animate={{ rotate: 360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-4 rounded-full border border-[#fef7dd]/40"
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          />
          <motion.div
            className="absolute inset-[26px] rounded-full bg-gradient-to-br from-[#f7b733]/70 via-[#ffd166]/40 to-[#fef7dd]/10"
            animate={{ scale: [0.96, 1.02, 0.96] }}
            transition={pulseTransition}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-24 w-12 -translate-x-1/2 -translate-y-[60%] rounded-full bg-gradient-to-b from-[#fefae0] via-[#f7b733] to-transparent"
            animate={{ y: [0, -6, 0] }}
            transition={pulseTransition}
          />
          <motion.div
            className="absolute left-1/2 top-[58%] h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#feb47b] via-[#ffd166] to-transparent"
            animate={{ scale: [1, 1.08, 1] }}
            transition={pulseTransition}
          />
          <motion.div
            className="absolute left-1/2 top-[72%] h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-[60%] bg-gradient-to-br from-[#1f6f8b]/80 via-[#0b2a3d]/60 to-transparent"
            animate={{ rotate: [0, 3, -3, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute left-[22%] top-[55%] h-16 w-8 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#fefae0] via-[#ffd166]/80 to-transparent"
            animate={{ x: [0, 2, -2, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute right-[18%] top-[58%] h-14 w-7 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#cfeaf7] via-[#85d7ff]/70 to-transparent"
            animate={{ x: [0, -2, 2, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.div>

        <motion.div
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.3, ease: 'easeOut' }}
        >
          <p className="text-sm uppercase tracking-[0.34em] text-white/60">कुरुक्षेत्रस्य संवादः</p>
          <h2 className="mt-4 font-display text-3xl text-[#fef7dd]">
            The eternal charioteer reveals the cosmic dharma
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/70">
            Radiant auroras swirl around the chariot as Krishna&apos;s guidance steadies Arjuna&apos;s wavering heart. The battlefield transforms into a theatre of wisdom and transcendence.
          </p>
        </motion.div>
      </div>

      <motion.div
        className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 via-transparent to-transparent"
        animate={{ opacity: [0.35, 0.6, 0.35] }}
        transition={pulseTransition}
      />
    </div>
  );
}
