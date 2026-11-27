import { motion } from 'framer-motion';
import { BookOpen, Eye, HeartHandshake, Sun } from 'lucide-react';
import { SectionHeader } from '../components/ui';

const regras = [
  ['A mensagem vem primeiro', 'Antes de abrir qualquer ferramenta, escreva numa frase o que você quer deixar no coração de quem vê.'],
  ['Imagem antes do vídeo', 'Imagem é barata e vídeo é caro. Acerte tudo na imagem e só depois dê movimento.'],
  ['O crivo é seu', 'A IA faz as peças e erra com confiança. Quem confere e decide é você.'],
];

const selos = [
  { nome: 'Fidelidade', texto: 'Toda citação é conferida na obra. Nada de autor ou livro inventado.', Icon: BookOpen },
  { nome: 'Transparência', texto: 'Dizer o que foi feito com IA, sempre.', Icon: Eye },
  { nome: 'Respeito', texto: 'Às pessoas e à espiritualidade. Nenhum rosto, voz ou mensagem de alguém sem autorização.', Icon: HeartHandshake },
  { nome: 'Serenidade', texto: 'Nada de susto, castigo, culpa ou exagero.', Icon: Sun },
];

export default function BeforeStart() {
  return (
    <section id="antes" className="relative w-full py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-6xl mx-auto">
        <SectionHeader kicker="Antes de começar" title="Três regras" accent="de ouro">
          Valem para qualquer ferramenta, com ou sem o Claude.
        </SectionHeader>

        <ol className="grid md:grid-cols-3 gap-5 mb-20">
          {regras.map(([t, d], i) => (
            <motion.li
              key={t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.25 }}
              className="relative p-7 rounded-2xl border border-concafras-blue/25 bg-concafras-navy/40"
            >
              <span className="font-display text-6xl text-concafras-gold/25 absolute top-3 right-5" aria-hidden="true">
                {i + 1}
              </span>
              <h3 className="font-display text-2xl text-white/90 mb-3 pr-10">{t}</h3>
              <p className="font-body text-gray-400 leading-relaxed">{d}</p>
            </motion.li>
          ))}
        </ol>

        <h3 className="font-display text-2xl md:text-3xl text-white/90 mb-2">O crivo: quatro selos</h3>
        <p className="font-body text-gray-500 mb-8">Antes de publicar, o trabalho precisa passar nos quatro.</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {selos.map(({ nome, texto, Icon }, i) => (
            <motion.div
              key={nome}
              initial={{ opacity: 0.15, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.35 }}
              className="p-5 md:p-6 rounded-2xl border border-concafras-gold/25 bg-gradient-to-b from-concafras-gold/[0.07] to-transparent text-center"
            >
              <motion.div
                initial={{ boxShadow: '0 0 0px rgba(212,168,83,0)' }}
                whileInView={{ boxShadow: '0 0 28px rgba(212,168,83,0.35)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.35 }}
                className="mx-auto mb-4 w-14 h-14 rounded-full border border-concafras-gold/50 flex items-center justify-center"
              >
                <Icon className="w-6 h-6 text-concafras-gold" aria-hidden="true" />
              </motion.div>
              <p className="font-display text-lg text-white/90 mb-1">{nome}</p>
              <p className="font-body text-sm text-gray-400 leading-snug">{texto}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
