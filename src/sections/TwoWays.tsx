import { motion } from 'framer-motion';
import { Bot, Globe, Image, Mic, Music, Clapperboard, MessageCircle, PlayCircle } from 'lucide-react';
import { SectionHeader } from '../components/ui';

const ferramentas = [
  { nome: 'Imagem', Icon: Image },
  { nome: 'Voz', Icon: Mic },
  { nome: 'Música', Icon: Music },
  { nome: 'Montagem', Icon: Clapperboard },
];

function Seta({ delay }: { delay: number }) {
  return (
    <div className="flex items-center justify-center md:w-14 h-10 md:h-auto" aria-hidden="true">
      <svg viewBox="0 0 56 20" className="w-12 h-5 rotate-90 md:rotate-0">
        <motion.path
          d="M2 10 H48 M40 3 L50 10 L40 17"
          fill="none"
          stroke="#d4a853"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 0.8 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, delay }}
        />
      </svg>
    </div>
  );
}

function Etapa({ delay, children }: { delay: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, delay }}
      className="flex-1 min-w-0"
    >
      {children}
    </motion.div>
  );
}

const caixa = 'h-full rounded-2xl border p-5 text-center flex flex-col items-center justify-center gap-2';

export default function TwoWays() {
  return (
    <section id="dois-jeitos" className="relative w-full py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeader kicker="Dois jeitos de trabalhar" title="Com o Claude" accent="ou só no navegador">
          O Claude é um assistente que trabalha no seu computador. Você pede em português, como pediria a uma pessoa,
          e ele usa as ferramentas por você: escreve, gera as imagens, faz a voz e monta o vídeo.
        </SectionHeader>

        {/* Diagrama que se monta enquanto a pessoa rola */}
        <div className="flex flex-col md:flex-row items-stretch mb-16" role="img" aria-label="Você pede, o Claude usa as ferramentas de imagem, voz, música e montagem, e sai o vídeo pronto.">
          <Etapa delay={0}>
            <div className={`${caixa} border-concafras-blue/30 bg-concafras-navy/40`}>
              <MessageCircle className="w-8 h-8 text-concafras-accent" />
              <p className="font-display text-lg text-white/90">Você pede</p>
              <p className="text-sm text-gray-400">“Faça um convite para a palestra de sábado.”</p>
            </div>
          </Etapa>
          <Seta delay={0.4} />
          <Etapa delay={0.6}>
            <div className={`${caixa} border-concafras-gold/40 bg-concafras-gold/[0.06]`}>
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Bot className="w-9 h-9 text-concafras-gold" />
              </motion.div>
              <p className="font-display text-lg text-white/90">O Claude</p>
              <p className="text-sm text-gray-400">entende, planeja e mostra para você aprovar</p>
            </div>
          </Etapa>
          <Seta delay={1.0} />
          <Etapa delay={1.2}>
            <div className={`${caixa} border-concafras-blue/30 bg-concafras-navy/40`}>
              <div className="grid grid-cols-2 gap-2 w-full">
                {ferramentas.map(({ nome, Icon }, i) => (
                  <motion.div
                    key={nome}
                    initial={{ opacity: 0, scale: 0.6 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.35, delay: 1.4 + i * 0.15 }}
                    className="rounded-lg border border-white/10 py-2 flex flex-col items-center gap-1"
                  >
                    <Icon className="w-4 h-4 text-concafras-accent" />
                    <span className="text-xs text-gray-300">{nome}</span>
                  </motion.div>
                ))}
              </div>
              <p className="text-sm text-gray-400 mt-1">as ferramentas trabalham</p>
            </div>
          </Etapa>
          <Seta delay={2.1} />
          <Etapa delay={2.3}>
            <div className={`${caixa} border-concafras-gold/40 bg-concafras-navy/40`}>
              <PlayCircle className="w-8 h-8 text-concafras-gold" />
              <p className="font-display text-lg text-white/90">Pronto</p>
              <p className="text-sm text-gray-400">o arquivo para você conferir e publicar</p>
            </div>
          </Etapa>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          <div className="p-7 rounded-2xl border border-concafras-gold/30 bg-concafras-navy/40">
            <div className="flex items-center gap-3 mb-4">
              <Bot className="w-6 h-6 text-concafras-gold" />
              <h3 className="font-display text-2xl text-white/90">Com o Claude</h3>
              <span className="ml-auto text-[11px] font-mono uppercase tracking-widest text-concafras-gold/80">caminho principal</span>
            </div>
            <dl className="space-y-3 font-body text-gray-300">
              <div><dt className="text-sm text-concafras-gold/70">Precisa de</dt><dd>Um computador e a assinatura do Claude. Na primeira vez, alguém instala as ferramentas (uma tarde). Depois é só pedir.</dd></div>
              <div><dt className="text-sm text-concafras-gold/70">Bom para</dt><dd>Quem produz com frequência, para o centro ou para as redes.</dd></div>
              <div><dt className="text-sm text-concafras-gold/70">Vantagem</dt><dd>Você descreve o que quer e confere. Ele cuida das partes chatas: tamanhos, cortes, legendas, montagem.</dd></div>
            </dl>
          </div>
          <div className="p-7 rounded-2xl border border-concafras-blue/30 bg-concafras-navy/30">
            <div className="flex items-center gap-3 mb-4">
              <Globe className="w-6 h-6 text-concafras-accent" />
              <h3 className="font-display text-2xl text-white/90">Só no navegador</h3>
              <span className="ml-auto text-[11px] font-mono uppercase tracking-widest text-concafras-accent/80">grátis</span>
            </div>
            <dl className="space-y-3 font-body text-gray-300">
              <div><dt className="text-sm text-concafras-accent/70">Precisa de</dt><dd>Celular ou computador e uma conta gratuita do Google.</dd></div>
              <div><dt className="text-sm text-concafras-accent/70">Bom para</dt><dd>Quem está começando ou faz de vez em quando.</dd></div>
              <div><dt className="text-sm text-concafras-accent/70">Como é</dt><dd>Você usa sites como ChatGPT, Gemini, Google Flow e NotebookLM e junta as peças no Canva ou no CapCut.</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
