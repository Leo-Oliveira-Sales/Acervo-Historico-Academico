// Links novos verificados em 28/12/2026 para a aba Citações e Documentos.
// Fonte: links-por-capitulo-citacoes-documentos.md (URLs transcritas exatamente como verificadas).
// Chave = topic id do capítulo (URSS 1–19; Ideologias 101–113; Guerras 201–210).

export interface VerifiedLink {
  title: string;
  url: string;
  note?: string;
}

export const VERIFIED_LINKS_BY_TOPIC: Record<number, VerifiedLink[]> = {
  // URSS
  // URSS 01 — Revolução Russa 1917
  1: [
    { title: "EuroDocs/BYU — Russia: Revolution (Teses de Abril, Decreto da Paz)", url: "https://eudocs.lib.byu.edu/index.php/Russia:_Revolution", note: "Biblioteca digital universitária, documentos primários." },
    { title: "WWI Document Archive/BYU — 1917 Documents", url: "https://wwi.lib.byu.edu/index.php/1917_Documents", note: "Coleção documental 1917." },
  ],
  // URSS 02 — Lenin e Bolchevismo
  2: [
    { title: "Lenin, Cartas de Longe, carta 4 (Marxists.org)", url: "https://www.marxists.org/archive/lenin/works/1917/lfafar/fourth.htm", note: "Texto primário, domínio público." },
    { title: "Lenin, Imperialismo e a cisão do socialismo, 1916 (Marxists.org)", url: "https://www.marxists.org/archive/lenin/works/1916/oct/x01.htm", note: "Texto primário." },
  ],
  // URSS 03 — Stalin e Grande Terror
  3: [
    { title: "Werth — The NKVD Mass Secret Operation nº 00447, 1937–1938 (Sciences Po)", url: "https://www.sciencespo.fr/mass-violence-war-massacre-resistance/en/document/nkvd-mass-secret-national-operations-august-1937-november-1938.html", note: "Estudo da Operação 00447; operações nacionais tratadas em Mass Crimes under Stalin (Sciences Po)." },
    { title: "Werth — Mass Crimes under Stalin, 1930–1953 (Sciences Po)", url: "https://www.sciencespo.fr/mass-violence-war-massacre-resistance/en/document/mass-crimes-under-stalin-1930-1953.html", note: "Inclui operações nacionais do Grande Terror." },
    { title: "Map of Memory — Great Terror 1937–1938", url: "https://en.mapofmemory.org/great-terror-1937-1938", note: "Memorial/arquivo de lugares e vítimas." },
  ],
  // URSS 04 — Perseguição Religiosa, Científica e Censura
  4: [
    { title: "LOC — Revelations from the Russian Archives: campanhas antirreligiosas/censura", url: "https://www.loc.gov/exhibits/archives/intn.html", note: "Library of Congress, exposição com documentos." },
    { title: "Zaslavsky, Censorship in the Soviet Union, Society 2022 (DOI)", url: "https://doi.org/10.1007/s12115-022-00721-z", note: "Artigo científico, link oficial DOI (resumo; texto integral pode exigir acesso; Springer Nature em erro 503 na conferência, retestar em janeiro)." },
    { title: "Zaslavsky, Censorship in the Soviet Union — acesso alternativo oficial Springer Professional (resumo)", url: "https://www.springerprofessional.de/en/censorship-in-the-soviet-union/23086578", note: "Mesmo artigo, Society 2022; resumo aberto, texto integral pode exigir acesso." },
  ],
  // URSS 05 — Economia e Sociedade
  5: [
    { title: "Davies, Harrison & Wheatcroft — The Economic Transformation of the Soviet Union, 1913–1945 (Cambridge UP)", url: "https://www.cambridge.org/core/books/economic-transformation-of-the-soviet-union-19131945/4E8FDD10A13D1ADABF12C130A05607AF", note: "Obra central, página oficial da editora (resumo/sumário; texto integral pode exigir acesso)." },
  ],
  // URSS 06 — Expansão e Ocupações
  6: [
    { title: "Protocolo secreto adicional, 23/08/1939 — esferas, Bálticos, Bessarábia (Avalon/Yale)", url: "https://avalon.law.yale.edu/20th_century/addsepro.asp", note: "Documento primário." },
  ],
  // URSS 07 — Crises e Dissolução
  7: [
    { title: "Office of the Historian — Collapse of the Soviet Union", url: "https://history.state.gov/milestones/1989-1992/collapse-soviet-union", note: "Página oficial aposentada/sem manutenção." },
  ],
  // URSS 08 — Stalin, Hitler e Nazismo: Pactos
  8: [
    { title: "Pacto de não agressão germano-soviético, Blue Book (Avalon/Yale)", url: "https://avalon.law.Yale.edu/wwii/blbk61.asp", note: "Texto do pacto." },
    { title: "Protocolo confidencial, 28/09/1939 (Avalon via Britannica primary source)", url: "https://cdn.britannica.com/primary_source/avalon/20th_century/conproto.asp", note: "Documento primário (Avalon via Britannica)." },
  ],
  // URSS 09 — Comunismo e Fascismo
  9: [
    { title: "Artigo Cambridge 2022 sobre fascismo/comunismo (DOI)", url: "https://doi.org/10.1017/S0010417521000384", note: "Artigo científico, DOI oficial (resumo; texto integral pode exigir acesso); não substitui a obra central." },
  ],
  // URSS 10 — Cooperação Militar Teuto-Soviética
  10: [
    { title: "Tratado de Rapallo, 16/04/1922 — texto (GHDI)", url: "https://germanhistorydocs.org/en/weimar-germany-1918-1933/german-russian-treaty-of-rapallo-april-16-1922", note: "Documento primário traduzido, fonte citada Avalon/Reichs-Gesetzblatt." },
  ],
  // URSS 11 — Gulag
  11: [
    { title: "Hoover Institution — Prisons and Forced Labor (guia de arquivo)", url: "https://guides.hoover.org/c.php?g=1410647&p=10446428", note: "Guia arquivístico." },
    { title: "Hoover — Gulag: Life Inside", url: "https://www.hoover.org/research/gulag-life-inside", note: "Página oficial de pesquisa/exposição." },
  ],
  // URSS 12 — Fomes / Holodomor
  12: [
    { title: "Resolução sobre coletas de grãos, 14/12/1932 (HREC)", url: "https://education.holodomor.ca/teaching-materials/primary-documents/resolution-of-cc-aucpb-and-ussr-snk-on-grain-procurements-in-ukraine-the-northern-caucasus-and-the-western-oblast/", note: "Documento primário, com cotas RGASPI/TsDAHO." },
    { title: "Pyrih — Holodomor (PDF público HREC)", url: "https://education.holodomor.ca/wp-content/uploads/2017/09/Pyrih-Holodomor-Book_ENG_June2011.pdf", note: "PDF público oficial do centro." },
  ],
  // URSS 13 — Katyn
  13: [
    { title: "IPN — decisão CEDH Janowiec (Katyn)", url: "https://katyn.ipn.gov.pl/download/42/13579/Decyzjaodopuszcalnosci.pdf", note: "PDF oficial; cita Beria 05/03/1940, Shelepin 03/03/1959 e 21.857 vítimas." },
    { title: "Yale UP — Katyn (página da obra; página antiga com aviso)", url: "https://drupal.yalebooks.yale.edu/book/9780300195477/katyn", note: "Editora oficial; página antiga, com aviso." },
  ],
  // URSS 14 — Nacionalidades e Deportações
  14: [
    { title: "MFA Ucrânia — deportação dos tártaros da Crimeia, 1944", url: "https://usa.mfa.gov.ua/en/news/22718-deportacija-krimsykih-tatar-1944-r-ta-zahodi-shho-vzhivajutysya-uryadom-ukrajini-z-metoju-oblashtuvannya-ta-integraciji-v-ukrajinsyke-suspilystvo-kolishnih-deportovanihkrimsykih-tatar", note: "Fonte oficial estatal." },
  ],
  // URSS 15 — Guerra Fria e Espionagem
  15: [
    { title: "CIA/CSI — Venona: Soviet Espionage and the American Response, 1939–1957", url: "https://www.cia.gov/resources/csi/books-monographs/venona/", note: "Página oficial com PDFs desclassificados." },
    { title: "CIA — Venona Part II: Selected Messages 1939–1957 (PDF público oficial)", url: "https://cia.gov/resources/csi/static/Venona-Part-II-Selected-Messages-1939-1957.pdf", note: "Mensagens primárias." },
  ],
  // URSS 16 — Dissidência e Samizdat
  16: [
    { title: "NSArchive/GWU — Alexeyeva e o movimento dissidente (NSAEBB387)", url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB387/", note: "Documentos desclassificados." },
    { title: "NSArchive/GWU — Moscow Helsinki Group, 30 anos (NSAEBB191)", url: "https://nsarchive2.gwu.edu/NSAEBB/NSAEBB191/index.htm", note: "Documentos." },
    { title: "Bukovsky Archive — relatório KGB 15/11/1976 (trad. Savranskaya/NSArchive)", url: "https://bukovsky-archive.com/2018/09/12/15-november-1976/", note: "Documento primário traduzido." },
  ],
  // URSS 17 — Propaganda e Agitprop
  17: [
    { title: "Brandenberger — catálogo Stanford/Hoover-Yale (biblioteca)", url: "https://searchworks.stanford.edu/view/13037498", note: "Registro bibliográfico oficial." },
    { title: "Introdução do autor, Univ. of Richmond (PDF/página acadêmica)", url: "http://scholarship.richmond.edu/bookshelf/58", note: "Texto acadêmico aberto." },
  ],
  // URSS 18 — Intervenções no Bloco Oriental
  18: [
    { title: "Wilson Center — Looking Back at the Cold War: 1956", url: "https://www.wilsoncenter.org/article/looking-back-the-cold-war-1956", note: "Artigo oficial do centro (Hungria, Polônia, doutrina Brezhnev avant la lettre)." },
    { title: "Wilson Center CWIHP Bulletin 2 — Inside the Warsaw Pact (1956/1968)", url: "https://www.wilsoncenter.org/sites/default/files/media/documents/publication/ACF1C1.pdf", note: "Boletim com documentos traduzidos." },
  ],
  // URSS 19 — Crise do Sistema Soviético 1970–1985
  19: [
    { title: "Rutland — The Politics of Economic Stagnation in the Soviet Union (registro, Univ. of Wisconsin Library)", url: "https://search.library.wisc.edu/catalog/999698010902121", note: "Biblioteca universitária." },
    { title: "Grossman — The Second Economy of the USSR, 1977 (Duke University)", url: "https://public.econ.duke.edu/webfiles/treml/grossman.294", note: "Artigo clássico integral em biblioteca digital universitária." },
    { title: "Easterly e Fischer — The Soviet Economic Decline, 1995 (registro RePEc)", url: "https://EconPapers.repec.org/RePEc:oup:wbecrv:v:9:y:1995:i:3:p:341-71", note: "Registro bibliográfico oficial do artigo do Banco Mundial." },
    { title: "Harrison — How Much Did the Soviets Really Spend on Defence?, 2003 (Warwick, PDF)", url: "https://wrap-test.warwick.ac.uk/1527/1/WRAP_Harrison_twerp662.pdf", note: "PDF acadêmico sobre estimativas de gastos militares." },
    { title: "Ata Final de Helsinque, 1975 (OSCE, PDF oficial)", url: "https://news.osce.org/sites/default/files/f/documents/5/c/39501_1.pdf", note: "Documento primário integral, Princípio VII." },
    { title: "CIA — The Costs of Soviet Involvement in Afghanistan, 1987 (desclassificado)", url: "https://archive.org/details/cia-readingroom-document-cia-rdp08s01350r000300950001-0", note: "Estimativa desclassificada com método declarado." },
    { title: "Allen — Farm to Factory, 2003 (Princeton University Press)", url: "https://press.princeton.edu/books/ebook/9781400832552/farm-to-factory", note: "Página oficial da editora." },
    { title: "Davis e Feshbach — Rising Infant Mortality in the USSR, 1980 (HathiTrust)", url: "https://catalog.hathitrust.org/Record/007402201", note: "Registro bibliotecário com texto integral (full view)." },
    { title: "Eberstadt — The Health Crisis in the USSR, 1981 (New York Review of Books)", url: "https://www.nybooks.com/articles/1981/02/19/the-health-crisis-in-the-ussr/", note: "Artigo-resenha de Davis e Feshbach, 19 fev. 1981." },
    { title: "Gaidar — Collapse of an Empire, 2007 (Brookings)", url: "https://www.brookings.edu/books/collapse-of-an-empire/1160", note: "Página oficial da editora; capítulo 1 em PDF público no mesmo domínio." },
    { title: "Kim — Informal Economy Activities of Soviet Households, 2003 (Warwick, PDF)", url: "https://warwick.ac.uk/fac/soc/economics/staff/mharrison/archive/persa/026fulltext.pdf", note: "PDF público universitário; artigo em Journal of Comparative Economics, 2003." },
    { title: "Treml — Gorbachev's Anti-Drinking Campaign, 1987 (Duke University)", url: "https://public.econ.duke.edu/webfiles/treml/noble-ex.294", note: "Texto público na instituição do autor." },
    { title: "Voslensky — Nomenklatura, 1984 (registro NYPL)", url: "https://www.nypl.org/research/research-catalog/bib/b10884095", note: "Registro bibliotecário da edição Doubleday, 1984." },
    { title: "Zaslavskaya — The Novosibirsk Report, 1984 (verbete de referência)", url: "https://www.encyclopedia.com/history/encyclopedias-almanacs-transcripts-and-maps/novosibirsk-report", note: "Sem link oficial do artigo em Survey localizado; verbete acadêmico com a referência. Paginação citada como p. 83-109 ou 88-108 conforme a fonte." },
    { title: "CIA — Financing Soviet Imports from the Developed West, fev. 1973 (desclassificado)", url: "https://archive.org/download/cia-readingroom-document-cia-rdp85t00875r001700050011-3/cia-rdp85t00875r001700050011-3_text.pdf", note: "Memorando ER IM 73-13; fonte da Crônica 1, 28 milhões de toneladas." },
    { title: "Gorbachev — discurso de renúncia, 25 dez. 1991 (Michigan State University)", url: "https://soviethistory.msu.edu/1991/end-of-the-soviet-union/end-of-the-soviet-union-texts/gorbachev-resigns-as-president/", note: "Texto integral com fonte indicada; Crônicas 5 e 6." },
    { title: "Politburo e crise polonesa, 1980–1981 (Wilson Center, PDF)", url: "http://afghanistan.wilsoncenter.org/sites/default/files/media/documents/publication/ACF56F.PDF", note: "22 documentos, 15 atas do Politburo; Crônica 6, Solidariedade." },
    { title: "Sakharov — declaração de 27 jan. 1980 (fonte primária)", url: "https://www.sakharov.space/lib/statement-of-27-january-1980", note: "Relato do exílio para Gorki; Crônica 7." },
    { title: "Boicote às Olimpíadas de Moscou, 1980 (FRUS, documento oficial)", url: "https://history.state.gov//historicaldocuments/frus1977-80v06/d259", note: "Telegrama e carta de Carter, 20 jan. 1980; Crônica 8." },
    { title: "CIA — The Brezhnev Food Program, 1982 (desclassificado)", url: "https://archive.org/download/cia-readingroom-document-0000496809/0000496809_text.pdf", note: "Análise contemporânea do Programa Alimentar de maio de 1982; Crônica 9." },
  ],
  // Ideologias
  // Ideologias 01 — Iluminismo e Pensamento Moderno
  101: [
    { title: "Rousseau — The Social Contract and Discourses (Liberty Fund, Online Library of Liberty)", url: "https://oll.libertyfund.org/titles/638", note: "Edição de domínio público em biblioteca digital." },
      {"title": "BAYLE, Pierre. Obras em Wikisource francês, incluindo Pensées diverses, Dictionnaire e Commentaire philosophique", "url": "http://fr.wikisource.org/wiki/Pierre_Bayle", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "BECCARIA, Cesare. Of the punishment of death, capítulo sobre pena de morte em tradução inglesa antiga. University of Texas at Austin", "url": "https://www.laits.utexas.edu/poltheory/beccaria/delitti/delitti.c28.html", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "CHÂTELET, Émilie du. Biografia e bibliografia em MacTutor History of Mathematics, University of St Andrews", "url": "https://mathshistory.st-andrews.ac.uk/Biographies/Chatelet/", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "CONDORCET, Jean-Antoine-Nicolas de Caritat de. Esquisse d'un tableau historique des progrès de l'esprit humain, edição Daunou de 1795, transcrição a partir de exemplar", "url": "https://fr.wikisource.org/wiki/Discussion:Esquisse_d%E2%80%99un_tableau_historique_des_progr%C3%A8s_de_l%E2%80%99esprit_humain", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne (1791), texto e apresentação oficial da Assembleia Nacional francesa", "url": "https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "SPINOZA, Baruch. Obras no Project Gutenberg, incluindo Ethics e Theologico-Political Treatise em tradução de R. H. M. Elwes", "url": "https://www.gutenberg.org/ebooks/author/473?sort_order=release_date", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "WOLLSTONECRAFT, Mary. A vindication of the rights of woman, Project Gutenberg eBook n", "url": "https://www.gutenberg.org/ebooks/3420", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "WOLLSTONECRAFT, Mary. Excertos de A vindication of the rights of woman (1792). Hanover College History", "url": "https://history.hanover.edu/courses/excerpts/111wollstone.html", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "GOUGES, Olympe de; WOLLSTONECRAFT, Mary. Textos em Sourcebook for European History since the Reformation", "url": "https://pressbooks.palomar.edu/hist106sourcebook/chapter/the-voice-of-women-calling-for-greater-rights/", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "KANT, Immanuel. *Was ist Aufklärung?* (1784)", "url": "https://philarchive.org/archive/FERATQ", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "BECCARIA, Cesare. *Dos delitos e das penas* (1764), tradução pública de Farrer", "url": "http://archive.org/stream/crimesandpunish00farrgoog/crimesandpunish00farrgoog_djvu.txt", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "FEIJOO, Benito Jerónimo. *Teatro crítico universal* (1726-1740)", "url": "https://www.cervantesvirtual.com/obra-visor/teatro-critico-universal--0/html/fedb1802-82b1-11df-acc7-002185ce6064_2.html", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "PAINE, Thomas. *Common sense* (1776)", "url": "https://www.gutenberg.org/files/147/147-h/147-h.htm", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "JEFFERSON, Thomas. *Declaration of Independence* (1776), texto do National Park Service", "url": "https://www.nps.gov/morr/declaration-of-independence.htm", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "ESTADOS UNIDOS. *Constitution* (1787), cláusulas sobre escravatura", "url": "https://housedivided.dickinson.edu/sites/teagle/texts/us-constitution-on-slavery-1787/", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "AUTOS DE DEVASSA DA INCONFIDÊNCIA MINEIRA, v. 11 (2001)", "url": "https://ejef.tjmg.jus.br/wp-content/uploads/2022/06/atos_volume-11.pdf", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "SAINT-DOMINGUE. *Constitution of 1801*", "url": "https://www.marxists.org/history/haiti/1801/constitution.htm", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "HAITI. *Constitution of Hayti* (1805)", "url": "https://www.college.columbia.edu/sites/default/files/1805%20Haitian%20Constitution.pdf", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "KANT, Immanuel. “What is Enlightenment?” (1784), tradução de Lewis White Beck indicada na página. Wikisource. Comprova texto integral em inglês, lema *Sapere aude* e", "url": "https://en.wikisource.org/wiki/What_is_Enlightenment%3F", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "FRANÇA. Déclaration des Droits de l’Homme et du Citoyen de 1789. Conseil constitutionnel, texto oficial artigo por artigo. Comprova artigos 1º a 17, incluindo igualdade", "url": "https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "ESTADOS UNIDOS. Declaration of Independence (4 de julho de 1776), transcrição. Arquivo oficial norte-americano. Comprova preâmbulo, queixas contra o rei e declaração de", "url": "https://georgewbush-whitehouse.archives.gov/independenceday/declaration.html", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "HAITI. The Haitian Declaration of Independence (1º de janeiro de 1804), tradução de Laurent Dubois e John Garrigus. Duke University. Comprova texto da proclamação de", "url": "https://today.duke.edu/showcase/haitideclaration/declarationstext.html", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "ROUSSEAU, Jean-Jacques. *The social contract & discourses*, tradução de G. D. H. Cole. Project Gutenberg, eBook 46333, domínio público nos Estados Unidos. Comprova", "url": "https://www.gutenberg.org/ebooks/46333", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "VOLTAIRE. *Candide* (1759). Project Gutenberg, eBook 19942, domínio público nos Estados Unidos. Comprova autoria e acesso ao texto integral em inglês", "url": "https://www.gutenberg.org/ebooks/19942", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "PAINE, Thomas. *The writings of Thomas Paine — volume 2 (1779-1792): The Rights of Man*. Project Gutenberg, eBook 3742, domínio público nos Estados Unidos. Comprova", "url": "https://www.gutenberg.org/ebooks/3742", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "CONDORCET. *Esquisse d’un tableau historique des progrès de l’esprit humain* (1794-1795), fac-símile BnF/Gallica transcrito. Wikisource francesa. Comprova título,", "url": "https://fr.wikisource.org/wiki/Livre:Condorcet_Esquisse_d%E2%80%99un_tableau_historique_des_progr%C3%A8s_de_l%E2%80%99esprit_humain.djvu", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "BAYLE, Pierre. *Dictionnaire historique et critique*. Rotterdam: Reinier Leers, 1697. BECCARIA, Cesare. *An essay on crimes and punishments*, edição inglesa com", "url": "https://archive.org/stream/essayoncrimespun1819becc/essayoncrimespun1819becc_djvu.txt", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "MONTESQUIEU. *The spirit of laws*, tradução de Thomas Nugent (Londres, 1750), volume I. Internet Archive, texto integral digitalizado. Comprova tradutor, lugar, ano e", "url": "https://archive.org/stream/bim_eighteenth-century_the-spirit-of-laws-tran_montesquieu-charles-de-_1750_1/bim_eighteenth-century_the-spirit-of-laws-tran_montesquieu-charles-de-_1750_1_djvu.txt", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "BRASIL. Auto de devassa da Inconfidência Mineira (Vila Rica, 15 de junho de 1789), transcrição. Wikisource, com referência à edição do Arquivo Nacional/UNESCO indicada", "url": "https://pt.wikisource.org/wiki/Auto_de_devassa_a_que_mandou_proceder_o_Doutor_Desembargador_Pedro_Jos%C3%A9_Ara%C3%BAjo_de_Saldanha,_em_15_de_junho_de_1789", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "ISRAEL, Jonathan. Spinoza and Spinozism in the Western Enlightenment: the latest turns in the controversy. *Araucaria*, Sevilla, v. 20, n. 40, p. 41-57,", "url": "https://institucional.us.es/revistas/Araucaria/40/2.%20Israel.pdf", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "LENNON, Thomas M.; HICKSON, Michael. Pierre Bayle. In: ZALTA, Edward N. (ed.). *Stanford Encyclopedia of Philosophy*. Summer 2006 Edition", "url": "https://plato.stanford.edu/archIves/sum2006/entries/bayle/", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "BOLUFER PERUGA, Mónica. Women in patriotic societies: a Spanish debate in a European context. In: JAFFEE, Catherine M.; MARTÍN-VALDEPEÑAS YAGÜE, Elisa (ed.). *Society", "url": "https://roderic.uv.es/rest/api/core/bitstreams/469b2cf1-0930-495a-b5ff-156731e25af3/content", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "BRANDÃO, Ceila Ferreira. Mulher e literatura no Século das Luzes ou reflexões sobre historiografia literária. *Revista LitCult*, [s.d.]", "url": "https://litcult.net.br/mulher-e-literatura-no-seculo-das-luzes-ou-reflexoes-sobre-historiografia-literaria/", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "FRENCH LIBRARY. Warrior women: heroines of the Haitian Revolution. Boston, 8 mar", "url": "https://frenchlibrary.org/blog/2022/03/08/blog-warrior-women-and-heroines-of-the-haitian-revolution/", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "HIRSCH, Irene. A tradução e a Inconfidência Mineira. *Tradução em Revista*, Rio de Janeiro, n. 7,", "url": "https://www.maxwell.vrac.puc-rio.br/12699/12699.PDF", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "ROSA, Teresa da Fonseca. O Iluminismo e a expulsão dos jesuítas do Império Português: as reformas pombalinas e o plano dos estudos menores. *Revista de História", "url": "https://revistas.uepg.br/index.php/rhr/pt_BR/article/download/7091/4337/24108", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
    {"title": "SMITHSONIAN INSTITUTION. Smithsonian's National Portrait Gallery recognizes women of achievement in the early Republic. Washington, 27 mar", "url": "https://www.si.edu/newsdesk/releases/smithsonian-s-national-portrait-gallery-recognizes-women-achievement-early-republic", "note": "Link verificado abrindo em 28 dez. 2026 nas partes A/B e complementos da expansão; endereço transcrito da fonte, sem URL inventada."},
  ],
  // Ideologias 02 — França 1715–1975
  112: [
    { title: "Declaração dos Direitos do Homem e do Cidadão, 1789 — texto oficial (Légifrance)", url: "https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000697056/2023-12-12", note: "Fonte oficial francesa." },
    { title: "Élysée — The Declaration of the Rights of Man and of the Citizen (cita Archives nationales AE/II/1129)", url: "https://www.elysee.fr/en/french-presidency/the-declaration-of-the-rights-of-man-and-of-the-citizen", note: "Página oficial com cota arquivística." },
  ],
  // Ideologias 03 — Revolução Industrial e Capitalismo
  103: [
    { title: "Parliament UK — Factory Act 1833", url: "https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/", note: "Página oficial do Parlamento." },
  ],
  // Ideologias 05 — Marx e Engels
  105: [
    { title: "Marx — Capital, vol. I (Marxists.org, domínio público)", url: "https://www.marxists.org/archive/marx/works/1867-c1/", note: "Texto primário." },
    { title: "Marx/Engels — índice de obras (Marxists.org)", url: "https://www.marxists.org/archive/marx/works/index.htm", note: "Acervo primário." },
    { title: "IISH — Marx-Engels Papers online (arquivo, com UNESCO Memory of the World)", url: "https://ialhi-foundation.org/marx-engels-papers-online/", note: "Arquivo oficial dos manuscritos." },
  ],
  // Ideologias 06 — Comunismo e Movimentos Revolucionários 1871–1945
  106: [
    { title: "As 21 Condições da Comintern, 1920 (texto completo 1–21)", url: "https://intcp.org/en/periodicals/il-programma-comunista/1960-22/", note: "Documento primário, condições 1 a 21; republicação pública verificada em 28/12/2026 (edição Riddell fora do ar)." },
    { title: "Debate do 3º Congresso da Comintern sobre os termos de admissão (PDF, Marxists.org)", url: "https://www.marxists.org/history/international/comintern/1921/debate-3rd-int-terms.pdf", note: "PDF de documento primário." },
  ],
  // Ideologias 07 — Fascismo Italiano
  107: [
    { title: "Leis raciais 1938 — texto oficial (Normattiva, RDL 17/11/1938 n. 1728)", url: "https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:regio.decreto.legge:1938-11-17;1728@originale", note: "Fonte oficial italiana." },
    { title: "Código Civil 1942 com texto da Carta del Lavoro (Normattiva)", url: "https://www.normattiva.it/eli/id/1942/04/04/042U0262/ORIGINAL", note: "Texto legal oficial." },
  ],
  // Ideologias 08 — Nazismo Alemão
  108: [
    { title: "Protocolo da Conferência de Wannsee (Yad Vashem)", url: "https://www.yadvashem.org/docs/wannsee-conference-protocol.html", note: "Documento primário em instituição oficial de memória." },
  ],
  // Ideologias 09 — Social-Democracia e Democracia Liberal
  109: [
    { title: "Beveridge Report, 1942 — National Archives (fundação do NHS, PREM 4/89/2)", url: "https://www.nationalarchives.gov.uk/explore-the-collection/stories/the-foundation-of-the-nhs/", note: "Página oficial do acervo sobre o relatório e a fundação do NHS." },
  ],
  // Ideologias 10 — Comunismo Internacional
  111: [
    { title: "USHMM — Cambodia: tribunal (ECCC)", url: "https://www.ushmm.org/genocide-prevention/countries/cambodia/tribunal", note: "Página oficial." },
    { title: "ECCC booklet, 6ª ed. (tribunal do Camboja)", url: "https://www.eccc.gov.kh/sites/default/files/publications/Resized%20ECCC%20booklet%20ENG%20-%206th%20Edition%20final.pdf", note: "PDF público oficial." },
  ],
  // Ideologias 11 — Adam Smith
  113: [
    { title: "EconLib — Adam Smith, biografia/obra (Encyclopedia)", url: "https://www.econlib.org/library/Enc/bios/Smith.html", note: "Biblioteca digital." },
    { title: "Adam Smith — Online Library of Liberty (Liberty Fund)", url: "https://oll.libertyfund.org/people/adam-smith", note: "Página oficial do autor no OLL; a Glasgow Edition não é mais hospedada no Liberty Fund." },
  ],
  // Guerras
  // Guerras 01 — Origens da 1ª Guerra 1871–1914
  201: [
    { title: "The Cambridge History of the First World War (Cambridge UP)", url: "https://www.cambridge.org/core/series/cambridge-history-of-the-first-world-war/1A599EFEB1C1E409DB615C16D8D18691", note: "Obra central, página oficial da editora (resumo/sumário; texto integral pode exigir acesso)." },
  ],
  // Guerras 02 — Estopim de 1914 / Crise de Julho
  202: [
    { title: "Ultimato austro-húngaro à Sérvia, jul/1914 — tradução inglesa (GWPDA/BYU)", url: "http://www.gwpda.org/1914/austro-hungarian-ultimatum.html", note: "Documento primário." },
    { title: "Documentos oficiais russos, 1914 (AJIL, JSTOR Early Journal Content, PDF)", url: "https://archive.org/download/jstor-2212552/2212552.pdf", note: "PDF público de periódico antigo (AJIL, JSTOR Early Journal Content)." },
  ],
  // Guerras 03 — Trincheiras / Frente Ocidental
  203: [
    { title: "National Archives — guia de pesquisa: diários de guerra do Exército britânico 1914–1922 (WO 95)", url: "http://www.nationalarchives.gov.uk/help-with-your-research/research-guides/british-army-war-diaries-1914-1922", note: "PDF oficial." },
    { title: "National Archives — diários de unidade WWI, série WO 95 (guia oficial)", url: "http://www.nationalarchives.gov.uk/help-with-your-research/research-guides/british-army-war-diaries-1914-1922", note: "PDF oficial." },
  ],
  // Guerras 04 — Frente Oriental e Colapso Russo
  204: [
    { title: "Tratado de Brest-Litovsk (Avalon/Yale)", url: "https://avalon.law.yale.edu/20th_century/brest.asp", note: "Documento primário." },
    { title: "Brest-Litovsk (WWI Document Archive/BYU)", url: "https://wwi.lib.byu.edu/index.php/The_Peace_Treaty_of_Brest-Litovsk", note: "Coleção documental." },
  ],
  // Guerras 05 — Guerra Global: África, Oriente Médio, Otomano
  205: [
    { title: "USHMM — The Armenian Genocide (1915–16): In Depth", url: "https://encyclopedia.ushmm.org/content/en/article/the-armenian-genocide-1915-16-in-depth", note: "Enciclopédia oficial, faixa 664 mil–1,2 milhão com método." },
    { title: "USHMM — World War I and the Armenian Genocide", url: "https://encyclopedia.ushmm.org/content/en/article/world-war-i-and-the-armenian-genocide", note: "Contexto de guerra." },
  ],
  // Guerras 06 — Guerra Total: economia, sociedade, propaganda
  206: [
    { title: "GHDI — Food Distribution by the Teltower War Provisions Management Society, 1917", url: "https://germanhistorydocs.org/en/wilhelmine-germany-and-the-first-world-war-1890-1918/ghdi:image-2132", note: "Documento/imagem primária com contexto (bloqueio, racionamento)." },
    { title: "FRUS 1918 — telegrama sobre greves de jan/1918 e rações na Alemanha (Office of the Historian)", url: "https://history.state.gov//historicaldocuments/frus1918Supp01v01/d57", note: "Documento diplomático primário; URL com barra dupla como retornada — testar ao publicar." },
  ],
  // Guerras 07 — Entrada dos EUA, colapso alemão, armistício
  207: [
    { title: "National Archives — Zimmermann Telegram, 1917", url: "https://www.archives.gov/milestone-documents/zimmermann-telegram", note: "Documento oficial com contexto." },
    { title: "Wilson, Fourteen Points, 1918 (Hanover College)", url: "https://history.hanover.edu/courses/excerpts/336fourteen.html", note: "Texto primário; preferir Avalon/National Archives se a URL direta for confirmada." },
  ],
  // Guerras 08 — Versalhes e nova ordem europeia
  208: [
    { title: "Covenant of the League of Nations, Parte I do Tratado de Versalhes (Wikisource)", url: "https://en.wikisource.org/wiki/League_of_Nations_Charter", note: "Texto primário complementar ao Avalon/ONU." },
  ],
  // Guerras 10 — Expansão do Eixo e Fracasso da Segurança Coletiva (1931–1939)
  210: [
    { title: "Nota de Stimson, 7 jan. 1932 — não reconhecimento (Office of the Historian/FRUS)", url: "https://history.state.gov/historicaldocuments/frus1932v03/d10", note: "Documento primário oficial." },
    { title: "Discurso de Haile Selassie à Liga das Nações, 30 jun. 1936 (texto integral)", url: "https://www.americanrhetoric.com/speeches/haileselassieleagueofnations.htm", note: "Fonte primária, tradução inglesa integral." },
    { title: "Acordo de Munique, 29 set. 1938 — texto integral (Ministério das Relações Exteriores tcheco)", url: "https://mzv.gov.cz/jnp/en/foreign_relations/archiv/second_world_war_and_its_impact/documents/munich_agreement.html", note: "Documento primário oficial." },
  ],
  // Ideologias 12 — História do Assistencialismo (tópico 114)
  114: [
    { title: "Lei dos Pobres de 1601 — texto integral (workhouses.org.uk)", url: "https://www.workhouses.org.uk/poorlaws/1601act.shtml", note: "Fonte primária; página oficial legislation.gov.uk não localizada na conferência." },
    { title: "Poor Law Amendment Act 1834 — texto integral", url: "https://www.education-uk.org/documents/acts/1834-poor-law-amendment-act.html", note: "Fonte primária; página oficial legislation.gov.uk não localizada na conferência." },
    { title: "Bismarck, discurso de 15 mar. 1884 — GHDI", url: "https://ghdi.ghi-dc.org/sub_document.cfm?document_id=1809", note: "Documento primário com contexto editorial." },
    { title: "Stolleis, Origins of the German Welfare State — Springer", url: "https://link.springer.com/book/10.1007/978-3-642-22522-2", note: "Editora oficial; resumo aberto, texto integral protegido." },
    { title: "Adam Smith, A Riqueza das Nações — Project Gutenberg", url: "https://dev.gutenberg.org/ebooks/3300", note: "Texto integral em domínio público." },
    { title: "Marx e Engels, Manifesto, cap. I — Marxists.org", url: "https://www.marxists.org/archive/marx/works/1848/communist-manifesto/ch01.htm", note: "Texto primário." },
    { title: "Winterhilfswerk/NSV — USHMM", url: "https://collections.ushmm.org/search/catalog/irn516094", note: "Ficha de objeto de museu com narrativa histórica." },
    { title: "Keynes, Teoria Geral 1936 — texto integral (duke.edu)", url: "https://people.duke.edu/~garci/cibertextos/ingles/KEYNES-JM/GENERAL-THEORY/GENERAL-THEORY.HTM", note: "Fonte primária; hospedado em universidade, não edição da editora." },
    { title: "Relatório Beveridge — The National Archives", url: "https://www.nationalarchives.gov.uk/explore-the-collection/stories/the-foundation-of-the-nhs/", note: "Arquivo oficial britânico, PREM 4/89/2." },
    { title: "Declaração Universal dos Direitos Humanos — ONU", url: "https://www.un.org/en/universal-declaration-human-rights/", note: "Texto oficial, artigos 22 e 25." },
    { title: "Pierson e Leimgruber, Intellectual Roots — Oxford Handbook, OUP", url: "https://www.oup.com.au/books/higher-education/politics/9780198828389", note: "Editora oficial; sumário confirma cap. 3, texto integral protegido." },
    { title: "Backhouse, Bateman e Nishizawa, Liberalism and the Welfare State — OUP", url: "https://www.oup.com.au/books/higher-education/economics-finance/9780190676681", note: "Editora oficial; sumário confirma cap. 1, texto integral protegido." },
    { title: "Esping-Andersen, The Three Worlds — Google Books", url: "https://books.google.com/books?id=Vl2FQgAACAAJ", note: "Registro da obra Princeton UP 1990; página da editora não localizada." },
    { title: "T. H. Marshall, Citizenship and Social Class — Open Library", url: "https://openlibrary.org/books/OL6070384M/Citizenship_and_social_class", note: "Registro bibliográfico da edição Cambridge 1950." },
    { title: "Constituição de 1988 — Planalto", url: "http://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm", note: "Texto oficial compilado." },
    { title: "LOAS, Lei 8.742/1993 — Planalto", url: "https://www.planalto.gov.br/ccivil_03/leis/l8742.htm", note: "Texto oficial." },
    { title: "Lei do Bolsa Família, 10.836/2004 — Planalto", url: "https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.836.htm", note: "Texto oficial." },
    { title: "IPEA TD 2499 — efeitos do Bolsa Família em quinze anos", url: "https://repositorio.ipea.gov.br/items/53006dfc-16db-46d0-a9bc-212c7121c2af", note: "Avaliação científica em repositório aberto oficial." },
    { title: "MDS/SAGICAD — Bolsa Família no município", url: "https://wiki-sagi.mds.gov.br/home/F/PBFCAD", note: "Dados oficiais por município." },
    { title: "OCDE — Social Expenditure Database (SOCX)", url: "https://www.oecd.org/en/data/datasets/social-expenditure-database-socx.html", note: "Gasto social comparado oficial." },
    { title: "Decreto 1602/2009 AUH Argentina — InfoLEG oficial", url: "https://servicios.infoleg.gob.ar/infolegInternet/anexos/155000-159999/159466/norma.htm", note: "Fonte primária oficial argentina da Asignación Universal por Hijo." },
    { title: "OIT — World Social Protection Report 2024-26", url: "https://www.ilo.org/publications/flagship-reports/world-social-protection-report-2024-26-universal-social-protection-climate", note: "Relatório oficial de cobertura de proteção social." },
    { title: "Engels, Condition of the Working Class in England 1845 — texto integral", url: "https://www.marxists.org/archive/marx/works/download/pdf/condition-working-class-england.pdf", note: "Fonte primária; tradução inglesa da obra de 1845." },
    { title: "CLT 1943, Decreto-Lei nº 5.452 — portal oficial de legislação", url: "https://portaldalegislacao.presidencia.gov.br/ccivil_03/decreto-lei/del5452compilado.htm", note: "Fonte primária brasileira; texto compilado oficial." },
    { title: "MP nº 132/2003, criação do Bolsa Família — Presidência", url: "https://portaldalegislacao.presidencia.gov.br/ccivil_03/mpv/antigas_2003/132.htmimpressao.htm", note: "Fonte primária; unifica Bolsa Escola, Bolsa Alimentação, Auxílio-Gás, PNAA e Cadastro Único." },
    { title: "Alves (2024), Partisanship and Social Policymaking in Brazil — Cambridge Core", url: "https://www.cambridge.org/core/journals/latin-american-research-review/article/partisanship-crossparty-coalitions-and-social-policymaking-in-brazil/18B257212F43757334FE0B02FFB2B088", note: "Artigo científico; coalizões multipartidárias e antecedentes federalizados sob FHC." },
    { title: "Hunter (2014), Making Citizens — Journal of Politics in Latin America", url: "https://journals.sub.uni-hamburg.de/giga/jpla/article/view/792/", note: "Artigo científico; de Vargas a Lula, não é livro da Cambridge." },
  ],
};
