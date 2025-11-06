'use client';

import { motion } from 'framer-motion';
import { HeroCanvas } from '@/components/HeroCanvas';
import { VerseCard } from '@/components/VerseCard';
import { verses } from '@/data/verses';

const timeline = [
  {
    title: 'Dilemma on Kurukshetra',
    description:
      'The conch shells echo and Arjuna beholds his teachers, cousins, and friends aligned for battle. His resolve falters and he lays down his bow.'
  },
  {
    title: 'The Charioteer Speaks',
    description:
      'Krishna, the divine guide, invites Arjuna to rise beyond grief and see duty as a path to liberation.'
  },
  {
    title: 'Vision of the Eternal',
    description:
      'Granted divine sight, Arjuna witnesses the Vishvarupa—timeless, boundless, the universe blazing within Krishna.'
  }
];

export default function Page() {
  return (
    <main className="relative mx-auto flex min-h-screen max-w-6xl flex-col gap-24 px-6 py-16">
      <motion.section
        className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center"
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.32em] text-white/70">
            भगवद्गीता
            <span className="text-gold">•</span> श्रीकृष्णोपदेशः
          </span>
          <h1 className="font-display text-5xl text-white drop-shadow-[0_18px_32px_rgba(16,0,64,0.45)] lg:text-6xl">
            Krishna guiding Arjuna on the path of equanimity
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-white/80">
            Experience the sacred dialogue that transformed hesitation into devotion. Traverse vibrant layers of light, sound, and verse while the cosmic charioteer reveals the eternal wisdom of Karma, Bhakti, and Jnana.
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-white/70">
            <span className="rounded-full border border-white/10 px-4 py-2 backdrop-blur-sm">Duty beyond desire</span>
            <span className="rounded-full border border-white/10 px-4 py-2 backdrop-blur-sm">Dharmic awakening</span>
            <span className="rounded-full border border-white/10 px-4 py-2 backdrop-blur-sm">Cosmic vision</span>
          </div>
        </div>
        <HeroCanvas />
      </motion.section>

      <section className="grid gap-12 lg:grid-cols-3">
        {timeline.map((step, index) => (
          <motion.div
            key={step.title}
            className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 p-6 shadow-lg"
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <div className="mb-3 text-sm uppercase tracking-[0.22em] text-gold">Step {index + 1}</div>
            <h3 className="font-display text-2xl text-white">{step.title}</h3>
            <p className="mt-3 text-base text-white/80 leading-relaxed">{step.description}</p>
          </motion.div>
        ))}
      </section>

      <motion.section
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] px-8 py-12 shadow-2xl"
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(247,183,51,0.25),_transparent_60%)]" />
        <div className="relative z-10 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div className="space-y-4">
            <h2 className="font-display text-4xl text-[#fef7dd]">Song of the Divine</h2>
            <p className="text-base leading-relaxed text-white/80">
              Each verse of the Bhagavad Gita bridges mortal doubt and eternal clarity. Read the sacred Sanskrit shlokas alongside rich interpretations crafted for reflection.
            </p>
            <div className="flex items-center gap-4 text-sm text-white/70">
              <div className="h-12 w-12 overflow-hidden rounded-full border border-white/20 bg-gradient-to-br from-[#f7b733]/50 via-[#fef7dd]/60 to-[#f7b733]/40 shadow-inner" />
              <div>
                <p className="font-semibold text-white">Panchajanya</p>
                <p>Krishna&apos;s conch resonates across time.</p>
              </div>
            </div>
          </div>
          <div className="grid gap-6">
            {verses.map((verse, index) => (
              <VerseCard key={`${verse.chapter}-${verse.verse}`} verse={verse} index={index} />
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#1b2544] via-[#0f1a33] to-[#080d1c] px-8 py-12"
        initial={{ opacity: 0, y: 48 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.45 }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(247,183,51,0.18),transparent_65%)] opacity-80" aria-hidden />
        <div className="relative z-10 space-y-6">
          <h2 className="font-display text-4xl text-white">Echo of Dharma</h2>
          <p className="max-w-3xl text-lg text-white/80">
            Standing between duty and attachment, Arjuna receives the wisdom to see action and devotion as offerings. Krishna&apos;s teaching transcends the battlefield and invites every seeker to discover their svadharma.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {['Karma Yoga', 'Bhakti Yoga', 'Jnana Yoga'].map((path) => (
              <div key={path} className="rounded-2xl border border-white/20 bg-black/30 px-4 py-5 text-center font-display text-xl text-gold">
                {path}
              </div>
            ))}
          </div>
        </div>
      </motion.section>
    </main>
  );
}
