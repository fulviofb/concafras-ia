import { motion, useReducedMotion } from 'framer-motion';
import type { Animacao } from '../data/modalidades';

/* Pequenas animações que mostram o resultado de cada modalidade.
   Leves (só formas), em loop, e paradas para quem pede menos movimento. */

const gold = '#d4a853';
const blue = '#64b5f6';

export default function MiniAnim({ tipo }: { tipo: Animacao }) {
  const reduce = useReducedMotion();
  const loop = (duration: number, delay = 0) =>
    reduce ? { duration: 0 } : { duration, delay, repeat: Infinity, ease: 'easeInOut' as const };

  const box = 'relative h-24 w-full overflow-hidden rounded-xl bg-concafras-dark/60 border border-white/5';

  switch (tipo) {
    case 'laminas':
      return (
        <div className={box} aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute top-3 h-[72px] w-[58px] rounded-md border border-concafras-gold/40 bg-concafras-navy"
              style={{ left: '50%' }}
              animate={reduce ? { x: -29 + (i - 1) * 34 } : { x: [-29, -29 + (i - 1) * 34, -29 + (i - 1) * 34, -29], rotate: [0, (i - 1) * 6, (i - 1) * 6, 0] }}
              transition={loop(3.2)}
            >
              <div className="m-2 h-6 rounded-sm" style={{ background: i === 1 ? gold : blue, opacity: 0.5 }} />
              <div className="mx-2 h-1 rounded bg-white/40" />
              <div className="mx-2 mt-1 h-1 w-6 rounded bg-white/25" />
            </motion.div>
          ))}
        </div>
      );
    case 'convite':
      return (
        <div className={`${box} flex items-center justify-center`} aria-hidden="true">
          <motion.div
            className="h-[76px] w-[56px] rounded-md border border-concafras-gold/50 bg-concafras-navy flex flex-col items-center justify-center gap-1"
            animate={reduce ? {} : { y: [6, 0, 0, 6], opacity: [0.4, 1, 1, 0.4] }}
            transition={loop(3)}
          >
            <motion.span className="h-3 w-3 rounded-full" style={{ background: gold }} animate={reduce ? {} : { scale: [0.6, 1.2, 1] }} transition={loop(3)} />
            <span className="h-1 w-8 rounded bg-white/60" />
            <span className="h-1 w-6 rounded bg-white/30" />
            <span className="mt-1 rounded-sm px-1 text-[7px] font-mono text-concafras-dark" style={{ background: gold }}>SÁB 19h30</span>
          </motion.div>
        </div>
      );
    case 'quadros':
      return (
        <div className={box} aria-hidden="true">
          <motion.div
            className="absolute top-4 left-0 flex gap-2"
            animate={reduce ? {} : { x: [0, -132] }}
            transition={reduce ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: 'linear' }}
          >
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-16 w-[58px] flex-shrink-0 rounded-md border border-white/15 bg-concafras-navy p-1.5">
                <div className="h-full rounded-sm" style={{ background: `linear-gradient(160deg, ${i % 2 ? blue : gold}55, transparent)` }}>
                  <div className="ml-3 pt-4"><div className="h-3 w-3 rounded-full bg-white/50" /><div className="mt-0.5 h-4 w-3 rounded-sm bg-white/30" /></div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      );
    case 'corte':
      return (
        <div className={box} aria-hidden="true">
          <div className="absolute left-3 right-3 top-1/2 -translate-y-1/2 flex items-center gap-[3px]">
            {[...Array(34)].map((_, i) => (
              <motion.span
                key={i}
                className="w-[3px] rounded-full"
                style={{ height: 8 + ((i * 37) % 28), background: i >= 12 && i <= 21 ? gold : 'rgba(255,255,255,0.25)' }}
                animate={reduce ? {} : { opacity: i >= 12 && i <= 21 ? [0.5, 1, 0.5] : 0.6 }}
                transition={loop(1.6, i * 0.03)}
              />
            ))}
          </div>
          <motion.div
            className="absolute top-2 bottom-2 w-px bg-concafras-gold"
            animate={reduce ? { left: '36%' } : { left: ['36%', '36%', '64%', '64%'] }}
            transition={loop(3)}
          />
        </div>
      );
    case 'letras':
      return (
        <div className={`${box} flex flex-col items-center justify-center gap-1.5`} aria-hidden="true">
          {['O que é', 'o passe?'].map((t, i) => (
            <motion.span
              key={t}
              className="font-display text-xl leading-none"
              style={{ color: i ? gold : 'rgba(255,255,255,0.9)' }}
              animate={reduce ? {} : { opacity: [0, 1, 1, 0], y: [10, 0, 0, -4] }}
              transition={loop(3.2, i * 0.4)}
            >
              {t}
            </motion.span>
          ))}
        </div>
      );
    case 'onda':
      return (
        <div className={`${box} flex items-center justify-center gap-1`} aria-hidden="true">
          {[...Array(22)].map((_, i) => (
            <motion.span
              key={i}
              className="w-1 rounded-full"
              style={{ background: i % 5 === 0 ? gold : blue }}
              animate={reduce ? { height: 14 } : { height: [6, 10 + ((i * 13) % 34), 6] }}
              transition={loop(1.1 + (i % 4) * 0.15, i * 0.05)}
            />
          ))}
        </div>
      );
    case 'boneco':
      return (
        <div className={`${box} flex items-end justify-center`} aria-hidden="true">
          <div className="relative mb-0">
            <div className="mx-auto h-8 w-8 rounded-full bg-concafras-warm/80 relative">
              <motion.span
                className="absolute left-1/2 top-5 -translate-x-1/2 w-3 rounded-full bg-concafras-dark"
                animate={reduce ? { height: 2 } : { height: [2, 5, 2, 4, 2] }}
                transition={loop(0.9)}
              />
            </div>
            <div className="mx-auto mt-0.5 h-10 w-12 rounded-t-xl bg-concafras-blue" />
            <motion.div
              className="absolute right-[-10px] top-10 h-2 w-6 origin-left rounded-full bg-concafras-warm/80"
              animate={reduce ? {} : { rotate: [10, -30, 10] }}
              transition={loop(1.6)}
            />
          </div>
          <motion.span
            className="absolute right-6 top-4 rounded-lg border border-concafras-gold/40 px-1.5 text-[9px] text-concafras-gold"
            animate={reduce ? {} : { opacity: [0, 1, 1, 0] }}
            transition={loop(2.4)}
          >
            olá!
          </motion.span>
        </div>
      );
    case 'nota':
      return (
        <div className={box} aria-hidden="true">
          {['♪', '♫', '♩', '♪'].map((n, i) => (
            <motion.span
              key={i}
              className="absolute bottom-2 text-2xl"
              style={{ left: `${18 + i * 20}%`, color: i % 2 ? blue : gold }}
              animate={reduce ? { y: -30 } : { y: [0, -60], opacity: [0, 1, 0], rotate: [0, i % 2 ? 12 : -12] }}
              transition={loop(2.6, i * 0.55)}
            >
              {n}
            </motion.span>
          ))}
        </div>
      );
    case 'livro':
      return (
        <div className={`${box} flex items-center justify-center`} aria-hidden="true">
          <div className="relative flex" style={{ perspective: 300 }}>
            <div className="h-14 w-11 rounded-l-md border border-concafras-gold/40 bg-concafras-navy p-1.5 space-y-1">
              {[...Array(4)].map((_, i) => <div key={i} className="h-0.5 rounded bg-white/30" />)}
            </div>
            <motion.div
              className="h-14 w-11 origin-left rounded-r-md border border-concafras-gold/40 bg-concafras-navy p-1.5 space-y-1"
              animate={reduce ? {} : { rotateY: [0, -160, -160, 0] }}
              transition={loop(3.6)}
            >
              {[...Array(4)].map((_, i) => <div key={i} className="h-0.5 rounded bg-white/30" />)}
            </motion.div>
            <motion.div
              className="absolute -right-4 -top-2 h-3 w-8 rounded-sm"
              style={{ background: gold, opacity: 0.6 }}
              animate={reduce ? {} : { scaleX: [0, 1, 1, 0] }}
              transition={loop(3.6, 0.6)}
            />
          </div>
        </div>
      );
  }
}
