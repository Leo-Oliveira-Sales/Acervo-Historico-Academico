import React from 'react';
import { BookOpenCheck } from 'lucide-react';
import type { DossierTopic } from '../types/dossier';

interface ChapterThesisOpeningSectionProps {
  topic: DossierTopic;
  getFontSizeClass: (type?: 'body' | 'heading' | 'quote') => string;
}

/**
 * Abertura do capítulo no padrão aprovado por Leo (28/12/2026):
 * cada capítulo abre com a tese ou mito que será examinado, o consenso
 * acadêmico e o debate, com os especialistas de referência e as fontes
 * primárias que sustentam o exame. Reaproveita os campos já catalogados
 * do capítulo, sem inventar tese nova.
 */
export const ChapterThesisOpeningSection: React.FC<ChapterThesisOpeningSectionProps> = ({ topic, getFontSizeClass }) => {
  if (!topic.academicConsensus && !topic.summary) return null;
  return (
    <section id="chapter-thesis" className="scroll-mt-24 bg-[#161619] p-5 sm:p-7 rounded-xl border border-amber-600/40 space-y-4 shadow-md max-w-4xl mx-auto w-full box-border">
      <div className="flex items-center gap-3 border-b border-stone-800 pb-3">
        <BookOpenCheck className="w-5 h-5 text-amber-400 shrink-0" />
        <div>
          <h3 className={`font-serif font-bold text-stone-100 uppercase tracking-wide ${getFontSizeClass('heading')}`}>
            Tese Examinada neste Capítulo
          </h3>
          <p className="text-xs text-stone-400 font-mono">
            Consenso acadêmico, debate historiográfico e fontes que sustentam o exame
          </p>
        </div>
      </div>
      {topic.summary && (
        <p className={`font-serif text-stone-200 leading-relaxed text-justify ${getFontSizeClass('body')}`}>
          {topic.summary}
        </p>
      )}
      {topic.academicConsensus && (
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold block">
            Consenso e debate entre especialistas
          </span>
          <p className={`font-serif text-stone-300 leading-relaxed text-justify ${getFontSizeClass('body')}`}>
            {topic.academicConsensus}
          </p>
        </div>
      )}
      {topic.historiansInvolved && topic.historiansInvolved.length > 0 && (
        <p className="text-xs sm:text-sm font-serif text-stone-400 leading-relaxed">
          <span className="text-amber-400 font-bold">Especialistas de referência: </span>
          {topic.historiansInvolved.join('; ')}. As obras completas, em padrão ABNT, e os documentos com
          acesso verificado estão na aba Citações e Documentos.
        </p>
      )}
      {topic.primarySources && topic.primarySources.length > 0 && (
        <p className="text-xs sm:text-sm font-serif text-stone-400 leading-relaxed">
          <span className="text-amber-400 font-bold">Fontes primárias do capítulo: </span>
          {topic.primarySources.map((src) => src.title).join('; ')}.
        </p>
      )}
    </section>
  );
};
