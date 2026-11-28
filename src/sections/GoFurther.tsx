import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { CopyBox, SectionHeader } from '../components/ui';
import LabCatalog from './LabCatalog';
import { elevenlabsAfiliado } from '../data/modalidades';

/* "Para ir além": tudo recolhido. Só abre quem quiser. */

const ferramentas: { nome: string; serve: string; preco: string; url: string }[] = [
  { nome: 'Claude', serve: 'O assistente que trabalha no computador e usa as outras ferramentas por você.', preco: 'Pago', url: 'https://claude.ai/download' },
  { nome: 'Google Flow', serve: 'Imagens e vídeos curtos com o mesmo personagem em todas as cenas. Usado na oficina.', preco: 'Imagem grátis · vídeo com créditos', url: 'https://labs.google/flow' },
  { nome: 'Gemini', serve: 'Conversar, escrever e criar ou editar imagens pedindo em português.', preco: 'Grátis com limite', url: 'https://gemini.google.com' },
  { nome: 'ChatGPT', serve: 'Escrever roteiros, legendas e textos; também cria imagens.', preco: 'Grátis com limite', url: 'https://chatgpt.com' },
  { nome: 'NotebookLM', serve: 'Estudar com os seus livros e textos. Responde citando a fonte e faz resumo em áudio.', preco: 'Grátis', url: 'https://notebooklm.google.com' },
  { nome: 'Canva', serve: 'Montar post, carrossel, convite e vídeo simples com modelos prontos.', preco: 'Grátis · Pro pago', url: 'https://www.canva.com' },
  { nome: 'CapCut', serve: 'Cortar vídeo, juntar cenas e pôr legenda automática.', preco: 'Grátis · recursos pagos', url: 'https://www.capcut.com' },
  { nome: 'ElevenLabs', serve: 'Narração com voz natural em português. Link de afiliado: se você assinar por ele, o autor do site ganha uma comissão e você não paga nada a mais.', preco: 'Grátis com limite · pago', url: elevenlabsAfiliado },
  { nome: 'Suno', serve: 'Criar música com letra a partir de uma descrição.', preco: 'Grátis com créditos diários', url: 'https://suno.com' },
  { nome: 'HeyGen', serve: 'Um apresentador que fala o seu texto.', preco: 'Grátis com poucos minutos', url: 'https://www.heygen.com' },
  { nome: 'Kling', serve: 'Dar movimento a uma imagem.', preco: 'Créditos grátis por dia · pago', url: 'https://klingai.com' },
  { nome: 'Midjourney', serve: 'Imagens artísticas de alta qualidade.', preco: 'Pago', url: 'https://www.midjourney.com' },
];

const estilos: { nome: string; uso: string; img: string }[] = [
  { nome: 'Ilustração', uso: 'Histórias e evangelização infantil.', img: '/images/styles/img_style_illustration.png' },
  { nome: 'Desenho animado', uso: 'Vídeos para crianças.', img: '/images/styles/img_style_animation.png' },
  { nome: '3D', uso: 'Personagens fofos, com cara de filme de animação.', img: '/images/styles/img_style_3drender.png' },
  { nome: 'Cinema', uso: 'Capas e cenas com clima de filme.', img: '/images/styles/img_style_cinematic.png' },
  { nome: 'Retrato', uso: 'Uma pessoa em destaque (criada, nunca alguém real sem autorização).', img: '/images/styles/img_style_portrait.png' },
  { nome: 'Foto antiga', uso: 'Memória e história do movimento espírita.', img: '/images/styles/img_style_analogic.png' },
  { nome: 'Objeto em destaque', uso: 'Um livro, uma lâmpada, um objeto que simboliza a ideia.', img: '/images/styles/img_style_product.png' },
  { nome: 'Foto de anúncio', uso: 'Divulgação de evento com cara profissional.', img: '/images/styles/img_style_commercial.png' },
  { nome: 'Futurista', uso: 'Temas de tecnologia. Use pouco.', img: '/images/styles/img_style_futuristic.png' },
  { nome: 'Infravermelho', uso: 'Efeito artístico de cores trocadas. Raramente útil.', img: '/images/styles/img_style_infrared.png' },
];

