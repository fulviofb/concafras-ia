import { ArrowUpRight, BookOpen, Heart } from 'lucide-react';
import { notebookUrl } from '../data/modalidades';

export default function Footer() {
  return (
    <footer id="contato" className="relative w-full py-24 px-6 md:px-12 lg:px-24 border-t border-concafras-blue/20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-display text-4xl md:text-5xl font-light text-white/90 mb-6">
              Ficou com <span className="italic text-concafras-accent/80">dúvidas?</span>
            </h2>
            <p className="font-body text-lg text-gray-400 mb-8 max-w-xl">
              Pergunte ao caderno deste material no NotebookLM. Ele responde com base no conteúdo reunido para as
              oficinas e mostra de onde tirou cada resposta.
            </p>
            <a
              href={notebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-7 py-4 bg-gradient-to-r from-concafras-gold to-concafras-gold/80 text-concafras-dark rounded-full font-display font-medium hover:from-concafras-warm hover:to-concafras-gold transition-all duration-300 shadow-lg shadow-concafras-gold/10 group"
            >
              <BookOpen className="w-5 h-5" />
              Perguntar ao caderno
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div className="lg:text-right flex flex-col lg:items-end justify-end gap-3">
            <p className="font-display text-2xl text-concafras-gold/90 italic">IA com propósito</p>
            <p className="font-body text-gray-400 max-w-sm">
              Material preparado para a Concafras e para o grupo IA · Oficinas de Luz.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-concafras-blue/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center justify-center gap-2 font-body">
            <span className="text-white/80 font-display font-medium">Concafras</span>
            <span className="text-concafras-blue/40">·</span>
            <span className="text-gray-500 text-sm">2026</span>
            <span className="text-concafras-blue/40">·</span>
            <span className="text-gray-500 text-sm flex items-center gap-1">
              Feito com <Heart className="w-3 h-3 text-concafras-gold/60 inline" /> por Fúlvio Borges
            </span>
          </div>
          <a href="https://portal.concafras.com" target="_blank" rel="noopener noreferrer" className="font-body text-sm text-gray-500 hover:text-concafras-accent transition-colors">
            Portal Concafras
          </a>
        </div>

        <div className="mt-20 overflow-hidden select-none" aria-hidden="true">
          <p className="text-[6vw] md:text-[5vw] font-display font-light text-concafras-navy leading-none tracking-tight">CONCAFRAS 2026</p>
        </div>
      </div>
    </footer>
  );
}
