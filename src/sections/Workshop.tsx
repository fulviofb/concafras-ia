import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Clapperboard, Footprints, ShieldCheck, Lightbulb, Film } from 'lucide-react';

/* Seção "Do roteiro à tela": o método da Oficina de Curta-Metragem com IA
   (Reunião Ismael, Palmelo-GO, 20/11/2026), para servir de referência ao grupo. */

const promptUrl = 'https://oficina-ismael-site.vercel.app/prompt.html?t=turma';

const decisions = [
  ['Mensagem', 'A frase que o curta quer deixar. Todo vídeo começa por ela.'],
  ['Estilo', 'O visual: aquarela, feltro, papel recortado. Uma imagem de estilo trava as cores.'],
  ['Protagonista', 'Quem vive a história, numa ficha com frente, perfil, costas e expressões.'],
  ['Lugar', 'Onde ela acontece, numa ficha sem pessoas e sem objetos da história.'],
  ['Virada', 'O que muda no meio. Precisa estar visível na imagem.'],
  ['Trilha', 'A música que dá o tom.'],
  ['Título', 'Até quatro palavras, escolhido por último.'],
];

// Imagens que a turma votou na oficina (fichas em aquarela).
const decisionImages: Record<string, string> = {
  Estilo: '/exemplos/oficina-estilo-1.webp',
  Protagonista: '/exemplos/oficina-protagonista-1-estilo-1.webp',
  Lugar: '/exemplos/oficina-lugar-1-estilo-1.webp',
};

const skeleton = [
  { t: '0–3 s', name: 'Título', what: 'a cartela com o título', shot: '' },
  { t: '3–11 s', name: 'Antes', what: 'a rotina, com tudo o que a história vai usar', shot: 'plano aberto' },
  { t: '11–19 s', name: 'Virada', what: 'acontece a virada', shot: 'plano médio' },
  { t: '19–27 s', name: 'Escolha', what: 'o gesto que revela a mensagem', shot: 'médio, mais perto' },
  { t: '27–35 s', name: 'Depois', what: 'o efeito do gesto, sereno', shot: 'plano aberto' },
  { t: '35–40 s', name: 'Final', what: 'a frase da mensagem e "feito com IA"', shot: '' },
];

const criteria = [
  ['Fidelidade', 'Toda citação é conferida na obra. Nada de autor ou livro inventado.'],
  ['Transparência', 'Dizer o que foi feito por IA. A cartela final diz isso.'],
  ['Respeito', 'Às pessoas e à espiritualidade. Nenhuma mensagem atribuída a Espíritos, nenhum rosto ou voz de pessoa real sem autorização.'],
  ['Serenidade', 'Nada de susto, suspense forçado ou exagero.'],
];

const imageRules = [
  'Sem asas, sem auréola, sem ninguém ajoelhado em prece. Se aparecer algo espiritual, só luz suave.',
  'Mostrar a virtude crescendo, não alguém sendo corrigido por um defeito.',
  'Nada de castigo, culpa, medo, humilhação, prêmio ou "você é bom".',
  'Quando a IA erra, mostre o erro: ele também ensina.',
];

const lessons = [
  ['Resolva na imagem, não no vídeo', 'Imagem é barata e vídeo é caro. Aprove escala, roupa e luz na imagem antes de animar.'],
  ['Fichas sem passageiros', 'A ficha de um lugar não leva gente; a de um objeto não leva personagem. Senão eles aparecem onde não devem.'],
  ['O personagem tem tamanho fixo', 'No Flow ele ocupa cerca de dois terços da altura do quadro. Quem se ajusta é o cenário: objetos grandes na frente, prédio pequeno ao fundo.'],
  ['Só peça ação sobre o que está na imagem', 'Se o objeto não aparece na cena, a IA inventa um.'],
  ['Um instante por imagem', 'Cada imagem mostra um único momento. A animação começa nesse instante e faz uma ação só.'],
  ['A autoconferência da IA aprova os próprios erros', 'A mesma IA varia muito entre tentativas. Regras ajudam, mas quem confere é você.'],
];

