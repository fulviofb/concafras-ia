import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Bot, Globe, X } from 'lucide-react';
import { modalidades, notebookUrl, promptOficinaUrl, type Caminho, type Modalidade } from '../data/modalidades';
import MiniAnim from '../components/MiniAnim';
import { CopyBox, MidiaView, SectionHeader } from '../components/ui';

type Aba = 'claude' | 'sem';

function Passos({ c, cor }: { c: Caminho; cor: 'gold' | 'blue' }) {
  const num = cor === 'gold' ? 'border-concafras-gold/50 text-concafras-gold' : 'border-concafras-accent/50 text-concafras-accent';
  return (
    <div className="space-y-6">
      <ol className="space-y-3">
        {c.passos.map((p, i) => (
          <motion.li
            key={p}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: i * 0.08 }}
            className="flex gap-3"
          >
            <span className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center font-mono text-sm ${num}`}>{i + 1}</span>
            <span className="font-body text-gray-200 leading-relaxed pt-0.5">{p}</span>
          </motion.li>
        ))}
      </ol>
      <CopyBox text={c.frase} />
      <div className="grid sm:grid-cols-2 gap-3">
        <div className="rounded-xl border border-white/10 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-1">Quanto custa</p>
          <p className="font-body text-sm text-gray-300 leading-relaxed">{c.custo}</p>
        </div>
        <div className="rounded-xl border border-white/10 p-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-1">O que conferir</p>
          <p className="font-body text-sm text-gray-300 leading-relaxed">{c.conferir}</p>
        </div>
      </div>
    </div>
  );
}

function Painel({ m, onClose }: { m: Modalidade; onClose: () => void }) {
  const [aba, setAba] = useState<Aba>('claude');
  const abas: { id: Aba; label: string; Icon: typeof Bot }[] = [
    { id: 'claude', label: 'Com o Claude', Icon: Bot },
    { id: 'sem', label: 'Sem o Claude', Icon: Globe },
  ];
  return (
    <motion.div
      key={m.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.35 }}
      className="mt-8 rounded-2xl border border-concafras-gold/30 bg-concafras-navy/60 p-5 md:p-8"
      role="region"
      aria-label={m.titulo}
    >
      <div className="flex items-start justify-between gap-4 mb-6">
        <div>
          <h3 className="font-display text-3xl text-white/95">{m.titulo}</h3>
          <p className="font-body text-gray-400 mt-1">{m.resumo}</p>
        </div>
        <button onClick={onClose} aria-label="Fechar" className="flex-shrink-0 rounded-full border border-white/10 p-2 text-white/70 hover:text-white">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div role="tablist" aria-label="Caminhos" className="flex gap-2 mb-7">
        {abas.map(({ id, label, Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={aba === id}
            onClick={() => setAba(id)}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm transition-colors ${
              aba === id
                ? id === 'claude'
                  ? 'border-concafras-gold/60 bg-concafras-gold/10 text-concafras-gold'
                  : 'border-concafras-accent/60 bg-concafras-accent/10 text-concafras-accent'
                : 'border-white/10 text-gray-400 hover:text-white/90'
            }`}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_minmax(0,420px)] gap-8">
        <div role="tabpanel">
          <AnimatePresence mode="wait">
            <motion.div key={aba} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
              <Passos c={aba === 'claude' ? m.claude : m.semClaude} cor={aba === 'claude' ? 'gold' : 'blue'} />
              {aba === 'sem' && m.id === 'curta' && (
                <a href={promptOficinaUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-concafras-accent/50 text-concafras-accent hover:bg-concafras-accent/10">
                  Abrir o prompt da oficina <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {aba === 'sem' && m.id === 'estudo' && (
                <a href={notebookUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-concafras-accent/50 text-concafras-accent hover:bg-concafras-accent/10">
                  Abrir o caderno no NotebookLM <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-concafras-gold/70 mb-3">Exemplo real</p>
          {m.exemplo ? (
            <figure>
              <MidiaView midia={m.exemplo.midia} titulo={m.exemplo.titulo} />
              <figcaption className="mt-3">
                <p className="font-display text-white/90">{m.exemplo.titulo}</p>
                <p className="font-body text-sm text-gray-400 leading-relaxed">{m.exemplo.legenda}</p>
              </figcaption>
            </figure>
          ) : (
            <div className="rounded-xl border border-dashed border-white/15 p-6 text-center">
              <div className="mb-3"><MiniAnim tipo={m.animacao} /></div>
              <p className="font-body text-sm text-gray-400">O exemplo desta modalidade está sendo preparado.</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export default function WhatToMake() {
  const [aberta, setAberta] = useState<string | null>(null);
  const painelRef = useRef<HTMLDivElement>(null);
  const m = modalidades.find((x) => x.id === aberta);

  const abrir = (id: string) => {
    setAberta((cur) => (cur === id ? null : id));
    requestAnimationFrame(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      painelRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  };

  return (
    <section id="o-que-fazer" className="relative w-full py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeader kicker="O que você quer fazer?" title="Escolha" accent="e veja os dois caminhos">
          Toque numa das opções. Para cada uma mostramos os passos com o Claude e sem ele, uma frase pronta para copiar,
          quanto custa e um exemplo de verdade.
        </SectionHeader>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
          {modalidades.map((x, i) => (
            <motion.button
              key={x.id}
              onClick={() => abrir(x.id)}
              aria-expanded={aberta === x.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              className={`group text-left rounded-2xl border p-3 md:p-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-concafras-gold/60 ${
                aberta === x.id ? 'border-concafras-gold/60 bg-concafras-gold/[0.07]' : 'border-concafras-blue/25 bg-concafras-navy/40 hover:border-concafras-gold/40'
              }`}
            >
              <MiniAnim tipo={x.animacao} />
              <p className="font-display text-lg md:text-xl text-white/90 mt-3 leading-tight">{x.titulo}</p>
              <p className="hidden sm:block font-body text-sm text-gray-400 mt-1 leading-snug">{x.resumo}</p>
              {x.exemplo && <p className="mt-2 font-mono text-[10px] uppercase tracking-widest text-concafras-gold/70">com exemplo</p>}
            </motion.button>
          ))}
        </div>

        <div ref={painelRef} className="scroll-mt-6">
          <AnimatePresence mode="wait">{m && <Painel key={m.id} m={m} onClose={() => setAberta(null)} />}</AnimatePresence>
        </div>
      </div>
    </section>
  );
}
