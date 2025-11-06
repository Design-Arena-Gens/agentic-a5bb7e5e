import { motion } from 'framer-motion';

export type Verse = {
  chapter: number;
  verse: number;
  devanagari: string;
  transliteration: string;
  meaning: string;
};

type VerseCardProps = {
  verse: Verse;
  index: number;
};

export function VerseCard({ verse, index }: VerseCardProps) {
  return (
    <motion.article
      className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-md"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
    >
      <header className="mb-4 flex items-baseline justify-between text-sm uppercase tracking-[0.2em] text-gold">
        <span>
          Chapter {verse.chapter} · Verse {verse.verse}
        </span>
        <span className="text-white/60">कुरुक्षेत्र</span>
      </header>
      <p className="font-display text-2xl text-[#fef7dd] leading-snug">{verse.devanagari}</p>
      <p className="mt-3 text-sm text-white/70">{verse.transliteration}</p>
      <p className="mt-4 text-base text-white/90 leading-relaxed">{verse.meaning}</p>
    </motion.article>
  );
}
