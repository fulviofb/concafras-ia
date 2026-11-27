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
      </div>
    </section>
  );
}