const palavras: [string, string, string][] = [
  ['soft light', 'luz suave', 'sombras leves, clima calmo'],
  ['golden hour', 'luz de fim de tarde', 'tons dourados e acolhedores'],
  ['volumetric light', 'raios de luz', 'feixes visíveis entrando pela janela'],
  ['backlit', 'luz por trás', 'contorno iluminado, silhueta'],
  ['rim lighting', 'luz de contorno', 'uma linha de luz na borda da pessoa'],
  ['moody lighting', 'luz dramática', 'mais sombra, clima pensativo'],
  ['cinematic lighting', 'luz de cinema', 'contraste bonito, como em filme'],
  ['dreamy atmosphere', 'clima de sonho', 'suave, um pouco desfocado'],
  ['soft focus', 'foco suave', 'imagem macia, sem detalhes duros'],
  ['bokeh background', 'fundo desfocado', 'destaca quem está na frente'],
  ['shallow depth of field', 'pouca profundidade', 'só o personagem nítido'],
  ['wide shot', 'plano aberto', 'mostra o lugar inteiro'],
  ['medium shot', 'plano médio', 'da cintura para cima'],
  ['close-up', 'plano fechado', 'o rosto ocupa o quadro'],
  ['extreme close-up', 'detalhe', 'só os olhos, as mãos ou um objeto'],
  ["bird's eye view", 'visto de cima', 'câmera no alto, olhando para baixo'],
  ['low angle', 'visto de baixo', 'a câmera olha para cima; dá grandeza'],
  ['symmetrical composition', 'composição simétrica', 'tudo equilibrado dos dois lados'],
  ['watercolor', 'aquarela', 'cores leves, papel aparecendo'],
  ['felt / needle felting', 'feltro', 'bonecos de lã, aconchegantes'],
  ['paper cutout', 'papel recortado', 'camadas de papel colorido'],
  ['children\'s book illustration', 'ilustração de livro infantil', 'traço simples e colorido'],
  ['warm color palette', 'cores quentes', 'amarelos, laranjas, acolhimento'],
  ['pastel colors', 'cores pastel', 'tons claros e delicados'],
  ['vintage tone', 'tom antigo', 'cores desbotadas, ar de memória'],
  ['grainy texture', 'textura granulada', 'parece filme fotográfico'],
  ['motion blur', 'rastro de movimento', 'sensação de velocidade'],
  ['hyper-detailed', 'muitos detalhes', 'tudo nítido (às vezes exagera)'],
];

const prompts: { titulo: string; texto: string }[] = [
  {
    titulo: 'Imagem para convite de palestra',
    texto: 'Ilustração em aquarela de uma sala simples de centro espírita ao entardecer, cadeiras de madeira, janela com luz dourada suave entrando, um vaso de flores brancas sobre a mesa. Clima sereno e acolhedor. Sem pessoas e sem texto. Formato vertical.',
  },
  {
    titulo: 'Cena de evangelização infantil',
    texto: 'Ilustração de livro infantil, traço simples e cores pastel: uma menina de 7 anos dividindo o lanche com um colega no pátio da escola, os dois sorrindo. Luz de manhã. Sem asas, sem auréola, sem nada sobrenatural.',
  },
  {
    titulo: 'Capa para vídeo de estudo',
    texto: 'Um livro aberto sobre uma mesa de madeira, ao lado de uma lâmpada acesa com luz quente. Fundo azul-escuro desfocado. Espaço vazio à esquerda para o título. Estilo foto de objeto em destaque.',
  },
  {
    titulo: 'Personagem para uma série',
    texto: 'Ficha de personagem: menino de 9 anos, cabelo cacheado castanho, camiseta amarela e bermuda azul, em feltro (bonecos de lã). Mostre de frente, de perfil, de costas e três expressões: alegre, pensativo, surpreso. Fundo branco liso.',
  },
  {
    titulo: 'Movimento para uma imagem (vídeo)',
    texto: 'A partir desta imagem: a menina estende o pão para o colega, devagar, e os dois sorriem. A câmera fica parada. Uma ação só, 8 segundos, movimento suave.',
  },
  {
    titulo: 'Abertura de vídeo (vídeo)',
    texto: 'Plano aberto de uma praça de cidade do interior ao amanhecer, a luz dourada vai chegando aos poucos sobre as árvores e os bancos. A câmera avança devagar. Sem pessoas. 8 segundos, clima de paz.',
  },
];

const assistentes: { nome: string; texto: string; url: string; onde: string }[] = [
  { nome: 'Carrossel COPFY', texto: 'Monta carrosséis para o Instagram a partir de contexto, objetivo, público, formato e estilo.', url: 'https://chatgpt.com/g/g-6842f3c344408191bba62bc7569bc025-carrossel-baseado-no-metodo-copfy', onde: 'ChatGPT' },
  { nome: 'Analista Visual Espírita', texto: 'Avalia e sugere melhorias em artes de divulgação: composição, cores e mensagem.', url: 'https://chatgpt.com/g/g-68628607c5dc8191aff7d458384b1d46-analista-visual-espirita', onde: 'ChatGPT' },
  { nome: 'Diretor de Vídeo IA', texto: 'Ajuda a escrever pedidos de vídeo para geradores como Kling e Flow.', url: 'https://gemini.google.com/gem/1LvsTeuhsmSR0LQ_PlGtL0rpOmhlsusfQ?usp=sharing', onde: 'Gemini' },
  { nome: 'Roteirista de Podcast', texto: 'Roteiro completo de episódio: abertura, perguntas e encerramento.', url: 'https://gemini.google.com/gem/1ci6dfBrlSDXPr5do-MomldD4EhgX6x4f?usp=sharing', onde: 'Gemini' },
  { nome: 'Prompt Master', texto: 'Transforma um pedido simples num pedido bem estruturado para qualquer IA.', url: 'https://chatgpt.com/g/g-6834bcfbbfc0819193f6f08bd505aaa6-prompt-master', onde: 'ChatGPT' },
  { nome: 'GPT Arquiteto 2.0', texto: 'Ajuda a criar o seu próprio assistente para uma tarefa da casa espírita.', url: 'https://chatgpt.com/g/g-68ff70e5170881919c30c2fa62616edb-gpt-arquiteto-2-0', onde: 'ChatGPT' },
];

