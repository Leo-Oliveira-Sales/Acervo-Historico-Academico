import React from 'react';
import { Calendar } from 'lucide-react';
import type { ChronologyEntry } from '../data/chronologies/chronologyUrss';

interface ChapterChronologySectionProps {
  entries: ChronologyEntry[];
  getFontSizeClass: (type?: 'body' | 'heading' | 'quote') => string;
}

/**
 * Cronologia padrão do capítulo (decisão de Leo, 28/12/2026):
 * seção obrigatória em todos os capítulos, exibida ao fim do
 * Capítulo Acadêmico enquanto a aba Ensaio Acadêmico estiver oculta.
 */
export const ChapterChronologySection: React.FC<ChapterChronologySectionProps> = ({ entries, getFontSizeClass }) => {
  if (!entries || entries.length === 0) return null;
  return (
    <section id="chapter-chronology" className="scroll-mt-24 bg-[#161619] p-5 sm:p-7 rounded-xl border border-stone-800 space-y-5 shadow-md max-w-4xl mx-auto w-full box-border">
      <div className="flex items-center gap-3 border-b border-stone-800 pb-3">
        <Calendar className="w-5 h-5 text-amber-400 shrink-0" />
        <div>
          <h3 className={`font-serif font-bold text-stone-100 uppercase tracking-wide ${getFontSizeClass('heading')}`}>
            Cronologia do Capítulo
          </h3>
          <p className="text-xs text-stone-400 font-mono">
            Marcos datados conferidos contra o capítulo, as Crônicas e as fontes ({entries.length} marcos)
          </p>
        </div>
      </div>
      <div className="relative border-l-2 border-stone-800 ml-4 pl-6 space-y-4 pt-2">
        {entries.map((item, idx) => (
          <div key={idx} className="relative group">
            <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-amber-950 border-2 border-amber-500 group-hover:scale-125 transition-transform" />
            <div className="bg-[#121214] p-4 rounded-lg border border-stone-800/80 space-y-1 hover:border-stone-700 transition-colors">
              <span className="text-xs font-mono font-bold text-amber-400 bg-amber-950/50 px-2 py-0.5 rounded border border-amber-800/40 inline-block">
                {item.date}
              </span>
              <p className={`font-serif text-stone-200 leading-relaxed pt-1 ${getFontSizeClass('body')}`}>
                {item.event}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
