import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy } from 'lucide-react';
import type { Midia } from '../data/modalidades';

export function SectionHeader({
  kicker,
  title,
  accent,
  children,
}: {
  kicker: string;
  title: string;
  accent?: string;
  children?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7 }}
      className="mb-12 md:mb-14"
    >
      <p className="font-mono text-xs tracking-[0.3em] text-concafras-gold/60 mb-5 uppercase">{kicker}</p>
      <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white/90 mb-5 leading-tight">
        {title} {accent && <span className="italic text-concafras-accent/80">{accent}</span>}
      </h2>
      {children && <div className="font-body text-lg text-gray-400 max-w-3xl leading-relaxed">{children}</div>}
    </motion.div>
  );
}

/** Vídeo leve: só baixa quando a pessoa aperta o play. */
export function MidiaView({ midia, titulo }: { midia: Midia; titulo: string }) {
  if (midia.tipo === 'video') {
    return (
      <div className={`mx-auto ${midia.vertical ? 'max-w-[300px]' : 'w-full'}`}>
        <video
          src={midia.src}
          poster={midia.poster}
          controls
          playsInline
          preload="none"
          className="w-full rounded-xl border border-white/10 bg-black"
          aria-label={titulo}
        />
      </div>
    );
  }
  return (
    <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3">
      {midia.srcs.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${titulo}, imagem ${i + 1} de ${midia.srcs.length}`}
          loading="lazy"
          className="h-64 md:h-72 w-auto flex-shrink-0 snap-start rounded-lg border border-white/10"
        />
      ))}
    </div>
  );
}

export function CopyBox({ text, label = 'Frase para pedir' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sem permissão de área de transferência: a pessoa ainda pode selecionar o texto */
    }
  };
  return (
    <div className="rounded-xl border border-concafras-gold/25 bg-concafras-gold/[0.04] p-4">
      <div className="flex items-center justify-between gap-3 mb-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-concafras-gold/70">{label}</p>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full border border-concafras-gold/40 px-3 py-1 text-xs text-concafras-gold hover:bg-concafras-gold/10 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? 'Copiado' : 'Copiar'}
        </button>
      </div>
      <p className="font-body text-[15px] text-gray-200 leading-relaxed">“{text}”</p>
    </div>
  );
}
