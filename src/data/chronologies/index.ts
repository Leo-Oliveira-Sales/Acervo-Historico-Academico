import { CHRONOLOGY_URSS, ChronologyEntry } from './chronologyUrss';
import { CHRONOLOGY_IDEOLOGIAS } from './chronologyIdeologias';
import { CHRONOLOGY_GUERRAS } from './chronologyGuerras';

export type { ChronologyEntry };

/**
 * Cronologia padrão de todos os capítulos com conteúdo das 3 coleções
 * (decisão de Leo, 28/12/2026). Guerras 11–20 (ids 211–220) ainda não
 * têm capítulo escrito; a cronologia deles nasce com o capítulo, na
 * fase de escrita da Segunda Guerra.
 */
export const CHRONOLOGY_BY_TOPIC: Record<number, ChronologyEntry[]> = {
  ...CHRONOLOGY_URSS,
  ...CHRONOLOGY_IDEOLOGIAS,
  ...CHRONOLOGY_GUERRAS,
};