const principles = [
  ['Comprimir e esticar', 'dá peso e elasticidade ao que se move'],
  ['Antecipação', 'um pequeno movimento contrário prepara a ação'],
  ['Encenação', 'organizar a cena para o olho ir aonde importa'],
  ['Direto ou pose a pose', 'animar em sequência ou pelas poses-chave'],
  ['Continuidade e sobreposição', 'cabelo e roupa param depois do corpo'],
  ['Aceleração e desaceleração', 'o movimento começa e termina suave'],
  ['Arcos', 'o que é vivo se move em curvas, não em retas'],
  ['Ação secundária', 'um gesto menor que reforça o principal'],
  ['Tempo', 'quantos quadros a ação dura define peso e intenção'],
  ['Exagero', 'acentuar para ficar claro, sem perder a verdade'],
  ['Desenho sólido', 'volume e perspectiva consistentes'],
  ['Carisma', 'o personagem precisa ser interessante de ver'],
];

const shots = [
  ['Plano aberto', 'mostra onde'],
  ['Plano médio', 'mostra a ação'],
  ['Primeiro plano', 'mostra a emoção'],
  ['Detalhe', 'mostra o objeto que conta a história'],
];

const tabs = [
  { id: 'metodo', label: 'O método', icon: Clapperboard },
  { id: 'escada', label: 'A escada', icon: Footprints },
  { id: 'crivo', label: 'O crivo', icon: ShieldCheck },
  { id: 'licoes', label: 'Lições', icon: Lightbulb },
  { id: 'animacao', label: 'Animação', icon: Film },
] as const;

type TabId = (typeof tabs)[number]['id'];

function Card({ n, title, text }: { n?: number | string; title: string; text: string }) {
  return (
    <div className="p-6 rounded-xl border border-concafras-blue/20 bg-concafras-navy/30">
      <div className="flex items-baseline gap-3 mb-2">
        {n !== undefined && <span className="font-mono text-sm text-concafras-gold/70">{n}</span>}
        <h4 className="font-display text-lg text-white/90">{title}</h4>
      </div>
      <p className="font-body text-sm text-gray-400 leading-relaxed">{text}</p>
    </div>
  );
}

