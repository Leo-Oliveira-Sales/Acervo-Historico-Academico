import React from 'react';
import { BookMarked, ExternalLink } from 'lucide-react';
import type { VerifiedLink } from '../data/verifiedLinksDatabase';

interface ChapterSourcesUnionSectionProps {
  /** Referências já estruturadas (capítulo, ensaio, abas extras estruturadas). */
  structuredReferences: string[];
  /** Textos brutos onde as referências vivem em listas (dossiê de pesquisa, extras em texto). */
  rawTextsWithReferences: string[];
  /** Links verificados de documentos/obras deste capítulo. */
  verifiedLinks: VerifiedLink[];
  getFontSizeClass: (type?: 'body' | 'heading' | 'quote') => string;
}

const normalizeKey = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .slice(0, 90);

/**
 * Extrai entradas bibliográficas de um texto bruto: linhas de lista com
 * forma de referência (SOBRENOME, Nome ... ano) e linhas sob cabeçalhos
 * de Bibliografia/Referências. Nada é inventado: só o que já está no texto.
 */
export const extractReferenceLines = (rawText: string): string[] => {
  if (!rawText) return [];
  const lines = rawText.split('\n');
  const found: string[] = [];
  let inReferenceSection = false;
  for (const rawLine of lines) {
    const line = rawLine.replace(/^[\s>*#-]+/, '').replace(/\*\*/g, '').trim();
    if (!line) continue;
    const lower = line.toLowerCase();
    if (/^(#{1,6}\s*)?(bibliografia|referências|referencias|fontes e bibliografia|obras citadas)/.test(lower) && line.length < 90) {
      inReferenceSection = true;
      continue;
    }
    if (/^#{1,6}\s/.test(rawLine.trim()) && !/bibliografia|referências|referencias/.test(lower)) {
      inReferenceSection = false;
    }
    const looksLikeReference =
      /^[A-ZÀ-ÖØ-Þ][A-ZÀ-ÖØ-Þ' -]{1,40},\s/.test(line) && /\b(1[5-9]\d{2}|20[0-2]\d)\b/.test(line) && line.length > 25;
    if (looksLikeReference || (inReferenceSection && line.length > 25 && /\b(1[5-9]\d{2}|20[0-2]\d)\b/.test(line))) {
      found.push(line.replace(/\s+/g, ' '));
    }
  }
  return found;
};

/**
 * União de fontes do capítulo (regra de Leo, 28/12/2026): a aba
 * Citações e Documentos contém todas as citações, fontes e documentos
 * usados na construção do capítulo — capítulo acadêmico, ensaio,
 * dossiê de pesquisa e abas extras — sem fonte faltante nem órfã,
 * com referências em ABNT e links verificados de acesso.
 */
export const ChapterSourcesUnionSection: React.FC<ChapterSourcesUnionSectionProps> = ({
  structuredReferences,
  rawTextsWithReferences,
  verifiedLinks,
  getFontSizeClass,
}) => {
  const seen = new Set<string>();
  const unionReferences: string[] = [];
  const push = (ref: string) => {
    const clean = ref.replace(/\s+/g, ' ').trim();
    if (clean.length < 12) return;
    const key = normalizeKey(clean);
    if (!key || seen.has(key)) return;
    seen.add(key);
    unionReferences.push(clean);
  };
  structuredReferences.forEach(push);
  rawTextsWithReferences.forEach((text) => extractReferenceLines(text).forEach(push));
  unionReferences.sort((a, b) => a.localeCompare(b, 'pt-BR'));

  if (unionReferences.length === 0 && verifiedLinks.length === 0) return null;

  return (
    <section id="cit-fontes-uniao" className="scroll-mt-24 bg-[#161619] p-5 sm:p-7 rounded-xl border border-stone-800 space-y-5 shadow-md max-w-4xl mx-auto w-full box-border">
      <div className="flex items-center gap-3 border-b border-stone-800 pb-3">
        <BookMarked className="w-5 h-5 text-amber-400 shrink-0" />
        <div>
          <h3 className={`font-serif font-bold text-stone-100 uppercase tracking-wide ${getFontSizeClass('heading')}`}>
            Fontes Completas do Capítulo
          </h3>
          <p className="text-xs text-stone-400 font-mono">
            União das fontes usadas no capítulo acadêmico, no ensaio, no dossiê de pesquisa e nas abas extras,
            em padrão ABNT ({unionReferences.length} referências)
          </p>
        </div>
      </div>

      {unionReferences.length > 0 && (
        <ul className="space-y-2.5">
          {unionReferences.map((ref, idx) => (
            <li key={idx} className={`font-serif text-stone-300 leading-relaxed pl-4 -indent-4 ${getFontSizeClass('body')}`}>
              {ref}
            </li>
          ))}
        </ul>
      )}

      {verifiedLinks.length > 0 && (
        <div className="space-y-3 pt-2 border-t border-stone-800">
          <h4 className="text-xs font-mono uppercase tracking-widest text-amber-400 font-bold">
            Documentos e obras com acesso verificado ({verifiedLinks.length})
          </h4>
          <ul className="space-y-2.5">
            {verifiedLinks.map((link, idx) => (
              <li key={idx} className={`font-serif leading-relaxed ${getFontSizeClass('body')}`}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-300 hover:text-amber-200 underline decoration-amber-700/60 underline-offset-2 inline-flex items-baseline gap-1.5"
                >
                  <span>{link.title}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 self-center" />
                </a>
                {link.note && <span className="text-stone-400"> — {link.note}</span>}
              </li>
            ))}
          </ul>
          <p className="text-xs text-stone-500 font-serif leading-relaxed">
            PDF somente público/oficial; obra protegida entra com link oficial de acesso (editora, DOI ou biblioteca).
            Documento sem fac-símile público localizado permanece catalogado acima com arquivo e cota, sem link inventado.
          </p>
        </div>
      )}
    </section>
  );
};
