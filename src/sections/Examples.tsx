import { motion } from 'framer-motion';
import { MidiaView, SectionHeader } from '../components/ui';
import type { Midia } from '../data/modalidades';

type Item = {
  titulo: string;
  oque: string;
  caminho: string;
  custo?: string;
  erro?: string;
  midia: Midia;
  largo?: boolean;
};

const itens: Item[] = [
  {
    titulo: 'O Prato Azul',
    oque: 'Curta de 40 segundos feito pela turma da oficina na Reunião Ismael, votando cada decisão pelo celular.',
    caminho: 'Método da oficina: sete decisões votadas, fichas aprovadas em imagem e só depois a animação.',
    midia: { tipo: 'video', src: '/exemplos/prato-azul.mp4', poster: '/exemplos/prato-azul.jpg' },
    largo: true,
  },
  {
    titulo: 'A orla e o linho',
    oque: 'A cura da mulher que tocou as vestes de Jesus, em aquarela, com narração e trilha.',
    caminho: 'Com o Claude: roteiro, storyboard em aquarela, vozes, trilha e montagem.',
    erro: 'O primeiro rascunho em movimento foi reprovado: imagens paradas, gente igual, história confusa. Virou lição da oficina.',
    midia: { tipo: 'video', src: '/exemplos/orla-e-linho.mp4', poster: '/exemplos/orla-e-linho.jpg' },
    largo: true,
  },
  {
    titulo: 'Jesus é o Presente',
    oque: 'Canção de Natal para crianças, com a letra na tela. Trecho do animatic, antes da animação final.',
    caminho: 'Com o Claude: música feita com IA, cenas geradas no Google Flow e montagem com a letra no tempo certo.',
    midia: { tipo: 'video', src: '/exemplos/jesus-presente.mp4', poster: '/exemplos/jesus-presente.jpg' },
  },
  {
    titulo: 'Lumi, o ensaio',
    oque: 'Quatro cenas de teste para preparar a oficina.',
    caminho: 'Fichas e cenas no Google Flow.',
    custo: '7 gerações de vídeo, 3 reprovadas, 210 créditos. As imagens não gastaram nenhum.',
    midia: { tipo: 'video', src: '/exemplos/lumi-ensaio.mp4', poster: '/exemplos/lumi-ensaio.jpg' },
  },
  {
    titulo: 'O erro também ensina: antes',
    oque: 'Primeira tentativa da cena 2. O personagem saiu gigante perto do cenário.',
    caminho: 'Google Flow, pedido sem cuidar da escala.',
    erro: 'Reprovada. A escala não foi acertada na imagem antes de animar.',
    midia: { tipo: 'video', src: '/exemplos/lumi-reprovada.mp4', poster: '/exemplos/lumi-reprovada.jpg' },
  },
  {
    titulo: 'O erro também ensina: depois',
    oque: 'Terceira tentativa da mesma cena, aprovada.',
    caminho: 'O cenário foi ajustado em volta do personagem: objeto grande na frente, prédio pequeno ao fundo.',
    erro: 'Lição: o personagem tem tamanho fixo; quem se ajusta é o cenário.',
    midia: { tipo: 'video', src: '/exemplos/lumi-aprovada.mp4', poster: '/exemplos/lumi-aprovada.jpg' },
  },
  {
    titulo: 'Eurípedes em quatro estilos',
    oque: 'O mesmo personagem em feltro, Pixar, LEGO e aquarela, para escolher o visual do vídeo da oficina.',
    caminho: 'Com o Claude, gerado no próprio computador a partir de uma ficha.',
    custo: 'Grátis: cada imagem levou cerca de 20 segundos numa placa de vídeo comum.',
    midia: { tipo: 'imagens', srcs: ['feltro', 'pixar', 'lego', 'aquarela'].map((n) => `/exemplos/euripedes-${n}.webp`) },
  },
  {
    titulo: 'Eurípedes apresentando',
    oque: 'O boneco de feltro com gesto, em fundo verde, para entrar sobre outro vídeo.',
    caminho: 'Com o Claude, animado no próprio computador.',
    erro: 'Pedir "não gesticule" fazia o boneco abrir os braços. Para uma fala parada, o certo é não falar de gesto no pedido.',
    midia: { tipo: 'video', src: '/exemplos/euripedes-gesto.mp4', poster: '/exemplos/euripedes-gesto.jpg', vertical: true },
  },
];

type Licao = { titulo: string; texto: string; antes: string; depois?: string; sozinho?: 'funcionou' | 'falhou' };