export default function Workshop() {
  const [tab, setTab] = useState<TabId>('metodo');

  return (
    <section id="workshop" className="relative w-full py-28 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.7 }} className="mb-14">
          <p className="font-mono text-xs tracking-[0.3em] text-concafras-gold/50 mb-6 uppercase">Oficina · Reunião Ismael · Palmelo, nov/2026</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-light text-white/90 mb-6">
            Do roteiro <span className="italic text-concafras-accent/80">à tela</span>
          </h2>
          <p className="font-body text-lg text-gray-400 max-w-3xl leading-relaxed">
            Na oficina, a turma fez um curta de 40 segundos votando cada decisão pelo celular. Este é o método,
            para você repetir em casa, no centro ou na evangelização.
          </p>
          <p className="font-display text-xl md:text-2xl text-concafras-gold/80 italic mt-8">A IA faz as peças. Quem conta a história somos nós.</p>
        </motion.div>

        <div role="tablist" aria-label="Partes do método" className="flex gap-2 overflow-x-auto pb-2 mb-10">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              role="tab"
              id={`tab-${id}`}
              aria-selected={tab === id}
              aria-controls={`painel-${id}`}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-2 whitespace-nowrap px-5 py-2.5 rounded-full border text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-concafras-gold/60 ${
                tab === id
                  ? 'border-concafras-gold/50 bg-concafras-gold/10 text-concafras-gold'
                  : 'border-concafras-blue/30 text-gray-400 hover:text-white/90'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`painel-${tab}`} aria-labelledby={`tab-${tab}`}>
          {tab === 'metodo' && (
            <div className="space-y-14">
              <div>
                <h3 className="font-display text-2xl text-white/90 mb-2">Sete decisões, nesta ordem</h3>
                <p className="font-body text-gray-500 mb-6">Cada uma é uma etapa real de produção. Na oficina, a turma votou cada uma.</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {decisions.map(([t, d], i) => (
                    <div key={t} className="flex flex-col">
                      {decisionImages[t] && (
                        <img src={decisionImages[t]} alt={`Imagem votada na oficina: ${t.toLowerCase()}`} loading="lazy" className="w-full aspect-video object-cover rounded-t-xl border border-b-0 border-concafras-blue/20" />
                      )}
                      <div className="flex-1 [&>div]:h-full">
                        <Card n={i + 1} title={t} text={d} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl text-white/90 mb-2">O esqueleto de 40 segundos</h3>
                <p className="font-body text-gray-500 mb-6">Cada cena começa num estado e termina em outro. O enquadramento muda de propósito.</p>
                <div className="overflow-x-auto">
                  <div className="grid grid-cols-6 min-w-[720px] rounded-xl overflow-hidden border border-concafras-blue/20">
                    {skeleton.map((s) => (
                      <div key={s.t} className="p-4 border-r last:border-r-0 border-concafras-blue/20 bg-concafras-navy/30">
                        <p className="font-mono text-xs text-concafras-gold/60 mb-1">{s.t}</p>
                        <p className="font-display text-white/90 mb-1">{s.name}</p>
                        <p className="text-xs text-gray-400 leading-snug">{s.what}</p>
                        {s.shot && <p className="text-xs text-concafras-accent/70 mt-2">{s.shot}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              <div className="p-8 rounded-2xl border border-concafras-gold/20 bg-concafras-navy/40 flex flex-col md:flex-row md:items-center gap-6 justify-between">
                <div className="max-w-2xl">
                  <h3 className="font-display text-2xl text-white/90 mb-2">O prompt completo</h3>
                  <p className="font-body text-gray-400 leading-relaxed">
                    Junta as decisões, o esqueleto, as regras e a autoconferência num pedido só. Cole numa conversa nova de
                    qualquer IA de texto e receba roteiro, fichas e prompts de imagem, animação e música. Escolha o público:
                    famílias, 3 a 6 anos, 7 a 12 ou jovens.
                  </p>
                </div>
                <a href={promptUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-concafras-gold/40 text-concafras-gold hover:bg-concafras-gold/10 transition-colors whitespace-nowrap self-start md:self-auto">
                  Abrir o prompt <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}

          {tab === 'escada' && (
            <div className="max-w-3xl">
              <p className="font-body text-gray-300 text-lg leading-relaxed mb-6">
                Na oficina, mostramos uma escada de seis degraus, do celular até o Claude. Hoje ela virou o jeito de
                usar este site: para cada coisa que você quiser fazer, há o caminho só no navegador e o caminho com o Claude.
              </p>
              <a href="#dois-jeitos" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-concafras-gold/40 text-concafras-gold hover:bg-concafras-gold/10 transition-colors">
                Ver os dois jeitos de trabalhar <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          )}

          {tab === 'crivo' && (
            <div className="grid lg:grid-cols-2 gap-10">
              <div>
                <h3 className="font-display text-2xl text-white/90 mb-6">Os quatro critérios</h3>
                <div className="space-y-4">{criteria.map(([t, d], i) => <Card key={t} n={i + 1} title={t} text={d} />)}</div>
              </div>
              <div>
                <h3 className="font-display text-2xl text-white/90 mb-6">Na história e nas imagens</h3>
                <ul className="space-y-4">
                  {imageRules.map((r) => (
                    <li key={r} className="flex gap-3 text-gray-300 leading-relaxed"><span className="text-concafras-gold mt-1">✦</span><span>{r}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === 'licoes' && (
            <div>
              <p className="font-body text-gray-400 mb-8 max-w-3xl">O que aprendemos testando de verdade, com erros e acertos, enquanto preparávamos a oficina.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{lessons.map(([t, d]) => <Card key={t} title={t} text={d} />)}</div>
            </div>
          )}

          {tab === 'animacao' && (
            <div className="space-y-14">
              <div>
                <h3 className="font-display text-2xl text-white/90 mb-2">Os 12 princípios da animação</h3>
                <p className="font-body text-gray-500 mb-6 max-w-3xl">Criados pelos animadores clássicos e válidos até hoje. Servem para pedir movimento à IA e para julgar o que ela entrega.</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {principles.map(([t, d], i) => (
                    <div key={t} className="p-4 rounded-lg border border-concafras-blue/20 bg-concafras-navy/30">
                      <p className="font-mono text-xs text-concafras-gold/60 mb-1">{String(i + 1).padStart(2, '0')}</p>
                      <p className="font-display text-white/90">{t}</p>
                      <p className="text-xs text-gray-400 mt-1 leading-snug">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl text-white/90 mb-6">A câmera conta a história</h3>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {shots.map(([t, d]) => (
                    <div key={t} className="p-5 rounded-lg border border-concafras-blue/20 bg-concafras-navy/30">
                      <p className="font-display text-white/90">{t}</p>
                      <p className="text-sm text-gray-400 mt-1">{d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
