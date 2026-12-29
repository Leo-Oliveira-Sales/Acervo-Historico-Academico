import { DossierTopic } from '../../types/dossier';

export const IDEOLOGIAS_TOPICS: DossierTopic[] = [
  // =========================================================================
  // TÓPICO 101 (CAPÍTULO 01)
  // =========================================================================
  {
    id: 101,
    categoryNumber: '01',
    title: 'Iluminismo e Pensamento Moderno: Razão, Contrato Social e Soberania',
    category: 'Filosofia Política e Raízes da Modernidade',
    period: 'todos',
    periodLabel: 'Século XVII – XVIII (1689–1789)',
    tagline: 'A emancipação intelectual pela Razão, a dessacralização do poder e a invenção da soberania popular.',
    summary: 'Análise aprofundada da emergência do Iluminismo europeu em suas duas grandes matrizes: a moderada e a radical. Exame das teorias contratualistas de Thomas Hobbes, John Locke e Jean-Jacques Rousseau, a separação de poderes de Montesquieu e a defesa da tolerância e da crítica livre da religião e do absolutismo monárquico. A expansão acrescenta Spinoza e a matriz radical, Bayle, Beccaria e Condorcet, as mulheres do Iluminismo como autoras, tradutoras, salonnières e cidadãs reivindicantes (Châtelet, Geoffrin, Lespinasse, Gouges, Wollstonecraft), a fisiocracia de Quesnay e Turgot, os Iluminismos nacionais alemão, italiano e ibérico e o Iluminismo atlântico da América do Norte, do Brasil e do Haiti, sem excluir o texto anterior.',
    mainSubjects: [
      'Razão crítica e dessacralização da autoridade dinástica',
      'Teoria do Contrato Social: Hobbes, Locke e Rousseau',
      'Separação tripartite de poderes e freios e contrapesos em Montesquieu',
      'Iluminismo Radical spinozista versus Iluminismo Moderado',
      'A Enciclopédia de Diderot e D’Alembert e a difusão da esfera pública'
    ,
      "Spinoza, Bayle e a liberdade de filosofar e de consciência",
      "Beccaria, reforma penal e Condorcet, educação pública e progresso",
      "Mulheres do Iluminismo: Châtelet, Geoffrin, Lespinasse, Gouges e Wollstonecraft",
      "Fisiocracia: Quesnay, Turgot, ordem natural e mercado de grãos",
      "Iluminismos nacionais: Alemanha, Itália e Ibéria",
      "Iluminismo atlântico: América do Norte, Brasil e Haiti"
    ],
    historicalContext: 'Com o declínio da hegemonia feudal e a Revolução Científica do século XVII (Galileu, Descartes, Newton), a Europa experimentou uma crise profunda de legitimidade política. O direito divino dos reis passou a ser confrontado pela ideia de que a sociedade civil se origina de um pacto deliberado entre indivíduos livres e portadores de direitos naturais inalienáveis.',
    academicConsensus: 'A historiografia contemporânea (liderada por Jonathan Israel e Quentin Skinner) superou a visão homogeneizante do Iluminismo como um bloco único abstrato, demonstrando que o Iluminismo foi um movimento policêntrico e conflituoso, no qual a vertente radical laica forneceu a base dos direitos humanos modernos enquanto a vertente moderada buscou acomodar reformas institucionais com as monarquias existentes. O consenso contemporâneo é o de um Iluminismo plural, policêntrico e conflituoso, não um bloco único nem só francês; o debate permanece sobre o peso da matriz spinozista (Israel), das práticas do livro e da leitura (Darnton, Chartier), das gramáticas nacionais (Pocock, Robertson, Himmelfarb) e do paradoxo entre universalidade enunciada e exclusão de mulheres, pessoas escravizadas e colonizados (Hunt, Scott, Dubois, Fick).',
    keyActors: [
      'John Locke (1632–1704)',
      'Jean-Jacques Rousseau (1712–1778)',
      'Barão de Montesquieu (1689–1755)',
      'Denis Diderot (1713–1784)',
      'Voltaire (1694–1778)'
    ,
      "Baruch Spinoza (1632–1677)",
      "Pierre Bayle (1647–1706)",
      "Émilie du Châtelet (1706–1749)",
      "Marie-Thérèse Geoffrin (1699–1777)",
      "Julie de Lespinasse (1732–1776)",
      "Cesare Beccaria (1738–1794)",
      "Condorcet (1743–1794)",
      "Olympe de Gouges (1748–1793)",
      "Mary Wollstonecraft (1759–1797)",
      "François Quesnay (1694–1774)",
      "Immanuel Kant (1724–1804)"
    ],
    historiansInvolved: [
      'Jonathan Israel',
      'Quentin Skinner',
      'J. G. A. Pocock',
      'Isaiah Berlin',
      'Gertrude Himmelfarb',
      'Lynn Hunt'
    ,
      "Robert Darnton",
      "Roger Chartier",
      "Dena Goodman",
      "Joan Wallach Scott",
      "Dorinda Outram",
      "Roy Porter",
      "Peter Gay",
      "John Robertson",
      "Laurent Dubois",
      "Carolyn Fick"
    ],
    primarySources: [
      {
        title: 'Tratado Teológico-Político (1670)',
        institution: 'Universidade de Leida / Biblioteca Nacional dos Países Baixos',
        documentType: 'Tratado Filosófico-Político',
        year: '1670',
        archiveReference: 'KB KB-753-A-12',
        transcriptionPt: 'O fim do Estado não é transformar os homens de seres racionais em feras ou autômatos, mas, ao contrário, fazer com que sua mente e seu corpo desenvolvam suas funções em segurança e eles façam livre uso da razão. O verdadeiro fim do Estado é, portanto, a liberdade.',
        abntCitation: 'SPINOZA, Baruch. Tractatus Theologico-Politicus. Amsterdã: Heinrich Künraht, 1670.',
        chicagoCitation: 'Spinoza, Baruch. Tractatus Theologico-Politicus. Amsterdam, 1670.',
        relatedHistorians: ['Jonathan Israel']
      },
      {
        title: 'Segundo Tratado sobre o Governo Civil (1689)',
        institution: 'British Library / Yale Avalon Project',
        documentType: 'Tratado Político Fundamental',
        year: '1689',
        archiveReference: 'Wing L2766 / Avalon Project Doc #Locke-Gov-1689',
        transcriptionPt: 'O estado de natureza é um estado de perfeita liberdade para os homens regularem suas ações e disporem de suas posses e pessoas como acharem conveniente, dentro dos limites da lei da natureza. [...] O poder legislativo não pode transferir o poder de fazer leis para quaisquer outras mãos, pois não é senão um poder delegado pelo povo.',
        abntCitation: 'LOCKE, John. Two Treatises of Government. Londres: Awnsham Churchill, 1689.',
        chicagoCitation: 'Locke, John. Two Treatises of Government. London: Awnsham Churchill, 1689.',
        relatedHistorians: ['Jonathan Israel', 'Quentin Skinner']
      },
      {
        title: 'O Espírito das Leis (1748)',
        institution: 'Bibliothèque nationale de France (BnF)',
        documentType: 'Tratado de Filosofia e Direito Político',
        year: '1748',
        archiveReference: 'BnF Tolbiac - R-7321',
        transcriptionPt: 'Para que não se possa abusar do poder, é preciso que, pela disposição das coisas, o poder freie o poder. Uma constituição pode ser tal que ninguém seja constrangido a fazer as coisas a que a lei não o obriga, e a não fazer as que a lei lhe permite.',
        abntCitation: 'MONTESQUIEU, Charles de Secondat, Barão de. De l’esprit des loix. Genebra: Barrillot & Fils, 1748.',
        chicagoCitation: 'Montesquieu, Baron de. De l’esprit des loix. Geneva: Barrillot, 1748.',
        relatedHistorians: ['Quentin Skinner', 'J. G. A. Pocock']
      },
      {
        title: 'Do Contrato Social: Princípios do Direito Político (1762)',
        institution: 'Bibliothèque nationale de France (BnF)',
        documentType: 'Tratado de Filosofia Política',
        year: '1762',
        archiveReference: 'BnF Tolbiac - R-12948',
        transcriptionPt: 'O homem nasce livre, e em toda parte ele está a ferros. Aquele que se crê senhor dos outros não deixa de ser mais escravo do que eles. [...] Cada um de nós põe em comum sua pessoa e toda a sua autoridade sob a suprema direção da vontade geral, e recebemos em corpo cada membro como parte indivisível do todo.',
        abntCitation: 'ROUSSEAU, Jean-Jacques. Du contrat social; ou, Principes du droit politique. Amsterdã: Marc-Michel Rey, 1762.',
        chicagoCitation: 'Rousseau, Jean-Jacques. Du contrat social. Amsterdam: Marc-Michel Rey, 1762.',
        relatedHistorians: ['Isaiah Berlin', 'Sheldon Wolin']
      }
    ,
      {
              "title": "Déclaration des droits de la femme et de la citoyenne (1791)",
              "institution": "Assembleia Nacional francesa — texto oficial nos links verificados",
              "documentType": "Declaração de direitos",
              "year": "1791",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: Gouges reescreve a Declaração de 1789 incluindo as mulheres como cidadãs, do nascimento livre e igual em direitos à admissão aos cargos públicos.",
              "abntCitation": "GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne. Paris: [s. n.], 1791.",
              "chicagoCitation": "GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne. Paris: [s. n.], 1791.",
              "relatedHistorians": [
                      "Joan Wallach Scott",
                      "Lynn Hunt"
              ]
      },
      {
              "title": "A vindication of the rights of woman (1792)",
              "institution": "Project Gutenberg, eBook 3420 — link verificado",
              "documentType": "Tratado de educação e direitos",
              "year": "1792",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: mulheres são seres racionais degradados por educação e dependência; virtude e direitos não têm sexo.",
              "abntCitation": "WOLLSTONECRAFT, Mary. A vindication of the rights of woman. London: J. Johnson, 1792.",
              "chicagoCitation": "WOLLSTONECRAFT, Mary. A vindication of the rights of woman. London: J. Johnson, 1792.",
              "relatedHistorians": [
                      "Joan Wallach Scott",
                      "Lynn Hunt"
              ]
      },
      {
              "title": "Dei delitti e delle pene (1764)",
              "institution": "Edições públicas nos links verificados",
              "documentType": "Tratado de reforma penal",
              "year": "1764",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: legalidade, proporcionalidade das penas e abolição da tortura e da pena de morte como programa de reforma.",
              "abntCitation": "BECCARIA, Cesare. Dei delitti e delle pene. Livorno: [s. n.], 1764.",
              "chicagoCitation": "BECCARIA, Cesare. Dei delitti e delle pene. Livorno: [s. n.], 1764.",
              "relatedHistorians": [
                      "Jonathan Israel"
              ]
      },
      {
              "title": "Esquisse d’un tableau historique des progrès de l’esprit humain (1794-1795)",
              "institution": "BnF/Gallica via Wikisource — link verificado",
              "documentType": "Filosofia da história e progresso",
              "year": "1794-1795",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: dez épocas do progresso do espírito humano e perfectibilidade indefinida, com igualdade e educação pública.",
              "abntCitation": "CONDORCET. Esquisse d’un tableau historique des progrès de l’esprit humain. Paris: Agasse, 1794-1795.",
              "chicagoCitation": "CONDORCET. Esquisse d’un tableau historique des progrès de l’esprit humain. Paris: Agasse, 1794-1795.",
              "relatedHistorians": [
                      "Keith Michael Baker"
              ]
      },
      {
              "title": "Declaration of Independence (1776)",
              "institution": "Arquivo oficial norte-americano e National Park Service — links verificados",
              "documentType": "Declaração fundacional",
              "year": "1776",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: direitos inalienáveis e governo por consentimento enunciados numa república que mantinha escravidão e exclusões.",
              "abntCitation": "ESTADOS UNIDOS. Declaration of Independence. Filadélfia, 4 jul. 1776.",
              "chicagoCitation": "ESTADOS UNIDOS. Declaration of Independence. Filadélfia, 4 jul. 1776.",
              "relatedHistorians": [
                      "Lynn Hunt"
              ]
      },
      {
              "title": "Constitution of the United States (1787)",
              "institution": "Cláusulas sobre escravatura transcritas — link verificado",
              "documentType": "Constituição",
              "year": "1787",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: separação de poderes e federação coexistindo com a proteção constitucional da escravidão.",
              "abntCitation": "ESTADOS UNIDOS. Constitution of the United States. Filadélfia, 1787.",
              "chicagoCitation": "ESTADOS UNIDOS. Constitution of the United States. Filadélfia, 1787.",
              "relatedHistorians": [
                      "Lynn Hunt"
              ]
      },
      {
              "title": "Déclaration des droits de l’homme et du citoyen (1789)",
              "institution": "Conseil constitutionnel — texto oficial nos links verificados",
              "documentType": "Declaração de direitos",
              "year": "1789",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: igualdade de direitos, soberania nacional, liberdade de imprensa e separação de poderes em dezessete artigos.",
              "abntCitation": "FRANÇA. Déclaration des droits de l’homme et du citoyen. Paris, 26 ago. 1789.",
              "chicagoCitation": "FRANÇA. Déclaration des droits de l’homme et du citoyen. Paris, 26 ago. 1789.",
              "relatedHistorians": [
                      "Lynn Hunt",
                      "Joan Wallach Scott"
              ]
      },
      {
              "title": "Proclamação de independência do Haiti (1804)",
              "institution": "Duke University, tradução de Dubois e Garrigus — link verificado",
              "documentType": "Proclamação de independência",
              "year": "1804",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: independência proclamada por ex-escravizados e livres de cor, cobrando a universalidade dos direitos à força.",
              "abntCitation": "HAITI. Proclamação de independência. Gonaïves, 1 jan. 1804.",
              "chicagoCitation": "HAITI. Proclamação de independência. Gonaïves, 1 jan. 1804.",
              "relatedHistorians": [
                      "Laurent Dubois",
                      "Carolyn Fick"
              ]
      },
      {
              "title": "Principes mathématiques de la philosophie naturelle, tradução comentada de Newton (1759)",
              "institution": "Bibliografia de Châtelet nos links verificados",
              "documentType": "Tradução científica comentada",
              "year": "1759",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: tradução e comentário de Newton como trabalho científico e filosófico de primeira ordem feito por uma mulher.",
              "abntCitation": "CHÂTELET, Émilie du. Principes mathématiques de la philosophie naturelle. Paris: Desaint; Saillant, 1759.",
              "chicagoCitation": "CHÂTELET, Émilie du. Principes mathématiques de la philosophie naturelle. Paris: Desaint; Saillant, 1759.",
              "relatedHistorians": [
                      "Mary Terrall"
              ]
      },
      {
              "title": "Dictionnaire historique et critique (1697)",
              "institution": "Wikisource francês — link verificado",
              "documentType": "Dicionário crítico",
              "year": "1697",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 101.",
              "transcriptionPt": "Síntese atribuída: erudição, ceticismo e tolerância em artigos e notas que armaram leitores do século XVIII.",
              "abntCitation": "BAYLE, Pierre. Dictionnaire historique et critique. Rotterdam: Reinier Leers, 1697.",
              "chicagoCitation": "BAYLE, Pierre. Dictionnaire historique et critique. Rotterdam: Reinier Leers, 1697.",
              "relatedHistorians": [
                      "Jonathan Israel"
              ]
      }
    ],
    historicalImpact: 'O Iluminismo desmantelou os fundamentos teológicos do absolutismo e ofereceu o repertório ideológico universal que inspirou a Independência dos Estados Unidos (1776), a Revolução Francesa (1789) e as independências ibero-americanas no século XIX. O mesmo repertório foi cobrado pelos excluídos: Gouges (1791) e Wollstonecraft (1792) exigiram direitos para as mulheres, conjurados mineiros e baianos falaram a linguagem da liberdade em colônia escravista e a independência do Haiti (1804) forçou a universalidade a incluir quem a Europa escravizava.',
    quote: {
      text: 'O Iluminismo é a saída do homem de sua menoridade culpada. Sapere aude! Ouse saber! Tenha a coragem de fazer uso do seu próprio entendimento!',
      author: 'Immanuel Kant',
      context: 'Resposta à Pergunta: O que é o Iluminismo? (1784)'
    }
  },

  // =========================================================================
  // TÓPICO 112 (CAPÍTULO 02)
  // =========================================================================
  {
    id: 112,
    categoryNumber: '02',
    title: 'França no Século das Luzes: Iluminismo, Absolutismo e Crise do Antigo Regime (1715–1789)',
    category: 'Filosofia Política e Origens da Revolução',
    period: 'todos',
    periodLabel: '1715 – 1975',
    tagline: 'A sociedade de ordens, os parlamentos rebeldes, a Enciclopédia e a crise de legitimidade da monarquia dos Bourbon.',
    summary: 'Estudo dos antecedentes intelectuais, sociais, econômicos e institucionais que prepararam o terreno para 1789. Da morte de Luís XIV às vésperas dos Estados Gerais: a crise fiscal da monarquia, a crítica iluminista de Montesquieu, Voltaire e Rousseau, a difusão da opinião pública nos salões e a revolta da nobreza nos parlamentos. O capítulo completo, contudo, não se encerra em 1789: seu escopo real estende-se de 1715 a 1975, acompanhando a Revolução Francesa, o Império Napoleônico, as revoluções do século XIX, a Comuna de Paris de 1871, a consolidação republicana, as duas guerras mundiais, o regime colaboracionista de Vichy, a Resistência e a fundação, na Libertação de 1944–1945, do Estado social francês — Seguridade Social, nacionalizações, planejamento indicativo e Trente Glorieuses — até a encruzilhada de 1973–1975. A tese examinada é a de que o modelo político francês se consolidou na tensão permanente entre direitos universais, autoridade estatal e solidariedade democrática, sem linha causal direta do Iluminismo ao bem-estar social. A expansão acrescenta Tocqueville e o liberalismo francês de Constant e Guizot, as mulheres na história política francesa da exclusão revolucionária à cidadania, o império, a escravidão e a descolonização, os números em debate com faixa e método e a explicação do arco 1715–1975, sem excluir o texto anterior. Nota de título: o título de exibição anuncia 1715–1789, mais estreito que o conteúdo real de 1715 a 1975; alinhar o título é decisão de Leo, registrada sem apagar o título atual.',
    mainSubjects: [
      'A sociedade de ordens (Clero, Nobreza e Terceiro Estado) e os privilégios estamentais',
      'A monarquia absoluta de Luís XV e Luís XVI e a resistência judiciária dos Parlamentos',
      'O Iluminismo francês: Montesquieu, Voltaire, Rousseau e a Enciclopédia de Diderot',
      'A Fisiocracia (Turgot, Quesnay) e as crises de subsistência no mundo rural',
      'A guerra de panfletos, Sieyès e a redação dos Cahiers de doléances em 1789'
    ,
      "Tocqueville, Constant, Guizot e o liberalismo francês",
      "Mulheres: Gouges, Tristan, Michel, Auclert, voto de 1944 e lei Veil de 1975",
      "Império, escravidão, Code Noir, abolições de 1794, 1802 e 1848",
      "Descolonização: Indochina, Argélia, África subsariana e memória colonial",
      "Números em debate: Terror, Vendeia, guerras mundiais, deportações e Trente Glorieuses"
    ],
    historicalContext: 'Entre a morte de Luís XIV (1715) e a convocação dos Estados Gerais (1789), a França vivenciou o apogeu cultural do Iluminismo em paralelo à rápida paralisação das suas estruturas financeiras e políticas. A incapacidade da monarquia em reformar a fiscalidade diante da oposição aristocrática transformou a crise do Estado em uma contestação global da ordem tradicional. O arco completo vai de 1715 a 1975: Antigo Regime e Luzes, Revolução, Império, repúblicas e monarquias do século XIX, Comuna, Terceira República e seu império colonial, guerras mundiais, Vichy e Resistência, Estado social, descolonização, Quinta República, Maio de 1968 e a encruzilhada de 1973–1975.',
    academicConsensus: 'A historiografia contemporânea superou a visão unilinear de que o Iluminismo causou diretamente a Revolução, demonstrando que o Século das Luzes gerou uma nova cultura política e uma esfera pública crítica que dessacralizou a monarquia e forneceu a linguagem de direitos com a qual a crise fiscal de 1787-1789 foi convertida em revolução política. Para o arco completo de 1715 a 1975, o consenso e o debate deslocam-se em cada conjuntura: o revisionismo associado a François Furet questionou a leitura social e teleológica de 1789, sem que a historiografia abandonasse o peso das dinâmicas camponesas e populares estudadas por Georges Lefebvre e Albert Soboul (FURET, 1989; LEFEBVRE, 1989; SOBOUL, 1974); a memória e o balanço da Comuna de 1871 foram revistos documentalmente por Jacques Rougerie e Robert Tombs (ROUGERIE, 1971; TOMBS, 1999; TOMBS, 2012); Robert O. Paxton demoliu a tese do Vichy “escudo”, demonstrando a autonomia do projeto colaboracionista (PAXTON, 1972); e a Seguridade Social de 1945 é compreendida como construção negociada entre comunistas, socialistas, democratas-cristãos e gaullistas, e não como dádiva de um só campo, como mostram Claire Andrieu, Adam Steinhouse e a análise comparada de Gøsta Esping-Andersen (ANDRIEU, 1984; STEINHOUSE, 2001; ESPING-ANDERSEN, 1990). O consenso contemporâneo trata o liberalismo francês, a cidadania das mulheres e o império como partes constitutivas, e não apêndices, dessa história: Constant e Tocqueville pensaram a liberdade moderna contra a soberania ilimitada; a exclusão das mulheres foi organizada e disputada de Gouges ao voto de 1944 e à lei Veil de 1975; e o universalismo republicano conviveu com escravidão, indigenato e violência colonial, cuja memória a descolonização não encerrou.',
    keyActors: [
      'Montesquieu (1689–1755)',
      'Voltaire (1694–1778)',
      'Jean-Jacques Rousseau (1712–1778)',
      'Denis Diderot (1713–1784)',
      'Anne Robert Jacques Turgot (1727–1781)',
      'Emmanuel-Joseph Sieyès (1748–1836)',
      'Luís XVI (1754–1793)'
    ,
      "Benjamin Constant (1767–1830)",
      "François Guizot (1787–1874)",
      "Alexis de Tocqueville (1805–1859)",
      "Olympe de Gouges (1748–1793)",
      "Flora Tristan (1803–1844)",
      "Louise Michel (1830–1905)",
      "Hubertine Auclert (1848–1914)",
      "Victor Schoelcher (1804–1893)",
      "Simone de Beauvoir (1908–1986)",
      "Simone Veil (1927–2017)"
    ],
    historiansInvolved: [
      'François Furet',
      'Robert Darnton',
      'Roger Chartier',
      'Keith Michael Baker',
      'Georges Lefebvre',
      'William Doyle',
      'Jonathan Israel',
      'Robert O. Paxton',
      'Robert Tombs',
      'Gøsta Esping-Andersen'
    ,
      "Lucien Jaume",
      "Aurelian Craiutu",
      "Christine Bard",
      "Joan Wallach Scott",
      "Alice Conklin",
      "Frederick Cooper",
      "Emmanuelle Saada",
      "Raphaëlle Branche",
      "Sylvie Thénault",
      "Benjamin Stora"
    ],
    primarySources: [
      {
        title: 'O Espírito das Leis (1748)',
        institution: 'Bibliothèque nationale de France (BnF)',
        documentType: 'Tratado de Filosofia e Direito Político',
        year: '1748',
        archiveReference: 'BnF Tolbiac - R-7321',
        transcriptionPt: 'É uma experiência eterna que todo homem que tem poder é levado a abusar dele; ele vai até onde encontra limites. Quem o diria! A própria virtude precisa de limites. Para que não se possa abusar do poder, é preciso que, pela disposição das coisas, o poder freie o poder.',
        transcriptionOrig: 'C\'est une expérience éternelle que tout homme qui a du pouvoir est porté à en abuser; il va jusqu\'à ce qu\'il trouve des limites. Qui le dirait! La vertu même a besoin de limites. Pour qu\'on ne puisse abuser du pouvoir, il faut que, par la disposition des choses, le pouvoir arrête le pouvoir.',
        historicalRelevance: 'Fundamento teórico primordial do constitucionalismo ocidental, instituindo a doutrina tripartite dos poderes (Executivo, Legislativo e Judiciário) como mecanismo indispensável contra o absolutismo monárquico.',
        abntCitation: 'MONTESQUIEU, Charles de Secondat, Barão de. De l’esprit des loix. Genebra: Barrillot & Fils, 1748.',
        chicagoCitation: 'Montesquieu, Charles de Secondat, Baron de. De l’esprit des loix. Geneva: Barrillot & Fils, 1748.',
        relatedHistorians: ['Quentin Skinner', 'François Furet', 'Keith Michael Baker']
      },
      {
        title: 'Verbete "Autoridade Política" da Encyclopédie (1751)',
        institution: 'Bibliothèque Nationale de France (BnF)',
        documentType: 'Verbete Enciclopédico Fundacional',
        year: '1751',
        archiveReference: 'BnF Tolbiac - Fol. Z-1205 (Tomo I, p. 898–900)',
        transcriptionPt: 'Nenhum homem recebeu da natureza o direito de comandar os outros. A liberdade é um presente do céu, e cada indivíduo da mesma espécie tem o direito de gozar dela logo que goze da razão... O príncipe recebe de seus próprios súditos a autoridade que tem sobre eles; e essa autoridade é limitada pelas leis da natureza e do Estado.',
        transcriptionOrig: 'Aucun homme n\'a reçu de la nature le droit de commander aux autres. La liberté est un présent du ciel, et chaque individu de la même espèce a le droit d\'en jouir aussitôt qu\'il jouit de la raison... Le prince tient de ses sujets mêmes l\'autorité qu\'il a sur eux; et cette autorité est bornée par les lois de la nature et de l\'État.',
        historicalRelevance: 'Ruptura frontal com a teoria do absolutismo de direito divino, afirmando que a soberania emana da concessão consentida dos governados sob limites contratuais inegociáveis.',
        abntCitation: 'DIDEROT, Denis. Verbete "Autorité Politique". In: Encyclopédie, ou Dictionnaire raisonné des sciences, des arts et des métiers. Paris: Briasson, 1751, t. I, p. 898–900.',
        chicagoCitation: 'Diderot, Denis. "Autorité Politique." In Encyclopédie, ou Dictionnaire raisonné des sciences, des arts et des métiers. Vol. 1. Paris: Briasson, 1751.',
        relatedHistorians: ['Robert Darnton', 'Jonathan Israel', 'Roger Chartier']
      },
      {
        title: 'Tratado sobre a Tolerância (1763)',
        institution: 'Bibliothèque Nationale de France (BnF)',
        documentType: 'Tratado Filosófico e Manifesto Civil',
        year: '1763',
        archiveReference: 'BnF Tolbiac - R-14201',
        transcriptionPt: 'Não é mais aos homens que me dirijo; é a ti, Deus de todos os seres, de todos os mundos e de todos os tempos... Que as pequenas diferenças entre as roupas que cobrem nossos fracos corpos, entre todas as nossas línguas insuficientes, entre todos os nossos costumes ridículos... não sejam sinais de ódio e perseguição.',
        transcriptionOrig: 'Ce n\'est plus aux hommes que je m\'adresse; c\'est à toi, Dieu de tous les êtres, de tous les mondes et de tous les temps... Que les petites différences entre les vêtements qui couvrent nos débiles corps, entre tous nos langages insuffisants, entre tous nos usages ridicules... ne soient pas des signaux de haine et de persécution.',
        historicalRelevance: 'Consagrou a figura do intelectual público engajado na mobilização da opinião internacional contra erros judiciais inquisitoriais e a perseguição religiosa no Estado monárquico.',
        abntCitation: 'VOLTAIRE. Traité sur la tolérance à l’occasion de la mort de Jean Calas. Genebra: Cramer, 1763.',
        chicagoCitation: 'Voltaire. Traité sur la tolérance à l’occasion de la mort de Jean Calas. Geneva: Cramer, 1763.',
        relatedHistorians: ['Robert Darnton', 'Jonathan Israel', 'Lynn Hunt']
      },
      {
        title: 'Do Contrato Social (1762)',
        institution: 'Bibliothèque Nationale de France (BnF)',
        documentType: 'Tratado de Filosofia e Direito Público',
        year: '1762',
        archiveReference: 'BnF Tolbiac - R-12948',
        transcriptionPt: 'O homem nasce livre, e em toda parte ele está a ferros. Aquele que se crê senhor dos outros não deixa de ser mais escravo do que eles... Afirmo, pois, que não sendo a soberania senão o exercício da vontade geral, jamais pode alienar-se, e que o soberano, que não é senão um ser coletivo, não pode ser representado a não ser por si mesmo.',
        transcriptionOrig: 'L\'homme est né libre, et partout il est dans les fers. Tel se croit le maître des autres, qui ne laisse pas d\'être plus esclave qu\'eux... Je dis donc que la souveraineté n\'étant que l\'exercice de la volonté générale ne peut jamais s\'aliéner, et que le souverain, qui n\'est qu\'un être collectif, ne peut être représenté que par lui-même.',
        historicalRelevance: 'Matriz conceitual da soberania popular inalienável e indivisível, orientada pela vontade geral e convertida em ideário fundamental dos deputados revolucionários de 1789.',
        abntCitation: 'ROUSSEAU, Jean-Jacques. Du contrat social; ou, Principes du droit politique. Amsterdã: Marc-Michel Rey, 1762.',
        chicagoCitation: 'Rousseau, Jean-Jacques. Du contrat social; ou, Principes du droit politique. Amsterdam: Marc-Michel Rey, 1762.',
        relatedHistorians: ['Keith Michael Baker', 'François Furet', 'Albert Soboul']
      },
      {
        title: 'Éditos Reais de Supressão da Corveia e das Corporações (Fevereiro de 1776)',
        institution: 'Archives Nationales de France (Paris)',
        documentType: 'Édito Real e Preâmbulo Econômico',
        year: '1776',
        archiveReference: 'Archives Nationales - Registres du Conseil d\'État, K-145 nº 12',
        transcriptionPt: 'Deus, ao dar ao homem necessidades, tornando-lhe indispensável o trabalho, fez do direito de trabalhar a propriedade de todo homem, e essa propriedade é a primeira, a mais sagrada e a mais imprescritível de todas.',
        transcriptionOrig: 'Dieu, en donnant à l\'homme des besoins, en lui rendant nécessaire le travail, a fait du droit de travailler la propriété de tout homme, et cette propriété est la première, la plus sacrée et la plus imprescritible de toutes.',
        historicalRelevance: 'Manifesto do reformismo fisiocrático de Turgot para desmantelar os monopólios de corporações medievais e a prestação feudal compulsória de trabalho rural.',
        abntCitation: 'FRANÇA. Édits de Sa Majesté Louis XVI portant suppression des corvées et des jurandes et maîtrises. Paris: Imprimerie Royale, 1776.',
        chicagoCitation: 'France. Édits de Sa Majesté Louis XVI portant suppression des corvées et des jurandes. Paris: Imprimerie Royale, 1776.',
        relatedHistorians: ['Georges Lefebvre', 'William Doyle']
      },
      {
        title: 'Grandes Remontrances du Parlement de Paris (Maio de 1788)',
        institution: 'Archives Nationales de France (Paris)',
        documentType: 'Protesto e Remontrance Judiciária Oficial',
        year: '1788',
        archiveReference: 'Archives Nationales - X/1b/8966 (Remontrances du 3 Mai 1788)',
        transcriptionPt: 'A França é uma monarquia governada pelo Rei segundo as leis... e as leis fundamentais do reino consagram que os subsídios financeiros só podem ser concedidos pelos Estados Gerais legitimamente convocados e ouvidos.',
        transcriptionOrig: 'La France est une monarchie gouvernée par le Roi suivant les lois... et ces lois fondamentales consacrent que les subsides ne peuvent être accordés que par les États Généraux régulièrement convoqués et entendus.',
        historicalRelevance: 'Declaração formal do Parlamento de Paris que paralisou a cobrança dos impostos da Coroa e coagiu Luís XVI a convocar os Estados Gerais, deflagrando a crise constitucional final.',
        abntCitation: 'PARLEMENT DE PARIS. Arrêté et Remontrances du Parlement de Paris du 3 Mai 1788. Paris, 1788.',
        chicagoCitation: 'Parlement de Paris. Arrêté et Remontrances du Parlement de Paris du 3 Mai 1788. Paris, 1788.',
        relatedHistorians: ['William Doyle', 'François Furet']
      },
      {
        title: 'O Que é o Terceiro Estado? (Janeiro de 1789)',
        institution: 'Bibliothèque Nationale de France (BnF)',
        documentType: 'Panfleto Político e Teoria da Assembleia Constituinte',
        year: '1789',
        archiveReference: 'BnF Gallica Lb39-1020',
        transcriptionPt: 'O que é o Terceiro Estado? Tudo. O que tem sido ele até agora na ordem política? Nada. O que ele pede? Tornar-se algo... Quem ousaria dizer que o Terceiro Estado não tem em si tudo o que é necessário para formar uma nação completa? Se se suprimisse a ordem privilegiada, a nação não seria algo de menos, mas algo de mais.',
        transcriptionOrig: 'Qu\'est-ce que le Tiers-État? Tout. Qu\'a-t-il été jusqu\'à présent dans l\'ordre politique? Rien. Que demande-t-il? À y devenir quelque chose... Qui donc oserait dire que le Tiers-État n\'a pas en lui tout ce qu\'il faut pour former une nation complète? Si l\'on ôtait l\'ordre privilégié, la nation ne serait pas quelque chose de moins, mais quelque chose de plus.',
        historicalRelevance: 'O texto teórico mais influente da ruptura de 1789, deslegitimando a aristocracia como casta parasitária e fundamentando a transformação dos Estados Gerais em Assembleia Nacional Soberana.',
        abntCitation: 'SIEYÈS, Emmanuel-Joseph. Qu\'est-ce que le Tiers-État? Paris, 1789.',
        chicagoCitation: 'Sieyès, Emmanuel-Joseph. Qu\'est-ce que le Tiers-État? Paris, 1789.',
        relatedHistorians: ['Georges Lefebvre', 'William Doyle', 'François Furet']
      },
      {
        title: 'Cahier de Doléances do Terceiro Estado da Paróquia de Écouen (Março de 1789)',
        institution: 'Archives Départementales du Val-d\'Oise / Archives Nationales',
        documentType: 'Caderno de Queixas Paroquial Oficial',
        year: '1789',
        archiveReference: 'Archives Nationales - B/III/32 (Cahiers de Doléances de la prévôté et vicomté de Paris)',
        transcriptionPt: 'Os habitantes suplicam a Sua Majestade que todos os impostos sejam no futuro suportados igualmente por todas as classes de cidadãos, sem distinção de ordens ou privilégios, e que a corveia senhorial e os direitos de caça sejam inteiramente abolidos.',
        transcriptionOrig: 'Les habitants supplient Sa Majesté que tous les impôts soient à l\'avenir supportés également par toutes les classes de citoyens, sans distinction d\'ordres ni de privilèges, et que la corvée seigneuriale et les droits de chasse soient entièrement abolis.',
        historicalRelevance: 'Exemplo autêntico da mobilização popular rural e camponesa nos Cadernos de Queixas de 1789, exigindo igualdade fiscal universal e extinção das obrigações servis e feudais.',
        abntCitation: 'PAROISSE D\'ÉCOUEN. Cahier de doléances, plaintes et remontrances du Tiers-État de la paroisse d\'Écouen. Paris: Archives Départementales, 1789.',
        chicagoCitation: 'Paroisse d\'Écouen. Cahier de doléances du Tiers-État de la paroisse d\'Écouen. Paris: Archives Départementales, 1789.',
        relatedHistorians: ['Georges Lefebvre', 'Albert Soboul']
      }
    ,
      {
              "title": "De la liberté des anciens comparée à celle des modernes (1819)",
              "institution": "Assembleia Nacional e textos públicos nos links verificados",
              "documentType": "Conferência política",
              "year": "1819",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 112.",
              "transcriptionPt": "Síntese atribuída: a liberdade moderna é gozo pacífico da independência privada sob garantias, não participação permanente como na Antiguidade.",
              "abntCitation": "CONSTANT, Benjamin. De la liberté des anciens comparée à celle des modernes. Paris, 1819.",
              "chicagoCitation": "CONSTANT, Benjamin. De la liberté des anciens comparée à celle des modernes. Paris, 1819.",
              "relatedHistorians": [
                      "Lucien Jaume",
                      "Aurelian Craiutu"
              ]
      },
      {
              "title": "De la démocratie en Amérique (1835–1840)",
              "institution": "Edições públicas nos links verificados",
              "documentType": "Tratado de ciência política",
              "year": "1835",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 112.",
              "transcriptionPt": "Síntese atribuída: igualdade de condições, associações e risco de despotismo democrático quando a centralização sufoca liberdades locais.",
              "abntCitation": "TOCQUEVILLE, Alexis de. De la démocratie en Amérique. Paris: Charles Gosselin, 1835.",
              "chicagoCitation": "TOCQUEVILLE, Alexis de. De la démocratie en Amérique. Paris: Charles Gosselin, 1835.",
              "relatedHistorians": [
                      "François Furet",
                      "Lucien Jaume"
              ]
      },
      {
              "title": "L'Ancien Régime et la Révolution (1856)",
              "institution": "Edições públicas nos links verificados",
              "documentType": "História política",
              "year": "1856",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 112.",
              "transcriptionPt": "Síntese atribuída: a Revolução completou a centralização administrativa do Antigo Regime em vez de simplesmente rompê-la.",
              "abntCitation": "TOCQUEVILLE, Alexis de. L'Ancien Régime et la Révolution. Paris: Michel Lévy frères, 1856.",
              "chicagoCitation": "TOCQUEVILLE, Alexis de. L'Ancien Régime et la Révolution. Paris: Michel Lévy frères, 1856.",
              "relatedHistorians": [
                      "François Furet"
              ]
      },
      {
              "title": "Déclaration des droits de la femme et de la citoyenne (1791)",
              "institution": "Assembleia Nacional — texto oficial nos links verificados",
              "documentType": "Declaração de direitos",
              "year": "1791",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 112.",
              "transcriptionPt": "Síntese atribuída: Gouges inclui as mulheres como cidadãs, do nascimento livre e igual à admissão aos cargos públicos.",
              "abntCitation": "GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne. Paris, 1791.",
              "chicagoCitation": "GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne. Paris, 1791.",
              "relatedHistorians": [
                      "Joan Wallach Scott",
                      "Christine Bard"
              ]
      },
      {
              "title": "Decreto de abolição da escravidão (27 de abril de 1848)",
              "institution": "Légifrance — texto oficial nos links verificados",
              "documentType": "Decreto",
              "year": "1848",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 112.",
              "transcriptionPt": "Síntese atribuída: abolição definitiva da escravidão nas colônias, após a primeira abolição de 1794 e seu restabelecimento em 1802.",
              "abntCitation": "FRANÇA. Décret du 27 avril 1848 relatif à l'abolition de l'esclavage dans les colonies et possessions françaises. Paris, 1848.",
              "chicagoCitation": "FRANÇA. Décret du 27 avril 1848 relatif à l'abolition de l'esclavage dans les colonies et possessions françaises. Paris, 1848.",
              "relatedHistorians": [
                      "Alice Conklin"
              ]
      },
      {
              "title": "Lei de separação das Igrejas e do Estado (1905)",
              "institution": "Légifrance e Assembleia Nacional — links verificados",
              "documentType": "Lei",
              "year": "1905",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 112.",
              "transcriptionPt": "Síntese atribuída: a República não reconhece, não assalaria nem subvenciona nenhum culto, garantindo liberdade de consciência.",
              "abntCitation": "FRANÇA. Loi du 9 décembre 1905 concernant la séparation des Églises et de l'État. Paris, 1905.",
              "chicagoCitation": "FRANÇA. Loi du 9 décembre 1905 concernant la séparation des Églises et de l'État. Paris, 1905.",
              "relatedHistorians": [
                      "Jean Baubérot"
              ]
      },
      {
              "title": "Programa do Conselho Nacional da Resistência (1944)",
              "institution": "Texto público nos links verificados",
              "documentType": "Programa político",
              "year": "1944",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 112.",
              "transcriptionPt": "Síntese atribuída: nacionalizações, Seguridade Social e democracia econômica como pacto da Libertação.",
              "abntCitation": "CONSELHO NACIONAL DA RESISTÊNCIA. Programme du Conseil national de la Résistance. Paris, 15 mar. 1944.",
              "chicagoCitation": "CONSELHO NACIONAL DA RESISTÊNCIA. Programme du Conseil national de la Résistance. Paris, 15 mar. 1944.",
              "relatedHistorians": [
                      "Claire Andrieu"
              ]
      },
      {
              "title": "Constituição da Quinta República (1958)",
              "institution": "Élysée e Légifrance — links verificados",
              "documentType": "Constituição",
              "year": "1958",
              "archiveReference": "Sem código de arquivo afirmado nesta expansão; localização pública nos links verificados do tópico 112.",
              "transcriptionPt": "Síntese atribuída: presidência forte e racionalização parlamentar fundadas em plena guerra da Argélia.",
              "abntCitation": "FRANÇA. Constitution du 4 octobre 1958. Paris, 1958.",
              "chicagoCitation": "FRANÇA. Constitution du 4 octobre 1958. Paris, 1958.",
              "relatedHistorians": [
                      "Julian Jackson"
              ]
      }
    ],
    historicalImpact: 'Gestou o horizonte intelectual e simbólico da Modernidade Política Ocidental, transformando súditos em cidadãos e abrindo o ciclo das Revoluções Burguesas.',
    quote: {
      text: 'A Revolução Francesa foi pensada antes de ser realizada: o Século das Luzes foi a gestação consciente da soberania da razão pública.',
      author: 'Roger Chartier',
      context: 'As Origens Culturais da Revolução Francesa (1990)'
    }
  },

  // =========================================================================
  // TÓPICO 103 (CAPÍTULO 03)
  // =========================================================================
  {
    id: 103,
    categoryNumber: '03',
    title: 'Revolução Industrial e Capitalismo: Livre Mercado, Burguesia e Divisão do Trabalho',
    category: 'Economia Política e Transformação Social',
    period: 'todos',
    periodLabel: '1760 – 1900',
    tagline: 'A máquina a vapor, a mercantilização do trabalho humano, a teoria econômica clássica e o nascimento do proletariado.',
    summary: 'A profunda metamorfose socioeconômica desencadeada pela Revolução Industrial britânica e sua expansão global. O desenvolvimento da economia política clássica com Adam Smith e David Ricardo, a teoria da mão invisível e das vantagens comparativas, a disciplina fabril, a urbanização caótica e a gestação da Questão Social.',
    mainSubjects: [
      'A mecanização fabril e o cercamento dos campos (enclosures)',
      'Adam Smith e A Riqueza das Nações: divisão do trabalho e auto-interesse',
      'David Ricardo: teoria do valor-trabalho e renda da terra',
      'A formação da classe operária fabril e o movimento ludista/cartista',
      'A mercantilização das relações sociais e as críticas de Polanyi'
    ],
    historicalContext: 'A partir da segunda metade do século XVIII, inovações técnicas como o tear mecânico e a máquina a vapor de James Watt, somadas à acumulação comercial e abundância de carvão mineral, permitiram à Grã-Bretanha multiplicar sua capacidade produtiva em escala exponencial, transformando camponeses despossuídos em força de trabalho assalariada concentrada em cidades fabris.',
    academicConsensus: 'Historiadores econômicos e sociais contemporâneos convergem em reconhecer que, embora a industrialização tenha propiciado aumentos sem precedentes na riqueza global no longo prazo, sua implantação inicial impôs custos humanos brutais (jornadas de 16 horas, exploração infantil e insalubridade crônica), o que desestabilizou o equilíbrio social e forçou a criação do direito do trabalho. Texto de **expansão** para acrescentar à caixa de tese existente do tópico 103, sem excluir o que já está lá. Manter o consenso atual já registrado — a industrialização gerou riqueza sem precedentes no longo prazo, mas sua implantação inicial impôs jornadas de até 16 horas, exploração infantil e insalubridade, forçando a criação do direito do trabalho — e acrescentar o debate abaixo.  **Consenso mínimo.** Há acordo amplo de que a Grã-Bretanha viveu, entre o fim do século XVIII e meados do XIX, uma ruptura produtiva, energética e urbana sem precedente: mecanização têxtil, carvão e vapor, cidades fabris, trabalho assalariado em massa e crescimento econômico sustentado no longo prazo. Também há acordo de que os custos iniciais foram severos e desiguais — jornadas longas, trabalho infantil e feminino mal pago, moradia insalubre, disciplina fabril — e de que o Estado liberal não foi ausente: legislou sobre fábricas (1833, 1844, 1847), minas (1842), pobres (1834), saúde pública (1848), tráfico e escravidão (1807, 1833) e combinações operárias (1799/1800, 1824/1825). O mercado de trabalho “livre” foi construído por lei, não apenas liberado por ela — ponto em que a leitura de Karl Polanyi sobre a mercadoria fictícia e o contramovimento, já presente no capítulo, encontra as fontes primárias desta expansão.  **Por que a Grã-Bretanha primeiro?** O debate continua aberto e deve ser apresentado com os lados nomeados. Robert C. Allen (University of Oxford) sustenta que salários relativamente altos e capital e energia baratos tornaram as tecnologias de ruptura — máquina a vapor, moinho de algodão, carvão na metalurgia — lucrativas de inventar e usar primeiro na Grã-Bretanha. Joel Mokyr (Northwestern University, Nobel de Economia 2025) desloca o peso para a cultura e as instituições do conhecimento útil: uma economia do saber com artesãos, engenheiros e circulação técnica capazes de gerar e difundir inovação. Kenneth Pomeranz, em *The Great Divergence* (2000), compara a Inglaterra ao delta do Yangtzé e atribui peso decisivo ao carvão acessível e às colônias como “acres fantasma” que aliviaram restrições ecológicas de terra e energia. Sven Beckert (Harvard University), em *Empire of Cotton* (2014), recoloca o algodão global no centro: escravidão nas Américas, expropriação indígena, guerra e Estado formaram um “capitalismo de guerra” que antecedeu e alimentou o capitalismo industrial. Gregory Clark, em *A Farewell to Alms* (2007), defende uma tese cultural de longo prazo sobre hábitos de trabalho e racionalidade — provocativa e controversa, não consensual. Explicações institucionais (propriedade segura, Parlamento, direito) entram no debate, mas nenhuma delas, sozinha, fecha a questão; o capítulo deve dizer isso em vez de eleger uma causa única.  **Padrão de vida: médias escondem perdas.** Eric Hobsbawm e E. P. Thompson, já no capítulo, leem a transição como catástrofe social para muitos e, ao mesmo tempo, formação de uma classe operária com cultura e consciência próprias — Thompson insiste que a classe participou da própria formação, entre 1780 e 1832, e não foi apenas produto passivo da fábrica. A história econômica quantitativa corrige e complica: salários reais, consumo, mortalidade, estatura, horas e distribuição variam por região, sexo, idade e ocupação, e uma média nacional pode subir enquanto grupos inteiros perdem autonomia, ofício e saúde. Jane Humphries, a partir de mais de 600 autobiografias operárias, mostra a infância trabalhadora por dentro e contesta a leitura de que o trabalho infantil era simplesmente “escolha ótima” das famílias: pobreza, queda do salário adulto e falha de coordenação empurravam crianças ao trabalho, que por sua vez pressionava o salário adulto. As fontes primárias sustentam os dois lados do cuidado: os depoimentos de Sadler (1832) e o relatório de Chadwick (1842) documentam jornadas, espancamentos, doença e moradia; mas são documentos de campanha reformista e de administração oficial, com seleção e agenda, e devem ser cruzados com inspetores de fábrica, autobiografias e séries quantitativas. Our World in Data resume a trajetória longa: a industrialização inicialmente aumentou a demanda por trabalho infantil e só depois contribuiu para eliminá-lo — legislação, escolarização, renda familiar, tecnologia e normas sociais fizeram o trabalho, não o crescimento sozinho.  **Mulheres, crianças e a forma da proteção.** Os Factory Acts protegeram restringindo: 1833 limitou crianças, 1844 estendeu o teto às mulheres adultas e impôs segurança de máquinas, 1847 consagrou as dez horas para mulheres e jovens — e o debate de 1850 mostra empregadores explorando os *relays* até a correção legal. A mesma legislação que reduziu jornadas também reforçou a norma do provedor masculino e excluiu mulheres de empregos, como nas minas em 1842. John Stuart Mill, em *The Subjection of Women* (1869), fornece o contraponto primário: a subordinação legal das mulheres como obstáculo ao progresso, a substituir por igualdade perfeita. O capítulo deve manter as duas verdades juntas: proteção real contra jornadas destrutivas e construção simultânea de uma ordem de gênero.  **Mercado, Estado e os clássicos sem caricatura.** Adam Smith não é o profeta do laissez-faire absoluto: reserva ao soberano defesa, justiça e obras e instituições públicas, e desconfia de monopólios e conluios de comerciantes. David Ricardo faz da distribuição entre renda da terra, lucro e salários o problema central e, em 1821, admite no capítulo sobre maquinaria que a máquina pode prejudicar trabalhadores. Thomas Malthus, lido na primeira edição de 1798 e nas ampliações posteriores, é mais do que a fórmula geométrico/aritmético: é uma teoria dos freios sobre a população que influenciou tanto a Poor Law de 1834 quanto, depois, Darwin. John Stuart Mill, em 1848, separa leis da produção de leis da distribuição — estas, instituições humanas reformáveis — e assim abre, dentro da economia política clássica, espaço para regulação e cooperativas, como a de Rochdale (1844). Friedrich Hayek e Walter Eucken, já presentes no capítulo, devem ser confrontados com esse registro: a ordem de mercado britânica nasceu com inspetores de fábrica, workhouses, proibição de combinações e, depois, dez horas impostas por lei. Engels (1845) e Marx (1848, 1867) leem o mesmo processo pelo avesso — competição que cria o proletariado, salário como preço de uma mercadoria, acumulação primitiva como expropriação — e suas descrições devem ser testadas contra as fontes oficiais que eles próprios usaram, não aceitas nem descartadas por princípio.  **Império e escravidão.** A industrialização britânica esteve conectada ao algodão produzido por escravizados, a mercados coloniais, finanças e violência imperial; o debate historiográfico é sobre o peso causal relativo dessas conexões, não sobre sua existência. Os números devem vir com método: Slave Voyages estima 12.521.337 pessoas embarcadas no tráfico transatlântico entre 1501 e 1866, 3.259.441 delas em navios britânicos, a partir de mais de 36 mil viagens documentadas — estimativa modelada, com incerteza declarada. O Slave Trade Act de 1807 proibiu o tráfico por súditos britânicos sem emancipar os já escravizados; o Slavery Abolition Act de 1833 emancipou nas colônias a partir de 1834, com *apprenticeship* transitório e indenização a proprietários. Abolição e industrialização são contemporâneas e entrelaçadas, não capítulos separados. Para crescimento comparado de longo prazo, o Maddison Project Database 2023 (169 países, DOI 10.34894/INZBF2) oferece séries de PIB per capita reconstruídas com PPP — úteis para ordem de grandeza, insuficientes para bem-estar e distribuição.  **Trabalhadores como atores.** Ludismo sob as Combination Acts, petições de dez mil operários de Leeds em 1832, cartismo com milhões de assinaturas em 1839 e 1842, campanha Ten Hours, cooperativismo de Rochdale e depoimentos de crianças e pais perante Sadler mostram organização, programa e negociação — não apenas sofrimento. A Great Exhibition de 1851, com mais de seis milhões de visitantes diante de máquinas em movimento, é a imagem oficial desse mundo novo; o capítulo a lê também pelo avesso, perguntando quem produzia, com que jornada e a que custo, as mercadorias expostas no Crystal Palace.  **O que continua em debate.** Por que a Grã-Bretanha e não a China ou outra região europeia; quanto do ganho de longo prazo chegou, e quando, a quem trabalhava; se o trabalho infantil recuou por lei, escola, salário adulto ou tecnologia, e em que ordem; qual o peso da escravidão e do império na acumulação industrial; e se a regulação fabril foi conquista operária, paternalismo de elite, necessidade sanitária ou tudo isso em proporções variáveis por década. Apresentar o debate com especialistas nomeados, fontes primárias datadas e números com faixa e método é o padrão deste capítulo — sem resumir, sem excluir o que já existe e sem transformar tese controversa em consenso.',
    keyActors: [
      'Adam Smith (1723–1790)',
      'David Ricardo (1772–1823)',
      'Thomas Malthus (1766–1834)',
      'Richard Arkwright (1732–1792)',
      'Robert Peel (1788–1850)'
    ],
    historiansInvolved: [
      'Eric Hobsbawm',
      'Karl Polanyi',
      'Gareth Stedman Jones',
      'Friedrich Hayek',
      'Walter Eucken'
    ],
    primarySources: [
      {
        title: 'Documento 1: Adam Smith — A Riqueza das Nações (1776)',
        institution: 'National Library of Scotland / University of Glasgow Archive',
        documentType: 'Tratado Fundamental de Economia Política Clássica',
        year: '1776',
        archiveReference: 'Sp Coll Ferguson Al-a.36-37',
        transcriptionPt: 'Um homem puxa o arame, outro o endireita, um terceiro o corta, um quarto o afia, um quinto esmerilha a ponta para receber a cabeça... A importante atividade de fabricar um alfinete é assim dividida em cerca de dezoito operações distintas. Com essa divisão, dez pessoas podiam fabricar mais de quarenta e oito mil alfinetes em um único dia. Mas se todos tivessem trabalhado separadamente e independentemente, certamente nenhum deles teria conseguido produzir sequer vinte alfinetes.',
        transcriptionOrig: 'One man draws out the wire, another straights it, a third cuts it, a fourth points it, a fifth grinds it at the top for receiving the head... the important business of making a pin is, in this manner, divided into about eighteen distinct operations.',
        abntCitation: 'SMITH, Adam. An Inquiry into the Nature and Causes of the Wealth of Nations. Londres: W. Strahan e T. Cadell, 1776.',
        chicagoCitation: 'Smith, Adam. The Wealth of Nations. London: Strahan and Cadell, 1776.',
        relatedHistorians: ['Karl Polanyi', 'Friedrich Hayek', 'Robert C. Allen']
      },
      {
        title: 'Documento 2: Thomas Robert Malthus — Ensaio sobre o Princípio da População (1798)',
        institution: 'British Library / Jesus College Cambridge Archive',
        documentType: 'Ensaio Demográfico e Econômico Clássico',
        year: '1798',
        archiveReference: 'BL 1027.i.1 / Sp Coll Malthus',
        transcriptionPt: 'Afirmo que a capacidade de crescimento da população é infinitamente maior do que a capacidade da terra de produzir subsistência para o homem. A população, quando não controlada, cresce em progressão geométrica. A subsistência cresce apenas em progressão aritmética. Um conhecimento superficial de números demonstrará a imensidão do primeiro poder em comparação ao segundo.',
        transcriptionOrig: 'Population, when unchecked, increases in a geometrical ratio. Subsistence increases only in an arithmetical ratio. A slight acquaintance with numbers will shew the immensity of the first power in comparison of the second.',
        abntCitation: 'MALTHUS, Thomas Robert. An Essay on the Principle of Population. Londres: J. Johnson, 1798.',
        chicagoCitation: 'Malthus, Thomas Robert. An Essay on the Principle of Population. London: J. Johnson, 1798.',
        relatedHistorians: ['David Ricardo', 'Eric Hobsbawm']
      },
      {
        title: 'Documento 3: David Ricardo — Princípios de Economia Política e Tributação (1817)',
        institution: 'University College London (UCL) Special Collections / British Museum',
        documentType: 'Tratado de Distribuição e Comércio Internacional',
        year: '1817',
        archiveReference: 'UCL Ricardo Papers MS ADD 123',
        transcriptionPt: 'O valor de uma mercadoria, ou a quantidade de qualquer outra mercadoria pela qual ela será trocada, depende da quantidade relativa de trabalho necessária para a sua produção, e não da maior ou menor compensação que é paga por esse trabalho... Num sistema de comércio perfeitamente livre, cada país dedica naturalmente o seu capital e o seu trabalho às atividades que lhe são mais benéficas (vantagens comparativas).',
        transcriptionOrig: 'The value of a commodity, or the quantity of any other commodity for which it will exchange, depends on the relative quantity of labour which is necessary for its production...',
        abntCitation: 'RICARDO, David. On the Principles of Political Economy and Taxation. Londres: John Murray, 1817.',
        chicagoCitation: 'Ricardo, David. On the Principles of Political Economy and Taxation. London: John Murray, 1817.',
        relatedHistorians: ['Karl Marx', 'Piero Sraffa']
      },
      {
        title: 'Documento 4: Relatório Parlamentar da Comissão Sadler sobre o Trabalho Fabril Infantil (1832)',
        institution: 'British Parliamentary Archives / Hansard Parliamentary Records',
        documentType: 'Relatório Oficial de Inquérito Parlamentar (Blue Book)',
        year: '1832',
        archiveReference: 'House of Commons Sessional Papers 1831-32, Vol. XV (HC 706)',
        transcriptionPt: 'Pergunta a Matthew Crabtree: A que idade você começou a trabalhar na fábrica de fiação? Resposta: Aos oito anos de idade. Pergunta: Quais eram os horários de trabalho? Resposta: Das seis da manhã às oito da noite, com apenas trinta minutos no meio-dia. Pergunta: Você já foi agredido ou açoitado durante o turno? Resposta: Sim, quando começávamos a cochilar por exaustão ou nos atrasávamos cinco minutos, os capatazes nos golpeavam com correias de couro com fivelas para que as máquinas não parassem.',
        transcriptionOrig: 'Question: At what age did you begin to work in the factory? Answer: At eight years of age... Question: Did you not become very fatigued? Answer: Yes, so much so that if we paused for a minute we were beaten with the strap.',
        abntCitation: 'GREAT BRITAIN. Parliament. Report of the Select Committee on the Bill for the Regulation of Factories. Londres: House of Commons, 1832.',
        chicagoCitation: 'Select Committee on the Factory Bill. Sadler Report. London: House of Commons, 1832.',
        relatedHistorians: ['Eric Hobsbawm', 'Karl Polanyi', 'E. P. Thompson']
      },
      {
        title: 'Documento 5: Factory Act de 1833 (Lei Fabril de Regulação das Indústrias Têxteis)',
        institution: 'The National Archives (Kew, Reino Unido) / Parliamentary Archives',
        documentType: 'Estatuto Legal e Lei Trabalhista Regulatória',
        year: '1833',
        archiveReference: 'Public General Act 3 & 4 Will. IV, c. 103',
        transcriptionPt: 'Fica decretado que, a partir de 1º de janeiro de 1834, nenhuma pessoa com menos de dezoito anos de idade poderá trabalhar à noite em qualquer fábrica de algodão, lã, linho ou seda... Nenhuma criança com menos de nove anos poderá ser empregada em qualquer fábrica têxtil... Fica estabelecido o limite máximo de quarenta e oito horas semanais para menores de treze anos e é criado o cargo de Inspetor Real de Fábricas com poderes judiciais de fiscalização.',
        transcriptionOrig: 'Be it enacted that from and after the First Day of January 1834 no Person under Eighteen Years of Age shall be allowed to work in the Night... nor shall any Child under Nine Years of Age be employed.',
        abntCitation: 'GREAT BRITAIN. Factory Act 1833 (3 & 4 Will. IV, c. 103). Londres: Eyre & Spottiswoode, 1833.',
        chicagoCitation: 'Parliament of the United Kingdom. Factory Act of 1833. London, 1833.',
        relatedHistorians: ['David S. Landes', 'E. P. Thompson']
      },
      {
        title: 'Documento 6: Factory Act de 1844 (Lei Fabril de Proteção de Maquinário e Trabalho Feminino)',
        institution: 'The National Archives (Kew, Reino Unido)',
        documentType: 'Estatuto Legal Protetivo e Sanitário',
        year: '1844',
        archiveReference: 'Public General Act 7 & 8 Vict., c. 15',
        transcriptionPt: 'Todas as peças de maquinário perigoso, eixos de transmissão, engrenagens e rodas d’água em movimento deverão ser obrigatoriamente cercadas e protegidas por grades fixas... O trabalho de mulheres adultas em fábricas passa a ser submetido às mesmas restrições de horários e turnos aplicadas aos jovens do sexo masculino, proibindo jornadas noturnas femininas.',
        transcriptionOrig: 'Every Fly-wheel directly connected with the Steam Engine or Water-wheel, and every hoist or teagle, near to which Children or young Persons are liable to pass or be employed, shall be securely fenced...',
        abntCitation: 'GREAT BRITAIN. Factory Act 1844 (7 & 8 Vict., c. 15). Londres: Queen’s Printer, 1844.',
        chicagoCitation: 'Parliament of the United Kingdom. Factory Act of 1844. London, 1844.',
        relatedHistorians: ['Karl Polanyi', 'Robert C. Allen']
      },
      {
        title: 'Documento 7: Karl Marx e Friedrich Engels — Manifesto do Partido Comunista (1848)',
        institution: 'International Institute of Social History (IISH / Amsterdã) / British Library',
        documentType: 'Manifesto Político-Filosófico Revolucionário',
        year: '1848',
        archiveReference: 'IISH Call No. Bro 247/1 / Marx-Engels Nachlass',
        transcriptionPt: 'A história de todas as sociedades até hoje existentes é a história das lutas de classes... A sociedade burguesa moderna, que brotou das ruínas da sociedade feudal, não aboliu os antagonismos de classe. Não fez mais do que colocar novas classes, novas condições de opressão, novas formas de luta no lugar das antigas. A sociedade divide-se cada vez mais em dois grandes campos inimigos: a Burguesia e o Proletariado.',
        transcriptionOrig: 'Die Geschichte aller bisherigen Gesellschaft ist die Geschichte von Klassenkämpfen... Die aus dem Untergang der feudalen Gesellschaft hervorgegangene moderne bürgerliche Gesellschaft hat die Klassengegensätze nicht aufgehoben.',
        abntCitation: 'MARX, Karl; ENGELS, Friedrich. Manifest der Kommunistischen Partei. Londres: J. E. Burghard, 1848.',
        chicagoCitation: 'Marx, Karl, and Friedrich Engels. The Communist Manifesto. London: Burghard, 1848.',
        relatedHistorians: ['Eric Hobsbawm', 'Gareth Stedman Jones']
      },
      {
        title: 'Documento 8: Karl Marx — O Capital: Crítica da Economia Política, Livro I (1867)',
        institution: 'International Institute of Social History (Amsterdã) / Museu Britânico',
        documentType: 'Tratado de Crítica Econômica e Teoria do Mais-Valor',
        year: '1867',
        archiveReference: 'Otto Meissner Verlag 1867 / IISH ARCH00860',
        transcriptionPt: 'A produção de mais-valia absoluta se realiza com o prolongamento da jornada de trabalho além dos limites dentro dos quais o trabalhador produz apenas o equivalente ao valor de sua força de trabalho... O capital é trabalho morto que, como um vampiro, só vive de sugar trabalho vivo, e vive tanto mais quanto mais trabalho suga.',
        transcriptionOrig: 'Die Produktion des absoluten Mehrwerts geschieht durch Verlängerung des Arbeitstags... Das Kapital ist verstorbne Arbeit, die sich nur vampirmäßig belebt durch Einsaugung lebendiger Arbeit...',
        abntCitation: 'MARX, Karl. Das Kapital: Kritik der politischen Oekonomie. Hamburgo: Otto Meissner, 1867.',
        chicagoCitation: 'Marx, Karl. Das Kapital. Hamburg: Otto Meissner, 1867.',
        relatedHistorians: ['David Harvey', 'Piero Sraffa', 'Eric Hobsbawm']
      },
      {
        title: 'Documento 9: Friedrich Engels — A Situação da Classe Trabalhadora na Inglaterra (1845)',
        institution: 'Deutsches Historisches Museum / British Library',
        documentType: 'Investigação Social Empírica e Sociológica',
        year: '1845',
        archiveReference: 'Wigand Verlag Leipzig 1845 / BL 1141.d.32',
        transcriptionPt: 'Em Little Ireland, em Manchester, cerca de quatro mil pessoas vivem em casebres infectos cercados de lamaçal e carcaças de animais em putrefação. O rio Medlock corre negro e fétido como uma cloaca aberta. Não há um único vaso sanitário para cada duzentas pessoas. As crianças andam nuas ou cobertas de trapos e a tuberculose e o tifo ceifam famílias inteiras antes dos vinte anos.',
        transcriptionOrig: 'In Little Ireland wohnen etwa viertausend Menschen fast ganz in Hütten, die in tiefen Pfützen und Schlamm stehen... Die ganze Gegend ist ein Pfuhl des Elends.',
        abntCitation: 'ENGELS, Friedrich. Die Lage der arbeitenden Klasse in England. Leipzig: Otto Wigand, 1845.',
        chicagoCitation: 'Engels, Friedrich. The Condition of the Working Class in England. Leipzig: Wigand, 1845.',
        relatedHistorians: ['E. P. Thompson', 'Eric Hobsbawm']
      },
      {
        title: 'Documento 10: Carta do Povo — The People’s Charter (1838)',
        institution: 'British Library / Working Class Movement Library (Salford)',
        documentType: 'Petição Constitucional e Programa Político Operário',
        year: '1838',
        archiveReference: 'BL Cup.403.l.10 / WCML Charter Archive',
        transcriptionPt: 'Reivindicamos os Seis Pontos da Carta: 1. Sufrágio universal para todo homem maior de vinte e um anos; 2. Voto secreto por cédula para proteger o eleitor contra coação patrimonial do patrão; 3. Nenhuma exigência de qualificação por propriedade para deputados; 4. Pagamento de salários parlamentares para permitir que os trabalhadores representem seus pares; 5. Distritos eleitorais proporcionais à população; 6. Eleições parlamentares anuais.',
        transcriptionOrig: 'The Six Points of the People’s Charter: 1. Universal Suffrage; 2. Equal Ballot; 3. No Property Qualification for Members of Parliament; 4. Annual Parliaments; 5. Payment of Members; 6. Equal Constituencies.',
        abntCitation: 'LONDON WORKING MEN’S ASSOCIATION. The People’s Charter. Londres: LWMA, 1838.',
        chicagoCitation: 'London Working Men’s Association. The People’s Charter. London, 1838.',
        relatedHistorians: ['Gareth Stedman Jones', 'E. P. Thompson']
      },
      {
              "title": "Documento 11: SMITH, Adam. *An Inquiry into the Nature and Causes of the Wealth of Nations*. London: W. Strahan; T. Cadell, 1776.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Divisão do trabalho, extensão do mercado, salários/lucros/renda e os deveres do soberano (defesa, justiça, obras e instituições públicas). Não é manifesto de laissez-faire absoluto: Smith desconfia de monopólios e de comerciantes conspirando contra o público, e reserva funções ao Estado. Edição de leitura: Cannan (1904), sobre a 5ª edição (1789). Links verificados: nº 21 (EconLib) e nº 22 (Gutenberg).",
              "transcriptionOrig": "",
              "abntCitation": "SMITH, Adam. *An Inquiry into the Nature and Causes of the Wealth of Nations*. London: W. Strahan; T. Cadell, 1776.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 12: MALTHUS, Thomas Robert. *An Essay on the Principle of Population*. London: J. Johnson, 1798.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): População pressionando os meios de subsistência; freios preventivos e positivos. Ler a 1ª edição (1798) separada das edições posteriores, muito ampliadas e empíricas; a caricatura “geométrico x aritmético” sem os freios distorce o argumento. Links verificados: nº 23 (EconLib, 1ª edição), nº 24 (Gutenberg) e nº 28 (nota sobre as leituras equivocadas).",
              "transcriptionOrig": "",
              "abntCitation": "MALTHUS, Thomas Robert. *An Essay on the Principle of Population*. London: J. Johnson, 1798.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 13: RICARDO, David. *On the Principles of Political Economy and Taxation*. London: John Murray, 1817; 3. ed. 1821.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Distribuição entre renda da terra, lucro e salários como problema central; valor, vantagens comparativas e, na 3ª edição, o capítulo novo “On Machinery”, admitindo que a máquina pode prejudicar os trabalhadores no curto prazo. Citar sempre a edição usada (1817 ou 1821). Link verificado: nº 25 (EconLib, 3ª edição).",
              "transcriptionOrig": "",
              "abntCitation": "RICARDO, David. *On the Principles of Political Economy and Taxation*. London: John Murray, 1817; 3. ed. 1821.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 14: MILL, John Stuart. *Principles of Political Economy with Some of Their Applications to Social Philosophy*. London: John W. Parker, 1848.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Síntese clássica madura: produção regida por leis “naturais”, distribuição como instituição humana e, portanto, reformável; abre espaço teórico para regulação, cooperativas e limites à herança dentro da economia política liberal. Edição de leitura: Ashley (1909), sobre a 7ª (1870). Link verificado: nº 26.",
              "transcriptionOrig": "",
              "abntCitation": "MILL, John Stuart. *Principles of Political Economy with Some of Their Applications to Social Philosophy*. London: John W. Parker, 1848.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 15: MILL, John Stuart. *The Subjection of Women*. London: Longmans, Green, Reader, and Dyer, 1869.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Subordinação legal das mulheres como obstáculo ao progresso; igualdade perfeita sem privilégio nem incapacidade. Documento-chave para não tratar as mulheres do capítulo só como “protegidas” pelos Factory Acts: trabalho têxtil e doméstico, salários menores e exclusão política são a outra face. Link verificado: nº 27.",
              "transcriptionOrig": "",
              "abntCitation": "MILL, John Stuart. *The Subjection of Women*. London: Longmans, Green, Reader, and Dyer, 1869.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 16: REINO UNIDO. Combination Acts de 1799 (39 Geo. 3 c. 81) e 1800 (39 & 40 Geo. 3 c. 106); revogação em 1824 e Combinations of Workmen Act 1825",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Proibição geral de combinações operárias e de negociação coletiva no contexto do medo da Revolução Francesa; revogação em 1824 (campanha de Francis Place e Joseph Hume) seguida de restrição renovada em 1825, que permitia combinar-se só sobre salários e horas dos presentes, mantendo o resto como conspiração. Sem link oficial aberto nesta leva; índice documental com procedência rotulada no link nº 32.",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. Combination Acts de 1799 (39 Geo. 3 c. 81) e 1800 (39 & 40 Geo. 3 c. 106); revogação em 1824 e Combinations of Workmen Act 1825 (6 Geo. 4 c. 129).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 17: REINO UNIDO. *An Act for the Abolition of the Slave Trade*. 47 Geo. 3 sess. 1 c. 36, 25 mar. 1807.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Proíbe, a partir de 1º maio 1807, o tráfico africano de escravizados por súditos britânicos, com multas, perda de navios e proibição de seguros do tráfico. Não emancipou os já escravizados nem acabou com a escravidão colonial. Link verificado: nº 33 (transcrição); página oficial legislation.gov.uk bloqueada nesta leva (ver lista de bloqueados).",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. *An Act for the Abolition of the Slave Trade*. 47 Geo. 3 sess. 1 c. 36, 25 mar. 1807.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 18: REINO UNIDO. *Slavery Abolition Act*. 3 & 4 Will. 4 c. 73, 1833.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Emancipação nas colônias britânicas a partir de 1º ago. 1834 (seção 12), com o regime transitório de *apprenticeship* e indenização aos proprietários a comentar a partir do texto completo antes de detalhar valores. Link verificado: nº 34 (índice oficial; não é texto integral).",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. *Slavery Abolition Act*. 3 & 4 Will. 4 c. 73, 1833.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 19: REINO UNIDO. Parlamento. Petição dos operários de Leeds e debate sobre o trabalho infantil, apresentado por Michael Sadler, 1º fev. 1832; *R",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): A petição e os depoimentos (crianças desde os 6–8 anos, 14–16 horas, espancamentos, multas) são fonte primária parlamentar, mas com seleção e perguntas indutivas do campo reformista: cruzar com inspetores de fábrica, autobiografias operárias (Humphries) e a defesa dos fabricantes ouvida no próprio debate. Links verificados: nº 5 (Hansard) e nº 6 (depoimentos transcritos).",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. Parlamento. Petição dos operários de Leeds e debate sobre o trabalho infantil, apresentado por Michael Sadler, 1º fev. 1832; *Report from the Select Committee on the Bill to Regulate the Labour of Children in the Mills and Factories of the United Kingdom* (Sadler Report), 1832.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 20: REINO UNIDO. *Labour of Children, etc., in Factories Act* (Factory Act 1833). 3 & 4 Will. 4 c. 103, 29 ago. 1833.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Proíbe menores de 9 anos nas fábricas têxteis, limita 9–13 anos a 48 horas semanais (com transição por idade e exceções, como a seda — não resumir como “8 horas” sem a transição), 13–18 anos a 12 horas, exige escola e cria o inspetorado fabril profissional. Links verificados: nº 1 (Parliament) e nº 2 (texto integral transcrito).",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. *Labour of Children, etc., in Factories Act* (Factory Act 1833). 3 & 4 Will. 4 c. 103, 29 ago. 1833.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 21: REINO UNIDO. *Poor Law Amendment Act* (New Poor Law). 4 & 5 Will. 4 c. 76, 14 ago. 1834.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Comissão central, uniões de paróquias, *workhouse test* e princípio da *less eligibility*: a ajuda deveria ser menos atraente que o pior trabalho independente. Na prática, a ajuda fora da workhouse não desapareceu por completo; a oposição popular está documentada no cartaz de 1837 (HO 44/27). Links verificados: nº 7 (texto integral transcrito) e nº 8 (National Archives).",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. *Poor Law Amendment Act* (New Poor Law). 4 & 5 Will. 4 c. 76, 14 ago. 1834.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 22: LOVETT, William; PLACE, Francis. *The People’s Charter*. London: London Working Men’s Association, 1838; atas da Working Men’s Association, ",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Seis pontos: sufrágio masculino universal, voto secreto, parlamentos anuais, distritos iguais, pagamento de deputados e fim do censo de propriedade para ser deputado. Trabalhadores como atores políticos, não só vítimas da fábrica. Links verificados: nº 12 (Parliament) e nº 13 (catálogo da British Library; acesso físico).",
              "transcriptionOrig": "",
              "abntCitation": "LOVETT, William; PLACE, Francis. *The People’s Charter*. London: London Working Men’s Association, 1838; atas da Working Men’s Association, 1836–1849 (British Library, Add MS 37773-37776).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 23: REINO UNIDO. *Mines Act*. 5 & 6 Vict. c. 99, 1842.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Proíbe mulheres e meninas em minas e carvoarias subterrâneas e regula meninos, após a comissão Ashley expor o trabalho subterrâneo infantil e feminino. Proteção e exclusão ao mesmo tempo: retira mulheres de um emprego e reforça a norma do provedor masculino. Link verificado: nº 9 (legislation.gov.uk, PDF).",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. *Mines Act*. 5 & 6 Vict. c. 99, 1842.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 24: CHADWICK, Edwin. *Report on an Inquiry into the Sanitary Condition of the Labouring Population of Great Britain*. London: HMSO, 1842.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Doença ligada a superlotação, drenagem, água e remoção de resíduos; a “questão social” vira questão de saúde pública e de engenharia sanitária, preparando o Public Health Act 1848. Chadwick digeriu evidências de médicos e autoridades locais — é síntese oficial com agenda reformista, não levantamento neutro. Link verificado: nº 11 (texto integral).",
              "transcriptionOrig": "",
              "abntCitation": "CHADWICK, Edwin. *Report on an Inquiry into the Sanitary Condition of the Labouring Population of Great Britain*. London: HMSO, 1842.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 25: REINO UNIDO. *Factories Act*. 7 & 8 Vict. c. 15, 1844.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Mulheres adultas passam à proteção dos “young persons” (teto de 12 horas e proibição de trabalho noturno), crianças de 8–13 anos em meio período (cerca de 6,5 horas, com escola), cercamento obrigatório de máquinas perigosas e proibição de limpar máquina em movimento. Link verificado: nº 3 (Parliament). Texto integral em vLex está em paywall (bloqueados).",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. *Factories Act*. 7 & 8 Vict. c. 15, 1844.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 26: ROCHDALE EQUITABLE PIONEERS SOCIETY. Abertura da loja cooperativa, 31 Toad Lane, Rochdale, 21 dez. 1844; princípios de Rochdale.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Resposta operária pelo consumo e pela autogestão: adesão aberta, controle democrático, dividendo sobre compras, juro limitado ao capital, neutralidade, comércio à vista e educação. O número tradicional de 28 pioneiros deve ser tratado com cautela se citado. Link verificado: nº 14.",
              "transcriptionOrig": "",
              "abntCitation": "ROCHDALE EQUITABLE PIONEERS SOCIETY. Abertura da loja cooperativa, 31 Toad Lane, Rochdale, 21 dez. 1844; princípios de Rochdale.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 27: ENGELS, Friedrich. *Die Lage der arbeitenden Klasse in England* [*A Situação da Classe Trabalhadora na Inglaterra*]. Leipzig, 1845.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Observação direta de Manchester e uso de relatórios oficiais: competição entre operários, salário familiar rebaixado pelo trabalho de mulheres e crianças, moradia e doença. Fonte primária engajada; confrontar com inspetores, Chadwick e a historiografia quantitativa, sem descartá-la por ser partidária nem tomá-la como censo. Link verificado: nº 29 (capítulo “Competition”).",
              "transcriptionOrig": "",
              "abntCitation": "ENGELS, Friedrich. *Die Lage der arbeitenden Klasse in England* [*A Situação da Classe Trabalhadora na Inglaterra*]. Leipzig, 1845.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 28: REINO UNIDO. *Factories Act* (Ten Hours Act). 10 & 11 Vict. c. 29, 1847; debate de correção, Hansard, 14 mar. 1850.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Teto de dez horas para mulheres e jovens nos têxteis (onze horas na transição, dez a partir de 1848), vitória da campanha Ten Hours; o defeito dos *relays* permitiu fracionar o dia e foi corrigido em 1850/1853. O debate de 1850 registra ainda o fracasso das previsões de ruína industrial. Links verificados: nº 3 e nº 4. Texto integral em vLex está em paywall (bloqueados).",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. *Factories Act* (Ten Hours Act). 10 & 11 Vict. c. 29, 1847; debate de correção, Hansard, 14 mar. 1850.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 29: MARX, Karl; ENGELS, Friedrich. *Manifest der Kommunistischen Partei* [*Manifesto do Partido Comunista*]. London, 1848.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Burguesia como classe revolucionária, mercado mundial, simplificação dos antagonismos e proletariado como produto da indústria moderna. Documento político de 1848, não descrição neutra: sua força e seu limite estão no mesmo gesto. Link verificado: nº 30 (capítulo I).",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl; ENGELS, Friedrich. *Manifest der Kommunistischen Partei* [*Manifesto do Partido Comunista*]. London, 1848.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 30: REINO UNIDO. *Public Health Act*. 11 & 12 Vict. c. 63, 1848.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Primeira estrutura nacional de saúde pública (conselho geral, conselhos locais, drenagem e abastecimento), resposta institucional ao relatório Chadwick e às epidemias urbanas. O Estado liberal legislando sobre a cidade industrial. Link verificado: nº 10 (recursos oficiais com PDF).",
              "transcriptionOrig": "",
              "abntCitation": "REINO UNIDO. *Public Health Act*. 11 & 12 Vict. c. 63, 1848.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 31: GREAT EXHIBITION OF THE WORKS OF INDUSTRY OF ALL NATIONS. Crystal Palace, Hyde Park, London, 1 maio–15 out. 1851.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Mais de 100 mil objetos (matérias-primas, máquinas, manufaturas, belas-artes) e mais de seis milhões de visitantes: a indústria como espetáculo e como hierarquia colonial do progresso, a ler criticamente — inclusive a observação de época de que máquinas dispensavam artesãos bem pagos. Links verificados: nº 15 (LOC), nº 16 (V&A) e nº 17 (Royal Collection Trust).",
              "transcriptionOrig": "",
              "abntCitation": "GREAT EXHIBITION OF THE WORKS OF INDUSTRY OF ALL NATIONS. Crystal Palace, Hyde Park, London, 1 maio–15 out. 1851.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 32: MARX, Karl. *Das Kapital*, Livro I. Hamburg, 1867.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Valor, mais-valia, jornada de trabalho, maquinaria e acumulação primitiva como expropriação dos produtores imediatos. Nesta leva só foi aberto um resumo do capítulo da tendência histórica da acumulação; citação literal exige edição completa com página. Link verificado (resumo, rotulado): nº 31.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. *Das Kapital*, Livro I. Hamburg, 1867.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 33: BOULTON & WATT. Rotative Steam Engine (“Lap engine”), Soho, 1788 (Science Museum Group, co50948); patente de James Watt, 1769.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Objeto-documento da ruptura energética: condensador separado e consumo de combustível inferior a um terço do Newcomen; 451 motores Boulton & Watt até 1800. Não confundir invenção com difusão instantânea: a máquina a vapor conviveu por décadas com água, animais e trabalho manual. Links verificados: nº 18 e nº 19.",
              "transcriptionOrig": "",
              "abntCitation": "BOULTON & WATT. Rotative Steam Engine (“Lap engine”), Soho, 1788 (Science Museum Group, co50948); patente de James Watt, 1769.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 34: ALEMANHA. Censos empresariais de 1882, 1895 e 1907 (tabela de concentração de empresas), via GHDI.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Comparação da industrialização tardia: concentração crescente do emprego em grandes unidades, extrema em mineração e salinas. Usar só como contraste com o caso britânico, declarando território, período e método (unidade de produção, sem dupla contagem a partir de 1882). Link verificado: nº 39.",
              "transcriptionOrig": "",
              "abntCitation": "ALEMANHA. Censos empresariais de 1882, 1895 e 1907 (tabela de concentração de empresas), via GHDI.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 35: SLAVE VOYAGES. *Trans-Atlantic Slave Trade Database* — estimativas e ensaio metodológico.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Base de dados como documento historiográfico: 12.521.337 embarcados estimados (1501–1866), 3.259.441 em navios britânicos, a partir de mais de 36 mil viagens documentadas. Apresentar sempre como estimativa modelada com método e incerteza, ligando algodão, finanças e mercados coloniais à industrialização sem transformar correlação em peso causal único. Links verificados: nº 35 e nº 36.",
              "transcriptionOrig": "",
              "abntCitation": "SLAVE VOYAGES. *Trans-Atlantic Slave Trade Database* — estimativas e ensaio metodológico.",
              "chicagoCitation": "",
              "relatedHistorians": []
      }
    ],
    historicalImpact: 'Estruturou o sistema de produção fabril moderno, o sistema financeiro internacional e gerou as duas grandes classes antagônicas do século XIX e XX: a burguesia detentora dos meios de produção e o proletariado assalariado.',
    quote: {
      text: 'O nascimento do mercado autorregulado não foi um processo espontâneo: o laissez-faire precisou da intervenção contínua da legislação do Estado para desmantelar os laços comunitários tradicionais.',
      author: 'Karl Polanyi',
      context: 'A Grande Transformação (1944)'
    }
  },

  // =========================================================================
  // TÓPICO 104 (CAPÍTULO 04)
  // =========================================================================
  {
    id: 104,
    categoryNumber: '04',
    title: 'Socialismo Utópico e Anarquismo: Saint-Simon, Fourier, Proudhon e Bakunin',
    category: 'Correntes Emancipatórias e Antiautoritárias',
    period: 'todos',
    periodLabel: '1800 – 1880',
    tagline: 'A denúncia da exploração fabril, a proposta dos falanstérios, o mutualismo proudhoniano e a rebelião anarquista contra o Estado.',
    summary: 'Estudo do florescimento das primeiras correntes socialistas (Saint-Simon, Charles Fourier, Robert Owen) baseadas no cooperativismo e no redesenho voluntário das comunidades humanas, seguido pelo desenvolvimento do anarquismo moderno com Pierre-Joseph Proudhon e Mikhail Bakunin, que propuseram a supressão imediata de toda autoridade estatal e hierárquica em favor da livre federação de produtores.',
    mainSubjects: [
      'O socialismo utópico: a reorganização tecnocrática de Saint-Simon',
      'Charles Fourier e a teoria das paixões atraentes nos Falanstérios',
      'Robert Owen e o cooperativismo de New Lanark e New Harmony',
      'Pierre-Joseph Proudhon: "A Propriedade é um Roubo!" e o mutualismo',
      'Mikhail Bakunin versus Karl Marx na Primeira Internacional (AIT)'
    ],
    historicalContext: 'Diante das misérias da industrialização desregulada nas primeiras décadas do século XIX, pensadores humanistas e operários buscaram alternativas morais e sociais à tirania do lucro individualista, imaginando sociedades fundadas na cooperação, no livre acordo e na eliminação da coerção governamental.',
    academicConsensus: 'A pesquisa histórica reconhece que, longe de serem ingênuos ou infantis (como a pecha "utópicos" cunhada por Engels sugeria), esses pioneiros inauguraram o debate sobre cooperativismo, igualdade de gênero, pedagogia libertária e descentralização federativa que marcou decisivamente a tradição do sindicalismo revolucionário europeu. A tese deste capítulo deve ser formulada com precisão historiográfica: “socialismo utópico” não é uma descrição neutra inventada pelos próprios autores, mas uma categoria polêmica consagrada por Friedrich Engels em 1880, ao opor Saint-Simon, Fourier e Owen ao “socialismo científico” de Marx (ENGELS, 1880). O consenso acadêmico atual não nega que Marx e Engels tenham produzido uma análise do capitalismo mais rigorosa — fundada na crítica da economia política, na luta de classes e na historicidade das categorias econômicas (MARX, 1847; MARX; ENGELS, 1848) —, mas rejeita a teleologia segundo a qual tudo o que veio antes seria apenas erro juvenil destinado a ser superado. Como mostram Gregory Claeys, ao tratar do socialismo não marxista entre 1815 e 1914 como campo plural e duradouro (CLAEYS, 2011), e Gareth Stedman Jones, ao recolocar Marx dentro do socialismo europeu de seu século, e não acima dele (STEDMAN JONES, 2016, 2019), os primeiros socialistas formularam problemas reais: dirigir a produção, abolir a exploração sem reproduzir dominação e organizar cooperação em larga escala.  As fontes primárias sustentam essa revisão. Saint-Simon, em *Du système industriel* (1821) e no *Nouveau Christianisme* (1825), já desloca a legitimidade dos ociosos para os produtores e faz da melhoria da classe mais pobre o critério moral da ordem industrial, ainda que confie a direção a cientistas e industriais sem controle democrático suficiente. Fourier, da *Théorie des quatre mouvements* (1808) ao *Nouveau Monde industriel et sociétaire* (1829), critica o trabalho repugnante, o comércio parasitário e a subordinação das mulheres, propondo associação voluntária e trabalho atraente; Jonathan Beecher demonstrou a coerência interna desse sistema contra a caricatura do visionário excêntrico (BEECHER, 1986). Owen, em *A New View of Society* (1813-1816), liga caráter, educação e circunstâncias sociais a partir da experiência fabril de New Lanark. Eram, como Antoine Picon argumenta, fundadores de uma ciência social nascente (PICON, 2003).  O mesmo vale para a tradição antiautoritária. Proudhon, em *Qu’est-ce que la propriété?* (1840), distingue propriedade exploradora de posse pelo uso; na *Idée générale de la Révolution* (1851) e em *Du principe fédératif* (1863), propõe dissolver o governo em contratos, associações e federações. Bakunin radicaliza esse caminho no *Catecismo revolucionário* (1866), em *Federalismo, socialismo e antiteologismo* (1867), em *Estatismo e anarquia* (1873) e no póstumo *Deus e o Estado* (1882): qualquer Estado, mesmo “popular”, tenderia a gerar nova minoria dirigente. Mutualismo, federalismo e coletivismo anarquista foram teorias sociais articuladas, não mera negação romântica da ordem (FIALA, 2026; VAN DER LINDEN, 2023).  O debate permanece aberto em dois pontos. Primeiro, o da escala: comunidades exemplares, falanstérios, ateliers sociais de Louis Blanc (1840), a Icária de Cabet (1842) e mesmo as cooperativas decretadas pela Comuna em 16 de abril de 1871 não demonstraram, no século XIX, como coordenar uma economia industrial inteira sem mercado nem Estado centralizado — objeção que Leszek Kołakowski formulou sem reduzir esses autores a precursores fracassados (KOŁAKOWSKI, 1978). Segundo, o da autoridade de transição: Marx, em *A Guerra Civil na França* (1871), viu na Comuna a forma política da emancipação do trabalho; Bakunin advertiu que uma ditadura revolucionária criaria burocracia. O Congresso de Haia (1872) transformou essa divergência teórica em cisão organizacional definitiva da Primeira Internacional.  Portanto, o rótulo “utópico” sobrevive legitimamente apenas como designação histórica de época — o socialismo anterior ou exterior ao marxismo — e não como juízo de valor. Saint-Simon, Fourier, Owen, Blanc, Cabet, Flora Tristan (1843), Proudhon e Bakunin legaram ao socialismo posterior temas que o marxismo nem sempre resolveu: trabalho atraente, emancipação das mulheres, federalismo, autogestão, crítica da burocracia e desconfiança de toda autoridade não revogável. Reconhecer esse legado não exige abandonar a crítica marxiana; exige recusar a história escrita pelos vencedores de 1872 e 1880.  **Referências (ABNT):** BEECHER, Jonathan. *Charles Fourier: the visionary and his world*. Berkeley: University of California Press, 1986. CLAEYS, Gregory. Non-Marxian socialism 1815-1914. In: STEDMAN JONES, Gareth; CLAEYS, Gregory (ed.). *The Cambridge history of nineteenth-century political thought*. Cambridge: Cambridge University Press, 2011. p. 521-555. DOI: 10.1017/CHOL9780521430562.018. ENGELS, Friedrich. *Socialisme utopique et socialisme scientifique*. Paris: [s.n.], 1880. FIALA, Andrew. Anarchism. *Stanford Encyclopedia of Philosophy*, Spring 2026. KOŁAKOWSKI, Leszek. *Main currents of Marxism*. v. 1. Oxford: Oxford University Press, 1978. MARX, Karl. *Misère de la philosophie*. Paris: A. Frank, 1847. MARX, Karl; ENGELS, Friedrich. *Manifest der Kommunistischen Partei*. London: Bildungs-Gesellschaft für Arbeiter, 1848. PICON, Antoine. Utopian socialism and social science. In: PORTER, Theodore M.; ROSS, Dorothy (ed.). *The Cambridge history of science*. v. 7. Cambridge: Cambridge University Press, 2003. p. 71-82. STEDMAN JONES, Gareth. *Karl Marx: greatness and illusion*. Cambridge, MA: Harvard University Press, 2016. VAN DER LINDEN, Marcel (ed.). *The Cambridge history of socialism*. v. 1. Cambridge: Cambridge University Press, 2023. DOI: 10.1017/9781108611022.',
    keyActors: [
      'Henri de Saint-Simon (1760–1825)',
      'Charles Fourier (1772–1837)',
      'Robert Owen (1771–1858)',
      'Pierre-Joseph Proudhon (1809–1865)',
      'Mikhail Bakunin (1814–1876)'
    ],
    historiansInvolved: [
      'Leszek Kołakowski',
      'Gareth Stedman Jones',
      'Eric Hobsbawm',
      'Shlomo Avineri',
      'David McLellan'
    ],
    primarySources: [
      {
        title: 'DOCUMENTO 01 — HENRI DE SAINT-SIMON: Nouveau Christianisme (1825)',
        institution: 'Bibliothèque nationale de France (BnF) / Wikisource',
        documentType: 'Ensaio Político, Moral e Religioso',
        year: '1825',
        archiveReference: 'BnF Tolbiac / Wikisource (Texto de 1825 / Ed. 1869)',
        transcriptionPt: 'A religião deve dirigir a sociedade para o grande objetivo de melhorar o mais rapidamente possível a sorte da classe mais pobre. Toda a sociedade repousa sobre a indústria, e a organização industrial deve estar associada à melhoria da vida coletiva e à responsabilidade moral.',
        historicalRelevance: 'Apresentação moral da transformação social no final da vida de Saint-Simon. O autor defende que a produção e o progresso científico devem ser direcionados para a melhoria das condições de vida dos setores mais pobres da sociedade. Orientação de pesquisa: examinar como Saint-Simon reinterpretou o cristianismo em uma perspectiva de reforma social.',
        abntCitation: 'SAINT-SIMON, Henri de. Nouveau Christianisme: dialogues entre un conservateur et un novateur. Paris, 1825.',
        chicagoCitation: 'Saint-Simon, Henri de. Nouveau Christianisme: dialogues entre un conservateur et un novateur. Paris: Bossange Père, 1825.',
        relatedHistorians: ['Jeremy Jennings', 'Antoine Picon']
      },
      {
        title: 'DOCUMENTO 02 — CHARLES FOURIER: Théorie des quatre mouvements (1808)',
        institution: 'Les Classiques des sciences sociales (Ed. Simone Debout-Oleszkiewicz)',
        documentType: 'Tratado Filosófico e Social',
        year: '1808',
        archiveReference: 'Les Classiques des sciences sociales — Fourier (1808)',
        transcriptionPt: 'As atrações estão em razão dos destinos: a sociedade não deve reprimir as paixões humanas, mas organizar suas instituições comunitárias de modo a permitir sua expressão produtiva e harmoniosa no Falanstério.',
        historicalRelevance: 'Primeira formulação sistemática do pensamento de Fourier sobre atração passional, harmonia social e falanstérios, combinando integração do trabalho agrícola, industrial e educacional com a crítica à civilização comercial.',
        abntCitation: 'FOURIER, Charles. Théorie des quatre mouvements et des destinées générales. Leipzig, 1808.',
        chicagoCitation: 'Fourier, Charles. Théorie des quatre mouvements et des destinées générales. Leipzig, 1808.',
        relatedHistorians: ['Jonathan Beecher', 'Gareth Stedman Jones']
      },
      {
        title: 'DOCUMENTO 03 — PIERRE-JOSEPH PROUDHON: Qu\'est-ce que la propriété? (1840)',
        institution: 'Bibliothèque nationale de France (BnF) / Project Gutenberg',
        documentType: 'Ensaio Filosófico, Jurídico, Econômico e Político',
        year: '1840',
        archiveReference: 'BnF Catálogo / J.-F. Brocard (Paris, 1840) / Tucker Trans. (1890)',
        transcriptionPt: 'A propriedade é um roubo. Se eu tivesse que responder à pergunta: O que é a escravidão? e respondesse: É o assassinato!, meu pensamento seria compreendido de imediato. Por que então a esta outra pergunta: O que é a propriedade? não posso responder da mesma forma: É o roubo!?',
        historicalRelevance: 'Obra fundacional do anarquismo mutualista e da crítica jurídica à propriedade acumulada sem trabalho. Distingue a posse do fruto do próprio trabalho da propriedade como privilégio de exploração, propondo o mutualismo e a reciprocidade.',
        abntCitation: 'PROUDHON, Pierre-Joseph. Qu\'est-ce que la propriété? Ou recherches sur le principe du droit et du gouvernement. Premier mémoire. Paris: J.-F. Brocard, 1840.',
        chicagoCitation: 'Proudhon, Pierre-Joseph. Qu\'est-ce que la propriété? Ou recherches sur le principe du droit et du gouvernement. Premier mémoire. Paris: J.-F. Brocard, 1840.',
        relatedHistorians: ['Leszek Kołakowski', 'David McLellan']
      },
      {
        title: 'DOCUMENTO 04 — MIKHAIL BAKUNIN: Gosudarstvennost\' i anarkhiia (Estatismo e Anarquia, 1873)',
        institution: 'International Institute of Social History (IISH), Amsterdã',
        documentType: 'Tratado Político e Crítica do Estado',
        year: '1873',
        archiveReference: 'IISH Bakunin Reference Archive / Tipografiya Rabotnika',
        transcriptionPt: 'Nenhum Estado, por mais democráticas que sejam suas formas, nem mesmo a república mais vermelha, popular apenas no sentido da mentira conhecida pelo nome de representação do povo, está em condições de dar ao povo o que ele precisa: a livre organização de seus próprios interesses de baixo para cima.',
        historicalRelevance: 'Tratado político escrito em russo no auge das disputas com Marx na Internacional. Alerta que a concentração do power estatal em uma minoria que governa em nome dos trabalhadores pode produzir uma nova classe dominante de burocratas e cientistas.',
        abntCitation: 'BAKUNIN, Mikhail. Gosudarstvennost\' i anarkhiia. Zurique/Genebra: Tipografiya Rabotnika, 1873.',
        chicagoCitation: 'Bakunin, Mikhail. Gosudarstvennost\' i anarkhiia. Zurich/Geneva: Tipografiya Rabotnika, 1873.',
        relatedHistorians: ['James Mark Leier', 'Peter Marshall', 'Marshall Shatz']
      },
      {
        title: 'DOCUMENTO 05 — KARL MARX: The Civil War in France (A Guerra Civil na França, 1871)',
        institution: 'International Institute of Social History (IISH) / British Library',
        documentType: 'Manifesto Político e Análise Histórica da Comuna de Paris',
        year: '1871',
        archiveReference: 'IISH Council of the First International / London, 1871',
        transcriptionPt: 'A Comuna de Paris foi essencialmente um governo da classe operária, o resultado da luta da classe produtora contra a classe apropriadora, a forma política enfim descoberta sob a qual se podia realizar a emancipação econômica do trabalho.',
        historicalRelevance: 'Manifesto escrito em nome do Conselho Geral da AIT analisando a experiência revolucionária de autogoverno popular em Paris. Interpreta a Comuna como a forma política concreta de desmantelamento do aparato de Estado burguês.',
        abntCitation: 'MARX, Karl. The Civil War in France: Address of the General Council of the International Working-Men\'s Association. Londres: Edward Truelove, 1871.',
        chicagoCitation: 'Marx, Karl. The Civil War in France: Address of the General Council of the International Working-Men\'s Association. London: Edward Truelove, 1871.',
        relatedHistorians: ['Eric Hobsbawm', 'Gareth Stedman Jones']
      },
      {
        title: 'DOCUMENTO 06 — FRIEDRICH ENGELS: Socialisme utopique et socialisme scientifique (1880)',
        institution: 'Revue Socialiste (Paris) / Marx-Engels Papers (IISH)',
        documentType: 'Ensaio Teórico e Histórico',
        year: '1880',
        archiveReference: 'Revue Socialiste, Paris, 1880 / Anti-Dühring Excerpts',
        transcriptionPt: 'O socialismo anterior era utópico porque não podia fazer outra coisa num período em que a produção capitalista estava ainda tão pouco desenvolvida. Para transformar o socialismo em ciência, era preciso primeiramente colocá-lo sobre uma base real e compreender as contradições econômicas e as relações de classe.',
        historicalRelevance: 'Sistematização da crítica marxista às primeiras correntes socialistas (Saint-Simon, Fourier, Owen). Reconhece suas intuições geniais sobre os males do capitalismo, mas enfatiza a necessidade da explicação histórica e das leis do modo de produção.',
        abntCitation: 'ENGELS, Friedrich. Socialisme utopique et socialisme scientifique. Paris: Revue Socialiste, 1880.',
        chicagoCitation: 'Engels, Friedrich. Socialisme utopique et socialisme scientifique. Paris: Revue Socialiste, 1880.',
        relatedHistorians: ['Leszek Kołakowski', 'Eric Hobsbawm']
      },
      {
        title: 'DOCUMENTO 07 — ASSOCIAÇÃO INTERNACIONAL DOS TRABALHADORES: Estatutos Gerais da AIT (1864)',
        institution: 'British Library / IISH Amsterdã',
        documentType: 'Documento Fundacional e Estatutos de Organização',
        year: '1864',
        archiveReference: 'AIT General Council Minutes / London, 1864',
        transcriptionPt: 'A emancipação da classe trabalhadora deve ser obra da própria classe trabalhadora; a luta pela emancipação dos trabalhadores não é uma luta por privilégios ou monopólios de classe, mas por direitos e deveres iguais e pela abolição de todo domínio de classe.',
        historicalRelevance: 'Documento fundacional aprovado na St. Martin\'s Hall em Londres. Reuniu sindicalistas britânicos, mutualistas franceses, democratas radicais e anarquistas, constituindo a arena de debates do movimento operário internacional.',
        abntCitation: 'ASSOCIAÇÃO INTERNACIONAL DOS TRABALHADORES (AIT). General Rules of the International Workingmen\'s Association. Londres, 1864.',
        chicagoCitation: 'International Workingmen\'s Association. General Rules of the International Workingmen\'s Association. London, 1864.',
        relatedHistorians: ['Gareth Stedman Jones', 'George Woodcock']
      },
      {
        title: 'DOCUMENTO 08 — CONGRESSO DE HAIA DA PRIMEIRA INTERNACIONAL: Resoluções e Atas (1872)',
        institution: 'International Institute of Social History (IISH), Amsterdã',
        documentType: 'Atas Oficiais e Resoluções do V Congresso da AIT',
        year: '1872',
        archiveReference: 'IISH AIT Collection / Hague Congress Records (1872)',
        transcriptionPt: 'Na sua luta contra o poder coletivo das classes possuidoras, o proletariado só pode agir como classe constituindo-se em partido político distinto e oposto a todos os antigos partidos formados pelas classes possuidoras.',
        historicalRelevance: 'Registro documental da ruptura histórica definitiva entre as correntes marxistas e anarquistas libertárias. A aprovação da obrigatoriedade da ação política partidária levou à exclusão de Bakunin e Guillaume e à divisão da Internacional.',
        abntCitation: 'ASSOCIAÇÃO INTERNACIONAL DOS TRABALHADORES (AIT). Compte-rendu officiel du Congrès de La Haye. Haia, 1872.',
        chicagoCitation: 'International Workingmen\'s Association. Compte-rendu officiel du Congrès de La Haye. The Hague, 1872.',
        relatedHistorians: ['James Mark Leier', 'Peter Marshall']
      },
      {
              "title": "Documento 1: GODWIN, William. An Enquiry Concerning Political Justice and Its Influence on General Virtue and Happiness. London: G. G. J. and J. Robinson",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Escrito sob impacto da Revolução Francesa, o *Enquiry* sustenta que governo, punição e propriedade acumulada corrompem o juízo moral e deveriam ceder, gradualmente, à razão, à sinceridade e a pequenas comunidades autônomas. O debate historiográfico o trata como antecedente do anarquismo filosófico, não como anarquismo socialista já formado: falta-lhe a crítica madura ao capital e ao movimento operário. Ainda assim, sua defesa da igualdade material e da educação o liga a Owen e aos radicais britânicos. Acessível no texto OCR do Internet Archive (link 18) e resumido criticamente pela Britannica (link 45).",
              "transcriptionOrig": "",
              "abntCitation": "GODWIN, William. An Enquiry Concerning Political Justice and Its Influence on General Virtue and Happiness. London: G. G. J. and J. Robinson, 1793.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 2: SAINT-SIMON, Henri de. Lettres d'un habitant de Genève à ses contemporains. [Genève/Paris: s.n.], 1803.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Primeiro texto importante de Saint-Simon, publicado anonimamente, propõe reorganizar a Europa em torno dos sábios e dos homens de gênio, marginalizando governos e academias tradicionais. O contexto é o pós-revolucionário e o início do Consulado napoleônico; o debate recai sobre quanto há de liberalismo, tecnocracia e já de socialismo nessa utopia dos produtores do conhecimento. Paul E. Martin estudou sua bibliografia rara e a carta ao Primeiro Cônsul. Acessível pelo estudo E-Periodica com DOI (link 5); o original consta dos fundos BnF/Gallica referidos nas buscas.",
              "transcriptionOrig": "",
              "abntCitation": "SAINT-SIMON, Henri de. Lettres d'un habitant de Genève à ses contemporains. [Genève/Paris: s.n.], 1803.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 3: FOURIER, Charles. Théorie des quatre mouvements et des destinées générales. Leipzig [Lyon]: s.n., 1808.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Obra inaugural e anônima em que Fourier anuncia a atração passional como lei social análoga à gravitação, critica a “civilização” comercial e esboça a associação harmoniana. O debate opõe leituras que sublinham sua cosmologia especulativa às que, como Jonathan Beecher, recuperam a coerência de sua crítica ao trabalho repetitivo, ao casamento e à subordinação feminina. É fonte indispensável para não reduzir Fourier ao falanstério pitoresco. Acessível no fac-símile Wikisource/Internet Archive (link 6) e na edição eletrônica UQAM (link 7). Sua leitura exige atenção ao vocabulário próprio e às notas satíricas contra economistas e filósofos oficiais da época.",
              "transcriptionOrig": "",
              "abntCitation": "FOURIER, Charles. Théorie des quatre mouvements et des destinées générales. Leipzig [Lyon]: s.n., 1808.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 4: OWEN, Robert. A New View of Society; or, Essays on the Principle of the Formation of the Human Character. London: Cadell and Davies, 1813-18",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Quatro ensaios nascidos da experiência de New Lanark, defendendo que o caráter é formado pelas circunstâncias e que educação, moradia e trabalho regulado podem produzir outra sociedade sem violência revolucionária. O debate contrapõe seu reformismo paternalista, dirigido a governantes e fabricantes, ao cooperativismo e sindicalismo que depois reivindicaram Owen. Engels o colocou entre os três grandes utópicos, mas sua prática industrial o distingue dos teóricos de gabinete. Acessível no Marxists Internet Archive (link 16) e no OCR da edição com introdução de Cole (link 17).",
              "transcriptionOrig": "",
              "abntCitation": "OWEN, Robert. A New View of Society; or, Essays on the Principle of the Formation of the Human Character. London: Cadell and Davies, 1813-1816.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 5: SAINT-SIMON, Henri de. Du système industriel. Paris: Antoine-Augustin Renouard, 1821.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Cartas aos industriais em que a crise europeia é lida como passagem do sistema feudal-teológico ao industrial-científico. Produtores, cientistas e banqueiros deveriam substituir nobres e clero ociosos na direção social. O debate central é se essa administração racional emancipa ou instaura uma nova hierarquia de especialistas sem controle democrático, tensão que Jeremy Jennings destaca na historiografia recente. O texto também anuncia a melhoria da classe mais pobre como fim da reorganização. Acessível no OCR de fonte Gallica/BnF hospedado no Internet Archive (link 4).",
              "transcriptionOrig": "",
              "abntCitation": "SAINT-SIMON, Henri de. Du système industriel. Paris: Antoine-Augustin Renouard, 1821.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 6: SAINT-SIMON, Henri de. Nouveau Christianisme: dialogues entre un conservateur et un novateur. Paris: Bossange Père; A. Sautelet, 1825.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Testamento político-religioso publicado meses antes da morte, redefine o cristianismo pelo princípio de que toda a sociedade deve trabalhar pela melhoria moral e física da classe mais pobre. O debate discute se há aqui socialismo cristão, religião da humanidade ou estratégia de legitimação moral da indústria; os discípulos saint-simonianos radicalizaram essa dimensão até formar quase uma igreja. É decisivo para corrigir a imagem de Saint-Simon como mero tecnocrata. Acessível nos exemplares Internet Archive (links 2 e 3) e no texto France Mémoire (link 1).",
              "transcriptionOrig": "",
              "abntCitation": "SAINT-SIMON, Henri de. Nouveau Christianisme: dialogues entre un conservateur et un novateur. Paris: Bossange Père; A. Sautelet, 1825.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 7: FOURIER, Charles. Le Nouveau Monde industriel et sociétaire. Paris: Bossange Père; P. Mongie Aîné, 1829.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Síntese mais acessível do sistema fourierista: séries passionadas, trabalho atraente, falanstério de cerca de 1.620 pessoas e repartição entre trabalho, capital e talento. O contexto é a busca de um financiador para uma falange experimental capaz de converter o mundo pelo exemplo. O debate avalia a tensão entre igualdade, manutenção de diferenças de renda e liberdade afetiva, bem como o fracasso prático das colônias fourieristas. Acessível no OCR integral (link 12), no registro Stanford (link 13) e na coleção de Poitiers (link 9).",
              "transcriptionOrig": "",
              "abntCitation": "FOURIER, Charles. Le Nouveau Monde industriel et sociétaire. Paris: Bossange Père; P. Mongie Aîné, 1829.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 8: PROUDHON, Pierre-Joseph. Qu'est-ce que la propriété? Ou recherches sur le principe du droit et du gouvernement. Paris: J.-F. Brocard, 1840.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Memória que celebrizou “a propriedade é um roubo” e o primeiro uso positivo de “anarquista”. Proudhon distingue propriedade como direito de aumento — renda, juro e lucro sobre trabalho alheio — de posse pelo uso, que defende. O debate opõe leituras comunistas apressadas à interpretação mutualista, hoje dominante entre especialistas como Alex Prichard. O livro funda a crítica antiautoritária à exploração sem abolir toda apropriação individual. Acessível na tradução inglesa do Project Gutenberg (link 23). A obra também provocou processo judicial e consagrou Proudhon como interlocutor inevitável dos socialistas franceses da década seguinte.",
              "transcriptionOrig": "",
              "abntCitation": "PROUDHON, Pierre-Joseph. Qu'est-ce que la propriété? Ou recherches sur le principe du droit et du gouvernement. Paris: J.-F. Brocard, 1840.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 9: BLANC, Louis. Organisation du travail. Paris: Pagnerre; Prévot, 1840.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Brochura de enorme circulação que propõe ateliers sociais financiados pelo Estado para vencer a concorrência usando a própria concorrência, rumo ao direito ao trabalho. Representa a via “política” e estatal do socialismo francês, em contraste com o mutualismo proudhoniano e com as comunidades utópicas. O debate historiográfico discute seu papel em 1848, quando os ateliers nacionais reais traíram o projeto e foram fechados, precipitando as Jornadas de Junho. Acessível no fac-símile de fonte Gallica/BnF (link 22) e contextualizado pelo artigo OpenEdition (link 20).",
              "transcriptionOrig": "",
              "abntCitation": "BLANC, Louis. Organisation du travail. Paris: Pagnerre; Prévot, 1840.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 10: CABET, Étienne. Voyage en Icarie: roman philosophique et social. 2. ed. Paris: J. Mallet, 1842.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Romance utópico, primeiro publicado sob pseudônimo em 1840, que descreve uma república comunista igualitária, eleita e fortemente reguladora da vida social. Cabet foi dos primeiros a se dizer comunista e arrastou seguidores para colônias icarianas nos Estados Unidos. O debate contrapõe seu comunismo autoritário e moralizante ao federalismo libertário posterior, mostrando a pluralidade do socialismo inicial. A Britannica o inclui no socialismo utópico (link 44). Acessível pelo registro Open Library/Internet Archive (link 21). Sua recepção popular, em folhetos baratos e leituras coletivas, ajuda a explicar a força icariana fora dos círculos letrados.",
              "transcriptionOrig": "",
              "abntCitation": "CABET, Étienne. Voyage en Icarie: roman philosophique et social. 2. ed. Paris: J. Mallet, 1842.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 11: TRISTAN, Flora. Union ouvrière. Paris: Prévot; Rouanet, 1843.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Escrito após viagem de investigação e financiado por subscrição, propõe a união universal dos operários e operárias, palácios operários, direito ao trabalho e emancipação das mulheres, “proletárias do proletário”. Antecipa, cinco anos antes do *Manifesto*, a linguagem da união internacional dos trabalhadores, sem a teoria marxista das classes. O debate feminista e socialista a recolocou no centro dos primeiros socialismos, contra seu apagamento tradicional. Acessível no Internet Archive em domínio público (link 19) e estudada no artigo OpenEdition (link 20). O texto combina inquérito social, autobiografia militante e programa institucional, combinação rara entre os primeiros socialismos euro",
              "transcriptionOrig": "",
              "abntCitation": "TRISTAN, Flora. Union ouvrière. Paris: Prévot; Rouanet, 1843.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 12: PROUDHON, Pierre-Joseph. Système des contradictions économiques, ou Philosophie de la misère. Paris: Guillaumin, 1846.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Obra mais ambiciosa de Proudhon, que examina valor, concorrência, monopólio, crédito, máquinas e propriedade como antinomias a sintetizar, não simplesmente abolir. Dela nascem o mutualismo e o projeto de crédito gratuito/Banco do Povo. O debate é inseparável da réplica devastadora de Marx em 1847, que rompeu a aliança entre ambos e marcou a fronteira entre socialismo mutualista e comunismo marxista. Deve ser lida junto à resposta marxiana. Acessível indiretamente pela edição marxiana no Marxists Internet Archive (link 34) e pela literatura proudhoniana (link 27).",
              "transcriptionOrig": "",
              "abntCitation": "PROUDHON, Pierre-Joseph. Système des contradictions économiques, ou Philosophie de la misère. Paris: Guillaumin, 1846.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 13: MARX, Karl. Misère de la philosophie: réponse à la Philosophie de la misère de M. Proudhon. Paris: A. Frank; Bruxelles: C. G. Vogt, 1847.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Primeira exposição pública do materialismo histórico contra a dialética especulativa proudhoniana: categorias econômicas são relações sociais históricas, e sindicatos e greves formam a classe trabalhadora. O debate avalia se Marx caricaturiza Proudhon ou acerta ao denunciar seu idealismo e sua economia do valor constituído. O livro selou a ruptura teórica que reapareceria na Primeira Internacional. Acessível no Marxists Internet Archive (link 34), com prefácios posteriores de Engels. Marx também reconhece, nesse percurso, o papel histórico das coalizões operárias proibidas e perseguidas na França da época.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. Misère de la philosophie: réponse à la Philosophie de la misère de M. Proudhon. Paris: A. Frank; Bruxelles: C. G. Vogt, 1847.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 14: MARX, Karl; ENGELS, Friedrich. Manifest der Kommunistischen Partei. London: Bildungs-Gesellschaft für Arbeiter, 1848.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Programa da Liga dos Comunistas que classifica a literatura socialista anterior — feudal, pequeno-burguesa, alemã, conservadora e crítico-utópica — e opõe-lhe o comunismo como movimento real da classe trabalhadora. O debate historiográfico sublinha que já aqui Marx e Engels reconhecem méritos críticos de Saint-Simon, Fourier e Owen, ao mesmo tempo em que os declaram sem base de classe. É a matriz da posterior oposição utópico/científico. Acessível no Project Gutenberg (link 33). A edição alemã de 1872 e as traduções posteriores transformaram um panfleto conjuntural em clássico mundial do movimento operário.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl; ENGELS, Friedrich. Manifest der Kommunistischen Partei. London: Bildungs-Gesellschaft für Arbeiter, 1848.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 15: PROUDHON, Pierre-Joseph. Idée générale de la Révolution au XIXe siècle. Paris: Garnier Frères, 1851.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Escrito na prisão após 1848, é o manifesto construtivo do anarquismo proudhoniano: dissolução do governo no organismo econômico, contratos em lugar de leis, associações operárias, liquidação social e o célebre epílogo contra ser governado. Bakunin o tinha entre seus livros favoritos. O debate discute sua atualidade autogestionária e seus limites, inclusive posições regressivas sobre mulheres. Acessível no texto Wikisource (link 25) e na introdução de Robert Graham (link 26). Sua fórmula de que ser governado é ser vigiado, taxado e comandado resume a crítica libertária ao Estado moderno.",
              "transcriptionOrig": "",
              "abntCitation": "PROUDHON, Pierre-Joseph. Idée générale de la Révolution au XIXe siècle. Paris: Garnier Frères, 1851.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 16: PROUDHON, Pierre-Joseph. Du principe fédératif et de la nécessité de reconstituer le parti de la révolution. Paris: E. Dentu, 1863.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Tratado tardio que opõe autoridade e liberdade e propõe federações de comunas, cantões e associações ligadas por pactos sinalagmáticos, reservando aos contratantes mais direitos do que cedem. Nasce da polêmica sobre a unidade italiana e contra o Estado centralizado, inclusive democrático. O debate o lê como fundamento do federalismo libertário e, ao mesmo tempo, como obra de um Proudhon mais complexo sobre propriedade e ordem. Acessível no texto integral Wikisource (link 24). O livro influenciou federalistas, regionalistas e anarquistas, embora nem todos aceitassem suas posições sobre nacionalidades e religião.",
              "transcriptionOrig": "",
              "abntCitation": "PROUDHON, Pierre-Joseph. Du principe fédératif et de la nécessité de reconstituer le parti de la révolution. Paris: E. Dentu, 1863.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 17: BAKUNIN, Mikhail. Catecismo revolucionário. [Itália: Fraternidade Internacional], 1866.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Programa da sociedade secreta fundada por Bakunin, com negação de Deus, liberdade como direito absoluto, igualdade econômica, abolição do Estado centralizado e federação de comunas e províncias autônomas. O debate historiográfico discute o paradoxo de uma organização secreta e disciplinada para produzir uma sociedade sem autoridade, ponto que Marx exploraria em Haia. É documento-chave da passagem do federalismo proudhoniano ao anarquismo coletivista revolucionário. Acessível na Anarchist Library (link 30) e nos Anarchy Archives de Pitzer (link 31). A autenticidade e a circulação manuscrita do texto foram reconstruídas por historiadores a partir de arquivos policiais e correspondências.",
              "transcriptionOrig": "",
              "abntCitation": "BAKUNIN, Mikhail. Catecismo revolucionário. [Itália: Fraternidade Internacional], 1866.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 18: BAKUNIN, Mikhail. Federalismo, socialismo e antiteologismo. Genebra: Liga da Paz e da Liberdade, 1867.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Proposta fundamentada ao congresso de Genebra que defende Estados Unidos da Europa por livre federação, socialismo baseado na liberdade e rejeição de toda teologia como abdicação da razão. Bakunin critica os socialistas autoritários anteriores a 1848 — inclusive saint-simonianos e fourieristas regulamentadores — excetuando Proudhon. O debate situa aqui a ruptura com o republicanismo burguês e a entrada na Primeira Internacional. Acessível na tradução inglesa completa (link 32). O fracasso da Liga empurrou Bakunin para a Internacional, onde sua fração disputaria a direção do movimento operário europeu.",
              "transcriptionOrig": "",
              "abntCitation": "BAKUNIN, Mikhail. Federalismo, socialismo e antiteologismo. Genebra: Liga da Paz e da Liberdade, 1867.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 19: COMUNA DE PARIS. Decreto de separação da Igreja e do Estado. Paris, 3 abr. 1871.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Decreto que separa Igreja e Estado, suprime o orçamento dos cultos e nacionaliza bens das congregações, em nome da liberdade de consciência. Mostra a Comuna como governo revolucionário que legisla sobre religião, educação e propriedade eclesiástica, não apenas como insurreição espontânea. O debate opõe leituras marxistas, anarquistas e republicanas sobre seu caráter: ditadura do proletariado, federação de comunas ou república social. Acessível traduzido no Marxists Internet Archive (link 38) e no índice de documentos (link 40). Medidas semelhantes sobre ensino laico e gratuito mostram o alcance republicano e social do programa communard de 1871.",
              "transcriptionOrig": "",
              "abntCitation": "COMUNA DE PARIS. Decreto de separação da Igreja e do Estado. Paris, 3 abr. 1871.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 20: COMUNA DE PARIS. Decreto sobre convocação das câmaras sindicais operárias. Paris, 16 abr. 1871.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Publicado no *Journal officiel* de 17 de abril, convoca câmaras sindicais para inventariar oficinas abandonadas pelos patrões e preparar sua reabertura por associações cooperativas dos próprios operários, com arbitragem sobre indenização. É a medida econômica mais citada para ligar Comuna, autogestão e tradição proudhoniana presente entre communards. O debate pondera seu alcance real, limitado pela guerra civil e pelo curto tempo da Comuna. Acessível na tradução integral (link 39). O decreto previa ainda estatutos cooperativos e crédito, ligando a medida às tradições mutualista e associativa francesas anteriores.",
              "transcriptionOrig": "",
              "abntCitation": "COMUNA DE PARIS. Decreto sobre convocação das câmaras sindicais operárias. Paris, 16 abr. 1871.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 21: MARX, Karl. The Civil War in France: Address of the General Council of the International Working-Men's Association. London: [s.n.], 1871.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Endereço redigido durante e logo após a Semana Sangrenta, interpreta a Comuna como forma política enfim descoberta da emancipação do trabalho: conselheiros revogáveis, salário operário, milícia popular e federação de comunas. O debate discute quanto Marx aproximou a Comuna de sua teoria e quanto aprendeu com uma experiência marcada também por proudhonianos e blanquistas. Engels o reeditou em 1891 como modelo de ditadura do proletariado. Acessível no Marxists Internet Archive (links 35 e 36). As notas manuscritas de Marx sobre a Comuna, publicadas depois, revelam hesitações e correções importantes em relação ao endereço oficial.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. The Civil War in France: Address of the General Council of the International Working-Men's Association. London: [s.n.], 1871.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 22: ASSOCIAÇÃO INTERNACIONAL DOS TRABALHADORES. Congresso de Haia: atas, resoluções e expulsão de Bakunin e Guillaume. Haia, 2-7 set. 1872.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Congresso que consagrou a cisão entre marxistas e antiautoritários: reforço do Conselho Geral, transferência para Nova York e expulsão de Bakunin por 27 votos a 7. A maioria das federações rejeitou Haia e fundou em Saint-Imier a Internacional antiautoritária. O debate historiográfico, de Stekloff a Eckhardt, discute manobra organizacional, divergência teórica real sobre Estado e partido, e o peso da Aliança secreta. Acessível nos relatos de Stekloff (link 41) e Mehring (link 42). As atas oficiais e os relatos adversários divergem sobre mandatos e votações, exigindo leitura cruzada das fontes primárias disponíveis.",
              "transcriptionOrig": "",
              "abntCitation": "ASSOCIAÇÃO INTERNACIONAL DOS TRABALHADORES. Congresso de Haia: atas, resoluções e expulsão de Bakunin e Guillaume. Haia, 2-7 set. 1872.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 23: BAKUNIN, Mikhail. Estatismo e anarquia. Genebra: [s.n.], 1873.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Última grande obra, escrita em russo após Haia, com a crítica mais direta ao marxismo: o Estado popular seria governo de minoria privilegiada, ainda que de operários, e a ditadura revolucionária geraria nova classe dirigente. Propõe revolução social federativa e coletivismo. O debate sobre sua “profecia” do burocratismo deve evitar anacronismo, mas reconhece a força do argumento institucional. Acessível no PDF da tradução de Marshall Shatz (link 29) e citado pela Stanford Encyclopedia (link 43). Bakunin também ataca o pangermanismo e o Estado bismarckiano, situando a polêmica no mapa político europeu posterior a 1871.",
              "transcriptionOrig": "",
              "abntCitation": "BAKUNIN, Mikhail. Estatismo e anarquia. Genebra: [s.n.], 1873.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 24: ENGELS, Friedrich. Socialisme utopique et socialisme scientifique. Paris: [s.n.], 1880.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Brochura extraída do *Anti-Dühring* que fixa a oposição canônica: Saint-Simon, Fourier e Owen viram gênios críticos limitados por condições imaturas, enquanto o socialismo científico explicaria capitalismo, classes e transição histórica. O debate atual, de Claeys a Stedman Jones, rejeita a teleologia sem negar o avanço analítico marxiano; “utópico” vira designação de época, não insulto. É a fonte da tese que o capítulo examina. Acessível no Marxists Internet Archive (link 37). A brochura circulou em dezenas de línguas e educou gerações militantes, inclusive onde o próprio Marx era pouco lido.",
              "transcriptionOrig": "",
              "abntCitation": "ENGELS, Friedrich. Socialisme utopique et socialisme scientifique. Paris: [s.n.], 1880.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 25: BAKUNIN, Mikhail. Dieu et l'État. Genève: Imprimerie Jurassienne, 1882.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Fragmento póstumo, escrito em 1871 e publicado por Cafiero e Reclus, com a fórmula “se Deus existisse, seria preciso aboli-lo” e a crítica conjunta a autoridade divina, estatal e até científica quando imposta. O debate discute seu ateísmo militante, sua defesa da ciência livre contra sábios oficiais e sua influência desproporcional como texto mais lido de Bakunin. Fecha o arco antiautoritário aberto por Godwin e Proudhon. Acessível no Project Gutenberg (link 28) e analisado na Stanford Encyclopedia (link 43). O fragmento integrava manuscrito maior sobre a Comuna e a ideia de Estado, cuja edição completa só veio posteriormente.",
              "transcriptionOrig": "",
              "abntCitation": "BAKUNIN, Mikhail. Dieu et l'État. Genève: Imprimerie Jurassienne, 1882.",
              "chicagoCitation": "",
              "relatedHistorians": []
      }
    ],
    historicalImpact: 'Lançou as bases dos sindicatos anarcossindicalistas na Espanha, França, Itália e América Latina, inspirou os movimentos de autogestão operária e prefigurou a crítica contundente ao autoritarismo burocrático do socialismo de Estado.',
    quote: {
      text: 'A liberdade sem o socialismo é privilégio e injustiça; o socialismo sem a liberdade é escravidão e brutalidade.',
      author: 'Mikhail Bakunin',
      context: 'Federalismo, Socialismo e Antiteologismo (1867)'
    }
  },

  // =========================================================================
  // TÓPICO 105 (CAPÍTULO 05)
  // =========================================================================
  {
    id: 105,
    categoryNumber: '05',
    title: 'Marx e Engels: A Formação do Materialismo Histórico e do Socialismo Científico',
    category: 'Materialismo Dialético e Crítica da Economia Política',
    period: 'todos',
    periodLabel: '1843 – 1883',
    tagline: 'A superação dos jovens hegelianos, o Manifesto Comunista de 1848 e a anatomia da mais-valia em O Capital.',
    summary: 'A trajetória teórica e política de Karl Marx e Friedrich Engels: da crítica à alienação nos Manuscritos de 1844 à formulação do materialismo histórico na Ideologia Alemã e no Manifesto do Partido Comunista (1848). A análise do modo de produção capitalista desenvolvida n’O Capital: mercadoria, fetichismo, teoria da exploração pela mais-valia e a luta de classes como motor da história.',
    mainSubjects: [
      'A inversão materialista da dialética hegeliana e a crítica a Feuerbach',
      'O Manifesto Comunista de 1848 e a burguesia como classe revolucionária',
      'A teoria do valor-trabalho, mais-valia absoluta e relativa',
      'O fetichismo da mercadoria e a reificação das relações humanas',
      'A Primeira Internacional (1864) e as lições da Comuna de Paris (1871)'
    ],
    historicalContext: 'Em meio às convulsões da Primavera dos Povos de 1848 que abalaram as monarquias europeias e ao avanço do capitalismo industrial maduro, Marx e Engels buscaram conferir ao socialismo uma fundamentação não mais moral ou utópica, mas científica, baseada nas leis materiais do desenvolvimento histórico.',
    academicConsensus: 'A pesquisa historiográfica e filosófica (Stedman Jones, McLellan, Avineri) desfez a imagem monolítica de Marx como arquiteto de manuais dogmáticos soviéticos, demonstrando que o pensamento marxiano era uma reflexão viva e rigorosa, em permanente mutação epistêmica diante das conjunturas econômicas e políticas do século XIX. O consenso acadêmico atual, construído sobre a biografia de Gareth Stedman Jones, que recoloca Marx em seu século XIX antes da invenção do patriarca do comunismo, sobre a biografia clássica de David McLellan e sobre a leitura de Shlomo Avineri, que já nos anos 1960 negava um abismo entre jovem Marx humanista e Marx maduro determinista, é o de um pensamento em movimento, inacabado e internamente tenso, e não o de um sistema fechado pronto para virar manual. Leszek Kołakowski, na sua história das correntes do marxismo, e Perry Anderson, ao mapear o marxismo ocidental, mostram por vias opostas como essa obra aberta foi cristalizada por partidos, Estados e escolas rivais, cada um selecionando o Marx que lhe convinha. A expansão deste capítulo acrescenta a esse quadro o Marx dos Grundrisse, lido com Michael Heinrich e a nova leitura alemã contra o marxismo como visão de mundo, e o Marx tardio dos cadernos, dos rascunhos a Zasulich e das notas sobre sociedades não europeias, que Marcello Musto e Kohei Saito recuperam contra a imagem de um evolucionista eurocêntrico e produtivista: colonialismo, escravidão, comuna rural e ecologia deixam de ser apêndices e passam ao centro da crítica da economia política.  O debate permanece aberto onde a expansão mais insiste: nas mulheres, na reprodução social e na natureza. Nancy Fraser e Silvia Federici, por caminhos distintos, cobram de Marx e dos marxistas o trabalho de cuidado, a caça às bruxas e a acumulação primitiva como violência contínua sobre corpos e territórios, e não apenas como pré-história do capital; Saito responde, com os cadernos de ciências naturais publicados pela MEGA, que o Marx tardio já pensava metabolismo, fratura ecológica e limites do crescimento, ainda que sem a linguagem do feminismo nem do ambientalismo contemporâneos. Entre a acusação de prometeísmo e a celebração de um Marx ecologista completo, a posição mais sólida é intermediária e documental: há em Marx materiais reais e tardios sobre natureza, colônias e formas comunais, cuja sistematização é obra dos intérpretes e deve ser marcada como tal, sem apagar nem as lacunas sobre gênero e raça nem as passagens em que ele próprio reproduz preconceitos do seu tempo.  É também essa abertura que explica a fecundidade posterior tratada na expansão: Antonio Gramsci, cuja edição crítica e tradução de Joseph A. Buttigieg e cuja leitura filológica de Peter D. Thomas contra Anderson e Althusser permitem pensar hegemonia, Estado integral e guerra de posição sem reduzir cultura a reflexo da base; e a Escola de Frankfurt, cuja história Martin Jay e Rolf Wiggershaus documentam do Instituto de Horkheimer ao exílio, deslocando a crítica para razão instrumental, indústria cultural, autoritarismo e integração da oposição. O que a expansão acrescenta, portanto, não é um Marx novo que substitua o anterior, mas camadas verificáveis — Grundrisse e método, colonialismo e periferia, mulheres e reprodução, ecologia e metabolismo, Gramsci e hegemonia, Frankfurt e teoria crítica — anexadas ao consenso existente sem excluir suas teses, para que o leitor distinga sempre o que Marx escreveu, o que Engels e os partidos fizeram dele e o que os especialistas de hoje disputam a partir dos documentos.',
    keyActors: [
      'Karl Marx (1818–1883)',
      'Friedrich Engels (1820–1895)',
      'Jenny von Westphalen (1814–1881)',
      'Wilhelm Liebknecht (1826–1900)',
      'August Bebel (1840–1913)'
    ],
    historiansInvolved: [
      'Gareth Stedman Jones',
      'David McLellan',
      'Shlomo Avineri',
      'Leszek Kołakowski',
      'Perry Anderson'
    ],
    primarySources: [
      {
        title: 'Documento 1: Manuscritos Econômico-Filosóficos (1844)',
        institution: 'International Institute of Social History (IISH / Amsterdã)',
        documentType: 'Manuscrito Filosófico e Crítica do Trabalho',
        year: '1844',
        archiveReference: 'IISH Marx-Engels Nachlass A.1',
        transcriptionPt: 'O trabalhador torna-se tanto mais pobre quanto mais riqueza produz, quanto mais sua produção aumenta em poder e extensão. O trabalhador torna-se uma mercadoria tanto mais barata quanto mais mercadorias cria. A desvalorização do mundo humano cresce em razão direta da valorização do mundo das coisas.',
        abntCitation: 'MARX, Karl. Manuscritos econômico-filosóficos. 1844.',
        chicagoCitation: 'Marx, Karl. Economic and Philosophic Manuscripts of 1844. 1844.',
        relatedHistorians: ['David McLellan', 'Shlomo Avineri']
      },
      {
        title: 'Documento 2: A Ideologia Alemã (1845–1846)',
        institution: 'International Institute of Social History (Amsterdã)',
        documentType: 'Tratado Teórico de Materialismo Histórico',
        year: '1845–1846',
        archiveReference: 'IISH Marx-Engels Nachlass B.34',
        transcriptionPt: 'As ideias da classe dominante são, em cada época, as ideias dominantes; isto é, a classe que é a força material dominante da sociedade é, ao mesmo tempo, sua força espiritual dominante. A classe que dispõe dos meios de produção material dispõe igualmente dos meios de produção intelectual.',
        abntCitation: 'MARX, Karl; ENGELS, Friedrich. A Ideologia Alemã. 1845–1846.',
        chicagoCitation: 'Marx, Karl, and Friedrich Engels. The German Ideology. 1846.',
        relatedHistorians: ['Gareth Stedman Jones', 'Perry Anderson']
      },
      {
        title: 'Documento 3: Manifesto do Partido Comunista (1848)',
        institution: 'British Library / IISH Amsterdã',
        documentType: 'Manifesto Político Revolucionário',
        year: '1848',
        archiveReference: 'IISH ME-1848-MPC / BL C.194.a.808',
        transcriptionPt: 'A história de todas as sociedades até hoje existentes é a história das lutas de classes... A burguesia não pode existir sem revolucionar continuamente os instrumentos de produção e, com isso, as relações de produção, e com elas todas as relações sociais. Tudo o que é estático e sagrado se desmancha no ar.',
        abntCitation: 'MARX, Karl; ENGELS, Friedrich. Manifesto do Partido Comunista. 1848.',
        chicagoCitation: 'Marx, Karl, and Friedrich Engels. The Communist Manifesto. London, 1848.',
        relatedHistorians: ['Eric Hobsbawm', 'Gareth Stedman Jones']
      },
      {
        title: 'Documento 4: Prefácio à Contribuição à Crítica da Economia Política (1859)',
        institution: 'Deutsches Bundesarchiv / British Library',
        documentType: 'Prefácio Teórico e Síntese Epistemológica',
        year: '1859',
        archiveReference: 'Franz Duncker Verlag Berlin 1859',
        transcriptionPt: 'Não é a consciência dos homens que determina o seu ser, mas, ao contrário, o seu ser social que determina a sua consciência. Na produção social de sua vida, os homens estabelecem relações determinadas, necessárias e independentes de sua vontade, relações de produção que correspondem a um determinado grau de desenvolvimento de suas forças produtivas materiais.',
        abntCitation: 'MARX, Karl. Contribuição à Crítica da Economia Política. 1859.',
        chicagoCitation: 'Marx, Karl. A Contribution to the Critique of Political Economy. Berlin, 1859.',
        relatedHistorians: ['Shlomo Avineri', 'David McLellan']
      },
      {
        title: 'Documento 5: O Capital, Livro I (1867)',
        institution: 'Universidade Humboldt de Berlim / IISH Amsterdã',
        documentType: 'Tratado de Crítica Econômica e Teoria do Valor',
        year: '1867',
        archiveReference: 'Verlag von Otto Meissner Hamburgo 1867',
        transcriptionPt: 'As relações sociais entre seus trabalhos privados aparecem como aquilo que são, isto é, não como relações diretamente sociais entre pessoas em seus próprios trabalhos, mas como relações reificadas entre pessoas e relações sociais entre coisas.',
        abntCitation: 'MARX, Karl. O Capital: Crítica da Economia Política. Livro I. 1867.',
        chicagoCitation: 'Marx, Karl. Das Kapital. Vol. 1. Hamburg, 1867.',
        relatedHistorians: ['David McLellan', 'Perry Anderson']
      },
      {
        title: 'Documento 6: Carta de Engels a Joseph Bloch (1890)',
        institution: 'International Institute of Social History (Amsterdã)',
        documentType: 'Correspondência Epistolar Teórica',
        year: '1890',
        archiveReference: 'IISH Engels Nachlass L 12',
        transcriptionPt: 'De acordo com a concepção materialista da história, o elemento determinante em última instância na história é a produção e a reprodução da vida real. Nem Marx nem eu jamais afirmamos mais do que isso. Se alguém torce isso para dizer que o elemento econômico é o único determinante, transforma essa proposição numa frase vazia, abstrata e absurda.',
        abntCitation: 'ENGELS, Friedrich. Carta a Joseph Bloch. 1890.',
        chicagoCitation: 'Engels, Friedrich. Letter to Joseph Bloch. September 21, 1890.',
        relatedHistorians: ['Perry Anderson', 'Leszek Kołakowski']
      },
      {
        title: 'Documento 7: Cadernos do Cárcere (1929–1935)',
        institution: 'Istituto Gramsci (Roma)',
        documentType: 'Manuscritos Teóricos de Prisão',
        year: '1929–1935',
        archiveReference: 'Quaderni del Carcere 1-33',
        transcriptionPt: 'A supremacia de um grupo social manifesta-se de dois modos: como "domínio" e como "direção intelectual e moral". Um grupo social é dominante dos grupos adversários que tende a liquidar ou a submeter pela força armada, e é dirigente dos grupos afins e aliados.',
        abntCitation: 'GRAMSCI, Antonio. Cadernos do Cárcere. Escritos entre 1929 e 1935.',
        chicagoCitation: 'Gramsci, Antonio. Prison Notebooks. Rome, 1929-1935.',
        relatedHistorians: ['Perry Anderson', 'Stuart Hall']
      },
      {
        title: 'Documento 8: Dialética do Esclarecimento (1944–1947)',
        institution: 'Institut für Sozialforschung (Frankfurt)',
        documentType: 'Ensaio de Teoria Crítica e Indústria Cultural',
        year: '1944–1947',
        archiveReference: 'Querido Verlag Amsterdam 1947',
        transcriptionPt: 'A cultura contemporânea confere a tudo um ar de semelhança. O cinema, o rádio e as revistas constituem um sistema. Cada setor é harmonioso em si mesmo e todos o são em conjunto... A indústria cultural transforma a arte e o entretenimento em mercadorias padronizadas de reprodução ideológica.',
        abntCitation: 'HORKHEIMER, Max; ADORNO, Theodor W. Dialética do Esclarecimento. 1944–1947.',
        chicagoCitation: 'Horkheimer, Max, and Theodor W. Adorno. Dialectic of Enlightenment. Amsterdam, 1947.',
        relatedHistorians: ['Martin Jay', 'Terry Eagleton']
      },
      {
        title: 'Documento 9: Main Currents of Marxism (1976–1978)',
        institution: 'Oxford University Press / All Souls College Oxford',
        documentType: 'Tratado Histórico-Filosófico Crítico',
        year: '1976–1978',
        archiveReference: 'Clarendon Press Oxford 1978',
        transcriptionPt: 'O marxismo foi a maior fantasia intelectual do século XX... Uma teoria que nasceu da aspiração humana à emancipação total transformou-se na doutrina ideológica oficial de regimes autoritários de Estado.',
        abntCitation: 'KOŁAKOWSKI, Leszek. Main Currents of Marxism: Its Rise, Growth and Dissolution. 3 volumes. 1976–1978.',
        chicagoCitation: 'Kołakowski, Leszek. Main Currents of Marxism. 3 vols. Oxford: Clarendon Press, 1978.',
        relatedHistorians: ['Perry Anderson', 'Leszek Kołakowski']
      },
      {
              "title": "Documento 10: MARX, Karl. Manuscritos econômico-filosóficos (1844)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Cadernos escritos em Paris entre abril e agosto de 1844, quando Marx lia Smith, Ricardo e Say e rompia com os jovem-hegelianos; ficaram inéditos até 1932. Neles formulam-se o trabalho alienado em quatro dimensões, a crítica da propriedade privada e a ideia de emancipação humana para além da emancipação política. Importam porque desmentem a imagem de um Marx apenas economista e alimentam, desde os anos 1930, o debate entre humanismo e ruptura epistemológica. Originais e edição crítica consultáveis no International Institute of Social History (IISH), em Amsterdã, e na MEGA.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. Manuscritos econômico-filosóficos (1844)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 11: ENGELS, Friedrich. A situação da classe trabalhadora na Inglaterra (1845)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Livro escrito a partir da experiência de Engels nas fábricas de Manchester e de relatórios oficiais, jornais e observação direta dos bairros operários. Descreve jornadas, trabalho de mulheres e crianças, moradia, doenças e concorrência entre trabalhadores, ligando a miséria fabril à lógica da indústria e não a abusos isolados. É fonte primária decisiva sobre a questão social e sobre a formação da parceria com Marx, a quem o livro foi dedicado na prática. Edições e manuscritos acessíveis no IISH e nas obras completas de Marx e Engels.",
              "transcriptionOrig": "",
              "abntCitation": "ENGELS, Friedrich. A situação da classe trabalhadora na Inglaterra (1845)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 12: MARX, Karl. Teses sobre Feuerbach (1845)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Onze notas breves escritas em Bruxelas na primavera de 1845, no caderno de Marx, e publicadas por Engels em 1888 com alterações editoriais discutidas até hoje. Contra o materialismo contemplativo de Feuerbach e o idealismo jovem-hegeliano, afirmam a prática como critério da verdade e terminam na tese de que os filósofos apenas interpretaram o mundo. São o documento mais citado da viragem para o materialismo histórico e também o mais disputado em tradução. Original no IISH; edição crítica na MEGA, com as variantes de Engels assinaladas.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. Teses sobre Feuerbach (1845)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 13: MARX, Karl; ENGELS, Friedrich. A ideologia alemã (1845-1846)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Manuscrito polêmico contra Bauer, Stirner e o socialismo verdadeiro, abandonado à crítica roedora dos ratos e publicado integralmente só em 1932. O primeiro capítulo expõe produção material, divisão do trabalho, formas de propriedade e a tese de que as ideias dominantes são as da classe dominante. É a primeira exposição sistemática do materialismo histórico, mas seu estado fragmentário e a ordem dos fragmentos geram debate filológico permanente. Manuscritos no IISH e no arquivo estatal russo de história sociopolítica; edição crítica recente na MEGA.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl; ENGELS, Friedrich. A ideologia alemã (1845-1846)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 14: MARX, Karl. Miséria da filosofia (1847)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Resposta em francês à Filosofia da miséria de Proudhon, escrita em Bruxelas e publicada em Paris e Bruxelas em 1847. Marx critica as categorias eternas de Proudhon, defende a historicidade das relações de produção e esboça valor, concorrência, monopólio, greves e organização operária. É a primeira exposição pública de elementos centrais da crítica da economia política e o rompimento definitivo com o proudhonismo. Exemplares da primeira edição e correspondência relacionada conservam-se no IISH e na Biblioteca Nacional da França. O livro também fixa o vocabulário com que Marx enfrentará, nas décadas seguintes, economistas, socialistas utópicos e o próprio movimento operário organizado.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. Miséria da filosofia (1847)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 15: MARX, Karl; ENGELS, Friedrich. Manifesto do Partido Comunista (1848)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Programa encomendado pela Liga dos Comunistas em Londres, redigido por Marx com materiais de Engels e impresso em fevereiro de 1848, às vésperas das revoluções europeias. Resume história como luta de classes, elogia e condena a burguesia, define proletariado e comunistas e critica os socialismos rivais. Sua brevidade retórica contrasta com a densidade teórica e explica a difusão mundial em centenas de línguas. A única página manuscrita sobrevivente e a primeira edição anotada de O Capital estão no IISH, inscritas na Memória do Mundo da UNESCO.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl; ENGELS, Friedrich. Manifesto do Partido Comunista (1848)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 16: MARX, Karl. O 18 Brumário de Luís Bonaparte (1852)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Série de artigos escrita no exílio londrino para uma revista de Nova York, analisando o golpe de Luís Napoleão em 2 de dezembro de 1851. Marx combina luta de classes, representação política, campesinato parcelar, burocracia e bonapartismo, mostrando como uma classe pode abdicar do poder político para preservar o poder social. É o modelo clássico de análise histórica marxiana e fonte do debate sobre autonomia relativa do Estado. Primeira edição rara; texto e cartas do período no IISH e nas obras completas.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. O 18 Brumário de Luís Bonaparte (1852)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 17: MARX, Karl. Grundrisse: fundamentos da crítica da economia política (1857-1858)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Sete cadernos de rascunho escritos no inverno da crise de 1857, para autoesclarecimento, publicados em Moscou em 1939-1941 e difundidos no Ocidente depois de 1953. Contêm a introdução sobre método, o fragmento sobre as máquinas, formas pré-capitalistas de produção e a primeira elaboração madura de valor e mais-valia. Mudaram a leitura de Marx ao mostrar um pensamento em movimento, com forte presença hegeliana. Manuscritos no IISH; edição crítica na MEGA, seção dos manuscritos econômicos. Neles aparece ainda o plano original de seis livros, depois abandonado, que ajuda a medir o que O Capital realizou e o que ficou por fazer.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. Grundrisse: fundamentos da crítica da economia política (1857-1858)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 18: MARX, Karl. Prefácio à Contribuição à crítica da economia política (1859)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Texto breve publicado em Berlim com o primeiro fascículo da crítica da economia política, após anos de estudo no Museu Britânico. Nele Marx resume seu percurso intelectual e formula forças produtivas, relações de produção, base econômica, superestrutura jurídica e política e formas de consciência. É a passagem mais citada e mais simplificada do marxismo, origem tanto do materialismo histórico escolar quanto das críticas ao determinismo econômico. Primeira edição e manuscritos preparatórios acessíveis no IISH e na MEGA. Lido junto às cartas de Engels dos anos 1890, o texto mostra também os limites que os próprios autores reconheciam nas fórmulas resumidas. 10.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. Prefácio à Contribuição à crítica da economia política (1859)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 19: MARX, Karl. Discurso inaugural da Associação Internacional dos Trabalhadores (1864)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Discurso redigido por Marx para a fundação da Primeira Internacional em Londres, em outubro de 1864, acompanhado dos estatutos provisórios. Com dados oficiais britânicos, mostra crescimento da riqueza ao lado da miséria operária e defende organização internacional, jornada limitada e cooperativas sem ilusões cooperativistas. Marca a passagem de Marx de teórico exilado a dirigente do movimento operário europeu. Panfleto original raro; atas e correspondência da Internacional conservam-se no IISH, em Amsterdã. O texto evita proclamar socialismo pronto e insiste que a emancipação dos trabalhadores deve ser obra dos próprios trabalhadores organizados internacionalmente.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. Discurso inaugural da Associação Internacional dos Trabalhadores (1864)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 20: MARX, Karl. O Capital: crítica da economia política, Livros I-III (1867-1894)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Obra central de Marx: o Livro I, único publicado em vida (1867), analisa mercadoria, valor, mais-valia, acumulação e acumulação primitiva; os Livros II e III, editados por Engels em 1885 e 1894 a partir de manuscritos incompletos, tratam circulação, lucro, juro e renda. O estado inacabado alimenta debates sobre coerência, transformação de valores em preços e queda da taxa de lucro. Manuscritos, exemplar anotado e edição crítica no IISH e na MEGA. A leitura dos três livros em conjunto, e não só do primeiro, é hoje consenso entre especialistas de orientações muito diferentes entre si. 12.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. O Capital: crítica da economia política, Livros I-III (1867-1894)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 21: MARX, Karl. A guerra civil na França (1871)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Endereço do Conselho Geral da Primeira Internacional, escrito durante e logo após a Comuna de Paris e sua repressão sangrenta. Marx interpreta a Comuna como forma política enfim descoberta da emancipação do trabalho, com mandato revogável, milícia popular e separação entre Igreja e Estado, contra a máquina estatal burocrático-militar. Tornou-se texto fundador dos debates sobre Estado, ditadura do proletariado e democracia. Manuscritos e primeiras edições no IISH; edição crítica nas obras completas. As versões em várias línguas circularam rapidamente e fizeram de Marx, para governos e imprensa burguesa, o chefe imaginário da Internacional.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. A guerra civil na França (1871)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 22: MARX, Karl. Crítica do Programa de Gotha (1875)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Glosas marginais enviadas a Wilhelm Bracke contra o programa de unificação dos socialistas alemães, publicadas por Engels apenas em 1891, contra resistências da direção partidária. Marx critica frases lassallianas, defende internacionalismo e distingue fase inferior e superior da sociedade comunista, com distribuição segundo trabalho e depois segundo necessidades. É fonte central sobre transição, Estado e igualdade, e também documento de conflito interno do socialismo alemão. Original e correspondência no IISH e no arquivo da social-democracia alemã. A publicação tardia, já sob o império alemão e após a queda da lei antissocialista, reacendeu a disputa entre marxistas e lassallianos.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. Crítica do Programa de Gotha (1875)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 23: MARX, Karl. Carta a Vera Zasulich e rascunhos (1881)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Resposta breve, de 8 de março de 1881, precedida de quatro longos rascunhos, à pergunta da revolucionária russa sobre o destino da comuna rural. Marx nega que O Capital imponha a todos os povos a mesma via histórica e admite que a obshchina, em condições favoráveis e com revolução no Ocidente, poderia servir de ponto de apoio à regeneração social russa. Documento-chave contra leituras unilineares e eurocêntricas. Cartas e rascunhos no IISH e na MEGA. Os rascunhos, muito mais longos que a resposta enviada, só foram conhecidos depois e mudaram o peso atribuído a essa carta breve.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl. Carta a Vera Zasulich e rascunhos (1881)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 24: ENGELS, Friedrich. Anti-Dühring (1878)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Polêmica publicada em folhetim e depois em livro contra Eugen Dühring, professor berlinense influente entre socialistas alemães. Engels expõe dialética, materialismo, economia política e socialismo científico em linguagem acessível, com capítulos econômicos revistos por Marx. Formou gerações de militantes e dirigentes, mas também cristalizou fórmulas sobre leis da dialética que Marx nunca sistematizou assim, origem de debates sobre ortodoxia. Manuscritos e edições no IISH; edição crítica na MEGA. Daí saiu também Socialismo utópico e científico, extrato que se tornou, em muitos países, a primeira leitura marxista de gerações inteiras.",
              "transcriptionOrig": "",
              "abntCitation": "ENGELS, Friedrich. Anti-Dühring (1878)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 25: ENGELS, Friedrich. A origem da família, da propriedade privada e do Estado (1884)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Livro escrito após a morte de Marx, a partir de suas notas sobre Lewis Henry Morgan e de pesquisas próprias. Liga formas de família, propriedade e Estado à divisão sexual e social do trabalho, afirmando a derrota histórica do sexo feminino com a propriedade privada e a família monogâmica patriarcal. Foi base do marxismo sobre mulheres e, ao mesmo tempo, alvo de críticas feministas por evolucionismo e lacunas empíricas. Notas de Marx e manuscritos de Engels no IISH. Leituras posteriores, de Alexandra Kollontai às teóricas da reprodução social, partiram dele para corrigi-lo por dentro da tradição marxista.",
              "transcriptionOrig": "",
              "abntCitation": "ENGELS, Friedrich. A origem da família, da propriedade privada e do Estado (1884)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 26: MARX, Karl; ENGELS, Friedrich. Correspondência (1844-1883)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Milhares de cartas trocadas entre Marx e Engels e com militantes, editores, familiares e adversários ao longo de quatro décadas de exílio, pobreza, doença e trabalho teórico. Revelam gênese de conceitos, estratégias políticas, juízos sobre contemporâneos e também preconceitos e durezas que a hagiografia apagou. São indispensáveis para separar Marx histórico do ícone posterior e para datar viragens do pensamento. O núcleo do arquivo está no IISH, com edição crítica em curso na MEGA e no MEGAdigital. A edição completa, ainda em curso, substitui seleções antigas e expurgadas que durante décadas sustentaram imagens parciais dos dois autores.",
              "transcriptionOrig": "",
              "abntCitation": "MARX, Karl; ENGELS, Friedrich. Correspondência (1844-1883)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 27: LUXEMBURGO, Rosa. A acumulação do capital (1913)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Obra escrita em Berlim para explicar como o capitalismo realiza a mais-valia e se expande sobre economias não capitalistas, com capítulos históricos sobre colonialismo, empréstimos, tarifas e militarismo. Rosa desloca a acumulação para a violência imperial e para a destruição de formas de vida camponesas e indígenas, antecipando debates sobre reprodução ampliada e periferia. Foi criticada por economistas marxistas e revalorizada por leituras feministas e decoloniais. Manuscritos e biblioteca pessoal em arquivos alemães do movimento operário. O livro foi escrito em meses, em meio à polêmica com a direção social-democrata sobre greve de massas, imperialismo e guerra iminente.",
              "transcriptionOrig": "",
              "abntCitation": "LUXEMBURGO, Rosa. A acumulação do capital (1913)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 28: LÊNIN, Vladimir. Imperialismo, fase superior do capitalismo (1916)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Ensaio popular escrito em Zurique durante a Primeira Guerra, censurado na Rússia e publicado em 1917. Define imperialismo por monopólios, capital financeiro, exportação de capitais, partilha do mundo entre potências e parasitismo dos países rentistas, ligando guerra mundial e revolução. Sistematizou para o movimento comunista a teoria do capitalismo monopolista, com dados e polêmicas contra Kautsky. Manuscritos no arquivo estatal russo de história sociopolítica; edições críticas nas obras completas de Lênin. Escrito como ensaio popular e não como tratado, apoia-se em Hobson, Hilferding e estatísticas bancárias e coloniais da época.",
              "transcriptionOrig": "",
              "abntCitation": "LÊNIN, Vladimir. Imperialismo, fase superior do capitalismo (1916)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 29: LUKÁCS, Georg. História e consciência de classe (1923)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Coletânea de ensaios escrita após as derrotas revolucionárias na Hungria e na Alemanha, publicada em Berlim em 1923 e condenada pela Internacional Comunista. O ensaio sobre a reificação estende o fetichismo da mercadoria a toda a sociedade e propõe o proletariado como sujeito-objeto idêntico da história. Fundou o marxismo ocidental e influenciou Frankfurt, Sartre e a teoria crítica, apesar das autocríticas posteriores do autor. Manuscritos e correspondência no arquivo Lukács, em Budapeste. Sem conhecer os Manuscritos de 1844, ainda inéditos, Lukács reconstruiu a alienação a partir do fetichismo da mercadoria de O Capital.",
              "transcriptionOrig": "",
              "abntCitation": "LUKÁCS, Georg. História e consciência de classe (1923)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 30: GRAMSCI, Antonio. Cadernos do cárcere (1929-1935)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Trinta e três cadernos escritos na prisão fascista de Turi e em clínicas, sob censura, com linguagem cifrada para conceitos como hegemonia, Estado integral, guerra de posição, intelectuais orgânicos e filosofia da práxis. Publicados tematicamente a partir de 1948 e em edição crítica em 1975, tornaram-se referência sobre cultura, consentimento e derrota da revolução no Ocidente. Originais guardados pela Fondazione Gramsci, em Roma, responsável também pela Edição Nacional dos escritos. A ordem cronológica dos cadernos, reconstruída pela filologia recente, é indispensável para não transformar notas de trabalho em sistema fechado.",
              "transcriptionOrig": "",
              "abntCitation": "GRAMSCI, Antonio. Cadernos do cárcere (1929-1935)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 31: HORKHEIMER, Max. Teoria tradicional e teoria crítica (1937)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Ensaio programático publicado na revista do Instituto de Pesquisa Social, já no exílio norte-americano. Horkheimer opõe a teoria que descreve fatos como dados naturais à teoria que se reconhece parte da sociedade, critica a dominação e visa à emancipação, unindo filosofia e pesquisa social empírica. É o documento fundador da teoria crítica frankfurtiana e da recusa tanto do positivismo quanto do marxismo dogmático. Arquivo do Instituto e espólio de Horkheimer em Frankfurt e na Biblioteca Universitária da cidade. O ensaio dialoga com Marx sem repetir suas categorias econômicas, deslocando a crítica para ciência, cultura, psicologia e formas de dominação.",
              "transcriptionOrig": "",
              "abntCitation": "HORKHEIMER, Max. Teoria tradicional e teoria crítica (1937)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 32: ADORNO, Theodor W.; HORKHEIMER, Max. Dialética do esclarecimento (1944-1947)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Fragmentos escritos no exílio californiano, circulados em mimeógrafo em 1944 e publicados em Amsterdã em 1947. Sustentam que o esclarecimento, ao dominar a natureza pela razão instrumental, reverte em mito, indústria cultural e antissemitismo, explicando o nazismo sem tratá-lo como acidente externo à modernidade. É o texto mais influente e mais contestado da Escola de Frankfurt, acusado de pessimismo totalizante. Manuscritos nos arquivos Adorno e Horkheimer, em Frankfurt. A edição crítica posterior revelou variantes entre o mimeógrafo de 1944 e o livro de 1947, importantes para datar suas teses.",
              "transcriptionOrig": "",
              "abntCitation": "ADORNO, Theodor W.; HORKHEIMER, Max. Dialética do esclarecimento (1944-1947)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 33: MARCUSE, Herbert. O homem unidimensional (1964)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Livro publicado nos Estados Unidos por exilado do Instituto de Pesquisa Social, então professor universitário norte-americano. Analisa como o capitalismo avançado e também o comunismo soviético integram oposição, necessidades e linguagem, produzindo sociedade sem oposição efetiva e pensamento unidimensional. Tornou-se referência da Nova Esquerda e dos movimentos de 1968, e alvo de críticas por subestimar conflitos reais do trabalho. Espólio e correspondência na biblioteca da Universidade da Califórnia em San Diego. Marcuse, que trabalhara para serviços norte-americanos durante a guerra, tornou-se depois crítico da guerra do Vietnã e defensor dos movimentos estudantis.",
              "transcriptionOrig": "",
              "abntCitation": "MARCUSE, Herbert. O homem unidimensional (1964)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 34: ALTHUSSER, Louis et al. Ler O Capital (1965)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Resultado de seminário na École Normale Supérieure de Paris, com textos de Althusser, Balibar, Establet, Macherey e Rancière. Propõe leitura sintomal de Marx, corte epistemológico entre jovem Marx humanista e Marx científico, sobredeterminação e causalidade estrutural, contra historicismo e humanismo teóricos. Marcou o marxismo estruturalista e gerou polêmicas duradouras sobre ideologia, sujeito e história. Arquivos do seminário e espólio de Althusser no Institut Mémoires de l'Édition Contemporaine, na França. A edição completa inglesa, meio século depois, restaurou capítulos suprimidos e permitiu reler o seminário inteiro, e não só Althusser e Balibar.",
              "transcriptionOrig": "",
              "abntCitation": "ALTHUSSER, Louis et al. Ler O Capital (1965)",
              "chicagoCitation": "",
              "relatedHistorians": []
      }
    ],
    historicalImpact: 'Tornou-se a matriz intelectual mais influente dos movimentos revolucionários mundiais do século XX, originando os partidos sociais-democratas de massas e as revoluções comunistas na Rússia, Ásia e América Latina.',
    quote: {
      text: 'Os filósofos limitaram-se a interpretar o mundo de diferentes maneiras; o que importa é transformá-lo.',
      author: 'Karl Marx',
      context: 'Teses sobre Feuerbach (Tese XI, 1845)'
    }
  },

  // =========================================================================
  // TÓPICO 106 (CAPÍTULO 06)
  // =========================================================================
  {
    id: 106,
    categoryNumber: '06',
    title: 'Comunismo e Movimentos Revolucionários: Da Comuna de Paris à Internacional Comunista',
    category: 'Vanguardas Insurrecionais e Regimes de Partido Único',
    period: 'todos',
    periodLabel: '1871 – 1945',
    tagline: 'O partido de novo tipo de Lenin, a tomada bolchevique do poder e a expansão da Terceira Internacional (Komintern).',
    summary: 'A transição decisiva do socialismo teórico para a conquista efetiva do poder estatal: a Comuna de Paris (1871), as cisões da Segunda Internacional sobre a guerra e o imperialismo, a formulação leninista da vanguarda revolucionária de revolucionários profissionais (O Que Fazer?), a Revolução de Outubro de 1917, a fundação do Komintern e a institucionalização da ditadura do proletariado.',
    mainSubjects: [
      'A Comuna de Paris (1871): a primeira experiência de governo operário',
      'O colapso da Segunda Internacional em 1914 diante do nacionalismo belicista',
      'Vladimir Lenin: centralismo democrático e o partido de vanguarda',
      'A Revolução de Outubro de 1917 e o desmantelamento da Assembleia Constituinte',
      'A criação do Komintern (1919) e os 21 pontos de adesão revolucionária'
    ],
    historicalContext: 'A carnificina industrial da Primeira Guerra Mundial (1914–1918) desmoralizou as instituições liberais europeias e causou o desmoronamento dos impérios russo, austro-húngaro, otomano e alemão. Na Rússia imperial em ruínas, a vanguarda bolchevique dirigida por Lenin e Trotsky capitalizou o anseio de "Paz, Pão e Terra" para instaurar o primeiro Estado socialista da história.',
    academicConsensus: 'Os especialistas contemporâneos (Robert Service, François Furet, Sheila Fitzpatrick) destacam que o bolchevismo representou uma mutação voluntarista e militarizada do marxismo, na qual a convicção dogmática na posse da verdade científica serviu de justificativa para a abolição dos direitos civis e o estabelecimento do terror de Estado. O próprio capítulo, contudo, incorpora um contraponto a qualquer leitura determinista dessa mutação. Sheila Fitzpatrick e Alexander Rabinowitch, a partir da história social da Revolução Russa e de Petrogrado em 1917, mostram que o desfecho bolchevique resultou da interação entre agência revolucionária, colapso estatal, guerra e escolhas políticas concretas, e não de uma necessidade contida desde Marx (FITZPATRICK, 1982; RABINOWITCH, 1976; RABINOWITCH, 2007). Acrescente-se que a própria diversidade do socialismo anterior a 1914 — social-democratas, anarquistas, sindicalistas e marxistas em disputa — impede tratar o bolchevismo como destino de toda a tradição. O consenso que emerge do exame é, assim, duplo: houve uma tradição ideológica e organizativa que favoreceu o monopólio partidário, mas sua vitória e sua forma final dependeram de circunstâncias e decisões que poderiam ter sido outras. A tese do capítulo permanece excelente no núcleo, mas precisa ser julgada com mais precisão do que uma linha reta de Marx a Stalin. O bolchevismo foi, sim, uma mutação voluntarista e militarizada do marxismo: partido de novo tipo, centralismo, monopólio político, proibição de facções e terror de Estado não foram apenas acidentes externos, pois nasceram também de escolhas teóricas e institucionais reiteradas. Ao mesmo tempo, a Comuna plural, os socialismos pré-1914, os sovietes de 1917, Kronstadt, a Oposição Operária e as críticas de Luxemburg e Kautsky provam contingência histórica. Robert Service sustenta a centralidade de Lenin e da organização na formação do regime (SERVICE, 2000; SERVICE, 2004), enquanto Sheila Fitzpatrick e Alexander Rabinowitch, pela história social, mostram desfecho dependente de colapso estatal, guerra, fome e decisões concretas (FITZPATRICK, 1982; RABINOWITCH, 1976; RABINOWITCH, 2007). O consenso mais forte é duplo: a tradição favoreceu monopólio, mas vitória e forma final não estavam contidas desde 1902.  O Komintern obriga a sair da Europa. Baku, as teses de Lenin e Roy, a China subordinada ao Kuomintang até o massacre de Xangai em 1927, a Índia de Roy, o PCB fundado em 1922 e admitido em 1924, a Espanha das Brigadas Internacionais e a América Latina mostram universalismo anti-imperialista real, com quadros, dinheiro, imprensa e risco de morte. Mas esse universalismo foi capturado por um centro: 21 Condições, bolchevização de 1924, classe contra classe, frente popular de 1935, pacto de 1939 e dissolução de 1943 revelam zig-zags decididos conforme a segurança e a sucessão soviéticas. Terry Martin ajuda a ligar frente externa e política de nacionalidades, da korenizatsiia à repressão de nacionalidades de diáspora (MARTIN, 2001). Julgar o Komintern só como instrumento de Moscou apaga agência local; julgá-lo só como internacionalismo apaga obediência.  Mulheres e fomes corrigem duas ausências graves. Kollontai, Armand e Krupskaia, os decretos de casamento civil e divórcio de 1917, o Zhenotdel e a legalização do aborto em 1920 foram avanço jurídico excepcional, mas sem recursos, contra patriarcado camponês e operário, e com reversão stalinista nos anos 1930, incluindo fechamento do Zhenotdel em 1930 e recriminalização do aborto em 1936. Nas fomes, número sem faixa e método é propaganda: a reconstrução demográfica do Instituto Ptoukha e de Harvard estima 3,9 milhões de mortes excedentes na Ucrânia em 1932-1934, mais 0,6 milhão de nascimentos perdidos, e 8,7 milhões de mortes excedentes na URSS no mesmo recorte, com Ucrânia em 13,3 por cento da população contra 3,2 por cento na Rússia. Isso sustenta especificidade ucraniana sem apagar Cazaquistão e regiões russas, e separa debate demográfico de debate jurídico sobre genocídio e intencionalidade.  Sucessão e stalinização fecham o julgamento. O Testamento de Lenin, o aparelho da secretaria-geral, a derrota sucessiva de Trotsky, Zinoviev, Kamenev e Bukharin e a bolchevização das seções mostram Stalin como produto de estruturas de monopólio e, ao mesmo tempo, agente que as radicalizou. Getty e Naumov, com documentos do RGASPI, expõem o partido se autodestruindo por denúncias, quotas e medo (GETTY; NAUMOV, 1999); Khlevniuk, com arquivos da presidência e correspondência, mostra micromgestão stalinista sem reduzir tudo a psicologia (KHLEVNIUK, 2015); Conquest, anterior à abertura arquivística e revisto depois, acertou a escala moral do terror, mas seus totais devem ser substituídos por séries arquivísticas quando disponíveis (CONQUEST, 1968; CONQUEST, 1990). Na operação 00447 e no Gulag, os números devem vir com período, território e fonte: cerca de 1,55 milhão de condenações políticas no Grande Terror, em torno de 800 mil execuções e 750 mil sentenças ao Gulag segundo a síntese de Sciences Po, e cerca de 18 milhões de passagens por prisões e campos na era Stalin segundo a exposição de George Mason, sem somar categorias incompatíveis. A conclusão é severa e não determinista: o projeto de vanguarda emancipou em alguns registros, sobretudo anti-imperialismo e direitos iniciais das mulheres, mas sua forma de poder tornou a emancipação refém do aparelho, e o aparelho, refém de Stalin.',
    keyActors: [
      'Vladimir Lenin (1870–1924)',
      'Leon Trotsky (1879–1940)',
      'Rosa Luxemburgo (1871–1919)',
      'Nikolai Bukharin (1888–1938)',
      'Karl Kautsky (1854–1938)'
    ],
    historiansInvolved: [
      'Robert Service',
      'François Furet',
      'Sheila Fitzpatrick',
      'Hannah Arendt',
      'Leszek Kołakowski'
    ],
    primarySources: [
      {
        title: 'Que Fazer? Questões Candentes de Nosso Movimento (1902)',
        institution: 'Arquivo Estatal Russo de História Sócio-Política (RGASPI)',
        documentType: 'Tratado Político de Organização Partidária',
        year: '1902',
        archiveReference: 'RGASPI f. 2, op. 1, d. 1024',
        transcriptionPt: 'A consciência política de classe só pode ser levada ao operário a partir de fora, isto é, de fora da luta econômica, de fora da esfera das relações entre operários e patrões. [...] Deem-nos uma organização de revolucionários e nós viraremos a Rússia do avesso!',
        abntCitation: 'LENIN, Vladimir Ilitch. Chto delat’?: Nabolevshie voprosy nashego dvizheniya. Stuttgart: J. H. W. Dietz, 1902.',
        chicagoCitation: 'Lenin, V. I. What Is to Be Done?. Stuttgart: Dietz, 1902.',
        relatedHistorians: ['Robert Service', 'Leszek Kołakowski']
      },
      {
        title: 'Condições de Admissão à Internacional Comunista - As 21 Condições (1920)',
        institution: 'Wilson Center / RGASPI Fundo Komintern',
        documentType: 'Resolução Oficial de Congresso',
        year: '1920',
        archiveReference: 'RGASPI f. 495, op. 1, d. 8',
        transcriptionPt: 'Condição 1: Toda a propaganda e agitação deve ter um caráter verdadeiramente comunista e estar em conformidade com o programa da Terceira Internacional. Condição 12: Todas as decisões dos congressos da Internacional Comunista e do seu Comitê Executivo são de cumprimento obrigatório para todos os partidos filiados.',
        abntCitation: 'INTERNACIONAL COMUNISTA. As 21 Condições de Admissão à Internacional Comunista. Segundo Congresso. Moscou, 1920.',
        chicagoCitation: 'Communist International. Twenty-One Conditions for Admission. Moscow, 1920.',
        relatedHistorians: ['Robert Service', 'François Furet']
      },
      {
              "title": "Documento 1: Manifesto da Comuna de Paris (1871)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Publicado em meio ao cerco de Versalhes, define a Comuna como autonomia comunal, funcionários revogáveis e defesa pela Guarda Nacional, sem programa socialista unificado. É documento de uma coalizão plural de proudhonianos, blanquistas, jacobinos e internacionalistas, e por isso impede ler 1871 como simples ensaio do partido de vanguarda posterior. A referência de circulação é o jornal Paris Libre, de 21 de abril de 1871. COMUNA DE PARIS. Manifesto da Comuna de Paris. Paris Libre, Paris, 21 abr. 1871.",
              "transcriptionOrig": "",
              "abntCitation": "Manifesto da Comuna de Paris (1871)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 2: A Guerra Civil na França, terceiro endereço (1871)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Marx escreve para a Associação Internacional dos Trabalhadores ainda durante a repressão da Comuna e transforma a experiência parisiense em teoria do Estado. A tese de que a classe operária não pode simplesmente tomar a máquina estatal pronta fundamentará leituras leninistas, mas o texto também celebra autogoverno, revogabilidade e federação de comunas. Deve ser lido como intervenção política imediata, não como tratado posterior sistematizado. MARX, Karl. A Guerra Civil na França. Londres: Associação Internacional dos Trabalhadores, 1871.",
              "transcriptionOrig": "",
              "abntCitation": "A Guerra Civil na França, terceiro endereço (1871)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 3: História da Primeira Internacional, capítulo sobre a fundação da AIT (1864-1872)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): A obra de Stekloff reconstrói a fundação londrina da Associação Internacional dos Trabalhadores e sua pluralidade de sindicatos, proudhonianos, mazzinianos e marxistas. Como fonte secundária antiga, vale para cronologia e memória militante, mas exige confronto com atas e correspondência. Ela mostra que a primeira forma internacional não nasceu como partido único nem como centro de comando. STEKLOFF, G. M. History of the First International. Londres: Martin Lawrence, 1928.",
              "transcriptionOrig": "",
              "abntCitation": "História da Primeira Internacional, capítulo sobre a fundação da AIT (1864-1872)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 4: Manifesto de Zimmerwald (1915)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Socialistas de países beligerantes e neutros denunciam a guerra imperialista e o colapso da Segunda Internacional após os votos de créditos de guerra de 1914. O texto é compromisso entre centristas e esquerda zimmerwaldiana, sem adotar integralmente a palavra de ordem leninista de transformar guerra imperialista em guerra civil. Sua importância está em abrir a cisão que levará à Terceira Internacional. CONFERÊNCIA SOCIALISTA INTERNACIONAL DE ZIMMERWALD. Manifesto. Zimmerwald, set. 1915.",
              "transcriptionOrig": "",
              "abntCitation": "Manifesto de Zimmerwald (1915)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 5: Que Fazer? (1902)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Lenin formula partido de revolucionários profissionais, jornal como organizador coletivo e consciência socialista trazida de fora da luta econômica espontânea. Escrito na clandestinidade e no exílio, responde ao economicismo e à repressão czarista, não a um Estado já conquistado. A leitura posterior como matriz inevitável do terror é disputada, mas o documento já contém centralismo, disciplina e desconfiança da espontaneidade. LENIN, Vladimir Ilyich. Que Fazer? Problemas candentes do nosso movimento. Stuttgart: Dietz, 1902.",
              "transcriptionOrig": "",
              "abntCitation": "Que Fazer? (1902)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 6: Teses de Abril (1917)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Ao voltar a Petrogrado, Lenin rompe com apoio condicional ao Governo Provisório e propõe todo o poder aos sovietes, paz sem anexações, confisco das terras e república de sovietes em vez de república parlamentar. O texto também pede mudar o nome do partido para comunista e criar nova Internacional. É programa de transição em revolução aberta, ainda dependente de convencimento paciente das massas. LENIN, Vladimir Ilyich. As tarefas do proletariado na revolução atual. Pravda, Petrogrado, n. 26, 7 abr. 1917.",
              "transcriptionOrig": "",
              "abntCitation": "Teses de Abril (1917)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 7: O Estado e a Revolução (1917-1918)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Escrito na clandestinidade entre fevereiro e outubro, reconstrói Marx e Engels contra Kautsky e defende destruição do aparelho burguês, ditadura do proletariado e extinção gradual do Estado. O capítulo final sobre 1905 e 1917 não foi escrito, interrompido pela revolução, o que torna a obra simultaneamente teoria e promessa inacabada. Publicado em 1918, passou a legitimar um poder que já enfrentava guerra civil. LENIN, Vladimir Ilyich. O Estado e a Revolução. Petrogrado: Zhizn i Znanie, 1918.",
              "transcriptionOrig": "",
              "abntCitation": "O Estado e a Revolução (1917-1918)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 8: Decreto sobre a Paz e Decreto sobre a Terra (1917)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Aprovados pelo Segundo Congresso dos Sovietes na noite da tomada do poder, prometem paz democrática sem anexações nem indenizações e abolem a propriedade fundiária sem compensação. O decreto da terra incorpora o mandato camponês compilado de 242 mandatos locais, programa próximo ao dos socialistas-revolucionários, para ganhar o campesinato. Juntos, mostram legitimação por demandas de massa e não apenas por doutrina partidária. CONGRESSO DOS SOVIETES. Decreto sobre a Paz; Decreto sobre a Terra. Petrogrado, 26 out. 1917.",
              "transcriptionOrig": "",
              "abntCitation": "Decreto sobre a Paz e Decreto sobre a Terra (1917)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 9: Decretos sobre casamento civil e divórcio (1917)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Em dezembro de 1917, o novo poder retira da Igreja o controle do casamento, reconhece apenas o registro civil e permite divórcio a pedido de um dos cônjuges, com pensão prevista. Kollontai, Inessa Armand e Nadezhda Krupskaia ligam essas medidas ao Zhenotdel, criado em 1919, e a uma emancipação que ia além do voto. Os limites foram materiais e patriarcais, e o Zhenotdel seria fechado em 1930 sob alegação de questão feminina resolvida. RÚSSIA SOVIÉTICA. Decreto sobre casamento, filhos e registro do estado civil; Decreto sobre divórcio. Petrogrado, dez. 1917.",
              "transcriptionOrig": "",
              "abntCitation": "Decretos sobre casamento civil e divórcio (1917)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 10: Tratado de Brest-Litovsk (1918)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): A paz separada com as Potências Centrais retira a Rússia da guerra ao custo de vastos territórios, populações e recursos, e provoca crise com socialistas-revolucionários de esquerda e crítica de Luxemburg. Para Lenin, era respiro para preservar o poder soviético; para adversários, traição internacionalista e submissão ao imperialismo alemão. A transcrição de Yale deve ser citada como repositório, não como arquivo original. ALEMANHA; RÚSSIA SOVIÉTICA. Tratado de Paz de Brest-Litovsk. Brest-Litovsk, 3 mar. 1918.",
              "transcriptionOrig": "",
              "abntCitation": "Tratado de Brest-Litovsk (1918)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 11: A Ditadura do Proletariado, de Kautsky (1918)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Kautsky defende democracia como meio e fim do socialismo e contrapõe a Comuna, obra de todo o proletariado parisiense, à exclusão de outros socialistas na Rússia. Lenin responde chamando-o renegado e opondo democracia burguesa formal à ditadura de classe. O par de textos fixa a cisão teórica entre social-democracia e comunismo no pós-guerra. KAUTSKY, Karl. A Ditadura do Proletariado. Viena: Ignaz Brand, 1918.",
              "transcriptionOrig": "",
              "abntCitation": "A Ditadura do Proletariado, de Kautsky (1918)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 12: A Tragédia Russa, de Rosa Luxemburg (1918)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Luxemburg critica Brest-Litovsk, a política de nacionalidades e o isolamento da revolução russa, sem romper a solidariedade com os bolcheviques. Sua advertência posterior sobre liberdade apenas para partidários do governo tornou-se clássica no debate sobre democracia socialista. O documento impede opor de forma simples leninismo e luxemburguismo como blocos fechados desde 1902. LUXEMBURG, Rosa. A Tragédia Russa. Spartacus, Berlim, n. 11, set. 1918.",
              "transcriptionOrig": "",
              "abntCitation": "A Tragédia Russa, de Rosa Luxemburg (1918)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 13: Manifesto e proposta de fundação da Terceira Internacional (1919)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Em Moscou, delegados de Europa, América e Ásia declaram continuar o Manifesto de 1848, limpar o movimento do oportunismo e unir partidos verdadeiramente revolucionários. A proposta de constituição exige organização internacional única e coesa, subordinando interesses nacionais ao centro comum. Nasce assim uma Internacional de partidos, não apenas de ideias, em plena guerra civil russa. INTERNACIONAL COMUNISTA. Manifesto do Primeiro Congresso; Proposta de constituição da Terceira Internacional. Moscou, mar. 1919.",
              "transcriptionOrig": "",
              "abntCitation": "Manifesto e proposta de fundação da Terceira Internacional (1919)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 14: Teses nacional e colonial de Lenin e teses suplementares de M. N. Roy (1920)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): No Segundo Congresso, Lenin propõe aliança com movimentos de libertação nacional sem fusão, enquanto Roy, pela Índia, adverte que a burguesia nacional pode controlar massas camponesas e operárias e que o superlucro colonial sustenta o capitalismo europeu. O compromisso aprovado desloca o comunismo para além da Europa industrial. China e Índia aparecem como questão central, não apêndice exótico. LENIN, Vladimir Ilyich; ROY, M. N. Teses sobre as questões nacional e colonial. Moscou: Internacional Comunista, 1920.",
              "transcriptionOrig": "",
              "abntCitation": "Teses nacional e colonial de Lenin e teses suplementares de M. N. Roy (1920)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 15: Manifesto do Congresso dos Povos do Oriente, Baku (1920)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Dirigido a povos colonizados e semicolonizados, convoca luta contra o imperialismo britânico e francês e promete aliança com a Rússia soviética. O congresso reuniu delegados de Ásia e Oriente Médio e traduziu o anti-imperialismo em linguagem religiosa e nacional, além de classista. Seus efeitos práticos foram desiguais, mas simboliza o Komintern global antes da bolchevização. CONGRESSO DOS POVOS DO ORIENTE. Manifesto. Baku, 1 set. 1920.",
              "transcriptionOrig": "",
              "abntCitation": "Manifesto do Congresso dos Povos do Oriente, Baku (1920)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 16: Resolução de Kronstadt, os 15 pontos de Petropavlovsk (1921)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Marinheiros e operários que haviam apoiado outubro exigem eleições livres aos sovietes, liberdade de imprensa e reunião, libertação de presos políticos socialistas e fim das requisições forçadas. A repressão militar e a proibição de facções no Décimo Congresso marcam o fechamento do pluralismo soviético e partidário. O documento é prova de alternativa socialista interna, não apenas de contrarrevolução branca. ASSEMBLEIA DE KRONSTADT. Resolução de Petropavlovsk. Izvestia de Kronstadt, n. 1, 3 mar. 1921.",
              "transcriptionOrig": "",
              "abntCitation": "Resolução de Kronstadt, os 15 pontos de Petropavlovsk (1921)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 17: A Oposição Operária, de Alexandra Kollontai (1921)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Kollontai e Aleksandr Shliapnikov defendem sindicatos na gestão econômica, democracia partidária e autoatividade das massas contra burocratização. A derrota da Oposição Operária e a marginalização de Kollontai ligam questão feminina, democracia interna e stalinização posterior. O texto mostra que a crítica ao aparelho nasceu dentro do bolchevismo, não só fora dele. KOLLONTAI, Alexandra. A Oposição Operária. Moscou, 1921.",
              "transcriptionOrig": "",
              "abntCitation": "A Oposição Operária, de Alexandra Kollontai (1921)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 18: As 21 Condições de admissão à Internacional Comunista (1920)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Aprovadas no Segundo Congresso, exigem ruptura com reformistas, imprensa sob controle partidário, células em sindicatos e exército, apoio às repúblicas soviéticas e disciplina internacional. O texto completo já consta na aba atual e não é repetido nos links novos; o guia da Library of Congress situa os arquivos do Komintern no RGASPI. As condições transformaram adesão ideológica em obediência organizativa verificável. INTERNACIONAL COMUNISTA. Condições de admissão à Internacional Comunista. Moscou, 1920.",
              "transcriptionOrig": "",
              "abntCitation": "As 21 Condições de admissão à Internacional Comunista (1920)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 19: Testamento de Lenin, Carta ao Congresso (1922-1923)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Ditado com saúde deteriorada, avalia Stalin, Trotsky, Zinoviev, Kamenev, Bukharin e Piatakov e recomenda remover Stalin da secretaria-geral por rudeza e concentração de poder. Lido de forma restrita em 1924 e suprimido sob o triunvirato, só foi revelado amplamente por Khrushchev em 1956. Não prova que outra sucessão evitaria autoritarismo, mas prova que Stalin não era escolha consensual nem inevitável. LENIN, Vladimir Ilyich. Carta ao Décimo Terceiro Congresso do Partido. Moscou, dez. 1922-jan. 1923.",
              "transcriptionOrig": "",
              "abntCitation": "Testamento de Lenin, Carta ao Congresso (1922-1923)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 20: Relatório de Dimitrov ao Sétimo Congresso do Komintern (1935)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Dimitrov define fascismo como ditadura terrorista aberta dos elementos mais reacionários do capital financeiro e propõe frente unida operária e frente popular ampla. A virada abandona na prática a linha de classe contra classe e busca aliança com democratas burgueses contra Hitler. Ao mesmo tempo, mantém subordinação das seções à estratégia soviética de segurança coletiva. DIMITROV, Georgi. A ofensiva fascista e as tarefas da Internacional Comunista. Moscou: Internacional Comunista, 1935.",
              "transcriptionOrig": "",
              "abntCitation": "Relatório de Dimitrov ao Sétimo Congresso do Komintern (1935)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 21: A Revolução Traída, de Trotsky (1936)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): No exílio, Trotsky reconhece industrialização e fim da propriedade capitalista, mas denuncia burocracia privilegiada, Termidor soviético e degeneração do partido. O capítulo sobre sucessão liga derrotas internacionais, incluindo China em 1927 e Alemanha, ao fortalecimento do aparelho stalinista. É fonte primária de um derrotado e também interpretação historiográfica influente, devendo ser lida criticamente. TROTSKY, Leon. A Revolução Traída: o que é a URSS e para onde vai? Paris: Grasset, 1936.",
              "transcriptionOrig": "",
              "abntCitation": "A Revolução Traída, de Trotsky (1936)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 22: Ordem operacional secreta do NKVD n. 00447 (1937)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Assinada por Nikolai Ezhov em 30 de julho de 1937 após carta de Stalin de 2 de julho, fixa quotas regionais de primeira categoria, execução por troikas, e segunda categoria, dez anos de Gulag. Planejada para meses, durou até novembro de 1938 e condenou centenas de milhares, com totais disputados conforme inclusão de excessos não ratificados. É o documento central do lado oculto do Grande Terror, além dos processos de Moscou. NKVD. Ordem operacional n. 00447, sobre punição de ex-kulaks, criminosos e outros elementos antissoviéticos. Moscou, 30 jul. 1937.",
              "transcriptionOrig": "",
              "abntCitation": "Ordem operacional secreta do NKVD n. 00447 (1937)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 23: Pacto Molotov-Ribbentrop e protocolo adicional secreto (1939)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): O tratado público de não agressão por dez anos veio acompanhado de protocolo secreto dividindo esferas de influência no Báltico, Polônia e Bessarábia. Para partidos comunistas, a virada após a frente popular causou crise, deserções e obediência constrangida até a invasão alemã de 1941. Yale Avalon fornece transcrição; a existência do protocolo foi negada por décadas pela URSS. ALEMANHA; URSS. Tratado de Não Agressão e Protocolo Adicional Secreto. Moscou, 23 ago. 1939.",
              "transcriptionOrig": "",
              "abntCitation": "Pacto Molotov-Ribbentrop e protocolo adicional secreto (1939)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 24: Resolução de dissolução da Internacional Comunista (1943)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): O Presidium do Comitê Executivo propõe dissolver o Komintern alegando maturidade dos partidos nacionais, diferenças de condições e necessidade de unidade antifascista na guerra. A decisão também atendia à aliança com Estados Unidos e Reino Unido e encerrava formalmente o centro fundado em 1919. O OCR do National Security Archive deve ser conferido contra fac-símile quando citação literal for necessária. INTERNACIONAL COMUNISTA. Resolução do Presidium recomendando a dissolução da Internacional Comunista. Moscou, 15 maio 1943.",
              "transcriptionOrig": "",
              "abntCitation": "Resolução de dissolução da Internacional Comunista (1943)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 25: Registros das Brigadas Internacionais e da Comissão sobre a fome ucraniana (1936-1939; 1988-1994)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Os arquivos das Brigadas no RGASPI, Fundo 545, e as cópias e instrumentos de busca da NYU documentam voluntários, quadros e fotografias da Espanha republicana. Em paralelo, os registros da Comissão Internacional de Inquérito sobre 1932-1933, depositados em Harvard e com originais no Instituto Nobel, reúnem testemunhos e documentos sobre a fome. Juntos, mostram como arquivos pós-soviéticos e de memória corrigem tanto hagiografia quanto números sem método. INTERNATIONAL BRIGADES ARCHIVE. Moscou: RGASPI, Fundo 545; INTERNATIONAL COMMISSION OF INQUIRY INTO THE 1932-33 FAMINE IN UKRAINE. Records. Cambridge: Harvard Ukrainian Research Institute, 1994.",
              "transcriptionOrig": "",
              "abntCitation": "Registros das Brigadas Internacionais e da Comissão sobre a fome ucraniana (1936-1939; 1988-1994)",
              "chicagoCitation": "",
              "relatedHistorians": []
      }
    ],
    historicalImpact: 'Dividiu a esquerda mundial de modo irreversível entre comunistas alinhados a Moscou e sociais-democratas reformistas, inaugurando a era das guerras ideológicas que moldaram a Guerra Fria.',
    quote: {
      text: 'O leninismo consistiu na militarização do marxismo: a substituição do movimento autônomo das massas pela disciplina de ferro de uma ordem conspiratória.',
      author: 'Leszek Kołakowski',
      context: 'Correntes Principais do Marxismo (1976)'
    }
  },

  // =========================================================================
  // TÓPICO 107 (CAPÍTULO 07)
  // =========================================================================
  {
    id: 107,
    categoryNumber: '07',
    title: 'Fascismo Italiano: Ultranacionalismo, Totalitarismo e Corporativismo (1919–1945)',
    category: 'Ultranacionalismo Autoritário e Sacralização da Política',
    period: 'todos',
    periodLabel: '1919 – 1945',
    tagline: 'O esquadrismo das camisas-negras, a Marcha sobre Roma, o Estado corporativo e a divinização do Duce.',
    summary: 'A gênese, ascensão e institucionalização do Fascismo na Itália liderado por Benito Mussolini. A exploração do mito da "vitória mutilada" no pós-Primeira Guerra, o terror paramilitar dos esquadristas contra grevistas e socialistas, a Marcha sobre Roma de 1922, a destruição do parlamento após o assassinato de Giacomo Matteotti, as leis fascistíssimas e a ideologia corporativista formulada por Giovanni Gentile.',
    mainSubjects: [
      'A crise do pós-guerra, o Biennio Rosso (1919–1920) e o esquadrismo',
      'A Marcha sobre Roma (1922) e a cumplicidade da monarquia de Vitor Emanuel III',
      'O assassinato de Matteotti (1924) e a ditadura aberta',
      'A Doutrina do Fascismo: "Tudo no Estado, nada contra o Estado, nada fora do Estado"',
      'O Estado Corporativo: superação forçada da luta de classes pelo bem nacional'
    ],
    historicalContext: 'Apesar de ter figurado no lado vencedor da Primeira Guerra, a Itália sentiu-se humilhada nas negociações de Versalhes. A inflação descontrolada, o desemprego de veteranos e o temor generalizado das elites de uma revolução bolchevique criaram a oportunidade para os Fasci di Combattimento de Mussolini se apresentarem como salvadores da pátria.',
    academicConsensus: 'A historiografia contemporânea (Stanley Payne, Emilio Gentile, Roger Griffin) refuta teses antigas de que o fascismo era mero "fantoche do grande capital" ou "parenteses de loucura", demonstrando que o fascismo foi um regime totalitário pioneiro, com sólida base intelectual anti-iluminista, religião política institucionalizada e adesão genuína de massas. O consenso historiográfico atual não trata o fascismo italiano nem como parêntese acidental nem como simples reação burguesa: Gentile sustenta sua pretensão totalitária e de religião política; Griffin o define pelo mito palingenético da regeneração nacional; Paxton desloca a análise das definições para paixões mobilizadoras e prática do poder; Payne o insere numa tipologia comparada de ultranacionalismo, elitismo e violência; Sternhell reconstrói suas raízes culturais antiliberais e antimarxistas. De Felice, ao contrário, enfatizou consenso de massa nos anos 1930 e distinguiu movimento e regime, tese contestada por quem, como Bosworth, sublinha coerção, corrupção, fracasso imperial e violência constitutiva sem negar apoios reais. O capítulo acerta ao manter juntas ideologia, instituições, violência e consentimento desigual, recusando tanto a inevitabilidade quanto a absolvição retrospectiva.  Antifascismo, mulheres e Igreja impedem qualquer imagem monolítica: Matteotti, Gobetti, Gramsci e Rosselli formularam diagnósticos estruturais antes e durante a ditadura, mas a oposição organizada só se tornou força de massa com a guerra, a Resistência e os Gruppi di difesa della donna; De Grazia mostrou mulheres simultaneamente mobilizadas como mães da nação, trabalhadoras vigiadas e, depois, partigiane e constituintes. Kertzer documenta uma Igreja que negociou privilégios em Latrão, protestou seletivamente em 1931 e 1937 e tardou a romper com o regime, sem que isso apague resgates locais de judeus. As vítimas devem ser contadas em faixas e por teatro: cerca de dois a três mil mortos na violência política de 1919–1922, repressão legalizada e confino em escala de dezenas de milhares de fichados e atingidos, mortalidade colonial líbia e etíope ainda disputada por fontes incompletas, e aproximadamente oito mil judeus deportados da Itália, em sua maioria assassinados.  Julgada por esse conjunto, a tese do capítulo se sustenta se afirmar que o fascismo foi projeto revolucionário de regeneração nacional que buscou remodelar Estado, sociedade e consciências, realizou esse projeto de forma incompleta e negociada com monarquia, Igreja, elites econômicas e burocracias, e radicalizou-se em império, racismo e guerra até a catástrofe de 1943–1945. A memória do pós-guerra, entre Constituição antifascista, anistia de 1946, mito dos “italiani brava gente” denunciado por Del Boca e Labanca e museus da Resistência e da Shoah, explica por que o debate continua político: não se discute apenas o que o fascismo foi, mas quanto da Itália republicana nasceu contra ele e quanto herdou dele.',
    keyActors: [
      'Benito Mussolini (1883–1945)',
      'Giovanni Gentile (1875–1944)',
      'Giacomo Matteotti (1885–1924)',
      'Rei Vitor Emanuel III (1869–1947)',
      'Gabriele D’Annunzio (1863–1938)'
    ],
    historiansInvolved: [
      'Emilio Gentile',
      'Stanley G. Payne',
      'Roger Griffin',
      'Robert O. Paxton',
      'Zeev Sternhell'
    ],
    primarySources: [
      {
        title: 'A Doutrina do Fascismo (La Dottrina del Fascismo, 1932)',
        institution: 'Enciclopedia Italiana Treccani / Archivio Centrale dello Stato (Roma)',
        documentType: 'Manifesto Doutrinário Oficial',
        year: '1932',
        archiveReference: 'Archivio Centrale dello Stato - Carte Mussolini',
        transcriptionPt: 'O fascismo rejeita a concepção liberal da política segundo a qual o Estado é um simples árbitro dos interesses particulares. [...] Para o fascista, tudo está no Estado, e nada humano ou espiritual existe, e muito menos tem valor, fora do Estado. [...] O fascismo é a negação categórica e resoluta do socialismo e da democracia parlamentar.',
        abntCitation: 'MUSSOLINI, Benito; GENTILE, Giovanni. La dottrina del fascismo. Roma: Istituto della Enciclopedia Italiana, 1932.',
        chicagoCitation: 'Mussolini, Benito, and Giovanni Gentile. The Doctrine of Fascism. Rome: Treccani, 1932.',
        relatedHistorians: ['Emilio Gentile', 'Stanley G. Payne']
      },
      {
        title: 'Carta del Lavoro (21 de abril de 1927)',
        institution: 'Gazzetta Ufficiale del Regno d’Italia / Archivio di Stato',
        documentType: 'Decreto-Lei Corporativista Fundamental',
        year: '1927',
        archiveReference: 'Gazzetta Ufficiale n. 100, 30/04/1927',
        transcriptionPt: 'A Nação italiana é um organismo que tem fins, vida e meios de ação superiores aos dos indivíduos, isolados ou agrupados, que a compõem. [...] O trabalho, sob todas as suas formas organizativas e executivas, é um dever social. Só a este título é tutelado pelo Estado. [...] A greve e o locaute são terminantemente proibidos sob pena de prisão.',
        abntCitation: 'ITÁLIA. Gran Consiglio del Fascismo. Carta del Lavoro. Roma, 1927.',
        chicagoCitation: 'Fascist Grand Council. Labor Charter of 1927. Rome, 1927.',
        relatedHistorians: ['Stanley G. Payne', 'Robert O. Paxton']
      },
      {
              "title": "Documento 3: Programa dos Fasci Italiani di Combattimento — San Sepolcro (1919)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Documento fundacional aprovado na reunião de Milão de 23 de março de 1919 e publicado no *Popolo d’Italia*, reunindo demandas heterogêneas: sufrágio amplo, jornada de oito horas, participação operária, confisco parcial de lucros de guerra e política externa expansionista. Deve ser usado para mostrar o fascismo inicial como movimento de veteranos e interventistas, ainda sem doutrina fechada, e não como programa depois cumprido. A historiografia, de De Felice a Gentile, adverte contra ler 1919 a partir do regime de 1926. Originais e imprensa da época conservam-se em bibliotecas e no Archivio Centrale dello Stato.",
              "transcriptionOrig": "",
              "abntCitation": "Programa dos Fasci Italiani di Combattimento — San Sepolcro (1919)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 4: Discurso de Udine e discurso do Bivacco (1922)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Em Udine, em setembro de 1922, Mussolini sinalizou à monarquia e às elites que o fascismo poderia governar sem república; no discurso do Bivacco, em 16 de novembro, já chefe de governo, ameaçou transformar a Câmara em acampamento de manipulos se ela o obstruísse. Lidos em sequência, os dois textos documentam a dupla estratégia de negociação institucional e intimidação armada durante a Marcha sobre Roma. São fontes primárias de discursos, preservadas em atas parlamentares, imprensa e na *Opera omnia*, e devem ser citados como performance política, não como descrição neutra dos fatos.",
              "transcriptionOrig": "",
              "abntCitation": "Discurso de Udine e discurso do Bivacco (1922)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 5: Discurso de Mussolini à Câmara, 3 de janeiro de 1925",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Depois do assassinato de Matteotti e da secessão do Aventino, Mussolini assumiu publicamente a responsabilidade política pela violência fascista e anunciou o fim da fase de normalização. O discurso marca, na periodização consagrada por De Felice e Gentile, a passagem do governo autoritário à ditadura aberta, seguida das leis fascistíssimas. Deve ser usado como documento de ruptura e de autolegitimação, confrontando-o com atas da Câmara, imprensa antifascista e relatórios policiais. O texto consta dos atos parlamentares e das coletâneas oficiais de discursos do chefe de governo.",
              "transcriptionOrig": "",
              "abntCitation": "Discurso de Mussolini à Câmara, 3 de janeiro de 1925",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 6: Leis fascistíssimas (1925–1926)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Conjunto de normas que dissolveu partidos e sindicatos não fascistas, censurou a imprensa, ampliou os poderes do chefe de governo, restabeleceu a pena de morte para crimes contra o Estado, criou o Tribunal Especial e generalizou o *confino* administrativo. O capítulo deve tratá-las como arquitetura jurídica da ditadura, e não como episódios isolados: a repressão tornou-se burocrática e previsível sem deixar de ser violenta. Textos oficiais encontram-se na *Gazzetta Ufficiale* e na Normattiva; processos e fichas de confinados, no Archivio Centrale dello Stato.",
              "transcriptionOrig": "",
              "abntCitation": "Leis fascistíssimas (1925–1926)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 7: Carta del Lavoro (1927)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Publicada em 21 de abril de 1927 pelo Grande Conselho Fascista, a Carta enunciou os princípios do corporativismo: nação como unidade moral realizada no Estado, trabalho como dever social, sindicatos reconhecidos sob controle estatal e proibição prática da greve e do *lockout*. Deve ser lida como documento doutrinário e de propaganda social, confrontando promessas de proteção trabalhista com salários, contratos coletivos e repressão sindical. Seu texto foi incorporado ao Código Civil de 1942; originais e debates corporativos conservam-se em arquivos ministeriais e no Archivio Centrale dello Stato.",
              "transcriptionOrig": "",
              "abntCitation": "Carta del Lavoro (1927)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 8: Tratados de Latrão (1929)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Assinados em 11 de fevereiro de 1929 entre o Reino da Itália e a Santa Sé, compõem-se de tratado, concordata e convenção financeira: reconheceram a Cidade do Vaticano, encerraram a Questão Romana e regularam casamento, ensino religioso e Ação Católica. Para o capítulo, são o documento central da aliança negociada entre regime e Igreja, sem apagar conflitos posteriores. Kertzer e a historiografia vaticana divergem sobre quanto Pio XI cedeu ou obteve. Textos oficiais constam da *Gazzetta Ufficiale*, dos arquivos vaticanos e dos arquivos diplomáticos italianos.",
              "transcriptionOrig": "",
              "abntCitation": "Tratados de Latrão (1929)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 9: Juramento de fidelidade dos professores universitários (1931)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Decreto de 1931 exigiu que docentes universitários jurassem fidelidade ao regime; apenas uma pequena minoria recusou, perdendo a cátedra, entre eles figuras depois celebradas pela memória antifascista. O documento permite discutir consentimento, conformismo e custo da dissidência nas elites culturais, evitando tanto a tese da adesão unânime quanto a da resistência generalizada. Deve ser usado com listas nominais, processos administrativos e correspondências pessoais. A documentação conserva-se em arquivos universitários, no Ministério da Educação e no Archivio Centrale dello Stato, em Roma.",
              "transcriptionOrig": "",
              "abntCitation": "Juramento de fidelidade dos professores universitários (1931)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 10: Encíclica *Non abbiamo bisogno*, de Pio XI (1931)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Publicada em 29 de junho de 1931, após a dissolução de organizações juvenis católicas, a encíclica defendeu a Ação Católica e criticou a pretensão fascista de monopolizar a educação da juventude, sem romper com o regime nem condenar o fascismo em bloco. É fonte primária para os limites da aliança de Latrão: conflito por jurisdição sobre almas e jovens, não oposição democrática. O texto oficial está no site da Santa Sé e nos *Acta Apostolicae Sedis*; reações policiais e diplomáticas encontram-se em arquivos italianos e vaticanos.",
              "transcriptionOrig": "",
              "abntCitation": "Encíclica *Non abbiamo bisogno*, de Pio XI (1931)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 11: Doutrina do fascismo — voz “Fascismo” da *Enciclopedia Italiana* (1932)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Texto assinado por Mussolini, com a primeira parte atribuída a Giovanni Gentile, publicado no volume XIV da enciclopédia Treccani em 1932. Formula o Estado totalitário como síntese de todos os valores, a concepção espiritual e religiosa da política e a rejeição de liberalismo, democracia e socialismo. Deve ser usado como autorrepresentação doutrinária do regime já consolidado, não como descrição de sua prática nem como programa de 1919. A edição de referência é a própria voz Treccani, acessível on-line e em bibliotecas.",
              "transcriptionOrig": "",
              "abntCitation": "Doutrina do fascismo — voz “Fascismo” da *Enciclopedia Italiana* (1932)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 12: Manifesto da raça e leis raciais (1938)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): O manifesto pseudocientífico publicado em julho de 1938 e os decretos de setembro a novembro definiram juridicamente quem era judeu, excluíram judeus de escolas, universidades, profissões, serviço militar e casamentos mistos e revogaram cidadanias concedidas a judeus estrangeiros. São documentos centrais para mostrar que a perseguição foi política de Estado italiana, anterior à ocupação alemã, ainda que radicalizada pela aliança com Hitler. Sarfatti e Picciotto são referências de síntese. Textos oficiais estão na Normattiva e na *Gazzetta Ufficiale*; processos de discriminação, em arquivos ministeriais e municipais.",
              "transcriptionOrig": "",
              "abntCitation": "Manifesto da raça e leis raciais (1938)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 13: Censo especial dos judeus (1938)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Levantamento ordenado pelo Ministério do Interior em agosto de 1938 para identificar e contar os judeus residentes na Itália, com fichas individuais preenchidas por prefeituras e municípios. O CDEC mostrou que esse instrumento burocrático serviu depois para reconstruir famílias, perseguições e deportações, e que sua conservação é fragmentada. No capítulo, o censo deve ilustrar a passagem da propaganda antissemita à administração da exclusão. As fichas conservam-se dispersas em arquivos municipais, prefeituras e coleções do CDEC e do Memoriale della Shoah de Milão.",
              "transcriptionOrig": "",
              "abntCitation": "Censo especial dos judeus (1938)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 14: Pacto de Aço (1939)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Tratado de aliança assinado em Berlim em 22 de maio de 1939 por Galeazzo Ciano e Joachim von Ribbentrop, comprometendo Itália e Alemanha a apoio militar mútuo em caso de guerra. Documento-chave para a subordinação crescente da política externa fascista ao Eixo, deve ser lido com os diários de Ciano e a correspondência diplomática, que registram hesitações italianas diante da pressa alemã. Não explica sozinho a entrada na guerra em 1940, mas criou o vínculo que Mussolini invocou. Originais e cópias estão nos arquivos diplomáticos italiano e alemão.",
              "transcriptionOrig": "",
              "abntCitation": "Pacto de Aço (1939)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 15: Declaração de guerra à França e ao Reino Unido (1940)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Em 10 de junho de 1940, Mussolini anunciou da sacada do Palazzo Venezia a entrada da Itália na Segunda Guerra Mundial, quando a França já estava derrotada pela ofensiva alemã. O discurso é documento de oportunismo imperial e de cálculo errado sobre guerra breve, devendo ser confrontado com atas do Grande Conselho, relatórios militares e diários de Ciano. Bosworth e De Felice divergem sobre o peso de ideologia, prestígio e medo de ficar fora da partilha. O texto consta da imprensa oficial e das coletâneas de discursos.",
              "transcriptionOrig": "",
              "abntCitation": "Declaração de guerra à França e ao Reino Unido (1940)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 16: Ordem do dia Grandi e queda de Mussolini (1943)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Na noite de 24 para 25 de julho de 1943, o Grande Conselho do Fascismo aprovou a moção de Dino Grandi pedindo a restauração das prerrogativas da Coroa, do Parlamento e das instituições estatutárias. O documento precipitou a destituição e prisão de Mussolini por Vítor Emanuel III. Deve ser usado para mostrar que o regime caiu por fratura interna das elites e derrota militar, não por insurreição popular, sem apagar a pressão dos bombardeios e das greves. Atas e memórias dos protagonistas conservam-se em arquivos de Estado e fundações privadas.",
              "transcriptionOrig": "",
              "abntCitation": "Ordem do dia Grandi e queda de Mussolini (1943)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 17: Armistício de Cassibile e anúncio de 8 de setembro (1943)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Assinado em segredo em 3 de setembro de 1943 e anunciado em 8 de setembro pelo governo Badoglio, o armistício encerrou a guerra italiana ao lado do Eixo sem preparar defesa contra a ocupação alemã. O documento e sua comunicação desastrosa explicam a dissolução do exército, a captura de centenas de milhares de internados militares e o início da guerra civil. Deve ser lido com ordens militares, memórias e documentação aliada. Textos oficiais encontram-se em arquivos diplomáticos e militares italianos, britânicos e norte-americanos.",
              "transcriptionOrig": "",
              "abntCitation": "Armistício de Cassibile e anúncio de 8 de setembro (1943)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 18: Carta de Verona da República Social Italiana (1943)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Programa aprovado no congresso do Partido Fascista Republicano em Verona, em novembro de 1943, prometendo socialização da economia, república e punição dos traidores de julho, ao mesmo tempo em que definia os judeus como estrangeiros inimigos. É documento central da radicalização de Salò sob ocupação alemã: retórica social e anticapitalista combinada a violência antipartigiana e perseguição racial. Deve ser confrontado com decretos da RSI, relatórios alemães e imprensa de Salò. Conserva-se em arquivos de Estado, coleções da Resistência e bibliotecas de história contemporânea.",
              "transcriptionOrig": "",
              "abntCitation": "Carta de Verona da República Social Italiana (1943)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 19: Anistia de 22 de junho de 1946",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Decreto presidencial promovido por Palmiro Togliatti, ministro da Justiça, que anistiou grande parte dos crimes políticos e comuns do período de guerra, incluindo muitos delitos fascistas e de colaboração, com exclusões debatidas. É documento-chave para explicar a transição negociada, a impunidade de quadros do regime e a memória dividida da República. Deve ser usado sem reduzi-lo a traição ou a gesto de pacificação: historiadores o ligam à unidade nacional, ao medo de guerra civil e à estratégia comunista. Texto oficial na Normattiva e na *Gazzetta Ufficiale*.",
              "transcriptionOrig": "",
              "abntCitation": "Anistia de 22 de junho de 1946",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 20: Constituição da República Italiana (1947)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Aprovada pela Assembleia Constituinte e promulgada em 27 de dezembro de 1947, entrou em vigor em 1º de janeiro de 1948, fundando a República sobre trabalho, direitos invioláveis, igualdade e repúdio à guerra, com disposição transitória que proibiu a reorganização do partido fascista. Para o capítulo, é o documento de fechamento institucional do antifascismo constituinte, sem apagar continuidades administrativas e judiciárias. Deve ser lida com atas da Constituinte e debates sobre Latrão incorporados ao artigo sétimo. Texto oficial na Normattiva e no arquivo da Câmara.",
              "transcriptionOrig": "",
              "abntCitation": "Constituição da República Italiana (1947)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 21: Antonio Gramsci, *Cadernos do cárcere* (1929–1935)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Os 33 cadernos escritos na prisão, depois da condenação pelo Tribunal Especial, desenvolveram conceitos como hegemonia, bloco histórico, revolução passiva e cesarismo para interpretar fascismo, Risorgimento e cultura italiana. Não são diário nem programa imediato: são laboratório teórico sob censura carcerária, editado postumamente a partir de 1948. Devem ser citados pela edição crítica e usados como interpretação antifascista de longa duração, não como profecia do pós-guerra. Manuscritos e cartas relacionam-se à Fondazione Gramsci e ao depósito no Archivio Centrale dello Stato.",
              "transcriptionOrig": "",
              "abntCitation": "Antonio Gramsci, *Cadernos do cárcere* (1929–1935)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 22: Carlo Rosselli, *Socialismo liberale* e escritos de Giustizia e Libertà (1930–1937)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Publicado em 1930 e desenvolvido no exílio parisiense, o livro propôs superar marxismo ortodoxo e liberalismo abstrato, ligando liberdade política e justiça social contra o fascismo. Com os escritos de Giustizia e Libertà e a intervenção na Guerra Civil Espanhola, Rosselli representa o antifascismo liberal-socialista e europeísta, assassinado com o irmão Nello por sicários ligados à extrema direita francesa em 1937. Cartas e manuscritos conservam-se no Archivio Rosselli, hoje no Archivio di Stato di Firenze, e em fundos do Istituto Storico Toscano della Resistenza.",
              "transcriptionOrig": "",
              "abntCitation": "Carlo Rosselli, *Socialismo liberale* e escritos de Giustizia e Libertà (1930–1937)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 23: Piero Gobetti, *La rivoluzione liberale* (1924)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Livro e revista de Gobetti que interpretaram o fascismo como autobiografia da nação: revelação de vícios antigos da Itália liberal, da ausência de revolução burguesa e da fraqueza das elites. Escrito antes da ditadura plena e seguido de agressões fascistas e morte no exílio parisiense em 1926, é documento do antifascismo liberal intransigente. Deve ser usado para mostrar diagnósticos estruturais precoces, sem transformá-lo em consenso posterior. Edições, correspondência e papéis pessoais relacionam-se sobretudo ao Centro Studi Piero Gobetti, em Turim, sua cidade natal.",
              "transcriptionOrig": "",
              "abntCitation": "Piero Gobetti, *La rivoluzione liberale* (1924)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 24: Discurso de Giacomo Matteotti à Câmara, 30 de maio de 1924",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Matteotti contestou a validade das eleições de abril de 1924, denunciando milícia de partido, violência contra candidatos e eleitores e impossibilidade de campanha livre das oposições. Dias depois foi sequestrado e assassinado por squadristi. O discurso, com interrupções registradas nas atas, é fonte primária sobre a crise do parlamentarismo sob violência fascista e sobre o que já era público antes do crime. Deve ser citado pelas atas oficiais da Câmara, complementadas pela transcrição do Centro Gobetti e pela documentação dos processos Matteotti.",
              "transcriptionOrig": "",
              "abntCitation": "Discurso de Giacomo Matteotti à Câmara, 30 de maio de 1924",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 25: Relatórios e ordens sobre a guerra da Etiópia e o uso de gases (1935–1936)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Telegramas, ordens operacionais e relatórios de comandantes como Badoglio e Graziani documentam bombardeios, uso de iperite e repressão após a conquista de Addis Abeba, incluindo o massacre de Debra Libanos em 1937. Del Boca e Labanca mostraram que a documentação militar italiana desmente a memória dos italianos como colonialistas humanos. Devem ser usados com crítica de fonte: eufemismos administrativos escondem violência contra civis etíopes. Conservam-se sobretudo no Archivio dell’Ufficio Storico dello Stato Maggiore dell’Esercito e no Archivio Centrale dello Stato.",
              "transcriptionOrig": "",
              "abntCitation": "Relatórios e ordens sobre a guerra da Etiópia e o uso de gases (1935–1936)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 26: Sentenças do Tribunal Especial e documentos dos campos da Cirenaica (1930–1933)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): As sentenças contra resistentes líbios e os relatórios da reconquista da Cirenaica sob Graziani documentam deportação forçada de populações beduínas para campos de internamento, fome, doenças e execuções, inclusive a de Omar al-Mukhtar em 1931. Bassani e Cantoni indicam o potencial das sentenças conservadas no Archivio Centrale dello Stato para estudar repressão colonial e fragmentação étnica. Os números de mortos devem ser dados em faixa e com método, pois censos coloniais são incompletos. Fontes líbias e memória oral devem acompanhar os arquivos italianos.",
              "transcriptionOrig": "",
              "abntCitation": "Sentenças do Tribunal Especial e documentos dos campos da Cirenaica (1930–1933)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 27: Manifesto dos intelectuais antifascistas, de Benedetto Croce (1925)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Publicado em 1º de maio de 1925 em resposta ao manifesto dos intelectuais fascistas redigido por Giovanni Gentile, o texto de Croce defendeu cultura livre contra a subordinação ao regime e reuniu assinaturas de intelectuais liberais e democráticos. É documento da batalha cultural que precedeu a ditadura plena e dos limites de uma oposição sobretudo moral e elitista. Deve ser lido em par com o manifesto gentiliano, mostrando disputa pela nação e pela tradição italiana. Originais e assinaturas constam da imprensa da época e de arquivos crocianos.",
              "transcriptionOrig": "",
              "abntCitation": "Manifesto dos intelectuais antifascistas, de Benedetto Croce (1925)",
              "chicagoCitation": "",
              "relatedHistorians": []
      }
    ],
    historicalImpact: 'Serviu de modelo pioneiro para movimentos autoritários em todo o mundo na década de 1930, demonstrando o perigo da subversão democrática a partir da ocupação das instituições pelo terror paramilitar.',
    quote: {
      text: 'O fascismo não foi uma mera reação; foi a primeira experiência contemporânea de sacralização integral da política em um Estado totalitário.',
      author: 'Emilio Gentile',
      context: 'A Sacralização da Política na Itália Fascista (1996)'
    }
  },

  // =========================================================================
  // TÓPICO 108 (CAPÍTULO 08)
  // =========================================================================
  {
    id: 108,
    categoryNumber: '08',
    title: 'Nazismo Alemão: Racialismo Biológico, Antissemitismo e a Ditadura Totalitária de Hitler',
    category: 'Totalitarismo Racial e Genocídio Industrial',
    period: 'todos',
    periodLabel: '1920 – 1945',
    tagline: 'O colapso de Weimar, o mito do Lebensraum, o terror da SS e a Solução Final planejada como obrigação redentora.',
    summary: 'A anatomia do Nacional-Socialismo (Nazismo) na Alemanha: as raízes völkisch do pangermanismo, o impacto devastador do Tratado de Versalhes e da Grande Depressão de 1929 na ruína da República de Weimar, a ideologia exposta em Mein Kampf, a conquista legal do poder em 1933, a coordenação (Gleichschaltung) de toda a sociedade, o aparato de terror da SS/Gestapo e a execução industrial do Holocausto.',
    mainSubjects: [
      'A ideologia biológica de raça e sangue: o arianismo e o antissemitismo redentor',
      'O colapso da República de Weimar e a cumplicidade das elites conservadoras em 1933',
      'O incêndio do Reichstag, a Lei de Concessão de Plenos Poderes e o Estado Policial',
      'A doutrina do Lebensraum (Espaço Vital) e o plano de subjugação do Leste Europeu',
      'O Holocausto (Shoah): a conferência de Wannsee e a maquinaria de extermínio'
    ],
    historicalContext: 'A capitulação alemã em 1918 e a lenda punhalada pelas costas (Dolchstoßlegende) alimentaram um ódio profundo contra a república parlamentar. Quando a crise de Wall Street de 1929 arremessou 6 milhões de alemães ao desemprego, Adolf Hitler canalizou a revolta coletiva prometendo a ressurreição nacional e a aniquilação dos "inimigos da raça".',
    academicConsensus: 'A pesquisa documental dos arquivos alemães (Ian Kershaw, Richard J. Evans, Saul Friedländer) comprovou que o nazismo operava como uma autoridade carismática extrema, na qual o Estado tradicional se fragmentou em feudos burocráticos concorrentes que radicalizavam continuamente suas ações para "trabalhar em direção ao Führer", tendo no assassinato em massa dos judeus o objetivo escatológico supremo. Expansão do capítulo: Igrejas e Pio XII, mulheres e gênero, vítimas por grupo com faixa/método/fonte, colaboração e empresas, memória pós-1945 e negacionismo, com citações ABNT encaixadas e links verificados dos documentos.',
    keyActors: [
      'Adolf Hitler (1889–1945)',
      'Heinrich Himmler (1900–1945)',
      'Joseph Goebbels (1897–1945)',
      'Hermann Göring (1893–1946)',
      'Reinhard Heydrich (1904–1942)'
    ],
    historiansInvolved: [
      'Ian Kershaw',
      'Richard J. Evans',
      'Saul Friedländer',
      'George L. Mosse',
      'Michael Mann'
    ],
    primarySources: [
      {
        title: 'Programa de 25 Pontos do Partido Nacional-Socialista dos Trabalhadores Alemães (NSDAP, 1920)',
        institution: 'Bundesarchiv Berlim-Lichterfelde / GHDI',
        documentType: 'Programa Partidário Oficial',
        year: '1920',
        archiveReference: 'Bundesarchiv NS 26/50 / GHDI Doc #1920-NSDAP-25',
        transcriptionPt: 'Ponto 4: Só pode ser cidadão quem for membro da raça alemã. Só pode ser membro da raça quem tiver sangue alemão, sem consideração de confissão religiosa. Nenhum judeu pode, portanto, ser membro da raça. Ponto 7: Exigimos terra e solo (colônias) para alimentar o nosso povo e assentar o nosso excesso de população.',
        abntCitation: 'NSDAP. Das Programm der Nationalsozialistischen Deutschen Arbeiterpartei. Munique: Franz Eher Nachfolger, 1920.',
        chicagoCitation: 'NSDAP. The 25-Point Program of the Nazi Party. Munich, 1920.',
        relatedHistorians: ['Richard J. Evans', 'Ian Kershaw']
      },
      {
        title: 'Ata Secreta da Conferência de Wannsee sobre a Solução Final (20 de janeiro de 1942)',
        institution: 'Politisches Archiv des Auswärtigen Amts / Haus der Wannsee-Konferenz',
        documentType: 'Ata de Protocolo Secreto Governamental',
        year: '1942',
        archiveReference: 'PA AA Inland II g 177',
        transcriptionPt: 'No curso da solução final, os judeus devem ser conduzidos para o leste sob a devida supervisão e empregados no trabalho. [...] No decorrer dessa execução, a grande maioria dos judeus sem dúvida perecerá por eliminação natural. O restante final que eventualmente sobrar terá de ser tratado em conformidade, pois representa o gérmen biológico de uma nova ressurreição judaica.',
        abntCitation: 'ALEMANHA. Chef der Sicherheitspolizei und des SD. Protokoll der Wannsee-Konferenz. Berlim, 1942.',
        chicagoCitation: 'Reich Security Main Office. Wannsee Protocol. Berlin, 1942.',
        relatedHistorians: ['Saul Friedländer', 'Richard J. Evans']
      },
      {
              "title": "Documento 3: Mein Kampf (1925–1926)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Escrito entre 1924 e 1926, em grande parte durante a prisão de Hitler em Landsberg após o Putsch de novembro de 1923, Mein Kampf é o texto programático central do nacional-socialismo: autobiografia estilizada, história inicial da NSDAP e programa político, no qual antissemitismo, anticomunismo, Führerprinzip e Lebensraum aparecem articulados como visão de mundo. A edição crítica do Institut für Zeitgeschichte, dirigida por Christian Hartmann e publicada em janeiro de 2016, logo após a expiração dos direitos autorais, desconstrói o texto com mais de 3.500 anotações e compara suas teses com a prática do regime após 1933, razão pela qual deve ser a referência de citação, e não as edições propag",
              "transcriptionOrig": "",
              "abntCitation": "Mein Kampf (1925–1926)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 4: Declaração Teológica de Barmen (1934)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Adotada pelo Sínodo Confessante de Barmen, em maio de 1934, com redação principal de Karl Barth e Hans Asmussen, a declaração rejeitou as pretensões dos Cristãos Alemães de “arianizar” a Igreja, expulsar cristãos de origem judaica do ministério e adotar o Führerprinzip no governo eclesiástico. Suas seis teses confessam Jesus Cristo como única Palavra de Deus e negam que eventos, poderes ou figuras históricas possam ser fonte de revelação, bem como que o Estado possa tornar-se a ordem total da vida humana. É documento primário da resistência teológica protestante, mas também de seus limites: defendia a autonomia e a confissão da Igreja, sem condenar frontalmente a perseguição aos judeus enqua",
              "transcriptionOrig": "",
              "abntCitation": "Declaração Teológica de Barmen (1934)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 5: Leis de Nuremberg (1935)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Promulgadas em 15 de setembro de 1935, durante o congresso da NSDAP em Nuremberg, a Lei de Cidadania do Reich e a Lei para a Proteção do Sangue e da Honra Alemães retiraram dos judeus a cidadania plena, reduzindo-os a “súditos do Estado”, e proibiram casamento e relações sexuais entre judeus e pessoas de “sangue alemão ou afim”. A definição de quem era judeu foi deslocada da religião para a ascendência, formalizada nos decretos complementares pela contagem de avós “racialmente judeus”. As leis coroaram a segregação jurídica iniciada em 1933 e serviram, anos depois, de base normativa invocada no próprio Protocolo de Wannsee para delimitar as vítimas da “Solução Final” (HILBERG, 2016). Link co",
              "transcriptionOrig": "",
              "abntCitation": "Leis de Nuremberg (1935)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 6: Legislação antissemita do Reich, dos Länder e dos municípios (1933–1939)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Mais do que um ato único, a exclusão dos judeus alemães foi obra cumulativa de centenas de leis, decretos, diretrizes e regulamentos — mais de 400 apenas até 1939, segundo o USHMM, e cerca de 2.000 no cômputo mais amplo do Deutsches Historisches Museum — emitidos pelo Reich, pelos estados e por municípios, muitas vezes por iniciativa própria de autoridades locais. A sequência vai do “parágrafo ariano” da Lei do Funcionalismo, de 7 de abril de 1933, às cotas escolares, à expulsão das profissões médicas e jurídicas, ao registro e confisco de bens, aos nomes compulsórios “Israel” e “Sara”, ao passaporte com “J” e, após a Kristallnacht, ao fechamento das empresas judaicas e à expulsão das escola",
              "transcriptionOrig": "",
              "abntCitation": "Legislação antissemita do Reich, dos Länder e dos municípios (1933–1939)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 7: Encíclica Mit brennender Sorge (1937)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Datada de 14 de março de 1937 e lida nas igrejas católicas alemãs no Domingo de Ramos, 21 de março, a encíclica de Pio XI denunciou a violação sistemática da Concordata de 1933 pelo regime, a campanha contra as escolas confessionais e a hostilidade contra Cristo e a Igreja. Seu núcleo teológico-político condena quem “exalta raça, ou povo, ou Estado” e diviniza esses valores em nível idolátrico, bem como a ideia de um “Deus nacional” confinado às fronteiras de um povo ou raça, defendendo ainda o Antigo Testamento contra a pretensão de bani-lo da Igreja e da escola. É o protesto público mais solene do Vaticano contra o nazismo antes da guerra, embora formulado sobretudo em defesa dos direitos ",
              "transcriptionOrig": "",
              "abntCitation": "Encíclica Mit brennender Sorge (1937)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 8: Diário de Alfred Jodl (1937–1939)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Os excertos do diário manuscrito do general Alfred Jodl, chefe do Estado-Maior de Operações da Wehrmacht, apresentados em Nuremberg como documento 1780-PS, registram por dentro a preparação militar e diplomática da expansão: Anschluss da Áustria, Caso Verde contra a Tchecoslováquia, crise dos Sudetos e Munique. Por serem anotações contemporâneas de um alto oficial, e não memórias posteriores, têm valor probatório especial sobre a intenção agressiva da liderança alemã e a cumplicidade do comando militar, desmentindo a tese pós-guerra de uma Wehrmacht alheia aos planos de Hitler. A limitação é a seleção: o que se lê em Avalon são excertos traduzidos escolhidos pela acusação (EVANS, 2011). Link",
              "transcriptionOrig": "",
              "abntCitation": "Diário de Alfred Jodl (1937–1939)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 9: Acordo de Munique (1938)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Assinado na madrugada de 29 para 30 de setembro de 1938 por Alemanha, Reino Unido, França e Itália, sem participação da Tchecoslováquia, o acordo determinou a cessão dos Sudetos ao Reich em nome do apaziguamento. O texto primário mostra a linguagem jurídica da transferência territorial e das garantias prometidas ao Estado tchecoslovaco remanescente, garantias que Hitler violaria em março de 1939 ao ocupar Praga e criar o Protetorado da Boêmia e Morávia. Munique é documento-chave tanto da política de appeasement quanto da estratégia hitleriana de expansão por etapas, combinando ameaça de guerra, propaganda sobre os alemães étnicos e divisão das democracias ocidentais (KERSHAW, 2010). Link cor",
              "transcriptionOrig": "",
              "abntCitation": "Acordo de Munique (1938)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 10: Pacto Germano-Soviético de Não Agressão (1939)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Assinado em Moscou em 23 de agosto de 1939 por Ribbentrop e Molotov, o pacto público comprometia Alemanha e URSS a não se agredirem e a não apoiarem terceiros agressores, com vigência de dez anos. Para Hitler, neutralizava o risco de guerra em duas frentes e liberava o ataque à Polônia; para Stálin, adiava o confronto com a Alemanha e abria caminho a ganhos territoriais. O texto público, porém, só se compreende junto ao protocolo secreto que o acompanhava, revelado no pós-guerra e negado pela URSS até 1989. A leitura conjunta dos dois documentos é indispensável para não reproduzir nem a versão nazista nem a versão soviética oficial do acordo (EVANS, 2011). Link correspondente: item 23, Treat",
              "transcriptionOrig": "",
              "abntCitation": "Pacto Germano-Soviético de Não Agressão (1939)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 11: Protocolo Secreto Adicional ao Pacto Germano-Soviético (1939)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): O protocolo secreto de 23 de agosto de 1939 delimitou esferas de influência no Leste europeu: Finlândia, Estônia e Letônia para a URSS; Lituânia inicialmente para a Alemanha; partilha da Polônia aproximadamente pela linha Narew–Vístula–San; e desinteresse alemão pela Bessarábia. É a prova documental da cumplicidade inicial dos dois regimes na destruição da Polônia e na anexação dos Estados bálticos, e de que a guerra iniciada em 1.º de setembro de 1939 nasceu de um acordo de partilha, não apenas de uma agressão unilateral. Sua autenticidade, confirmada pela cópia alemã capturada e, décadas depois, pelo original soviético, encerrou uma das grandes disputas documentais da Guerra Fria (EVANS, 2",
              "transcriptionOrig": "",
              "abntCitation": "Protocolo Secreto Adicional ao Pacto Germano-Soviético (1939)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 12: Cartaz semanal da NSDAP com a “profecia” de Hitler (1939/1941)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): O Wochenspruch der NSDAP de 7–13 de setembro de 1941 estampava, para exibição pública, a frase do discurso de Hitler de 30 de janeiro de 1939: se a “finança judaica internacional” provocasse nova guerra mundial, o resultado seria “a destruição da raça judaica na Europa”. O cartaz documenta como a ameaça de extermínio era repetida como propaganda oficial justamente quando começavam os assassinatos em massa no Leste e a deportação dos judeus do Reich, funcionando simultaneamente como intimidação, legitimação retrospectiva e sinal para os executores. A historiografia debate o estatuto da “profecia” — programa, ameaça condicional ou fórmula de radicalização —, mas não sua centralidade na linguag",
              "transcriptionOrig": "",
              "abntCitation": "Cartaz semanal da NSDAP com a “profecia” de Hitler (1939/1941)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 13: Artigo de Joseph Goebbels, “Os judeus são culpados!” (1941)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Publicado em 16 de novembro de 1941, semanas após a imposição da estrela amarela e o início das deportações do Reich, o artigo de Goebbels apresenta a marcação e a expulsão dos judeus como medida de segurança de guerra e reativa a “profecia” de 1939, agora em vias de cumprimento. É fonte primária da propaganda que preparava a opinião pública alemã para o desaparecimento dos vizinhos judeus, culpando as vítimas pela guerra e pelo próprio destino. Lido ao lado dos diários de Goebbels e dos relatórios dos Einsatzgruppen, mostra a sincronia entre discurso público, conhecimento da liderança e assassinato em curso no Leste (LONGERICH, 2010). Link correspondente: item 17, Goebbels on the Jews (1941",
              "transcriptionOrig": "",
              "abntCitation": "Artigo de Joseph Goebbels, “Os judeus são culpados!” (1941)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 14: Decreto Noite e Névoa (1941)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): As diretrizes secretas de 7 de dezembro de 1941, documento L-90 de Nuremberg, ordenaram que resistentes e opositores nos territórios ocupados do Oeste, quando não executados de imediato, fossem transferidos secretamente para a Alemanha, sem que familiares ou autoridades soubessem de seu destino, com pena de morte como princípio. O desaparecimento forçado era a própria punição, destinado a aterrorizar pela incerteza. O decreto documenta a juridicização do terror pela Wehrmacht e pela justiça militar, e seu nome, Nacht und Nebel, tornou-se categoria histórica e jurídica do crime de desaparecimento de pessoas (EVANS, 2011). Link correspondente: item 25, Night and Fog Decree — Avalon Project/Yal",
              "transcriptionOrig": "",
              "abntCitation": "Decreto Noite e Névoa (1941)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 15: Protocolo da Conferência de Wannsee (1942)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Redigido por Adolf Eichmann a partir da reunião de 20 de janeiro de 1942, presidida por Reinhard Heydrich, o protocolo registra a coordenação interministerial da “Solução Final”: cerca de 11 milhões de judeus arrolados país a país, incluindo Estados neutros e não ocupados; “evacuação para o Leste”, colunas de trabalho, “redução natural” e “tratamento adequado” do restante; e discussão detalhada de Mischlinge e casamentos mistos com base nas Leis de Nuremberg. Wannsee não foi o momento da decisão de exterminar — assassinatos em massa já ocorriam desde 1941 —, mas a ata prova a intenção genocida em escala europeia, a linguagem eufemística da burocracia e o envolvimento de todo o aparelho de Es",
              "transcriptionOrig": "",
              "abntCitation": "Protocolo da Conferência de Wannsee (1942)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 16: Relatórios operacionais dos Einsatzgruppen (1941–1942)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Os Ereignismeldungen e relatórios operacionais dos Einsatzgruppen e comandos subordinados, lidos em juízo no Caso IX de Nuremberg, registram com frieza burocrática fuzilamentos de judeus, Roma, comunistas, partisans e pacientes psiquiátricos, com números por localidade e justificativas como “perigo de epidemia”, “desobediência” ou falta de alimentos — condições criadas pelos próprios ocupantes. A transcrição da sessão de 8 de abril de 1947 mostra o método: registro dos judeus por conselhos de anciãos sob pretexto de reassentamento, entrega de roupas e valores, transporte à mata e fuzilamento, incluindo o caso de Kiev, onde mais de 30.000 judeus compareceram crendo no reassentamento. São a pr",
              "transcriptionOrig": "",
              "abntCitation": "Relatórios operacionais dos Einsatzgruppen (1941–1942)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 17: Discurso da “guerra total” de Joseph Goebbels (1943)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Pronunciado no Sportpalast de Berlim em 18 de fevereiro de 1943, após a derrota de Stalingrado, o discurso convocou a mobilização total da sociedade alemã e encenou o consentimento da plateia por perguntas retóricas respondidas em coro. A versão impressa, traduzida pelo German Propaganda Archive, difere da versão oral em ponto decisivo: falando, Goebbels começou a mencionar o extermínio dos judeus e corrigiu-se, episódio que documenta tanto o conhecimento público insinuado do crime quanto o cuidado em manter o eufemismo oficial. É fonte clássica para estudar propaganda, encenação do consenso e radicalização na fase defensiva da guerra (BYTWERK, [s.d.]; EVANS, 2011). Link correspondente: item",
              "transcriptionOrig": "",
              "abntCitation": "Discurso da “guerra total” de Joseph Goebbels (1943)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 18: Artigo de Joseph Goebbels, “A guerra e os judeus” (1943)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Publicado em 9 de maio de 1943, o artigo reafirma que a guerra é, em sua essência, uma guerra contra os judeus, e que sua eliminação é condição da vitória alemã, em linguagem que já não esconde o caráter exterminador do objetivo. A página do German Propaganda Archive o aproxima da entrada do diário de Goebbels de 8 de maio de 1943, permitindo confrontar propaganda pública e registro privado do ministro. O texto documenta a fase em que, com a maré militar virando, o regime amarrava o destino da Alemanha ao crime cometido, argumento de cumplicidade destinado a impedir qualquer saída negociada (LONGERICH, 2010). Link correspondente: item 18, The War and the Jews — German Propaganda Archive/Calv",
              "transcriptionOrig": "",
              "abntCitation": "Artigo de Joseph Goebbels, “A guerra e os judeus” (1943)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 19: Relatório Stroop sobre a destruição do gueto de Varsóvia (1943)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): O relatório do SS-Brigadeführer Jürgen Stroop, documento 1061-PS, intitulado “O gueto de Varsóvia não existe mais”, descreve a liquidação do gueto entre abril e maio de 1943, após o levante judaico iniciado em 19 de abril, com efetivos empregados, quarteirões incendiados, judeus capturados, mortos e deportados para Treblinka. Redigido como prestação de contas triunfal a Himmler, o documento prova simultaneamente o crime e a resistência armada judaica, que Stroop reconhece ao relatar semanas de combate contra um inimigo quase desarmado. O álbum fotográfico que acompanhava o original, ausente na tradução de Avalon, é parte inseparável da fonte (HILBERG, 2016). Link correspondente: item 24, The",
              "transcriptionOrig": "",
              "abntCitation": "Relatório Stroop sobre a destruição do gueto de Varsóvia (1943)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 20: Documentação das câmaras de gás de Auschwitz (1941–1944)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): A página oficial do Memorial e Museu Auschwitz-Birkenau sintetiza a documentação sobre o primeiro assassinato com Zyklon B, em 3 de setembro de 1941, contra prisioneiros de guerra soviéticos e doentes poloneses, a adaptação dos Bunkers I e II em 1942 e a entrada em operação dos quatro grandes crematórios-câmaras de gás de Birkenau entre março e junho de 1943, com capacidade de incineração calculada pela Zentralbauleitung em 4.416 corpos por dia. Embora seja síntese museológica, e não o documento primário, ela aponta as séries documentais que a sustentam — arquivos da construção SS, certificados de compra de Zyklon B, relatórios do Sonderkommando — e deve ser citada como referência oficial do",
              "transcriptionOrig": "",
              "abntCitation": "Documentação das câmaras de gás de Auschwitz (1941–1944)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 21: Registros de deportação e mortalidade de Auschwitz (1940–1945)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): A página de topografia do Memorial apresenta os números consolidados da pesquisa do museu: pelo menos 1,3 milhão de deportados, pelo menos 1,1 milhão de mortos, cerca de 900.000 judeus assassinados sem registro, aproximadamente 400.000 prisioneiros registrados, além de poloneses, Roma e Sinti, prisioneiros soviéticos e outros grupos, com tabela de transportes judeus por país de origem. Esses números derivam do confronto entre listas de transporte, listas de registro, documentos SS e censos, método que a página sobre as fontes explicita. São a referência contra tanto o inflacionamento quanto a minimização negacionista, e mostram Auschwitz como centro europeu de extermínio, não apenas campo po",
              "transcriptionOrig": "",
              "abntCitation": "Registros de deportação e mortalidade de Auschwitz (1940–1945)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 22: Manuscritos do Sonderkommando e demais fontes contemporâneas de Auschwitz (1944–1945)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): A página “Lack of sources” do Memorial inventaria as fontes produzidas durante o funcionamento do campo: manuscritos de prisioneiros do Sonderkommando enterrados junto aos crematórios de Birkenau, mensagens da resistência contrabandeadas, correspondência ilegal, relatórios de fugitivos, listas de transporte e de registro, radiogramas SS decifrados em Bletchley Park, arquivos da Zentralbauleitung e da administração, fotografias da resistência e da SS, fotos aéreas aliadas de 1944 e as próprias ruínas. O conjunto refuta a alegação negacionista de ausência de fontes e ensina o método: nenhuma fonte isolada é tomada como verdade, todas são confrontadas entre si e com a sequência causal dos fatos",
              "transcriptionOrig": "",
              "abntCitation": "Manuscritos do Sonderkommando e demais fontes contemporâneas de Auschwitz (1944–1945)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 23: Abertura do Tribunal Militar Internacional e leitura da acusação (1945)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): A transcrição do primeiro dia do julgamento de Nuremberg, 20 de novembro de 1945, registra a constituição do Tribunal Militar Internacional e a leitura da acusação contra os principais criminosos de guerra: conspiração, crimes contra a paz, crimes de guerra e crimes contra a humanidade. É documento fundador do direito penal internacional e, ao mesmo tempo, fonte histórica primária sobre como os Aliados enquadraram juridicamente o regime nazista. Sua leitura exige crítica: o tribunal era dos vencedores, a URSS julgava crimes que também cometera e o Holocausto ainda não ocupava o centro conceitual que teria depois, mas o acervo probatório reunido permanece base insubstituível da pesquisa (EVAN",
              "transcriptionOrig": "",
              "abntCitation": "Abertura do Tribunal Militar Internacional e leitura da acusação (1945)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 24: Acervo dos julgamentos de Nuremberg no National Archives (1945–1949)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): O inventário do RG 238 no National Archives descreve os registros em microfilme do Tribunal Militar Internacional e dos tribunais militares americanos subsequentes: provas da acusação, diário de Jodl, livros da morte de Mauthausen, diário de Hans Frank, registros de entrada de Dachau, diário de Goebbels de 1942–1943, interrogatórios e os doze casos, do Caso Médico ao Caso do Alto Comando, passando pelo Caso IX, Einsatzgruppen, e pelo Caso IV, Pohl/SS. Como guia de acervo, o documento orienta onde está a prova primária e evita que o capítulo dependa apenas de sínteses; sua limitação é exigir consulta aos microfilmes e digitalizações, nem tudo estando em texto aberto na página. Link correspond",
              "transcriptionOrig": "",
              "abntCitation": "Acervo dos julgamentos de Nuremberg no National Archives (1945–1949)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 25: Coleção dos julgamentos de Nuremberg da Harvard Law School (1945–1949)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): O guia da Harvard Law School Library apresenta uma das coleções mais completas do mundo sobre Nuremberg, com mais de um milhão de páginas: transcrições, peças da acusação e da defesa, documentos apresentados como prova, documentos-fonte dos quais as provas foram selecionadas e fotografias, reunidos a partir de doações de participantes como Francis Biddle. Com a digitalização de todos os julgamentos no Nuremberg Trials Project, indicada como concluída até novembro de 2025, a coleção permite verificar qualquer citação dos processos na imagem da página original. É a contraparte documental do índice de Avalon e deve ser usada para conferir transcrições e traduções (BROWNING, 2004). Link correspo",
              "transcriptionOrig": "",
              "abntCitation": "Coleção dos julgamentos de Nuremberg da Harvard Law School (1945–1949)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 26: Edição de fontes Die Verfolgung und Ermordung der europäischen Juden / guia do Bundesarchiv (1933–1945)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): O PDF público do Bundesarchiv, compilado por Sabine Dumschat, guia o pesquisador pelos fundos federais sobre a perseguição dos judeus, pelo sistema INVENIO, pelo Gedenkbuch das vítimas e pela edição em 16 volumes Die Verfolgung und Ermordung der europäischen Juden durch das nationalsozialistische Deutschland 1933–1945, publicada pelo IfZ e pelo Bundesarchiv entre 2005 e 2021, cuja versão inglesa disponibiliza 5.500 documentos online. Trata-se da maior edição científica de fontes sobre o Holocausto, com documentos de perpetradores, vítimas e observadores de toda a Europa. O guia também adverte que dados pessoais nem sempre podem estar online por razões jurídicas, limitação a declarar ao citar",
              "transcriptionOrig": "",
              "abntCitation": "Edição de fontes Die Verfolgung und Ermordung der europäischen Juden / guia do Bundesarchiv (1933–1945)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 27: Origens do totalitarismo, de Hannah Arendt (1951)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Publicado em 1951, Origens do totalitarismo interpreta o nazismo — e, em paralelo, o bolchevismo stalinista — a partir da cristalização de elementos como antissemitismo moderno, imperialismo, declínio do Estado-nação e aliança entre capital e ralé, culminando na pretensão de dominação total e no campo de concentração como instituição central. O ensaio da Library of Congress, detentora dos Hannah Arendt Papers, expõe esse argumento com trechos de manuscritos e adverte que, para Arendt, os “elementos” não são causas mecânicas do regime. A obra é referência teórica incontornável, mas deve ser lida criticamente: escrita antes da abertura dos arquivos e da historiografia empírica do Holocausto, s",
              "transcriptionOrig": "",
              "abntCitation": "Origens do totalitarismo, de Hannah Arendt (1951)",
              "chicagoCitation": "",
              "relatedHistorians": []
      }
    ],
    historicalImpact: 'Culminou no Holocausto com o genocídio sistemático de 6 milhões de judeus e milhões de ciganos, eslavos e opositores, e provocou a Segunda Guerra Mundial, o conflito mais letal da história humana.',
    quote: {
      text: 'O antissemitismo nazista não era um instrumento eleitoral passageiro: era uma visão de mundo redentora que considerava o extermínio físico dos judeus como uma cruzada biológica de salvação cósmica.',
      author: 'Saul Friedländer',
      context: 'A Alemanha Nazista e os Judeus (1997)'
    }
  },

  // =========================================================================
  // TÓPICO 109 (CAPÍTULO 09)
  // =========================================================================
  {
    id: 109,
    categoryNumber: '09',
    title: 'Social-Democracia e Democracia Liberal: Reformismo, Bem-Estar Social e Ordem Constitucional',
    category: 'Consenso do Pós-Guerra e Estado Social de Direito',
    period: 'todos',
    periodLabel: '1899 – Presente',
    tagline: 'O compromisso de Bad Godesberg, o modelo keynesiano, a universalização da saúde e o Estado Providência.',
    summary: 'A trajetória da Social-Democracia europeia e sua convergência com a Democracia Liberal: o revisionismo reformista de Eduard Bernstein, a ruptura definitiva com a via insurrecional soviética, o Programa de Bad Godesberg do SPD alemão (1959), o Relatório Beveridge na Grã-Bretanha e a criação do Estado de Bem-Estar Social (Welfare State) sustentado pelas teorias macroeconômicas de Keynes e pelo Ordoliberalismo.',
    mainSubjects: [
      'O debate revisionista de Eduard Bernstein: reforma institucional versus revolução',
      'O Relatório Beveridge (1942) e a guerra aos cinco gigantes (Miséria, Doença, Ignorância, Ociosidade e Degradação)',
      'A economia mista e o pleno emprego sob a macroeconomia keynesiana',
      'O Congresso de Bad Godesberg (1959): o abandono oficial do marxismo pelo SPD',
      'A síntese de Rawls: conciliação entre liberdades individuais e justiça distributiva'
    ],
    historicalContext: 'A devastação física e moral da Europa após 1945 exigiu um pacto social histórico para reconstruir as democracias e evitar que os trabalhadores fossem seduzidos pelo modelo soviético. Democracias liberais e sindicatos firmaram o "Compromisso Socialdemocrata", garantindo direitos sociais universais financiado por tributação progressiva sobre economias de mercado prósperas.',
    academicConsensus: 'Cientistas políticos e economistas (Norberto Bobbio, Robert Dahl, Amartya Sen) apontam que os Trinta Anos Gloriosos (1945–1975) comprovaram que a democracia constitucional pode coexistir com um alto padrão de bem-estar e baixa desigualdade, transformando a social-democracia no pilar de estabilidade das sociedades ocidentais modernas. Esse consenso, contudo, não deve ser lido como triunfo irreversível, e o próprio capítulo o submete a contraponto. Karl Polanyi já advertia que a expansão do mercado autorregulado provocaria contramovimentos de proteção social, sem garantir sua forma democrática (POLANYI, 1944). Gøsta Esping-Andersen demonstra que os regimes de bem-estar variam profundamente conforme coalizões de classe e instituições, de modo que não existe um único padrão civilizatório social-democrata (ESPING-ANDERSEN, 1990). Claus Offe expõe as contradições internas do Estado de bem-estar, dependente da acumulação capitalista que procura corrigir (OFFE, 1984). E Anthony Giddens, ao propor a terceira via, reconhece que a crise do consenso do pós-guerra — inflação, desemprego, neoliberalismo e transformações do trabalho — obrigou a social-democracia a se reinventar, com resultados disputados (GIDDENS, 1998). A tese examinada é, portanto, a de uma conquista histórica real, porém reversível e internamente tensionada. Expansão do capítulo: Escandinávia e modelo nórdico, social-democracias comparadas, mulheres/gênero/migração, dados comparados com faixa/método/fonte e pós-2008 até o presente, com títulos de obras restaurados, citações ABNT encaixadas e links verificados.',
    keyActors: [
      'Eduard Bernstein (1850–1932)',
      'William Beveridge (1879–1963)',
      'Clement Attlee (1883–1967)',
      'Willy Brandt (1913–1992)',
      'Olof Palme (1927–1986)'
    ],
    historiansInvolved: [
      'Eduard Bernstein',
      'John Maynard Keynes',
      'Norberto Bobbio',
      'Amartya Sen',
      'John Rawls'
    ],
    primarySources: [
      {
        title: 'Relatório Beveridge sobre Seguridade Social e Serviços Afins (1942)',
        institution: 'The National Archives (TNA), Kew / UK Parliament',
        documentType: 'Relatório Oficial de Política Pública',
        year: '1942',
        archiveReference: 'TNA CAB 87/76 / Cmd. 6404',
        transcriptionPt: 'Um momento revolucionário no mundo é um momento para inovações audazes, e não para meros remendos. [...] A seguridade social deve ser garantida desde o berço até o túmulo. O plano de seguridade social é um ataque contra a Necessidade e contra os outros quatro gigantes que barram o caminho do progresso: Doença, Ignorância, Degradação e Ociosidade.',
        abntCitation: 'GRÃ-BRETANHA. Social Insurance and Allied Services: Report by Sir William Beveridge. Londres: HMSO, 1942.',
        chicagoCitation: 'Beveridge, William. Social Insurance and Allied Services. London: HMSO, 1942.',
        relatedHistorians: ['John Maynard Keynes', 'Amartya Sen']
      },
      {
        title: 'Programa Fundamental do Partido Social-Democrata da Alemanha (Bad Godesberg, 1959)',
        institution: 'Archiv der sozialen Demokratie (AdsD) / Friedrich-Ebert-Stiftung',
        documentType: 'Programa Partidário Fundamental',
        year: '1959',
        archiveReference: 'AdsD SPD-Parteitage 1959',
        transcriptionPt: 'Os socialistas democráticos lutam por uma sociedade na qual todo homem possa desenvolver livremente sua personalidade. [...] A liberdade e a justiça são os valores fundamentais do socialismo. [...] Concorrência tanto quanto possível, planejamento tanto quanto necessário. O Partido Social-Democrata não é mais um partido de uma classe única, mas um partido de todo o povo.',
        abntCitation: 'SPD. Grundsatzprogramm der Sozialdemokratischen Partei Deutschlands: Beschlossen auf dem Außerordentlichen Parteitag zu Bad Godesberg. Bonn, 1959.',
        chicagoCitation: 'Social Democratic Party of Germany. The Bad Godesberg Program. Bonn, 1959.',
        relatedHistorians: ['Eduard Bernstein', 'Norberto Bobbio']
      },
      {
              "title": "Documento 3: Programa de Erfurt do Partido Social-Democrata da Alemanha (1891)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): SOZIALDEMOKRATISCHE PARTEI DEUTSCHLANDS. **Das Erfurter Programm**. Erfurt: Parteitag der SPD, 1891. Adotado no congresso de Erfurt, após o fim das leis antissocialistas de Bismarck, o programa combinava uma parte teórica redigida sobretudo por Karl Kautsky, de inspiração marxista, com reivindicações práticas imediatas: sufrágio universal, jornada de oito horas, proibição do trabalho infantil, imposto progressivo, educação laica e gratuita e proteção legal ao trabalho. Essa dualidade entre horizonte revolucionário e reformas cotidianas tornou-se a marca clássica da social-democracia europeia e também a fonte da tensão que Bernstein depois denunciaria. O texto permite mostrar que, já em 1891,",
              "transcriptionOrig": "",
              "abntCitation": "Programa de Erfurt do Partido Social-Democrata da Alemanha (1891)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 4: Eduard Bernstein, *Os pressupostos do socialismo e as tarefas da social-democracia* (1899)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): BERNSTEIN, Eduard. **Die Voraussetzungen des Sozialismus und die Aufgaben der Sozialdemokratie**. Stuttgart: J. H. W. Dietz, 1899. Publicado em inglês como *Evolutionary Socialism*, o livro sistematizou a revisão do marxismo ortodoxo: Bernstein sustentava que o capitalismo não caminhava para o colapso iminente, que as classes médias não desapareciam e que sindicatos, cooperativas e parlamento permitiam avançar gradualmente para o socialismo. Daí a fórmula de que o movimento é tudo e o objetivo final, nada, frequentemente citada contra ele. O documento é central para entender o revisionismo e a resposta de Kautsky e Luxemburgo, bem como a prática reformista que o partido já exercia. A leitura",
              "transcriptionOrig": "",
              "abntCitation": "Eduard Bernstein, *Os pressupostos do socialismo e as tarefas da social-democracia* (1899)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 5: Rosa Luxemburgo, *Reforma social ou revolução?* (1900)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): LUXEMBURGO, Rosa. **Sozialreform oder Revolution?**. Leipzig: Leipziger Volkszeitung, 1899; edição em livro, 1908. Escrito como resposta direta a Bernstein, o texto argumenta que reformas são meios de luta e de organização da classe trabalhadora, mas não substituem a conquista do poder político nem eliminam as contradições do capitalismo, que Luxemburgo considerava insuperáveis por via puramente gradual. A alternativa do título não opõe reforma e revolução como escolhas excludentes no cotidiano, e sim duas concepções de finalidade: adaptar-se à ordem existente ou usá-la como terreno de acumulação de forças. É documento indispensável para não reduzir o debate a reformistas contra revolucionár",
              "transcriptionOrig": "",
              "abntCitation": "Rosa Luxemburgo, *Reforma social ou revolução?* (1900)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 6: Declaração da bancada social-democrata na votação dos créditos de guerra (1914)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): SOZIALDEMOKRATISCHE PARTEI DEUTSCHLANDS. **Erklärung der sozialdemokratischen Reichstagsfraktion zu den Kriegskrediten**. Berlim: Reichstag, 4 ago. 1914. Lida por Hugo Haase, que internamente votara contra, a declaração aprovou por unanimidade aparente os créditos de guerra, invocando a defesa da pátria contra a Rússia czarista e a promessa de não abandonar o país na hora do perigo. Na reunião fechada da véspera, 14 deputados haviam se oposto, mas a disciplina de bancada impôs o voto único. O episódio simboliza a ruptura da Segunda Internacional, a trégua política interna e o início da cisão que levaria ao USPD e, depois, ao Partido Comunista. Consultar os protocolos do Reichstag e, como ori",
              "transcriptionOrig": "",
              "abntCitation": "Declaração da bancada social-democrata na votação dos créditos de guerra (1914)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 7: Constituição da República de Weimar (1919)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): ALEMANHA. **Verfassung des Deutschen Reichs**. Weimar: Assembleia Nacional, 11 ago. 1919. Redigida principalmente por Hugo Preuß e assinada pelo presidente Friedrich Ebert, a primeira constituição democrática alemã combinava soberania popular, representação proporcional, igualdade jurídica das mulheres e um catálogo amplo de direitos fundamentais. Na seção da vida econômica, os artigos 151 a 165 subordinavam a ordem econômica à justiça social, previam função social da propriedade, socialização possível e conselhos de trabalhadores, desenhando um compromisso entre capitalismo e democracia social. Ao mesmo tempo, o artigo 48 permitia ao presidente suspender direitos em emergência, cláusula dep",
              "transcriptionOrig": "",
              "abntCitation": "Constituição da República de Weimar (1919)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 8: Per Albin Hansson e o discurso do Folkhemmet, a “casa do povo” (1928)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): HANSSON, Per Albin. **Folkhemmet**: discurso na segunda câmara do Riksdag. Estocolmo, 18 jan. 1928. Líder do Partido Social-Democrata sueco, Hansson apresentou a Suécia como uma casa comum em que não haveria privilegiados nem deserdados, nem favoritos nem enteados, e em que igualdade, consideração mútua e cooperação substituiriam as barreiras de classe. A metáfora do Folkhemmet deslocou a linguagem da luta de classes para a da comunidade nacional democrática, sem abandonar o objetivo de reduzir desigualdades por políticas públicas universais. É a chave simbólica do modelo sueco posterior: universalismo, serviços públicos e compromisso entre capital e trabalho. O discurso deve ser lido junto ",
              "transcriptionOrig": "",
              "abntCitation": "Per Albin Hansson e o discurso do Folkhemmet, a “casa do povo” (1928)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 9: John Maynard Keynes, *A teoria geral do emprego, do juro e da moeda* (1936)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): KEYNES, John Maynard. **The General Theory of Employment, Interest and Money**. Londres: Macmillan, 1936. Escrito após a Grande Depressão, o livro rompeu com a ideia de que mercados livres garantem pleno emprego: a demanda efetiva insuficiente poderia manter desemprego involuntário, cabendo ao Estado sustentar investimento e consumo por política fiscal e monetária. Keynes não era social-democrata, mas sua teoria forneceu a base macroeconômica do compromisso do pós-guerra, em que governos trabalhistas e social-democratas perseguiram pleno emprego sem nacionalizar toda a economia. Também fundamentou, décadas depois, as críticas neoliberais à inflação e ao endividamento. A ficha do exemplar de ",
              "transcriptionOrig": "",
              "abntCitation": "John Maynard Keynes, *A teoria geral do emprego, do juro e da moeda* (1936)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 10: Acordo de Saltsjöbaden entre LO e SAF (1938)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): LANDSORGANISATIONEN; SVENSKA ARBETSGIVAREFÖRENINGEN. **Saltsjöbadsavtalet** [Acordo de Saltsjöbaden]. Saltsjöbaden, 20 dez. 1938. Assinado pela confederação sindical LO e pela confederação patronal SAF, o acordo regulou negociação coletiva, mediação e limites ao conflito industrial, consagrando a norma de que as partes do mercado de trabalho acertam suas regras sem interferência direta do governo. Nascia o “espírito de Saltsjöbaden”: sindicatos fortes e centralizados, empregadores organizados e previsibilidade para a política econômica social-democrata. O acordo não eliminou o conflito de classes, mas o institucionalizou, e suas regras foram atualizadas ao longo do tempo, com alterações aind",
              "transcriptionOrig": "",
              "abntCitation": "Acordo de Saltsjöbaden entre LO e SAF (1938)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 11: William Beveridge, *Seguro social e serviços afins* — o Relatório Beveridge (1942)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): BEVERIDGE, William. **Social Insurance and Allied Services**: report by Sir William Beveridge. Londres: His Majesty’s Stationery Office, 1942. Cmd. 6404. Apresentado em plena Segunda Guerra Mundial, o relatório propôs atacar os cinco gigantes — carência, doença, ignorância, miséria habitacional e ociosidade — com seguro social abrangente, abonos familiares, pleno emprego e serviço nacional de saúde. Beveridge, liberal de formação, ofereceu o desenho técnico que o governo trabalhista de Attlee converteria em Estado de bem-estar do berço ao túmulo. A recepção popular foi enorme, com centenas de milhares de exemplares vendidos até 1944, apesar do receio inicial do governo Churchill. O National ",
              "transcriptionOrig": "",
              "abntCitation": "William Beveridge, *Seguro social e serviços afins* — o Relatório Beveridge (1942)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 12: Declaração de Filadélfia da Organização Internacional do Trabalho (1944)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): ORGANIZAÇÃO INTERNACIONAL DO TRABALHO. **Declaração referente aos fins e objetivos da Organização Internacional do Trabalho**. Filadélfia: Conferência Internacional do Trabalho, 10 maio 1944. A declaração afirmou que trabalho não é mercadoria, que a pobreza em qualquer lugar constitui perigo para a prosperidade de todos e que todos os seres humanos têm direito ao bem-estar material e ao desenvolvimento espiritual em liberdade, dignidade e segurança econômica. Incorporada depois como anexo à Constituição da OIT, ela ligou pleno emprego, seguridade social e direitos trabalhistas à ordem internacional do pós-guerra, muito além do europeu. É documento-chave para mostrar que o Estado de bem-estar",
              "transcriptionOrig": "",
              "abntCitation": "Declaração de Filadélfia da Organização Internacional do Trabalho (1944)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 13: Partido Trabalhista britânico, manifesto *Let Us Face the Future* (1945)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): LABOUR PARTY. **Let Us Face the Future**: a declaration of Labour policy for the consideration of the nation. Londres: Labour Party, 1945. Manifesto da eleição que deu a Clement Attlee maioria esmagadora, o documento prometia nacionalizar setores básicos, planejar a reconstrução, garantir pleno emprego e implantar a seguridade social proposta por Beveridge, incluindo serviço de saúde. Diferente dos programas continentais de inspiração marxista, combinava linguagem socialista moderada, patriotismo do pós-guerra e compromisso parlamentar. É a ponte entre o relatório técnico de 1942 e as leis de 1946–1948. A leitura deve notar tanto as nacionalizações quanto os limites: austeridade, escassez de",
              "transcriptionOrig": "",
              "abntCitation": "Partido Trabalhista britânico, manifesto *Let Us Face the Future* (1945)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 14: National Health Service Act — lei de criação do NHS (1946)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): REINO UNIDO. **National Health Service Act 1946**. Londres: His Majesty’s Stationery Office, 1946. 9 & 10 Geo. 6, c. 81. Aprovada sob o ministro da Saúde Aneurin Bevan, a lei nacionalizou hospitais e criou um serviço de saúde universal, gratuito no ponto de uso e financiado por impostos, inaugurado em 5 de julho de 1948. Para vencer a oposição da Associação Médica Britânica, o governo fez concessões: clínicos gerais seguiram como profissionais independentes contratados e consultores puderam manter prática privada limitada. O NHS tornou-se o símbolo mais duradouro do Estado de bem-estar britânico e o exemplo clássico de universalismo social-democrata, mesmo sob governos conservadores posterio",
              "transcriptionOrig": "",
              "abntCitation": "National Health Service Act — lei de criação do NHS (1946)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 15: T. H. Marshall, *Cidadania e classe social* (1950)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): MARSHALL, T. H. **Citizenship and Social Class and Other Essays**. Cambridge: Cambridge University Press, 1950. Nas conferências que dão título ao livro, Marshall distinguiu direitos civis, políticos e sociais como dimensões históricas da cidadania: depois das liberdades do século XVIII e do voto do século XIX, o século XX acrescentaria educação, saúde e seguridade como direitos do cidadão. A tese não era um programa partidário, mas deu linguagem teórica ao Estado de bem-estar e à ideia de que desigualdade de classe pode ser modificada sem abolir o mercado. Críticas posteriores apontaram o esquematismo da sequência e a pouca atenção a gênero, raça e império. A ficha da edição de 1950 está no",
              "transcriptionOrig": "",
              "abntCitation": "T. H. Marshall, *Cidadania e classe social* (1950)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 16: Declaração de Frankfurt da Internacional Socialista (1951)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): INTERNACIONAL SOCIALISTA. **Aims and Tasks of Democratic Socialism**. Frankfurt am Main: Congresso da Internacional Socialista, 1951. Adotada no congresso fundador da Internacional Socialista do pós-guerra, com trinta partidos participantes, a declaração definiu o socialismo democrático pela liberdade, pela democracia pluralista e pelos direitos econômicos e sociais, repudiando tanto o capitalismo sem controle quanto o comunismo de partido único. Defendeu economia mista, planejamento democrático, seguridade social e cooperação internacional sob a ONU. É o documento que separa programaticamente a social-democracia ocidental do bloco soviético no início da Guerra Fria. Deve ser lido ao lado de",
              "transcriptionOrig": "",
              "abntCitation": "Declaração de Frankfurt da Internacional Socialista (1951)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 17: Programa de Bad Godesberg do SPD (1959)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): SOZIALDEMOKRATISCHE PARTEI DEUTSCHLANDS. **Grundsatzprogramm der Sozialdemokratischen Partei Deutschlands**. Bad Godesberg: Congresso extraordinário do SPD, 1959. O programa abandonou o marxismo como doutrina oficial e definiu o socialismo democrático pelos valores de liberdade, justiça e solidariedade, enraizados na ética cristã, no humanismo e na filosofia clássica. Na economia, aceitou mercado e propriedade privada com a fórmula “concorrência tanto quanto possível, planejamento tanto quanto necessário”, defendendo pleno emprego, seguridade social e cogestão. A virada permitiu ao SPD disputar o eleitorado médio e chegar ao governo em 1966–1969, mas também é criticada como renúncia à transf",
              "transcriptionOrig": "",
              "abntCitation": "Programa de Bad Godesberg do SPD (1959)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 18: Olof Palme, discurso de encerramento do congresso do SAP (1969)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): PALME, Olof. **Speech at the conclusion of the Party Congress**. Estocolmo: Sveriges socialdemokratiska arbetareparti, 4 out. 1969. Publicado em folheto em 1970, ao assumir a liderança após Tage Erlander, Palme recusou a ideia de mudança radical por vontade de um líder: a política social-democrata nasceria do movimento, dos sindicatos e do debate democrático interno. Ao mesmo tempo, defendeu continuar reformando passo a passo, com base nos avanços dos anos 1960 em educação, moradia, pensões e seguridade social, e com economia em expansão e finanças públicas firmes. O discurso condensa o estilo sueco de radicalismo gradual e segurança social. O PDF do folheto está no arquivo do movimento oper",
              "transcriptionOrig": "",
              "abntCitation": "Olof Palme, discurso de encerramento do congresso do SAP (1969)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 19: Willy Brandt, declaração de governo “Ousar mais democracia” e Ostpolitik (1969)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): BRANDT, Willy. **Regierungserklärung des Bundeskanzlers Willy Brandt**. Bonn: Deutscher Bundestag, 28 out. 1969. Na primeira declaração de um chanceler social-democrata da República Federal, Brandt prometeu “ousar mais democracia”, ampliar participação e direitos sociais e, na política externa, reconhecer a existência de dois Estados alemães dentro de uma mesma nação, buscando coexistência ordenada com a Alemanha Oriental e entendimento com a Europa do Leste, sem abandonar a OTAN. Nascia a Ostpolitik, que lhe valeria o Nobel da Paz de 1971. O documento articula reforma interna e distensão externa como duas faces do mesmo projeto. Trechos traduzidos, com referência às páginas do protocolo do ",
              "transcriptionOrig": "",
              "abntCitation": "Willy Brandt, declaração de governo “Ousar mais democracia” e Ostpolitik (1969)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 20: John Rawls, *Uma teoria da justiça* (1971)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): RAWLS, John. **A Theory of Justice**. Cambridge, MA: Harvard University Press, 1971. Rawls propôs pensar princípios de justiça a partir de uma posição original sob véu de ignorância: liberdades básicas iguais para todos e desigualdades econômicas apenas quando beneficiam os menos favorecidos, pelo princípio da diferença, com igualdade equitativa de oportunidades. Embora liberal e não social-democrata, o livro forneceu a justificativa filosófica mais influente para redistribuição, Estado de bem-estar e limites morais ao mercado no debate anglo-saxão posterior. Também recebeu críticas de comunitaristas, marxistas, feministas e de Amartya Sen, que deslocou o foco de bens primários para capacita",
              "transcriptionOrig": "",
              "abntCitation": "John Rawls, *Uma teoria da justiça* (1971)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 21: François Mitterrand, discurso de investidura presidencial (1981)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): MITTERRAND, François. **Allocution lors de la cérémonie d’investiture**. Paris: Palácio do Élysée, 21 maio 1981. Ao tomar posse após vencer Valéry Giscard d’Estaing, Mitterrand apresentou sua vitória como terceira etapa de um caminho aberto pela Frente Popular e pela Libertação, prometendo realizar a nova aliança do socialismo e da liberdade e fazer a maioria política coincidir com a maioria social. O discurso, com homenagem a Jean Jaurès, Jean Moulin e Victor Schoelcher no Panthéon, legitimava simbolicamente o programa de nacionalizações, descentralização e reformas sociais do primeiro governo socialista da Quinta República. Dois anos depois, a virada da austeridade mostraria os limites ext",
              "transcriptionOrig": "",
              "abntCitation": "François Mitterrand, discurso de investidura presidencial (1981)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 22: Felipe González, discurso de investidura como presidente do Governo espanhol (1982)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): GONZÁLEZ MÁRQUEZ, Felipe. **Discurso de investidura**. Madri: Congreso de los Diputados, 30 nov. 1982. Após a vitória socialista de outubro de 1982, a primeira de um partido de esquerda na Espanha democrática desde a Guerra Civil, González apresentou um programa de mudança, modernização, defesa das liberdades e integração europeia, já distante do marxismo que o PSOE abandonara como definição oficial em 1979. Os governos seguintes expandiram saúde e educação públicas e consolidaram a democracia, mas também promoveram reconversão industrial, flexibilização e conflito aberto com os sindicatos na greve geral de 1988. O documento marca a social-democracia mediterrânea de modernização europeia. A ",
              "transcriptionOrig": "",
              "abntCitation": "Felipe González, discurso de investidura como presidente do Governo espanhol (1982)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 23: Gøsta Esping-Andersen, *Os três mundos do capitalismo de bem-estar* (1990)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): ESPING-ANDERSEN, Gøsta. **The Three Worlds of Welfare Capitalism**. Princeton: Princeton University Press, 1990. O livro classificou os regimes de bem-estar em liberal, conservador-corporativo e social-democrata, conforme o grau de desmercadorização — isto é, quanto a pessoa pode viver sem depender da venda de sua força de trabalho — e de estratificação social produzida pelas políticas. O regime social-democrata, exemplificado pela Escandinávia, combinaria universalismo, serviços públicos amplos e igualdade promovida pelo Estado. A tipologia tornou-se referência obrigatória e também alvo de críticas feministas pela pouca atenção ao trabalho de cuidado e às famílias. É documento teórico centr",
              "transcriptionOrig": "",
              "abntCitation": "Gøsta Esping-Andersen, *Os três mundos do capitalismo de bem-estar* (1990)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 24: Norberto Bobbio, *Direita e esquerda* (1994)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): BOBBIO, Norberto. **Destra e sinistra: ragioni e significati di una distinzione politica**. Roma: Donzelli, 1994. Escrito após a queda do Muro de Berlim e a crise dos partidos italianos, o ensaio defendeu que a distinção entre direita e esquerda continua válida e se organiza sobretudo pela atitude diante da igualdade: a esquerda tende a considerar as desigualdades sociais mais artificiais e removíveis, a direita, mais naturais ou inevitáveis. Bobbio, socialista liberal, também separou extremistas de moderados pelo respeito ou não à democracia. O texto ajuda a discutir a identidade social-democrata quando o anticomunismo deixou de defini-la. A tradução inglesa, *Left and Right*, saiu pela Uni",
              "transcriptionOrig": "",
              "abntCitation": "Norberto Bobbio, *Direita e esquerda* (1994)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 25: Tony Blair e Anthony Giddens, a terceira via (1998)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): BLAIR, Tony. **The Third Way: new politics for the new century**. Londres: Fabian Society, 1998. GIDDENS, Anthony. **The Third Way: the renewal of social democracy**. Cambridge: Polity Press, 1998. O panfleto de Blair e o livro de Giddens formularam a renovação trabalhista após os anos Thatcher: aceitar economia de mercado globalizada, mas investir em educação, empregabilidade, inclusão social e modernização do Estado, substituindo redistribuição clássica por igualdade de oportunidades. A proposta influenciou governos de centro-esquerda na Europa e foi criticada por esvaziar o socialismo, aproximar-se do neoliberalismo e subestimar desigualdade de riqueza e poder. Os dois textos devem ser li",
              "transcriptionOrig": "",
              "abntCitation": "Tony Blair e Anthony Giddens, a terceira via (1998)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 26: Amartya Sen, *Desenvolvimento como liberdade* (1999)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): SEN, Amartya. **Development as Freedom**. Nova York: Alfred A. Knopf, 1999. Sen argumentou que desenvolvimento deve ser avaliado pela expansão das liberdades reais das pessoas — suas capacitações de ser e fazer — e não apenas por renda ou crescimento do produto. Pobreza é privação de capacitações, e democracia, educação, saúde e direitos das mulheres são fins e meios do desenvolvimento. A obra dialoga criticamente com Rawls e oferece fundamento para políticas sociais universais que vão além de transferências monetárias, influenciando relatórios do Programa das Nações Unidas para o Desenvolvimento. Sen recebera o Nobel de Economia em 1998 por contribuições à economia do bem-estar, cuja ficha ",
              "transcriptionOrig": "",
              "abntCitation": "Amartya Sen, *Desenvolvimento como liberdade* (1999)",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 27: Agenda 2010 e as reformas Hartz do mercado de trabalho alemão (2003–2005)",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): ALEMANHA. **Gesetze für moderne Dienstleistungen am Arbeitsmarkt** [Leis Hartz I–IV]. Berlim: Bundesgesetzblatt, 2002–2005. SCHRÖDER, Gerhard. **Agenda 2010**: declaração de governo. Berlim: Deutscher Bundestag, 14 mar. 2003. Sob o chanceler social-democrata Gerhard Schröder, as reformas Hartz reorganizaram a agência de emprego, ampliaram trabalho temporário e de baixa remuneração e, com a lei Hartz IV, fundiram assistência ao desemprego e ajuda social em benefício mais restrito e condicionado. O objetivo declarado era reduzir desemprego estrutural e ativar beneficiários; os efeitos incluíram queda do desemprego nos anos seguintes e crescimento de trabalho precário e pobreza relativa, com fo",
              "transcriptionOrig": "",
              "abntCitation": "Agenda 2010 e as reformas Hartz do mercado de trabalho alemão (2003–2005)",
              "chicagoCitation": "",
              "relatedHistorians": []
      }
    ],
    historicalImpact: 'Construiu os sistemas universais de saúde (como o NHS britânico), a previdência pública e a educação gratuita de qualidade, constituindo o padrão civilizatório mais invejado das democracias ocidentais.',
    quote: {
      text: 'O socialismo democrático provou que a busca pela igualdade não precisa ser feita ao preço da liberdade civil, mas deve ser a sua realização mais plena.',
      author: 'Norberto Bobbio',
      context: 'Liberalismo e Democracia (1985)'
    }
  },



  // =========================================================================
  // TÓPICO 111 (CAPÍTULO 10)
  // =========================================================================
  {
    id: 111,
    categoryNumber: '10',
    title: 'O Comunismo Internacional: Regimes, Revoluções e Catástrofes Humanitárias',
    category: 'Comunismo Internacional',
    period: 'internacional',
    periodLabel: '1949–início do século XXI · Ásia, África e América Latina',
    tagline: 'China de Mao, genocídio no Camboja, Derg na Etiópia, dinastia Kim na Coreia do Norte, Vietnã, África e América Latina.',
    summary: 'A expansão global do comunismo e a emergência de regimes autoritários de partido único. Análise documental das catástrofes humanitárias, expurgos e fomes coletivas: o Grande Salto Adiante (dezenas de milhões de mortes) e a Revolução Cultural na China; o genocídio cambojano sob Pol Pot (1,7 a 2 milhões de vítimas); o Terror Vermelho na Etiópia sob o Derg; o totalitarismo dinástico norte-coreano; campos de reeducação no Vietnã e Moçambique; e repressões em Angola, Cuba e Nicarágua.',
    mainSubjects: ['China de Mao: Grande Salto Adiante e Revolução Cultural', 'Camboja de Pol Pot e o Genocídio do Khmer Vermelho', 'Etiópia do Derg e o Terror Vermelho', 'Coreia do Norte: Dinastia Kim, Gulag e Marcha Árdua', 'Vietnã: Campos de Reeducação e Boat People', 'África: Angola (MPLA 1977) e Moçambique (FRELIMO)', 'América Latina: Cuba e Nicarágua', 'Padrões Comparativos de Violência de Estado'],
    historicalContext: 'A exportação de modelos de partido único e economia planificada coercitiva para o Terceiro Mundo levou à concentração absoluta do poder e à repressão sistemática a dissidentes e supostos inimigos internos, frequentemente com apoio militar e financeiro soviético ou chinês.',
    academicConsensus: 'Pesquisadores como Frank Dikötter, Yang Jisheng, Roderick MacFarquhar, Ben Kiernan, David Chandler, Stephan Haggard, Marcus Noland e Jacob Wiebel documentam as causas políticas, operacionais e ideológicas das fomes induzidas, campos de trabalho e assassinatos em massa nesses regimes. O consenso e o debate entre esses especialistas precisam ser distinguidos com precisão. Está estabelecido, com base em arquivos, testemunhos e investigação demográfica, que regimes comunistas de partido único produziram, em diferentes países, fomes politicamente agravadas ou induzidas, campos de trabalho e de reeducação, expurgos e assassinatos em massa — da China de Mao ao Camboja do Khmer Vermelho, da Etiópia do Derg à Coreia do Norte. Permanece disputado, em compensação, o dimensionamento exato das vítimas em vários casos, o peso relativo de ideologia, instituições, guerra e decisões das lideranças, e a classificação jurídica de cada processo — genocídio, crimes contra a humanidade ou repressão política —, que não deve ser aplicada como sinônimo genérico. A tese examinada neste capítulo é, por isso, metodológica e histórica ao mesmo tempo: não estabelecer equivalência automática entre regimes que reivindicaram o marxismo-leninismo, mas investigar, caso a caso, os mecanismos que converteram projetos revolucionários em concentração de poder e violência de Estado, sem justificar crimes nem simplificar suas causas. Expansão do capítulo: Komintern/Cominform, Europa Oriental país a país, eurocomunismo, Mongólia, Laos e Afeganistão, pós-Mao/pós-Fidel/século XXI, mulheres e gênero, e quadro comparativo de vítimas com faixa, método e debate, com citações ABNT por país e links verificados.',
    keyActors: ['Mao Tsé-Tung', 'Pol Pot (Saloth Sar)', 'Mengistu Haile Mariam', 'Kim Il-sung', 'Ho Chi Minh', 'Fidel Castro'],
    historiansInvolved: ['Frank Dikötter', 'Yang Jisheng', 'Ben Kiernan', 'David Chandler', 'Lillian Guerra', 'Stephan Haggard'],
    historicalImpact: 'Produziu perdas de dezenas de milhões de vidas humanas em fomes forçadas, campos de trabalhos correcionais e expurgos políticos, deixando traumas demográficos e sociais profundos em múltiplos continentes.',
    quote: {
      text: 'O poder político brota do cano de um fuzil.',
      author: 'Mao Tsé-Tung',
      context: 'Discurso na 6ª Sessão Plenária do Comitê Central do Partido Comunista Chinês, novembro de 1938'
    },
    primarySources: [
      {
        title: 'Telegrama de Stalin a Mao Tsé-Tung autorizando o apoio militar na Guerra da Coreia (5 de outubro de 1950)',
        institution: 'Wilson Center Cold War International History Project',
        documentType: 'Telegrama Oficial',
        year: '1950',
        archiveReference: 'CWIHP Digital Archive: Soviet Korean War Files, Doc nº 1950-10-05',
        transcriptionPt: 'Para Mao: Considero que a China deve intervir com voluntários para auxiliar os camaradas coreanos. Se os Estados Unidos entrarem em grande guerra, a URSS prestará assistência e isso colocará a revolução mundial em posição de força.',
        abntCitation: 'STALIN, Iosif. Telegrama cifrado a Mao Tsé-Tung sobre o envio de tropas chinesas à Coreia. Moscou: 5 de outubro de 1950. Wilson Center Digital Archive.',
        chicagoCitation: 'Stalin, Joseph. 1950. "Coded Telegram to Mao Zedong on Korean War Intervention." Wilson Center CWIHP.'
      },
      {
        title: 'Fichas Prisionais e Ordens de Execução de Tuol Sleng (S-21) do Khmer Vermelho',
        institution: 'Extraordinary Chambers in the Courts of Cambodia (ECCC) / DC-Cam',
        documentType: 'Registros Prisionais e Ordens de Execução',
        year: '1975–1979',
        archiveReference: 'ECCC Archives: Case 001 (Kaing Guek Eav / Duch), Document D24 / DC-Cam Collection',
        transcriptionPt: 'Registros burocráticos meticulosos contendo fotografias de entrada, confissões forçadas sob tortura sistemática e despachos assinados pelo comandante Duch determinando o envio dos detidos para execução sumária em Choeung Ek.',
        abntCitation: 'EXTRAORDINARY CHAMBERS IN THE COURTS OF CAMBODIA (ECCC). Registros Prisionais de Tuol Sleng (S-21). Phnom Penh: ECCC / DC-Cam, Caso 001.',
        chicagoCitation: 'Extraordinary Chambers in the Courts of Cambodia. 1975–1979. "Tuol Sleng S-21 Prison Records." Phnom Penh: ECCC.'
      },
      {
              "title": "Documento 3: As 21 condições de admissão à Internacional Comunista (1920).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Texto aprovado no segundo congresso do Komintern, que exigia ruptura com reformistas, disciplina e subordinação ao Comitê Executivo. É a fonte primária fundamental para compreender a transformação da Internacional em organização hierárquica. DEGRAS, Jane (ed.). *The Communist International, 1919–1943: Documents*. London: Oxford University Press, 1956. v. 1.",
              "transcriptionOrig": "",
              "abntCitation": "As 21 condições de admissão à Internacional Comunista (1920).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 4: Rosa Luxemburgo, *A Revolução Russa* (1918).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Escrito na prisão e publicado postumamente, o ensaio critica a supressão da democracia e da liberdade de imprensa em nome da ditadura do proletariado. LUXEMBURGO, Rosa. The Russian Revolution. In: WATERS, Mary-Alice (ed.). *Rosa Luxemburg Speaks*. New York: Pathfinder Press, 1970.",
              "transcriptionOrig": "",
              "abntCitation": "Rosa Luxemburgo, *A Revolução Russa* (1918).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 5: Alexandra Kollontai, *A Oposição Operária* (1921).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Plataforma que defendia maior autonomia de sindicatos e sovietes frente à burocracia partidária, derrotada no décimo congresso bolchevique. Documenta a presença de mulheres nas disputas fundadoras. KOLLONTAI, Alexandra. *The Workers' Opposition*. London: Solidarity, 1968.",
              "transcriptionOrig": "",
              "abntCitation": "Alexandra Kollontai, *A Oposição Operária* (1921).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 6: Protocolo secreto do pacto Molotov–Ribbentrop (1939).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Anexo sigiloso ao tratado germano-soviético que delimitou esferas de influência na Europa Oriental. Negada por décadas, sua existência foi confirmada com a abertura dos arquivos. SONTAG, Raymond James; BEDDIE, James Stuart (eds.). *Nazi-Soviet Relations, 1939–1941*. Washington, DC: United States Government Printing Office, 1948.",
              "transcriptionOrig": "",
              "abntCitation": "Protocolo secreto do pacto Molotov–Ribbentrop (1939).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 7: Declaração de fundação do Cominform (1947).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Documento da reunião de Szklarska Poręba que dividiu o mundo em dois campos e exigiu o alinhamento dos partidos europeus. Marca a passagem à disciplina regional do bloco. PROCACCI, Giuliano (ed.). *The Cominform: Minutes of the Three Conferences, 1947/1948/1949*. Milan: Feltrinelli, 1994.",
              "transcriptionOrig": "",
              "abntCitation": "Declaração de fundação do Cominform (1947).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 8: Correspondência Tito–Stalin e resolução do Cominform sobre a Iugoslávia (1948).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Cartas e resolução que formalizaram o cisma iugoslavo, acusando Tito de nacionalismo e desvio. Fonte primária sobre os limites da obediência no campo socialista. CLISSOLD, Stephen (ed.). *Yugoslavia and the Soviet Union, 1939–1973: A Documentary Survey*. London: Oxford University Press, 1975.",
              "transcriptionOrig": "",
              "abntCitation": "Correspondência Tito–Stalin e resolução do Cominform sobre a Iugoslávia (1948).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 9: Relatório secreto de Nikita Khrushchev ao XX Congresso do PCUS (1956).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Discurso que denunciou crimes e o culto à personalidade de Stalin, abalando partidos comunistas em todo o mundo. Precedeu a dissolução do Cominform e os levantes de 1956. KHRUSHCHEV, Nikita. *The Secret Speech*. Nottingham: Spokesman Books, 1976.",
              "transcriptionOrig": "",
              "abntCitation": "Relatório secreto de Nikita Khrushchev ao XX Congresso do PCUS (1956).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 10: Programa de Ação do Partido Comunista da Tchecoslováquia (1968).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Documento da Primavera de Praga que propunha liberdades, reabilitações e um socialismo de rosto humano. Distingue o reformismo de Dubček da dinâmica social que escapou ao partido. REMINGTON, Robin Alison (ed.). *Winter in Prague: Documents on Czechoslovak Communism in Crisis*. Cambridge: MIT Press, 1969.",
              "transcriptionOrig": "",
              "abntCitation": "Programa de Ação do Partido Comunista da Tchecoslováquia (1968).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 11: Santiago Carrillo, *Eurocomunismo e Estado* (1977).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Livro-manifesto do dirigente espanhol que defendia socialismo com pluralismo, liberdades e economia mista. Formulação primária mais explícita do eurocomunismo. CARRILLO, Santiago. *Eurocomunismo y Estado*. Barcelona: Crítica, 1977.",
              "transcriptionOrig": "",
              "abntCitation": "Santiago Carrillo, *Eurocomunismo e Estado* (1977).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 12: As 21 reivindicações dos grevistas de Gdańsk (1980).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Plataforma do comitê de greve que deu origem ao Solidariedade, exigindo sindicatos livres, liberdade de expressão e libertação de presos políticos. Documenta a construção de sociedade civil autônoma no Leste. GARTON ASH, Timothy. *The Polish Revolution: Solidarity*. 3. ed. New Haven: Yale University Press, 2002.",
              "transcriptionOrig": "",
              "abntCitation": "As 21 reivindicações dos grevistas de Gdańsk (1980).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 13: Relatório da Comissão de Inquérito da ONU sobre a Coreia do Norte (2014).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Baseado em testemunhos públicos e confidenciais de refugiados e ex-funcionários, concluiu pela existência de crimes contra a humanidade; seu limite é a impossibilidade de inspeção dentro do país, compensada por corroboração cruzada de depoimentos e imagens (ONU, 2014).",
              "transcriptionOrig": "",
              "abntCitation": "Relatório da Comissão de Inquérito da ONU sobre a Coreia do Norte (2014).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 14: Relatório demográfico de Tabeau e Kheam para as Câmaras Extraordinárias do Camboja (2009).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Reconstrução de mortalidade por categorias, produzida para uso judicial; deve ser lido como estimativa pericial contestável pelas partes, não como censo de vítimas (TABEAU; KHEAM, 2009).",
              "transcriptionOrig": "",
              "abntCitation": "Relatório demográfico de Tabeau e Kheam para as Câmaras Extraordinárias do Camboja (2009).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 15: Julgamentos das Câmaras Extraordinárias sobre casamento forçado no Kampuchea Democrático.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Sentenças e depoimentos de sobreviventes documentam cerimônias sem consentimento e vigilância da vida conjugal; o recorte jurisdicional do tribunal limita o alcance das conclusões (KIERNAN, 2008).",
              "transcriptionOrig": "",
              "abntCitation": "Julgamentos das Câmaras Extraordinárias sobre casamento forçado no Kampuchea Democrático.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 16: Lei de Segurança Nacional de Hong Kong (2020).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Texto normativo promulgado por Pequim que define crimes de secessão, subversão, terrorismo e conluio; sua leitura deve ser acompanhada dos processos judiciais que o aplicaram, pois a amplitude das definições é parte central do debate (FONG, 2017; PEPPER, 2008).",
              "transcriptionOrig": "",
              "abntCitation": "Lei de Segurança Nacional de Hong Kong (2020).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 17: Documentos chineses vazados sobre Xinjiang, incluindo os chamados China Cables e documentos de Karakax.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Instruções administrativas e registros de detidos divulgados por consórcios jornalísticos e pesquisadores; autenticidade sustentada por especialistas e negada por Pequim, exigindo apresentação com essa disputa declarada (ZENZ, 2019; ROBERTS, 2020).",
              "transcriptionOrig": "",
              "abntCitation": "Documentos chineses vazados sobre Xinjiang, incluindo os chamados China Cables e documentos de Karakax.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 18: Listas de reabilitação e processos da comissão extraordinária mongol de 1937–1939.",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Registros arquivísticos de julgamentos sumários e reabilitações posteriores, base das listas nominais parciais; confissões obtidas sob coerção não podem ser lidas como prova das acusações (KAPLONSKI, 2014).",
              "transcriptionOrig": "",
              "abntCitation": "Listas de reabilitação e processos da comissão extraordinária mongol de 1937–1939.",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 19: Listas parciais de executados divulgadas após a queda de Amin no Afeganistão (1979).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Nomes de vítimas da prisão de Pul-e-Charkhi publicados pelo novo regime; fonte interessada em condenar o antecessor, útil para mínimos documentados e não para totais (RUBIN, 2002; BRAITHWAITE, 2011).",
              "transcriptionOrig": "",
              "abntCitation": "Listas parciais de executados divulgadas após a queda de Amin no Afeganistão (1979).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 20: Lei do Casamento da República Popular da China (1950) e legislação romena restritiva ao aborto (1966).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Textos normativos que, lidos em conjunto, mostram o Estado legislando em direções opostas sobre família e reprodução; a distância entre norma e prática deve ser verificada em arquivos locais e história oral (CROLL, 1978; KLIGMAN, 1998).",
              "transcriptionOrig": "",
              "abntCitation": "Lei do Casamento da República Popular da China (1950) e legislação romena restritiva ao aborto (1966).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 21: Documentos compilados em *The Tiananmen Papers* (2001).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Atas e relatórios atribuídos à direção chinesa em 1989, cuja autenticidade é defendida pelos editores e contestada por Pequim; devem ser usados com essa ressalva e cruzados com testemunhos e registros diplomáticos (NATHAN; LINK, 2001; LIM, 2014).",
              "transcriptionOrig": "",
              "abntCitation": "Documentos compilados em *The Tiananmen Papers* (2001).",
              "chicagoCitation": "",
              "relatedHistorians": []
      },
      {
              "title": "Documento 22: Tratado de amizade e cooperação entre Laos e Vietnã (1977).",
              "institution": "Ver links verificados em Citações e Documentos",
              "documentType": "Documento primário comentado",
              "year": "",
              "archiveReference": "",
              "transcriptionPt": "Síntese atribuída (sem fala literal inventada): Instrumento formal da dependência laosiana no pós-1975, a ser lido junto às práticas de presença militar e assessoria que o texto apenas parcialmente revela (STUART-FOX, 1997; EVANS, 2002).",
              "transcriptionOrig": "",
              "abntCitation": "Tratado de amizade e cooperação entre Laos e Vietnã (1977).",
              "chicagoCitation": "",
              "relatedHistorians": []
      }
    ]
  },


  // =========================================================================
  // TÓPICO 113 (CAPÍTULO 11)
  // =========================================================================
  {
    id: 113,
    categoryNumber: '11',
    title: 'Adam Smith e o pensamento econômico',
    category: 'Economia Política Clássica e Iluminismo Escocês',
    period: 'todos',
    periodLabel: '1723 – 1790 · Iluminismo Escocês e Economia Política',
    tagline: 'Da Teoria dos Sentimentos Morais à Riqueza das Nações: trabalho, mercado, papel do Estado e o debate com Marx e Engels.',
    summary: 'Capítulo estruturado em 10 abas temáticas sobre Adam Smith e o pensamento econômico: vida, formação e Iluminismo Escocês; Teoria dos Sentimentos Morais; A Riqueza das Nações; divisão do trabalho e produtividade; valor, salários, lucros e propriedade; mercado, concorrência e mão invisível; o papel do Estado na economia; e o confronto teórico Adam Smith × Marx × Engels. Completam o capítulo a Aba 9, sobre o Iluminismo Escocês, e a Aba 10, sobre a formação e o legado da Economia Política Clássica. A tese examinada ao longo das 10 abas é a de que Adam Smith não foi apenas o fundador da economia moderna nem um defensor abstrato dos mercados: sua obra constitui um projeto moral e econômico unitário, no qual simpatia, espectador imparcial, divisão do trabalho, concorrência, mão invisível e funções do Estado devem ser compreendidos em conjunto, contra a imagem posterior do Smith exclusivamente mercantil.',
    mainSubjects: [
      'Adam Smith: vida, formação e contexto histórico — trajetória intelectual e Iluminismo Escocês',
      'Teoria dos Sentimentos Morais — simpatia, natureza humana, ética e espectador imparcial',
      'A Riqueza das Nações — principais ideias e objetivos da obra',
      'Divisão do trabalho, produtividade e riqueza — especialização, trabalho e desenvolvimento econômico',
      'Valor, salários, lucros e propriedade — distribuição da riqueza e relações econômicas',
      'Mercado, concorrência e mão invisível — livre-comércio, mercantilismo e limites do mercado',
      'O papel do Estado na economia — justiça, educação, infraestrutura, tributação e regulação',
      'Adam Smith × Marx × Engels — capitalismo, trabalho, propriedade privada, exploração, desigualdade e organização econômica'
    ],
    historicalContext: 'No contexto do Iluminismo Escocês do século XVIII e da transição das políticas mercantilistas para a economia industrial britânica, Adam Smith formulou tanto uma filosofia moral baseada na simpatia quanto uma investigação sistemática sobre a natureza e as causas da riqueza das nações.',
    academicConsensus: 'Estrutura do Capítulo Nº 11 organizada em 10 abas temáticas dedicadas para inserção e leitura integral. Quanto ao consenso acadêmico propriamente dito, os especialistas de referência convergem em rejeitar a oposição simplista entre um Smith moral, da Teoria dos Sentimentos Morais (1759), e um Smith de mercado, de A Riqueza das Nações (1776). Donald Winch demonstrou que a economia política smithiana era também uma política, inserida nos debates de seu tempo (WINCH, 1978). Emma Rothschild reconstruiu os sentimentos econômicos do Iluminismo e a atenção de Smith à segurança, à justiça e aos efeitos morais do comércio (ROTHSCHILD, 2001). Samuel Fleischacker lê A Riqueza das Nações como obra filosófica, na qual mercado e Estado se justificam pela liberdade e pelo bem-estar dos mais pobres (FLEISCHACKER, 2004). Istvan Hont situou Smith nas disputas sobre comércio, rivalidade entre nações e sociedade comercial (HONT, 2005). Amartya Sen, por sua vez, recuperou o Smith da prudência, da simpatia e das instituições contra o reducionismo do interesse próprio (SEN, 2010). O debate persiste sobre o peso relativo de cada obra e sobre até que ponto a mão invisível autoriza políticas contemporâneas de mercado; o consenso é que nenhuma leitura fiel pode separar o economista do filósofo moral.',
    keyActors: [
      'Adam Smith (1723–1790)',
      'David Hume (1711–1776)',
      'Karl Marx (1818–1883)',
      'Friedrich Engels (1820–1895)'
    ],
    historiansInvolved: [
      'Emma Rothschild',
      'Amartya Sen',
      'Samuel Fleischacker',
      'Istvan Hont',
      'Donald Winch',
      'Nicholas Phillipson',
      'Charles Griswold',
      'Knud Haakonssen',
      'Jennifer Pitts',
      'Nancy Folbre'
    ],
    primarySources: [
          {
                "title": "Documento 1: The Theory of Moral Sentiments, primeira edição (1759)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "A primeira edição, publicada em Londres por Andrew Millar, apresenta o sistema da simpatia e do espectador imparcial antes das revisões que Smith faria ao longo de trinta anos (SMITH, 1759). Seu valor documental está em mostrar o ponto de partida: uma teoria do juízo moral formada em sala de aula em Glasgow, em diálogo com Hutcheson e Hume, e não um tratado de benevolência ingênua (RAPHAEL, 2007). Comparar 1759 com as edições seguintes permite ver Smith respondendo a críticos, ajustando a relação entre utilidade, costume e aprovação, e preparando o terreno para a jurisprudência e a economia política (RAPHAEL; MACFIE, 1976). É também o texto que Wollstonecraft leria e corrigiria em 1792, o que faz dele documento de recepção feminista, e não apenas de origem (WOLLSTONECRAFT, 1792).",
                "abntCitation": "The Theory of Moral Sentiments, primeira edição (1759). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "The Theory of Moral Sentiments, primeira edição (1759).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 2: The Theory of Moral Sentiments, sexta edição (1790)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "A sexta edição, publicada no ano da morte de Smith, é a última autorizada e incorpora acréscimos substanciais, sobretudo sobre o caráter do homem virtuoso, prudência, benevolência e autodomínio (SMITH, 1790). Editores modernos a tomam como texto-base, registrando variantes anteriores, porque ela representa a vontade final do autor sem apagar a história das revisões (RAPHAEL; MACFIE, 1976). Para o capítulo, ela importa porque desmente a ideia de um Smith que teria abandonado a moral pela economia: aos 67 anos, ele ainda revisava a obra moral (HANLEY, 2009). A advertência da edição, em que Smith reconhece ter cumprido só parte do plano anunciado de tratar de direito e governo, é documento primário do sistema incompleto (SMITH, 1790; FLEISCHACKER, 2025).",
                "abntCitation": "The Theory of Moral Sentiments, sexta edição (1790). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "The Theory of Moral Sentiments, sexta edição (1790).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 3: An Inquiry into the Nature and Causes of the Wealth of Nations, primeira edição (1776)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "A primeira edição, em dois volumes, contém a arquitetura completa dos cinco livros e o ataque ao sistema mercantil, às companhias privilegiadas e às restrições coloniais (SMITH, 1776). Como documento, deve ser lida com atenção ao vocabulário: Smith fala de sociedade comercial, liberdade natural e economia política, não de capitalismo, termo posterior (WEINSTEIN, [s.d.]). Os exemplos — alfinetes, preços de grãos, salários de mineiros, rendas — têm estatuto misto de observação, relato e ilustração, e a edição de Cannan ajuda a rastrear fontes e limites (CANNAN, 1904). A data de 9 de março de 1776, ano também da independência americana, é coincidência cronológica útil para ensino, mas não prova de influência direta em nenhum dos dois sentidos (NORMAN, 2018).",
                "abntCitation": "An Inquiry into the Nature and Causes of the Wealth of Nations, primeira edição (1776). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "An Inquiry into the Nature and Causes of the Wealth of Nations, primeira edição (1776).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 4: Edições de A riqueza das nações em vida (1778-1789)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "Smith publicou cinco edições em vida, com correções, acréscimos e, na terceira, de 1784, adições relevantes, incluindo novo capítulo de conclusão do sistema mercantil e apêndice (CANNAN, 1904; SMITH, 1976). O estudo das variantes mostra um autor que respondia a acontecimentos — guerra americana, finanças públicas, debates comerciais — e a críticas, sem reescrever a estrutura da obra (ROSS, 1995). Para fins de citação, a Glasgow Edition e a edição Cannan permitem indicar livro, capítulo e parágrafo, evitando depender da paginação de uma edição comercial qualquer (SMITH, 1976). Traduções portuguesas integrais ou selecionadas devem ser conferidas contra esse texto-base, pois seleções antigas omitem digressões históricas e tabelas que fazem parte do argumento (CANNAN, 1904).",
                "abntCitation": "Edições de A riqueza das nações em vida (1778-1789). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Edições de A riqueza das nações em vida (1778-1789).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 5: Lectures on Rhetoric and Belles Lettres, notas de alunos (1762-1763)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "As notas de aulas de retórica, descobertas em 1958 e editadas por J. C. Bryce, registram trinta lições sobre estilo, narrativa, descrição e persuasão, a partir de apontamentos de estudantes em Glasgow (SMITH, 1983). Não são texto autorizado por Smith, e toda citação deve declarar essa mediação: ouvimos o professor através da mão do aluno (BRYCE, 1983). Seu interesse é ligar linguagem e moral: propriedade de expressão, clareza e adequação ao caráter do orador espelham, no discurso, a propriedade de sentimento da Teoria (GRISWOLD, 1999). Incluem ainda a dissertação sobre a origem das línguas, publicada em vida como apêndice da Teoria, ponte entre retórica, história e filosofia da linguagem (SMITH, 1983).",
                "abntCitation": "Lectures on Rhetoric and Belles Lettres, notas de alunos (1762-1763). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Lectures on Rhetoric and Belles Lettres, notas de alunos (1762-1763).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 6: Lectures on Jurisprudence, relatórios de 1762-1763 e 1766",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "Os relatórios de aulas de jurisprudência, editados por Meek, Raphael e Stein, conservam o curso em que Smith tratava de justiça, polícia, receita e armas, além de um esboço inicial de A riqueza das nações (MEEK; RAPHAEL; STEIN, 1978). São a melhor aproximação do tratado de direito e governo que Smith anunciou e não publicou, e por isso exigem cautela redobrada: são notas, com lacunas, repetições e possível interferência do copista (FLEISCHACKER, 2025). Neles aparece a teoria dos estágios — caça, pastoreio, agricultura e comércio — como esquema histórico de formas de propriedade e governo, a ser lido como modelo conjectural, não como lei empírica universal (STEWART, 1795; PHILLIPSON, 2010). A edição Cannan de 1896, a partir de outro manuscrito, foi o primeiro acesso moderno a esse material (CANNAN, 1896).",
                "abntCitation": "Lectures on Jurisprudence, relatórios de 1762-1763 e 1766. Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Lectures on Jurisprudence, relatórios de 1762-1763 e 1766.",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 7: History of Astronomy e Essays on Philosophical Subjects (1795)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "Publicados postumamente em 1795, os ensaios filosóficos reúnem textos antigos sobre astronomia, lógica antiga, física antiga, sentidos externos e artes imitativas, precedidos pelo relato de Stewart (SMITH, 1980; STEWART, 1795). A História da astronomia, escrita provavelmente nas décadas de 1740-1750, apresenta a filosofia como construção de sistemas que conectam fenômenos e dissipam surpresa e admiração, com Newton como exemplo maior (SMITH, 1980). Fleischacker e outros leem esse ensaio como chave metodológica: Smith desconfia de sistemas que substituem o juízo comum, mas reconhece a necessidade humana de ordem explicativa (FLEISCHACKER, 2025). Como documento, exige datação cuidadosa, pois publicar em 1795 não significa pensar em 1795 (ROSS, 1995).",
                "abntCitation": "History of Astronomy e Essays on Philosophical Subjects (1795). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "History of Astronomy e Essays on Philosophical Subjects (1795).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 8: Correspondência com David Hume",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "As cartas trocadas com Hume, reunidas na Glasgow Edition, documentam amizade, leitura mútua, notícias de publicação e divergências sobre religião, história e economia (MOSSNER; ROSS, 1977). Hume atuou como leitor, promotor e crítico de Smith em Londres e Paris, e Smith, por sua vez, foi executor literário encarregado de providências sobre os Diálogos de Hume, tarefa que cumpriu com cautela diante do escândalo religioso esperado (ROSS, 1995). A correspondência corrige a imagem de dois sistemas isolados: houve conversa contínua, empréstimos de argumentos e ajustes recíprocos (PHILLIPSON, 2010). Como toda correspondência preservada seletivamente, ela mostra o que sobreviveu a destruições e escolhas familiares, não o total do que foi escrito (MOSSNER; ROSS, 1977).",
                "abntCitation": "Correspondência com David Hume. Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Correspondência com David Hume.",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 9: Carta a William Strahan sobre a morte de Hume (1776)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "A carta de Smith a Strahan, editor comum, narrando os últimos dias de Hume e seu bom humor diante da morte, foi publicada como apêndice à autobiografia póstuma de Hume e provocou escândalo entre leitores religiosos (MOSSNER; ROSS, 1977; RAE, 1895). Nela, Smith apresenta Hume como modelo de sabedoria e virtude sem fé cristã declarada, gesto de lealdade que lhe custou críticas e que ele próprio reconheceu como arriscado para sua reputação (PHILLIPSON, 2010). O documento é primário para a história da tolerância e da amizade intelectual, e também para entender por que Smith tratava religião pública com prudência estratégica (FLEISCHACKER, 2025). Deve ser lido como relato de amigo e executor, não como ata médica ou teológica neutra (ROSS, 1995).",
                "abntCitation": "Carta a William Strahan sobre a morte de Hume (1776). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Carta a William Strahan sobre a morte de Hume (1776).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 10: Carta sobre a nomeação para a alfândega (1777-1778)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "Cartas de dezembro de 1777 e fevereiro de 1778 registram a espera pela comissão de comissário da alfândega, a publicação na Gazette e o agradecimento pela nomeação, permitindo datar com precisão a passagem do autor ao funcionário do Estado fiscal (MOSSNER; ROSS, 1977; ROSS, 1995). O tom é prático — prazos, taxas, intermediários — e contrasta com a solenidade das obras, lembrando que clássicos também pagavam emolumentos (RAE, 1895). Para o capítulo, o documento sustenta a crônica de 1778 sem depender só de biografias posteriores (PHILLIPSON, 2010). Arquivos britânicos conservam descrições catalográficas de cartas desse período, úteis para localizar originais, embora nem todo item esteja digitalizado em acesso aberto.",
                "abntCitation": "Carta sobre a nomeação para a alfândega (1777-1778). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Carta sobre a nomeação para a alfândega (1777-1778).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 11: Revisões e edições preparadas em Panmure House (1778-1790)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "Em Panmure House, Smith preparou novas edições de suas obras, incluindo a terceira e a quinta de A riqueza das nações e a sexta da Teoria, com ajuda de copistas, editores e da sociabilidade doméstica mantida por Margaret e Janet Douglas (ROSS, 1995; PHILLIPSON, 2010). Variantes e acréscimos desse período mostram um autor idoso ainda corrigindo dados, respondendo a debates fiscais e refinando a moral das virtudes (SMITH, 1790; CANNAN, 1904). A casa, restaurada e reaberta em 2018, é hoje documento material dessa fase, mas sua interpretação museológica deve ser distinguida das fontes do século XVIII (NORMAN, 2018). O trabalho invisível de mulheres e servidores na manutenção da casa faz parte das condições de produção dessas revisões (WOLLSTONECRAFT, 1792).",
                "abntCitation": "Revisões e edições preparadas em Panmure House (1778-1790). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Revisões e edições preparadas em Panmure House (1778-1790).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 12: Dugald Stewart, Account of the Life and Writings of Adam Smith (1795)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "O relato de Stewart é a primeira biografia intelectual autorizada e, ao mesmo tempo, documento de recepção: seleciona, ordena e defende Smith no clima pós-revolucionário (STEWART, 1795). Dele vêm informações sobre o plano sistemático, o método de história conjectural e episódios da vida que fontes posteriores repetem, às vezes sem conferir (PHILLIPSON, 2010). Usá-lo exige dupla leitura: fonte primária sobre como Edimburgo quis lembrar Smith e fonte secundária, mediada, sobre o próprio Smith (ROSS, 1995). A edição moderna nos Ensaios permite cotejar Stewart com a correspondência e com as notas de aulas (SMITH, 1980).",
                "abntCitation": "Dugald Stewart, Account of the Life and Writings of Adam Smith (1795). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Dugald Stewart, Account of the Life and Writings of Adam Smith (1795).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 13: Biblioteca pessoal e marginalia de Smith",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "Os livros que pertenceram a Smith, catalogados por Bonar em 1894 e por Mizuta em 2000, e hoje reconstruídos digitalmente pela Universidade de Glasgow, formam documento primário de leitura: edições possuídas, ex-libris, assinaturas e anotações marginais atribuíveis com graus variados de certeza (BONAR, 1894; MIZUTA, 2000; UNIVERSITY OF GLASGOW, 2025). Cerca de metade da biblioteca original, em ordem de grandeza de 850 obras em 1.600 volumes segundo a Universidade de Edimburgo, está nessa instituição, enquanto outros conjuntos estão em Glasgow, Tóquio, Kirkcaldy e demais repositórios, totalizando dezenas de coleções em vários países (UNIVERSITY OF EDINBURGH, 2024; UNIVERSITY OF GLASGOW, 2025). Marginalia exigem método paleográfico: nem toda marca é de Smith, e o projeto de Glasgow explicita critérios de autenticação comparando letras de cartas autógrafas (UNIVERSITY OF GLASGOW, 2025). O exemplar anotado dos Dois tratados de Locke, exibido em Kirkcaldy, ilustra como uma margem pode documentar formação intelectual (UNIVERSITY OF GLASGOW, 2024).",
                "abntCitation": "Biblioteca pessoal e marginalia de Smith. Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Biblioteca pessoal e marginalia de Smith.",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 14: Manuscritos destruídos e inventário da ausência",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "A queima de manuscritos por instrução de Smith, relatada por executores e biógrafos, é documento negativo: sabemos que houve perda ampla, mas não dispomos de inventário confiável do conteúdo (RAE, 1895; WEINSTEIN, [s.d.]). Estimativas em volumes variam conforme a tradição, e o número de dezesseis deve ser citado como relato transmitido, não como contagem arquivística (ROSS, 1995). Essa ausência explica por que notas de alunos e ensaios póstumos têm peso desproporcional na reconstrução do sistema (MEEK; RAPHAEL; STEIN, 1978). Para o ensino, vale explicitar o método: onde o texto autorizado falta, a hipótese deve ser marcada como hipótese (FLEISCHACKER, 2025).",
                "abntCitation": "Manuscritos destruídos e inventário da ausência. Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Manuscritos destruídos e inventário da ausência.",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 15: Resenhas e recepção contemporânea (1759-1790)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "Resenhas em periódicos como Monthly Review e Critical Review, cartas de leitores e registros de vendas e reedições compõem o dossiê da recepção em vida (ROSS, 1995; NORMAN, 2018). A Teoria foi lida como filosofia moral; A riqueza das nações, como sistema de economia política útil a legisladores, embora sua influência prática imediata sobre tarifas e colônias tenha sido lenta e mediada (ROTHSCHILD, 2001). Números de tiragem e velocidade de esgotamento, quando citados por museus e biografias, devem ser tratados como ordens de grandeza de história do livro, pois registros editoriais completos nem sempre sobrevivem. A recepção feminina contemporânea, de leitoras e tradutoras a Wollstonecraft, faz parte desse dossiê e corrige a ideia de público exclusivamente masculino (WOLLSTONECRAFT, 1792).",
                "abntCitation": "Resenhas e recepção contemporânea (1759-1790). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Resenhas e recepção contemporânea (1759-1790).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 16: Traduções europeias e circulação atlântica",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "Traduções francesas, alemãs, espanholas e italianas de Smith, ainda no século XVIII e início do XIX, mostram como conceitos como simpatia, divisão do trabalho e liberdade natural mudavam ao passar de língua e de regime político (ROTHSCHILD, 2001). Sophie de Grouchy, na França revolucionária, e tradutores em contextos absolutistas ou coloniais, adaptavam prefácios e notas ao público local. No mundo atlântico, Smith foi lido por comerciantes, funcionários coloniais e críticos da escravidão, usos contraditórios que impedem uma linha única de influência (SMITH, 1776; NORMAN, 2018). Estudar tradução é estudar interpretação: cada versão é documento primário de recepção, não cópia transparente (PHILLIPSON, 2010).",
                "abntCitation": "Traduções europeias e circulação atlântica. Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Traduções europeias e circulação atlântica.",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 17: Edição Cannan de A riqueza das nações (1904)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "A edição de Edwin Cannan colacionou a quinta edição com as anteriores, registrou variantes, identificou fontes e anotou referências, tornando-se instrumento de trabalho por um século (CANNAN, 1904). Sua introdução e notas são fonte secundária de alto valor, mas datadas: refletem a economia e a historiografia de 1904, incluindo juízos que hoje seriam reformulados. A versão eletrônica do EconLib reproduz texto e notas de Cannan em domínio público, com referências por livro, capítulo e parágrafo, útil para citação verificável (CANNAN, 1904). Para variantes finas, a Glasgow Edition supersede Cannan, sem apagar seu papel histórico (SMITH, 1976).",
                "abntCitation": "Edição Cannan de A riqueza das nações (1904). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Edição Cannan de A riqueza das nações (1904).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 18: Glasgow Edition of the Works and Correspondence (1976-1983)",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "A Glasgow Edition reuniu, com aparato crítico, Teoria, Riqueza, ensaios, aulas de retórica, aulas de jurisprudência e correspondência, sob editores como Raphael, Macfie, Campbell, Skinner, Bryce, Meek, Stein, Mossner e Ross (SMITH, 1976; SMITH, 1978; SMITH, 1983; MOSSNER; ROSS, 1977). É a referência padrão para citação acadêmica, por indicar texto-base, variantes e contexto de cada peça (RAPHAEL; MACFIE, 1976). Reimpressões em brochura e disponibilização eletrônica parcial ampliaram o acesso, mas nem todo volume está em acesso aberto integral, limitação que deve ser declarada ao indicar links. O índice da obra completa, publicado posteriormente, ajuda a rastrear temas entre moral, direito e economia (HAKONSSEN; SKINNER, 2001).",
                "abntCitation": "Glasgow Edition of the Works and Correspondence (1976-1983). Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Glasgow Edition of the Works and Correspondence (1976-1983).",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 19: Objetos de Kirkcaldy: primeira edição, tinteiro e caixa de rapé",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "Kirkcaldy Galleries conserva e exibe primeira edição de A riqueza das nações, livros da biblioteca de Smith, caixa de rapé, tinteiro e retrato de Margaret Douglas, objetos que materializam a ligação entre cidade natal, mãe e obra (ONFIFE, 2024). Como documentos, valem pela proveniência museológica e devem ser citados com a cautela própria de atribuições tradicionais, sobretudo em itens de uso pessoal. O museu informa preço e esgotamento da primeira edição em termos que devem ser lidos como síntese expositiva, não como contabilidade editorial completa (ONFIFE, 2024). A presença do retrato materno no conjunto corrige, visualmente, a biografia só de homens e livros.",
                "abntCitation": "Objetos de Kirkcaldy: primeira edição, tinteiro e caixa de rapé. Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Objetos de Kirkcaldy: primeira edição, tinteiro e caixa de rapé.",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          },
          {
                "title": "Documento 20: Nota de 20 libras e estátua da Royal Mile como documentos de memória",
                "institution": "Acervo/edição indicada no comentário e nos links verificados do tópico 113",
                "documentType": "Fonte primária comentada — síntese atribuída",
                "year": "",
                "archiveReference": "Ver Citações e Documentos (tópico 113) e links verificados",
                "transcriptionPt": "A cédula de 20 libras com Smith e a fábrica de alfinetes, emitida pelo Banco da Inglaterra em 2007 e retirada de curso legal em 2022, é documento primário da memória pública britânica, não do pensamento de Smith (BANK OF ENGLAND, 2007). A estátua inaugurada em 2008 na Royal Mile, com arado, colmeia e globo sob a mão coberta pela beca, condensa em bronze uma interpretação liberal e agrário-industrial de Smith, financiada por subscrição privada (ADAM SMITH INSTITUTE, 2008). Ambos mostram como Estados e institutos selecionam um Smith utilizável — divisão do trabalho, indústria, comércio — e deixam em segundo plano espectador imparcial, crítica a monopólios e deveres públicos (ROTHSCHILD, 2001; NORMAN, 2018). Para o capítulo, servem como fecho sobre legado, desde que distinguidos das obras (UNIVERSITY OF GLASGOW, 2023).",
                "abntCitation": "Nota de 20 libras e estátua da Royal Mile como documentos de memória. Referência completa em Citações e Documentos (tópico 113).",
                "chicagoCitation": "Nota de 20 libras e estátua da Royal Mile como documentos de memória.",
                "relatedHistorians": [
                      "Emma Rothschild",
                      "Donald Winch",
                      "Samuel Fleischacker",
                      "Istvan Hont",
                      "Amartya Sen"
                ]
          }
    ],
    historicalImpact: 'Fundou a economia política clássica e permanece marco central nos debates teóricos sobre mercado, divisão do trabalho, papel do Estado e crítica marxista ao capitalismo.'
  },
  // =========================================================================
  // TÓPICO 114 (CAPÍTULO 12)
  // =========================================================================
  {
    id: 114,
    categoryNumber: '12',
    title: 'História do Assistencialismo: Caridade, Estado Social e o Debate da Dependência',
    category: 'História Social e Pensamento Político',
    period: 'todos',
    periodLabel: 'Antiguidade – Contemporaneidade',
    tagline: 'Da annona romana ao Bolsa Família: quem merece proteção, quem paga e quem decide.',
    summary: 'Capítulo extenso sobre a história da assistência aos pobres e da proteção social, examinando a tese de que a ideia de assistencialismo não nasceu na esquerda nem com o keynesianismo: é muito mais antiga, anterior ao socialismo moderno e a Keynes, e nos séculos XIX e XX a assistência social se transformou e foi incorporada por correntes políticas distintas. O capítulo separa rigorosamente três conceitos — caridade e assistência aos pobres, Estado de bem-estar social e assistencialismo como termo crítico ligado à dependência e ao clientelismo — e percorre a Antiguidade, a caridade medieval cristã e islâmica, as leis dos pobres inglesas de 1601 e 1834, o Iluminismo e a Revolução Francesa, a Revolução Industrial, Adam Smith e a filantropia liberal, Marx e a crítica socialista à caridade, Bismarck e o seguro social conservador, o novo liberalismo britânico de Lloyd George e Hobhouse, a Rússia czarista e a proteção soviética, Gramsci e a Escola de Frankfurt, o fascismo e o nazismo com assistência seletiva e excludente, Keynes e Beveridge, o Welfare State do pós-1945 e os modelos de Esping-Andersen, a Suécia do Folkhemmet, o neoliberalismo e a focalização, o Brasil das Santas Casas ao Bolsa Família, e o debate entre crítica da dependência e evidência empírica, encerrando com a grande discussão: o Estado de bem-estar é transformação do capitalismo ou mecanismo de preservação e aperfeiçoamento dele?',
    mainSubjects: [
      'Três conceitos: caridade, Estado de bem-estar social e assistencialismo',
      'Leis dos pobres inglesas de 1601 e 1834, Speenhamland e workhouses',
      'Bismarck e o seguro social conservador de 1883–1889',
      'Novo liberalismo britânico, National Insurance Act de 1911 e liberdade efetiva',
      'Fascismo, nazismo e assistência seletiva e excludente',
      'Keynes, Beveridge, Marshall, Esping-Andersen e a Suécia do Folkhemmet',
      'Brasil: Constituição de 1988, LOAS, Bolsa Família e avaliação científica',
      'Dependência, clientelismo e desenho institucional das transferências',
      'África e Ásia: China, Índia, África do Sul, Etiópia e Quênia',
      'Deficiência, cuidado, gênero, habitação e previdência',
      'Dados OCDE/SOCX com método e o pós-2023'
    ],
    historicalContext: 'Assistir aos pobres é prática milenar de religiões, cidades, monarquias e impérios. A modernidade transformou caridade em lei, seguro e direito social, disputado por conservadores, liberais, social-democratas, socialistas, fascistas e democratas. Compreender essa disputa exige separar conceitos que o debate público confunde e julgar programas pelo desenho institucional, pelos resultados avaliados e pela administração, e não pelo rótulo.',
    academicConsensus: 'O consenso entre especialistas é que as raízes intelectuais e institucionais do Estado de bem-estar são plurais: a assistência aos pobres é muito anterior à esquerda moderna, a seguridade social moderna ganhou estrutura institucional importante sob um governo conservador, com Bismarck, o liberalismo britânico teve participação fundamental na construção intelectual e institucional da proteção social, e o keynesianismo desenvolveu uma teoria de intervenção macroeconômica distinta, embora historicamente aliada, do Welfare State (STOLLEIS, 2013; BACKHOUSE; BATEMAN; NISHIZAWA, 2017; PIERSON; LEIMGRUBER, 2021). O debate permanece sobre efeitos de transferências sobre trabalho e dependência, sobre clientelismo versus direitos e sobre se o bem-estar transformou o capitalismo ou o preservou aperfeiçoando-o (ESPING-ANDERSEN, 1990; PRZEWORSKI, 1985; OFFE, 1984).',
    keyActors: [
      'Otto von Bismarck (1815–1898)',
      'David Lloyd George (1863–1945)',
      'John Maynard Keynes (1883–1946)',
      'William Beveridge (1879–1963)',
      'Per Albin Hansson (1885–1946)',
      'Karl Marx (1818–1883)'
    ],
    historiansInvolved: [
      'Michael Stolleis',
      'Christopher Pierson',
      'Matthieu Leimgruber',
      'Roger Backhouse',
      'Bradley Bateman',
      'Tamotsu Nishizawa',
      'Gøsta Esping-Andersen',
      'T. H. Marshall',
      'Robert Castel',
      'Karl Polanyi',
      'Marta Arretche',
      'Sônia Draibe'
    ],
    primarySources: [
      {
        title: 'Lei dos Pobres de 1601 (Poor Relief Act)',
        institution: 'Parlamento inglês',
        documentType: 'Lei — fonte primária',
        year: '1601',
        archiveReference: '43 Eliz. c. 2',
        url: 'https://www.workhouses.org.uk/poorlaws/1601act.shtml',
        transcriptionPt: 'Síntese atribuída: a lei obrigava cada paróquia a tributar os moradores para sustentar os pobres incapazes de trabalhar, arranjar aprendizagem para crianças pobres e fornecer trabalho aos capazes, sob administração de inspetores paroquiais.',
        historicalRelevance: 'Marco da assistência como obrigação legal financiada por imposto, mais de dois séculos antes do socialismo moderno.',
        abntCitation: 'INGLATERRA. An Act for the Relief of the Poor. 43 Eliz. c. 2, 1601.',
        chicagoCitation: 'England. An Act for the Relief of the Poor. 43 Eliz. c. 2, 1601.',
        relatedHistorians: ['Steve Hindle', 'Hugh Cunningham']
      },
      {
        title: 'Discurso de Bismarck sobre o seguro contra acidentes de trabalho (1884)',
        institution: 'German History in Documents and Images (GHDI)',
        documentType: 'Discurso parlamentar — fonte primária',
        year: '1884',
        archiveReference: 'GHDI documento 1809',
        url: 'https://ghdi.ghi-dc.org/sub_document.cfm?document_id=1809',
        transcriptionPt: 'Síntese atribuída: Bismarck defende o seguro obrigatório contra acidentes como dever do Estado e instrumento de integração dos trabalhadores à ordem, no quadro da legislação social de 1883–1889.',
        historicalRelevance: 'Fonte primária do seguro social conservador: proteção como preservação da ordem e contenção socialista.',
        abntCitation: 'BISMARCK, Otto von. Reichstag speech on the law for workers compensation. Berlim, 15 mar. 1884. German History in Documents and Images.',
        chicagoCitation: 'Bismarck, Otto von. Reichstag Speech on the Law for Workers Compensation. Berlin, 1884. GHDI.',
        relatedHistorians: ['Michael Stolleis', 'Gerhard Ritter']
      },
      {
        title: 'A Teoria Geral do Emprego, do Juro e da Moeda (1936)',
        institution: 'Macmillan; texto integral hospedado em duke.edu',
        documentType: 'Obra primária de teoria econômica',
        year: '1936',
        archiveReference: 'Edição original Macmillan, 1936',
        url: 'https://people.duke.edu/~garci/cibertextos/ingles/KEYNES-JM/GENERAL-THEORY/GENERAL-THEORY.HTM',
        transcriptionPt: 'Síntese atribuída: Keynes argumenta que economias capitalistas podem permanecer com desemprego elevado e insuficiência de demanda agregada, defendendo instrumentos fiscais e investimento público para sustentar atividade e emprego.',
        historicalRelevance: 'Fonte primária do keynesianismo macroeconômico, distinto do Welfare State e do assistencialismo.',
        abntCitation: 'KEYNES, John Maynard. The general theory of employment, interest and money. London: Macmillan, 1936.',
        chicagoCitation: 'Keynes, John Maynard. The General Theory of Employment, Interest and Money. London: Macmillan, 1936.',
        relatedHistorians: ['Roger Backhouse', 'Bradley Bateman']
      },
      {
        title: 'Relatório Beveridge — Social Insurance and Allied Services (1942)',
        institution: 'The National Archives (Reino Unido)',
        documentType: 'Relatório oficial — fonte primária',
        year: '1942',
        archiveReference: 'PREM 4/89/2; Cmd 6404',
        url: 'https://www.nationalarchives.gov.uk/explore-the-collection/stories/the-foundation-of-the-nhs/',
        transcriptionPt: 'Síntese atribuída: Beveridge propõe seguridade social unificada, abonos familiares, pleno emprego e serviço nacional de saúde contra cinco gigantes: necessidade, doença, ignorância, miséria habitacional e ociosidade.',
        historicalRelevance: 'Documento fundador do Welfare State britânico do pós-guerra, de autoria de um liberal reformista.',
        abntCitation: 'BEVERIDGE, William. Social insurance and allied services. London: HMSO, 1942.',
        chicagoCitation: 'Beveridge, William. Social Insurance and Allied Services. London: HMSO, 1942.',
        relatedHistorians: ['Christopher Pierson', 'Matthieu Leimgruber']
      },
      {
        title: 'Constituição da República Federativa do Brasil de 1988',
        institution: 'Presidência da República — Planalto',
        documentType: 'Constituição — fonte primária oficial',
        year: '1988',
        archiveReference: 'Artigos 6º e 194 a 204',
        url: 'http://www.planalto.gov.br/ccivil_03/constituicao/constituicao.htm',
        transcriptionPt: 'Síntese atribuída: a Constituição institui a seguridade social como conjunto integrado de saúde, previdência e assistência social, declara a saúde direito de todos e dever do Estado e prevê assistência a quem dela necessitar, independentemente de contribuição.',
        historicalRelevance: 'Base constitucional dos direitos sociais brasileiros, do SUS, da LOAS e das transferências de renda.',
        abntCitation: 'BRASIL. Constituição da República Federativa do Brasil de 1988. Brasília: Presidência da República, 1988.',
        chicagoCitation: 'Brasil. Constituição da República Federativa do Brasil de 1988. Brasília, 1988.',
        relatedHistorians: ['Marta Arretche', 'Sônia Draibe']
      },
      {
        title: 'Lei nº 10.836, de 9 de janeiro de 2004 — Bolsa Família',
        institution: 'Presidência da República — Planalto',
        documentType: 'Lei federal — fonte primária oficial',
        year: '2004',
        archiveReference: 'Lei 10.836/2004',
        url: 'https://www.planalto.gov.br/ccivil_03/_ato2004-2006/2004/lei/l10.836.htm',
        transcriptionPt: 'Síntese atribuída: a lei cria o Programa Bolsa Família, transferência de renda a famílias em pobreza e extrema pobreza, com condicionalidades de educação e saúde.',
        historicalRelevance: 'Documento central do debate brasileiro sobre transferência, dependência, clientelismo e direitos.',
        abntCitation: 'BRASIL. Lei nº 10.836, de 9 de janeiro de 2004. Brasília: Presidência da República, 2004.',
        chicagoCitation: 'Brasil. Lei nº 10.836, de 9 de janeiro de 2004. Brasília, 2004.',
        relatedHistorians: ['Sergei Soares', 'Lena Lavinas']
      }
    ],
    historicalImpact: 'A proteção social tornou-se uma das maiores funções dos Estados contemporâneos e campo permanente de disputa entre conservadores, liberais, social-democratas e outras correntes, com efeitos medidos sobre pobreza, desigualdade, saúde, educação e estabilidade política.',
    quote: {
      text: 'Síntese do capítulo: assistir é antigo; moderno e frágil é converter assistência em direito de cidadania.',
      author: 'Dossiê Soviético — Capítulo Nº 12',
      context: 'Conclusão do capítulo, síntese atribuída, não citação literal de autor histórico'
    }
  }
];

export const getIdeologiasTopicById = (id: number): DossierTopic | undefined => {
  return IDEOLOGIAS_TOPICS.find(t => t.id === id);
};