function Gaveta({ titulo, resumo, children }: { titulo: string; resumo: string; children: ReactNode }) {
  const [aberta, setAberta] = useState(false);
  return (
    <div className="border-b border-white/10">
      <button onClick={() => setAberta((v) => !v)} aria-expanded={aberta} className="w-full flex items-center gap-4 py-6 text-left group">
        <div className="flex-1 min-w-0">
          <p className="font-display text-xl md:text-2xl text-white/90 group-hover:text-concafras-gold transition-colors">{titulo}</p>
          <p className="font-body text-sm text-gray-500">{resumo}</p>
        </div>
        <motion.span animate={{ rotate: aberta ? 180 : 0 }} className="flex-shrink-0 rounded-full border border-white/10 p-2">
          <ChevronDown className="w-4 h-4 text-gray-300" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {aberta && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.35 }} className="overflow-hidden">
            <div className="pb-10">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function GoFurther() {
  return (
    <section id="ir-alem" className="relative w-full py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeader kicker="Para ir além" title="Para quem quer" accent="se aprofundar">
          Listas e referências. Não precisa ler para começar: abra só o que interessar.
        </SectionHeader>

        <div className="border-t border-white/10">
          <Gaveta titulo="As ferramentas" resumo="Para que serve cada uma e se é grátis.">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ferramentas.map((f) => (
                <a key={f.nome} href={f.url} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl border border-concafras-blue/25 bg-concafras-navy/40 hover:border-concafras-gold/40 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-display text-lg text-white/90">{f.nome}</p>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-concafras-gold" />
                  </div>
                  <p className="font-body text-sm text-gray-400 leading-snug mb-3">{f.serve}</p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-concafras-gold/70">{f.preco}</p>
                </a>
              ))}
            </div>
          </Gaveta>

          <Gaveta titulo="Estilos visuais" resumo="Dez estilos de imagem e quando usar cada um.">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {estilos.map((e) => (
                <figure key={e.nome} className="rounded-xl overflow-hidden border border-white/10 bg-concafras-navy/40">
                  <img src={e.img} alt={`Exemplo do estilo ${e.nome}`} loading="lazy" className="w-full aspect-[4/5] object-cover" />
                  <figcaption className="p-3">
                    <p className="font-display text-white/90">{e.nome}</p>
                    <p className="font-body text-xs text-gray-400 leading-snug">{e.uso}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Gaveta>

          <Gaveta titulo="Palavras para pedir imagem" resumo="Termos em inglês que as IAs entendem melhor, com o que cada um faz.">
            <p className="font-body text-sm text-gray-400 mb-5 max-w-3xl">Pode pedir em português. Se a IA não entender, use o termo em inglês entre aspas.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6">
              {palavras.map(([en, pt, faz]) => (
                <div key={en} className="py-3 border-b border-white/5">
                  <p className="font-body text-white/90">{pt} <span className="font-mono text-xs text-concafras-accent/80">“{en}”</span></p>
                  <p className="font-body text-sm text-gray-500">{faz}</p>
                </div>
              ))}
            </div>
          </Gaveta>

          <Gaveta titulo="Pedidos de exemplo" resumo="Prontos para copiar e adaptar, já dentro das regras do crivo.">
            <div className="grid md:grid-cols-2 gap-4">
              {prompts.map((p) => (
                <div key={p.titulo}>
                  <p className="font-display text-lg text-white/90 mb-2">{p.titulo}</p>
                  <CopyBox text={p.texto} label="Pedido" />
                </div>
              ))}
            </div>
          </Gaveta>

          <Gaveta titulo="Assistentes prontos" resumo="Assistentes já configurados no ChatGPT e no Gemini.">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {assistentes.map((a) => (
                <a key={a.nome} href={a.url} target="_blank" rel="noopener noreferrer" className="group p-5 rounded-xl border border-concafras-blue/25 bg-concafras-navy/40 hover:border-concafras-gold/40 transition-colors">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <p className="font-display text-lg text-white/90">{a.nome}</p>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-concafras-gold" />
                  </div>
                  <p className="font-body text-sm text-gray-400 leading-snug mb-3">{a.texto}</p>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-concafras-accent/70">{a.onde}</p>
                </a>
              ))}
            </div>
          </Gaveta>

          <Gaveta titulo="Lab Mídia IA (técnico)" resumo="Catálogo de projetos de código aberto, para quem programa.">
            <LabCatalog />
          </Gaveta>
        </div>
      </div>
    </section>
  );
}