const licoes: Licao[] = [
  {
    titulo: 'Diga o que deve ficar parado',
    texto: 'Sem aviso, a estrela voou até a janela e sumiu. Com a frase "a estrela fica onde está", ela ficou no lugar.',
    antes: 'S02_n1',
    depois: 'S02_r1',
  },
  {
    titulo: 'Trave o que não pode mudar',
    texto: 'A menina abria os olhos e a boca. Com "olhos fechados o tempo todo", ficou serena do começo ao fim.',
    antes: 'S04_n1',
    depois: 'S04_r1',
  },
  {
    titulo: 'Câmera de lado não funciona bem',
    texto: 'O deslize lateral virou zoom e deformou as mãos; com a câmera parada, as palmas saíram certas. Avançar, olhar por cima do ombro e subir funcionam. Deslizar de lado e recuar falharam em todos os testes.',
    antes: 'S06_n1',
    depois: 'S06_r1',
  },
  {
    titulo: 'Dê o primeiro e o último quadro',
    texto: 'Quando o gerador recebe a imagem do começo e a do fim, só preenche o caminho. Aqui o presépio de brinquedo vira o estábulo de verdade. Funcionou nas 3 vezes em que foi testado.',
    antes: 'S09_f1',
    sozinho: 'funcionou',
  },
  {
    titulo: 'Não use termos técnicos de câmera',
    texto: 'O pedido dizia "truck left" (deslizar a câmera para a esquerda, no inglês do cinema). A IA entendeu "caminhão" e pôs um na cena. Descreva o movimento com palavras simples.',
    antes: 'S15_e1',
    sozinho: 'falhou',
  },
];

function Clipe({ id, rotulo, bom }: { id: string; rotulo: string; bom: boolean }) {
  return (
    <figure className="flex-1 min-w-0">
      <video
        src={`/exemplos/anim-${id}.mp4`}
        poster={`/exemplos/anim-${id}.jpg`}
        controls
        muted
        loop
        playsInline
        preload="none"
        className="w-full rounded-lg border border-white/10 bg-black"
      />
      <figcaption className={`mt-1.5 font-mono text-[11px] uppercase tracking-wider ${bom ? 'text-emerald-400/90' : 'text-rose-400/90'}`}>
        {rotulo}
      </figcaption>
    </figure>
  );
}

export default function Examples() {
  return (
    <section id="exemplos" className="relative w-full py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeader kicker="Exemplos" title="Feito de" accent="verdade">
          Trabalhos reais, com o caminho usado, quanto custou e o que deu errado. Os erros ficam porque também ensinam.
        </SectionHeader>

        <div className="grid md:grid-cols-2 gap-6">
          {itens.map((it, i) => (
            <motion.figure
              key={it.titulo}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.1 }}
              className={`rounded-2xl border border-concafras-blue/25 bg-concafras-navy/40 p-4 md:p-5 ${it.largo ? 'md:col-span-2' : ''}`}
            >
              <MidiaView midia={it.midia} titulo={it.titulo} />
              <figcaption className="mt-4 space-y-1.5">
                <p className="font-display text-xl text-white/90">{it.titulo}</p>
                <p className="font-body text-gray-300 leading-relaxed">{it.oque}</p>
                <p className="font-body text-sm text-gray-400"><span className="text-concafras-gold/80">Caminho:</span> {it.caminho}</p>
                {it.custo && <p className="font-body text-sm text-gray-400"><span className="text-concafras-gold/80">Custo:</span> {it.custo}</p>}
                {it.erro && <p className="font-body text-sm text-gray-400"><span className="text-concafras-accent/90">O que deu errado:</span> {it.erro}</p>}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <div className="mt-20">
          <h3 className="font-display text-3xl md:text-4xl font-light text-white/90 mb-3">
            Lições de animação, <span className="italic text-concafras-accent/80">antes e depois</span>
          </h3>
          <p className="font-body text-gray-400 max-w-3xl mb-10">
            Testes feitos ao animar o clipe <em>Jesus é o Presente</em>: o mesmo plano pedido de jeitos diferentes. Cada par mostra
            o erro e a correção. Valem para o Google Flow e para os outros geradores de vídeo.
          </p>
          <div className="space-y-6">
            {licoes.map((l, i) => (
              <motion.div
                key={l.titulo}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45 }}
                className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-5 items-center rounded-2xl border border-concafras-blue/25 bg-concafras-navy/40 p-4 md:p-5"
              >
                <div>
                  <p className="font-mono text-xs text-concafras-gold/70 mb-1">{String(i + 1).padStart(2, '0')}</p>
                  <p className="font-display text-xl text-white/90 mb-2">{l.titulo}</p>
                  <p className="font-body text-gray-400 leading-relaxed">{l.texto}</p>
                </div>
                <div className="flex gap-3">
                  {l.depois ? (
                    <>
                      <Clipe id={l.antes} rotulo="antes: falhou" bom={false} />
                      <Clipe id={l.depois} rotulo="depois: certo" bom />
                    </>
                  ) : (
                    <Clipe id={l.antes} rotulo={l.sozinho ?? ''} bom={l.sozinho === 'funcionou'} />
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
