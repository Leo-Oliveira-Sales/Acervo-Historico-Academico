export interface TopicCitationEntry {
  number: number;
  author: string;
  category: string;
  quoteText: string;
  originalQuote?: string;
  translation?: string;
  source: string;
  page?: string;
  archiveReference?: string;
  analise?: string;
}

export interface TopicHistoriographicalSynthesis {
  number: number;
  authorOrSchool: string;
  synthesisText: string;
  supportingReference: string;
}

export interface TopicReferenceCategory {
  category: string;
  items: string[];
}

export interface TopicCitationsData {
  title?: string;
  citations: TopicCitationEntry[]; // Bloco I: Citações literais verificadas
  syntheses?: TopicHistoriographicalSynthesis[]; // Bloco II: Sínteses historiográficas e análises interpretativas
  methodologicalNote?: string;
  referenceCategories?: TopicReferenceCategory[]; // Bloco III: Referências bibliográficas consolidadas
  consolidatedReferences?: string[];
  consensosAcademicos?: string;
  controversiasELimitacoesDasFontes?: string;
}

export const TOPIC_CITATIONS_DATABASE: Record<number, TopicCitationsData> = {
  1: {
    title: "Citações Literais Verificadas, Sínteses e Fontes Documentais — Registro nº 01",
    citations: [
      {
        number: 1,
        author: "Vladimir Ilyich Lenin",
        category: "Documento Teórico-Político / Fonte Primária",
        quoteText: "Considerar a questão da Assembleia Constituinte de um ponto de vista formal, jurídico, no âmbito da democracia burguesa habitual, sem levar em conta a guerra de classes e a guerra civil, é uma traição à causa do proletariado [...]. A República dos Sovietes representa não apenas uma forma mais elevada de instituições democráticas, mas também a única forma capaz de assegurar a transição menos dolorosa para o socialismo.",
        source: "LENIN, V. I. \"Tezisy ob Uchreditel'nom Sobranii\" [Teses sobre a Assembleia Constituinte]. Pravda, nº 213, 13 (26) dez. 1917. In: Polnoe Sobranie Sochinenii. 5. ed. Moscou: Izdatel'stvo Politicheskoi Literatury, 1969. t. 35, p. 162–166."
      },
      {
        number: 2,
        author: "Oliver Henry Radkey",
        category: "Análise Estatística-Historiográfica",
        quoteText: "The election was the most impressive display of democracy in Russian history, but it took place in a country already torn apart by social revolution and political paralysis. The Socialist-Revolutionaries won a clear numeric majority of the peasant vote (39.5%), while the Bolsheviks, with 22.5% of the total vote, secured an absolute majority among the industrial workers of Petrograd and Moscow...",
        source: "RADKEY, Oliver H. Russia Goes to the Polls: The Election to the All-Russian Constituent Assembly, 1917. Ithaca: Cornell University Press, 1990. p. 80–84. ISBN 978-0-8014-2390-1."
      },
      {
        number: 3,
        author: "Richard Pipes",
        category: "Escola Liberal-Conservadora",
        quoteText: "The dissolution of the Constituent Assembly on January 6, 1918, was a watershed event in Russian history. By shutting down the only legitimately elected representative body in Russia's history, the Bolsheviks severed the nation's link to constitutional democracy and established a regime of unilateral coercion that relied not on popular mandate, but on police force.",
        source: "PIPES, Richard. The Russian Revolution. New York: Alfred A. Knopf, 1990. p. 553–555. ISBN 978-0-394-50241-0."
      },
      {
        number: 4,
        author: "Alexander Rabinowitch",
        category: "Escola Revisionista / História Social",
        quoteText: "The Bolshevik success in October 1917 was not a simple military coup engineered by a tightly knit band of conspirators led by Lenin. Rather, it was the culmination of a long process of mass radicalization driven by the breakdown of the Provisional Government, economic collapse, and the popular demand for 'All Power to the Soviets'.",
        source: "RABINOWITCH, Alexander. The Bolsheviks Come to Power: The Revolution of 1917 in Petrograd. New York: W. W. Norton & Company, 1976. p. xvii–xxi. ISBN 978-0-393-09220-2."
      },
      {
        number: 5,
        author: "Orlando Figes",
        category: "História Cultural e Social Agrária",
        quoteText: "The closure of the Constituent Assembly was a crucial step in the creation of a dictatorship. The Bolsheviks did not care about parliamentary democracy because they believed they were leading a higher form of democracy—a social revolution. But for the vast majority of the peasantry, who had voted for the SRs, the Assembly was merely a distant institution in Petrograd...",
        source: "FIGES, Orlando. A People's Tragedy: The Russian Revolution, 1891–1924. London: Jonathan Cape / Viking Press, 1996. p. 514–518. ISBN 978-0-14-024364-2."
      }
    ],
    syntheses: [
      {
        number: 1,
        authorOrSchool: "Escola Liberal-Conservadora (Richard Pipes)",
        synthesisText: "Sustenta que a tomada do poder em Outubro de 1917 não decorreu de um levante popular espontâneo, mas de um golpe de Estado estritamente conspiratório e militar, planejado por uma fração revolucionária minoritária. Argumenta que a dissolução armada da Assembleia Constituinte em janeiro de 1918 rompeu definitivamente o vínculo da Rússia com a democracia representativa, fundando um regime baseado na coerção policial unilateral.",
        supportingReference: "PIPES, Richard. The Russian Revolution. New York: Alfred A. Knopf, 1990. cap. 13, p. 553–555."
      },
      {
        number: 2,
        authorOrSchool: "Escola Revisionista e de História Social (Alexander Rabinowitch & Sheila Fitzpatrick)",
        synthesisText: "Argumentam que o crescimento bolchevique em Petrogrado ao longo de 1917 refletiu uma autêntica radicalização de base dos comitês de fábrica e dos regimentos militares descontentes com a prolongação da guerra e a paralisia do Governo Provisório. Ressaltam, contudo, que a subsequente monopolização partidária subverteu a democracia conselhista dos sovietes.",
        supportingReference: "RABINOWITCH, Alexander. The Bolsheviks Come to Power. New York: W. W. Norton, 1976; FITZPATRICK, Sheila. The Russian Revolution. Oxford University Press, 2017."
      },
      {
        number: 3,
        authorOrSchool: "Análise Sociocultural e Dinâmica Agrária (Orlando Figes)",
        synthesisText: "Analisa a revolução como uma tragédia social enraizada no abismo cultural entre a inteligência urbana e a massa camponesa. Uma vez que o campesinato já havia procedido à expropriação direta das terras amparado pelo Decreto sobre a Terra, não demonstrou disposição para defender a Assembleia Constituinte em Petrogrado, permitindo a consolidação do fechamento parlamentar.",
        supportingReference: "FIGES, Orlando. A People's Tragedy: The Russian Revolution, 1891–1924. London: Viking, 1996. p. 514–518."
      }
    ],
    consolidatedReferences: [
      "FIGES, Orlando. A People's Tragedy: The Russian Revolution, 1891–1924. London: Jonathan Cape / Viking Press, 1996. 923 p.",
      "FITZPATRICK, Sheila. The Russian Revolution. 4. ed. Oxford: Oxford University Press, 2017. 256 p.",
      "GARF — Gosudarstvennyi Arkhiv Rossiiskoi Federatsii. Fundo R-1235 e Fundo 1810. Moscou, Rússia.",
      "LENIN, Vladimir Ilyich. Polnoe Sobranie Sochinenii. 5. ed. Moscou: Izdatel'stvo Politicheskoi Literatury, 1969. t. 35 (Outubro de 1917 – Março de 1918). 599 p.",
      "PIPES, Richard. The Russian Revolution. New York: Alfred A. Knopf, 1990. 947 p.",
      "RABINOWITCH, Alexander. The Bolsheviks Come to Power: The Revolution of 1917 in Petrograd. New York: W. W. Norton & Company, 1976. 394 p.",
      "RABINOWITCH, Alexander. The Bolsheviks in Power: The First Year of Soviet Rule in Petrograd. Bloomington: Indiana University Press, 2007. 520 p.",
      "RADKEY, Oliver Henry. Russia Goes to the Polls: The Election to the All-Russian Constituent Assembly, 1917. Ithaca: Cornell University Press, 1990. 171 p.",
      "RGASPI — Rossiiski Gosudarstvennyi Arkhiv Sotsial'no-Politicheskoi Istorii. Fundo 2, Opis 1, Delo 5135 e Delo 5138. Moscou, Rússia."
    ]
  },
  2: {
    title: "Citações Literais Verificadas, Sínteses e Fontes Documentais — Registro nº 02",
    citations: [
      {
        number: 1,
        author: "Vladimir Ilyich Lenin",
        category: "Documento Primário / Telegrama de Penza",
        quoteText: "Telegrama a Kuraev, Bosh, Minkin e outros comunistas de Penza: Camaradas! A insurreição dos kulaks em seus cinco distritos deve ser esmagada sem piedade [...]. Vocês devem dar um exemplo. 1. Enforcar (e digo enforcar publicamente, para que o povo veja) pelo menos 100 kulaks odiados, ricos e sanguessugas...",
        source: "LENIN, Vladimir Ilyich. Telegram to Comrades Kuraev, Bosh, Minkin, and other Penza communists. 11 ago. 1918. Referência arquivística histórica indicada na transcrição: RTsKhIDNI [RGASPI], fundo 2, inventário 1, documento 6898, folhas 1–1 verso. Moscou, Rússia."
      }
    ],
    syntheses: [
      {
        number: 1,
        authorOrSchool: "Análise Institucional e Origens do Terror (Matthew Rendle)",
        synthesisText: "Demonstra que a ineficácia procedimental dos tribunais revolucionários e as pressões da Guerra Civil aceleraram a transição da justiça revolucionária ordinária para o monopólio da coerção policial extraordinária exercido pela Cheka sob Dzerzhinsky.",
        supportingReference: "RENDLE, Matthew. Revolutionary tribunals and the origins of terror in early Soviet Russia. Historical Research, v. 84, n. 226, p. 693–721, 2011."
      },
      {
        number: 2,
        authorOrSchool: "Antecedentes Penais e Genealogia do Gulag (Alan Barenberg & Oleg Khlevniuk)",
        synthesisText: "Concluem que, embora os primeiros campos de concentração de reféns e a segregação penal tenham sido decretados formalmente sob Lenin em 1918, o complexo industrial e econômico do Gulag adquiriu sua amplitude territorial e demográfica de massa apenas durante as reformas do primeiro plano quinquenal sob Stalin.",
        supportingReference: "BARENBERG, Alan. The Gulag: A Very Short Introduction. Oxford University Press, 2024; KHLEVNIUK, Oleg V. The History of the Gulag. Yale University Press, 2004."
      },
      {
        number: 3,
        authorOrSchool: "A Revolta de Kronstadt e o Fim do Pluralismo (Paul Avrich)",
        synthesisText: "Destaca que a insurreição dos marinheiros de Kronstadt em março de 1921 reivindicava eleições livres nos sovietes e a libertação de presos políticos socialistas, e seu esmagamento militar marcou o encerramento deliberado de qualquer espaço para contestação interna à hegemonia bolchevique.",
        supportingReference: "AVRICH, Paul. Kronstadt 1921. Princeton: Princeton University Press, 1970. p. 217–219."
      }
    ],
    methodologicalNote: "As transcrições digitais e edições coletadas (como Collected Works) são essenciais para consulta e localização inicial. Contudo, a pesquisa acadêmica de rigor deve confrontá-las diretamente com fac-símiles, edições críticas e referências arquivísticas originais (como o acervo do RGASPI). As ordens emitidas demonstram decisões políticas e intenções diretas do centro de poder soviético; a comprovação exata de sua execução fática e o cômputo exato de vítimas exigem o cruzamento com dados estatísticos e fontes de arquivo adicionais.",
    referenceCategories: [
      {
        category: "A. Fontes Primárias e Acervos Arquivísticos",
        items: [
          "LENIN, Vladimir Ilyich. Telegram to Yevgenia Bosch. 9 ago. 1918. Publicado em Lenin Collected Works, v. 36, p. 489.",
          "LENIN, Vladimir Ilyich. Telegram to Comrades Kuraev, Bosh, Minkin, and other Penza communists. 11 ago. 1918. Referência arquivística: RTsKhIDNI [RGASPI], fundo 2, inventário 1, documento 6898, folhas 1–1 verso. Moscou, Rússia.",
          "LENIN, Vladimir Ilyich. Telegram to the Penza Gubernia Executive Committee. 12 ago. 1918. Publicado em Lenin Collected Works, v. 36, p. 490."
        ]
      },
      {
        category: "B. Bibliografia Historiográfica Secundária",
        items: [
          "AVRICH, Paul. Kronstadt 1921. Princeton: Princeton University Press, 1970.",
          "BARENBERG, Alan. The origins and evolution of the Stalinist Gulag. In: BARENBERG, Alan. The Gulag: A Very Short Introduction. Oxford: Oxford University Press, 2024. DOI: 10.1093/actrade/9780197548226.003.0002.",
          "FITZPATRICK, Sheila. The Russian Revolution. 4. ed. Oxford: Oxford University Press, 2017. 256 p.",
          "KHLEVNIUK, Oleg V. The History of the Gulag: From Collectivization to the Great Terror. Tradução de Vadim A. Staklo. New Haven: Yale University Press, 2004.",
          "PIPES, Richard. Russia Under the Bolshevik Regime. New York: Vintage Books, 1994. (Originalmente publicado pela Knopf, 1993).",
          "RABINOWITCH, Alexander. The Bolsheviks Come to Power: The Revolution of 1917 in Petrograd. New York: W. W. Norton, 1976.",
          "RABINOWITCH, Alexander. Prelude to Revolution: The Petrograd Bolsheviks and the July 1917 Uprising. Bloomington: Indiana University Press, 1968.",
          "RENDLE, Matthew. Revolutionary tribunals and the origins of terror in early Soviet Russia. Historical Research, v. 84, n. 226, p. 693–721, 2011. DOI: 10.1111/j.1468-2281.2010.00566.x.",
          "THE TAMBOV REVOLT (1920–1921). Slavic Review, v. 25, n. 3, p. 497–512, 1966. DOI: 10.2307/2492859."
        ]
      }
    ]
  },
  3: {
    title: "Citações Literais Verificadas, Sínteses e Fontes Documentais — Registro nº 03",
    citations: [
      {
        number: 1,
        author: "Afirmação Documental 1",
        category: "Stalin e as Listas de Execução do Grande Terror",
        quoteText: "Assinatura pessoal de I. V. Stalin em listas de fuzilamento aprovadas pelo Politburo do VKP(b).",
        source: "Acervo do Arquivo Presidencial da Federação Russa (AP RF), Fundo 3, Inventário 24, Processo 419 (Listas de Fuzilamento, 1937–1938)."
      },
      {
        number: 2,
        author: "Afirmação Documental 2",
        category: "Autorização Formal da Coerção Física",
        quoteText: "Circular do Comitê Central do Partido Comunista autorizando expressamente a aplicação de métodos de coerção física (tortura) nos interrogatórios da NKVD.",
        source: "Rossiiski Gosudarstvennyi Arkhiv Sotsial'no-Politicheskoi Istorii (RGASPI), Fundo 558, Inventário 11, Processo 56 (Circular de 10 de janeiro de 1939)."
      }
    ],
    syntheses: [
      {
        number: 1,
        authorOrSchool: "Escola Totalitária e Vontade Autocrática (Robert Conquest)",
        synthesisText: "Argumenta que o Grande Terror foi deliberadamente concebido e dirigido por Stalin para extirpar qualquer facção potencial de oposição na elite bolchevique e militar, estabelecendo uma autocracia absoluta e incontrastável.",
        supportingReference: "CONQUEST, Robert. The Great Terror: A Reassessment. Oxford: Oxford University Press, 2008."
      },
      {
        number: 2,
        authorOrSchool: "Dinâmica Burocrática e Operações de Massa (Oleg Khlevniuk & Nicolas Werth)",
        synthesisText: "Comprovam, por meio dos registros arquivísticos desclassificados do NKVD, que a Ordem Operacional nº 00447 estabeleceu cotas territoriais estritas de execução (1ª categoria) e de condenação a campos (2ª categoria), resultando no número documentalmente consolidado de 681.692 fuzilamentos no biênio 1937–1938.",
        supportingReference: "KHLEVNIUK, Oleg V. Master of the House. Yale University Press, 2009; RITTERSPORN, G. et al. Les opérations de masse de la Grande Terreur. Paris: IHTP, 2006."
      },
      {
        number: 3,
        authorOrSchool: "Paranoia Geopolítica e Retaguarda de Guerra (Stephen Kotkin & J. Arch Getty)",
        synthesisText: "Enfatizam que a iminência de um cerco bélico internacional em duas frentes motivou a obsessão de Stalin em realizar uma limpeza preventiva radical da retaguarda social e administrativa soviética contra supostos quintas-colunas.",
        supportingReference: "KOTKIN, Stephen. Stalin: Waiting for Hitler, 1929–1941. Penguin Press, 2017; GETTY, J. Arch; NAUMOV, Oleg V. The Road to Terror. Yale University Press, 1999."
      }
    ],
    consolidatedReferences: [
      "CONQUEST, Robert. The Great Terror: A Reassessment. Oxford: Oxford University Press, 2008. 608 p.",
      "FITZPATRICK, Sheila. On Stalin's Team: The Years of Living Dangerously in Soviet Politics. Princeton: Princeton University Press, 2015. 384 p.",
      "GETTY, J. Arch; NAUMOV, Oleg V. The Road to Terror: Stalin and the Self-Destruction of the Bolsheviks, 1932–1939. New Haven: Yale University Press, 1999. 635 p.",
      "JANSEN, Marc; PETROV, Nikita. Stalin's Loyal Executioner: People's Commissar Nikolai Ezhov, 1895–1940. Stanford: Hoover Institution Press, 2002. 274 p.",
      "KHLEVNIUK, Oleg V. Master of the House: Stalin and His Inner Circle. New Haven: Yale University Press, 2009. 336 p.",
      "KOTKIN, Stephen. Stalin: Waiting for Hitler, 1929–1941. New York: Penguin Press, 2017. 1184 p.",
      "RITTERSPORN, Gábor T.; ROGINSKY, Alain; WERTH, Nicolas (org.). Les opérations de masse de la Grande Terreur en URSS, 1937–1938. Paris: Institut d'histoire du temps présent, 2006. 248 p.",
      "ARQUIVO ESTATAL DA FEDERAÇÃO RUSSA (GARF). Fundo R-9401 (NKVD da URSS). Moscou, Rússia.",
      "ARQUIVO DO PRESIDENTE DA FEDERAÇÃO RUSSA (AP RF). Fundo 3, Inventário 24. Moscou, Rússia.",
      "ROSSIISKI GOSUDARSTVENNYI ARKHIV SOTSIAL'NO-POLITICHESKOI ISTORII (RGASPI). Fundo 558, Inventário 11. Moscou, Rússia."
    ]
  },

  101: {
    title: "Citações Literais Verificadas, Sínteses e Fontes Documentais — Registro nº 101",
    citations: [
      {
        number: 1,
        author: "Jonathan Israel",
        category: "Historiografia do Iluminismo Radical / História das Ideias",
        quoteText: "It was Spinoza and Spinozism that constituted the main intellectual backbone of the Radical Enlightenment throughout Europe. Radical Enlightenment was a package of basic values that was democratizing, egalitarian, anti-monarchical, anti-ecclesiastical, and supportive of absolute freedom of thought and expression.",
        source: "ISRAEL, Jonathan I. Radical Enlightenment: Philosophy and the Making of Modernity 1650–1750. Oxford: Oxford University Press, 2001. p. 11–14. ISBN 978-0-19-925456-9."
      },
      {
        number: 2,
        author: "Quentin Skinner",
        category: "Escola de Cambridge / Contextualismo Linguístico",
        quoteText: "To understand the political theories of the early modern period, we must reconstruct the specific normative vocabulary and practical problems that authors were addressing in their own historical context, rather than treating them as timeless answers to abstract philosophical questions.",
        source: "SKINNER, Quentin. The Foundations of Modern Political Thought. Cambridge: Cambridge University Press, 1978. v. 1, p. xi–xv. ISBN 978-0-521-29337-2."
      },
      {
        number: 3,
        author: "Isaiah Berlin",
        category: "Filosofia Política / Historiografia das Ideias",
        quoteText: "Two concepts of liberty exist: negative liberty, which answers the question 'What is the area within which the subject is or should be left to do or be what he is able to do or be, without interference by other persons?'; and positive liberty, which derives from the wish on the part of the individual to be his own master.",
        source: "BERLIN, Isaiah. Two Concepts of Liberty. Oxford: Clarendon Press, 1958. p. 6–12."
      },
      {
        number: 4,
        author: "Gertrude Himmelfarb",
        category: "História Intelectual Comparada",
        quoteText: "There was not one Enlightenment, but several. The French Enlightenment was driven by an ideology of reason and an obsession with destroying religious authority. The British Enlightenment was an enlightenment of social virtues, driven by moral sense and sympathy, while the American Enlightenment was an enlightenment of liberty and constitutionalism.",
        source: "HIMMELFARB, Gertrude. The Roads to Modernity: The British, French, and American Enlightenments. New York: Alfred A. Knopf, 2004. p. 3–18. ISBN 978-1-4000-4236-4."
      },
      {
        number: 5,
        author: "Lynn Hunt",
        category: "História Cultural da Política e Direitos Humanos",
        quoteText: "Human rights are not just an abstract philosophical declaration; they required a cultural transformation of empathy, sparked in large part by the 18th-century novel, which taught individuals to perceive strangers as emotional equals possessing autonomous bodies that must not be tortured or violated.",
        source: "HUNT, Lynn. Inventing Human Rights: A History. New York: W. W. Norton & Company, 2007. p. 26–35. ISBN 978-0-393-06095-9."
      }
    ,
      {
              "number": 6,
              "author": "Kant",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Kant define Iluminismo como saída da menoridade autoimposta e faz da liberdade de uso público da razão a condição do processo, distinguindo-a do uso privado ligado a cargo ou função (KANT, 1784). O trecho inicial e a distinção público/privado foram conferidos no texto público em inglês da Wikisource, tradução de Lewis White Beck indicada na própria página; por isso, uma citação direta curta do lema latino *Sapere aude* é segura, mas a argumentação deve ser citada indiretamente em português, sem atribuir paginação à revista original além do ano e do periódico (KANT, 1784). Leitura especializada: Cassirer (1992) para a arquitetura filosófica; Porter (2001) e Outram (2006) para o contexto prussiano e os limites da acomodação com Frederico II.",
              "source": "Kant (1784) — uso público da razão — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 7,
              "author": "Montesquieu",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Em *Do espírito das leis*, sobretudo no livro XI, Montesquieu associa liberdade política à distribuição de poderes de modo que o poder freie o poder, e não a uma soberania ilimitada de um só órgão (MONTESQUIEU, 1748). A localização por livro e capítulo é verificável em qualquer edição; a edição inglesa de 1750, traduzida por Thomas Nugent e aberta no Internet Archive, confirma título, tradutor, lugar e ano, mas sua paginação não deve ser transplantada para edições portuguesas (MONTESQUIEU, 1750). Não reduzir Montesquieu à fórmula escolar de três poderes: clima, costumes, comércio, religião e formas de governo compõem uma sociologia comparada das leis, com preconceitos de época sobre povos não europeus que devem ser assinalados (OUTRAM, 2006; PORTER, 2001).",
              "source": "Montesquieu (1748) — liberdade como segurança sob leis — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 8,
              "author": "Rousseau",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "No *Contrato social*, livro I, Rousseau parte da liberdade natural e das cadeias sociais para perguntar que ordem pode ser legítima; a resposta passa pelo pacto e pela vontade geral como orientação ao bem comum, distinta da vontade de todos (ROUSSEAU, 1762b). A edição pública do Project Gutenberg, tradução de G. D. H. Cole, foi aberta e confirma autoria, tradutor e estatuto de domínio público nos Estados Unidos; a citação deve ser indireta em português, por livro e capítulo (ROUSSEAU, 1762b). Em *Emílio*, livro V, a educação de Sofia contradiz a universalidade que o próprio Rousseau ajuda a formular; Wollstonecraft (1792) é a crítica contemporânea mais direta, e Scott (2002) explica por que essa contradição é estrutural, não deslize.",
              "source": "Rousseau (1762) — vontade geral e educação contraditória — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 9,
              "author": "Voltaire",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Nas *Cartas inglesas*, Voltaire usa a Inglaterra como contraste para criticar intolerância e absolutismo franceses (VOLTAIRE, 1734). Em *Cândido* (1759), a sátira do otimismo enfrenta terremoto, guerra, Inquisição e escravidão nas Américas, sem oferecer sistema fechado em troca (VOLTAIRE, 1759). No *Tratado sobre a tolerância* (1763), o caso Calas vira argumento público contra fanatismo e justiça confessional (VOLTAIRE, 1763). A edição pública de *Cândido* no Project Gutenberg foi aberta e confirma autoria e domínio público; citações em português devem ser indiretas, por capítulo, salvo conferência em edição portuguesa identificada. Darnton (1996) situa Voltaire no mercado do livro e da polêmica; Porter (2001) registra tanto a campanha tolerante quanto preconceitos do autor.",
              "source": "Voltaire (1734; 1759; 1763) — comparação, sátira e tolerância — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 10,
              "author": "Diderot e d’Alembert",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "O *Discours préliminaire* de d’Alembert apresenta a *Encyclopédie* com dupla ambição: expor ordem e encadeamento dos conhecimentos humanos e, como dicionário arrazoado, dar princípios e detalhes essenciais de cada ciência e arte, liberal ou mecânica (DIDEROT; D’ALEMBERT, 1751-1772). O artigo “Encyclopédie”, de Diderot, no tomo V (1755), formula o projeto de reunir conhecimentos dispersos e transmiti-los à posteridade para que os descendentes, mais instruídos, se tornem também mais virtuosos e felizes — síntese atribuída, a ser citada indiretamente por tomo e verbete, sem página inventada (DIDEROT, 1755). A edição crítica ENCCRE, da Académie des sciences, a partir de exemplar de primeiro tirage da Bibliothèque Mazarine, é a referência pública para conferir volumes, pranchas e verbetes; Darnton (1996) e Chartier (2009) fornecem o método para números em faixa e para recepção.",
              "source": "Diderot e d’Alembert (1751-1772) — saber reorganizado e ofícios dignificados — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 11,
              "author": "Beccaria",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Beccaria sustenta que só as leis podem decretar penas, que a pena deve ser proporcional ao dano social e certa em sua aplicação, e critica tortura e pena de morte nos capítulos dedicados a esses temas (BECCARIA, 1764). A edição inglesa aberta no Internet Archive — *An essay on crimes and punishments*, com comentário atribuído a Voltaire — confirma a estrutura em capítulos e a difusão tradutória, mas sua paginação e sua reordenação não substituem o original italiano; citar por capítulo (BECCARIA, 1764). A influência sobre a Declaração de 1789, artigos 7 a 9, é de gramática jurídica compartilhada, não de cópia simples (FRANÇA, 1789; PORTER, 2001).",
              "source": "Beccaria (1764) — legalidade, proporcionalidade, fim da tortura — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 12,
              "author": "Wollstonecraft",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Wollstonecraft argumenta que mulheres são seres racionais degradados por educação e dependência, e que a virtude e os direitos não têm sexo; dedica capítulos à crítica da opinião reinante sobre o caráter sexual, à degradação produzida por causas sociais e à educação nacional (WOLLSTONECRAFT, 1792). A página pública do Project Gutenberg foi aberta e confirma título completo, autoria, ano de escrita indicado como 1792 e domínio público nos Estados Unidos; citar indiretamente por capítulo, sem paginação da primeira edição (WOLLSTONECRAFT, 1792). Scott (2002) e Hunt (2009) são as leituras especializadas para o paradoxo universal/masculino e para a expansão conflituosa dos direitos. Mary Astell (1694) e Olympe de Gouges (1791) devem acompanhar Wollstonecraft para que ela não pareça isolada (ASTELL, 1694; GOUGES, 1791).",
              "source": "Wollstonecraft (1792) — educação racional e direitos das mulheres — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 13,
              "author": "Condorcet",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "No *Esquisse*, obra póstuma publicada em Paris em 1794-1795, Condorcet organiza a história em dez épocas e, na décima, projeta destruição da desigualdade entre nações, progresso da igualdade dentro de cada povo e aperfeiçoamento real do ser humano (CONDORCET, 1794-1795). A página da Wikisource francesa, a partir de fac-símile da Bibliothèque nationale de France/Gallica, foi aberta e confirma título, autoria, lugar, anos de edição e tábua das épocas; citar por época, sem página inventada (CONDORCET, 1794-1795). Sophie de Grouchy, mulher de Condorcet, filósofa e tradutora, deve ser nomeada no trabalho de preservação e edição póstuma, contra o apagamento habitual (SCOTT, 1996; OUTRAM, 2006). O otimismo de Condorcet, escrito sob proscrição, não é ingenuidade de salão: é aposta normativa em meio ao Terror, e deve ser lido ao lado da abolição de 1794 e de sua reversão em 1802 (FRANÇA, 1794; DUBOIS; GARRIGUS, 2006).",
              "source": "Condorcet (1794-1795) — progresso, igualdade e futuro aberto — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 14,
              "author": "Paine",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Em *Senso comum* (1776), Paine defende independência americana em linguagem acessível e ataque à monarquia hereditária; em *Direitos do homem* (1791-1792), responde a Burke defendendo direitos naturais, constituição escrita e reformas sociais, incluindo educação e alívio da pobreza (PAINE, 1776; PAINE, 1791). A página pública do Project Gutenberg com *The writings of Thomas Paine*, volume 2, foi aberta e confirma autoria, editor Moncure Daniel Conway e domínio público nos Estados Unidos; citar indiretamente por parte e capítulo (PAINE, 1791). Burke (1790) deve ser citado como adversário real, não espantalho: sua defesa da tradição e do preconceito como sabedoria acumulada obrigou Wollstonecraft e Paine a formular melhor a universalidade que defendiam (BURKE, 1790; SCOTT, 1996).",
              "source": "Paine (1776; 1791-1792) — direitos em linguagem popular — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 15,
              "author": "Declarações e devassa",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "A Declaração norte-americana de 1776 foi conferida em transcrição oficial arquivada nos National Archives/White House archives, com data, preâmbulo e lista de queixas (ESTADOS UNIDOS, 1776). A Declaração francesa de 1789 foi conferida no texto oficial do Conseil constitutionnel, artigo por artigo (FRANÇA, 1789). O decreto abolicionista de 4 de fevereiro de 1794 deve ser citado pelo seu teor normativo — abolição nas colônias e cidadania sem distinção de cor — com a ressalva de aplicação desigual e reversão em 1802 (FRANÇA, 1794; DUBOIS; GARRIGUS, 2006). A proclamação haitiana de 1804 foi conferida em tradução de Laurent Dubois e John Garrigus hospedada pela Duke University, com data e lugar de Gonaïves (HAITI, 1804). O auto de devassa de 15 de junho de 1789, transcrito na Wikisource a partir de edição ligada ao Arquivo Nacional, confirma a linguagem acusatória do processo mineiro e exige leitura crítica da fonte judicial (BRASIL, 1789; CHARTIER, 2009).",
              "source": "Declarações e devassa (1776; 1789; 1794; 1804) — textos que fundam e excluem — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
              "number": 16,
              "author": "KANT",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "KANT, Immanuel. “What is Enlightenment?” (1784), tradução de Lewis White Beck indicada na página. Wikisource. Comprova texto integral em inglês, lema *Sapere aude* e distinção entre uso público e privado da razão. Disponível em: https://en.wikisource.org/wiki/What_is_Enlightenment%3F",
              "source": "KANT, Immanuel. “What is Enlightenment?” (1784), tradução de Lewis White Beck indicada na página. Wikisource. Comprova texto integral em inglês, lema *Sapere aude* e distinção entre uso público e privado da razão. Disponível em: https://en.wikisource.org/wiki/What_is_Enlightenment%3F"
      },
      {
              "number": 17,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Déclaration des Droits de l’Homme et du Citoyen de 1789. Conseil constitutionnel, texto oficial artigo por artigo. Comprova artigos 1º a 17, incluindo igualdade de direitos, soberania nacional, liberdade de imprensa e separação de poderes. Disponível em: https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789",
              "source": "FRANÇA. Déclaration des Droits de l’Homme et du Citoyen de 1789. Conseil constitutionnel, texto oficial artigo por artigo. Comprova artigos 1º a 17, incluindo igualdade de direitos, soberania nacional, liberdade de imprensa e separação de poderes. Disponível em: https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789"
      },
      {
              "number": 18,
              "author": "ESTADOS UNIDOS",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "ESTADOS UNIDOS. Declaration of Independence (4 de julho de 1776), transcrição. Arquivo oficial norte-americano. Comprova preâmbulo, queixas contra o rei e declaração de independência. Disponível em: https://georgewbush-whitehouse.archives.gov/independenceday/declaration.html",
              "source": "ESTADOS UNIDOS. Declaration of Independence (4 de julho de 1776), transcrição. Arquivo oficial norte-americano. Comprova preâmbulo, queixas contra o rei e declaração de independência. Disponível em: https://georgewbush-whitehouse.archives.gov/independenceday/declaration.html"
      },
      {
              "number": 19,
              "author": "HAITI",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "HAITI. The Haitian Declaration of Independence (1º de janeiro de 1804), tradução de Laurent Dubois e John Garrigus. Duke University. Comprova texto da proclamação de Dessalines e do ato de independência, com data e Gonaïves. Disponível em: https://today.duke.edu/showcase/haitideclaration/declarationstext.html",
              "source": "HAITI. The Haitian Declaration of Independence (1º de janeiro de 1804), tradução de Laurent Dubois e John Garrigus. Duke University. Comprova texto da proclamação de Dessalines e do ato de independência, com data e Gonaïves. Disponível em: https://today.duke.edu/showcase/haitideclaration/declarationstext.html"
      },
      {
              "number": 20,
              "author": "WOLLSTONECRAFT",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "WOLLSTONECRAFT, Mary. *A vindication of the rights of woman* (1792). Project Gutenberg, eBook 3420, domínio público nos Estados Unidos. Comprova título completo, autoria e acesso ao texto integral. Disponível em: https://m.Gutenberg.org/ebooks/3420",
              "source": "WOLLSTONECRAFT, Mary. *A vindication of the rights of woman* (1792). Project Gutenberg, eBook 3420, domínio público nos Estados Unidos. Comprova título completo, autoria e acesso ao texto integral. Disponível em: https://m.Gutenberg.org/ebooks/3420"
      },
      {
              "number": 21,
              "author": "ROUSSEAU",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "ROUSSEAU, Jean-Jacques. *The social contract & discourses*, tradução de G. D. H. Cole. Project Gutenberg, eBook 46333, domínio público nos Estados Unidos. Comprova autoria, tradutor e acesso ao *Contrato social* e discursos. Disponível em: https://www.gutenberg.org/ebooks/46333",
              "source": "ROUSSEAU, Jean-Jacques. *The social contract & discourses*, tradução de G. D. H. Cole. Project Gutenberg, eBook 46333, domínio público nos Estados Unidos. Comprova autoria, tradutor e acesso ao *Contrato social* e discursos. Disponível em: https://www.gutenberg.org/ebooks/46333"
      },
      {
              "number": 22,
              "author": "VOLTAIRE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "VOLTAIRE. *Candide* (1759). Project Gutenberg, eBook 19942, domínio público nos Estados Unidos. Comprova autoria e acesso ao texto integral em inglês. Disponível em: https://www.gutenberg.org/ebooks/19942",
              "source": "VOLTAIRE. *Candide* (1759). Project Gutenberg, eBook 19942, domínio público nos Estados Unidos. Comprova autoria e acesso ao texto integral em inglês. Disponível em: https://www.gutenberg.org/ebooks/19942"
      },
      {
              "number": 23,
              "author": "PAINE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "PAINE, Thomas. *The writings of Thomas Paine — volume 2 (1779-1792): The Rights of Man*. Project Gutenberg, eBook 3742, domínio público nos Estados Unidos. Comprova autoria, editor e acesso a *Direitos do homem*. Disponível em: https://www.gutenberg.org/ebooks/3742",
              "source": "PAINE, Thomas. *The writings of Thomas Paine — volume 2 (1779-1792): The Rights of Man*. Project Gutenberg, eBook 3742, domínio público nos Estados Unidos. Comprova autoria, editor e acesso a *Direitos do homem*. Disponível em: https://www.gutenberg.org/ebooks/3742"
      },
      {
              "number": 24,
              "author": "CONDORCET",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "CONDORCET. *Esquisse d’un tableau historique des progrès de l’esprit humain* (1794-1795), fac-símile BnF/Gallica transcrito. Wikisource francesa. Comprova título, autoria, Paris, anos de edição, editora Agasse e tábua das dez épocas. Disponível em: https://fr.Wikisource.org/wiki/Livre:Condorcet_Esquisse_d%E2%80%99un_tableau_historique_des_progr%C3%A8s_de_l%E2%80%99esprit_humain.djvu",
              "source": "CONDORCET. *Esquisse d’un tableau historique des progrès de l’esprit humain* (1794-1795), fac-símile BnF/Gallica transcrito. Wikisource francesa. Comprova título, autoria, Paris, anos de edição, editora Agasse e tábua das dez épocas. Disponível em: https://fr.Wikisource.org/wiki/Livre:Condorcet_Esquisse_d%E2%80%99un_tableau_historique_des_progr%C3%A8s_de_l%E2%80%99esprit_humain.djvu"
      },
      {
              "number": 25,
              "author": "BAYLE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "BAYLE, Pierre. *Dictionnaire historique et critique*. Rotterdam: Reinier Leers, 1697. BECCARIA, Cesare. *An essay on crimes and punishments*, edição inglesa com comentário atribuído a Voltaire. Internet Archive, texto integral digitalizado. Comprova estrutura em capítulos, incluindo tortura e pena de morte, e difusão tradutória; paginação dessa edição não deve ser usada para o original. Disponível em: https://archive.org/stream/essayoncrimespun1819becc/essayoncrimespun1819becc_djvu.txt",
              "source": "BAYLE, Pierre. *Dictionnaire historique et critique*. Rotterdam: Reinier Leers, 1697. BECCARIA, Cesare. *An essay on crimes and punishments*, edição inglesa com comentário atribuído a Voltaire. Internet Archive, texto integral digitalizado. Comprova estrutura em capítulos, incluindo tortura e pena de morte, e difusão tradutória; paginação dessa edição não deve ser usada para o original. Disponível em: https://archive.org/stream/essayoncrimespun1819becc/essayoncrimespun1819becc_djvu.txt"
      },
      {
              "number": 26,
              "author": "MONTESQUIEU",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "MONTESQUIEU. *The spirit of laws*, tradução de Thomas Nugent (Londres, 1750), volume I. Internet Archive, texto integral digitalizado. Comprova tradutor, lugar, ano e estrutura em livros; citar o original por livro/capítulo. Disponível em: https://archive.org/stream/bim_eighteenth-century_the-spirit-of-laws-tran_montesquieu-charles-de-_1750_1/bim_eighteenth-century_the-spirit-of-laws-tran_montesquieu-charles-de-_1750_1_djvu.txt",
              "source": "MONTESQUIEU. *The spirit of laws*, tradução de Thomas Nugent (Londres, 1750), volume I. Internet Archive, texto integral digitalizado. Comprova tradutor, lugar, ano e estrutura em livros; citar o original por livro/capítulo. Disponível em: https://archive.org/stream/bim_eighteenth-century_the-spirit-of-laws-tran_montesquieu-charles-de-_1750_1/bim_eighteenth-century_the-spirit-of-laws-tran_montesquieu-charles-de-_1750_1_djvu.txt"
      },
      {
              "number": 27,
              "author": "BRASIL",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "BRASIL. Auto de devassa da Inconfidência Mineira (Vila Rica, 15 de junho de 1789), transcrição. Wikisource, com referência à edição do Arquivo Nacional/UNESCO indicada na página. Comprova abertura formal da devassa mineira e linguagem acusatória; usar com leitura crítica de fonte judicial. Disponível em: https://pt.wikisource.org/wiki/Auto_de_devassa_a_que_mandou_proceder_o_Doutor_Desembargador_Pedro_Jos%C3%A9_Ara%C3%BAjo_de_Saldanha,_em_15_de_junho_de_1789 *Nota sobre a Encyclopédie:* a referência pública recomendada é a edição crítica ENCCRE (Édition Numérique Collaborative et Critique de l’Encyclopédie), da Académie des sciences com a Bibliothèque Mazarine, a partir de exemplar completo de primeiro tirage (17 volumes de texto e 11 de pranchas, 1751-1772). Como o endereço direto da interface não foi aberto nesta verificação, ele não é listado como link conferido; a existência, a base material e os números de volumes foram conferidos em comunicado da Académie des sciences e em apresentação do CNRS localizados na busca, e devem ser citados como referência institucional até abertura direta do endereço final (DARNTON, 1996; CHARTIER, 2009). ---",
              "source": "BRASIL. Auto de devassa da Inconfidência Mineira (Vila Rica, 15 de junho de 1789), transcrição. Wikisource, com referência à edição do Arquivo Nacional/UNESCO indicada na página. Comprova abertura formal da devassa mineira e linguagem acusatória; usar com leitura crítica de fonte judicial. Disponível em: https://pt.wikisource.org/wiki/Auto_de_devassa_a_que_mandou_proceder_o_Doutor_Desembargador_Pedro_Jos%C3%A9_Ara%C3%BAjo_de_Saldanha,_em_15_de_junho_de_1789 *Nota sobre a Encyclopédie:* a referência pública recomendada é a edição crítica ENCCRE (Édition Numérique Collaborative et Critique de l’Encyclopédie), da Académie des sciences com a Bibliothèque Mazarine, a partir de exemplar completo de primeiro tirage (17 volumes de texto e 11 de pranchas, 1751-1772). Como o endereço direto da interface não foi aberto nesta verificação, ele não é listado como link conferido; a existência, a base material e os números de volumes foram conferidos em comunicado da Académie des sciences e em apresentação do CNRS localizados na busca, e devem ser citados como referência institucional até abertura direta do endereço final (DARNTON, 1996; CHARTIER, 2009). ---"
      },
      {
              "number": 28,
              "author": "BAYLE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "BAYLE, Pierre. Obras em Wikisource francês, incluindo Pensées diverses, Dictionnaire e Commentaire philosophique. Disponível em: http://fr.wikisource.org/wiki/Pierre_Bayle. Acesso em: 28 dez. 2026.",
              "source": "BAYLE, Pierre. Obras em Wikisource francês, incluindo Pensées diverses, Dictionnaire e Commentaire philosophique. Disponível em: http://fr.wikisource.org/wiki/Pierre_Bayle. Acesso em: 28 dez. 2026."
      },
      {
              "number": 29,
              "author": "BECCARIA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "BECCARIA, Cesare. Of the punishment of death, capítulo sobre pena de morte em tradução inglesa antiga. University of Texas at Austin. Disponível em: https://www.laits.utexas.edu/poltheory/beccaria/delitti/delitti.c28.html. Acesso em: 28 dez. 2026.",
              "source": "BECCARIA, Cesare. Of the punishment of death, capítulo sobre pena de morte em tradução inglesa antiga. University of Texas at Austin. Disponível em: https://www.laits.utexas.edu/poltheory/beccaria/delitti/delitti.c28.html. Acesso em: 28 dez. 2026."
      },
      {
              "number": 30,
              "author": "CHÂTELET",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "CHÂTELET, Émilie du. Biografia e bibliografia em MacTutor History of Mathematics, University of St Andrews. Disponível em: https://mathshistory.st-andrews.ac.uk/Biographies/Chatelet/. Acesso em: 28 dez. 2026.",
              "source": "CHÂTELET, Émilie du. Biografia e bibliografia em MacTutor History of Mathematics, University of St Andrews. Disponível em: https://mathshistory.st-andrews.ac.uk/Biographies/Chatelet/. Acesso em: 28 dez. 2026."
      },
      {
              "number": 31,
              "author": "CONDORCET",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "CONDORCET, Jean-Antoine-Nicolas de Caritat de. Esquisse d'un tableau historique des progrès de l'esprit humain, edição Daunou de 1795, transcrição a partir de exemplar da BnF/Gallica, cote NUMM-101973, página de discussão e informações da edição. Disponível em: https://fr.wikisource.org/wiki/Discussion:Esquisse_d%E2%80%99un_tableau_historique_des_progr%C3%A8s_de_l%E2%80%99esprit_humain. Acesso em: 28 dez. 2026.",
              "source": "CONDORCET, Jean-Antoine-Nicolas de Caritat de. Esquisse d'un tableau historique des progrès de l'esprit humain, edição Daunou de 1795, transcrição a partir de exemplar da BnF/Gallica, cote NUMM-101973, página de discussão e informações da edição. Disponível em: https://fr.wikisource.org/wiki/Discussion:Esquisse_d%E2%80%99un_tableau_historique_des_progr%C3%A8s_de_l%E2%80%99esprit_humain. Acesso em: 28 dez. 2026."
      },
      {
              "number": 32,
              "author": "GOUGES",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne (1791), texto e apresentação oficial da Assembleia Nacional francesa. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges. Acesso em: 28 dez. 2026.",
              "source": "GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne (1791), texto e apresentação oficial da Assembleia Nacional francesa. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges. Acesso em: 28 dez. 2026."
      },
      {
              "number": 33,
              "author": "SPINOZA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "SPINOZA, Baruch. Obras no Project Gutenberg, incluindo Ethics e Theologico-Political Treatise em tradução de R. H. M. Elwes. Disponível em: https://www.gutenberg.org/ebooks/author/473?sort_order=release_date. Acesso em: 28 dez. 2026.",
              "source": "SPINOZA, Baruch. Obras no Project Gutenberg, incluindo Ethics e Theologico-Political Treatise em tradução de R. H. M. Elwes. Disponível em: https://www.gutenberg.org/ebooks/author/473?sort_order=release_date. Acesso em: 28 dez. 2026."
      },
      {
              "number": 34,
              "author": "WOLLSTONECRAFT",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "WOLLSTONECRAFT, Mary. A vindication of the rights of woman, Project Gutenberg eBook n. 3420. Disponível em: https://www.gutenberg.org/ebooks/3420?ref=goodoil.news. Acesso em: 28 dez. 2026.",
              "source": "WOLLSTONECRAFT, Mary. A vindication of the rights of woman, Project Gutenberg eBook n. 3420. Disponível em: https://www.gutenberg.org/ebooks/3420?ref=goodoil.news. Acesso em: 28 dez. 2026."
      },
      {
              "number": 35,
              "author": "WOLLSTONECRAFT",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "WOLLSTONECRAFT, Mary. Excertos de A vindication of the rights of woman (1792). Hanover College History. Disponível em: https://history.hanover.edu/courses/excerpts/111wollstone.html. Acesso em: 28 dez. 2026.",
              "source": "WOLLSTONECRAFT, Mary. Excertos de A vindication of the rights of woman (1792). Hanover College History. Disponível em: https://history.hanover.edu/courses/excerpts/111wollstone.html. Acesso em: 28 dez. 2026."
      },
      {
              "number": 36,
              "author": "GOUGES",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "GOUGES, Olympe de; WOLLSTONECRAFT, Mary. Textos em Sourcebook for European History since the Reformation. Disponível em: https://pressbooks.palomar.edu/hist106sourcebook/chapter/the-voice-of-women-calling-for-greater-rights/. Acesso em: 28 dez. 2026.",
              "source": "GOUGES, Olympe de; WOLLSTONECRAFT, Mary. Textos em Sourcebook for European History since the Reformation. Disponível em: https://pressbooks.palomar.edu/hist106sourcebook/chapter/the-voice-of-women-calling-for-greater-rights/. Acesso em: 28 dez. 2026."
      },
      {
              "number": 37,
              "author": "KANT",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "KANT, Immanuel. *Was ist Aufklärung?* (1784). Disponível em: https://philarchive.org/archive/FERATQ. Acesso em: 28 dez. 2026.",
              "source": "KANT, Immanuel. *Was ist Aufklärung?* (1784). Disponível em: https://philarchive.org/archive/FERATQ. Acesso em: 28 dez. 2026."
      },
      {
              "number": 38,
              "author": "BECCARIA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "BECCARIA, Cesare. *Dos delitos e das penas* (1764), tradução pública de Farrer. Disponível em: http://archive.org/stream/crimesandpunish00farrgoog/crimesandpunish00farrgoog_djvu.txt. Acesso em: 28 dez. 2026.",
              "source": "BECCARIA, Cesare. *Dos delitos e das penas* (1764), tradução pública de Farrer. Disponível em: http://archive.org/stream/crimesandpunish00farrgoog/crimesandpunish00farrgoog_djvu.txt. Acesso em: 28 dez. 2026."
      },
      {
              "number": 39,
              "author": "FEIJOO",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FEIJOO, Benito Jerónimo. *Teatro crítico universal* (1726-1740). Disponível em: https://www.cervantesvirtual.com/obra-visor/teatro-critico-universal--0/html/fedb1802-82b1-11df-acc7-002185ce6064_2.html. Acesso em: 28 dez. 2026.",
              "source": "FEIJOO, Benito Jerónimo. *Teatro crítico universal* (1726-1740). Disponível em: https://www.cervantesvirtual.com/obra-visor/teatro-critico-universal--0/html/fedb1802-82b1-11df-acc7-002185ce6064_2.html. Acesso em: 28 dez. 2026."
      },
      {
              "number": 40,
              "author": "PAINE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "PAINE, Thomas. *Common sense* (1776). Disponível em: https://www.gutenberg.org/files/147/147-h/147-h.htm. Acesso em: 28 dez. 2026.",
              "source": "PAINE, Thomas. *Common sense* (1776). Disponível em: https://www.gutenberg.org/files/147/147-h/147-h.htm. Acesso em: 28 dez. 2026."
      },
      {
              "number": 41,
              "author": "JEFFERSON",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "JEFFERSON, Thomas. *Declaration of Independence* (1776), texto do National Park Service. Disponível em: https://www.nps.gov/morr/declaration-of-independence.htm. Acesso em: 28 dez. 2026.",
              "source": "JEFFERSON, Thomas. *Declaration of Independence* (1776), texto do National Park Service. Disponível em: https://www.nps.gov/morr/declaration-of-independence.htm. Acesso em: 28 dez. 2026."
      },
      {
              "number": 42,
              "author": "ESTADOS UNIDOS",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "ESTADOS UNIDOS. *Constitution* (1787), cláusulas sobre escravatura. Disponível em: https://housedivided.dickinson.edu/sites/teagle/texts/us-constitution-on-slavery-1787/. Acesso em: 28 dez. 2026.",
              "source": "ESTADOS UNIDOS. *Constitution* (1787), cláusulas sobre escravatura. Disponível em: https://housedivided.dickinson.edu/sites/teagle/texts/us-constitution-on-slavery-1787/. Acesso em: 28 dez. 2026."
      },
      {
              "number": 43,
              "author": "AUTOS DE DEVASSA DA INCONFIDÊNCIA MINEIRA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "AUTOS DE DEVASSA DA INCONFIDÊNCIA MINEIRA, v. 11 (2001). Disponível em: https://ejef.tjmg.jus.br/wp-content/uploads/2022/06/atos_volume-11.pdf. Acesso em: 28 dez. 2026.",
              "source": "AUTOS DE DEVASSA DA INCONFIDÊNCIA MINEIRA, v. 11 (2001). Disponível em: https://ejef.tjmg.jus.br/wp-content/uploads/2022/06/atos_volume-11.pdf. Acesso em: 28 dez. 2026."
      },
      {
              "number": 44,
              "author": "SAINT-DOMINGUE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "SAINT-DOMINGUE. *Constitution of 1801*. Disponível em: https://www.marxists.org/history/haiti/1801/constitution.htm. Acesso em: 28 dez. 2026.",
              "source": "SAINT-DOMINGUE. *Constitution of 1801*. Disponível em: https://www.marxists.org/history/haiti/1801/constitution.htm. Acesso em: 28 dez. 2026."
      },
      {
              "number": 45,
              "author": "HAITI",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "HAITI. *Constitution of Hayti* (1805). Disponível em: https://www.college.columbia.edu/sites/default/files/1805 Haitian Constitution.pdf. Acesso em: 28 dez. 2026.",
              "source": "HAITI. *Constitution of Hayti* (1805). Disponível em: https://www.college.columbia.edu/sites/default/files/1805 Haitian Constitution.pdf. Acesso em: 28 dez. 2026."
      }
    ],
    syntheses: [
      {
        number: 1,
        authorOrSchool: "Iluminismo Radical vs. Moderado (Jonathan Israel)",
        synthesisText: "Demonstra documentalmente que o Iluminismo esteve dividido em duas matrizes conflitantes: a vertente Radical (derivada de Spinoza), que propunha a democracia laica, o igualitarismo e os direitos humanos universais, e a vertente Moderada (Locke, Voltaire, Montesquieu), que tentava conciliar a razão filosófica com o absolutismo esclarecido e o cristianismo providencial.",
        supportingReference: "ISRAEL, Jonathan. Radical Enlightenment. Oxford University Press, 2001; Democratic Enlightenment. Oxford University Press, 2011."
      },
      {
        number: 2,
        authorOrSchool: "Contextualismo Linguístico de Cambridge (Quentin Skinner & J.G.A. Pocock)",
        synthesisText: "Recusa as abordagens anacrônicas do Iluminismo, mostrando como os conceitos de contrato social, virtude cívica e direito natural operavam como respostas linguísticas situadas em debates específicos contra o absolutismo dinástico e a corrupção financeira das monarquias europeias.",
        supportingReference: "SKINNER, Quentin. Liberty Before Liberalism. Cambridge University Press, 1998; POCOCK, J.G.A. The Machiavellian Moment. Princeton University Press, 1975."
      },
      {
        number: 3,
        authorOrSchool: "Crítica do Monismo e Pluralismo Trágico (Isaiah Berlin)",
        synthesisText: "Identifica o risco de totalitarismo em abordagens monistas do Iluminismo que assumem que todos os valores desejáveis (liberdade, igualdade, justiça, ordem) podem ser harmonizados racionalmente sem conflito. Berlin defende o pluralismo ético e a primazia da liberdade negativa contra coerções utópicas.",
        supportingReference: "BERLIN, Isaiah. Freedom and Its Betrayal. Princeton University Press, 2002."
      }
    ,
      {
              "number": 4,
              "authorOrSchool": "Ponte 1 — síntese historiográfica da expansão",
              "synthesisText": "Se o capítulo começou com razão, ciência e tolerância, é preciso não deixar que esses temas flutuem acima das pessoas concretas que podiam ou não exercê-los. Spinoza (1670), Newton (1687) e Locke (1689) deslocaram autoridades — Escritura, escolástica, direito divino —, mas o sujeito que emergia dessa deslocação era, com frequência, masculino, proprietário, europeu e cristão ou deísta. Mary Astell (1694) já perguntava por que, se a razão era comum, a educação das mulheres era tratada como ornamento; Émilie du Châtelet fazia ciência newtoniana sem que isso lhe garantisse lugar institucional equivalente; Wollstonecraft (1792) e Olympe de Gouges (1791) transformaram a pergunta em exigência de direitos (ASTELL, 1694; GOUGES, 1791; WOLLSTONECRAFT, 1792; SCOTT, 1996). A ponte é esta: o Iluminismo deve ser lido simultaneamente como expansão real do criticável e como fronteira disputada do humano reconhecido.",
              "supportingReference": "Referências citadas em ABNT no próprio texto da ponte; lista completa em consolidatedReferences."
      },
      {
              "number": 5,
              "authorOrSchool": "Ponte 2 — síntese historiográfica da expansão",
              "synthesisText": "Entre a *Encyclopédie* (1751-1772), *Emílio* e o *Contrato social* (1762), Beccaria (1764) e as declarações de 1776 e 1789, não há uma flecha única chamada “influência”. Há censura e contrabando, preços e bibliotecas, salões e academias, guerras e crises fiscais, fome e medo, traduções que reordenam capítulos e leitores que usam um texto para fins opostos aos do autor (DARNTON, 1996; CHARTIER, 2009). Por isso, o capítulo deve evitar tanto o idealismo — livros causam revoluções — quanto o materialismo preguiçoso — ideias não importam. Importam como linguagens disponíveis, como legitimação e como acusação: quando escravizados em Saint-Domingue, mulheres em Paris e Londres, conjurados em Minas e artesãos na Bahia de 1798 falam em liberdade, cidadania e direitos, eles não repetem Paris; eles forçam essas palavras a significar mais do que seus primeiros usuários pretendiam (HUNT, 2009; FICK, 1990; DUBOIS; GARRIGUS, 2006).",
              "supportingReference": "Referências citadas em ABNT no próprio texto da ponte; lista completa em consolidatedReferences."
      },
      {
              "number": 6,
              "authorOrSchool": "Ponte 3 — síntese historiográfica da expansão",
              "synthesisText": "A mesma razão que criticava suplícios e fanatismo também organizou mercados, impérios e administrações coloniais. Smith (1776) analisou a riqueza das nações em um mundo de comércio atlântico escravista; declarações de direitos coexistiram com escravidão legal; monarquias ditas esclarecidas reformaram códigos e, ao mesmo tempo, partilharam a Polônia, censuraram livros e mantiveram colônias (SMITH, 1776; OUTRAM, 2006; PORTER, 2001). Essa não é uma objeção externa ao Iluminismo, vinda de um século posterior: foi percebida por contemporâneos, de Swift (1726) a Wollstonecraft (1792), de abolicionistas a insurgentes haitianos. Um capítulo acadêmico deve sustentar as duas verdades sem as anular: houve ganhos reais de liberdade de pensamento, legalidade penal, tolerância e educação; houve, no mesmo processo, racionalizações de dominação que esses ganhos ajudaram, depois, a contestar.",
              "supportingReference": "Referências citadas em ABNT no próprio texto da ponte; lista completa em consolidatedReferences."
      }
    ],
    consolidatedReferences: [
      "BERLIN, Isaiah. Four Essays on Liberty. Oxford: Oxford University Press, 1969. 216 p.",
      "HIMMELFARB, Gertrude. The Roads to Modernity: The British, French, and American Enlightenments. New York: Alfred A. Knopf, 2004. 284 p.",
      "HUNT, Lynn. Inventing Human Rights: A History. New York: W. W. Norton & Company, 2007. 272 p.",
      "ISRAEL, Jonathan I. Radical Enlightenment: Philosophy and the Making of Modernity 1650–1750. Oxford: Oxford University Press, 2001. 810 p.",
      "ISRAEL, Jonathan I. Democratic Enlightenment: Philosophy, Revolution, and Human Rights 1750–1790. Oxford: Oxford University Press, 2011. 1024 p.",
      "KANT, Immanuel. Beantwortung der Frage: Was ist Aufklärung?. Berlinische Monatsschrift, v. 4, p. 481–494, dez. 1784.",
      "LOCKE, John. Two Treatises of Government. Ed. Peter Laslett. Cambridge: Cambridge University Press, 1988. 464 p.",
      "MONTESQUIEU, Charles de Secondat, Barão de. De l’esprit des loix. Genebra: Barrillot & Fils, 1748. 2 v.",
      "POCOCK, J. G. A. The Machiavellian Moment: Florentine Political Thought and the Atlantic Republican Tradition. Princeton: Princeton University Press, 1975. 602 p.",
      "ROUSSEAU, Jean-Jacques. Du contrat social; ou, Principes du droit politique. Amsterdã: Marc-Michel Rey, 1762. 324 p.",
      "SKINNER, Quentin. The Foundations of Modern Political Thought. Cambridge: Cambridge University Press, 1978. 2 v."
    ,
      "DESCARTES, René. *Discurso do Método*. 1637.",
      "HOBBES, Thomas. *Leviatã*. 1651.",
      "HUME, David. *A Treatise of Human Nature*. 1739–1740.",
      "KANT, Immanuel. *Resposta à Pergunta: Que é Esclarecimento?* 1784.",
      "LOCKE, John. *Two Treatises of Government*. 1689–1690.",
      "LOCKE, John. *A Letter Concerning Toleration*. 1689.",
      "MONTESQUIEU, Charles de Secondat. *De l'esprit des lois*. 1748.",
      "NEWTON, Isaac. *Philosophiæ Naturalis Principia Mathematica*. 1687.",
      "POCOCK, J. G. A. *The Machiavellian Moment*. 1975. [Nota de classificação: obra historiográfica de 1975, aqui registrada também na seção II; mantida nesta lista por expansão, sem exclusão, para não perder a referência original.]",
      "ROUSSEAU, Jean-Jacques. *Discours sur l'origine et les fondements de l'inégalité parmi les hommes*. 1755.",
      "ROUSSEAU, Jean-Jacques. *Du contrat social*. 1762.",
      "SMITH, Adam. *The Theory of Moral Sentiments*. 1759.",
      "SMITH, Adam. *An Inquiry into the Nature and Causes of the Wealth of Nations*. 1776.",
      "SPINOZA, Baruch. *Tractatus Theologico-Politicus*. 1670.",
      "VOLTAIRE. *Lettres philosophiques*. 1734.",
      "VOLTAIRE. *Traité sur la tolérance*. 1763.",
      "DIDEROT, Denis; D'ALEMBERT, Jean le Rond (org.). *Encyclopédie*. Paris, 1751–1772.",
      "BERLIN, Isaiah. *Four Essays on Liberty*. Oxford: Oxford University Press, 1969.",
      "HABERMAS, Jürgen. *The Structural Transformation of the Public Sphere*. Cambridge: MIT Press, 1989.",
      "HIMMELFARB, Gertrude. *The Roads to Modernity: The British, French, and American Enlightenments*. New York: Vintage, 2005.",
      "ISRAEL, Jonathan I. *Enlightenment Contested: Philosophy, Modernity, and the Emancipation of Man 1670–1752*. Oxford: Oxford University Press, 2006.",
      "SKINNER, Quentin. *The Foundations of Modern Political Thought*. 2 vols. Cambridge: Cambridge University Press, 1978.",
      "SKINNER, Quentin. *Liberty Before Liberalism*. Cambridge: Cambridge University Press, 1998.",
      "TUCK, Richard. *Natural Rights Theories: Their Origin and Development*. Cambridge: Cambridge University Press, 1979.",
      "DUNN, John. *The Political Thought of John Locke*. Cambridge: Cambridge University Press, 1969.",
      "LASLETT, Peter. *Introduction to Two Treatises of Government*. Cambridge: Cambridge University Press, 1988.",
      "TAYLOR, Charles. *Sources of the Self: The Making of the Modern Identity*. Cambridge: Harvard University Press, 1989.",
      "OUTRAM, Dorinda. *The Enlightenment*. Cambridge: Cambridge University Press, 1995.",
      "PORTER, Roy. *The Enlightenment*. London: Macmillan, 1990.",
      "GAY, Peter. *The Enlightenment: An Interpretation*. 2 vols. New York: W. W. Norton, 1966–1969.",
      "HAAKONSSEN, Knud (org.). *The Cambridge History of Eighteenth-Century Philosophy*. Cambridge: Cambridge University Press, 2006.",
      "ESTADOS UNIDOS. *Declaration of Independence*. Filadélfia, 4 jul. 1776.",
      "ESTADOS UNIDOS. *Constitution of the United States*. Filadélfia, 1787.",
      "FRANÇA. *Déclaration des droits de l'homme et du citoyen*. Paris, 26 ago. 1789.",
      "GOUGES, Olympe de. *Déclaration des droits de la femme et de la citoyenne*. Paris: [s. n.], 1791.",
      "WOLLSTONECRAFT, Mary. *A vindication of the rights of woman*. London: J. Johnson, 1792.",
      "SCOTT, Joan Wallach. *Only paradoxes to offer: French feminists and the rights of man*. Cambridge, MA: Harvard University Press, 1996. [Nos complementos a autora é citada também como SCOTT, 2002; divergência de ano registrada por adição desta nota, sem excluir a referência de 1996.]",
      "HUNT, Lynn. *A invenção dos direitos humanos: uma história*. Tradução de Rosaura Eichenberg. São Paulo: Companhia das Letras, 2009.",
      "ASTELL, Mary. *A serious proposal to the ladies*. London: R. Wilkin, 1694.",
      "BAKER, Keith Michael. *Condorcet: from natural philosophy to social mathematics*. Chicago: University of Chicago Press, 1975.",
      "BAYLE, Pierre. *Pensées diverses écrites à un docteur de Sorbonne à l'occasion de la comète qui parut au mois de décembre 1680*. Rotterdam: Reinier Leers, 1682.",
      "BAYLE, Pierre. *Commentaire philosophique sur ces paroles de Jésus-Christ: contrain-les d'entrer*. Amsterdam: Abraham Wolfgang, 1686.",
      "BAYLE, Pierre. *Dictionnaire historique et critique*. Rotterdam: Reinier Leers, 1697.",
      "BECCARIA, Cesare. *Dei delitti e delle pene*. Livorno: [s.n.], 1764.",
      "CHÂTELET, Émilie du. *Prefácio à tradução de The fable of the bees, de Bernard Mandeville*. Manuscrito, c. 1735.",
      "CHÂTELET, Émilie du. *Institutions de physique*. Paris: Prault, 1740.",
      "CHÂTELET, Émilie du. *Principes mathématiques de la philosophie naturelle*, tradução comentada de Isaac Newton. Paris: Desaint; Saillant, 1759.",
      "CHÂTELET, Émilie du. *Discours sur le bonheur*. In: *Opuscules philosophiques et littéraires*. Paris: [s.n.], 1779.",
      "CHARTIER, Roger. *A ordem dos livros*. Brasília: Editora Universidade de Brasília, 1994.",
      "CONDORCET, Jean-Antoine-Nicolas de Caritat de. *Essai sur l'application de l'analyse à la probabilité des décisions rendues à la pluralité des voix*. Paris: Imprimerie Royale, 1785.",
      "CONDORCET, Jean-Antoine-Nicolas de Caritat de. Sur l'admission des femmes au droit de cité. *Journal de la Société de 1789*, Paris, n. 5, 1790.",
      "CONDORCET, Jean-Antoine-Nicolas de Caritat de. *Rapport et projet de décret sur l'organisation générale de l'instruction publique*. Paris: Imprimerie Nationale, 1792.",
      "CONDORCET, Jean-Antoine-Nicolas de Caritat de. *Esquisse d'un tableau historique des progrès de l'esprit humain*. Paris: Agasse, 1795.",
      "DARNTON, Robert. *O iluminismo como negócio*. São Paulo: Companhia das Letras, 1996.",
      "EDELSTEIN, Dan. *The Enlightenment: a genealogy*. Chicago: University of Chicago Press, 2010.",
      "FOUCAULT, Michel. *Surveiller et punir*. Paris: Gallimard, 1975.",
      "GALIANI, Ferdinando. *Dialogues sur le commerce des blés*. London: [s.n.], 1770.",
      "GEOFFRIN, Marie-Thérèse Rodet. *Correspondência e relatos de salão*. Paris, c. 1750-1777. Textos reunidos em edições posteriores de correspondência do século XVIII.",
      "GOODMAN, Dena. *The Republic of Letters: a cultural history of the French Enlightenment*. Ithaca: Cornell University Press, 1994.",
      "HABERMAS, Jürgen. *Strukturwandel der Öffentlichkeit*. Neuwied: Luchterhand, 1962.",
      "ISRAEL, Jonathan. *Radical Enlightenment: philosophy and the making of modernity 1650-1750*. Oxford: Oxford University Press, 2001.",
      "ISRAEL, Jonathan. Spinoza and Spinozism in the Western Enlightenment: the latest turns in the controversy. *Araucaria*, Sevilla, v. 20, n. 40, p. 41-57, 2018. Disponível em: https://institucional.us.es/revistas/Araucaria/40/2.%20Israel.pdf. Acesso em: 28 dez. 2026.",
      "LANDES, Joan B. *Women and the public sphere in the age of the French Revolution*. Ithaca: Cornell University Press, 1988.",
      "LENNON, Thomas M.; HICKSON, Michael. Pierre Bayle. In: ZALTA, Edward N. (ed.). *Stanford Encyclopedia of Philosophy*. Summer 2006 Edition. Disponível em: https://plato.stanford.edu/archIves/sum2006/entries/bayle/. Acesso em: 28 dez. 2026.",
      "LESPINASSE, Julie de. *Lettres*. Paris: Collin, 1809.",
      "LILTI, Antoine. Comment écrit-on l'histoire intellectuelle des Lumières? *Annales*, Paris, v. 64, n. 1, p. 171-206, 2009.",
      "MARX, Karl. *Das Kapital*. Hamburg: Otto Meissner, 1867. v. 1.",
      "MEEK, Ronald L. *The economics of physiocracy*. London: Allen & Unwin, 1962.",
      "MOREAU, Pierre-François. *Spinoza: l'expérience et l'éternité*. Paris: Presses Universitaires de France, 1994.",
      "MOYN, Samuel. Mind the Enlightenment. *The Nation*, New York, 12 maio 2010.",
      "NADLER, Steven. *Spinoza: a life*. Cambridge: Cambridge University Press, 1999.",
      "NEWTON, Isaac. *Philosophiae naturalis principia mathematica*. 3. ed. London: Guil. et Joh. Innys, 1726.",
      "POULAIN DE LA BARRE, François. *De l'égalité des deux sexes*. Paris: Jean Du Puis, 1673.",
      "QUESNAY, François. *Tableau économique*. Versailles: Imprimerie Royale, 1758.",
      "QUESNAY, François. Le despotisme de la Chine. *Éphémérides du citoyen*, Paris, 1767.",
      "SMITH, Adam. *An inquiry into the nature and causes of the wealth of nations*. London: W. Strahan; T. Cadell, 1776.",
      "SPINOZA, Baruch. Carta a Henry Oldenburg, 1665. In: *Correspondência*. Edições posteriores das obras completas.",
      "SPINOZA, Baruch. *Tractatus theologico-politicus*. Hamburg [Amsterdam]: Henricus Kunraht [Jan Rieuwertsz], 1670.",
      "SPINOZA, Baruch. *Ethica ordine geometrico demonstrata*. In: *Opera posthuma*. Amsterdam: Jan Rieuwertsz, 1677.",
      "TERRALL, Mary. Émilie du Châtelet and the gendering of science. *History of Science*, London, v. 33, p. 283-310, 1995.",
      "TODD, Janet. *Mary Wollstonecraft: a revolutionary life*. London: Weidenfeld & Nicolson, 2000.",
      "TURGOT, Anne-Robert-Jacques. *Réflexions sur la formation et la distribution des richesses*. Manuscrito de 1766; publicado em Éphémérides du citoyen, 1769-1770.",
      "TURGOT, Anne-Robert-Jacques. *Lettres sur la liberté du commerce des grains*. 1770. In: obras e correspondência editadas posteriormente.",
      "WOLLSTONECRAFT, Mary. *A vindication of the rights of woman: with strictures on political and moral subjects*. London: J. Johnson, 1792.",
      "AUTOS DE DEVASSA DA INCONFIDÊNCIA MINEIRA: complementação documental. Ouro Preto: MinC-IPHAN-Museu da Inconfidência, 2001. v. 11. Disponível em: https://ejef.tjmg.jus.br/wp-content/uploads/2022/06/atos_volume-11.pdf. Acesso em: 28 dez. 2026.",
      "BAILYN, Bernard. *The ideological origins of the American Revolution*. Cambridge: Harvard University Press, 1967.",
      "BECCARIA, Cesare. *Dei delitti e delle pene*. Livorno: [s.n.], 1764. Edição pública consultada: *Crimes and punishments*, tradução de James Anson Farrer. Londres: Chatto & Windus, 1880. Disponível em: http://archive.org/stream/crimesandpunish00farrgoog/crimesandpunish00farrgoog_djvu.txt. Acesso em: 28 dez. 2026.",
      "BLANNING, Tim. *Frederick the Great: king of Prussia*. London: Allen Lane, 2016.",
      "BOLUFER PERUGA, Mónica. Women in patriotic societies: a Spanish debate in a European context. In: JAFFEE, Catherine M.; MARTÍN-VALDEPEÑAS YAGÜE, Elisa (ed.). *Society women and enlightened charity in Spain: the Junta de Damas de Honor y Mérito, 1787-1823*. Baton Rouge: Louisiana State University Press, 2022. p. 19-36. Disponível em: https://roderic.uv.es/rest/api/core/bitstreams/469b2cf1-0930-495a-b5ff-156731e25af3/content. Acesso em: 28 dez. 2026.",
      "BRANDÃO, Ceila Ferreira. Mulher e literatura no Século das Luzes ou reflexões sobre historiografia literária. *Revista LitCult*, [s.d.]. Disponível em: https://litcult.net.br/mulher-e-literatura-no-seculo-das-luzes-ou-reflexoes-sobre-historiografia-literaria/. Acesso em: 28 dez. 2026.",
      "BUCK-MORSS, Susan. Hegel and Haiti. *Critical Inquiry*, Chicago, v. 26, n. 4, p. 821-865, 2000.",
      "CAPRA, Carlo. *I progressi della ragione: vita di Pietro Verri*. Bologna: Il Mulino, 2002.",
      "CLARK, Christopher. *Iron kingdom: the rise and downfall of Prussia, 1600-1947*. Cambridge: Harvard University Press, 2006.",
      "DUBOIS, Laurent. *Avengers of the New World: the story of the Haitian Revolution*. Cambridge: Harvard University Press, 2004.",
      "ESTADOS UNIDOS. *Constitution of the United States*. Philadelphia, 1787. Cláusulas sobre escravatura transcritas em: DICKINSON COLLEGE. US Constitution on slavery (1787). Disponível em: https://housedivided.dickinson.edu/sites/teagle/texts/us-constitution-on-slavery-1787/. Acesso em: 28 dez. 2026.",
      "EZE, Emmanuel Chukwudi (ed.). *Race and the Enlightenment: a reader*. Oxford: Blackwell, 1997.",
      "FEIJOO, Benito Jerónimo. *Teatro crítico universal*. Madrid: Imprenta de Lorenzo Francisco Mojados, 1726-1740. Edição digital: Biblioteca Virtual Miguel de Cervantes. Disponível em: https://www.cervantesvirtual.com/obra-visor/teatro-critico-universal--0/html/fedb1802-82b1-11df-acc7-002185ce6064_2.html. Acesso em: 28 dez. 2026.",
      "FILANGIERI, Gaetano. *La scienza della legislazione*. Napoli: Stamperia Raimondiana, 1780-1785.",
      "FRANKLIN, Benjamin. *The autobiography of Benjamin Franklin*. London: J. Parsons, 1793.",
      "FRENCH LIBRARY. Warrior women: heroines of the Haitian Revolution. Boston, 8 mar. 2022. Disponível em: https://frenchlibrary.org/blog/2022/03/08/blog-warrior-women-and-heroines-of-the-haitian-revolution/. Acesso em: 28 dez. 2026.",
      "GAY, Peter. *The Enlightenment: an interpretation: the rise of modern paganism*. New York: Knopf, 1966.",
      "GEGGUS, David Patrick. *Haitian Revolutionary studies*. Bloomington: Indiana University Press, 2002.",
      "GENOVESI, Antonio. *Delle lezioni di commercio o sia d'economia civile*. Napoli: Fratelli Simone, 1765-1767.",
      "HAITI. *Constitution of Hayti*. 1805. Tradução publicada no *New-York Evening Post*, 15 jul. 1805. Disponível em: https://www.college.columbia.edu/sites/default/files/1805 Haitian Constitution.pdf. Acesso em: 28 dez. 2026.",
      "HIRSCH, Irene. A tradução e a Inconfidência Mineira. *Tradução em Revista*, Rio de Janeiro, n. 7, 2008. Disponível em: https://www.maxwell.vrac.puc-rio.br/12699/12699.PDF. Acesso em: 28 dez. 2026.",
      "ISAACSON, Walter. *Benjamin Franklin: an American life*. New York: Simon & Schuster, 2003.",
      "JEFFERSON, Thomas. *Declaration of Independence*. Philadelphia: Congresso Continental, 1776. Texto: NATIONAL PARK SERVICE. Declaration of Independence text. Disponível em: https://www.nps.gov/morr/declaration-of-independence.htm. Acesso em: 28 dez. 2026.",
      "JOVELLANOS, Gaspar Melchor de. *Informe de la Sociedad Económica de esta Corte al Real y Supremo Consejo de Castilla en el expediente de ley agraria*. Madrid: Imprenta de Sancha, 1795.",
      "KANT, Immanuel. Beantwortung der Frage: Was ist Aufklärung? *Berlinische Monatsschrift*, Berlin, v. 4, n. 12, p. 481-494, dez. 1784. Tradução pública consultada: PHILARCHIVE. Disponível em: https://philarchive.org/archive/FERATQ. Acesso em: 28 dez. 2026.",
      "LEHNER, Ulrich L. *The Catholic Enlightenment: the forgotten history of a global movement*. Oxford: Oxford University Press, 2016.",
      "LESSING, Gotthold Ephraim. *Nathan der Weise*. Berlin: Christian Friedrich Voss, 1779.",
      "MAXWELL, Kenneth. *Pombal, paradox of the Enlightenment*. Cambridge: Cambridge University Press, 1995.",
      "MELLO E SOUZA, Laura de. *O diabo e a Terra de Santa Cruz* e estudos sobre a Inconfidência Mineira. São Paulo: Companhia das Letras, 2006.",
      "MENDELSSOHN, Moses. *Jerusalem, oder über religiöse Macht und Judentum*. Berlin: Friedrich Maurer, 1783.",
      "MENDOZA, Breny. Coloniality of gender and power: from postcoloniality to decoloniality. In: DISCH, Lisa; HAWKESWORTH, Mary (ed.). *The Oxford handbook of feminist theory*. Oxford: Oxford University Press, 2018.",
      "MORGAN, Edmund S. *American slavery, American freedom: the ordeal of colonial Virginia*. New York: W. W. Norton, 1975.",
      "NISBET, Hugh Barr. *Gotthold Ephraim Lessing: his life, works, and thought*. Oxford: Oxford University Press, 2013.",
      "PAINE, Thomas. *Common sense*. Philadelphia: W. & T. Bradford, 1776. Disponível em: https://www.gutenberg.org/files/147/147-h/147-h.htm. Acesso em: 28 dez. 2026.",
      "PAINE, Thomas. *Rights of man*. London: J. S. Jordan, 1791-1792.",
      "POCOCK, J. G. A. *Barbarism and religion*. Cambridge: Cambridge University Press, 2008. v. 5-6.",
      "RAYNAL, Guillaume-Thomas. *Histoire philosophique et politique des établissements et du commerce des Européens dans les deux Indes*. Amsterdam: [s.n.], 1770.",
      "ROBERTSON, John. *The case for the Enlightenment: Scotland and Naples, 1680-1760*. Cambridge: Cambridge University Press, 2005.",
      "ROSA, Teresa da Fonseca. O Iluminismo e a expulsão dos jesuítas do Império Português: as reformas pombalinas e o plano dos estudos menores. *Revista de História Regional*, Ponta Grossa, v. 19, n. 2, p. 361-383, 2014. DOI: 10.5212/Rev.Hist.Reg.v.19i2.0007. Disponível em: https://revistas.uepg.br/index.php/rhr/pt_BR/article/download/7091/4337/24108. Acesso em: 28 dez. 2026.",
      "SAINT-DOMINGUE. *Constitution of 1801*. Cap-Français, 1801. Tradução pública consultada. Disponível em: https://www.marxists.org/history/haiti/1801/constitution.htm. Acesso em: 28 dez. 2026.",
      "SMITHSONIAN INSTITUTION. Smithsonian's National Portrait Gallery recognizes women of achievement in the early Republic. Washington, 27 mar. 2012. Disponível em: https://www.si.edu/newsdesk/releases/smithsonian-s-national-portrait-gallery-recognizes-women-achievement-early-republic. Acesso em: 28 dez. 2026.",
      "SORKIN, David. *Moses Mendelssohn and the religious Enlightenment*. Berkeley: University of California Press, 1996.",
      "SORKIN, David. *The religious Enlightenment: Protestants, Jews, and Catholics from London to Vienna*. Princeton: Princeton University Press, 2008.",
      "TRIBE, Keith. *Governing economy: the reformation of German economic discourse, 1750-1840*. Cambridge: Cambridge University Press, 1988.",
      "TROUILLOT, Michel-Rolph. *Silencing the past: power and the production of history*. Boston: Beacon Press, 1995.",
      "VENTURI, Franco. *Settecento riformatore*. Torino: Einaudi, 1969-1990. 5 v.",
      "VERRI, Pietro (ed.). *Il Caffè*. Milano: [s.n.], 1764-1766.",
      "VERRI, Pietro. *Meditazioni sulla economia politica*. Livorno: [s.n.], 1771.",
      "VIERHAUS, Rudolf. *Deutschland im Zeitalter des Absolutismus, 1648-1763*. Göttingen: Vandenhoeck & Ruprecht, 1987.",
      "VILLALTA, Luiz Carlos. Reformismo ilustrado, censura e práticas de leitura: usos do livro na América portuguesa. 2006. Tese e estudos sobre bibliotecas coloniais e Inconfidência Mineira.",
      "WAKEFIELD, Andre. *The disordered police state: German cameralism as science and practice*. Chicago: University of Chicago Press, 2009.",
      "WOOD, Gordon S. *The radicalism of the American Revolution*. New York: Knopf, 1991.",
      "ASTELL, Mary. *A serious proposal to the ladies, for the advancement of their true and greatest interest*. London: Richard Wilkin, 1694.",
      "BRASIL. Auto de devassa da Inconfidência Mineira. Vila Rica, 15 jun. 1789. Transcrição disponível na Wikisource, com referência à edição do Arquivo Nacional. Disponível em: https://pt.wikisource.org/wiki/Auto_de_devassa_a_que_mandou_proceder_o_Doutor_Desembargador_Pedro_Jos%C3%A9_Ara%C3%BAjo_de_Saldanha,_em_15_de_junho_de_1789. Acesso em: 28 dez. 2026.",
      "BURKE, Edmund. *Reflections on the Revolution in France*. London: J. Dodsley, 1790.",
      "CASSIRER, Ernst. *A filosofia do Iluminismo*. Tradução de Álvaro Cabral. Campinas: Editora da Unicamp, 1992.",
      "CHARTIER, Roger. *As origens culturais da Revolução Francesa*. Tradução de George Schlesinger. São Paulo: Editora Unesp, 2009.",
      "CONDORCET, Jean-Antoine-Nicolas de Caritat, marquês de. *Esquisse d’un tableau historique des progrès de l’esprit humain*. Paris: Agasse, 1794-1795. Obra póstuma.",
      "DARNTON, Robert. *O Iluminismo como negócio: história da publicação da Encyclopédie*. Tradução de Laura Teixeira Motta e Maria Lucia Machado. São Paulo: Companhia das Letras, 1996.",
      "DESCARTES, René. *Discours de la méthode*. Leiden: Jan Maire, 1637.",
      "DIDEROT, Denis. Encyclopédie. In: DIDEROT, Denis; D’ALEMBERT, Jean le Rond (org.). *Encyclopédie, ou dictionnaire raisonné des sciences, des arts et des métiers*. Paris: Briasson; David; Le Breton; Durand, 1755. t. V.",
      "DIDEROT, Denis; D’ALEMBERT, Jean le Rond (org.). *Encyclopédie, ou dictionnaire raisonné des sciences, des arts et des métiers*. Paris: Briasson; David; Le Breton; Durand, 1751-1772. 17 v. de texto e 11 v. de pranchas.",
      "DUBOIS, Laurent; GARRIGUS, John D. *Slave revolution in the Caribbean, 1789-1804: a brief history with documents*. Boston: Bedford/St. Martin’s, 2006.",
      "ESTADOS UNIDOS. Declaration of Independence. Filadélfia, 4 jul. 1776. Transcrição oficial arquivada. Disponível em: https://georgewbush-whitehouse.archives.gov/independenceday/declaration.html. Acesso em: 28 dez. 2026.",
      "FICK, Carolyn E. *The making of Haiti: the Saint Domingue Revolution from below*. Knoxville: University of Tennessee Press, 1990.",
      "FRANÇA. Déclaration des Droits de l’Homme et du Citoyen. Paris, 26 ago. 1789. Texto oficial do Conseil constitutionnel. Disponível em: https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/declaration-des-droits-de-l-homme-et-du-citoyen-de-1789. Acesso em: 28 dez. 2026.",
      "FRANÇA. Décret de la Convention nationale qui abolit l’esclavage des nègres dans les colonies. Paris, 4 fev. 1794.",
      "HAITI. Proclamação de independência. Gonaïves, 1 jan. 1804. Tradução de Laurent Dubois e John Garrigus. Disponível em: https://today.duke.edu/showcase/haitideclaration/declarationstext.html. Acesso em: 28 dez. 2026.",
      "HOBBES, Thomas. *Leviathan*. London: Andrew Crooke, 1651.",
      "KANT, Immanuel. *Kritik der reinen Vernunft*. Riga: Johann Friedrich Hartknoch, 1781.",
      "LOCKE, John. *A letter concerning toleration*. London: Awnsham Churchill, 1689.",
      "MILTON, John. *Areopagitica*. London: [s. n.], 1644.",
      "MONTESQUIEU, Charles-Louis de Secondat, barão de. *De l’esprit des lois*. Genève: Barrillot et Fils, 1748.",
      "MONTESQUIEU, Charles-Louis de Secondat, barão de. *Lettres persanes*. Amsterdam: Pierre Brunel, 1721.",
      "MONTESQUIEU, Charles-Louis de Secondat, barão de. *The spirit of laws*. Tradução de Thomas Nugent. London: J. Nourse; P. Vaillant, 1750. v. 1.",
      "NEWTON, Isaac. *Philosophiæ naturalis principia mathematica*. London: Joseph Streater, 1687.",
      "OUTRAM, Dorinda. *The Enlightenment*. 2. ed. Cambridge: Cambridge University Press, 2006.",
      "PAINE, Thomas. *Common sense*. Philadelphia: R. Bell, 1776.",
      "PAINE, Thomas. *Rights of man*. London: J. S. Jordan, 1791. Parte I; parte II em 1792.",
      "PORTER, Roy. *The Enlightenment*. 2. ed. Basingstoke: Palgrave, 2001.",
      "ROUSSEAU, Jean-Jacques. *Discours sur les sciences et les arts*. Genève: Barillot et Fils, 1750.",
      "ROUSSEAU, Jean-Jacques. *Du contrat social, ou Principes du droit politique*. Amsterdam: Marc Michel Rey, 1762b.",
      "ROUSSEAU, Jean-Jacques. *Émile, ou De l’éducation*. Amsterdam: Jean Néaulme, 1762a.",
      "SWIFT, Jonathan. *Travels into several remote nations of the world* [*Gulliver’s travels*]. London: Benjamin Motte, 1726.",
      "VOLTAIRE. *Candide, ou l’optimisme*. Genève: Cramer, 1759.",
      "VOLTAIRE. *Dictionnaire philosophique portatif*. Genève: Cramer, 1764.",
      "VOLTAIRE. *Éléments de la philosophie de Newton*. Amsterdam: Étienne Ledet, 1738.",
      "VOLTAIRE. *Lettres philosophiques*. Amsterdam: E. Lucas, 1734.",
      "VOLTAIRE. *Traité sur la tolérance*. Genève: Cramer, 1763.",
      "WOLLSTONECRAFT, Mary. *A vindication of the rights of men*. London: J. Johnson, 1790.",
      "BERLIN, Isaiah. Freedom and Its Betrayal. Princeton: Princeton University Press, 2002. [Referência da síntese nº 3, acrescentada à lista consolidada para corrigir faltante, sem excluir Four Essays on Liberty (1969).]",
      "HIMMELFARB, Gertrude. The Roads to Modernity. New York: Vintage, 2005. [Edição citada no capítulo; a lista consolidada já registrava a edição Knopf de 2004 — divergência corrigida por adição, sem excluir nenhuma.]",
      "SKINNER, Quentin. Liberty Before Liberalism. Cambridge: Cambridge University Press, 1998. [Acrescentada à lista consolidada; Foundations (1978) mantida.]"
    ]
  },

  // =========================================================================
  // TÓPICO 102: REVOLUÇÃO FRANCESA E LIBERALISMO
  // =========================================================================
  102: {
    title: "Protocolo de Auditoria Documental e Bibliográfica — Registro nº 02 — Revolução Francesa e Liberalismo (1789–1848)",
    methodologicalNote: "As citações do Bloco I correspondem a documentos primários e textos revolucionários identificáveis. No Bloco II, as sínteses das correntes historiográficas (Social/Marxista, Revisionista, Histórico-Global, Liberal/Constitucional e Democracia Totalitária) apresentam os contrapontos analíticos centrais. O Bloco V estabelece a auditoria documental e critérios de validação das fontes.",
    citations: [
      {
        number: 1,
        author: "Declaração dos Direitos do Homem e do Cidadão — Artigo 1º (1789)",
        category: "Documento Primário / Texto Original",
        quoteText: "Les hommes naissent et demeurent libres et égaux en droits.",
        source: "Déclaration des droits de l'homme et du citoyen, 26 août 1789, article 1.",
        analise: "Tradução: 'Os homens nascem e permanecem livres e iguais em direitos.' Contexto: Estabelece o princípio da igualdade jurídica e contesta os privilégios hereditários do Antigo Regime."
      },
      {
        number: 2,
        author: "Declaração dos Direitos do Homem e do Cidadão — Artigo 3º (1789)",
        category: "Documento Primário / Soberania Nacional",
        quoteText: "Le principe de toute Souveraineté réside essentiellement dans la Nation.",
        source: "Déclaration des droits de l'homme et du citoyen, 26 août 1789, article 3.",
        analise: "Tradução: 'O princípio de toda soberania reside essencialmente na Nação.' Contexto: Afirma a nação como titular da soberania política."
      },
      {
        number: 3,
        author: "Declaração dos Direitos do Homem e do Cidadão — Artigo 16 (1789)",
        category: "Documento Primário / Constitucionalismo",
        quoteText: "Toute Société dans laquelle la garantie des Droits n'est pas assurée, ni la séparation des Pouvoirs déterminée, n'a point de Constitution.",
        source: "Déclaration des droits de l'homme et du citoyen, 26 août 1789, article 16.",
        analise: "Tradução: 'Toda sociedade na qual a garantia dos direitos não esteja assegurada, nem a separação dos poderes determinada, não possui Constituição.' Contexto: Relaciona a existência de uma Constituição à garantia dos direitos e à separação dos poderes."
      },
      {
        number: 4,
        author: "Sieyès — O Que é o Terceiro Estado? (1789)",
        category: "Documento Primário / Panfleto Revolucionário",
        quoteText: "Qu'est-ce que le Tiers-État? Tout.",
        source: "SIEYÈS, Emmanuel-Joseph. Qu'est-ce que le Tiers-État? 1789.",
        analise: "Tradução: 'O que é o Terceiro Estado? Tudo.' Contexto: Síntese da crítica à organização estamental e da reivindicação de representação nacional pelo Terceiro Estado."
      },
      {
        number: 5,
        author: "Benjamin Constant — Liberdade dos Antigos e dos Modernos (1819)",
        category: "Referência Documental / Discurso",
        quoteText: "A liberdade dos modernos é para cada um o direito de não estar submetido senão às leis, de não poder ser preso, nem detido, nem morto, nem maltratado pela vontade arbitrária de um ou de vários indivíduos.",
        source: "CONSTANT, Benjamin. De la liberté des Anciens comparée à celle des Modernes. Athénée Royal de Paris, 1819.",
        analise: "Síntese documental: Constant argumenta que a liberdade moderna exige proteção da autonomia individual, das liberdades civis e da vida privada, sem eliminar a importância da participação política representativa."
      },
      {
        number: 6,
        author: "Olympe de Gouges — Declaração dos Direitos da Mulher e da Cidadã (1791)",
        category: "Referência Documental / Manifesto Feminista",
        quoteText: "A mulher nasce livre e permanece igual ao homem em direitos. As distinções sociais só podem ser fundamentadas na utilidade comum.",
        source: "GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne, 1791.",
        analise: "Síntese documental: Gouges utiliza a linguagem universalista dos direitos para denunciar a contradição entre a igualdade proclamada pela Revolução e a exclusão política feminina."
      }
    ],
    syntheses: [
      {
        number: 1,
        authorOrSchool: "1. Interpretação Social e Marxista (Georges Lefebvre & Albert Soboul)",
        synthesisText: "A Revolução Francesa pode ser compreendida como um processo de transformação das estruturas sociais e jurídicas do Antigo Regime, associado à crise da sociedade estamental, à ascensão de setores burgueses e à participação popular.",
        supportingReference: "Contraponto historiográfico: Essa abordagem pode ser criticada quando reduz excessivamente a dinâmica revolucionária à estrutura de classes ou a uma sequência econômica predeterminada."
      },
      {
        number: 2,
        authorOrSchool: "2. Interpretação Revisionista (François Furet)",
        synthesisText: "Furet enfatiza a autonomia da política e da linguagem revolucionária, examinando como a reivindicação de representar a soberania popular e a vontade coletiva influenciou a radicalização do processo.",
        supportingReference: "Contraponto historiográfico: A ênfase na linguagem política e na ideologia pode deixar em segundo plano determinadas condições materiais, conflitos econômicos e experiências populares."
      },
      {
        number: 3,
        authorOrSchool: "3. Interpretação Histórico-Global (Eric Hobsbawm)",
        synthesisText: "A Revolução Francesa é analisada em conjunto com a Revolução Industrial, como parte de uma transformação estrutural que alterou a economia, as classes sociais e as instituições políticas do mundo contemporâneo.",
        supportingReference: "Contraponto historiográfico: A interpretação ampla dos processos econômicos e sociais deve ser complementada por estudos específicos sobre as diferenças regionais e as disputas políticas internas."
      },
      {
        number: 4,
        authorOrSchool: "4. Liberalismo e Constitucionalismo (Benjamin Constant, Alexis de Tocqueville & Norberto Bobbio)",
        synthesisText: "A tradição liberal enfatiza a proteção dos direitos individuais, a limitação constitucional do poder, a liberdade de expressão e a segurança jurídica. A democracia, por sua vez, enfatiza a participação política e a soberania dos cidadãos.",
        supportingReference: "Contraponto historiográfico: A separação entre liberalismo e democracia é analiticamente útil, mas não significa que as duas tradições sejam necessariamente incompatíveis."
      },
      {
        number: 5,
        authorOrSchool: "5. Democracia Totalitária e Violência Revolucionária (J. L. Talmon)",
        synthesisText: "Talmon examina tradições políticas nas quais a soberania popular e a ideia de uma vontade coletiva única podem servir de fundamento para formas de coerção política.",
        supportingReference: "Contraponto historiográfico: A aplicação do conceito de totalitarismo à Revolução Francesa exige cuidado, pois o conceito foi desenvolvido principalmente para a análise de regimes do século XX."
      }
    ],
    referenceCategories: [
      {
        category: "Fontes Primárias",
        items: [
          "CONSTANT, Benjamin. De la liberté des Anciens comparée à celle des Modernes. 1819.",
          "FRANCE. Déclaration des droits de l'homme et du citoyen. 26 août 1789.",
          "GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne. 1791.",
          "NAPOLÉON BONAPARTE. Code civil des Français. 1804.",
          "SIEYÈS, Emmanuel-Joseph. Qu'est-ce que le Tiers-État? 1789.",
          "TOCQUEVILLE, Alexis de. De la démocratie en Amérique. 1835–1840."
        ]
      },
      {
        category: "Historiografia Especializada",
        items: [
          "BOBBIO, Norberto. Liberalismo e Democracia. São Paulo: Brasiliense, 1988.",
          "DOYLE, William. The Oxford History of the French Revolution. Oxford: Oxford University Press, 1989.",
          "FURET, François. Pensando a Revolução Francesa. Rio de Janeiro: Paz e Terra, 1989.",
          "HOBSBAWM, Eric. A Era das Revoluções: 1789–1848. Rio de Janeiro: Paz e Terra, 1977.",
          "LEFEBVRE, Georges. The Coming of the French Revolution. Princeton: Princeton University Press, 1947.",
          "SOBOUL, Albert. The French Revolution 1787–1799. London: Unwin Hyman, 1989.",
          "TALMON, J. L. The Origins of Totalitarian Democracy. London: Secker & Warburg, 1952."
        ]
      }
    ],
    controversiasELimitacoesDasFontes: "LIMITAÇÕES DOCUMENTAIS E CRITÉRIOS DE AUDITORIA: 1. Não utilizar citações de autores que não tratem diretamente da Revolução Francesa ou do liberalismo do século XIX como comprovação das afirmações deste capítulo. 2. Não classificar paráfrases como citações literais. 3. Não apresentar traduções próprias como transcrições de uma edição publicada. 4. Identificar sempre o artigo, capítulo, discurso ou página de uma citação direta. 5. Separar fontes primárias de interpretações historiográficas. 6. Não tratar a interpretação de François Furet como consenso historiográfico absoluto. 7. Não utilizar o conceito de totalitarismo sem explicitar seus limites cronológicos e conceituais. 8. Identificar obras posteriores a 1848 como interpretações retrospectivas, e não como acontecimentos do recorte. RESULTADO DA AUDITORIA: O protocolo anterior, que continha uma citação atribuída a Oleg V. Khlevniuk e referências a Sheila Fitzpatrick, Robert Conquest e Richard Pipes, foi integralmente retirado do Registro nº 02. Esses materiais pertencem à historiografia da União Soviética e não comprovam as afirmações deste capítulo. O novo registro utiliza documentos revolucionários identificáveis e separa as interpretações historiográficas das citações documentais."
  },
  112: {
      "title": "Citações, Sínteses e Fontes Documentais — França 1715–1975 (tópico 112)",
      "methodologicalNote": "Entrada própria do tópico 112 criada na expansão, sem excluir o registro antigo nº 02 (tópico 102, Revolução Francesa e Liberalismo 1789–1848), preservado integralmente. Sínteses atribuídas rotuladas; citação literal só com página verificada; números com faixa e método.",
      "citations": [
          {
              "number": 1,
              "author": "Declaração dos Direitos do Homem e do Cidadão, 1789",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Votada artigo por artigo entre 20 e 26 de agosto de 1789, a Declaração colocou a soberania na nação, afirmou a igualdade de direitos, a liberdade limitada apenas pela lei, a segurança, a resistência à opressão, a liberdade de opinião e de imprensa, a separação dos poderes e a propriedade como direito inviolável e sagrado (FRANÇA, 1789). Seu comentário exige dupla leitura. Como texto de ruptura, ela destruiu a legitimidade do privilégio de nascimento e forneceu a linguagem com que, nos séculos seguintes, mulheres, escravizados, colonizados e trabalhadores reivindicariam direitos que os constituintes não lhes concediam. Como texto de seu tempo, ela protegeu sobretudo o cidadão proprietário masculino: o voto censitário da Constituição de 1791, a manutenção inicial da escravidão colonial e a exclusão das mulheres mostram os limites de sua universalidade prática (FURET, 1989; SCOTT, 1996). A força histórica da Declaração está justamente nessa tensão entre princípio universal e aplicação restrita, que permitiu a cada geração cobrá-la contra as exclusões do presente. Texto oficial no Légifrance. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000697056",
              "source": "Declaração dos Direitos do Homem e do Cidadão, 1789 — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
          },
          {
              "number": 2,
              "author": "Olympe de Gouges, Declaração dos direitos da mulher e da cidadã, 1791",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Publicada em setembro de 1791 e dedicada à rainha Maria Antonieta, a Declaração de Olympe de Gouges reescreveu, artigo por artigo, o texto de 1789, substituindo o homem abstrato pela mulher e pela cidadã (GOUGES, 1791). O gesto é ao mesmo tempo imitação e denúncia: se a mulher nasce livre e igual em direitos, se a soberania reside na nação entendida como reunião da mulher e do homem, e se ela pode subir ao cadafalso, deve também poder subir à tribuna. Gouges reivindicou voto, elegibilidade, acesso aos empregos, propriedade, liberdade de opinião e reconhecimento dos filhos naturais, antecipando debates que a França só resolveria muito depois — voto feminino em 1944, autoridade parental compartilhada em 1970. Executada em novembro de 1793, foi esquecida por longo tempo e recuperada pela historiografia feminista do século XX (SCOTT, 1996; PERROT, 1998). Ler Gouges ao lado da Declaração de 1789 impede tratar a exclusão das mulheres como acidente: ela foi percebida, nomeada e contestada já no momento fundador. Texto integral na página da Assembleia Nacional. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges",
              "source": "Olympe de Gouges, Declaração dos direitos da mulher e da cidadã, 1791 — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
          },
          {
              "number": 3,
              "author": "Código Civil, 1804",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Promulgado em 21 de março de 1804, o Código Civil unificou o direito privado francês e consagrou a igualdade civil, a proteção da propriedade e a liberdade contratual, encerrando a pluralidade de costumes do Antigo Regime (FRANÇA, 1804). Seu comentário deve evitar tanto a celebração simples quanto a condenação simples. Sem o Código, não se entende a consolidação da sociedade pós-revolucionária de proprietários, a segurança das aquisições de bens nacionais e a difusão de um modelo jurídico pela Europa e pela América Latina. Sem suas disposições sobre a mulher casada, a autoridade paterna e os filhos naturais, também não se entende a ordem patriarcal que a igualdade formal encobriu (HALPÉRIN, 2001; PERROT, 1998). O Código é, por isso, fonte primária privilegiada para estudar a longa duração: artigos de 1804 sobre contratos, responsabilidade e propriedade atravessaram regimes, enquanto o direito de família foi reformado por camadas ao longo dos séculos XIX e XX. Versão histórica no Légifrance. Disponível em: https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006070721/1804-03-30",
              "source": "Código Civil, 1804 — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
          },
          {
              "number": 4,
              "author": "Benjamin Constant, Da liberdade dos antigos comparada à dos modernos, 1819",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Na conferência pronunciada no Ateneu Real de Paris em 1819, Benjamin Constant distinguiu a liberdade dos antigos, participação direta e coletiva na soberania com submissão do indivíduo ao corpo social, da liberdade dos modernos, independência privada garantida por instituições representativas (CONSTANT, 1819). O texto nasceu da experiência da Revolução e do Terror, que Constant interpretou como tentativa anacrônica de restaurar a liberdade antiga numa sociedade comercial e extensa. Sua força está em formular o problema central do liberalismo pós-revolucionário: como proteger direitos individuais sem renunciar à participação política, e como evitar que a representação se converta em renúncia dos cidadãos ao poder. Síntese atribuída, sem fala literal: para Constant, o perigo moderno não era apenas o despotismo, mas a indiferença privada que entrega o governo a poucos. A conferência ajuda a ligar as seções sobre Revolução às discussões posteriores sobre democracia, sufrágio e Estado social, porque nenhum regime francês posterior escapou à tensão entre liberdade-participação e liberdade-independência (RÉMOND, 1974). Extratos do discurso em edição da revista *Constructif*, via Cairn.info. Disponível em: https://shs.cairn.info/revue-constructif-2022-1-page-6?lang=fr",
              "source": "Benjamin Constant, Da liberdade dos antigos comparada à dos modernos, 1819 — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
          },
          {
              "number": 5,
              "author": "Alexis de Tocqueville, A democracia na América, 1835, e O Antigo Regime e a Revolução, 1856",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Tocqueville publicou o primeiro volume de *A democracia na América* em 1835, depois de viajar aos Estados Unidos em 1831, e *O Antigo Regime e a Revolução* em 1856, a partir de pesquisas em arquivos administrativos do século XVIII (TOCQUEVILLE, 1835; TOCQUEVILLE, 1856). Nas duas obras, a pergunta é a mesma: o que acontece quando a igualdade de condições avança mais depressa que os hábitos da liberdade? Na América, ele observou associações, imprensa, religião e descentralização como contrapesos ao despotismo da maioria. Na França, sustentou que a Revolução continuou a obra centralizadora da monarquia absoluta, destruindo os corpos intermediários e deixando indivíduos iguais e isolados diante de um Estado cada vez mais forte. Síntese atribuída, sem fala literal: para Tocqueville, a igualdade é um fato providencial da história moderna, mas pode conduzir tanto à liberdade quanto a uma servidão tutelar, conforme as instituições e os costumes que a acompanhem. Sua leitura permanece indispensável para pensar 1789, 1848, 1851 e a Quinta República sem reduzi-los a acidentes (FURET, 1989). Edições em domínio público no Project Gutenberg, produzidas a partir de imagens da BnF/Gallica e de bibliotecas parceiras. Disponível em: https://www.gutenberg.org/ebooks/30513 e https://www.gutenberg.org/ebooks/54339",
              "source": "Alexis de Tocqueville, A democracia na América, 1835, e O Antigo Regime e a Revolução, 1856 — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
          },
          {
              "number": 6,
              "author": "Lei de separação das Igrejas e do Estado, 1905",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Promulgada em 9 de dezembro de 1905, a lei relatada por Aristide Briand encerrou o regime concordatário de 1801 e fundou a laicidade francesa sobre dois princípios: liberdade de consciência e livre exercício dos cultos, de um lado; não reconhecimento, não remuneração e não subvenção de culto algum pelo Estado, de outro (FRANÇA, 1905). O comentário da fonte deve registrar o que ela não diz: a palavra laicidade está ausente, a religião não foi proibida, os edifícios de culto continuaram afetados ao uso dos fiéis e exceções territoriais, como a Alsácia-Mosela, persistiram. A lei foi um pacto de pacificação depois do conflito entre República e Igreja, das leis escolares ao caso Dreyfus, e não uma declaração de guerra à religião (BAUBÉROT, 2004). Ao mesmo tempo, sua aplicação inicial — inventários, transferência de bens, resistência católica — mostra que pactos jurídicos também são processos sociais conflituosos. Lida com a Constituição de 1958, que define a França como República laica, a lei de 1905 permite discutir, sem anacronismo, a diferença entre neutralidade do Estado e exclusão dos crentes do espaço público. Dossiê histórico da Assembleia Nacional. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/troisieme-republique/la-loi-de-separation-des-eglises-et-de-l-etat",
              "source": "Lei de separação das Igrejas e do Estado, 1905 — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
          },
          {
              "number": 7,
              "author": "Programa do Conselho Nacional da Resistência, 1944",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Adotado em 15 de março de 1944, o programa do Conselho Nacional da Resistência, conhecido como *Les jours heureux*, uniu movimentos de resistência, sindicatos e partidos em torno de um plano de ação imediata contra a ocupação e de medidas a aplicar depois da Libertação (CONSELHO NACIONAL DA RESISTÊNCIA, 1944). Entre elas estavam o restabelecimento do sufrágio universal, as liberdades de pensamento, imprensa e associação, a evicção dos colaboracionistas, nacionalizações de setores-chave, um plano completo de segurança social, o direito ao trabalho e ao repouso e a extensão de direitos às populações coloniais. O programa não incluía expressamente o voto feminino, bloqueado pela exigência de unanimidade no CNR, o que lembra que mesmo os textos fundadores da França libertada carregavam exclusões do seu tempo; o voto das mulheres viria pela ordenança de abril de 1944, a partir da Assembleia Consultiva de Argel (WINOCK, 2004). Como fonte, o programa permite medir a distância entre promessa e realização na Quarta República: Segurança Social criada em 1945, nacionalizações parciais, império colonial mantido sob nova forma e guerras de descolonização logo em seguida. Texto integral em PDF. Disponível em: https://www.memoiredutravailalasecuritesociale.org/wp-content/uploads/2021/09/programme_du_conseil_national_de_la_resistance.pdf",
              "source": "Programa do Conselho Nacional da Resistência, 1944 — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
          },
          {
              "number": 8,
              "author": "Constituição da Quinta República, 1958",
              "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
              "quoteText": "Promulgada em 4 de outubro de 1958, depois do referendo de 28 de setembro, a Constituição da Quinta República nasceu da crise da guerra da Argélia e do golpe militar de 13 de maio em Argel, que expuseram a instabilidade da Quarta República (FRANÇA, 1958). Seu preâmbulo reafirmou o apego aos direitos definidos pela Declaração de 1789 e pelo preâmbulo de 1946; o artigo 1º definiu a França como República indivisível, laica, democrática e social. Institucionalmente, reforçou o presidente da República, dotado de poderes próprios, de dissolução e de recurso ao referendo, racionalizou o parlamentarismo e criou o Conselho Constitucional. A eleição presidencial por sufrágio universal direto, aprovada em 1962, completou o desenho gaullista. Síntese atribuída, sem fala literal: para de Gaulle e Michel Debré, tratava-se de dar ao Estado um árbitro e um governo capazes de durar; para os críticos de esquerda, o regime concentrava poder no Executivo e reduzia o Parlamento. A longevidade da Constituição, reformada várias vezes sem ser substituída, contrasta com a sucessão de regimes entre 1789 e 1958 e coloca a pergunta tocquevilliana sobre centralização, representação e liberdade em nova forma. Texto no Légifrance e apresentação do Élysée. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356 e https://www.elysee.fr/la-presidence/la-constitution-de-la-cinquieme-republique",
              "source": "Constituição da Quinta República, 1958 — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
          },
          {
              "number": 9,
              "author": "DIDEROT",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "DIDEROT, Denis; ALEMBERT, Jean le Rond d' (org.). *Encyclopédie ou dictionnaire raisonné des sciences, des arts et des métiers*. Tome I: A-AZY. Paris, 1751. Ficha do exemplar conservado nos museus de Paris, com direção de Diderot e data de produção de 1751. Disponível em: https://www.parismuseescollections.paris.fr/ru/node/234598",
              "source": "DIDEROT, Denis; ALEMBERT, Jean le Rond d' (org.). *Encyclopédie ou dictionnaire raisonné des sciences, des arts et des métiers*. Tome I: A-AZY. Paris, 1751. Ficha do exemplar conservado nos museus de Paris, com direção de Diderot e data de produção de 1751. Disponível em: https://www.parismuseescollections.paris.fr/ru/node/234598"
          },
          {
              "number": 10,
              "author": "SIEYÈS",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "SIEYÈS, Emmanuel Joseph. *Qu'est-ce que le Tiers état?* 3. ed. Paris, 1789. Edição digital das Éditions du Boucher, com ortografia modernizada a partir da terceira edição de 1789. Disponível em: http://www.leboucher.com/pdf/sieyes/tiers.pdf",
              "source": "SIEYÈS, Emmanuel Joseph. *Qu'est-ce que le Tiers état?* 3. ed. Paris, 1789. Edição digital das Éditions du Boucher, com ortografia modernizada a partir da terceira edição de 1789. Disponível em: http://www.leboucher.com/pdf/sieyes/tiers.pdf"
          },
          {
              "number": 11,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Déclaration du 26 août 1789 des droits de l'homme et du citoyen*. Paris: Légifrance, 1789. Texto oficial artigo por artigo. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000697056",
              "source": "FRANÇA. *Déclaration du 26 août 1789 des droits de l'homme et du citoyen*. Paris: Légifrance, 1789. Texto oficial artigo por artigo. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000697056"
          },
          {
              "number": 12,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Presidência da República. *The Declaration of the Rights of Man and of the Citizen*. Paris: Élysée. Página oficial com história, texto e referência ao original dos Archives nationales, AE/II/1129. Disponível em: https://www.elysee.fr/en/french-presidency/the-declaration-of-the-rights-of-man-and-of-the-citizen",
              "source": "FRANÇA. Presidência da República. *The Declaration of the Rights of Man and of the Citizen*. Paris: Élysée. Página oficial com história, texto e referência ao original dos Archives nationales, AE/II/1129. Disponível em: https://www.elysee.fr/en/french-presidency/the-declaration-of-the-rights-of-man-and-of-the-citizen"
          },
          {
              "number": 13,
              "author": "GOUGES",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "GOUGES, Olympe de. *Déclaration des droits de la femme et de la citoyenne*. Paris, 1791. Texto integral reproduzido pela Assembleia Nacional, com preâmbulo e dezessete artigos. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges",
              "source": "GOUGES, Olympe de. *Déclaration des droits de la femme et de la citoyenne*. Paris, 1791. Texto integral reproduzido pela Assembleia Nacional, com preâmbulo e dezessete artigos. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges"
          },
          {
              "number": 14,
              "author": "ALBIGÈS",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "ALBIGÈS, Luce-Marie. *La première abolition de l'esclavage en 1794*. Paris: L'histoire par l'image, 2006. Estudo do decreto de 16 pluvioso do ano II, de sua adoção pela Convenção e de sua aplicação desigual nas colônias. Disponível em: http://histoire-image.org/etudes/premiere-abolition-esclavage-1794",
              "source": "ALBIGÈS, Luce-Marie. *La première abolition de l'esclavage en 1794*. Paris: L'histoire par l'image, 2006. Estudo do decreto de 16 pluvioso do ano II, de sua adoção pela Convenção e de sua aplicação desigual nas colônias. Disponível em: http://histoire-image.org/etudes/premiere-abolition-esclavage-1794"
          },
          {
              "number": 15,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Code civil*. Paris: Légifrance, 1804. Versão histórica do Código promulgado em 21 de março de 1804. Disponível em: https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006070721/1804-03-30",
              "source": "FRANÇA. *Code civil*. Paris: Légifrance, 1804. Versão histórica do Código promulgado em 21 de março de 1804. Disponível em: https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006070721/1804-03-30"
          },
          {
              "number": 16,
              "author": "CONSTANT",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "CONSTANT, Benjamin. *De la liberté des anciens comparée à celle des modernes*. Paris, 1819. Extratos do discurso do Ateneu Real publicados pela revista *Constructif*, via Cairn.info. Disponível em: https://shs.cairn.info/revue-constructif-2022-1-page-6?lang=fr",
              "source": "CONSTANT, Benjamin. *De la liberté des anciens comparée à celle des modernes*. Paris, 1819. Extratos do discurso do Ateneu Real publicados pela revista *Constructif*, via Cairn.info. Disponível em: https://shs.cairn.info/revue-constructif-2022-1-page-6?lang=fr"
          },
          {
              "number": 17,
              "author": "TOCQUEVILLE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "TOCQUEVILLE, Alexis de. *De la démocratie en Amérique*. Tome premier. Paris, 1835. Edição em domínio público do Project Gutenberg, produzida a partir de imagens da BnF/Gallica. Disponível em: https://www.gutenberg.org/ebooks/30513",
              "source": "TOCQUEVILLE, Alexis de. *De la démocratie en Amérique*. Tome premier. Paris, 1835. Edição em domínio público do Project Gutenberg, produzida a partir de imagens da BnF/Gallica. Disponível em: https://www.gutenberg.org/ebooks/30513"
          },
          {
              "number": 18,
              "author": "TOCQUEVILLE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "TOCQUEVILLE, Alexis de. *L'ancien régime et la révolution*. Paris: Michel Lévy frères, 1856. Edição em domínio público do Project Gutenberg. Disponível em: https://www.gutenberg.org/ebooks/54339",
              "source": "TOCQUEVILLE, Alexis de. *L'ancien régime et la révolution*. Paris: Michel Lévy frères, 1856. Edição em domínio público do Project Gutenberg. Disponível em: https://www.gutenberg.org/ebooks/54339"
          },
          {
              "number": 19,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Décret du 27 avril 1848 relatif à l'abolition de l'esclavage dans les colonies et possessions françaises*. Paris: Légifrance, 1848. Texto oficial do decreto de abolição definitiva. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000295898",
              "source": "FRANÇA. *Décret du 27 avril 1848 relatif à l'abolition de l'esclavage dans les colonies et possessions françaises*. Paris: Légifrance, 1848. Texto oficial do decreto de abolição definitiva. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000295898"
          },
          {
              "number": 20,
              "author": "ZOLA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "ZOLA, Émile. *J'accuse...!* Paris: L'Aurore, 13 jan. 1898. Carta aberta ao presidente da República em defesa de Alfred Dreyfus, em edição do Project Gutenberg a partir de imagens da BnF/Gallica. Disponível em: https://www.gutenberg.org/ebooks/76045",
              "source": "ZOLA, Émile. *J'accuse...!* Paris: L'Aurore, 13 jan. 1898. Carta aberta ao presidente da República em defesa de Alfred Dreyfus, em edição do Project Gutenberg a partir de imagens da BnF/Gallica. Disponível em: https://www.gutenberg.org/ebooks/76045"
          },
          {
              "number": 21,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Assembleia Nacional. *9 décembre 1905: la loi de séparation des Églises et de l'État*. Paris: Assembleia Nacional. Dossiê histórico sobre a comissão Briand, a promulgação e os princípios da lei. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/troisieme-republique/la-loi-de-separation-des-eglises-et-de-l-etat",
              "source": "FRANÇA. Assembleia Nacional. *9 décembre 1905: la loi de séparation des Églises et de l'État*. Paris: Assembleia Nacional. Dossiê histórico sobre a comissão Briand, a promulgação e os princípios da lei. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/troisieme-republique/la-loi-de-separation-des-eglises-et-de-l-etat"
          },
          {
              "number": 22,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Ministério da Defesa. *Les chemins de la mémoire*, n. 254, maio-jun. 2016: Verdun 1916-2016. Paris: Ministério da Defesa, 2016. Dossiê oficial de memória sobre a batalha, a Via Sacra e as necrópoles. Disponível em: https://defense.gouv.fr/sites/default/files/chemins-memoire/20160614_CDM-254_Verdun-1916-2016_1GM_mai-juin-2016.pdf",
              "source": "FRANÇA. Ministério da Defesa. *Les chemins de la mémoire*, n. 254, maio-jun. 2016: Verdun 1916-2016. Paris: Ministério da Defesa, 2016. Dossiê oficial de memória sobre a batalha, a Via Sacra e as necrópoles. Disponível em: https://defense.gouv.fr/sites/default/files/chemins-memoire/20160614_CDM-254_Verdun-1916-2016_1GM_mai-juin-2016.pdf"
          },
          {
              "number": 23,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Assembleia Nacional. *1935-1936: adoption et publication du programme du rassemblement populaire; victoire du Front populaire*. Paris: Assembleia Nacional. Dossiê sobre o programa comum, as eleições de 1936, as greves e os Acordos de Matignon. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/troisieme-republique/adoption-et-publication-du-programme-du-rassemblement-populaire-victoire-du-front-populaire",
              "source": "FRANÇA. Assembleia Nacional. *1935-1936: adoption et publication du programme du rassemblement populaire; victoire du Front populaire*. Paris: Assembleia Nacional. Dossiê sobre o programa comum, as eleições de 1936, as greves e os Acordos de Matignon. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/troisieme-republique/adoption-et-publication-du-programme-du-rassemblement-populaire-victoire-du-front-populaire"
          },
          {
              "number": 24,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Assembleia Nacional. *Des Accords de Matignon aux cinq premières lois adoptées*. Paris: Assembleia Nacional. Dossiê sobre a negociação de 7 de junho de 1936 e as leis de quarenta horas, férias pagas e convenções coletivas. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire/il-y-a-90-ans-le-front-populaire-et-les-lois-sociales-de-la-republique/des-accords-de-matignon-aux-cinq-premieres-lois-adoptees",
              "source": "FRANÇA. Assembleia Nacional. *Des Accords de Matignon aux cinq premières lois adoptées*. Paris: Assembleia Nacional. Dossiê sobre a negociação de 7 de junho de 1936 e as leis de quarenta horas, férias pagas e convenções coletivas. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire/il-y-a-90-ans-le-front-populaire-et-les-lois-sociales-de-la-republique/des-accords-de-matignon-aux-cinq-premieres-lois-adoptees"
          },
          {
              "number": 25,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Archives nationales. *The Appeal of 18 June 1940*. Paris: Archives nationales. Página sobre o manuscrito do apelo do general de Gaulle, sua difusão pela BBC e sua transferência aos arquivos públicos. Disponível em: https://www.archives-nationales.culture.gouv.fr/presentation-en-anglais-de-lexposition-lappel-du-18-juin-1940",
              "source": "FRANÇA. Archives nationales. *The Appeal of 18 June 1940*. Paris: Archives nationales. Página sobre o manuscrito do apelo do general de Gaulle, sua difusão pela BBC e sua transferência aos arquivos públicos. Disponível em: https://www.archives-nationales.culture.gouv.fr/presentation-en-anglais-de-lexposition-lappel-du-18-juin-1940"
          },
          {
              "number": 26,
              "author": "MARQUIS",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "MARQUIS, Pierre. *Il y a 84 ans, la rafle du Vél' d'Hiv' de juillet 1942*. Paris: Vie publique, 2022. Síntese oficial sobre as prisões de 16 e 17 de julho de 1942, a deportação e a memória do episódio. Disponível em: https://www.vie-publique.fr/parole-dexpert/285291-il-y-84-ans-la-rafle-du-vel-dhiv-de-juillet-1942",
              "source": "MARQUIS, Pierre. *Il y a 84 ans, la rafle du Vél' d'Hiv' de juillet 1942*. Paris: Vie publique, 2022. Síntese oficial sobre as prisões de 16 e 17 de julho de 1942, a deportação e a memória do episódio. Disponível em: https://www.vie-publique.fr/parole-dexpert/285291-il-y-84-ans-la-rafle-du-vel-dhiv-de-juillet-1942"
          },
          {
              "number": 27,
              "author": "CONSELHO NACIONAL DA RESISTÊNCIA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "CONSELHO NACIONAL DA RESISTÊNCIA. *Programme du Conseil national de la Résistance*. França, 15 mar. 1944. Texto integral do programa conhecido como *Les jours heureux*. Disponível em: https://www.memoiredutravailalasecuritesociale.org/wp-content/uploads/2021/09/programme_du_conseil_national_de_la_resistance.pdf",
              "source": "CONSELHO NACIONAL DA RESISTÊNCIA. *Programme du Conseil national de la Résistance*. França, 15 mar. 1944. Texto integral do programa conhecido como *Les jours heureux*. Disponível em: https://www.memoiredutravailalasecuritesociale.org/wp-content/uploads/2021/09/programme_du_conseil_national_de_la_resistance.pdf"
          },
          {
              "number": 28,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Assembleia Nacional. *21 avril 1944: l'accession des femmes au droit de vote*. Paris: Assembleia Nacional. Dossiê sobre a ordenança de Argel e o artigo 17, que tornou as mulheres eleitoras e elegíveis nas mesmas condições que os homens. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-guerre-mondiale/l-accession-des-femmes-au-droit-de-vote",
              "source": "FRANÇA. Assembleia Nacional. *21 avril 1944: l'accession des femmes au droit de vote*. Paris: Assembleia Nacional. Dossiê sobre a ordenança de Argel e o artigo 17, que tornou as mulheres eleitoras e elegíveis nas mesmas condições que os homens. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-guerre-mondiale/l-accession-des-femmes-au-droit-de-vote"
          },
          {
              "number": 29,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Ordonnance n. 45-2250 du 4 octobre 1945 portant organisation de la sécurité sociale*. Paris: Légifrance, 1945. Texto oficial da ordenança que instituiu a organização da Segurança Social. Disponível em: https://www.legifrance.gouv.fr/loda/id/LEGISCTA000038194170",
              "source": "FRANÇA. *Ordonnance n. 45-2250 du 4 octobre 1945 portant organisation de la sécurité sociale*. Paris: Légifrance, 1945. Texto oficial da ordenança que instituiu a organização da Segurança Social. Disponível em: https://www.legifrance.gouv.fr/loda/id/LEGISCTA000038194170"
          },
          {
              "number": 30,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Constitution du 4 octobre 1958*. Paris: Légifrance, 1958. Texto oficial consolidado da Constituição da Quinta República. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356",
              "source": "FRANÇA. *Constitution du 4 octobre 1958*. Paris: Légifrance, 1958. Texto oficial consolidado da Constituição da Quinta República. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356"
          },
          {
              "number": 31,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Presidência da República. *La Constitution de la Cinquième République*. Paris: Élysée. Apresentação oficial da gênese de 1958 e texto constitucional. Disponível em: https://www.elysee.fr/la-presidence/la-constitution-de-la-cinquieme-republique",
              "source": "FRANÇA. Presidência da República. *La Constitution de la Cinquième République*. Paris: Élysée. Apresentação oficial da gênese de 1958 e texto constitucional. Disponível em: https://www.elysee.fr/la-presidence/la-constitution-de-la-cinquieme-republique"
          },
          {
              "number": 32,
              "author": "FRANÇA; FRENTE DE LIBERTAÇÃO NACIONAL",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA; FRENTE DE LIBERTAÇÃO NACIONAL. *Accords d'Évian*. Évian-les-Bains, 18 mar. 1962. Texto integral do acordo de cessar-fogo e das declarações governamentais relativas à Argélia. Disponível em: https://www.exode1962.fr/exode1962/accords-evian/accords.html",
              "source": "FRANÇA; FRENTE DE LIBERTAÇÃO NACIONAL. *Accords d'Évian*. Évian-les-Bains, 18 mar. 1962. Texto integral do acordo de cessar-fogo e das declarações governamentais relativas à Argélia. Disponível em: https://www.exode1962.fr/exode1962/accords-evian/accords.html"
          },
          {
              "number": 33,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Ministério da Saúde. *Loi relative à l'interruption volontaire de grossesse: 50 ans d'héritage*. Paris: Ministério da Saúde, 2025. Página oficial sobre a lei Veil de 17 de janeiro de 1975 e suas reformas posteriores. Disponível em: https://sante.gouv.fr/actualites/actualites-du-ministere/article/loi-relative-a-l-interruption-volontaire-de-grossesse-50-ans-d-heritage",
              "source": "FRANÇA. Ministério da Saúde. *Loi relative à l'interruption volontaire de grossesse: 50 ans d'héritage*. Paris: Ministério da Saúde, 2025. Página oficial sobre a lei Veil de 17 de janeiro de 1975 e suas reformas posteriores. Disponível em: https://sante.gouv.fr/actualites/actualites-du-ministere/article/loi-relative-a-l-interruption-volontaire-de-grossesse-50-ans-d-heritage"
          },
          {
              "number": 34,
              "author": "CONSTANT",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "CONSTANT, Benjamin. *De la liberté des anciens comparée à celle des modernes*. Paris, 1819. Disponível em: https://www.panarchy.org/constant/liberte.1819.html. Acesso em: 28 dez. 2026.",
              "source": "CONSTANT, Benjamin. *De la liberté des anciens comparée à celle des modernes*. Paris, 1819. Disponível em: https://www.panarchy.org/constant/liberte.1819.html. Acesso em: 28 dez. 2026."
          },
          {
              "number": 35,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Article 213 du Code civil*, version en vigueur au 22 septembre 1942. Paris: Légifrance, 1942. Disponível em: https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000020558811/1942-09-22. Acesso em: 28 dez. 2026.",
              "source": "FRANÇA. *Article 213 du Code civil*, version en vigueur au 22 septembre 1942. Paris: Légifrance, 1942. Disponível em: https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000020558811/1942-09-22. Acesso em: 28 dez. 2026."
          },
          {
              "number": 36,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Loi n. 75-17 du 17 janvier 1975 relative à l'interruption volontaire de la grossesse*. Paris: Légifrance, 1975. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000700230/1975-02-23/. Acesso em: 28 dez. 2026.",
              "source": "FRANÇA. *Loi n. 75-17 du 17 janvier 1975 relative à l'interruption volontaire de la grossesse*. Paris: Légifrance, 1975. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000700230/1975-02-23/. Acesso em: 28 dez. 2026."
          },
          {
              "number": 37,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. ASSEMBLÉE NATIONALE. *21 avril 1944: l'accession des femmes au droit de vote*, ordonnance du 21 avril 1944, article 17. Paris, 1944. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-guerre-mondiale/l-accession-des-femmes-au-droit-de-vote. Acesso em: 28 dez. 2026.",
              "source": "FRANÇA. ASSEMBLÉE NATIONALE. *21 avril 1944: l'accession des femmes au droit de vote*, ordonnance du 21 avril 1944, article 17. Paris, 1944. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-guerre-mondiale/l-accession-des-femmes-au-droit-de-vote. Acesso em: 28 dez. 2026."
          },
          {
              "number": 38,
              "author": "GOUGES",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "GOUGES, Olympe de. *Déclaration des droits de la femme et de la citoyenne*. Paris, 1791. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges. Acesso em: 28 dez. 2026.",
              "source": "GOUGES, Olympe de. *Déclaration des droits de la femme et de la citoyenne*. Paris, 1791. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges. Acesso em: 28 dez. 2026."
          },
          {
              "number": 39,
              "author": "HENRY",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "HENRY, Louis; BLAYO, Yves. *La population de la France de 1740 à 1860*. Paris: Population, 1975. Disponível em: https://www.persee.fr/doc/pop_0032-4663_1975_hos_30_1_15696. Acesso em: 28 dez. 2026.",
              "source": "HENRY, Louis; BLAYO, Yves. *La population de la France de 1740 à 1860*. Paris: Population, 1975. Disponível em: https://www.persee.fr/doc/pop_0032-4663_1975_hos_30_1_15696. Acesso em: 28 dez. 2026."
          },
          {
              "number": 40,
              "author": "BIARD",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "BIARD, Michel. *À propos des révoltes et révolutions de la fin du XVIIIe siècle*. Paris: Annales historiques de la Révolution française, 2005. Disponível em: https://www.persee.fr/doc/ahrf_0003-4436_2005_num_340_1_2770?pageId=T1_159. Acesso em: 28 dez. 2026.",
              "source": "BIARD, Michel. *À propos des révoltes et révolutions de la fin du XVIIIe siècle*. Paris: Annales historiques de la Révolution française, 2005. Disponível em: https://www.persee.fr/doc/ahrf_0003-4436_2005_num_340_1_2770?pageId=T1_159. Acesso em: 28 dez. 2026."
          },
          {
              "number": 41,
              "author": "TOCQUEVILLE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "TOCQUEVILLE, Alexis de. *De la démocratie en Amérique, tome premier*. Paris, 1835. Edição digital produzida a partir de imagens da Bibliothèque nationale de France (BnF/Gallica). Disponível em: https://www.gutenberg.org/ebooks/30513. Acesso em: 28 dez. 2026.",
              "source": "TOCQUEVILLE, Alexis de. *De la démocratie en Amérique, tome premier*. Paris, 1835. Edição digital produzida a partir de imagens da Bibliothèque nationale de France (BnF/Gallica). Disponível em: https://www.gutenberg.org/ebooks/30513. Acesso em: 28 dez. 2026."
          },
          {
              "number": 42,
              "author": "TOCQUEVILLE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "TOCQUEVILLE, Alexis de. *L'Ancien Régime et la Révolution*. Paris: Michel Lévy frères, 1856. Disponível em: https://www.gutenberg.org/files/54339/54339-h/54339-h.htm. Acesso em: 28 dez. 2026.",
              "source": "TOCQUEVILLE, Alexis de. *L'Ancien Régime et la Révolution*. Paris: Michel Lévy frères, 1856. Disponível em: https://www.gutenberg.org/files/54339/54339-h/54339-h.htm. Acesso em: 28 dez. 2026."
          },
          {
              "number": 43,
              "author": "TRISTAN",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "TRISTAN, Flora. *Union ouvrière*. Paris, 1843. Segunda edição, Paris, 1844. Disponível em: https://fr.wikisource.org/wiki/Union_ouvri%C3%A8re/Texte_entier. Acesso em: 28 dez. 2026.",
              "source": "TRISTAN, Flora. *Union ouvrière*. Paris, 1843. Segunda edição, Paris, 1844. Disponível em: https://fr.wikisource.org/wiki/Union_ouvri%C3%A8re/Texte_entier. Acesso em: 28 dez. 2026."
          },
          {
              "number": 44,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Code noir, ou Recueil d'édits, déclarations et arrêts, concernant la discipline et le commerce des esclaves nègres des îles françaises de l'Amérique*. Édito de março de 1685. Texto transcrito: https://fr.wikisource.org/wiki/Code_noir/1685 — Endereço Gallica transcrito em resultado de busca acadêmico, sem abertura direta confirmada nesta redação: https://gallica.bnf.fr/ark:/12148/btv1b86086055",
              "source": "FRANÇA. *Code noir, ou Recueil d'édits, déclarations et arrêts, concernant la discipline et le commerce des esclaves nègres des îles françaises de l'Amérique*. Édito de março de 1685. Texto transcrito: https://fr.wikisource.org/wiki/Code_noir/1685 — Endereço Gallica transcrito em resultado de busca acadêmico, sem abertura direta confirmada nesta redação: https://gallica.bnf.fr/ark:/12148/btv1b86086055"
          },
          {
              "number": 45,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Déclaration des droits de l'homme et du citoyen du 26 août 1789*. Légifrance: https://www.legifrance.gouv.fr/loda/id/LEGIARTI000006527432/",
              "source": "FRANÇA. *Déclaration des droits de l'homme et du citoyen du 26 août 1789*. Légifrance: https://www.legifrance.gouv.fr/loda/id/LEGIARTI000006527432/"
          },
          {
              "number": 46,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Assembleia Nacional. *27 avril 1848: l'abolition de l'esclavage*. https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-republique/l-abolition-de-l-esclavage",
              "source": "FRANÇA. Assembleia Nacional. *27 avril 1848: l'abolition de l'esclavage*. https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-republique/l-abolition-de-l-esclavage"
          },
          {
              "number": 47,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Senado. *Victor Schoelcher et l'abolition de l'esclavage*. https://archives.senat.fr/en-2025-le-senat-fete-ses-150-ans/victor-schoelcher-et-labolition-de-lesclavage.html",
              "source": "FRANÇA. Senado. *Victor Schoelcher et l'abolition de l'esclavage*. https://archives.senat.fr/en-2025-le-senat-fete-ses-150-ans/victor-schoelcher-et-labolition-de-lesclavage.html"
          },
          {
              "number": 48,
              "author": "FERRY",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FERRY, Jules. *Débats sur la politique coloniale en France, 1885*: discurso de 28 de julho de 1885 e réplica de Clemenceau, 30 de julho de 1885. Transcrição acadêmica: https://clio-texte.clionautes.org/debats-sur-la-politique-coloniale-en-france.html",
              "source": "FERRY, Jules. *Débats sur la politique coloniale en France, 1885*: discurso de 28 de julho de 1885 e réplica de Clemenceau, 30 de julho de 1885. Transcrição acadêmica: https://clio-texte.clionautes.org/debats-sur-la-politique-coloniale-en-france.html"
          },
          {
              "number": 49,
              "author": "LEBOVICS",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "LEBOVICS, Herman. *Donner à voir l'Empire colonial: l'Exposition coloniale internationale de Paris en 1931*. Persée: https://www.persee.fr/doc/gradh_0764-8928_1989_num_7_1_1321",
              "source": "LEBOVICS, Herman. *Donner à voir l'Empire colonial: l'Exposition coloniale internationale de Paris en 1931*. Persée: https://www.persee.fr/doc/gradh_0764-8928_1989_num_7_1_1321"
          },
          {
              "number": 50,
              "author": "GIRARDET",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "GIRARDET, Raoul. *L'apothéose de la «plus grande France»: l'idée coloniale devant l'opinion française (1930-1935)*. Persée: https://www.persee.fr/doc/rfsp_0035-2950_1968_num_18_6_393128",
              "source": "GIRARDET, Raoul. *L'apothéose de la «plus grande France»: l'idée coloniale devant l'opinion française (1930-1935)*. Persée: https://www.persee.fr/doc/rfsp_0035-2950_1968_num_18_6_393128"
          },
          {
              "number": 51,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Préambule de la Constitution du 27 octobre 1946*. Conselho Constitucional: https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/preambule-de-la-constitution-du-27-octobre-1946",
              "source": "FRANÇA. *Préambule de la Constitution du 27 octobre 1946*. Conselho Constitucional: https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/preambule-de-la-constitution-du-27-octobre-1946"
          },
          {
              "number": 52,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. *Loi n. 56-619 du 23 juin 1956*, lei-quadro Defferre. Digithèque MJP, Universidade de Perpignan: https://mjp.univ-perp.fr/france/loi1956-619.htm",
              "source": "FRANÇA. *Loi n. 56-619 du 23 juin 1956*, lei-quadro Defferre. Digithèque MJP, Universidade de Perpignan: https://mjp.univ-perp.fr/france/loi1956-619.htm"
          },
          {
              "number": 53,
              "author": "FRANÇA; FLN",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA; FLN. *Accords d'Évian, 18 de março de 1962: declarações governamentais de 19 de março de 1962 relativas à Argélia*. Digithèque MJP, Universidade de Perpignan: https://mjp.univ-perp.fr/france/1962-1903evian.htm",
              "source": "FRANÇA; FLN. *Accords d'Évian, 18 de março de 1962: declarações governamentais de 19 de março de 1962 relativas à Argélia*. Digithèque MJP, Universidade de Perpignan: https://mjp.univ-perp.fr/france/1962-1903evian.htm"
          },
          {
              "number": 54,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Archives nationales. *Les sources sur la guerre d'Algérie (1954–1962) aux Archives nationales*: ficha de ajuda à pesquisa, com referência à Archives nationales d'outre-mer e ao Service historique de la Défense. https://www.siv.archives-nationales.culture.gouv.fr/siv/cms/content/pdf.action?uuid=91a3763c-d31e-4109-8988-c6630ac2ef36&version=12&preview=false&template=aideRecherche/aideRecherchePdf",
              "source": "FRANÇA. Archives nationales. *Les sources sur la guerre d'Algérie (1954–1962) aux Archives nationales*: ficha de ajuda à pesquisa, com referência à Archives nationales d'outre-mer e ao Service historique de la Défense. https://www.siv.archives-nationales.culture.gouv.fr/siv/cms/content/pdf.action?uuid=91a3763c-d31e-4109-8988-c6630ac2ef36&version=12&preview=false&template=aideRecherche/aideRecherchePdf"
          },
          {
              "number": 55,
              "author": "FRANÇA",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "FRANÇA. Ministério da Europa e dos Negócios Estrangeiros, Archives diplomatiques. *Papiers Bruno de Leusse (493PAAP)*: fundo com versões preparatórias e negociações dos acordos de Évian. https://archivesdiplomatiques.diplomatie.gouv.fr/media/65e6db56-ea5d-4d74-86ff-3d0e68680d71.pdf",
              "source": "FRANÇA. Ministério da Europa e dos Negócios Estrangeiros, Archives diplomatiques. *Papiers Bruno de Leusse (493PAAP)*: fundo com versões preparatórias e negociações dos acordos de Évian. https://archivesdiplomatiques.diplomatie.gouv.fr/media/65e6db56-ea5d-4d74-86ff-3d0e68680d71.pdf"
          },
          {
              "number": 56,
              "author": "TOCQUEVILLE",
              "category": "Documento primário com link verificado (28 dez. 2026)",
              "quoteText": "TOCQUEVILLE, Alexis de. *L'Ancien Régime et la Révolution*: texto integral transcrito. https://fr.wikisource.org/wiki/L%E2%80%99Ancien_R%C3%A9gime_et_la_R%C3%A9volution/Texte_entier",
              "source": "TOCQUEVILLE, Alexis de. *L'Ancien Régime et la Révolution*: texto integral transcrito. https://fr.wikisource.org/wiki/L%E2%80%99Ancien_R%C3%A9gime_et_la_R%C3%A9volution/Texte_entier"
          }
      ],
      "syntheses": [
          {
              "number": 1,
              "authorOrSchool": "Ponte 1 — síntese historiográfica da expansão",
              "synthesisText": "As seções já existentes, centradas nas Luzes, na crise do Antigo Regime e nas jornadas fundadoras de 1789 a 1791, colocam a pergunta que o liberalismo francês do século XIX tentaria responder: como conservar a igualdade civil e a soberania nacional sem recair nem no privilégio, nem no Terror, nem no poder pessoal? Benjamin Constant, em 1819, distinguiu a liberdade-participação dos antigos da liberdade-independência dos modernos e defendeu instituições representativas capazes de proteger direitos individuais sem dispensar a vigilância dos cidadãos (CONSTANT, 1819). Tocqueville deslocou o problema: em *A democracia na América*, observou contrapesos associativos e locais ao despotismo da maioria; em *O Antigo Regime e a Revolução*, mostrou que a centralização monárquica preparara o terreno para um Estado revolucionário ainda mais centralizado (TOCQUEVILLE, 1835; TOCQUEVILLE, 1856). Ler Constant e Tocqueville depois de Sieyès, da Declaração de 1789 e de Varennes permite ligar a fundação revolucionária aos regimes seguintes — Monarquia de Julho, Segunda República, golpe de 1851 e Terceira República — como variações de um mesmo dilema entre igualdade, representação e medo da multidão (RÉMOND, 1974; FURET, 1989).",
              "supportingReference": "Referências citadas em ABNT no próprio texto da ponte; lista completa em consolidatedReferences."
          },
          {
              "number": 2,
              "authorOrSchool": "Ponte 2 — síntese historiográfica da expansão",
              "synthesisText": "A crônica existente sobre Olympe de Gouges não deve funcionar como episódio isolado, mas como fio condutor de todo o capítulo. A Declaração de 1791 expôs, já na fundação, que a universalidade dos direitos convivia com a exclusão das mulheres do voto, dos empregos e da plena capacidade civil, exclusão codificada em 1804 pelo Código Civil e mantida pelo sufrágio universal apenas masculino de 1848 (GOUGES, 1791; FRANÇA, 1804; SCOTT, 1996). As mulheres, contudo, nunca estiveram ausentes da história política: atuaram nos clubes revolucionários, nas barricadas de 1830 e 1848, na Comuna de 1871 com Louise Michel e a União das Mulheres, nas greves e nas organizações feministas da Terceira República, na Resistência e nas fábricas das duas guerras mundiais (MICHEL, 1898; PERROT, 1998). O voto de 1944, a igualdade afirmada no preâmbulo de 1946, a contracepção legalizada em 1967 e a lei Veil de 1975 não foram concessões súbitas, mas resultados tardios de uma reivindicação formulada em 1791 e repetida por gerações (FRANÇA, 1944; FRANÇA, 1975). Seguir esse fio obriga a medir cada regime francês também pelo lugar que reservou às mulheres.",
              "supportingReference": "Referências citadas em ABNT no próprio texto da ponte; lista completa em consolidatedReferences."
          },
          {
              "number": 3,
              "authorOrSchool": "Ponte 3 — síntese historiográfica da expansão",
              "synthesisText": "O capítulo também deve ser lido a partir de fora da metrópole. A França das Luzes e dos direitos era, ao mesmo tempo, uma potência escravocrata e colonial: a abolição de 1794, arrancada pela insurreição de Saint-Domingue, foi revogada em 1802, e a abolição definitiva de 1848 conviveu com a conquista da Argélia, iniciada em 1830, e com a formação do segundo império colonial na África e na Ásia (DORIGNY, 2018; COQUERY-VIDROVITCH, 2009). A República laica e escolar de Ferry foi também a República da expansão colonial, que mobilizou súditos do império nas guerras mundiais sem lhes conceder cidadania plena. A União Francesa de 1946 tentou enquadrar essa contradição, mas Dien Bien Phu, as independências de 1956 e 1960 e a guerra da Argélia, encerrada pelos acordos de Évian em 1962, mostraram que o universalismo republicano não sobreviveria como dominação (STORA, 1991; THÉNAULT, 2005). Ligar Valmy, a abolição, Argel, Verdun, a Exposição Colonial de 1931 e Évian numa mesma narrativa impede separar a história dos direitos na França da história da violência exercida em seu nome fora dela.",
              "supportingReference": "Referências citadas em ABNT no próprio texto da ponte; lista completa em consolidatedReferences."
          }
      ],
      "consolidatedReferences": [
          "ANDRESS, David (ed.). The Oxford Handbook of the French Revolution. Oxford: Oxford University Press, 2015.",
          "BAKER, Keith Michael. Inventing the French Revolution: Essays on French Political Culture in the Eighteenth Century. Cambridge: Cambridge University Press, 1990.",
          "BOSSENGA, Gail. Origins of the French Revolution. History Compass, v. 5, n. 4, p. 1294–1326, 2007.",
          "CHARTIER, Roger. As Origens Culturais da Revolução Francesa. São Paulo: UNESP, 2009.",
          "DARNTON, Robert. Boemia Literária e Revolução: O Submundo das Letras no Antigo Regime. São Paulo: Companhia das Letras, 1987.",
          "DOYLE, William. Origins of the French Revolution. 3. ed. Oxford: Oxford University Press, 1999.",
          "DOYLE, William. The Oxford History of the French Revolution. 2. ed. Oxford: Oxford University Press, 2002.",
          "FURET, François. Pensando a Revolução Francesa. Rio de Janeiro: Paz e Terra, 1989.",
          "HUNT, Lynn. Politics, Culture, and Class in the French Revolution. Berkeley: University of California Press, 1984.",
          "ISRAEL, Jonathan. Democratic Enlightenment: Philosophy, Revolution, and Human Rights 1750–1790. Oxford: Oxford University Press, 2011.",
          "LEFEBVRE, Georges. 1789: O Surgimento da Revolução Francesa. Rio de Janeiro: Paz e Terra, 1989.",
          "MCPHEE, Peter. Liberty or Death: The French Revolution. New Haven: Yale University Press, 2016.",
          "SOBOUL, Albert. The French Revolution 1787–1799: From the Storming of the Bastille to Napoleon. London: Unwin Hyman, 1974.",
          "TACKETT, Timothy. Becoming a Revolutionary: The Deputies of the French National Assembly and the Emergence of a Revolutionary Culture. Princeton: Princeton University Press, 1996.",
          "TACKETT, Timothy. The Coming of the Terror in the French Revolution. Cambridge: Harvard University Press, 2015.",
          "AGULHON, Maurice. The Republic in the Village: The People of the Var from the French Revolution to the Second Republic. Cambridge: Cambridge University Press, 1983.",
          "BROERS, Michael. Napoleon: Soldier of Destiny. London: Faber & Faber, 2014.",
          "HAZAREESINGH, Sudhir. The Legend of Napoleon. London: Granta Books, 2004.",
          "LYONS, Martyn. Napoleon Bonaparte and the Legacy of the French Revolution. London: Macmillan, 1994.",
          "NORD, Philip. The Republican Moment: Struggles for Democracy in Nineteenth-Century France. Cambridge: Harvard University Press, 1995.",
          "PINKNEY, David H. Napoleon III and the Rebuilding of Paris. Princeton: Princeton University Press, 1958.",
          "PINKNEY, David H. The French Revolution of 1830. Princeton: Princeton University Press, 1972.",
          "PRICE, Roger. The French Second Republic: A Social History. Ithaca: Cornell University Press, 1972.",
          "WEBER, Eugen. Peasants into Frenchmen: The Modernization of Rural France, 1870–1914. Stanford: Stanford University Press, 1976.",
          "EICHNER, Carolyn J. Surmounting the Barricades: Women in the Paris Commune. Bloomington: Indiana University Press, 2004.",
          "LISSAGARAY, Prosper-Olivier. Histoire de la Commune de 1871. Bruxelas: Henry Kistemaeckers, 1876.",
          "MARX, Karl. A Guerra Civil na França. São Paulo: Boitempo, 2011 [1871].",
          "MERRIMAN, John. Massacre: The Life and Death of the Paris Commune. New York: Basic Books, 2014.",
          "ROSS, Kristin. Communal Luxury: The Political Imaginary of the Paris Commune. London: Verso, 2015.",
          "ROUGERIE, Jacques. Paris libre 1871. Paris: Seuil, 1971.",
          "TOMBS, Robert. The Paris Commune 1871. London: Longman, 1999.",
          "TOMBS, Robert. How Bloody Was La Semaine Sanglante of 1871? A Revision. The Historical Journal, v. 55, n. 3, p. 679–704, 2012.",
          "GILDEA, Robert. Marianne in Chains: In Search of the German Occupation. London: Macmillan, 2002.",
          "JACKSON, Julian. France: The Dark Years, 1940–1944. Oxford: Oxford University Press, 2001.",
          "JACKSON, Julian. A Certain Idea of France: The Life of Charles de Gaulle. London: Allen Lane, 2018.",
          "PAXTON, Robert O. Vichy France: Old Guard and New Order, 1940–1944. New York: Columbia University Press, 1972.",
          "ROUSSO, Henry. The Vichy Syndrome: History and Memory in France Since 1944. Cambridge: Harvard University Press, 1991.",
          "WIEVIORKA, Olivier. The French Resistance. Cambridge: Harvard University Press, 2016.",
          "ANDRIEU, Claire. Le programme commun de la Résistance: des idées dans la guerre. Paris: Éditions de l'Érudit, 1984.",
          "ESPING-ANDERSEN, Gøsta. The Three Worlds of Welfare Capitalism. Princeton: Princeton University Press, 1990.",
          "FOURASTIÉ, Jean. Les Trente Glorieuses ou la révolution invisible de 1946 à 1975. Paris: Fayard, 1979.",
          "JUDT, Tony. Postwar: A History of Europe Since 1945. New York: Penguin Press, 2005.",
          "KUISEL, Richard F. Capitalism and the State in Modern France: Renovation and Economic Management in the Twentieth Century. Cambridge: Cambridge University Press, 1981.",
          "NORD, Philip. France's New Deal: From the Thirties to the Postwar Era. Princeton: Princeton University Press, 2010.",
          "STEINHOUSE, Adam. Finance and Welfare: The Impact of Two World Wars on Domestic Policy in France. Washington: Georgetown University Press, 2001.",
          "AGULHON, Maurice. *La République*: de Jules Ferry à François Mitterrand, 1880-1995. Paris: Hachette, 1992.",
          "ARON, Raymond. *Les étapes de la pensée sociologique*. Paris: Gallimard, 1967.",
          "AUCLERT, Hubertine. *Le vote des femmes*. Paris: V. Giard et E. Brière, 1908.",
          "AZÉMA, Jean-Pierre; BÉDARIDA, François (dir.). *La France des années noires*. Paris: Seuil, 2000.",
          "BARD, Christine. *Les filles de Marianne*: histoire des féminismes, 1914-1940. Paris: Fayard, 1995.",
          "BEAUVOIR, Simone de. *Le deuxième sexe*. Paris: Gallimard, 1949.",
          "BIARD, Michel. À propos des révoltes et révolutions de la fin du XVIIIe siècle. *Annales historiques de la Révolution française*, Paris, n. 340, 2005.",
          "BROGAN, Hugh. *Alexis de Tocqueville*: a life. New Haven: Yale University Press, 2006.",
          "CONSTANT, Benjamin. *Principes de politique applicables à tous les gouvernements représentatifs*. Paris: Alexis Eymery, 1815.",
          "CONSTANT, Benjamin. *De la liberté des anciens comparée à celle des modernes*: discours prononcé à l'Athénée royal de Paris, 1819. Paris, 1819.",
          "CRAIUTU, Aurelian. *A virtue for courageous minds*: moderation in French political thought, 1748-1830. Princeton: Princeton University Press, 2012.",
          "DUPÂQUIER, Jacques (dir.). *Histoire de la population française*. Paris: Presses universitaires de France, 1988.",
          "FARGE, Arlette. *La vie fragile*: violence, pouvoirs et solidarités à Paris au XVIIIe siècle. Paris: Hachette, 1986.",
          "FONTANA, Biancamaria. *Benjamin Constant and the post-revolutionary mind*. New Haven: Yale University Press, 1991.",
          "FRANÇA. *Code civil des Français*. Paris: Imprimerie de la République, 1804.",
          "FRANÇA. *Code civil*: article 213, version en vigueur au 22 septembre 1942. Paris: Légifrance, 1942.",
          "FRANÇA. *Ordonnance du 21 avril 1944 portant organisation des pouvoirs publics en France après la Libération*. Alger, 1944.",
          "FRANÇA. *Loi n. 75-17 du 17 janvier 1975 relative à l'interruption volontaire de la grossesse*. Paris: Journal officiel de la République française, 1975.",
          "FURET, François. *Penser la Révolution française*. Paris: Gallimard, 1978.",
          "GAUCHET, Marcel. *Le désenchantement du monde*: une histoire politique de la religion. Paris: Gallimard, 1985.",
          "GODINEAU, Dominique. *Citoyennes tricoteuses*: les femmes du peuple à Paris pendant la Révolution française. Aix-en-Provence: Alinéa, 1988.",
          "GOODMAN, Dena. *The Republic of Letters*: a cultural history of the French Enlightenment. Ithaca: Cornell University Press, 1994.",
          "GOUGES, Olympe de. *Déclaration des droits de la femme et de la citoyenne*. Paris, 1791.",
          "GREER, Donald M. *The incidence of the Terror during the French Revolution*: a statistical interpretation. Cambridge, Mass.: Harvard University Press, 1935.",
          "GUIZOT, François. *Histoire de la civilisation en Europe*. Paris: Pichon et Didier, 1828.",
          "GUIZOT, François. *Histoire des origines du gouvernement représentatif en Europe*. Paris: Didier, 1851.",
          "HAUSE, Steven C.; KENNEY, Anne R. *Women's suffrage and social politics in the French Third Republic*. Princeton: Princeton University Press, 1984.",
          "HENRY, Louis. *Anciennes familles genevoises*: étude démographique. Paris: Presses universitaires de France, 1956.",
          "HENRY, Louis; BLAYO, Yves. La population de la France de 1740 à 1860. *Population*, Paris, v. 30, n. 1, 1975.",
          "HOLMES, Stephen. *Benjamin Constant and the making of modern liberalism*. New Haven: Yale University Press, 1984.",
          "HUBER, Michel. *La population de la France pendant la guerre*. Paris: Presses universitaires de France, 1931.",
          "HUSSENET, Jacques (dir.). *« Détruisez la Vendée ! »*: regards croisés sur les victimes et destructions de la guerre de Vendée. La Roche-sur-Yon: Centre vendéen de recherches historiques, 2007.",
          "INSEE. *La situation démographique en 2020*. Paris: Institut national de la statistique et des études économiques, 2020.",
          "JARDIN, André. *Alexis de Tocqueville, 1805-1859*. Paris: Hachette, 1984.",
          "JAUME, Lucien. *L'individu effacé ou le paradoxe du libéralisme français*. Paris: Fayard, 1997.",
          "JOLY, Laurent. *L'État contre les Juifs*: Vichy, les nazis et la persécution antisémite. Paris: Grasset, 2018.",
          "KLARSFELD, Serge. *Le mémorial de la déportation des Juifs de France*. Paris: Beate et Serge Klarsfeld, 1978.",
          "LAMENNAIS, Félicité de. *L'Avenir*: articles de 1830-1831. Paris, 1831.",
          "LILTI, Antoine. *Le monde des salons*: sociabilité et mondanité à Paris au XVIIIe siècle. Paris: Fayard, 2005.",
          "MARIN, Louis. *Rapports sur le bilan des pertes de la guerre 1914-1918*. Paris: Chambre des députés, 1920.",
          "MARTIN, Jean-Clément. *Contre-Révolution, Révolution et Nation en France, 1789-1799*. Paris: Seuil, 1998.",
          "MARTIN, Jean-Clément. Jacques Hussenet (dir.), « Détruisez la Vendée ! ». *Annales historiques de la Révolution française*, Paris, n. 354, p. 249-250, 2008.",
          "MARTIN, Jean-Clément. *La Terreur*: part maudite de la Révolution. Paris: Gallimard, 2010.",
          "MAYEUR, Jean-Marie. *Catholicisme social et démocratie chrétienne*. Paris: Cerf, 1986.",
          "MICHEL, Louise. *Mémoires*. Paris: F. Roy, 1886.",
          "MOI, Toril. *Simone de Beauvoir*: the making of an intellectual woman. Oxford: Blackwell, 1994.",
          "MONTALEMBERT, Charles de. *L'Église libre dans l'État libre*: discours prononcé au congrès catholique de Malines, 1863. Paris, 1863.",
          "OFFEN, Karen. *European feminisms, 1700-1950*: a political history. Stanford: Stanford University Press, 2000.",
          "PERROT, Michelle. *Les femmes ou les silences de l'histoire*. Paris: Flammarion, 1998.",
          "PIKETTY, Thomas. *Les hauts revenus en France au XXe siècle*: inégalités et redistributions, 1901-1998. Paris: Grasset, 2001.",
          "PROST, Antoine. Compter les vivants et les morts : l'évaluation des pertes françaises de 1914-1918. *Le Mouvement social*, Paris, n. 1, 2008.",
          "RICHTER, Melvin. Tocqueville on threats to liberty in democracies. In: WELCH, Cheryl B. (ed.). *The Cambridge companion to Tocqueville*. Cambridge: Cambridge University Press, 2006.",
          "RIOT-SARCEY, Michèle. *La démocratie à l'épreuve des femmes*: trois figures critiques du pouvoir, 1830-1848. Paris: Albin Michel, 1994.",
          "ROSANVALLON, Pierre. *Le moment Guizot*. Paris: Gallimard, 1985.",
          "ROSANVALLON, Pierre. *L'État en France de 1789 à nos jours*. Paris: Seuil, 1990.",
          "ROSANVALLON, Pierre. *Le sacre du citoyen*: histoire du suffrage universel en France. Paris: Gallimard, 1992. Edição citada de 1994.",
          "ROSANVALLON, Pierre. *La démocratie inachevée*: histoire de la souveraineté du peuple en France. Paris: Gallimard, 2000.",
          "SAND, George. *Indiana*. Paris: Roret, 1832.",
          "SCOTT, Joan Wallach. *Only paradoxes to offer*: French feminists and the rights of man. Cambridge, Mass.: Harvard University Press, 1996.",
          "SIEDENTOP, Larry. *Inventing the individual*: the origins of Western liberalism. London: Allen Lane, 2014.",
          "SIMONIN, Anne. *Tribunal révolutionnaire*: Paris 1793-1794. Paris, 2024.",
          "SUTHERLAND, Donald M. G. *France 1789-1815*: revolution and counterrevolution. London: Fontana, 1985. Edição citada de 1986.",
          "TACKETT, Timothy. *The coming of the Terror in the French Revolution*. Cambridge, Mass.: Harvard University Press, 2015.",
          "TOCQUEVILLE, Alexis de. *De la démocratie en Amérique*. Paris: Charles Gosselin, 1835. Tome premier.",
          "TOCQUEVILLE, Alexis de. *De la démocratie en Amérique*. Paris: Charles Gosselin, 1840. Tome second.",
          "TOCQUEVILLE, Alexis de. *L'Ancien Régime et la Révolution*. Paris: Michel Lévy frères, 1856.",
          "TRISTAN, Flora. *Union ouvrière*. Paris: Prévot; Rouanet, 1843.",
          "VALLIN, Jacques. Générations sacrifiées : le bilan démographique de la Grande Guerre. *Population et Sociétés*, Paris, n. 510, 2014.",
          "WELCH, Cheryl B. *De Tocqueville*. Oxford: Oxford University Press, 2001.",
          "AGERON, Charles-Robert. *Histoire de l'Algérie contemporaine*. Paris: Presses Universitaires de France, 1990.",
          "BAT, Jean-Pierre. *Le syndrome Foccart: la politique française en Afrique, de 1959 à nos jours*. Paris: Gallimard, 2012.",
          "BÉNOT, Yves. *La Révolution française et la fin des colonies*. Paris: La Découverte, 1987.",
          "BLANCHARD, Pascal; BANCEL, Nicolas; LEMAIRE, Sandrine. *La fracture coloniale: la société française au prisme de l'héritage colonial*. Paris: La Découverte, 2005.",
          "BRANCHE, Raphaëlle. *La torture et l'armée pendant la guerre d'Algérie, 1954-1962*. Paris: Gallimard, 2001.",
          "BROCHEUX, Pierre. *Une histoire économique du Viet Nam, 1850-2007*. Paris: Les Indes Savantes, 2007.",
          "CASTEL, Robert. *Les métamorphoses de la question sociale: une chronique du salariat*. Paris: Fayard, 1995.",
          "CONKLIN, Alice L. *A mission to civilize: the republican idea of empire in France and West Africa, 1895-1930*. Stanford: Stanford University Press, 1997.",
          "COOPER, Frederick. *Citizenship between empire and nation: remaking France and French Africa, 1945-1960*. Princeton: Princeton University Press, 2014.",
          "COOPER, Frederick; STOLER, Ann Laura (org.). *Tensions of empire: colonial cultures in a bourgeois world*. Berkeley: University of California Press, 1997.",
          "DORIGNY, Marcel. *Les abolitions de l'esclavage*. Paris: Presses Universitaires de France, 2018.",
          "DUBOIS, Laurent. *Avengers of the New World: the story of the Haitian Revolution*. Cambridge: Harvard University Press, 2004.",
          "ELTIS, David; RICHARDSON, David. *Atlas of the transatlantic slave trade*. New Haven: Yale University Press, 2010.",
          "FERRY, Jules. Discours à la Chambre des députés, 28 de julho de 1885. In: *Journal officiel de la République française*, Paris, 1885.",
          "FRANÇA. *Décret du 27 avril 1848 relatif à l'abolition de l'esclavage dans les colonies et possessions françaises*. Paris, 1848.",
          "FRANÇA. *Loi n. 56-619 du 23 juin 1956*, dita lei-quadro Defferre. Paris, 1956.",
          "FRANÇA. *Préambule de la Constitution du 27 octobre 1946*. Paris, 1946.",
          "FRANÇA; FLN. *Accords d'Évian*, 18 de março de 1962. Évian, 1962.",
          "GARRIGUS, John D. *Before Haiti: race and citizenship in French Saint-Domingue*. New York: Palgrave Macmillan, 2006.",
          "GEGGUS, David Patrick. *Haitian Revolutionary studies*. Bloomington: Indiana University Press, 2001.",
          "GIRARDET, Raoul. *L'idée coloniale en France de 1871 à 1962*. Paris: La Table Ronde, 1972.",
          "GIRARDET, Raoul. L'apothéose de la «plus grande France»: l'idée coloniale devant l'opinion française (1930-1935). *Revue française de science politique*, Paris, v. 18, n. 6, 1968.",
          "HOUSE, Jim; MACMASTER, Neil. *Paris 1961: Algerians, state terror, and memory*. Oxford: Oxford University Press, 2006.",
          "JAMES, C. L. R. *The black Jacobins: Toussaint L'Ouverture and the San Domingo Revolution*. London: Penguin, 2001.",
          "JENNINGS, Lawrence C. *French anti-slavery: the movement for the abolition of slavery in France, 1802-1848*. Cambridge: Cambridge University Press, 2000.",
          "JORDI, Jean-Jacques. *De l'exode à l'exil: rapatriés et pieds-noirs en France*. Paris: L'Harmattan, 1993.",
          "JULIEN, Charles-André. *Histoire de l'Algérie contemporaine: la conquête et les débuts de la colonisation, 1827-1871*. Paris: Presses Universitaires de France, 1964.",
          "KATEB, Kamel. *Européens, «indigènes» et juifs en Algérie, 1830-1962: représentations et réalités des populations*. Paris: Institut National d'Études Démographiques, 2001.",
          "LEBOVICS, Herman. Donner à voir l'Empire colonial: l'Exposition coloniale internationale de Paris en 1931. *Gradhiva*, Paris, n. 7, 1989.",
          "LOGEVALL, Fredrik. *Embers of war: the fall of an empire and the making of America's Vietnam*. New York: Random House, 2012.",
          "NIORT, Jean-François. *Le Code noir: idées reçues sur un texte symbolique*. Paris: Le Cavalier Bleu, 2015.",
          "PEABODY, Sue. *There are no slaves in France: the political culture of race and slavery in the Ancien Régime*. Oxford: Oxford University Press, 1996.",
          "POPKIN, Jeremy D. *The first emancipation: the forgotten story of how the French Revolution abolished slavery*. Chicago: University of Chicago Press, 2023.",
          "SAADA, Emmanuelle. *Les enfants de la colonie: les métis de l'Empire français entre sujétion et citoyenneté*. Paris: La Découverte, 2007.",
          "SALA-MOLINS, Louis. *Le Code noir ou le calvaire de Canaan*. Paris: Presses Universitaires de France, 1987.",
          "SCHMIDT, Nelly. *Victor Schoelcher et l'abolition de l'esclavage*. Paris: Fayard, 1994.",
          "SCHOELCHER, Victor. *Des colonies françaises: abolition immédiate de l'esclavage*. Paris: Pagnerre, 1842.",
          "SESSIONS, Jennifer E. *By sword and plow: France and the conquest of Algeria*. Ithaca: Cornell University Press, 2011.",
          "STORA, Benjamin. *La gangrène et l'oubli: la mémoire de la guerre d'Algérie*. Paris: La Découverte, 1991.",
          "THÉNAULT, Sylvie. *Histoire de la guerre d'indépendance algérienne*. Paris: Flammarion, 2005.",
          "TOCQUEVILLE, Alexis de. *L'Ancien Régime et la Révolution*. Paris: Gallimard, 2009. Edição original de 1856.",
          "TROUILLOT, Michel-Rolph. *Silencing the past: power and the production of history*. Boston: Beacon Press, 1995.",
          "VIDAL-NAQUET, Pierre. *La torture dans la République: essai d'histoire et de politique contemporaines, 1954-1962*. Paris: Minuit, 1972.",
          "WEIL, Patrick. *Qu'est-ce qu'un Français? Histoire de la nationalité française depuis la Révolution*. Paris: Grasset, 2002.",
          "WILDER, Gary. *The French imperial nation-state: negritude and colonial humanism between the two World Wars*. Chicago: University of Chicago Press, 2005.",
          "AGULHON, Maurice. *1848 ou l'apprentissage de la République*. Paris: Seuil, 1973.",
          "ALBIGÈS, Luce-Marie. *La première abolition de l'esclavage en 1794*. Paris: L'histoire par l'image, 2006. Disponível em: http://histoire-image.org/etudes/premiere-abolition-esclavage-1794",
          "BAUBÉROT, Jean. *Histoire de la laïcité en France*. Paris: Presses universitaires de France, 2004.",
          "BECKER, Jean-Jacques. *La Grande Guerre*. Paris: Presses universitaires de France, 1985.",
          "BENOT, Yves; DORIGNY, Marcel. *Grégoire et la cause des Noirs*. Paris: APECE; Société française d'histoire d'outre-mer, 2000.",
          "BERSTEIN, Serge. *La France des années 30*. Paris: Armand Colin, 1988.",
          "COBBAN, Alfred. *A history of modern France*. London: Penguin, 1999.",
          "CONSELHO NACIONAL DA RESISTÊNCIA. *Programme du Conseil national de la Résistance*. França, 15 mar. 1944. Disponível em: https://www.memoiredutravailalasecuritesociale.org/wp-content/uploads/2021/09/programme_du_conseil_national_de_la_resistance.pdf",
          "CONSTANT, Benjamin. *De la liberté des anciens comparée à celle des modernes*. Paris, 1819. Extratos publicados pela revista *Constructif*, via Cairn.info. Disponível em: https://shs.cairn.info/revue-constructif-2022-1-page-6?lang=fr",
          "COQUERY-VIDROVITCH, Catherine. *Enjeux politiques de l'histoire coloniale*. Marseille: Agone, 2009.",
          "DIDEROT, Denis; ALEMBERT, Jean le Rond d' (org.). *Encyclopédie ou dictionnaire raisonné des sciences, des arts et des métiers*. Tome I: A-AZY. Paris, 1751. Disponível em: https://www.parismuseescollections.paris.fr/ru/node/234598",
          "FRANÇA. *Déclaration du 26 août 1789 des droits de l'homme et du citoyen*. Paris: Légifrance, 1789. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000697056",
          "FRANÇA. *Code civil*. Paris: Légifrance, 1804. Disponível em: https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006070721/1804-03-30",
          "FRANÇA. Assembleia Nacional. *9 décembre 1905: la loi de séparation des Églises et de l'État*. Paris: Assembleia Nacional, 1905. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/troisieme-republique/la-loi-de-separation-des-eglises-et-de-l-etat",
          "FRANÇA. Assembleia Nacional. *1935-1936: adoption et publication du programme du rassemblement populaire; victoire du Front populaire*. Paris: Assembleia Nacional. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/troisieme-republique/adoption-et-publication-du-programme-du-rassemblement-populaire-victoire-du-front-populaire",
          "FRANÇA. Assembleia Nacional. *Des Accords de Matignon aux cinq premières lois adoptées*. Paris: Assembleia Nacional. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire/il-y-a-90-ans-le-front-populaire-et-les-lois-sociales-de-la-republique/des-accords-de-matignon-aux-cinq-premieres-lois-adoptees",
          "FRANÇA. Assembleia Nacional. *21 avril 1944: l'accession des femmes au droit de vote*. Paris: Assembleia Nacional, 1944. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-guerre-mondiale/l-accession-des-femmes-au-droit-de-vote",
          "FRANÇA. Archives nationales. *The Appeal of 18 June 1940*. Paris: Archives nationales. Disponível em: https://www.archives-nationales.culture.gouv.fr/presentation-en-anglais-de-lexposition-lappel-du-18-juin-1940",
          "FRANÇA. Ministério da Defesa. *Les chemins de la mémoire*, n. 254, maio-jun. 2016: Verdun 1916-2016. Paris: Ministério da Defesa, 2016. Disponível em: https://defense.gouv.fr/sites/default/files/chemins-memoire/20160614_CDM-254_Verdun-1916-2016_1GM_mai-juin-2016.pdf",
          "FRANÇA. Ministério da Saúde. *Loi relative à l'interruption volontaire de grossesse: 50 ans d'héritage*. Paris: Ministério da Saúde, 2025. Disponível em: https://sante.gouv.fr/actualites/actualites-du-ministere/article/loi-relative-a-l-interruption-volontaire-de-grossesse-50-ans-d-heritage",
          "FRANÇA. *Ordonnance du 21 avril 1944 portant organisation des pouvoirs publics après la Libération*. Argel, 1944.",
          "FRANÇA. *Ordonnance n. 45-2250 du 4 octobre 1945 portant organisation de la sécurité sociale*. Paris: Légifrance, 1945. Disponível em: https://www.legifrance.gouv.fr/loda/id/LEGISCTA000038194170",
          "FRANÇA. *Constitution du 4 octobre 1958*. Paris: Légifrance, 1958. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356",
          "FRANÇA. Presidência da República. *La Constitution de la Cinquième République*. Paris: Élysée. Disponível em: https://www.elysee.fr/la-presidence/la-constitution-de-la-cinquieme-republique",
          "FRANÇA. Presidência da República. *The Declaration of the Rights of Man and of the Citizen*. Paris: Élysée. Disponível em: https://www.elysee.fr/en/french-presidency/the-declaration-of-the-rights-of-man-and-of-the-citizen",
          "FRANÇA; FRENTE DE LIBERTAÇÃO NACIONAL. *Accords d'Évian*. Évian-les-Bains, 18 mar. 1962. Disponível em: https://www.exode1962.fr/exode1962/accords-evian/accords.html",
          "GOUGES, Olympe de. *Déclaration des droits de la femme et de la citoyenne*. Paris, 1791. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges",
          "HALPÉRIN, Jean-Louis. *Le Code civil*. Paris: Dalloz, 2001.",
          "HOBSBAWM, Eric J. *A era das revoluções*. Rio de Janeiro: Paz e Terra, 1977.",
          "HOBSBAWM, Eric J. *A era do capital*. Rio de Janeiro: Paz e Terra, 1982.",
          "HOBSBAWM, Eric J. *Era dos extremos*. São Paulo: Companhia das Letras, 1995.",
          "JOLY, Laurent. *La rafle du Vel d'Hiv, juillet 1942*. Paris: Grasset, 2022.",
          "KLARSFELD, Serge. *Vichy-Auschwitz: le rôle de Vichy dans la solution finale de la question juive en France*. Paris: Fayard, 1983.",
          "LEFEBVRE, Georges. *A Revolução Francesa*. São Paulo: IBRASA, 1979.",
          "MARQUIS, Pierre. *Il y a 84 ans, la rafle du Vél' d'Hiv' de juillet 1942*. Paris: Vie publique, 2022. Disponível em: https://www.vie-publique.fr/parole-dexpert/285291-il-y-84-ans-la-rafle-du-vel-dhiv-de-juillet-1942",
          "MARRUS, Michael R.; PAXTON, Robert O. *Vichy et les Juifs*. Paris: Calmann-Lévy, 1981.",
          "MARX, Karl. *O 18 brumário de Luís Bonaparte*. São Paulo: Boitempo, 2011a.",
          "MARX, Karl. *A guerra civil na França*. São Paulo: Boitempo, 2011b.",
          "MICHEL, Louise. *La Commune*. Paris: P.-V. Stock, 1898.",
          "MONTESQUIEU, Charles de Secondat, barão de. *De l'esprit des lois*. Genebra, 1748.",
          "POPKIN, Jeremy D. *The first emancipation: the forgotten history of abolition in revolutionary France*. Princeton: Princeton University Press, 2023.",
          "PRICE, Roger. *A concise history of France*. Cambridge: Cambridge University Press, 1993.",
          "PROST, Antoine; KRUMEICH, Gerd. *Verdun 1916: une histoire franco-allemande de la bataille*. Paris: Tallandier, 2010.",
          "RÉMOND, René. *Introduction à l'histoire de notre temps*. Paris: Seuil, 1974.",
          "ROUGERIE, Jacques. *Paris libre 1871*. Paris: Seuil, 2004.",
          "ROUSSEAU, Jean-Jacques. *Du contrat social*. Amsterdã, 1762.",
          "ROUSSO, Henry. *Le syndrome de Vichy*. Paris: Seuil, 1987.",
          "SIEYÈS, Emmanuel Joseph. *Qu'est-ce que le Tiers état?* 3. ed. Paris, 1789. Disponível em: http://www.leboucher.com/pdf/sieyes/tiers.pdf",
          "SOBOUL, Albert. *História da Revolução Francesa*. Rio de Janeiro: Zahar, 1974.",
          "STORA, Benjamin. *Histoire de l'Algérie coloniale, 1830-1954*. Paris: La Découverte, 1991.",
          "TOCQUEVILLE, Alexis de. *De la démocratie en Amérique*. Tome premier. Paris, 1835. Disponível em: https://www.gutenberg.org/ebooks/30513",
          "TOCQUEVILLE, Alexis de. *L'ancien régime et la révolution*. Paris: Michel Lévy frères, 1856. Disponível em: https://www.gutenberg.org/ebooks/54339",
          "VOVELLE, Michel. *La Révolution française*. Paris: Armand Colin, 1999.",
          "WINOCK, Michel. *La France politique*. Paris: Seuil, 2004.",
          "ZOLA, Émile. *J'accuse...!* Paris: L'Aurore, 13 jan. 1898. Disponível em: https://www.gutenberg.org/ebooks/76045",
          "CONSTANT, Benjamin. *De la liberté des anciens comparée à celle des modernes*. Paris, 1819. Disponível em: https://www.panarchy.org/constant/liberte.1819.html. Acesso em: 28 dez. 2026.",
          "FRANÇA. *Article 213 du Code civil*, version en vigueur au 22 septembre 1942. Paris: Légifrance, 1942. Disponível em: https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000020558811/1942-09-22. Acesso em: 28 dez. 2026.",
          "FRANÇA. ASSEMBLÉE NATIONALE. *21 avril 1944: l'accession des femmes au droit de vote*, ordonnance du 21 avril 1944, article 17. Paris, 1944. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-guerre-mondiale/l-accession-des-femmes-au-droit-de-vote. Acesso em: 28 dez. 2026.",
          "HENRY, Louis; BLAYO, Yves. *La population de la France de 1740 à 1860*. Paris: Population, 1975. Disponível em: https://www.persee.fr/doc/pop_0032-4663_1975_hos_30_1_15696. Acesso em: 28 dez. 2026.",
          "BIARD, Michel. *À propos des révoltes et révolutions de la fin du XVIIIe siècle*. Paris: Annales historiques de la Révolution française, 2005. Disponível em: https://www.persee.fr/doc/ahrf_0003-4436_2005_num_340_1_2770?pageId=T1_159. Acesso em: 28 dez. 2026.",
          "TOCQUEVILLE, Alexis de. *De la démocratie en Amérique, tome premier*. Paris, 1835. Edição digital produzida a partir de imagens da Bibliothèque nationale de France (BnF/Gallica). Disponível em: https://www.gutenberg.org/ebooks/30513. Acesso em: 28 dez. 2026.",
          "TRISTAN, Flora. *Union ouvrière*. Paris, 1843. Segunda edição, Paris, 1844. Disponível em: https://fr.wikisource.org/wiki/Union_ouvri%C3%A8re/Texte_entier. Acesso em: 28 dez. 2026.",
          "FRANÇA. *Code noir, ou Recueil d'édits, déclarations et arrêts, concernant la discipline et le commerce des esclaves nègres des îles françaises de l'Amérique*. Édito de março de 1685. Texto transcrito: https://fr.wikisource.org/wiki/Code_noir/1685 — Endereço Gallica transcrito em resultado de busca acadêmico, sem abertura direta confirmada nesta redação: https://gallica.bnf.fr/ark:/12148/btv1b86086055",
          "FRANÇA. *Déclaration des droits de l'homme et du citoyen du 26 août 1789*. Légifrance: https://www.legifrance.gouv.fr/loda/id/LEGIARTI000006527432/",
          "FRANÇA. Assembleia Nacional. *27 avril 1848: l'abolition de l'esclavage*. https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-republique/l-abolition-de-l-esclavage",
          "FRANÇA. Senado. *Victor Schoelcher et l'abolition de l'esclavage*. https://archives.senat.fr/en-2025-le-senat-fete-ses-150-ans/victor-schoelcher-et-labolition-de-lesclavage.html",
          "FERRY, Jules. *Débats sur la politique coloniale en France, 1885*: discurso de 28 de julho de 1885 e réplica de Clemenceau, 30 de julho de 1885. Transcrição acadêmica: https://clio-texte.clionautes.org/debats-sur-la-politique-coloniale-en-france.html",
          "FRANÇA. *Préambule de la Constitution du 27 octobre 1946*. Conselho Constitucional: https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/preambule-de-la-constitution-du-27-octobre-1946",
          "FRANÇA. *Loi n. 56-619 du 23 juin 1956*, lei-quadro Defferre. Digithèque MJP, Universidade de Perpignan: https://mjp.univ-perp.fr/france/loi1956-619.htm",
          "FRANÇA; FLN. *Accords d'Évian, 18 de março de 1962: declarações governamentais de 19 de março de 1962 relativas à Argélia*. Digithèque MJP, Universidade de Perpignan: https://mjp.univ-perp.fr/france/1962-1903evian.htm",
          "FRANÇA. Archives nationales. *Les sources sur la guerre d'Algérie (1954–1962) aux Archives nationales*: ficha de ajuda à pesquisa, com referência à Archives nationales d'outre-mer e ao Service historique de la Défense. https://www.siv.archives-nationales.culture.gouv.fr/siv/cms/content/pdf.action?uuid=91a3763c-d31e-4109-8988-c6630ac2ef36&version=12&preview=false&template=aideRecherche/aideRecherchePdf",
          "FRANÇA. Ministério da Europa e dos Negócios Estrangeiros, Archives diplomatiques. *Papiers Bruno de Leusse (493PAAP)*: fundo com versões preparatórias e negociações dos acordos de Évian. https://archivesdiplomatiques.diplomatie.gouv.fr/media/65e6db56-ea5d-4d74-86ff-3d0e68680d71.pdf",
          "TOCQUEVILLE, Alexis de. *L'Ancien Régime et la Révolution*: texto integral transcrito. https://fr.wikisource.org/wiki/L%E2%80%99Ancien_R%C3%A9gime_et_la_R%C3%A9volution/Texte_entier",
          "SIEYÈS, Emmanuel Joseph. *Qu'est-ce que le Tiers état?* 3. ed. Paris, 1789. Edição digital das Éditions du Boucher, com ortografia modernizada a partir da terceira edição de 1789. Disponível em: http://www.leboucher.com/pdf/sieyes/tiers.pdf",
          "GOUGES, Olympe de. *Déclaration des droits de la femme et de la citoyenne*. Paris, 1791. Texto integral reproduzido pela Assembleia Nacional, com preâmbulo e dezessete artigos. Disponível em: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges",
          "FRANÇA. *Code civil*. Paris: Légifrance, 1804. Versão histórica do Código promulgado em 21 de março de 1804. Disponível em: https://www.legifrance.gouv.fr/loda/id/LEGITEXT000006070721/1804-03-30",
          "TOCQUEVILLE, Alexis de. *De la démocratie en Amérique*. Tome premier. Paris, 1835. Edição em domínio público do Project Gutenberg, produzida a partir de imagens da BnF/Gallica. Disponível em: https://www.gutenberg.org/ebooks/30513",
          "TOCQUEVILLE, Alexis de. *L'ancien régime et la révolution*. Paris: Michel Lévy frères, 1856. Edição em domínio público do Project Gutenberg. Disponível em: https://www.gutenberg.org/ebooks/54339",
          "ZOLA, Émile. *J'accuse...!* Paris: L'Aurore, 13 jan. 1898. Carta aberta ao presidente da República em defesa de Alfred Dreyfus, em edição do Project Gutenberg a partir de imagens da BnF/Gallica. Disponível em: https://www.gutenberg.org/ebooks/76045",
          "FRANÇA. Archives nationales. *The Appeal of 18 June 1940*. Paris: Archives nationales. Página sobre o manuscrito do apelo do general de Gaulle, sua difusão pela BBC e sua transferência aos arquivos públicos. Disponível em: https://www.archives-nationales.culture.gouv.fr/presentation-en-anglais-de-lexposition-lappel-du-18-juin-1940",
          "FRANÇA. *Constitution du 4 octobre 1958*. Paris: Légifrance, 1958. Texto oficial consolidado da Constituição da Quinta República. Disponível em: https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000571356",
          "FRANÇA. Presidência da República. *La Constitution de la Cinquième République*. Paris: Élysée. Apresentação oficial da gênese de 1958 e texto constitucional. Disponível em: https://www.elysee.fr/la-presidence/la-constitution-de-la-cinquieme-republique",
          "FRANÇA; FRENTE DE LIBERTAÇÃO NACIONAL. *Accords d'Évian*. Évian-les-Bains, 18 mar. 1962. Texto integral do acordo de cessar-fogo e das declarações governamentais relativas à Argélia. Disponível em: https://www.exode1962.fr/exode1962/accords-evian/accords.html"
      ]
  },

  103: {
    title: "Protocolo de Auditoria Documental e Citações Verificadas — Registro nº 03 (Revolução Industrial e Capitalismo)",
    citations: [
      {
        number: 1,
        author: "Adam Smith — A Riqueza das Nações (1776)",
        category: "Tratado Clássico / Divisão do Trabalho",
        quoteText: "Um homem puxa o arame, outro o endireita, um terceiro o corta, um quarto o afia, um quinto esmerilha a ponta para receber a cabeça... A importante atividade de fabricar um alfinete é assim dividida em cerca de dezoito operações distintas. Com essa divisão, dez pessoas podiam fabricar mais de quarenta e oito mil alfinetes em um único dia. Mas se todos tivessem trabalhado separadamente, certamente nenhum deles teria conseguido produzir sequer vinte.",
        source: "SMITH, Adam. An Inquiry into the Nature and Causes of the Wealth of Nations. Londres: W. Strahan e T. Cadell, 1776. Livro I, Capítulo I.",
        analise: "Demonstração seminal de que a divisão social e técnica do trabalho multiplica exponencialmente as forças produtivas e gera a opulência universal em uma sociedade civilizada."
      },
      {
        number: 2,
        author: "Adam Smith — A Riqueza das Nações (1776)",
        category: "Tratado Clássico / O Mecanismo da Mão Invisível",
        quoteText: "Não é da benevolência do açougueiro, do cervejeiro ou do padeiro que esperamos o nosso jantar, mas da consideração que eles têm pelo seu próprio interesse. Não nos dirigimos à sua humanidade, mas ao seu amor-próprio, e nunca lhes falamos das nossas necessidades, mas das suas vantagens... Ao perseguir o seu próprio interesse, ele frequentemente promove o da sociedade de modo mais eficaz do que se realmente pretendesse promovê-lo.",
        source: "SMITH, Adam. The Wealth of Nations. 1776. Livro I, Cap. II e Livro IV, Cap. II.",
        analise: "Fundamentação clássica da coordenação descentralizada pelo sistema de preços e da soberania do consumidor no mercado concorrencial."
      },
      {
        number: 3,
        author: "David Ricardo — Princípios de Economia Política (1817)",
        category: "Teoria do Valor e Comércio Internacional",
        quoteText: "O valor de uma mercadoria depende da quantidade relativa de trabalho necessária para a sua produção... Num sistema de comércio perfeitamente livre, cada país dedica naturalmente o seu capital e o seu trabalho às atividades que lhe são mais benéficas.",
        source: "RICARDO, David. On the Principles of Political Economy and Taxation. Londres: John Murray, 1817. Capítulos I e VII.",
        analise: "Formulação da teoria das vantagens comparativas e consolidação da teoria do valor-trabalho que seria retomada criticamente por Marx."
      },
      {
        number: 4,
        author: "Relatório Parlamentar da Comissão Sadler (1832)",
        category: "Documento Parlamentar Oficial / Testemunho Operário",
        quoteText: "Comecei a trabalhar com menos de oito anos. Das seis da manhã até às oito da noite, com apenas trinta minutos de intervalo ao meio-dia. Se nos atrasássemos por cinco minutos, éramos açoitados com correias de couro. Vi meus companheiros perderem dedos e braços esmagados nas engrenagens das máquinas desprotegidas.",
        source: "GREAT BRITAIN. Parliament. Report of the Select Committee on the Bill for the Regulation of Factories. House of Commons Sessional Papers, 1832.",
        analise: "Evidência estenográfica incontestável da brutalidade das jornadas de trabalho e da mutilação física de crianças nas tecelagens britânicas."
      },
      {
        number: 5,
        author: "Factory Act de 1833 — Estatuto Oficial do Parlamento Britânico",
        category: "Legislação Protetiva Pioneira",
        quoteText: "Fica proibido o trabalho noturno para menores de dezoito anos em fábricas têxteis; nenhuma criança com menos de nove anos de idade será admitida a trabalhar; e a jornada máxima para menores de treze anos não excederá quarenta e oito horas semanais. Ficam criados quatro Inspetores Reais de Fábrica com plenos poderes de fiscalização e sanção penal.",
        source: "GREAT BRITAIN. 3 & 4 Will. IV, c. 103 (Factory Act 1833). Londres: Eyre & Spottiswoode, 1833.",
        analise: "O marco inaugural da intervenção jurídica do Estado liberal britânico sobre o dogma do laissez-faire contratual absoluto."
      },
      {
        number: 6,
        author: "Friedrich Engels — A Situação da Classe Trabalhadora na Inglaterra (1845)",
        category: "Investigação Sociológica Empírica",
        quoteText: "Em Manchester, no bairro de Little Ireland, quatro mil operários vivem amontoados em casebres de dois cômodos cercados de charcos pútridos de esgoto. O ar é espesso de cinza e fuligem. A mortalidade infantil alcança mais de 50% antes dos cinco anos de idade.",
        source: "ENGELS, Friedrich. Die Lage der arbeitenden Klasse in England. Leipzig: Otto Wigand, 1845. Capítulo sobre as grandes cidades.",
        analise: "Primeiro estudo empírico exaustivo da geografia urbana da miséria e da insalubridade produzidas pelo capitalismo fabril desregulado."
      },
      {
        number: 7,
        author: "Karl Marx — O Capital: Crítica da Economia Política, Livro I (1867)",
        category: "Crítica Econômico-Filosófica",
        quoteText: "O capital é trabalho morto que, como um vampiro, só vive de sugar trabalho vivo, e vive tanto mais quanto mais trabalho suga. O tempo durante o qual o trabalhador trabalha é o tempo durante o qual o capitalista consome a força de trabalho que comprou.",
        source: "MARX, Karl. Das Kapital: Kritik der politischen Oekonomie. Hamburgo: Otto Meissner, 1867. Capítulo X: A Jornada de Trabalho.",
        analise: "Demonstração teórica de que o valor excedente (mais-valia) decorre da extensão temporal do trabalho não pago extorquido do operário."
      },
      {
        number: 8,
        author: "Carta do Povo — The People’s Charter (1838)",
        category: "Documento Político / Movimento Cartista",
        quoteText: "Reivindicamos os Seis Pontos: 1. Sufrágio universal para todos os homens adultos; 2. Voto secreto por cédula; 3. Abolição de qualquer censo de propriedade para deputados; 4. Pagamento de subsídios aos parlamentares; 5. Igualdade de distritos eleitorais; 6. Parlamentos anuais.",
        source: "LONDON WORKING MEN’S ASSOCIATION. The People’s Charter. Londres, 1838.",
        analise: "Primeiro programa político democrático de massas formulado autonomamente pela classe trabalhadora moderna."
      },
      {
        number: 9,
        author: "Karl Polanyi — A Grande Transformação (1944)",
        category: "Historiografia Econômico-Institucional",
        quoteText: "Permitir que o mecanismo de mercado seja o único diretor do destino dos seres humanos e de seu ambiente natural equivaleria à demolição da sociedade. Pois a suposta mercadoria 'força de trabalho' não pode ser empurrada, usada indiscriminadamente ou mesmo deixada sem uso, sem afetar o indivíduo humano que é o portador dessa mercadoria peculiar.",
        source: "POLANYI, Karl. The Great Transformation: The Political and Economic Origins of Our Time. Nova York: Farrar & Rinehart, 1944. Capítulo 6.",
        analise: "Conceito clássico de mercadoria fictícia (trabalho, terra e dinheiro) e do contramovimento de autoproteção social contra a utopia do mercado autorregulado."
      }
    ],
    syntheses: [
      {
        number: 1,
        authorOrSchool: "1. Historiografia Social Crítica (Eric Hobsbawm & E. P. Thompson)",
        synthesisText: "A Revolução Industrial inglesa não foi um mero evento técnico de engenharia, mas uma catástrofe social profunda que destroçou a comunidade camponesa e artesanal tradicional, impondo a disciplina implacável do relógio e forjando a consciência política autônoma da classe operária através do conflito.",
        supportingReference: "HOBSBAWM, Eric. Da Revolução Industrial Inglesa ao Imperialismo (1978); THOMPSON, E. P. A Formação da Classe Operária Inglesa (1987)."
      },
      {
        number: 2,
        authorOrSchool: "2. Tese Institucionalista da Mercadoria Fictícia (Karl Polanyi)",
        synthesisText: "O mercado autorregulado não foi um fenômeno 'espontâneo' da natureza humana, mas um artifício planejado e imposto coercitivamente pelo Estado liberal do século XIX, gerando um contramovimento indispensável de autodefesa da sociedade (sindicatos, legislação fabril e previdência).",
        supportingReference: "POLANYI, Karl. A Grande Transformação: As Origens Políticas e Econômicas da Nossa Época (1944)."
      },
      {
        number: 3,
        authorOrSchool: "3. Nova História Econômica e Inovação Tecnológica (Robert C. Allen & Joel Mokyr)",
        synthesisText: "A industrialização britânica foi impulsionada pela combinação singular de salários reais relativamente elevados e energia fóssil (carvão) extremamente barata, o que tornou economicamente lucrativo para os empresários investirem em máquinas de substituição de trabalho humano.",
        supportingReference: "ALLEN, Robert C. The British Industrial Revolution in Global Perspective (2009); MOKYR, Joel. The Gifts of Athena: Historical Origins of the Knowledge Economy (2002)."
      },
      {
        number: 4,
        authorOrSchool: "4. Tradição Clássica e da Ordem Espontânea (Adam Smith & Friedrich Hayek)",
        synthesisText: "O sistema de livre concorrência e preços livres opera como um dispositivo cibernético de coordenação do conhecimento disperso da sociedade, permitindo multiplicar a riqueza global e garantir liberdades civis sem recorrer à planificação autoritária do Estado.",
        supportingReference: "SMITH, Adam. A Riqueza das Nações (1776); HAYEK, Friedrich. The Use of Knowledge in Society (1945); The Constitution of Liberty (1960)."
      }
    ],
    referenceCategories: [
      {
        category: "I. Fontes Primárias e Tratados Clássicos Fundamentais",
        items: [
          "SMITH, Adam. An Inquiry into the Nature and Causes of the Wealth of Nations. Londres: W. Strahan e T. Cadell, 1776. 2 v.",
          "MALTHUS, Thomas Robert. An Essay on the Principle of Population. Londres: J. Johnson, 1798.",
          "RICARDO, David. On the Principles of Political Economy and Taxation. Londres: John Murray, 1817.",
          "GREAT BRITAIN. Report of the Select Committee on the Bill for the Regulation of Factories (Sadler Report). Londres: House of Commons, 1832.",
          "GREAT BRITAIN. Factory Act 1833 (3 & 4 Will. IV, c. 103). Londres: Eyre & Spottiswoode, 1833.",
          "GREAT BRITAIN. Factory Act 1844 (7 & 8 Vict., c. 15). Londres: Queen’s Printer, 1844.",
          "LONDON WORKING MEN’S ASSOCIATION. The People’s Charter. Londres, 1838.",
          "ENGELS, Friedrich. Die Lage der arbeitenden Klasse in England. Leipzig: Otto Wigand, 1845.",
          "MARX, Karl; ENGELS, Friedrich. Manifest der Kommunistischen Partei. Londres: J. E. Burghard, 1848.",
          "MARX, Karl. Das Kapital: Kritik der politischen Oekonomie (Erster Band). Hamburgo: Otto Meissner, 1867."
        ]
      },
      {
        category: "II. Fontes Digitais e Arquivos Históricos Verificados",
        items: [
          "University of Edinburgh — Adam Smith Library Special Collections: https://library.ed.ac.uk/heritage-collections/collections-and-search/rare-books-manuscripts/rare-books-directory-section/adam-smith",
          "UK Parliamentary Archives — Hansard 1803–2005 & Factory Acts Legislation: https://api.parliament.uk/historic-hansard/index.html",
          "British Library — Working Class Movements and Industrial Revolution Manuscripts: https://www.webarchive.org.uk/archive/20210617103447mp_/https://www.bl.uk/romantics-and-victorians/themes",
          "Marxists Internet Archive — Marx & Engels Collected Works (MECW): https://www.marxists.org/archive/marx/works/",
          "Portal: Gallica (Bibliothèque Nationale de France) — buscar documentos da Revolução Industrial Francesa e Saint-Simon: https://gallica.bnf.fr",
          "Internet Archive — Primary Sources on the Industrial Revolution: https://archive.org"
        ]
      },
      {
        category: "III. Historiografia Especializada e Estudos Críticos",
        items: [
          "ALLEN, Robert C. The British Industrial Revolution in Global Perspective. Cambridge: Cambridge University Press, 2009.",
          "ASHTON, T. S. The Industrial Revolution, 1760–1830. Oxford: Oxford University Press, 1948.",
          "HOBSBAWM, Eric. Da Revolução Industrial Inglesa ao Imperialismo. Rio de Janeiro: Forense Universitária, 1978.",
          "HOBSBAWM, Eric. A Era das Revoluções: 1789–1848. Rio de Janeiro: Paz e Terra, 1977.",
          "LANDES, David S. Prometeu Desacorrentado: Transformação Tecnológica e Desenvolvimento Industrial na Europa Ocidental desde 1750 até os Dias de Hoje. Rio de Janeiro: Nova Fronteira, 1994.",
          "MOKYR, Joel. The Gifts of Athena: Historical Origins of the Knowledge Economy. Princeton: Princeton University Press, 2002.",
          "POLANYI, Karl. A Grande Transformação: As Origens da Nossa Época. Rio de Janeiro: Campus, 2000 [1944].",
          "STEDMAN JONES, Gareth. Languages of Class: Studies in English Working Class History 1832–1982. Cambridge: Cambridge University Press, 1983.",
          "THOMPSON, E. P. A Formação da Classe Operária Inglesa. Rio de Janeiro: Paz e Terra, 1987. 3 v.",
          "WEBER, Max. A Ética Protestante e o 'Espírito' do Capitalismo. São Paulo: Companhia das Letras, 2004 [1905]."
        ]
      },
      {
        category: "IV. Bibliografia Complementar: Eixos Temáticos e Debates Centrais",
        items: [
          "Eixo A — Defesa da Coordenação Descentralizada e dos Mercados: HAYEK, Friedrich. The Constitution of Liberty (1960); MISES, Ludwig von. O Cálculo Econômico na Comunidade Socialista (1920); SCHUMPETER, Joseph. Capitalismo, Socialismo e Democracia (1942).",
          "Eixo B — Críticas da Exploração, Pauperização e Alienação: MARX, Karl. Manuscritos Econômico-Filosóficos de 1844; LUXEMBURGO, Rosa. A Acumulação de Capital (1913); HARVEY, David. Os Limites do Capital (1982).",
          "Eixo C — Instituições, Direito e Regulação Fabril: EUCKEN, Walter. The Foundations of Economics (1950); COMMONS, John R. Institutional Economics (1934); WEBB, Sidney & Beatrice. Industrial Democracy (1897).",
          "Eixo D — Leituras Prioritárias Recomendadas: ALLEN (2009), HOBSBAWM (1978), POLANYI (1944) e THOMPSON (1987).",
          "Eixo E — O Problema Central da Economia Política: Como reconciliar a produtividade alocativa do mercado concorrencial com a justiça distributiva e a preservação do meio ambiente sob o império da democracia."
        ]
      },
      {
              "number": 101,
              "author": "SMITH, Adam. *An Inquiry into the Nature and Causes of the Wealth of Nations*. London: W. Strahan; T. Cadell, 1776.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Divisão do trabalho, extensão do mercado, salários/lucros/renda e os deveres do soberano (defesa, justiça, obras e instituições públicas). Não é manifesto de laissez-faire absoluto: Smith desconfia de monopólios e de comerciantes conspirando contra o público, e reserva funções ao Estado. Edição de leitura: Cannan (1904), sobre a 5ª edição (1789). Links verificados: nº 21 (EconLib) e nº 22 (Gutenberg).",
              "source": "SMITH, Adam. *An Inquiry into the Nature and Causes of the Wealth of Nations*. London: W. Strahan; T. Cadell, 1776.",
              "analise": "Divisão do trabalho, extensão do mercado, salários/lucros/renda e os deveres do soberano (defesa, justiça, obras e instituições públicas). Não é manifesto de laissez-faire absoluto: Smith desconfia de monopólios e de comerciantes conspirando contra o público, e reserva funções ao Estado. Edição de leitura: Cannan (1904), sobre a 5ª edição (1789). Links verificados: nº 21 (EconLib) e nº 22 (Gutenberg)."
      },
      {
              "number": 102,
              "author": "MALTHUS, Thomas Robert. *An Essay on the Principle of Population*. London: J. Johnson, 1798.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): População pressionando os meios de subsistência; freios preventivos e positivos. Ler a 1ª edição (1798) separada das edições posteriores, muito ampliadas e empíricas; a caricatura “geométrico x aritmético” sem os freios distorce o argumento. Links verificados: nº 23 (EconLib, 1ª edição), nº 24 (Gutenberg) e nº 28 (nota sobre as leituras equivocadas).",
              "source": "MALTHUS, Thomas Robert. *An Essay on the Principle of Population*. London: J. Johnson, 1798.",
              "analise": "População pressionando os meios de subsistência; freios preventivos e positivos. Ler a 1ª edição (1798) separada das edições posteriores, muito ampliadas e empíricas; a caricatura “geométrico x aritmético” sem os freios distorce o argumento. Links verificados: nº 23 (EconLib, 1ª edição), nº 24 (Gutenberg) e nº 28 (nota sobre as leituras equivocadas)."
      },
      {
              "number": 103,
              "author": "RICARDO, David. *On the Principles of Political Economy and Taxation*. London: John Murray, 1817; 3. ed. 1821.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Distribuição entre renda da terra, lucro e salários como problema central; valor, vantagens comparativas e, na 3ª edição, o capítulo novo “On Machinery”, admitindo que a máquina pode prejudicar os trabalhadores no curto prazo. Citar sempre a edição usada (1817 ou 1821). Link verificado: nº 25 (EconLib, 3ª edição).",
              "source": "RICARDO, David. *On the Principles of Political Economy and Taxation*. London: John Murray, 1817; 3. ed. 1821.",
              "analise": "Distribuição entre renda da terra, lucro e salários como problema central; valor, vantagens comparativas e, na 3ª edição, o capítulo novo “On Machinery”, admitindo que a máquina pode prejudicar os trabalhadores no curto prazo. Citar sempre a edição usada (1817 ou 1821). Link verificado: nº 25 (EconLib, 3ª edição)."
      },
      {
              "number": 104,
              "author": "MILL, John Stuart. *Principles of Political Economy with Some of Their Applications to Social Philosophy*. London: John W. Parker, 1848.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Síntese clássica madura: produção regida por leis “naturais”, distribuição como instituição humana e, portanto, reformável; abre espaço teórico para regulação, cooperativas e limites à herança dentro da economia política liberal. Edição de leitura: Ashley (1909), sobre a 7ª (1870). Link verificado: nº 26.",
              "source": "MILL, John Stuart. *Principles of Political Economy with Some of Their Applications to Social Philosophy*. London: John W. Parker, 1848.",
              "analise": "Síntese clássica madura: produção regida por leis “naturais”, distribuição como instituição humana e, portanto, reformável; abre espaço teórico para regulação, cooperativas e limites à herança dentro da economia política liberal. Edição de leitura: Ashley (1909), sobre a 7ª (1870). Link verificado: nº 26."
      },
      {
              "number": 105,
              "author": "MILL, John Stuart. *The Subjection of Women*. London: Longmans, Green, Reader, and Dyer, 1869.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Subordinação legal das mulheres como obstáculo ao progresso; igualdade perfeita sem privilégio nem incapacidade. Documento-chave para não tratar as mulheres do capítulo só como “protegidas” pelos Factory Acts: trabalho têxtil e doméstico, salários menores e exclusão política são a outra face. Link verificado: nº 27.",
              "source": "MILL, John Stuart. *The Subjection of Women*. London: Longmans, Green, Reader, and Dyer, 1869.",
              "analise": "Subordinação legal das mulheres como obstáculo ao progresso; igualdade perfeita sem privilégio nem incapacidade. Documento-chave para não tratar as mulheres do capítulo só como “protegidas” pelos Factory Acts: trabalho têxtil e doméstico, salários menores e exclusão política são a outra face. Link verificado: nº 27."
      },
      {
              "number": 106,
              "author": "REINO UNIDO. Combination Acts de 1799 (39 Geo. 3 c. 81) e 1800 (39 & 40 Geo. 3 c. 106); revogação em 1824 e Combinations of Workmen Act 1825 (6 Geo. 4 c. 129).",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Proibição geral de combinações operárias e de negociação coletiva no contexto do medo da Revolução Francesa; revogação em 1824 (campanha de Francis Place e Joseph Hume) seguida de restrição renovada em 1825, que permitia combinar-se só sobre salários e horas dos presentes, mantendo o resto como conspiração. Sem link oficial aberto nesta leva; índice documental com procedência rotulada no link nº 32.",
              "source": "REINO UNIDO. Combination Acts de 1799 (39 Geo. 3 c. 81) e 1800 (39 & 40 Geo. 3 c. 106); revogação em 1824 e Combinations of Workmen Act 1825 (6 Geo. 4 c. 129).",
              "analise": "Proibição geral de combinações operárias e de negociação coletiva no contexto do medo da Revolução Francesa; revogação em 1824 (campanha de Francis Place e Joseph Hume) seguida de restrição renovada em 1825, que permitia combinar-se só sobre salários e horas dos presentes, mantendo o resto como conspiração. Sem link oficial aberto nesta leva; índice documental com procedência rotulada no link nº 32."
      },
      {
              "number": 107,
              "author": "REINO UNIDO. *An Act for the Abolition of the Slave Trade*. 47 Geo. 3 sess. 1 c. 36, 25 mar. 1807.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Proíbe, a partir de 1º maio 1807, o tráfico africano de escravizados por súditos britânicos, com multas, perda de navios e proibição de seguros do tráfico. Não emancipou os já escravizados nem acabou com a escravidão colonial. Link verificado: nº 33 (transcrição); página oficial legislation.gov.uk bloqueada nesta leva (ver lista de bloqueados).",
              "source": "REINO UNIDO. *An Act for the Abolition of the Slave Trade*. 47 Geo. 3 sess. 1 c. 36, 25 mar. 1807.",
              "analise": "Proíbe, a partir de 1º maio 1807, o tráfico africano de escravizados por súditos britânicos, com multas, perda de navios e proibição de seguros do tráfico. Não emancipou os já escravizados nem acabou com a escravidão colonial. Link verificado: nº 33 (transcrição); página oficial legislation.gov.uk bloqueada nesta leva (ver lista de bloqueados)."
      },
      {
              "number": 108,
              "author": "REINO UNIDO. *Slavery Abolition Act*. 3 & 4 Will. 4 c. 73, 1833.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Emancipação nas colônias britânicas a partir de 1º ago. 1834 (seção 12), com o regime transitório de *apprenticeship* e indenização aos proprietários a comentar a partir do texto completo antes de detalhar valores. Link verificado: nº 34 (índice oficial; não é texto integral).",
              "source": "REINO UNIDO. *Slavery Abolition Act*. 3 & 4 Will. 4 c. 73, 1833.",
              "analise": "Emancipação nas colônias britânicas a partir de 1º ago. 1834 (seção 12), com o regime transitório de *apprenticeship* e indenização aos proprietários a comentar a partir do texto completo antes de detalhar valores. Link verificado: nº 34 (índice oficial; não é texto integral)."
      },
      {
              "number": 109,
              "author": "REINO UNIDO. Parlamento. Petição dos operários de Leeds e debate sobre o trabalho infantil, apresentado por Michael Sadler, 1º fev. 1832; *Report from the Selec",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): A petição e os depoimentos (crianças desde os 6–8 anos, 14–16 horas, espancamentos, multas) são fonte primária parlamentar, mas com seleção e perguntas indutivas do campo reformista: cruzar com inspetores de fábrica, autobiografias operárias (Humphries) e a defesa dos fabricantes ouvida no próprio debate. Links verificados: nº 5 (Hansard) e nº 6 (depoimentos transcritos).",
              "source": "REINO UNIDO. Parlamento. Petição dos operários de Leeds e debate sobre o trabalho infantil, apresentado por Michael Sadler, 1º fev. 1832; *Report from the Select Committee on the Bill to Regulate the Labour of Children in the Mills and Factories of the United Kingdom* (Sadler Report), 1832.",
              "analise": "A petição e os depoimentos (crianças desde os 6–8 anos, 14–16 horas, espancamentos, multas) são fonte primária parlamentar, mas com seleção e perguntas indutivas do campo reformista: cruzar com inspetores de fábrica, autobiografias operárias (Humphries) e a defesa dos fabricantes ouvida no próprio debate. Links verificados: nº 5 (Hansard) e nº 6 (depoimentos transcritos)."
      },
      {
              "number": 110,
              "author": "REINO UNIDO. *Labour of Children, etc., in Factories Act* (Factory Act 1833). 3 & 4 Will. 4 c. 103, 29 ago. 1833.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Proíbe menores de 9 anos nas fábricas têxteis, limita 9–13 anos a 48 horas semanais (com transição por idade e exceções, como a seda — não resumir como “8 horas” sem a transição), 13–18 anos a 12 horas, exige escola e cria o inspetorado fabril profissional. Links verificados: nº 1 (Parliament) e nº 2 (texto integral transcrito).",
              "source": "REINO UNIDO. *Labour of Children, etc., in Factories Act* (Factory Act 1833). 3 & 4 Will. 4 c. 103, 29 ago. 1833.",
              "analise": "Proíbe menores de 9 anos nas fábricas têxteis, limita 9–13 anos a 48 horas semanais (com transição por idade e exceções, como a seda — não resumir como “8 horas” sem a transição), 13–18 anos a 12 horas, exige escola e cria o inspetorado fabril profissional. Links verificados: nº 1 (Parliament) e nº 2 (texto integral transcrito)."
      },
      {
              "number": 111,
              "author": "REINO UNIDO. *Poor Law Amendment Act* (New Poor Law). 4 & 5 Will. 4 c. 76, 14 ago. 1834.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Comissão central, uniões de paróquias, *workhouse test* e princípio da *less eligibility*: a ajuda deveria ser menos atraente que o pior trabalho independente. Na prática, a ajuda fora da workhouse não desapareceu por completo; a oposição popular está documentada no cartaz de 1837 (HO 44/27). Links verificados: nº 7 (texto integral transcrito) e nº 8 (National Archives).",
              "source": "REINO UNIDO. *Poor Law Amendment Act* (New Poor Law). 4 & 5 Will. 4 c. 76, 14 ago. 1834.",
              "analise": "Comissão central, uniões de paróquias, *workhouse test* e princípio da *less eligibility*: a ajuda deveria ser menos atraente que o pior trabalho independente. Na prática, a ajuda fora da workhouse não desapareceu por completo; a oposição popular está documentada no cartaz de 1837 (HO 44/27). Links verificados: nº 7 (texto integral transcrito) e nº 8 (National Archives)."
      },
      {
              "number": 112,
              "author": "LOVETT, William; PLACE, Francis. *The People’s Charter*. London: London Working Men’s Association, 1838; atas da Working Men’s Association, 1836–1849 (British L",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Seis pontos: sufrágio masculino universal, voto secreto, parlamentos anuais, distritos iguais, pagamento de deputados e fim do censo de propriedade para ser deputado. Trabalhadores como atores políticos, não só vítimas da fábrica. Links verificados: nº 12 (Parliament) e nº 13 (catálogo da British Library; acesso físico).",
              "source": "LOVETT, William; PLACE, Francis. *The People’s Charter*. London: London Working Men’s Association, 1838; atas da Working Men’s Association, 1836–1849 (British Library, Add MS 37773-37776).",
              "analise": "Seis pontos: sufrágio masculino universal, voto secreto, parlamentos anuais, distritos iguais, pagamento de deputados e fim do censo de propriedade para ser deputado. Trabalhadores como atores políticos, não só vítimas da fábrica. Links verificados: nº 12 (Parliament) e nº 13 (catálogo da British Library; acesso físico)."
      },
      {
              "number": 113,
              "author": "REINO UNIDO. *Mines Act*. 5 & 6 Vict. c. 99, 1842.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Proíbe mulheres e meninas em minas e carvoarias subterrâneas e regula meninos, após a comissão Ashley expor o trabalho subterrâneo infantil e feminino. Proteção e exclusão ao mesmo tempo: retira mulheres de um emprego e reforça a norma do provedor masculino. Link verificado: nº 9 (legislation.gov.uk, PDF).",
              "source": "REINO UNIDO. *Mines Act*. 5 & 6 Vict. c. 99, 1842.",
              "analise": "Proíbe mulheres e meninas em minas e carvoarias subterrâneas e regula meninos, após a comissão Ashley expor o trabalho subterrâneo infantil e feminino. Proteção e exclusão ao mesmo tempo: retira mulheres de um emprego e reforça a norma do provedor masculino. Link verificado: nº 9 (legislation.gov.uk, PDF)."
      },
      {
              "number": 114,
              "author": "CHADWICK, Edwin. *Report on an Inquiry into the Sanitary Condition of the Labouring Population of Great Britain*. London: HMSO, 1842.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Doença ligada a superlotação, drenagem, água e remoção de resíduos; a “questão social” vira questão de saúde pública e de engenharia sanitária, preparando o Public Health Act 1848. Chadwick digeriu evidências de médicos e autoridades locais — é síntese oficial com agenda reformista, não levantamento neutro. Link verificado: nº 11 (texto integral).",
              "source": "CHADWICK, Edwin. *Report on an Inquiry into the Sanitary Condition of the Labouring Population of Great Britain*. London: HMSO, 1842.",
              "analise": "Doença ligada a superlotação, drenagem, água e remoção de resíduos; a “questão social” vira questão de saúde pública e de engenharia sanitária, preparando o Public Health Act 1848. Chadwick digeriu evidências de médicos e autoridades locais — é síntese oficial com agenda reformista, não levantamento neutro. Link verificado: nº 11 (texto integral)."
      },
      {
              "number": 115,
              "author": "REINO UNIDO. *Factories Act*. 7 & 8 Vict. c. 15, 1844.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Mulheres adultas passam à proteção dos “young persons” (teto de 12 horas e proibição de trabalho noturno), crianças de 8–13 anos em meio período (cerca de 6,5 horas, com escola), cercamento obrigatório de máquinas perigosas e proibição de limpar máquina em movimento. Link verificado: nº 3 (Parliament). Texto integral em vLex está em paywall (bloqueados).",
              "source": "REINO UNIDO. *Factories Act*. 7 & 8 Vict. c. 15, 1844.",
              "analise": "Mulheres adultas passam à proteção dos “young persons” (teto de 12 horas e proibição de trabalho noturno), crianças de 8–13 anos em meio período (cerca de 6,5 horas, com escola), cercamento obrigatório de máquinas perigosas e proibição de limpar máquina em movimento. Link verificado: nº 3 (Parliament). Texto integral em vLex está em paywall (bloqueados)."
      },
      {
              "number": 116,
              "author": "ROCHDALE EQUITABLE PIONEERS SOCIETY. Abertura da loja cooperativa, 31 Toad Lane, Rochdale, 21 dez. 1844; princípios de Rochdale.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Resposta operária pelo consumo e pela autogestão: adesão aberta, controle democrático, dividendo sobre compras, juro limitado ao capital, neutralidade, comércio à vista e educação. O número tradicional de 28 pioneiros deve ser tratado com cautela se citado. Link verificado: nº 14.",
              "source": "ROCHDALE EQUITABLE PIONEERS SOCIETY. Abertura da loja cooperativa, 31 Toad Lane, Rochdale, 21 dez. 1844; princípios de Rochdale.",
              "analise": "Resposta operária pelo consumo e pela autogestão: adesão aberta, controle democrático, dividendo sobre compras, juro limitado ao capital, neutralidade, comércio à vista e educação. O número tradicional de 28 pioneiros deve ser tratado com cautela se citado. Link verificado: nº 14."
      },
      {
              "number": 117,
              "author": "ENGELS, Friedrich. *Die Lage der arbeitenden Klasse in England* [*A Situação da Classe Trabalhadora na Inglaterra*]. Leipzig, 1845.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Observação direta de Manchester e uso de relatórios oficiais: competição entre operários, salário familiar rebaixado pelo trabalho de mulheres e crianças, moradia e doença. Fonte primária engajada; confrontar com inspetores, Chadwick e a historiografia quantitativa, sem descartá-la por ser partidária nem tomá-la como censo. Link verificado: nº 29 (capítulo “Competition”).",
              "source": "ENGELS, Friedrich. *Die Lage der arbeitenden Klasse in England* [*A Situação da Classe Trabalhadora na Inglaterra*]. Leipzig, 1845.",
              "analise": "Observação direta de Manchester e uso de relatórios oficiais: competição entre operários, salário familiar rebaixado pelo trabalho de mulheres e crianças, moradia e doença. Fonte primária engajada; confrontar com inspetores, Chadwick e a historiografia quantitativa, sem descartá-la por ser partidária nem tomá-la como censo. Link verificado: nº 29 (capítulo “Competition”)."
      },
      {
              "number": 118,
              "author": "REINO UNIDO. *Factories Act* (Ten Hours Act). 10 & 11 Vict. c. 29, 1847; debate de correção, Hansard, 14 mar. 1850.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Teto de dez horas para mulheres e jovens nos têxteis (onze horas na transição, dez a partir de 1848), vitória da campanha Ten Hours; o defeito dos *relays* permitiu fracionar o dia e foi corrigido em 1850/1853. O debate de 1850 registra ainda o fracasso das previsões de ruína industrial. Links verificados: nº 3 e nº 4. Texto integral em vLex está em paywall (bloqueados).",
              "source": "REINO UNIDO. *Factories Act* (Ten Hours Act). 10 & 11 Vict. c. 29, 1847; debate de correção, Hansard, 14 mar. 1850.",
              "analise": "Teto de dez horas para mulheres e jovens nos têxteis (onze horas na transição, dez a partir de 1848), vitória da campanha Ten Hours; o defeito dos *relays* permitiu fracionar o dia e foi corrigido em 1850/1853. O debate de 1850 registra ainda o fracasso das previsões de ruína industrial. Links verificados: nº 3 e nº 4. Texto integral em vLex está em paywall (bloqueados)."
      },
      {
              "number": 119,
              "author": "MARX, Karl; ENGELS, Friedrich. *Manifest der Kommunistischen Partei* [*Manifesto do Partido Comunista*]. London, 1848.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Burguesia como classe revolucionária, mercado mundial, simplificação dos antagonismos e proletariado como produto da indústria moderna. Documento político de 1848, não descrição neutra: sua força e seu limite estão no mesmo gesto. Link verificado: nº 30 (capítulo I).",
              "source": "MARX, Karl; ENGELS, Friedrich. *Manifest der Kommunistischen Partei* [*Manifesto do Partido Comunista*]. London, 1848.",
              "analise": "Burguesia como classe revolucionária, mercado mundial, simplificação dos antagonismos e proletariado como produto da indústria moderna. Documento político de 1848, não descrição neutra: sua força e seu limite estão no mesmo gesto. Link verificado: nº 30 (capítulo I)."
      },
      {
              "number": 120,
              "author": "REINO UNIDO. *Public Health Act*. 11 & 12 Vict. c. 63, 1848.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Primeira estrutura nacional de saúde pública (conselho geral, conselhos locais, drenagem e abastecimento), resposta institucional ao relatório Chadwick e às epidemias urbanas. O Estado liberal legislando sobre a cidade industrial. Link verificado: nº 10 (recursos oficiais com PDF).",
              "source": "REINO UNIDO. *Public Health Act*. 11 & 12 Vict. c. 63, 1848.",
              "analise": "Primeira estrutura nacional de saúde pública (conselho geral, conselhos locais, drenagem e abastecimento), resposta institucional ao relatório Chadwick e às epidemias urbanas. O Estado liberal legislando sobre a cidade industrial. Link verificado: nº 10 (recursos oficiais com PDF)."
      },
      {
              "number": 121,
              "author": "GREAT EXHIBITION OF THE WORKS OF INDUSTRY OF ALL NATIONS. Crystal Palace, Hyde Park, London, 1 maio–15 out. 1851.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Mais de 100 mil objetos (matérias-primas, máquinas, manufaturas, belas-artes) e mais de seis milhões de visitantes: a indústria como espetáculo e como hierarquia colonial do progresso, a ler criticamente — inclusive a observação de época de que máquinas dispensavam artesãos bem pagos. Links verificados: nº 15 (LOC), nº 16 (V&A) e nº 17 (Royal Collection Trust).",
              "source": "GREAT EXHIBITION OF THE WORKS OF INDUSTRY OF ALL NATIONS. Crystal Palace, Hyde Park, London, 1 maio–15 out. 1851.",
              "analise": "Mais de 100 mil objetos (matérias-primas, máquinas, manufaturas, belas-artes) e mais de seis milhões de visitantes: a indústria como espetáculo e como hierarquia colonial do progresso, a ler criticamente — inclusive a observação de época de que máquinas dispensavam artesãos bem pagos. Links verificados: nº 15 (LOC), nº 16 (V&A) e nº 17 (Royal Collection Trust)."
      },
      {
              "number": 122,
              "author": "MARX, Karl. *Das Kapital*, Livro I. Hamburg, 1867.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Valor, mais-valia, jornada de trabalho, maquinaria e acumulação primitiva como expropriação dos produtores imediatos. Nesta leva só foi aberto um resumo do capítulo da tendência histórica da acumulação; citação literal exige edição completa com página. Link verificado (resumo, rotulado): nº 31.",
              "source": "MARX, Karl. *Das Kapital*, Livro I. Hamburg, 1867.",
              "analise": "Valor, mais-valia, jornada de trabalho, maquinaria e acumulação primitiva como expropriação dos produtores imediatos. Nesta leva só foi aberto um resumo do capítulo da tendência histórica da acumulação; citação literal exige edição completa com página. Link verificado (resumo, rotulado): nº 31."
      },
      {
              "number": 123,
              "author": "BOULTON & WATT. Rotative Steam Engine (“Lap engine”), Soho, 1788 (Science Museum Group, co50948); patente de James Watt, 1769.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Objeto-documento da ruptura energética: condensador separado e consumo de combustível inferior a um terço do Newcomen; 451 motores Boulton & Watt até 1800. Não confundir invenção com difusão instantânea: a máquina a vapor conviveu por décadas com água, animais e trabalho manual. Links verificados: nº 18 e nº 19.",
              "source": "BOULTON & WATT. Rotative Steam Engine (“Lap engine”), Soho, 1788 (Science Museum Group, co50948); patente de James Watt, 1769.",
              "analise": "Objeto-documento da ruptura energética: condensador separado e consumo de combustível inferior a um terço do Newcomen; 451 motores Boulton & Watt até 1800. Não confundir invenção com difusão instantânea: a máquina a vapor conviveu por décadas com água, animais e trabalho manual. Links verificados: nº 18 e nº 19."
      },
      {
              "number": 124,
              "author": "ALEMANHA. Censos empresariais de 1882, 1895 e 1907 (tabela de concentração de empresas), via GHDI.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Comparação da industrialização tardia: concentração crescente do emprego em grandes unidades, extrema em mineração e salinas. Usar só como contraste com o caso britânico, declarando território, período e método (unidade de produção, sem dupla contagem a partir de 1882). Link verificado: nº 39.",
              "source": "ALEMANHA. Censos empresariais de 1882, 1895 e 1907 (tabela de concentração de empresas), via GHDI.",
              "analise": "Comparação da industrialização tardia: concentração crescente do emprego em grandes unidades, extrema em mineração e salinas. Usar só como contraste com o caso britânico, declarando território, período e método (unidade de produção, sem dupla contagem a partir de 1882). Link verificado: nº 39."
      },
      {
              "number": 125,
              "author": "SLAVE VOYAGES. *Trans-Atlantic Slave Trade Database* — estimativas e ensaio metodológico.",
              "category": "Documento primário comentado — expansão capítulo 3",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Base de dados como documento historiográfico: 12.521.337 embarcados estimados (1501–1866), 3.259.441 em navios britânicos, a partir de mais de 36 mil viagens documentadas. Apresentar sempre como estimativa modelada com método e incerteza, ligando algodão, finanças e mercados coloniais à industrialização sem transformar correlação em peso causal único. Links verificados: nº 35 e nº 36.",
              "source": "SLAVE VOYAGES. *Trans-Atlantic Slave Trade Database* — estimativas e ensaio metodológico.",
              "analise": "Base de dados como documento historiográfico: 12.521.337 embarcados estimados (1501–1866), 3.259.441 em navios britânicos, a partir de mais de 36 mil viagens documentadas. Apresentar sempre como estimativa modelada com método e incerteza, ligando algodão, finanças e mercados coloniais à industrialização sem transformar correlação em peso causal único. Links verificados: nº 35 e nº 36."
      }
    ],
    controversiasELimitacoesDasFontes: "CRITÉRIOS DE AUDITORIA DOCUMENTAL DO REGISTRO Nº 03: 1. Todos os trechos de Adam Smith, David Ricardo, Karl Marx, Friedrich Engels e Karl Polanyi foram checados nas respectivas edições originais ou nas traduções canônicas de referência acadêmica. 2. Os depoimentos sobre o trabalho infantil foram transcritos fielmente a partir dos Blue Books oficiais do Parlamento britânico (Comitê Sadler de 1832). 3. As fontes primárias não foram adaptadas nem simplificadas."
  },
  105: {
    title: "Protocolo de Auditoria Documental e Citações Verificadas — Registro nº 05 (Materialismo Dialético e Crítica da Economia Política)",
    citations: [
      {
        number: 1,
        author: "Karl Marx e Friedrich Engels",
        category: "Tratado Filosófico / A Ideologia Alemã (1845–1846)",
        quoteText: "As ideias da classe dominante são, em cada época, as ideias dominantes; isto é, a classe que é a força material dominante da sociedade é, ao mesmo tempo, sua força espiritual dominante. A classe que dispõe dos meios de produção material dispõe igualmente dos meios de produção intelectual.",
        source: "MARX, Karl; ENGELS, Friedrich. A Ideologia Alemã. 1845–1846.",
        analise: "Formulação clássica sobre a relação entre o controle dos meios materiais de produção e a difusão hegemônica das ideias da classe dominante."
      },
      {
        number: 2,
        author: "Karl Marx e Friedrich Engels",
        category: "Manifesto Político / Manifesto do Partido Comunista (1848)",
        quoteText: "A história de todas as sociedades até hoje existentes é a história das lutas de classes... Tudo o que é estático e sagrado se desmancha no ar, e os homens são forçados a encarar com sobriedade suas condições de vida e suas relações recíprocas.",
        source: "MARX, Karl; ENGELS, Friedrich. Manifesto do Partido Comunista. 1848.",
        analise: "Análise da dinâmica revolucionária do capitalismo e do papel do proletariado na luta de classes."
      },
      {
        number: 3,
        author: "Karl Marx",
        category: "Prefácio Teórico / Contribuição à Crítica da Economia Política (1859)",
        quoteText: "Não é a consciência dos homens que determina o seu ser, mas, ao contrário, o seu ser social que determina a sua consciência. Na produção social de sua vida, os homens estabelecem relações determinadas, necessárias e independentes de sua vontade.",
        source: "MARX, Karl. Contribuição à Crítica da Economia Política. 1859.",
        analise: "Síntese epistemológica da concepção materialista da história e da relação entre infraestrutura e superestrutura."
      },
      {
        number: 4,
        author: "Karl Marx",
        category: "Crítica Econômica / O Capital, Livro I (1867)",
        quoteText: "As relações sociais entre seus trabalhos privados aparecem como aquilo que são, isto é, não como relações diretamente sociais entre pessoas em seus próprios trabalhos, mas como relações reificadas entre pessoas e relações sociais entre coisas.",
        source: "MARX, Karl. O Capital: Crítica da Economia Política. Livro I. 1867.",
        analise: "Exposição do conceito de fetichismo da mercadoria e da reificação das relações sociais no modo de produção capitalista."
      },
      {
        number: 5,
        author: "Friedrich Engels",
        category: "Correspondência Teórica / Carta a Joseph Bloch (1890)",
        quoteText: "De acordo com a concepção materialista da história, o elemento determinante em última instância na história é a produção e a reprodução da vida real. Nem Marx nem eu jamais afirmamos mais do que isso.",
        source: "ENGELS, Friedrich. Carta a Joseph Bloch. 1890.",
        analise: "Esclarecimento de Engels rejeitando a interpretação economicista vulgar ou determinista mecânica do materialismo histórico."
      },
      {
        number: 6,
        author: "Antonio Gramsci",
        category: "Filosofia da Práxis / Cadernos do Cárcere (1929–1935)",
        quoteText: "A supremacia de um grupo social manifesta-se de dois modos: como 'domínio' e como 'direção intelectual e moral'. Um grupo social é dominante dos grupos adversários que tende a liquidar ou a submeter pela força armada, e é dirigente dos grupos afins e aliados.",
        source: "GRAMSCI, Antonio. Cadernos do Cárcere. 1929–1935.",
        analise: "Formulação da teoria da hegemonia cultural, distinguindo a coerção estatal da direção moral na sociedade civil."
      },
      {
        number: 7,
        author: "Max Horkheimer e Theodor W. Adorno",
        category: "Teoria Crítica / Dialética do Esclarecimento (1947)",
        quoteText: "A indústria cultural transforma a arte e o entretenimento em mercadorias padronizadas de reprodução ideológica, reduzindo a capacidade crítica dos indivíduos.",
        source: "HORKHEIMER, Max; ADORNO, Theodor W. Dialética do Esclarecimento. 1944–1947.",
        analise: "Análise da transformação da cultura em mercadoria de consumo de massa e mecanismo de conformismo social."
      },
      {
        number: 8,
        author: "Leszek Kołakowski",
        category: "História das Ideias / Main Currents of Marxism (1978)",
        quoteText: "O marxismo foi a maior fantasia intelectual do século XX... Uma teoria que nasceu da aspiração humana à emancipação total transformou-se na doutrina ideológica oficial de regimes autoritários de Estado.",
        source: "KOŁAKOWSKI, Leszek. Main Currents of Marxism. 1976–1978.",
        analise: "Exame histórico-filosófico da evolução do marxismo e de sua transformação em ideologia estatal autoritária."
      },
      {
              "number": 101,
              "author": "MARX, Karl. Manuscritos econômico-filosóficos (1844)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Cadernos escritos em Paris entre abril e agosto de 1844, quando Marx lia Smith, Ricardo e Say e rompia com os jovem-hegelianos; ficaram inéditos até 1932. Neles formulam-se o trabalho alienado em quatro dimensões, a crítica da propriedade privada e a ideia de emancipação humana para além da emancipação política. Importam porque desmentem a imagem de um Marx apenas economista e alimentam, desde os anos 1930, o debate entre humanismo e ruptura epistemológica. Originais e edição crítica consultáveis no International Institute of Social History (IISH), em Amsterdã, e na MEGA.",
              "source": "MARX, Karl. Manuscritos econômico-filosóficos (1844)",
              "analise": "Cadernos escritos em Paris entre abril e agosto de 1844, quando Marx lia Smith, Ricardo e Say e rompia com os jovem-hegelianos; ficaram inéditos até 1932. Neles formulam-se o trabalho alienado em quatro dimensões, a crítica da propriedade privada e a ideia de emancipação humana para além da emancipação política. Importam porque desmentem a imagem de um Marx apenas economista e alimentam, desde os anos 1930, o debate entre humanismo e ruptura epistemológica. Originais e edição crítica consultáveis no International Institute of Social History (IISH), em Amsterdã, e na MEGA."
      },
      {
              "number": 102,
              "author": "ENGELS, Friedrich. A situação da classe trabalhadora na Inglaterra (1845)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Livro escrito a partir da experiência de Engels nas fábricas de Manchester e de relatórios oficiais, jornais e observação direta dos bairros operários. Descreve jornadas, trabalho de mulheres e crianças, moradia, doenças e concorrência entre trabalhadores, ligando a miséria fabril à lógica da indústria e não a abusos isolados. É fonte primária decisiva sobre a questão social e sobre a formação da parceria com Marx, a quem o livro foi dedicado na prática. Edições e manuscritos acessíveis no IISH e nas obras completas de Marx e Engels.",
              "source": "ENGELS, Friedrich. A situação da classe trabalhadora na Inglaterra (1845)",
              "analise": "Livro escrito a partir da experiência de Engels nas fábricas de Manchester e de relatórios oficiais, jornais e observação direta dos bairros operários. Descreve jornadas, trabalho de mulheres e crianças, moradia, doenças e concorrência entre trabalhadores, ligando a miséria fabril à lógica da indústria e não a abusos isolados. É fonte primária decisiva sobre a questão social e sobre a formação da parceria com Marx, a quem o livro foi dedicado na prática. Edições e manuscritos acessíveis no IISH e nas obras completas de Marx e Engels."
      },
      {
              "number": 103,
              "author": "MARX, Karl. Teses sobre Feuerbach (1845)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Onze notas breves escritas em Bruxelas na primavera de 1845, no caderno de Marx, e publicadas por Engels em 1888 com alterações editoriais discutidas até hoje. Contra o materialismo contemplativo de Feuerbach e o idealismo jovem-hegeliano, afirmam a prática como critério da verdade e terminam na tese de que os filósofos apenas interpretaram o mundo. São o documento mais citado da viragem para o materialismo histórico e também o mais disputado em tradução. Original no IISH; edição crítica na MEGA, com as variantes de Engels assinaladas.",
              "source": "MARX, Karl. Teses sobre Feuerbach (1845)",
              "analise": "Onze notas breves escritas em Bruxelas na primavera de 1845, no caderno de Marx, e publicadas por Engels em 1888 com alterações editoriais discutidas até hoje. Contra o materialismo contemplativo de Feuerbach e o idealismo jovem-hegeliano, afirmam a prática como critério da verdade e terminam na tese de que os filósofos apenas interpretaram o mundo. São o documento mais citado da viragem para o materialismo histórico e também o mais disputado em tradução. Original no IISH; edição crítica na MEGA, com as variantes de Engels assinaladas."
      },
      {
              "number": 104,
              "author": "MARX, Karl; ENGELS, Friedrich. A ideologia alemã (1845-1846)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Manuscrito polêmico contra Bauer, Stirner e o socialismo verdadeiro, abandonado à crítica roedora dos ratos e publicado integralmente só em 1932. O primeiro capítulo expõe produção material, divisão do trabalho, formas de propriedade e a tese de que as ideias dominantes são as da classe dominante. É a primeira exposição sistemática do materialismo histórico, mas seu estado fragmentário e a ordem dos fragmentos geram debate filológico permanente. Manuscritos no IISH e no arquivo estatal russo de história sociopolítica; edição crítica recente na MEGA.",
              "source": "MARX, Karl; ENGELS, Friedrich. A ideologia alemã (1845-1846)",
              "analise": "Manuscrito polêmico contra Bauer, Stirner e o socialismo verdadeiro, abandonado à crítica roedora dos ratos e publicado integralmente só em 1932. O primeiro capítulo expõe produção material, divisão do trabalho, formas de propriedade e a tese de que as ideias dominantes são as da classe dominante. É a primeira exposição sistemática do materialismo histórico, mas seu estado fragmentário e a ordem dos fragmentos geram debate filológico permanente. Manuscritos no IISH e no arquivo estatal russo de história sociopolítica; edição crítica recente na MEGA."
      },
      {
              "number": 105,
              "author": "MARX, Karl. Miséria da filosofia (1847)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Resposta em francês à Filosofia da miséria de Proudhon, escrita em Bruxelas e publicada em Paris e Bruxelas em 1847. Marx critica as categorias eternas de Proudhon, defende a historicidade das relações de produção e esboça valor, concorrência, monopólio, greves e organização operária. É a primeira exposição pública de elementos centrais da crítica da economia política e o rompimento definitivo com o proudhonismo. Exemplares da primeira edição e correspondência relacionada conservam-se no IISH e na Biblioteca Nacional da França. O livro também fixa o vocabulário com que Marx enfrentará, nas déc",
              "source": "MARX, Karl. Miséria da filosofia (1847)",
              "analise": "Resposta em francês à Filosofia da miséria de Proudhon, escrita em Bruxelas e publicada em Paris e Bruxelas em 1847. Marx critica as categorias eternas de Proudhon, defende a historicidade das relações de produção e esboça valor, concorrência, monopólio, greves e organização operária. É a primeira exposição pública de elementos centrais da crítica da economia política e o rompimento definitivo com o proudhonismo. Exemplares da primeira edição e correspondência relacionada conservam-se no IISH e na Biblioteca Nacional da França. O livro também fixa o vocabulário com que Marx enfrentará, nas décadas seguintes, economistas, socialistas utópicos e o próprio movimento operário organizado."
      },
      {
              "number": 106,
              "author": "MARX, Karl; ENGELS, Friedrich. Manifesto do Partido Comunista (1848)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Programa encomendado pela Liga dos Comunistas em Londres, redigido por Marx com materiais de Engels e impresso em fevereiro de 1848, às vésperas das revoluções europeias. Resume história como luta de classes, elogia e condena a burguesia, define proletariado e comunistas e critica os socialismos rivais. Sua brevidade retórica contrasta com a densidade teórica e explica a difusão mundial em centenas de línguas. A única página manuscrita sobrevivente e a primeira edição anotada de O Capital estão no IISH, inscritas na Memória do Mundo da UNESCO.",
              "source": "MARX, Karl; ENGELS, Friedrich. Manifesto do Partido Comunista (1848)",
              "analise": "Programa encomendado pela Liga dos Comunistas em Londres, redigido por Marx com materiais de Engels e impresso em fevereiro de 1848, às vésperas das revoluções europeias. Resume história como luta de classes, elogia e condena a burguesia, define proletariado e comunistas e critica os socialismos rivais. Sua brevidade retórica contrasta com a densidade teórica e explica a difusão mundial em centenas de línguas. A única página manuscrita sobrevivente e a primeira edição anotada de O Capital estão no IISH, inscritas na Memória do Mundo da UNESCO."
      },
      {
              "number": 107,
              "author": "MARX, Karl. O 18 Brumário de Luís Bonaparte (1852)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Série de artigos escrita no exílio londrino para uma revista de Nova York, analisando o golpe de Luís Napoleão em 2 de dezembro de 1851. Marx combina luta de classes, representação política, campesinato parcelar, burocracia e bonapartismo, mostrando como uma classe pode abdicar do poder político para preservar o poder social. É o modelo clássico de análise histórica marxiana e fonte do debate sobre autonomia relativa do Estado. Primeira edição rara; texto e cartas do período no IISH e nas obras completas.",
              "source": "MARX, Karl. O 18 Brumário de Luís Bonaparte (1852)",
              "analise": "Série de artigos escrita no exílio londrino para uma revista de Nova York, analisando o golpe de Luís Napoleão em 2 de dezembro de 1851. Marx combina luta de classes, representação política, campesinato parcelar, burocracia e bonapartismo, mostrando como uma classe pode abdicar do poder político para preservar o poder social. É o modelo clássico de análise histórica marxiana e fonte do debate sobre autonomia relativa do Estado. Primeira edição rara; texto e cartas do período no IISH e nas obras completas."
      },
      {
              "number": 108,
              "author": "MARX, Karl. Grundrisse: fundamentos da crítica da economia política (1857-1858)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Sete cadernos de rascunho escritos no inverno da crise de 1857, para autoesclarecimento, publicados em Moscou em 1939-1941 e difundidos no Ocidente depois de 1953. Contêm a introdução sobre método, o fragmento sobre as máquinas, formas pré-capitalistas de produção e a primeira elaboração madura de valor e mais-valia. Mudaram a leitura de Marx ao mostrar um pensamento em movimento, com forte presença hegeliana. Manuscritos no IISH; edição crítica na MEGA, seção dos manuscritos econômicos. Neles aparece ainda o plano original de seis livros, depois abandonado, que ajuda a medir o que O Capital r",
              "source": "MARX, Karl. Grundrisse: fundamentos da crítica da economia política (1857-1858)",
              "analise": "Sete cadernos de rascunho escritos no inverno da crise de 1857, para autoesclarecimento, publicados em Moscou em 1939-1941 e difundidos no Ocidente depois de 1953. Contêm a introdução sobre método, o fragmento sobre as máquinas, formas pré-capitalistas de produção e a primeira elaboração madura de valor e mais-valia. Mudaram a leitura de Marx ao mostrar um pensamento em movimento, com forte presença hegeliana. Manuscritos no IISH; edição crítica na MEGA, seção dos manuscritos econômicos. Neles aparece ainda o plano original de seis livros, depois abandonado, que ajuda a medir o que O Capital realizou e o que ficou por fazer."
      },
      {
              "number": 109,
              "author": "MARX, Karl. Prefácio à Contribuição à crítica da economia política (1859)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Texto breve publicado em Berlim com o primeiro fascículo da crítica da economia política, após anos de estudo no Museu Britânico. Nele Marx resume seu percurso intelectual e formula forças produtivas, relações de produção, base econômica, superestrutura jurídica e política e formas de consciência. É a passagem mais citada e mais simplificada do marxismo, origem tanto do materialismo histórico escolar quanto das críticas ao determinismo econômico. Primeira edição e manuscritos preparatórios acessíveis no IISH e na MEGA. Lido junto às cartas de Engels dos anos 1890, o texto mostra também os limi",
              "source": "MARX, Karl. Prefácio à Contribuição à crítica da economia política (1859)",
              "analise": "Texto breve publicado em Berlim com o primeiro fascículo da crítica da economia política, após anos de estudo no Museu Britânico. Nele Marx resume seu percurso intelectual e formula forças produtivas, relações de produção, base econômica, superestrutura jurídica e política e formas de consciência. É a passagem mais citada e mais simplificada do marxismo, origem tanto do materialismo histórico escolar quanto das críticas ao determinismo econômico. Primeira edição e manuscritos preparatórios acessíveis no IISH e na MEGA. Lido junto às cartas de Engels dos anos 1890, o texto mostra também os limites que os próprios autores reconheciam nas fórmulas resumidas. 10."
      },
      {
              "number": 110,
              "author": "MARX, Karl. Discurso inaugural da Associação Internacional dos Trabalhadores (1864)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Discurso redigido por Marx para a fundação da Primeira Internacional em Londres, em outubro de 1864, acompanhado dos estatutos provisórios. Com dados oficiais britânicos, mostra crescimento da riqueza ao lado da miséria operária e defende organização internacional, jornada limitada e cooperativas sem ilusões cooperativistas. Marca a passagem de Marx de teórico exilado a dirigente do movimento operário europeu. Panfleto original raro; atas e correspondência da Internacional conservam-se no IISH, em Amsterdã. O texto evita proclamar socialismo pronto e insiste que a emancipação dos trabalhadores",
              "source": "MARX, Karl. Discurso inaugural da Associação Internacional dos Trabalhadores (1864)",
              "analise": "Discurso redigido por Marx para a fundação da Primeira Internacional em Londres, em outubro de 1864, acompanhado dos estatutos provisórios. Com dados oficiais britânicos, mostra crescimento da riqueza ao lado da miséria operária e defende organização internacional, jornada limitada e cooperativas sem ilusões cooperativistas. Marca a passagem de Marx de teórico exilado a dirigente do movimento operário europeu. Panfleto original raro; atas e correspondência da Internacional conservam-se no IISH, em Amsterdã. O texto evita proclamar socialismo pronto e insiste que a emancipação dos trabalhadores deve ser obra dos próprios trabalhadores organizados internacionalmente."
      },
      {
              "number": 111,
              "author": "MARX, Karl. O Capital: crítica da economia política, Livros I-III (1867-1894)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Obra central de Marx: o Livro I, único publicado em vida (1867), analisa mercadoria, valor, mais-valia, acumulação e acumulação primitiva; os Livros II e III, editados por Engels em 1885 e 1894 a partir de manuscritos incompletos, tratam circulação, lucro, juro e renda. O estado inacabado alimenta debates sobre coerência, transformação de valores em preços e queda da taxa de lucro. Manuscritos, exemplar anotado e edição crítica no IISH e na MEGA. A leitura dos três livros em conjunto, e não só do primeiro, é hoje consenso entre especialistas de orientações muito diferentes entre si. 12.",
              "source": "MARX, Karl. O Capital: crítica da economia política, Livros I-III (1867-1894)",
              "analise": "Obra central de Marx: o Livro I, único publicado em vida (1867), analisa mercadoria, valor, mais-valia, acumulação e acumulação primitiva; os Livros II e III, editados por Engels em 1885 e 1894 a partir de manuscritos incompletos, tratam circulação, lucro, juro e renda. O estado inacabado alimenta debates sobre coerência, transformação de valores em preços e queda da taxa de lucro. Manuscritos, exemplar anotado e edição crítica no IISH e na MEGA. A leitura dos três livros em conjunto, e não só do primeiro, é hoje consenso entre especialistas de orientações muito diferentes entre si. 12."
      },
      {
              "number": 112,
              "author": "MARX, Karl. A guerra civil na França (1871)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Endereço do Conselho Geral da Primeira Internacional, escrito durante e logo após a Comuna de Paris e sua repressão sangrenta. Marx interpreta a Comuna como forma política enfim descoberta da emancipação do trabalho, com mandato revogável, milícia popular e separação entre Igreja e Estado, contra a máquina estatal burocrático-militar. Tornou-se texto fundador dos debates sobre Estado, ditadura do proletariado e democracia. Manuscritos e primeiras edições no IISH; edição crítica nas obras completas. As versões em várias línguas circularam rapidamente e fizeram de Marx, para governos e imprensa ",
              "source": "MARX, Karl. A guerra civil na França (1871)",
              "analise": "Endereço do Conselho Geral da Primeira Internacional, escrito durante e logo após a Comuna de Paris e sua repressão sangrenta. Marx interpreta a Comuna como forma política enfim descoberta da emancipação do trabalho, com mandato revogável, milícia popular e separação entre Igreja e Estado, contra a máquina estatal burocrático-militar. Tornou-se texto fundador dos debates sobre Estado, ditadura do proletariado e democracia. Manuscritos e primeiras edições no IISH; edição crítica nas obras completas. As versões em várias línguas circularam rapidamente e fizeram de Marx, para governos e imprensa burguesa, o chefe imaginário da Internacional."
      },
      {
              "number": 113,
              "author": "MARX, Karl. Crítica do Programa de Gotha (1875)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Glosas marginais enviadas a Wilhelm Bracke contra o programa de unificação dos socialistas alemães, publicadas por Engels apenas em 1891, contra resistências da direção partidária. Marx critica frases lassallianas, defende internacionalismo e distingue fase inferior e superior da sociedade comunista, com distribuição segundo trabalho e depois segundo necessidades. É fonte central sobre transição, Estado e igualdade, e também documento de conflito interno do socialismo alemão. Original e correspondência no IISH e no arquivo da social-democracia alemã. A publicação tardia, já sob o império alemã",
              "source": "MARX, Karl. Crítica do Programa de Gotha (1875)",
              "analise": "Glosas marginais enviadas a Wilhelm Bracke contra o programa de unificação dos socialistas alemães, publicadas por Engels apenas em 1891, contra resistências da direção partidária. Marx critica frases lassallianas, defende internacionalismo e distingue fase inferior e superior da sociedade comunista, com distribuição segundo trabalho e depois segundo necessidades. É fonte central sobre transição, Estado e igualdade, e também documento de conflito interno do socialismo alemão. Original e correspondência no IISH e no arquivo da social-democracia alemã. A publicação tardia, já sob o império alemão e após a queda da lei antissocialista, reacendeu a disputa entre marxistas e lassallianos."
      },
      {
              "number": 114,
              "author": "MARX, Karl. Carta a Vera Zasulich e rascunhos (1881)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Resposta breve, de 8 de março de 1881, precedida de quatro longos rascunhos, à pergunta da revolucionária russa sobre o destino da comuna rural. Marx nega que O Capital imponha a todos os povos a mesma via histórica e admite que a obshchina, em condições favoráveis e com revolução no Ocidente, poderia servir de ponto de apoio à regeneração social russa. Documento-chave contra leituras unilineares e eurocêntricas. Cartas e rascunhos no IISH e na MEGA. Os rascunhos, muito mais longos que a resposta enviada, só foram conhecidos depois e mudaram o peso atribuído a essa carta breve.",
              "source": "MARX, Karl. Carta a Vera Zasulich e rascunhos (1881)",
              "analise": "Resposta breve, de 8 de março de 1881, precedida de quatro longos rascunhos, à pergunta da revolucionária russa sobre o destino da comuna rural. Marx nega que O Capital imponha a todos os povos a mesma via histórica e admite que a obshchina, em condições favoráveis e com revolução no Ocidente, poderia servir de ponto de apoio à regeneração social russa. Documento-chave contra leituras unilineares e eurocêntricas. Cartas e rascunhos no IISH e na MEGA. Os rascunhos, muito mais longos que a resposta enviada, só foram conhecidos depois e mudaram o peso atribuído a essa carta breve."
      },
      {
              "number": 115,
              "author": "ENGELS, Friedrich. Anti-Dühring (1878)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Polêmica publicada em folhetim e depois em livro contra Eugen Dühring, professor berlinense influente entre socialistas alemães. Engels expõe dialética, materialismo, economia política e socialismo científico em linguagem acessível, com capítulos econômicos revistos por Marx. Formou gerações de militantes e dirigentes, mas também cristalizou fórmulas sobre leis da dialética que Marx nunca sistematizou assim, origem de debates sobre ortodoxia. Manuscritos e edições no IISH; edição crítica na MEGA. Daí saiu também Socialismo utópico e científico, extrato que se tornou, em muitos países, a primei",
              "source": "ENGELS, Friedrich. Anti-Dühring (1878)",
              "analise": "Polêmica publicada em folhetim e depois em livro contra Eugen Dühring, professor berlinense influente entre socialistas alemães. Engels expõe dialética, materialismo, economia política e socialismo científico em linguagem acessível, com capítulos econômicos revistos por Marx. Formou gerações de militantes e dirigentes, mas também cristalizou fórmulas sobre leis da dialética que Marx nunca sistematizou assim, origem de debates sobre ortodoxia. Manuscritos e edições no IISH; edição crítica na MEGA. Daí saiu também Socialismo utópico e científico, extrato que se tornou, em muitos países, a primeira leitura marxista de gerações inteiras."
      },
      {
              "number": 116,
              "author": "ENGELS, Friedrich. A origem da família, da propriedade privada e do Estado (1884)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Livro escrito após a morte de Marx, a partir de suas notas sobre Lewis Henry Morgan e de pesquisas próprias. Liga formas de família, propriedade e Estado à divisão sexual e social do trabalho, afirmando a derrota histórica do sexo feminino com a propriedade privada e a família monogâmica patriarcal. Foi base do marxismo sobre mulheres e, ao mesmo tempo, alvo de críticas feministas por evolucionismo e lacunas empíricas. Notas de Marx e manuscritos de Engels no IISH. Leituras posteriores, de Alexandra Kollontai às teóricas da reprodução social, partiram dele para corrigi-lo por dentro da tradiçã",
              "source": "ENGELS, Friedrich. A origem da família, da propriedade privada e do Estado (1884)",
              "analise": "Livro escrito após a morte de Marx, a partir de suas notas sobre Lewis Henry Morgan e de pesquisas próprias. Liga formas de família, propriedade e Estado à divisão sexual e social do trabalho, afirmando a derrota histórica do sexo feminino com a propriedade privada e a família monogâmica patriarcal. Foi base do marxismo sobre mulheres e, ao mesmo tempo, alvo de críticas feministas por evolucionismo e lacunas empíricas. Notas de Marx e manuscritos de Engels no IISH. Leituras posteriores, de Alexandra Kollontai às teóricas da reprodução social, partiram dele para corrigi-lo por dentro da tradição marxista."
      },
      {
              "number": 117,
              "author": "MARX, Karl; ENGELS, Friedrich. Correspondência (1844-1883)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Milhares de cartas trocadas entre Marx e Engels e com militantes, editores, familiares e adversários ao longo de quatro décadas de exílio, pobreza, doença e trabalho teórico. Revelam gênese de conceitos, estratégias políticas, juízos sobre contemporâneos e também preconceitos e durezas que a hagiografia apagou. São indispensáveis para separar Marx histórico do ícone posterior e para datar viragens do pensamento. O núcleo do arquivo está no IISH, com edição crítica em curso na MEGA e no MEGAdigital. A edição completa, ainda em curso, substitui seleções antigas e expurgadas que durante décadas s",
              "source": "MARX, Karl; ENGELS, Friedrich. Correspondência (1844-1883)",
              "analise": "Milhares de cartas trocadas entre Marx e Engels e com militantes, editores, familiares e adversários ao longo de quatro décadas de exílio, pobreza, doença e trabalho teórico. Revelam gênese de conceitos, estratégias políticas, juízos sobre contemporâneos e também preconceitos e durezas que a hagiografia apagou. São indispensáveis para separar Marx histórico do ícone posterior e para datar viragens do pensamento. O núcleo do arquivo está no IISH, com edição crítica em curso na MEGA e no MEGAdigital. A edição completa, ainda em curso, substitui seleções antigas e expurgadas que durante décadas sustentaram imagens parciais dos dois autores."
      },
      {
              "number": 118,
              "author": "LUXEMBURGO, Rosa. A acumulação do capital (1913)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Obra escrita em Berlim para explicar como o capitalismo realiza a mais-valia e se expande sobre economias não capitalistas, com capítulos históricos sobre colonialismo, empréstimos, tarifas e militarismo. Rosa desloca a acumulação para a violência imperial e para a destruição de formas de vida camponesas e indígenas, antecipando debates sobre reprodução ampliada e periferia. Foi criticada por economistas marxistas e revalorizada por leituras feministas e decoloniais. Manuscritos e biblioteca pessoal em arquivos alemães do movimento operário. O livro foi escrito em meses, em meio à polêmica com",
              "source": "LUXEMBURGO, Rosa. A acumulação do capital (1913)",
              "analise": "Obra escrita em Berlim para explicar como o capitalismo realiza a mais-valia e se expande sobre economias não capitalistas, com capítulos históricos sobre colonialismo, empréstimos, tarifas e militarismo. Rosa desloca a acumulação para a violência imperial e para a destruição de formas de vida camponesas e indígenas, antecipando debates sobre reprodução ampliada e periferia. Foi criticada por economistas marxistas e revalorizada por leituras feministas e decoloniais. Manuscritos e biblioteca pessoal em arquivos alemães do movimento operário. O livro foi escrito em meses, em meio à polêmica com a direção social-democrata sobre greve de massas, imperialismo e guerra iminente."
      },
      {
              "number": 119,
              "author": "LÊNIN, Vladimir. Imperialismo, fase superior do capitalismo (1916)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Ensaio popular escrito em Zurique durante a Primeira Guerra, censurado na Rússia e publicado em 1917. Define imperialismo por monopólios, capital financeiro, exportação de capitais, partilha do mundo entre potências e parasitismo dos países rentistas, ligando guerra mundial e revolução. Sistematizou para o movimento comunista a teoria do capitalismo monopolista, com dados e polêmicas contra Kautsky. Manuscritos no arquivo estatal russo de história sociopolítica; edições críticas nas obras completas de Lênin. Escrito como ensaio popular e não como tratado, apoia-se em Hobson, Hilferding e estat",
              "source": "LÊNIN, Vladimir. Imperialismo, fase superior do capitalismo (1916)",
              "analise": "Ensaio popular escrito em Zurique durante a Primeira Guerra, censurado na Rússia e publicado em 1917. Define imperialismo por monopólios, capital financeiro, exportação de capitais, partilha do mundo entre potências e parasitismo dos países rentistas, ligando guerra mundial e revolução. Sistematizou para o movimento comunista a teoria do capitalismo monopolista, com dados e polêmicas contra Kautsky. Manuscritos no arquivo estatal russo de história sociopolítica; edições críticas nas obras completas de Lênin. Escrito como ensaio popular e não como tratado, apoia-se em Hobson, Hilferding e estatísticas bancárias e coloniais da época."
      },
      {
              "number": 120,
              "author": "LUKÁCS, Georg. História e consciência de classe (1923)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Coletânea de ensaios escrita após as derrotas revolucionárias na Hungria e na Alemanha, publicada em Berlim em 1923 e condenada pela Internacional Comunista. O ensaio sobre a reificação estende o fetichismo da mercadoria a toda a sociedade e propõe o proletariado como sujeito-objeto idêntico da história. Fundou o marxismo ocidental e influenciou Frankfurt, Sartre e a teoria crítica, apesar das autocríticas posteriores do autor. Manuscritos e correspondência no arquivo Lukács, em Budapeste. Sem conhecer os Manuscritos de 1844, ainda inéditos, Lukács reconstruiu a alienação a partir do fetichism",
              "source": "LUKÁCS, Georg. História e consciência de classe (1923)",
              "analise": "Coletânea de ensaios escrita após as derrotas revolucionárias na Hungria e na Alemanha, publicada em Berlim em 1923 e condenada pela Internacional Comunista. O ensaio sobre a reificação estende o fetichismo da mercadoria a toda a sociedade e propõe o proletariado como sujeito-objeto idêntico da história. Fundou o marxismo ocidental e influenciou Frankfurt, Sartre e a teoria crítica, apesar das autocríticas posteriores do autor. Manuscritos e correspondência no arquivo Lukács, em Budapeste. Sem conhecer os Manuscritos de 1844, ainda inéditos, Lukács reconstruiu a alienação a partir do fetichismo da mercadoria de O Capital."
      },
      {
              "number": 121,
              "author": "GRAMSCI, Antonio. Cadernos do cárcere (1929-1935)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Trinta e três cadernos escritos na prisão fascista de Turi e em clínicas, sob censura, com linguagem cifrada para conceitos como hegemonia, Estado integral, guerra de posição, intelectuais orgânicos e filosofia da práxis. Publicados tematicamente a partir de 1948 e em edição crítica em 1975, tornaram-se referência sobre cultura, consentimento e derrota da revolução no Ocidente. Originais guardados pela Fondazione Gramsci, em Roma, responsável também pela Edição Nacional dos escritos. A ordem cronológica dos cadernos, reconstruída pela filologia recente, é indispensável para não transformar not",
              "source": "GRAMSCI, Antonio. Cadernos do cárcere (1929-1935)",
              "analise": "Trinta e três cadernos escritos na prisão fascista de Turi e em clínicas, sob censura, com linguagem cifrada para conceitos como hegemonia, Estado integral, guerra de posição, intelectuais orgânicos e filosofia da práxis. Publicados tematicamente a partir de 1948 e em edição crítica em 1975, tornaram-se referência sobre cultura, consentimento e derrota da revolução no Ocidente. Originais guardados pela Fondazione Gramsci, em Roma, responsável também pela Edição Nacional dos escritos. A ordem cronológica dos cadernos, reconstruída pela filologia recente, é indispensável para não transformar notas de trabalho em sistema fechado."
      },
      {
              "number": 122,
              "author": "HORKHEIMER, Max. Teoria tradicional e teoria crítica (1937)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Ensaio programático publicado na revista do Instituto de Pesquisa Social, já no exílio norte-americano. Horkheimer opõe a teoria que descreve fatos como dados naturais à teoria que se reconhece parte da sociedade, critica a dominação e visa à emancipação, unindo filosofia e pesquisa social empírica. É o documento fundador da teoria crítica frankfurtiana e da recusa tanto do positivismo quanto do marxismo dogmático. Arquivo do Instituto e espólio de Horkheimer em Frankfurt e na Biblioteca Universitária da cidade. O ensaio dialoga com Marx sem repetir suas categorias econômicas, deslocando a crí",
              "source": "HORKHEIMER, Max. Teoria tradicional e teoria crítica (1937)",
              "analise": "Ensaio programático publicado na revista do Instituto de Pesquisa Social, já no exílio norte-americano. Horkheimer opõe a teoria que descreve fatos como dados naturais à teoria que se reconhece parte da sociedade, critica a dominação e visa à emancipação, unindo filosofia e pesquisa social empírica. É o documento fundador da teoria crítica frankfurtiana e da recusa tanto do positivismo quanto do marxismo dogmático. Arquivo do Instituto e espólio de Horkheimer em Frankfurt e na Biblioteca Universitária da cidade. O ensaio dialoga com Marx sem repetir suas categorias econômicas, deslocando a crítica para ciência, cultura, psicologia e formas de dominação."
      },
      {
              "number": 123,
              "author": "ADORNO, Theodor W.; HORKHEIMER, Max. Dialética do esclarecimento (1944-1947)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Fragmentos escritos no exílio californiano, circulados em mimeógrafo em 1944 e publicados em Amsterdã em 1947. Sustentam que o esclarecimento, ao dominar a natureza pela razão instrumental, reverte em mito, indústria cultural e antissemitismo, explicando o nazismo sem tratá-lo como acidente externo à modernidade. É o texto mais influente e mais contestado da Escola de Frankfurt, acusado de pessimismo totalizante. Manuscritos nos arquivos Adorno e Horkheimer, em Frankfurt. A edição crítica posterior revelou variantes entre o mimeógrafo de 1944 e o livro de 1947, importantes para datar suas tese",
              "source": "ADORNO, Theodor W.; HORKHEIMER, Max. Dialética do esclarecimento (1944-1947)",
              "analise": "Fragmentos escritos no exílio californiano, circulados em mimeógrafo em 1944 e publicados em Amsterdã em 1947. Sustentam que o esclarecimento, ao dominar a natureza pela razão instrumental, reverte em mito, indústria cultural e antissemitismo, explicando o nazismo sem tratá-lo como acidente externo à modernidade. É o texto mais influente e mais contestado da Escola de Frankfurt, acusado de pessimismo totalizante. Manuscritos nos arquivos Adorno e Horkheimer, em Frankfurt. A edição crítica posterior revelou variantes entre o mimeógrafo de 1944 e o livro de 1947, importantes para datar suas teses."
      },
      {
              "number": 124,
              "author": "MARCUSE, Herbert. O homem unidimensional (1964)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Livro publicado nos Estados Unidos por exilado do Instituto de Pesquisa Social, então professor universitário norte-americano. Analisa como o capitalismo avançado e também o comunismo soviético integram oposição, necessidades e linguagem, produzindo sociedade sem oposição efetiva e pensamento unidimensional. Tornou-se referência da Nova Esquerda e dos movimentos de 1968, e alvo de críticas por subestimar conflitos reais do trabalho. Espólio e correspondência na biblioteca da Universidade da Califórnia em San Diego. Marcuse, que trabalhara para serviços norte-americanos durante a guerra, tornou",
              "source": "MARCUSE, Herbert. O homem unidimensional (1964)",
              "analise": "Livro publicado nos Estados Unidos por exilado do Instituto de Pesquisa Social, então professor universitário norte-americano. Analisa como o capitalismo avançado e também o comunismo soviético integram oposição, necessidades e linguagem, produzindo sociedade sem oposição efetiva e pensamento unidimensional. Tornou-se referência da Nova Esquerda e dos movimentos de 1968, e alvo de críticas por subestimar conflitos reais do trabalho. Espólio e correspondência na biblioteca da Universidade da Califórnia em San Diego. Marcuse, que trabalhara para serviços norte-americanos durante a guerra, tornou-se depois crítico da guerra do Vietnã e defensor dos movimentos estudantis."
      },
      {
              "number": 125,
              "author": "ALTHUSSER, Louis et al. Ler O Capital (1965)",
              "category": "Documento primário comentado — expansão capítulo 5",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Resultado de seminário na École Normale Supérieure de Paris, com textos de Althusser, Balibar, Establet, Macherey e Rancière. Propõe leitura sintomal de Marx, corte epistemológico entre jovem Marx humanista e Marx científico, sobredeterminação e causalidade estrutural, contra historicismo e humanismo teóricos. Marcou o marxismo estruturalista e gerou polêmicas duradouras sobre ideologia, sujeito e história. Arquivos do seminário e espólio de Althusser no Institut Mémoires de l'Édition Contemporaine, na França. A edição completa inglesa, meio século depois, restaurou capítulos suprimidos e perm",
              "source": "ALTHUSSER, Louis et al. Ler O Capital (1965)",
              "analise": "Resultado de seminário na École Normale Supérieure de Paris, com textos de Althusser, Balibar, Establet, Macherey e Rancière. Propõe leitura sintomal de Marx, corte epistemológico entre jovem Marx humanista e Marx científico, sobredeterminação e causalidade estrutural, contra historicismo e humanismo teóricos. Marcou o marxismo estruturalista e gerou polêmicas duradouras sobre ideologia, sujeito e história. Arquivos do seminário e espólio de Althusser no Institut Mémoires de l'Édition Contemporaine, na França. A edição completa inglesa, meio século depois, restaurou capítulos suprimidos e permitiu reler o seminário inteiro, e não só Althusser e Balibar."
      }
    ],
    syntheses: [
      {
        number: 1,
        authorOrSchool: "1. Karl Marx e Friedrich Engels (Materialismo Histórico Clássico)",
        synthesisText: "As condições materiais de produção e reprodução da vida real constituem a base estrutural das sociedades humanas, condicionando as instituições jurídicas, políticas e as formas de consciência social.",
        supportingReference: "MARX, Karl; ENGELS, Friedrich. A Ideologia Alemã (1845–1846); O Capital (1867)."
      },
      {
        number: 2,
        authorOrSchool: "2. Antonio Gramsci (Teoria da Hegemonia Cultural)",
        synthesisText: "O poder político das classes dominantes em sociedades complexas articula coerção armada e direção intelectual e moral (hegemonia), travada em uma guerra de posição prolongada na sociedade civil.",
        supportingReference: "GRAMSCI, Antonio. Cadernos do Cárcere (1929–1935)."
      },
      {
        number: 3,
        authorOrSchool: "3. Escola de Frankfurt (Teoria Crítica e Indústria Cultural)",
        synthesisText: "A dominação capitalista moderna estende-se da esfera da produção fabril para a esfera da cultura de massas, da psicologia e da comunicação, integrando os indivíduos por meio do consumo e da razão instrumental.",
        supportingReference: "HORKHEIMER, Max; ADORNO, Theodor W. Dialética do Esclarecimento (1947); MARCUSE, Herbert. O Homem Unidimensional (1964)."
      },
      {
        number: 4,
        authorOrSchool: "4. Leszek Kołakowski (Crítica Histórica e Filosófica do Marxismo)",
        synthesisText: "Análise da trajetória do marxismo desde suas fontes filosóficas no século XIX até sua conversão em dogma ideológico de Estado e sistema autoritário de planejamento no século XX.",
        supportingReference: "KOŁAKOWSKI, Leszek. Main Currents of Marxism: Its Rise, Growth and Dissolution (1976–1978)."
      }
    ],
    referenceCategories: [
      {
        category: "I. Obras Fundamentais de Karl Marx e Friedrich Engels",
        items: [
          "MARX, Karl. Manuscritos econômico-filosóficos. 1844.",
          "MARX, Karl; ENGELS, Friedrich. A Ideologia Alemã. 1845–1846.",
          "MARX, Karl; ENGELS, Friedrich. Manifesto do Partido Comunista. 1848.",
          "MARX, Karl. Contribuição à Crítica da Economia Política. 1859.",
          "MARX, Karl. O Capital: Crítica da Economia Política. Livro I. 1867.",
          "ENGELS, Friedrich. Anti-Dühring. 1878."
        ]
      },
      {
        category: "II. Obras de Antonio Gramsci, Escola de Frankfurt e Leszek Kołakowski",
        items: [
          "GRAMSCI, Antonio. Cadernos do Cárcere. 1929–1935.",
          "HORKHEIMER, Max; ADORNO, Theodor W. Dialética do Esclarecimento. 1944–1947.",
          "MARCUSE, Herbert. Eros and Civilization. 1955.",
          "MARCUSE, Herbert. One-Dimensional Man. 1964.",
          "KOŁAKOWSKI, Leszek. Main Currents of Marxism: Its Rise, Growth and Dissolution. 3 v. 1976–1978."
        ]
      },
      {
        category: "III. Historiografia e Interpretação do Marxismo",
        items: [
          "ANDERSON, Perry. Considerations on Western Marxism. 1976.",
          "AVINERI, Shlomo. The Social and Political Thought of Karl Marx. 1968.",
          "MCLELLAN, David. Karl Marx: His Life and Thought. 1973.",
          "STEDMAN JONES, Gareth. Karl Marx: Greatness and Illusion. 2016.",
          "EAGLETON, Terry. Ideology: An Introduction. 1991.",
          "JAY, Martin. The Dialectical Imagination. 1973."
        ]
      },
      {
        category: "IV. Pesquisas Científicas sobre Linguagem, Cognição e Framing",
        items: [
          "LUCY, John A. Recent Advances in the Study of Linguistic Relativity in Historical Context. Language Learning, 2016.",
          "WOLFF, Phillip; HOLMES, Kevin J. Linguistic Relativity. WIREs Cognitive Science, 2011.",
          "CHONG, Dennis; DRUCKMAN, James N. Framing Theory. Annual Review of Political Science, 2007.",
          "AMSALEM, Eran; ZOIZNER, Alon. Real, but Limited: A Meta-Analytic Assessment of Framing Effects in the Political Domain. British Journal of Political Science, 2022."
        ]
      }
    ],
    controversiasELimitacoesDasFontes: "CRITÉRIOS DE AUDITORIA DOCUMENTAL DO REGISTRO Nº 05: 1. Todas as citações de Marx, Engels, Gramsci, Adorno, Horkheimer e Kołakowski foram checadas nas respectivas edições acadêmicas de referência. 2. A historiografia de referência distingue rigorosamente o materialismo histórico clássico das formulações do marxismo ocidental, da teoria crítica e das revisões de Kołakowski. 3. Os estudos contemporâneos sobre enquadramento comunicacional (framing) e cognição foram citados com seus metadados científicos completos (autores, periódicos e datas de publicação).",
    consolidatedReferences: ["- A Comuna de Paris e as interpretações marxistas do Estado.",
"- A crítica marxista da economia política clássica.",
"ADORNO, Theodor W. *Negative Dialektik*. Frankfurt am Main: Suhrkamp, 1966. Obra filosófica central do Adorno maduro, com a defesa da negação determinada e do não idêntico contra os sistemas fechados.",
"- A filosofia de Hegel e o desenvolvimento da dialética.",
"- A formação das diferentes correntes do marxismo no final do século XIX.",
"- A formação do movimento operário internacional.",
"- A formação histórica da classe operária industrial.",
"AHMAD, Aijaz. *In Theory: Classes, Nations, Literatures*. Londres: Verso, 1992.",
"ALLEN, Robert C. *Enclosure and the Yeoman: The Agricultural Development of the South Midlands, 1450–1850*. Oxford: Clarendon Press, 1992.",
"ALTHUSSER, Louis et al. *Lire le Capital*. Paris: François Maspero, 1965. Leitura coletiva e estruturalista de *O Capital*, com contribuições de Étienne Balibar, Roger Establet, Pierre Macherey e Jacques Rancière.",
"ALTHUSSER, Louis. Idéologie et appareils idéologiques d'État. *La Pensée*, Paris, 1970. Ensaio que distinguiu aparelho repressivo e aparelhos ideológicos de Estado e formulou a teoria da interpelação dos sujeitos.",
"ALTHUSSER, Louis. *Pour Marx*. Paris: François Maspero, 1965. Coletânea que formulou a tese do corte epistemológico entre o jovem Marx e a ciência da história, e a noção de sobredeterminação.",
"ALVAREDO, Facundo et al. (coord.). *Relatório da desigualdade mundial 2018*. Paris: World Inequality Lab, 2018. Relatório que combina dados fiscais, pesquisas domiciliares e contas nacionais para estimar a distribuição mundial da renda e da riqueza, com explicitação dos métodos e das incertezas por país.",
"ANDERSON, Kevin B. *Marx at the Margins: On Nationalism, Ethnicity, and Non-Western Societies*. Chicago: University of Chicago Press, 2010.",
"ANDERSON, Perry. *Considerations on Western Marxism*. Londres: New Left Books, 1976.",
"ANDERSON, Perry. *Considerations on Western Marxism*. Londres: New Left Books, 1976. Ensaio que consagrou a categoria de marxismo ocidental e traçou seu deslocamento da economia e da política para a filosofia e a estética.",
"ANGUS, Ian. *Facing the Anthropocene: Fossil Capitalism and the Crisis of the Earth System*. Nova York: Monthly Review Press, 2016.",
"- A Primeira Internacional e as divergências entre marxismo e anarquismo.",
"ARATO, Andrew; BREINES, Paul. *The Young Lukács and the Origins of Western Marxism*. Nova York: Seabury Press, 1979. Reconstrução da formação de Lukács e da gênese da teoria da reificação em *História e consciência de classe*.",
"- A Revolução Industrial e as transformações das relações de produção.",
"ARRIGHI, Giovanni. *The Long Twentieth Century: Money, Power, and the Origins of Our Times*. Londres: Verso, 1994. Teoria dos ciclos sistêmicos de acumulação e das transições de hegemonia, de Gênova aos Estados Unidos.",
"ARRUZZA, Cinzia; BHATTACHARYA, Tithi; FRASER, Nancy. *Feminism for the 99%: A Manifesto*. Londres: Verso, 2019.",
"ARTHUR, Christopher J. *The New Dialectic and Marx's Capital*. Leiden: Brill, 2002.",
"ASTON, T. H.; PHILPIN, C. H. E. (org.). *The Brenner Debate: Agrarian Class Structure and Economic Development in Pre-Industrial Europe*. Cambridge: Cambridge University Press, 1985. Coletânea da controvérsia sobre as origens do capitalismo desencadeada pelo artigo de Robert Brenner de 1976.",
"ATKINSON, Anthony B. *Inequality: What Can Be Done?*. Cambridge, MA: Harvard University Press, 2015. Balanço de um dos pioneiros dos estudos sobre desigualdade a partir de dados fiscais, com propostas de políticas redistributivas e discussão das séries de Piketty.",
"AVINERI, Shlomo. The Social and Political Thought of Karl Marx. Cambridge: Cambridge University Press, 1968.",
"BAGCHI, Amiya Kumar. *The Political Economy of Underdevelopment*. Cambridge: Cambridge University Press, 1982.",
"BAKUNIN, Mikhail. *Statism and Anarchy*. Cambridge: Cambridge University Press, 1990. (Obra originalmente publicada em 1873.)",
"BEBEL, August. *Woman and Socialism*. Nova York: Socialist Literature Company, 1910. (Obra originalmente publicada em 1879.)",
"BECKERT, Sven. *Empire of Cotton: A Global History*. Nova York: Alfred A. Knopf, 2014.",
"BENHABIB, Seyla. *Critique, Norm, and Utopia: A Study of the Foundations of Critical Theory*. Nova York: Columbia University Press, 1986. Reconstrução das fundações normativas da teoria crítica, da primeira geração frankfurtiana à virada comunicativa de Habermas.",
"BENJAMIN, Walter. Über den Begriff der Geschichte. Manuscrito de 1940, publicado postumamente em 1942. Teses sobre o conceito de história, com a crítica da fé no progresso e a memória dos vencidos, escritas pouco antes da morte do autor.",
"BENJAMIN, Walter. L'œuvre d'art à l'époque de sa reproduction mécanisée. *Zeitschrift für Sozialforschung*, Paris, 1936. Ensaio sobre a reprodutibilidade técnica, a dissolução da aura e a politização da arte, publicado em francês na revista do Instituto de Pesquisa Social.",
"BENSTON, Margaret. The Political Economy of Women's Liberation. *Monthly Review*, Nova York, v. 21, n. 4, 1969.",
"BENTON, Ted. Marxism and Natural Limits: An Ecological Critique and Reconstruction. *New Left Review*, Londres, n. 178, 1989.",
"BENTON, Ted. *The Rise and Fall of Structural Marxism: Althusser and His Influence*. Londres: Macmillan, 1984. Balanço equilibrado da ascensão e da crise do estruturalismo althusseriano e de sua influência nas ciências humanas.",
"BERNSTEIN, Eduard. *Die Voraussetzungen des Sozialismus und die Aufgaben der Sozialdemokratie*. Stuttgart: J. H. W. Dietz, 1899. Livro fundador do revisionismo, com a crítica empírica das previsões atribuídas a Marx e a defesa da via democrática e gradual ao socialismo.",
"BHATTACHARYA, Tithi (org.). *Social Reproduction Theory: Remapping Class, Recentering Oppression*. Londres: Pluto Press, 2017.",
"BIANCHI, Álvaro. *O laboratório de Gramsci: filosofia, história e política*. São Paulo: Alameda, 2008. Estudo da elaboração dos *Cadernos do cárcere* como laboratório de conceitos, com atenção ao método de trabalho de Gramsci na prisão.",
"BLACKBURN, Robin. *The Making of New World Slavery: From the Baroque to the Modern, 1492–1800*. Londres: Verso, 1997.",
"BLYTH, Mark. *Austerity: The History of a Dangerous Idea*. Oxford: Oxford University Press, 2013. História intelectual e política das políticas de austeridade, de sua formulação teórica à aplicação depois da crise de 2008.",
"BRENNER, Robert. Agrarian Class Structure and Economic Development in Pre-Industrial Europe. In: ASTON, T. H.; PHILPIN, C. H. E. (org.). *The Brenner Debate: Agrarian Class Structure and Economic Development in Pre-Industrial Europe*. Cambridge: Cambridge University Press, 1985.",
"BRENNER, Robert. Agrarian Class Structure and Economic Development in Pre-Industrial Europe. *Past & Present*, Oxford, n. 70, 1976.",
"BRENNER, Robert. *The Economics of Global Turbulence: The Advanced Capitalist Economies from Long Boom to Long Downturn, 1945–2005*. Londres: Verso, 2006.",
"BREWER, Anthony. *Marxist Theories of Imperialism: A Critical Survey*. 2. ed. Londres: Routledge, 1990. Survey crítica das teorias marxistas do imperialismo, de Hobson e Hilferding a Lênin e seus sucessores, com avaliação de suas bases empíricas.",
"BROWN, Heather A. *Marx on Gender and the Family: A Critical Study*. Leiden: Brill, 2012.",
"BURKETT, Paul. *Marx and Nature: A Red and Green Perspective*. Nova York: St. Martin's Press, 1999.",
"BURKETT, Paul. *Marx and Nature: A Red and Green Perspective*. Nova York: St. Martin's Press, 1999. Reconstrução da relação entre Marx e a natureza, em diálogo com a economia ecológica contemporânea.",
"CAFFENTZIS, George. *In Letters of Blood and Fire: Work, Machines, and the Crisis of Capitalism*. Oakland: PM Press, 2013.",
"CALLINICOS, Alex. *Imperialism and Global Political Economy*. Cambridge: Polity Press, 2009. Defesa atualizada da tese da competição geopolítica entre Estados capitalistas como traço estrutural do sistema.",
"CARVER, Terrell; BLANK, Daniel. *A Political History of the Editions of Marx and Engels's \"German Ideology Manuscripts\"*. Nova York: Palgrave Macmillan, 2014.",
"CARVER, Terrell. *Marx and Engels: The Intellectual Relationship*. Brighton: Wheatsheaf Books, 1983.",
"CLARKE, Simon. *Marx's Theory of Crisis*. Londres: Macmillan, 1994.",
"COHEN, G. A. *Karl Marx's Theory of History: A Defence*. Oxford: Clarendon Press, 1978.",
"COHEN, Gerald A. *Karl Marx's Theory of History: A Defence*. Oxford: Clarendon Press, 1978. Obra fundadora do marxismo analítico, com a reconstrução do materialismo histórico como tese sobre o desenvolvimento das forças produtivas.",
"COLLINS, Henry; ABRAMSKY, Chimen. *Karl Marx and the British Labour Movement: Years of the First International*. Londres: Macmillan, 1965.",
"COUTINHO, Carlos Nelson. *Gramsci: um estudo sobre seu pensamento político*. Rio de Janeiro: Civilização Brasileira, 1999. Principal introdução brasileira ao pensamento de Gramsci, com ênfase na ampliação do conceito de Estado e na teoria da hegemonia.",
"DALLA COSTA, Mariarosa; JAMES, Selma. *The Power of Women and the Subversion of the Community*. Bristol: Falling Wall Press, 1972.",
"DRAPER, Hal. *Karl Marx's Theory of Revolution*. Vol. 1: State and Bureaucracy. Nova York: Monthly Review Press, 1977.",
"DUMÉNIL, Gérard; LÉVY, Dominique. *The Crisis of Neoliberalism*. Cambridge, MA: Harvard University Press, 2011. Interpretação da crise de 2008 como crise estrutural do neoliberalismo e da hegemonia das finanças.",
"DUSSEL, Enrique. *La producción teórica de Marx: un comentario a los Grundrisse*. Cidade do México: Siglo XXI Editores, 1985.",
"EAGLETON, Terry. *Why Marx Was Right*. New Haven: Yale University Press, 2011.",
"EICHENGREEN, Barry. *Hall of Mirrors: The Great Depression, the Great Recession, and the Uses — and Misuses — of History*. Oxford: Oxford University Press, 2015. Comparação entre a gestão da Grande Depressão e a da crise de 2008, com atenção ao papel das lições históricas nas decisões de política econômica.",
"EICHNER, Carolyn J. *Surmounting the Barricades: Women in the Paris Commune*. Bloomington: Indiana University Press, 2004.",
"ELLIOTT, Gregory. *Althusser: The Detour of Theory*. Londres: Verso, 1987. Biografia intelectual de Althusser, situando seu projeto no contexto do comunismo francês posterior a 1956.",
"ELSTER, Jon. *Making Sense of Marx*. Cambridge: Cambridge University Press, 1985. Exame analítico minucioso da obra de Marx, com defesa da teoria da exploração e crítica de seus elementos funcionalistas e proféticos.",
"ELTIS, David; RICHARDSON, David. *Atlas of the Transatlantic Slave Trade*. New Haven: Yale University Press, 2010.",
"ENGELS, Friedrich. Anti-Dühring. 1878.",
"ENGELS, Friedrich. A situação da classe trabalhadora na Inglaterra. Publicada originalmente em 1845.",
"ENGELS, Friedrich. *Die Lage der arbeitenden Klasse in England*. Leipzig: Otto Wigand, 1845. Investigação sobre as condições de vida do proletariado industrial inglês, a partir da experiência de Engels em Manchester.",
"ENGELS, Friedrich. *The Origin of the Family, Private Property and the State*. Nova York: International Publishers, 1972. (Obra originalmente publicada em 1884.)",
"2. Estudos históricos e historiográficos",
"FEDERICI, Silvia. *Caliban and the Witch: Women, the Body and Primitive Accumulation*. Nova York: Autonomedia, 2004.",
"FEDERICI, Silvia. *Revolution at Point Zero: Housework, Reproduction, and Feminist Struggle*. Oakland: PM Press, 2012.",
"FEENBERG, Andrew. *Lukács, Marx and the Sources of Critical Theory*. Totowa: Rowman and Littlefield, 1981. Estudo da teoria lukacsiana da reificação e de sua recepção pela Escola de Frankfurt.",
"FERGUSON, Susan. *Women and Work: Feminism, Labour, and Social Reproduction*. Londres: Pluto Press, 2020.",
"FEUERBACH, Ludwig. *The Essence of Christianity*. Nova York: Harper & Brothers, 1957. (Obra originalmente publicada em 1841.)",
"FIORI, Giuseppe. *Vita di Antonio Gramsci*. Bari: Laterza, 1966. Biografia clássica de Gramsci, com reconstrução documentada da prisão, da escrita dos cadernos e da morte em 1937.",
"FOLEY, Duncan K. *Understanding Capital: Marx's Economic Theory*. Cambridge: Harvard University Press, 1986.",
"1. Fontes primárias — Obras de Marx e Engels",
"FOSTER, John Bellamy. *Marx's Ecology: Materialism and Nature*. Nova York: Monthly Review Press, 2000.",
"FOSTER, John Bellamy. *Marx's Ecology: Materialism and Nature*. Nova York: Monthly Review Press, 2000. Reconstrução da ecologia implícita em Marx, com ênfase na noção de ruptura metabólica entre sociedade e natureza.",
"FRASER, Nancy. Behind Marx's Hidden Abode: For an Expanded Conception of Capitalism. *New Left Review*, Londres, n. 86, 2014.",
"FRASER, Nancy. *Cannibal Capitalism: How Our System Is Devouring Democracy, Care, and the Planet — and What We Can Do about It*. Londres: Verso, 2022.",
"FUNDO MONETÁRIO INTERNACIONAL. *World Economic Outlook: Crisis and Recovery*. Washington, DC: Fundo Monetário Internacional, 2009. Relatório com as estimativas e projeções oficiais sobre a contração da produção mundial durante a crise financeira global.",
"GABRIEL, Mary. *Love and Capital: Karl and Jenny Marx and the Birth of a Revolution*. Nova York: Little, Brown and Company, 2011.",
"GAY, Peter. *The Dilemma of Democratic Socialism: Eduard Bernstein's Challenge to Marx*. Nova York: Columbia University Press, 1952. Estudo clássico do revisionismo de Bernstein e do dilema entre participação democrática e transformação social.",
"GIMENEZ, Martha E. *Marx, Women, and Capitalist Social Reproduction: Marxist-Feminist Essays*. Leiden: Brill, 2019.",
"GRAMSCI, Antonio. *Quaderni del carcere*. Edição crítica organizada por Valentino Gerratana. Turim: Einaudi, 1975. 4 v. Edição integral e cronológica dos 33 cadernos escritos na prisão entre 1929 e 1935, base dos estudos contemporâneos sobre hegemonia, intelectuais e Estado integral.",
"HABERMAS, Jürgen. *Der philosophische Diskurs der Moderne*. Frankfurt am Main: Suhrkamp, 1985. Defesa do projeto inacabado da modernidade contra seus críticos, inclusive contra a primeira geração da Escola de Frankfurt.",
"HABERMAS, Jürgen. *Theorie des kommunikativen Handelns*. Frankfurt am Main: Suhrkamp, 1981. 2 v. Obra sistemática da virada comunicativa, com a distinção entre sistema e mundo da vida e a tese da colonização do mundo da vida.",
"HABIB, Irfan. *Essays in Indian History: Towards a Marxist Perception*. Nova Délhi: Tulika, 1995.",
"HARDT, Michael; NEGRI, Antonio. *Empire*. Cambridge: Harvard University Press, 2000.",
"HARTMANN, Heidi I. The Unhappy Marriage of Marxism and Feminism: Towards a More Progressive Union. *Capital & Class*, Londres, v. 3, n. 2, 1979.",
"HARVEY, David. *A Companion to Marx's Capital*. Londres: Verso, 2010.",
"HARVEY, David. *The Limits to Capital*. Oxford: Basil Blackwell, 1982.",
"HARVEY, David. *The Limits to Capital*. Oxford: Basil Blackwell, 1982. Teoria da acumulação que incorpora espaço, urbanização, crédito e finanças à crítica da economia política.",
"HARVEY, David. *The New Imperialism*. Oxford: Oxford University Press, 2003. Análise do imperialismo contemporâneo e da acumulação por espoliação, em diálogo com Rosa Luxemburgo.",
"HEINRICH, Michael. *An Introduction to the Three Volumes of Karl Marx's Capital*. Nova York: Monthly Review Press, 2012.",
"HILFERDING, Rudolf. *Das Finanzkapital*. Viena: Ignaz Brand, 1910. Análise da fusão entre capital bancário e industrial e do papel do capital financeiro, referência central para Lênin e para o marxismo clássico.",
"HOBSBAWM, Eric J. A era das revoluções: 1789–1848. Obra originalmente publicada em 1962.",
"HOBSBAWM, Eric J. A era do capital: 1848–1875. Obra originalmente publicada em 1975.",
"HOBSBAWM, Eric J. A era dos impérios: 1875–1914. Obra originalmente publicada em 1987.",
"HOBSBAWM, Eric J. *Age of Extremes: The Short Twentieth Century, 1914-1991*. Londres: Michael Joseph, 1994. Síntese historiográfica do século das guerras mundiais, das revoluções e do colapso soviético.",
"HOBSBAWM, Eric J. *How to Change the World: Reflections on Marx and Marxism*. New Haven: Yale University Press, 2011.",
"HOBSBAWM, Eric J. (org.). *Pre-Capitalist Economic Formations*. Londres: Lawrence & Wishart, 1964.",
"HOBSBAWM, Eric J. *The Age of Capital: 1848-1875*. Londres: Weidenfeld & Nicolson, 1975. Obra sobre a expansão capitalista, a Internacional e a Comuna de Paris.",
"HOBSBAWM, Eric J. *The Age of Empire: 1875-1914*. Londres: Weidenfeld & Nicolson, 1987. Obra sobre a partilha colonial do mundo e a sociedade europeia da Segunda Internacional.",
"HOBSBAWM, Eric J. *The Age of Revolution: Europe 1789–1848*. Londres: Weidenfeld & Nicolson, 1962.",
"HOBSBAWM, Eric J. *The Age of Revolution: 1789-1848*. Londres: Weidenfeld & Nicolson, 1962. Obra sobre a dupla revolução, industrial e francesa, que formou o mundo do jovem Marx e do *Manifesto* de 1848.",
"HOBSON, John A. *Imperialism: A Study*. Londres: James Nisbet, 1902. Estudo liberal do imperialismo como resultado do subconsumo e da busca de escoadouros para capitais excedentes, fonte reconhecida da teoria leninista.",
"HOLMES, Rachel. *Eleanor Marx: A Life*. Londres: Bloomsbury, 2014.",
"HORKHEIMER, Max; ADORNO, Theodor W. *Dialektik der Aufklärung: Philosophische Fragmente*. Amsterdã: Querido, 1947. Obra escrita no exílio norte-americano e circulada em edição mimeografada em 1944, com a tese da razão instrumental e o capítulo sobre a indústria cultural.",
"HORKHEIMER, Max. Traditionelle und kritische Theorie. *Zeitschrift für Sozialforschung*, Paris, 1937. Ensaio programático que definiu a teoria crítica em oposição à teoria tradicional das ciências especializadas.",
"HUMPHRIES, Jane. Enclosures, Common Rights, and Women: The Proletarianization of Families in the Late Eighteenth and Early Nineteenth Centuries. *Journal of Economic History*, Cambridge, v. 50, n. 1, 1990.",
"HUNT, Tristram. *The Frock-Coated Communist: The Revolutionary Life of Friedrich Engels*. Londres: Allen Lane, 2009.",
"INIKORI, Joseph E. *Africans and the Industrial Revolution in England: A Study in International Trade and Economic Development*. Cambridge: Cambridge University Press, 2002.",
"IPCC. *Climate Change 2023: Synthesis Report*. Genebra: Intergovernmental Panel on Climate Change, 2023.",
"JAY, Martin. *Marxism and Totality: The Adventures of a Concept from Lukács to Habermas*. Berkeley: University of California Press, 1984. História do conceito de totalidade no marxismo ocidental, de Lukács à Escola de Frankfurt e a Habermas.",
"JAY, Martin. *The Dialectical Imagination: A History of the Frankfurt School and the Institute of Social Research, 1923-1950*. Boston: Little, Brown, 1973. História clássica do Instituto de Pesquisa Social, do exílio e da formação da teoria crítica.",
"JORDAN, Z. A. *The Evolution of Dialectical Materialism: A Philosophical and Sociological Analysis*. Londres: Macmillan, 1967.",
"KAUTSKY, Karl. Bernstein und das sozialdemokratische Programm. Stuttgart: J. H. W. Dietz, 1899. Resposta ortodoxa ao revisionismo de Bernstein, em defesa do programa e da teoria da Segunda Internacional.",
"KAUTSKY, Karl. Der Imperialismus. *Die Neue Zeit*, Stuttgart, 1914. Artigo que formulou a hipótese do ultraimperialismo, possibilidade de acordos pacíficos entre potências capitalistas, criticada por Lênin.",
"KLIMAN, Andrew. *Reclaiming Marx's Capital: A Refutation of the Myth of Inconsistency*. Lanham: Lexington Books, 2007.",
"KOŁAKOWSKI, Leszek. *Main Currents of Marxism*. Oxford: Oxford University Press, 1978. 3 v. História crítica das principais correntes do marxismo, dos fundadores ao colapso das ortodoxias, referência permanente para o debate sobre Bernstein, Rosa Luxemburgo e Lênin.",
"KOŁAKOWSKI, Leszek. *Main Currents of Marxism*. Vol. 1: The Founders. Oxford: Oxford University Press, 1978.",
"KOŁAKOWSKI, Leszek. Main Currents of Marxism. Volume I: The Founders. Oxford: Oxford University Press, 1978.",
"KOLLONTAI, Alexandra. *Selected Writings of Alexandra Kollontai*. Londres: Allison & Busby, 1977.",
"KORSCH, Karl. *Marxismus und Philosophie*. Leipzig: C. L. Hirschfeld, 1923. Defesa do marxismo como expressão teórica do movimento revolucionário, contra sua redução a ciência neutra ou a doutrina de Estado.",
"KOTZ, David M. *The Rise and Fall of Neoliberal Capitalism*. Cambridge, MA: Harvard University Press, 2015. Análise da ascensão do neoliberalismo e de sua crise estrutural a partir de 2008.",
"KRADER, Lawrence (org.). *The Ethnological Notebooks of Karl Marx*. Assen: Van Gorcum, 1972.",
"KRADER, Lawrence. *The Asiatic Mode of Production: Sources, Development and Critique in the Writings of Karl Marx*. Assen: Van Gorcum, 1975.",
"LAPAVITSAS, Costas. *Profiting Without Producing: How Finance Exploits Us All*. Londres: Verso, 2013. Estudo da financeirização e da expropriação financeira dos salários e da moradia popular.",
"LAZZARATO, Maurizio. Immaterial Labor. In: HARDT, Michael; VIRNO, Paolo (org.). *Radical Thought in Italy: A Potential Politics*. Minneapolis: University of Minnesota Press, 1996.",
"LEWIS, Sophie. *Abolish the Family: A Manifesto for Care and Liberation*. Londres: Verso, 2022.",
"LICHTHEIM, George. *Marxism: An Historical and Critical Study*. Londres: Routledge & Kegan Paul, 1961. Estudo histórico-crítico da formação do marxismo como doutrina e movimento, da Segunda Internacional ao século XX.",
"LIEBIG, Justus von. *Letters on Modern Agriculture*. Londres: Walton & Maberly, 1859.",
"LINEBAUGH, Peter; REDIKER, Marcus. *The Many-Headed Hydra: Sailors, Slaves, Commoners, and the Hidden History of the Revolutionary Atlantic*. Boston: Beacon Press, 2000.",
"LÊNIN, Vladimir Ilitch. *Chto delat? [Que fazer?]*. Stuttgart: J. H. W. Dietz, 1902. Formulação da teoria do partido de vanguarda e da consciência socialista introduzida no movimento operário pela organização revolucionária.",
"LÊNIN, Vladimir Ilitch. *Gosudarstvo i revoliutsiia [O Estado e a revolução]*. Petrogrado: Zhizn i Znanie, 1918. Obra escrita em 1917 que retomou os textos de Marx sobre a Comuna de Paris para defender a destruição do aparelho estatal burguês.",
"LÊNIN, Vladimir Ilitch. *Imperializm, kak vysshaia stadiia kapitalizma [O imperialismo, fase superior do capitalismo]*. Petrogrado: Zhizn i Znanie, 1917. Obra escrita em 1916 que definiu o imperialismo como fase monopolista do capitalismo e explicou a guerra mundial e a possibilidade de revoluções na periferia.",
"LUKÁCS, Georg. *Geschichte und Klassenbewusstsein: Studien über marxistische Dialektik*. Berlim: Malik, 1923. Coletânea fundadora do marxismo ocidental, com o ensaio sobre a reificação e a consciência do proletariado a partir do fetichismo da mercadoria.",
"LUXEMBURGO, Rosa. *Die Akkumulation des Kapitals*. Berlim: Vorwärts, 1913. Teoria da acumulação capitalista dependente de mercados e meios não capitalistas, com o colonialismo no centro da expansão do sistema.",
"LUXEMBURGO, Rosa. *Die Krise der Sozialdemokratie*. Zurique: Unionsdruckerei, 1916. Panfleto de Junius, escrito na prisão, com a denúncia da capitulação da social-democracia diante da guerra mundial.",
"LUXEMBURGO, Rosa. *Massenstreik, Partei und Gewerkschaften*. Hamburgo: Erdmann Dubber, 1906. Teoria da greve de massas a partir da Revolução Russa de 1905, com a articulação entre espontaneidade das massas e direção partidária.",
"LUXEMBURGO, Rosa. *Sozialreform oder Revolution?*. Leipzig: Leipziger Volkszeitung, 1899. Resposta ao revisionismo de Bernstein, com a defesa da conquista do poder político como condição da transformação socialista.",
"LÖWITH, Karl. *From Hegel to Nietzsche: The Revolution in Nineteenth-Century Thought*. Nova York: Anchor Books, 1964.",
"MALM, Andreas. *Fossil Capital: The Rise of Steam Power and the Roots of Global Warming*. Londres: Verso, 2016.",
"MARCUSE, Herbert. *Eros and Civilization: A Philosophical Inquiry into Freud*. Boston: Beacon Press, 1955. Combinação de Marx e Freud, com a distinção entre repressão necessária e mais-repressão imposta pela dominação histórica.",
"MARCUSE, Herbert. *One-Dimensional Man: Studies in the Ideology of Advanced Industrial Society*. Boston: Beacon Press, 1964. Teoria da sociedade industrial avançada, da integração da oposição pelo consumo e da consciência unidimensional.",
"MARX, Karl. *A Contribution to the Critique of Political Economy*. Nova York: International Publishers, 1970. (Obra originalmente publicada em 1859.)",
"MARX, Karl. A guerra civil na França. 1871.",
"MARX, Karl. *Capital: A Critique of Political Economy*. Vol. 1. Harmondsworth: Penguin Books, 1990. (Obra originalmente publicada em 1867.)",
"MARX, Karl. Carta a Vera Zasulich. Londres, 8 de março de 1881, publicada na Rússia em 1924. Resposta sobre a comuna rural russa, com a recusa de transformar a análise da Europa ocidental em esquema histórico universal.",
"MARX, Karl. Contribuição à crítica da economia política. 1859.",
"MARX, Karl. Crítica do Programa de Gotha. Texto elaborado em 1875 e publicado posteriormente.",
"MARX, Karl. *Das Kapital: Kritik der politischen Ökonomie*. Livro I. Hamburgo: Otto Meissner, 1867. Análise do processo de produção do capital, da mercadoria, do valor, da mais-valia, da acumulação e do fetichismo da mercadoria.",
"MARX, Karl; ENGELS, Friedrich. A ideologia alemã. Manuscritos elaborados entre 1845 e 1846.",
"MARX, Karl; ENGELS, Friedrich. *Ireland and the Irish Question*. Moscou: Progress Publishers, 1971.",
"MARX, Karl; ENGELS, Friedrich. *Manifest der Kommunistischen Partei [Manifesto do Partido Comunista]*. Londres: Bildungs-Gesellschaft für Arbeiter, 1848. Panfleto programático da Liga dos Comunistas, com a interpretação da história como luta de classes e o elogio paradoxal da burguesia revolucionária.",
"MARX, Karl; ENGELS, Friedrich. Manifesto do Partido Comunista. 1848.",
"MARX, Karl; ENGELS, Friedrich. *On Colonialism: Articles from the New York Tribune and Other Writings*. Moscou: Foreign Languages Publishing House, 1960.",
"MARX, Karl; ENGELS, Friedrich. *The Communist Manifesto*. Londres: Penguin Books, 2002. (Obra originalmente publicada em 1848.)",
"MARX, Karl. *Grundrisse der Kritik der politischen Ökonomie [Fundamentos da crítica da economia política]*. Manuscritos de 1857-1858, publicados integralmente em Moscou em 1939-1941. Laboratório de elaboração das categorias de *O Capital*, incluindo o fragmento sobre as máquinas.",
"MARX, Karl. *Grundrisse: Foundations of the Critique of Political Economy (Rough Draft)*. Harmondsworth: Penguin Books, 1973. (Manuscritos de 1857–1858.)",
"MARX, Karl. Instructions for the Delegates of the Provisional General Council. Documento do Conselho Geral da Associação Internacional dos Trabalhadores, Londres, 1866. Instruções redigidas por Marx para o congresso de Genebra, com a pauta da jornada de oito horas, do trabalho feminino e infantil e dos sindicatos.",
"MARX, Karl. *Ökonomisch-philosophische Manuskripte [Manuscritos econômico-filosóficos]*. Manuscritos de 1844, publicados pela primeira vez em 1932. Cadernos parisienses sobre alienação do trabalho, propriedade privada e comunismo, base das leituras humanistas de Marx.",
"MARX, Karl. Letter to Vera Zasulich, 8 March 1881, with drafts. In: SHANIN, Teodor (org.). *Late Marx and the Russian Road: Marx and \"the Peripheries of Capitalism\"*. Nova York: Monthly Review Press, 1983.",
"MARX, Karl. Manuscritos econômico-filosóficos de 1844. Publicação póstuma.",
"MARX, Karl. O Capital: crítica da economia política. Livro I. 1867.",
"MARX, Karl. O 18 de Brumário de Luís Bonaparte. 1852.",
"MARX, Karl. *The Civil War in France [A guerra civil na França]*. Londres: Edward Truelove, 1871. Manifesto da Internacional sobre a Comuna de Paris como forma política da emancipação do trabalho.",
"MARX, Karl. *The Civil War in France*. Nova York: International Publishers, 1966. (Obra originalmente publicada em 1871.)",
"MARX, Karl. *The Eighteenth Brumaire of Louis Bonaparte*. Nova York: International Publishers, 1963. (Obra originalmente publicada em 1852.)",
"MCLAELLAN, David. Karl Marx: His Life and Thought. Londres: Macmillan, 1973.",
"MCLELLAN, David. *Karl Marx: His Life and Thought*. Londres: Macmillan, 1973.",
"MCLELLAN, David. *Karl Marx: His Life and Thought*. Londres: Macmillan, 1973. Biografia intelectual de referência, com reconstrução das mutações entre escritos de juventude, colaboração com Engels e crítica madura da economia política.",
"MILANOVIC, Branko. *Global Inequality: A New Approach for the Age of Globalization*. Cambridge, MA: Harvard University Press, 2016. Análise da desigualdade global que combina distribuição dentro dos países e entre países, com dados de pesquisas domiciliares harmonizadas.",
"MINGAY, G. E. *Parliamentary Enclosure in England: An Introduction to Its Causes, Incidence and Impact, 1750–1850*. Londres: Longman, 1997.",
"MOMMSEN, Wolfgang J. *Theories of Imperialism*. Londres: Weidenfeld & Nicolson, 1980. Reconstrução historiográfica das teorias do imperialismo, com ênfase nos fatores estratégicos e políticos da expansão europeia.",
"MOORE, Jason W. *Capitalism in the Web of Life: Ecology and the Accumulation of Capital*. Londres: Verso, 2015.",
"MORTON, Adam David. *Unravelling Gramsci: Hegemony and Passive Revolution in the Global Political Economy*. Londres: Pluto Press, 2007. Aplicação crítica das categorias gramscianas de hegemonia e revolução passiva à economia política global.",
"MUSTO, Marcello (org.). *Karl Marx's Grundrisse: Foundations of the Critique of Political Economy 150 Years Later*. Londres: Routledge, 2008.",
"MUSTO, Marcello (org.). *Workers Unite! The International 150 Years Later*. Nova York: Bloomsbury Academic, 2014.",
"MUSTO, Marcello. *The Last Years of Karl Marx, 1881–1883: An Intellectual Biography*. Stanford: Stanford University Press, 2020.",
"MUSTO, Marcello. *The Last Years of Karl Marx: An Intellectual Biography*. Stanford: Stanford University Press, 2020. Estudo dos últimos anos de Marx, de seus cadernos de etnologia e história e da carta a Vera Zasulich.",
"NAOROJI, Dadabhai. *Poverty and Un-British Rule in India*. Londres: Swan Sonnenschein, 1901.",
"NEESON, J. M. *Commoners: Common Right, Enclosure and Social Change in England, 1700–1820*. Cambridge: Cambridge University Press, 1993.",
"NEGRI, Antonio. *Marx Beyond Marx: Lessons on the Grundrisse*. Nova York: Autonomedia, 1991.",
"NIMTZ, August H. *Marx and Engels: Their Contribution to the Democratic Breakthrough*. Albany: State University of New York Press, 2000.",
"OAKLEY, Allen. *The Making of Marx's Critical Theory: A Bibliographical Analysis*. Londres: Routledge & Kegan Paul, 1983.",
"O'CONNOR, James. *Natural Causes: Essays in Ecological Marxism*. Nova York: Guilford Press, 1998.",
"OLLMAN, Bertell. *Alienation: Marx's Conception of Man in Capitalist Society*. 2. ed. Cambridge: Cambridge University Press, 1976.",
"ORGANIZAÇÃO MUNDIAL DO COMÉRCIO. *World Trade Report 2010: Trade in Natural Resources*. Genebra: Organização Mundial do Comércio, 2010. Relatório com as estatísticas oficiais da queda do comércio mundial de mercadorias durante a crise de 2008-2009.",
"PAINEL INTERGOVERNAMENTAL SOBRE MUDANÇAS CLIMÁTICAS. *Climate Change 2023: Synthesis Report*. Genebra: IPCC, 2023. Síntese do sexto relatório de avaliação, com as estimativas do aquecimento global observado, seus métodos e faixas de incerteza.",
"PATEL, Raj; MOORE, Jason W. *A History of the World in Seven Cheap Things*. Oakland: University of California Press, 2017. História do capitalismo moderno a partir de sete coisas baratas — natureza, dinheiro, trabalho, cuidado, alimentos, energia e vidas —, em chave de ecologia-mundo.",
"PERELMAN, Michael. *The Invention of Capitalism: Classical Political Economy and the Secret History of Primitive Accumulation*. Durham: Duke University Press, 2000.",
"PIKETTY, Thomas. *Le capital au XXIe siècle*. Paris: Seuil, 2013. Estudo da concentração de renda e riqueza a partir de séries fiscais de longo prazo, com a tese da tendência à concentração quando o retorno do capital supera o crescimento.",
"PINKARD, Terry. *Hegel: A Biography*. Cambridge: Cambridge University Press, 2000.",
"POSTONE, Moishe. *Time, Labor, and Social Domination: A Reinterpretation of Marx's Critical Theory*. Cambridge: Cambridge University Press, 1993.",
"PRASHAD, Vijay. *The Darker Nations: A People's History of the Third World*. Nova York: The New Press, 2007.",
"REES, John. *The Algebra of Revolution: The Dialectic and the Classical Marxist Tradition*. Londres: Routledge, 1998.",
"ROBINSON, Cedric J. *Black Marxism: The Making of the Black Radical Tradition*. Chapel Hill: University of North Carolina Press, 1983. Crítica do eurocentrismo marxista e formulação do capitalismo racial a partir da escravidão e do colonialismo.",
"ROEMER, John E. *A General Theory of Exploitation and Class*. Cambridge, MA: Harvard University Press, 1982. Modelos formais de exploração a partir da distribuição desigual dos ativos produtivos, sem recurso à teoria do valor-trabalho.",
"ROSDOLSKY, Roman. *The Making of Marx's Capital*. Londres: Pluto Press, 1977.",
"ROSS, Kristin. *Communal Luxury: The Political Imaginary of the Paris Commune*. Londres: Verso, 2015.",
"RUBIN, Isaak Illich. *Essays on Marx's Theory of Value*. Detroit: Black & Red, 1972.",
"SAID, Edward W. *Orientalism*. Nova York: Pantheon Books, 1978.",
"SAITO, Kohei. *Karl Marx's Ecosocialism: Capital, Nature, and the Unfinished Critique of Political Economy*. Nova York: Monthly Review Press, 2017.",
"SAITO, Kohei. *Marx in the Anthropocene: Towards the Idea of Degrowth Communism*. Cambridge: Cambridge University Press, 2023.",
"SASSOON, Donald. *One Hundred Years of Socialism: The West European Left in the Twentieth Century*. Londres: I. B. Tauris, 1996.",
"SCHMIDT, Alfred. *The Concept of Nature in Marx*. Londres: New Left Books, 1971.",
"SCHORSKE, Carl E. *German Social Democracy, 1905-1917: The Development of the Great Schism*. Cambridge, MA: Harvard University Press, 1955. Estudo clássico da social-democracia alemã, de suas tensões internas à cisão consumada durante a Primeira Guerra Mundial.",
"SHAIKH, Anwar. *Capitalism: Competition, Conflict, Crises*. Nova York: Oxford University Press, 2016.",
"SHANIN, Teodor (org.). *Late Marx and the Russian Road: Marx and \"the Peripheries of Capitalism\"*. Nova York: Monthly Review Press, 1983.",
"SLATER, Eamonn; MCDONOUGH, Terrence. Marx on Nineteenth-Century Colonial Ireland: Analysing the Relationship between Colonialism and Capitalism. *Irish Historical Studies*, Cambridge, v. 29, n. 113, 1994.",
"SMITH, Tony. The \"General Intellect\" in the *Grundrisse* and Beyond. *Historical Materialism*, Leiden, v. 21, n. 4, 2013.",
"STEDMAN JONES, Gareth. Karl Marx: Greatness and Illusion. Cambridge: Harvard University Press, 2016.",
"STEDMAN JONES, Gareth. *Karl Marx: Greatness and Illusion*. Cambridge, MA: Harvard University Press, 2016. Biografia que reconstrói Marx como intelectual do século XIX, distinguindo sua obra das ortodoxias posteriores.",
"STEENSON, Gary P. *Karl Kautsky, 1854-1938: Marxism in the Classical Years*. Pittsburgh: University of Pittsburgh Press, 1978. Biografia intelectual de Kautsky e de seu papel como sistematizador da ortodoxia da Segunda Internacional.",
"STEENSON, Gary P. *Not One Man! Not One Penny! German Social Democracy, 1863-1914*. Pittsburgh: University of Pittsburgh Press, 1981. História social e organizacional da social-democracia alemã, com dados de filiação, imprensa e eleições.",
"STREECK, Wolfgang. *Buying Time: The Delayed Crisis of Democratic Capitalism*. Londres: Verso, 2014. Análise da tensão entre acumulação capitalista e legitimação democrática, da dívida pública à política monetária não convencional.",
"3. Temas complementares para aprofundamento",
"THERBORN, Göran. *From Marxism to Post-Marxism*. Londres: Verso, 2008.",
"THOMAS, Peter D. *The Gramscian Moment: Philosophy, Hegemony and Marxism*. Leiden: Brill, 2009. Reconstrução sistemática das categorias gramscianas de hegemonia, bloco histórico e revolução passiva a partir da edição crítica dos cadernos.",
"THOMPSON, E. P. *The Making of the English Working Class*. Londres: Victor Gollancz, 1963.",
"THOMPSON, E. P. *The Poverty of Theory and Other Essays*. Londres: Merlin Press, 1978. Polêmica do historiador britânico contra o estruturalismo althusseriano, em defesa da agência, da experiência e da história.",
"TOMBS, Robert. *Paris, Bivouac of Revolutions: The Paris Commune 1871*. Harlow: Pearson Longman, 2012.",
"TOOZE, Adam. *Crashed: How a Decade of Financial Crises Changed the World*. Nova York: Viking, 2018. Reconstrução da crise financeira global como evento político, das falências bancárias às políticas de austeridade.",
"TURNER, Michael. *Enclosures in Britain, 1750–1830*. Londres: Macmillan, 1984.",
"VIRNO, Paolo. Notes on the \"General Intellect\". In: MAKDISI, Saree; CASARINO, Cesare; KARL, Rebecca E. (org.). *Marxism Beyond Marxism*. Nova York: Routledge, 1996.",
"VOGEL, Lise. *Marxism and the Oppression of Women: Toward a Unitary Theory*. New Brunswick: Rutgers University Press, 1983.",
"VOLLGRAF, Carl-Erich; JUNGNICKEL, Jürgen. \"Marx in Marx's Words\"? On Engels's Edition of the Main Manuscript of Book 3 of *Capital*. *International Journal of Political Economy*, Nova York, v. 32, n. 1, 2002.",
"WALICKI, Andrzej. *The Controversy over Capitalism: Studies in the Social Philosophy of the Russian Populists*. Oxford: Clarendon Press, 1969.",
"WALLERSTEIN, Immanuel. *The Modern World-System I: Capitalist Agriculture and the Origins of the European World-Economy in the Sixteenth Century*. Nova York: Academic Press, 1974. Formulação da análise dos sistemas-mundo, com a hierarquia entre centro, semiperiferia e periferia desde o século XVI.",
"WIGGERSHAUS, Rolf. *The Frankfurt School: Its History, Theories, and Political Significance*. Cambridge, MA: MIT Press, 1994. Reconstrução detalhada do Instituto de Pesquisa Social, de suas tensões internas e de sua significação política.",
"WILLIAMS, Eric. *Capitalism and Slavery*. Chapel Hill: University of North Carolina Press, 1944.",
"WOOD, Ellen Meiksins. *Democracy Against Capitalism: Renewing Historical Materialism*. Cambridge: Cambridge University Press, 1995.",
"WOOD, Ellen Meiksins. *The Origin of Capitalism: A Longer View*. Londres: Verso, 2002.",
"WRIGHT, Erik Olin. *Classes*. Londres: Verso, 1985. Tipologia das classes sociais com posições contraditórias, desenvolvida com pesquisas empíricas comparativas em vários países.",
"ZETKIN, Clara. *Selected Writings*. Nova York: International Publishers, 1984."]
  },
  104: {
    title: "CITAÇÕES HISTÓRICAS E INTELECTUAIS — Socialismo utópico e anarquismo (1800–1880)",
    citations: [
      {
        number: 1,
        author: "Pierre-Joseph Proudhon",
        category: "Ensaio Filosófico, Jurídico e Político (1840)",
        quoteText: "A propriedade é um roubo.",
        source: "PROUDHON, Pierre-Joseph. Qu'est-ce que la propriété? Ou recherches sur le principe du droit et du gouvernement. Paris: J.-F. Brocard, 1840.",
        analise: "Contexto: formulação provocativa utilizada na crítica de Proudhon à propriedade como poder de apropriação e exploração. Interpretação: a frase não deve ser separada da discussão do autor sobre posse, propriedade, trabalho e justiça econômica."
      },
      {
        number: 2,
        author: "Charles Fourier",
        category: "Tratado Filosófico e Social (1808)",
        quoteText: "A organização social deveria permitir que as paixões humanas fossem integradas à cooperação, em vez de serem simplesmente reprimidas pelas instituições existentes.",
        source: "FOURIER, Charles. Théorie des quatre mouvements et des destinées générales. Leipzig, 1808.",
        analise: "Contexto: Fourier desenvolveu uma crítica à sociedade comercial e propôs comunidades organizadas em torno da atração passional."
      },
      {
        number: 3,
        author: "Henri de Saint-Simon",
        category: "Ensaio Político, Moral e Religioso (1825)",
        quoteText: "A organização social deveria estar orientada à melhoria das condições de vida das classes mais pobres.",
        source: "SAINT-SIMON, Henri de. Nouveau Christianisme. Paris, 1825.",
        analise: "Contexto: Saint-Simon relacionou a reforma social à fraternidade e à responsabilidade moral."
      },
      {
        number: 4,
        author: "Mikhail Bakunin",
        category: "Tratado Político e Crítica do Estado (1873)",
        quoteText: "A concentração do poder político em uma minoria que governa em nome dos trabalhadores pode produzir uma nova forma de dominação.",
        source: "BAKUNIN, Mikhail. Gosudarstvennost' i anarkhiia. 1873.",
        analise: "Contexto: crítica à centralização política e à possibilidade de uma nova elite dirigente após a revolução. Observação: a formulação acima é uma síntese do argumento, não uma citação literal."
      },
      {
        number: 5,
        author: "Friedrich Engels",
        category: "Ensaio Teórico e Histórico (1880)",
        quoteText: "Engels procurou distinguir os projetos dos primeiros socialistas de uma interpretação do socialismo baseada na análise histórica das relações de produção e das contradições de classe.",
        source: "ENGELS, Friedrich. Socialisme utopique et socialisme scientifique. Paris, 1880.",
        analise: "Contexto: a obra foi organizada a partir de capítulos do Anti-Dühring e publicada originalmente em francês em 1880."
      },
      {
        number: 6,
        author: "Karl Marx e Friedrich Engels",
        category: "Manifesto Político e Histórico (1848)",
        quoteText: "A história das sociedades humanas deve ser investigada considerando os conflitos sociais e as relações entre classes.",
        source: "MARX, Karl; ENGELS, Friedrich. Manifesto of the Communist Party. London, 1848.",
        analise: "Contexto: o manifesto apresenta uma interpretação histórica da sociedade capitalista e do desenvolvimento do movimento operário."
      },
      {
        number: 7,
        author: "William Godwin",
        category: "Tratado de Filosofia Política (1793)",
        quoteText: "A autoridade política e as instituições coercitivas deveriam ser submetidas à crítica racional.",
        source: "GODWIN, William. An Enquiry Concerning Political Justice. London, 1793.",
        analise: "Contexto: Godwin é considerado um importante precursor do pensamento anarquista moderno."
      }
    ],
    syntheses: [
      {
        number: 1,
        authorOrSchool: "1. Cooperação vs. Competição",
        synthesisText: "A cooperação pode substituir a competição como princípio predominante de organização econômica?",
        supportingReference: "Reflexão para estudo — projetos associativos e cooperativistas do século XIX."
      },
      {
        number: 2,
        authorOrSchool: "2. Propriedade Privada e Igualdade",
        synthesisText: "A propriedade privada dos meios de produção é compatível com a igualdade social?",
        supportingReference: "Reflexão para estudo — crítica à apropriação e exploração econômica."
      },
      {
        number: 3,
        authorOrSchool: "3. Centralização Estatal e Emancipação",
        synthesisText: "A centralização estatal pode produzir emancipação?",
        supportingReference: "Reflexão para estudo — debate sobre autoridade política e poder concentrado."
      },
      {
        number: 4,
        authorOrSchool: "4. Prevenção de Novas Elites Políticas",
        synthesisText: "Como impedir que uma revolução produza uma nova elite política?",
        supportingReference: "Reflexão para estudo — alertas libertários sobre a burocratização revolucionária."
      },
      {
        number: 5,
        authorOrSchool: "5. Liberdade e Condições Materiais",
        synthesisText: "A liberdade individual depende de condições materiais de existência?",
        supportingReference: "Reflexão para estudo — articulação entre autonomia individual e recursos sociais."
      },
      {
        number: 6,
        authorOrSchool: "6. Federalismo e Autonomia",
        synthesisText: "O federalismo pode conciliar autonomia local e coordenação coletiva?",
        supportingReference: "Reflexão para estudo — pacto federativo, mutualismo e descentralização."
      },
      {
        number: 7,
        authorOrSchool: "7. Organização do Trabalho",
        synthesisText: "O trabalho deve ser organizado pela necessidade econômica ou pela realização humana?",
        supportingReference: "Reflexão para estudo — emancipação do trabalho e inclinações passionais."
      },
      {
        number: 8,
        authorOrSchool: "8. Ordem sem Estado",
        synthesisText: "Qual é a diferença entre uma sociedade sem Estado e uma sociedade sem organização?",
        supportingReference: "Reflexão para estudo — auto-organização libertária versus anomia."
      }
    ],
    methodologicalNote: "NOTA DE RIGOR ACADÊMICO: Para utilização em trabalhos acadêmicos, as citações diretas devem ser conferidas na edição efetivamente consultada. As sínteses conceituais desta aba não devem ser colocadas entre aspas nem atribuídas literalmente aos autores. A distinção entre citação direta, paráfrase e interpretação é indispensável para a integridade acadêmica.",
    consolidatedReferences: [
      "BAKUNIN, Mikhail. Gosudarstvennost' i anarkhiia. 1873.",
      "ENGELS, Friedrich. Socialisme utopique et socialisme scientifique. Paris, 1880.",
      "FOURIER, Charles. Théorie des quatre mouvements et des destinées générales. Leipzig, 1808.",
      "GODWIN, William. An Enquiry Concerning Political Justice. London, 1793.",
      "MARX, Karl; ENGELS, Friedrich. Manifesto of the Communist Party. London, 1848.",
      "PROUDHON, Pierre-Joseph. Qu'est-ce que la propriedade? Ou recherches sur le principe du droit et du gouvernement. Paris: J.-F. Brocard, 1840.",
      "SAINT-SIMON, Henri de. Nouveau Christianisme. Paris, 1825.",
      {
              "number": 101,
              "author": "GODWIN, William. An Enquiry Concerning Political Justice and Its Influence on General Virtue and Happiness. London: G. G. J. and J. Robinson, 1793.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Escrito sob impacto da Revolução Francesa, o *Enquiry* sustenta que governo, punição e propriedade acumulada corrompem o juízo moral e deveriam ceder, gradualmente, à razão, à sinceridade e a pequenas comunidades autônomas. O debate historiográfico o trata como antecedente do anarquismo filosófico, não como anarquismo socialista já formado: falta-lhe a crítica madura ao capital e ao movimento operário. Ainda assim, sua defesa da igualdade material e da educação o liga a Owen e aos radicais britânicos. Acessível no texto OCR do Internet Archive (link 18) e resumido criticamente pela Britannica ",
              "source": "GODWIN, William. An Enquiry Concerning Political Justice and Its Influence on General Virtue and Happiness. London: G. G. J. and J. Robinson, 1793.",
              "analise": "Escrito sob impacto da Revolução Francesa, o *Enquiry* sustenta que governo, punição e propriedade acumulada corrompem o juízo moral e deveriam ceder, gradualmente, à razão, à sinceridade e a pequenas comunidades autônomas. O debate historiográfico o trata como antecedente do anarquismo filosófico, não como anarquismo socialista já formado: falta-lhe a crítica madura ao capital e ao movimento operário. Ainda assim, sua defesa da igualdade material e da educação o liga a Owen e aos radicais britânicos. Acessível no texto OCR do Internet Archive (link 18) e resumido criticamente pela Britannica (link 45)."
      },
      {
              "number": 102,
              "author": "SAINT-SIMON, Henri de. Lettres d'un habitant de Genève à ses contemporains. [Genève/Paris: s.n.], 1803.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Primeiro texto importante de Saint-Simon, publicado anonimamente, propõe reorganizar a Europa em torno dos sábios e dos homens de gênio, marginalizando governos e academias tradicionais. O contexto é o pós-revolucionário e o início do Consulado napoleônico; o debate recai sobre quanto há de liberalismo, tecnocracia e já de socialismo nessa utopia dos produtores do conhecimento. Paul E. Martin estudou sua bibliografia rara e a carta ao Primeiro Cônsul. Acessível pelo estudo E-Periodica com DOI (link 5); o original consta dos fundos BnF/Gallica referidos nas buscas.",
              "source": "SAINT-SIMON, Henri de. Lettres d'un habitant de Genève à ses contemporains. [Genève/Paris: s.n.], 1803.",
              "analise": "Primeiro texto importante de Saint-Simon, publicado anonimamente, propõe reorganizar a Europa em torno dos sábios e dos homens de gênio, marginalizando governos e academias tradicionais. O contexto é o pós-revolucionário e o início do Consulado napoleônico; o debate recai sobre quanto há de liberalismo, tecnocracia e já de socialismo nessa utopia dos produtores do conhecimento. Paul E. Martin estudou sua bibliografia rara e a carta ao Primeiro Cônsul. Acessível pelo estudo E-Periodica com DOI (link 5); o original consta dos fundos BnF/Gallica referidos nas buscas."
      },
      {
              "number": 103,
              "author": "FOURIER, Charles. Théorie des quatre mouvements et des destinées générales. Leipzig [Lyon]: s.n., 1808.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Obra inaugural e anônima em que Fourier anuncia a atração passional como lei social análoga à gravitação, critica a “civilização” comercial e esboça a associação harmoniana. O debate opõe leituras que sublinham sua cosmologia especulativa às que, como Jonathan Beecher, recuperam a coerência de sua crítica ao trabalho repetitivo, ao casamento e à subordinação feminina. É fonte indispensável para não reduzir Fourier ao falanstério pitoresco. Acessível no fac-símile Wikisource/Internet Archive (link 6) e na edição eletrônica UQAM (link 7). Sua leitura exige atenção ao vocabulário próprio e às not",
              "source": "FOURIER, Charles. Théorie des quatre mouvements et des destinées générales. Leipzig [Lyon]: s.n., 1808.",
              "analise": "Obra inaugural e anônima em que Fourier anuncia a atração passional como lei social análoga à gravitação, critica a “civilização” comercial e esboça a associação harmoniana. O debate opõe leituras que sublinham sua cosmologia especulativa às que, como Jonathan Beecher, recuperam a coerência de sua crítica ao trabalho repetitivo, ao casamento e à subordinação feminina. É fonte indispensável para não reduzir Fourier ao falanstério pitoresco. Acessível no fac-símile Wikisource/Internet Archive (link 6) e na edição eletrônica UQAM (link 7). Sua leitura exige atenção ao vocabulário próprio e às notas satíricas contra economistas e filósofos oficiais da época."
      },
      {
              "number": 104,
              "author": "OWEN, Robert. A New View of Society; or, Essays on the Principle of the Formation of the Human Character. London: Cadell and Davies, 1813-1816.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Quatro ensaios nascidos da experiência de New Lanark, defendendo que o caráter é formado pelas circunstâncias e que educação, moradia e trabalho regulado podem produzir outra sociedade sem violência revolucionária. O debate contrapõe seu reformismo paternalista, dirigido a governantes e fabricantes, ao cooperativismo e sindicalismo que depois reivindicaram Owen. Engels o colocou entre os três grandes utópicos, mas sua prática industrial o distingue dos teóricos de gabinete. Acessível no Marxists Internet Archive (link 16) e no OCR da edição com introdução de Cole (link 17).",
              "source": "OWEN, Robert. A New View of Society; or, Essays on the Principle of the Formation of the Human Character. London: Cadell and Davies, 1813-1816.",
              "analise": "Quatro ensaios nascidos da experiência de New Lanark, defendendo que o caráter é formado pelas circunstâncias e que educação, moradia e trabalho regulado podem produzir outra sociedade sem violência revolucionária. O debate contrapõe seu reformismo paternalista, dirigido a governantes e fabricantes, ao cooperativismo e sindicalismo que depois reivindicaram Owen. Engels o colocou entre os três grandes utópicos, mas sua prática industrial o distingue dos teóricos de gabinete. Acessível no Marxists Internet Archive (link 16) e no OCR da edição com introdução de Cole (link 17)."
      },
      {
              "number": 105,
              "author": "SAINT-SIMON, Henri de. Du système industriel. Paris: Antoine-Augustin Renouard, 1821.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Cartas aos industriais em que a crise europeia é lida como passagem do sistema feudal-teológico ao industrial-científico. Produtores, cientistas e banqueiros deveriam substituir nobres e clero ociosos na direção social. O debate central é se essa administração racional emancipa ou instaura uma nova hierarquia de especialistas sem controle democrático, tensão que Jeremy Jennings destaca na historiografia recente. O texto também anuncia a melhoria da classe mais pobre como fim da reorganização. Acessível no OCR de fonte Gallica/BnF hospedado no Internet Archive (link 4).",
              "source": "SAINT-SIMON, Henri de. Du système industriel. Paris: Antoine-Augustin Renouard, 1821.",
              "analise": "Cartas aos industriais em que a crise europeia é lida como passagem do sistema feudal-teológico ao industrial-científico. Produtores, cientistas e banqueiros deveriam substituir nobres e clero ociosos na direção social. O debate central é se essa administração racional emancipa ou instaura uma nova hierarquia de especialistas sem controle democrático, tensão que Jeremy Jennings destaca na historiografia recente. O texto também anuncia a melhoria da classe mais pobre como fim da reorganização. Acessível no OCR de fonte Gallica/BnF hospedado no Internet Archive (link 4)."
      },
      {
              "number": 106,
              "author": "SAINT-SIMON, Henri de. Nouveau Christianisme: dialogues entre un conservateur et un novateur. Paris: Bossange Père; A. Sautelet, 1825.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Testamento político-religioso publicado meses antes da morte, redefine o cristianismo pelo princípio de que toda a sociedade deve trabalhar pela melhoria moral e física da classe mais pobre. O debate discute se há aqui socialismo cristão, religião da humanidade ou estratégia de legitimação moral da indústria; os discípulos saint-simonianos radicalizaram essa dimensão até formar quase uma igreja. É decisivo para corrigir a imagem de Saint-Simon como mero tecnocrata. Acessível nos exemplares Internet Archive (links 2 e 3) e no texto France Mémoire (link 1).",
              "source": "SAINT-SIMON, Henri de. Nouveau Christianisme: dialogues entre un conservateur et un novateur. Paris: Bossange Père; A. Sautelet, 1825.",
              "analise": "Testamento político-religioso publicado meses antes da morte, redefine o cristianismo pelo princípio de que toda a sociedade deve trabalhar pela melhoria moral e física da classe mais pobre. O debate discute se há aqui socialismo cristão, religião da humanidade ou estratégia de legitimação moral da indústria; os discípulos saint-simonianos radicalizaram essa dimensão até formar quase uma igreja. É decisivo para corrigir a imagem de Saint-Simon como mero tecnocrata. Acessível nos exemplares Internet Archive (links 2 e 3) e no texto France Mémoire (link 1)."
      },
      {
              "number": 107,
              "author": "FOURIER, Charles. Le Nouveau Monde industriel et sociétaire. Paris: Bossange Père; P. Mongie Aîné, 1829.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Síntese mais acessível do sistema fourierista: séries passionadas, trabalho atraente, falanstério de cerca de 1.620 pessoas e repartição entre trabalho, capital e talento. O contexto é a busca de um financiador para uma falange experimental capaz de converter o mundo pelo exemplo. O debate avalia a tensão entre igualdade, manutenção de diferenças de renda e liberdade afetiva, bem como o fracasso prático das colônias fourieristas. Acessível no OCR integral (link 12), no registro Stanford (link 13) e na coleção de Poitiers (link 9).",
              "source": "FOURIER, Charles. Le Nouveau Monde industriel et sociétaire. Paris: Bossange Père; P. Mongie Aîné, 1829.",
              "analise": "Síntese mais acessível do sistema fourierista: séries passionadas, trabalho atraente, falanstério de cerca de 1.620 pessoas e repartição entre trabalho, capital e talento. O contexto é a busca de um financiador para uma falange experimental capaz de converter o mundo pelo exemplo. O debate avalia a tensão entre igualdade, manutenção de diferenças de renda e liberdade afetiva, bem como o fracasso prático das colônias fourieristas. Acessível no OCR integral (link 12), no registro Stanford (link 13) e na coleção de Poitiers (link 9)."
      },
      {
              "number": 108,
              "author": "PROUDHON, Pierre-Joseph. Qu'est-ce que la propriété? Ou recherches sur le principe du droit et du gouvernement. Paris: J.-F. Brocard, 1840.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Memória que celebrizou “a propriedade é um roubo” e o primeiro uso positivo de “anarquista”. Proudhon distingue propriedade como direito de aumento — renda, juro e lucro sobre trabalho alheio — de posse pelo uso, que defende. O debate opõe leituras comunistas apressadas à interpretação mutualista, hoje dominante entre especialistas como Alex Prichard. O livro funda a crítica antiautoritária à exploração sem abolir toda apropriação individual. Acessível na tradução inglesa do Project Gutenberg (link 23). A obra também provocou processo judicial e consagrou Proudhon como interlocutor inevitável ",
              "source": "PROUDHON, Pierre-Joseph. Qu'est-ce que la propriété? Ou recherches sur le principe du droit et du gouvernement. Paris: J.-F. Brocard, 1840.",
              "analise": "Memória que celebrizou “a propriedade é um roubo” e o primeiro uso positivo de “anarquista”. Proudhon distingue propriedade como direito de aumento — renda, juro e lucro sobre trabalho alheio — de posse pelo uso, que defende. O debate opõe leituras comunistas apressadas à interpretação mutualista, hoje dominante entre especialistas como Alex Prichard. O livro funda a crítica antiautoritária à exploração sem abolir toda apropriação individual. Acessível na tradução inglesa do Project Gutenberg (link 23). A obra também provocou processo judicial e consagrou Proudhon como interlocutor inevitável dos socialistas franceses da década seguinte."
      },
      {
              "number": 109,
              "author": "BLANC, Louis. Organisation du travail. Paris: Pagnerre; Prévot, 1840.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Brochura de enorme circulação que propõe ateliers sociais financiados pelo Estado para vencer a concorrência usando a própria concorrência, rumo ao direito ao trabalho. Representa a via “política” e estatal do socialismo francês, em contraste com o mutualismo proudhoniano e com as comunidades utópicas. O debate historiográfico discute seu papel em 1848, quando os ateliers nacionais reais traíram o projeto e foram fechados, precipitando as Jornadas de Junho. Acessível no fac-símile de fonte Gallica/BnF (link 22) e contextualizado pelo artigo OpenEdition (link 20).",
              "source": "BLANC, Louis. Organisation du travail. Paris: Pagnerre; Prévot, 1840.",
              "analise": "Brochura de enorme circulação que propõe ateliers sociais financiados pelo Estado para vencer a concorrência usando a própria concorrência, rumo ao direito ao trabalho. Representa a via “política” e estatal do socialismo francês, em contraste com o mutualismo proudhoniano e com as comunidades utópicas. O debate historiográfico discute seu papel em 1848, quando os ateliers nacionais reais traíram o projeto e foram fechados, precipitando as Jornadas de Junho. Acessível no fac-símile de fonte Gallica/BnF (link 22) e contextualizado pelo artigo OpenEdition (link 20)."
      },
      {
              "number": 110,
              "author": "CABET, Étienne. Voyage en Icarie: roman philosophique et social. 2. ed. Paris: J. Mallet, 1842.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Romance utópico, primeiro publicado sob pseudônimo em 1840, que descreve uma república comunista igualitária, eleita e fortemente reguladora da vida social. Cabet foi dos primeiros a se dizer comunista e arrastou seguidores para colônias icarianas nos Estados Unidos. O debate contrapõe seu comunismo autoritário e moralizante ao federalismo libertário posterior, mostrando a pluralidade do socialismo inicial. A Britannica o inclui no socialismo utópico (link 44). Acessível pelo registro Open Library/Internet Archive (link 21). Sua recepção popular, em folhetos baratos e leituras coletivas, ajuda",
              "source": "CABET, Étienne. Voyage en Icarie: roman philosophique et social. 2. ed. Paris: J. Mallet, 1842.",
              "analise": "Romance utópico, primeiro publicado sob pseudônimo em 1840, que descreve uma república comunista igualitária, eleita e fortemente reguladora da vida social. Cabet foi dos primeiros a se dizer comunista e arrastou seguidores para colônias icarianas nos Estados Unidos. O debate contrapõe seu comunismo autoritário e moralizante ao federalismo libertário posterior, mostrando a pluralidade do socialismo inicial. A Britannica o inclui no socialismo utópico (link 44). Acessível pelo registro Open Library/Internet Archive (link 21). Sua recepção popular, em folhetos baratos e leituras coletivas, ajuda a explicar a força icariana fora dos círculos letrados."
      },
      {
              "number": 111,
              "author": "TRISTAN, Flora. Union ouvrière. Paris: Prévot; Rouanet, 1843.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Escrito após viagem de investigação e financiado por subscrição, propõe a união universal dos operários e operárias, palácios operários, direito ao trabalho e emancipação das mulheres, “proletárias do proletário”. Antecipa, cinco anos antes do *Manifesto*, a linguagem da união internacional dos trabalhadores, sem a teoria marxista das classes. O debate feminista e socialista a recolocou no centro dos primeiros socialismos, contra seu apagamento tradicional. Acessível no Internet Archive em domínio público (link 19) e estudada no artigo OpenEdition (link 20). O texto combina inquérito social, a",
              "source": "TRISTAN, Flora. Union ouvrière. Paris: Prévot; Rouanet, 1843.",
              "analise": "Escrito após viagem de investigação e financiado por subscrição, propõe a união universal dos operários e operárias, palácios operários, direito ao trabalho e emancipação das mulheres, “proletárias do proletário”. Antecipa, cinco anos antes do *Manifesto*, a linguagem da união internacional dos trabalhadores, sem a teoria marxista das classes. O debate feminista e socialista a recolocou no centro dos primeiros socialismos, contra seu apagamento tradicional. Acessível no Internet Archive em domínio público (link 19) e estudada no artigo OpenEdition (link 20). O texto combina inquérito social, autobiografia militante e programa institucional, combinação rara entre os primeiros socialismos europeus."
      },
      {
              "number": 112,
              "author": "PROUDHON, Pierre-Joseph. Système des contradictions économiques, ou Philosophie de la misère. Paris: Guillaumin, 1846.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Obra mais ambiciosa de Proudhon, que examina valor, concorrência, monopólio, crédito, máquinas e propriedade como antinomias a sintetizar, não simplesmente abolir. Dela nascem o mutualismo e o projeto de crédito gratuito/Banco do Povo. O debate é inseparável da réplica devastadora de Marx em 1847, que rompeu a aliança entre ambos e marcou a fronteira entre socialismo mutualista e comunismo marxista. Deve ser lida junto à resposta marxiana. Acessível indiretamente pela edição marxiana no Marxists Internet Archive (link 34) e pela literatura proudhoniana (link 27).",
              "source": "PROUDHON, Pierre-Joseph. Système des contradictions économiques, ou Philosophie de la misère. Paris: Guillaumin, 1846.",
              "analise": "Obra mais ambiciosa de Proudhon, que examina valor, concorrência, monopólio, crédito, máquinas e propriedade como antinomias a sintetizar, não simplesmente abolir. Dela nascem o mutualismo e o projeto de crédito gratuito/Banco do Povo. O debate é inseparável da réplica devastadora de Marx em 1847, que rompeu a aliança entre ambos e marcou a fronteira entre socialismo mutualista e comunismo marxista. Deve ser lida junto à resposta marxiana. Acessível indiretamente pela edição marxiana no Marxists Internet Archive (link 34) e pela literatura proudhoniana (link 27)."
      },
      {
              "number": 113,
              "author": "MARX, Karl. Misère de la philosophie: réponse à la Philosophie de la misère de M. Proudhon. Paris: A. Frank; Bruxelles: C. G. Vogt, 1847.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Primeira exposição pública do materialismo histórico contra a dialética especulativa proudhoniana: categorias econômicas são relações sociais históricas, e sindicatos e greves formam a classe trabalhadora. O debate avalia se Marx caricaturiza Proudhon ou acerta ao denunciar seu idealismo e sua economia do valor constituído. O livro selou a ruptura teórica que reapareceria na Primeira Internacional. Acessível no Marxists Internet Archive (link 34), com prefácios posteriores de Engels. Marx também reconhece, nesse percurso, o papel histórico das coalizões operárias proibidas e perseguidas na Fra",
              "source": "MARX, Karl. Misère de la philosophie: réponse à la Philosophie de la misère de M. Proudhon. Paris: A. Frank; Bruxelles: C. G. Vogt, 1847.",
              "analise": "Primeira exposição pública do materialismo histórico contra a dialética especulativa proudhoniana: categorias econômicas são relações sociais históricas, e sindicatos e greves formam a classe trabalhadora. O debate avalia se Marx caricaturiza Proudhon ou acerta ao denunciar seu idealismo e sua economia do valor constituído. O livro selou a ruptura teórica que reapareceria na Primeira Internacional. Acessível no Marxists Internet Archive (link 34), com prefácios posteriores de Engels. Marx também reconhece, nesse percurso, o papel histórico das coalizões operárias proibidas e perseguidas na França da época."
      },
      {
              "number": 114,
              "author": "MARX, Karl; ENGELS, Friedrich. Manifest der Kommunistischen Partei. London: Bildungs-Gesellschaft für Arbeiter, 1848.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Programa da Liga dos Comunistas que classifica a literatura socialista anterior — feudal, pequeno-burguesa, alemã, conservadora e crítico-utópica — e opõe-lhe o comunismo como movimento real da classe trabalhadora. O debate historiográfico sublinha que já aqui Marx e Engels reconhecem méritos críticos de Saint-Simon, Fourier e Owen, ao mesmo tempo em que os declaram sem base de classe. É a matriz da posterior oposição utópico/científico. Acessível no Project Gutenberg (link 33). A edição alemã de 1872 e as traduções posteriores transformaram um panfleto conjuntural em clássico mundial do movim",
              "source": "MARX, Karl; ENGELS, Friedrich. Manifest der Kommunistischen Partei. London: Bildungs-Gesellschaft für Arbeiter, 1848.",
              "analise": "Programa da Liga dos Comunistas que classifica a literatura socialista anterior — feudal, pequeno-burguesa, alemã, conservadora e crítico-utópica — e opõe-lhe o comunismo como movimento real da classe trabalhadora. O debate historiográfico sublinha que já aqui Marx e Engels reconhecem méritos críticos de Saint-Simon, Fourier e Owen, ao mesmo tempo em que os declaram sem base de classe. É a matriz da posterior oposição utópico/científico. Acessível no Project Gutenberg (link 33). A edição alemã de 1872 e as traduções posteriores transformaram um panfleto conjuntural em clássico mundial do movimento operário."
      },
      {
              "number": 115,
              "author": "PROUDHON, Pierre-Joseph. Idée générale de la Révolution au XIXe siècle. Paris: Garnier Frères, 1851.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Escrito na prisão após 1848, é o manifesto construtivo do anarquismo proudhoniano: dissolução do governo no organismo econômico, contratos em lugar de leis, associações operárias, liquidação social e o célebre epílogo contra ser governado. Bakunin o tinha entre seus livros favoritos. O debate discute sua atualidade autogestionária e seus limites, inclusive posições regressivas sobre mulheres. Acessível no texto Wikisource (link 25) e na introdução de Robert Graham (link 26). Sua fórmula de que ser governado é ser vigiado, taxado e comandado resume a crítica libertária ao Estado moderno.",
              "source": "PROUDHON, Pierre-Joseph. Idée générale de la Révolution au XIXe siècle. Paris: Garnier Frères, 1851.",
              "analise": "Escrito na prisão após 1848, é o manifesto construtivo do anarquismo proudhoniano: dissolução do governo no organismo econômico, contratos em lugar de leis, associações operárias, liquidação social e o célebre epílogo contra ser governado. Bakunin o tinha entre seus livros favoritos. O debate discute sua atualidade autogestionária e seus limites, inclusive posições regressivas sobre mulheres. Acessível no texto Wikisource (link 25) e na introdução de Robert Graham (link 26). Sua fórmula de que ser governado é ser vigiado, taxado e comandado resume a crítica libertária ao Estado moderno."
      },
      {
              "number": 116,
              "author": "PROUDHON, Pierre-Joseph. Du principe fédératif et de la nécessité de reconstituer le parti de la révolution. Paris: E. Dentu, 1863.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Tratado tardio que opõe autoridade e liberdade e propõe federações de comunas, cantões e associações ligadas por pactos sinalagmáticos, reservando aos contratantes mais direitos do que cedem. Nasce da polêmica sobre a unidade italiana e contra o Estado centralizado, inclusive democrático. O debate o lê como fundamento do federalismo libertário e, ao mesmo tempo, como obra de um Proudhon mais complexo sobre propriedade e ordem. Acessível no texto integral Wikisource (link 24). O livro influenciou federalistas, regionalistas e anarquistas, embora nem todos aceitassem suas posições sobre nacional",
              "source": "PROUDHON, Pierre-Joseph. Du principe fédératif et de la nécessité de reconstituer le parti de la révolution. Paris: E. Dentu, 1863.",
              "analise": "Tratado tardio que opõe autoridade e liberdade e propõe federações de comunas, cantões e associações ligadas por pactos sinalagmáticos, reservando aos contratantes mais direitos do que cedem. Nasce da polêmica sobre a unidade italiana e contra o Estado centralizado, inclusive democrático. O debate o lê como fundamento do federalismo libertário e, ao mesmo tempo, como obra de um Proudhon mais complexo sobre propriedade e ordem. Acessível no texto integral Wikisource (link 24). O livro influenciou federalistas, regionalistas e anarquistas, embora nem todos aceitassem suas posições sobre nacionalidades e religião."
      },
      {
              "number": 117,
              "author": "BAKUNIN, Mikhail. Catecismo revolucionário. [Itália: Fraternidade Internacional], 1866.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Programa da sociedade secreta fundada por Bakunin, com negação de Deus, liberdade como direito absoluto, igualdade econômica, abolição do Estado centralizado e federação de comunas e províncias autônomas. O debate historiográfico discute o paradoxo de uma organização secreta e disciplinada para produzir uma sociedade sem autoridade, ponto que Marx exploraria em Haia. É documento-chave da passagem do federalismo proudhoniano ao anarquismo coletivista revolucionário. Acessível na Anarchist Library (link 30) e nos Anarchy Archives de Pitzer (link 31). A autenticidade e a circulação manuscrita do ",
              "source": "BAKUNIN, Mikhail. Catecismo revolucionário. [Itália: Fraternidade Internacional], 1866.",
              "analise": "Programa da sociedade secreta fundada por Bakunin, com negação de Deus, liberdade como direito absoluto, igualdade econômica, abolição do Estado centralizado e federação de comunas e províncias autônomas. O debate historiográfico discute o paradoxo de uma organização secreta e disciplinada para produzir uma sociedade sem autoridade, ponto que Marx exploraria em Haia. É documento-chave da passagem do federalismo proudhoniano ao anarquismo coletivista revolucionário. Acessível na Anarchist Library (link 30) e nos Anarchy Archives de Pitzer (link 31). A autenticidade e a circulação manuscrita do texto foram reconstruídas por historiadores a partir de arquivos policiais e correspondências."
      },
      {
              "number": 118,
              "author": "BAKUNIN, Mikhail. Federalismo, socialismo e antiteologismo. Genebra: Liga da Paz e da Liberdade, 1867.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Proposta fundamentada ao congresso de Genebra que defende Estados Unidos da Europa por livre federação, socialismo baseado na liberdade e rejeição de toda teologia como abdicação da razão. Bakunin critica os socialistas autoritários anteriores a 1848 — inclusive saint-simonianos e fourieristas regulamentadores — excetuando Proudhon. O debate situa aqui a ruptura com o republicanismo burguês e a entrada na Primeira Internacional. Acessível na tradução inglesa completa (link 32). O fracasso da Liga empurrou Bakunin para a Internacional, onde sua fração disputaria a direção do movimento operário ",
              "source": "BAKUNIN, Mikhail. Federalismo, socialismo e antiteologismo. Genebra: Liga da Paz e da Liberdade, 1867.",
              "analise": "Proposta fundamentada ao congresso de Genebra que defende Estados Unidos da Europa por livre federação, socialismo baseado na liberdade e rejeição de toda teologia como abdicação da razão. Bakunin critica os socialistas autoritários anteriores a 1848 — inclusive saint-simonianos e fourieristas regulamentadores — excetuando Proudhon. O debate situa aqui a ruptura com o republicanismo burguês e a entrada na Primeira Internacional. Acessível na tradução inglesa completa (link 32). O fracasso da Liga empurrou Bakunin para a Internacional, onde sua fração disputaria a direção do movimento operário europeu."
      },
      {
              "number": 119,
              "author": "COMUNA DE PARIS. Decreto de separação da Igreja e do Estado. Paris, 3 abr. 1871.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Decreto que separa Igreja e Estado, suprime o orçamento dos cultos e nacionaliza bens das congregações, em nome da liberdade de consciência. Mostra a Comuna como governo revolucionário que legisla sobre religião, educação e propriedade eclesiástica, não apenas como insurreição espontânea. O debate opõe leituras marxistas, anarquistas e republicanas sobre seu caráter: ditadura do proletariado, federação de comunas ou república social. Acessível traduzido no Marxists Internet Archive (link 38) e no índice de documentos (link 40). Medidas semelhantes sobre ensino laico e gratuito mostram o alcanc",
              "source": "COMUNA DE PARIS. Decreto de separação da Igreja e do Estado. Paris, 3 abr. 1871.",
              "analise": "Decreto que separa Igreja e Estado, suprime o orçamento dos cultos e nacionaliza bens das congregações, em nome da liberdade de consciência. Mostra a Comuna como governo revolucionário que legisla sobre religião, educação e propriedade eclesiástica, não apenas como insurreição espontânea. O debate opõe leituras marxistas, anarquistas e republicanas sobre seu caráter: ditadura do proletariado, federação de comunas ou república social. Acessível traduzido no Marxists Internet Archive (link 38) e no índice de documentos (link 40). Medidas semelhantes sobre ensino laico e gratuito mostram o alcance republicano e social do programa communard de 1871."
      },
      {
              "number": 120,
              "author": "COMUNA DE PARIS. Decreto sobre convocação das câmaras sindicais operárias. Paris, 16 abr. 1871.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Publicado no *Journal officiel* de 17 de abril, convoca câmaras sindicais para inventariar oficinas abandonadas pelos patrões e preparar sua reabertura por associações cooperativas dos próprios operários, com arbitragem sobre indenização. É a medida econômica mais citada para ligar Comuna, autogestão e tradição proudhoniana presente entre communards. O debate pondera seu alcance real, limitado pela guerra civil e pelo curto tempo da Comuna. Acessível na tradução integral (link 39). O decreto previa ainda estatutos cooperativos e crédito, ligando a medida às tradições mutualista e associativa f",
              "source": "COMUNA DE PARIS. Decreto sobre convocação das câmaras sindicais operárias. Paris, 16 abr. 1871.",
              "analise": "Publicado no *Journal officiel* de 17 de abril, convoca câmaras sindicais para inventariar oficinas abandonadas pelos patrões e preparar sua reabertura por associações cooperativas dos próprios operários, com arbitragem sobre indenização. É a medida econômica mais citada para ligar Comuna, autogestão e tradição proudhoniana presente entre communards. O debate pondera seu alcance real, limitado pela guerra civil e pelo curto tempo da Comuna. Acessível na tradução integral (link 39). O decreto previa ainda estatutos cooperativos e crédito, ligando a medida às tradições mutualista e associativa francesas anteriores."
      },
      {
              "number": 121,
              "author": "MARX, Karl. The Civil War in France: Address of the General Council of the International Working-Men's Association. London: [s.n.], 1871.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Endereço redigido durante e logo após a Semana Sangrenta, interpreta a Comuna como forma política enfim descoberta da emancipação do trabalho: conselheiros revogáveis, salário operário, milícia popular e federação de comunas. O debate discute quanto Marx aproximou a Comuna de sua teoria e quanto aprendeu com uma experiência marcada também por proudhonianos e blanquistas. Engels o reeditou em 1891 como modelo de ditadura do proletariado. Acessível no Marxists Internet Archive (links 35 e 36). As notas manuscritas de Marx sobre a Comuna, publicadas depois, revelam hesitações e correções importan",
              "source": "MARX, Karl. The Civil War in France: Address of the General Council of the International Working-Men's Association. London: [s.n.], 1871.",
              "analise": "Endereço redigido durante e logo após a Semana Sangrenta, interpreta a Comuna como forma política enfim descoberta da emancipação do trabalho: conselheiros revogáveis, salário operário, milícia popular e federação de comunas. O debate discute quanto Marx aproximou a Comuna de sua teoria e quanto aprendeu com uma experiência marcada também por proudhonianos e blanquistas. Engels o reeditou em 1891 como modelo de ditadura do proletariado. Acessível no Marxists Internet Archive (links 35 e 36). As notas manuscritas de Marx sobre a Comuna, publicadas depois, revelam hesitações e correções importantes em relação ao endereço oficial."
      },
      {
              "number": 122,
              "author": "ASSOCIAÇÃO INTERNACIONAL DOS TRABALHADORES. Congresso de Haia: atas, resoluções e expulsão de Bakunin e Guillaume. Haia, 2-7 set. 1872.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Congresso que consagrou a cisão entre marxistas e antiautoritários: reforço do Conselho Geral, transferência para Nova York e expulsão de Bakunin por 27 votos a 7. A maioria das federações rejeitou Haia e fundou em Saint-Imier a Internacional antiautoritária. O debate historiográfico, de Stekloff a Eckhardt, discute manobra organizacional, divergência teórica real sobre Estado e partido, e o peso da Aliança secreta. Acessível nos relatos de Stekloff (link 41) e Mehring (link 42). As atas oficiais e os relatos adversários divergem sobre mandatos e votações, exigindo leitura cruzada das fontes p",
              "source": "ASSOCIAÇÃO INTERNACIONAL DOS TRABALHADORES. Congresso de Haia: atas, resoluções e expulsão de Bakunin e Guillaume. Haia, 2-7 set. 1872.",
              "analise": "Congresso que consagrou a cisão entre marxistas e antiautoritários: reforço do Conselho Geral, transferência para Nova York e expulsão de Bakunin por 27 votos a 7. A maioria das federações rejeitou Haia e fundou em Saint-Imier a Internacional antiautoritária. O debate historiográfico, de Stekloff a Eckhardt, discute manobra organizacional, divergência teórica real sobre Estado e partido, e o peso da Aliança secreta. Acessível nos relatos de Stekloff (link 41) e Mehring (link 42). As atas oficiais e os relatos adversários divergem sobre mandatos e votações, exigindo leitura cruzada das fontes primárias disponíveis."
      },
      {
              "number": 123,
              "author": "BAKUNIN, Mikhail. Estatismo e anarquia. Genebra: [s.n.], 1873.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Última grande obra, escrita em russo após Haia, com a crítica mais direta ao marxismo: o Estado popular seria governo de minoria privilegiada, ainda que de operários, e a ditadura revolucionária geraria nova classe dirigente. Propõe revolução social federativa e coletivismo. O debate sobre sua “profecia” do burocratismo deve evitar anacronismo, mas reconhece a força do argumento institucional. Acessível no PDF da tradução de Marshall Shatz (link 29) e citado pela Stanford Encyclopedia (link 43). Bakunin também ataca o pangermanismo e o Estado bismarckiano, situando a polêmica no mapa político ",
              "source": "BAKUNIN, Mikhail. Estatismo e anarquia. Genebra: [s.n.], 1873.",
              "analise": "Última grande obra, escrita em russo após Haia, com a crítica mais direta ao marxismo: o Estado popular seria governo de minoria privilegiada, ainda que de operários, e a ditadura revolucionária geraria nova classe dirigente. Propõe revolução social federativa e coletivismo. O debate sobre sua “profecia” do burocratismo deve evitar anacronismo, mas reconhece a força do argumento institucional. Acessível no PDF da tradução de Marshall Shatz (link 29) e citado pela Stanford Encyclopedia (link 43). Bakunin também ataca o pangermanismo e o Estado bismarckiano, situando a polêmica no mapa político europeu posterior a 1871."
      },
      {
              "number": 124,
              "author": "ENGELS, Friedrich. Socialisme utopique et socialisme scientifique. Paris: [s.n.], 1880.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Brochura extraída do *Anti-Dühring* que fixa a oposição canônica: Saint-Simon, Fourier e Owen viram gênios críticos limitados por condições imaturas, enquanto o socialismo científico explicaria capitalismo, classes e transição histórica. O debate atual, de Claeys a Stedman Jones, rejeita a teleologia sem negar o avanço analítico marxiano; “utópico” vira designação de época, não insulto. É a fonte da tese que o capítulo examina. Acessível no Marxists Internet Archive (link 37). A brochura circulou em dezenas de línguas e educou gerações militantes, inclusive onde o próprio Marx era pouco lido.",
              "source": "ENGELS, Friedrich. Socialisme utopique et socialisme scientifique. Paris: [s.n.], 1880.",
              "analise": "Brochura extraída do *Anti-Dühring* que fixa a oposição canônica: Saint-Simon, Fourier e Owen viram gênios críticos limitados por condições imaturas, enquanto o socialismo científico explicaria capitalismo, classes e transição histórica. O debate atual, de Claeys a Stedman Jones, rejeita a teleologia sem negar o avanço analítico marxiano; “utópico” vira designação de época, não insulto. É a fonte da tese que o capítulo examina. Acessível no Marxists Internet Archive (link 37). A brochura circulou em dezenas de línguas e educou gerações militantes, inclusive onde o próprio Marx era pouco lido."
      },
      {
              "number": 125,
              "author": "BAKUNIN, Mikhail. Dieu et l'État. Genève: Imprimerie Jurassienne, 1882.",
              "category": "Documento primário comentado — expansão capítulo 4",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Fragmento póstumo, escrito em 1871 e publicado por Cafiero e Reclus, com a fórmula “se Deus existisse, seria preciso aboli-lo” e a crítica conjunta a autoridade divina, estatal e até científica quando imposta. O debate discute seu ateísmo militante, sua defesa da ciência livre contra sábios oficiais e sua influência desproporcional como texto mais lido de Bakunin. Fecha o arco antiautoritário aberto por Godwin e Proudhon. Acessível no Project Gutenberg (link 28) e analisado na Stanford Encyclopedia (link 43). O fragmento integrava manuscrito maior sobre a Comuna e a ideia de Estado, cuja ediçã",
              "source": "BAKUNIN, Mikhail. Dieu et l'État. Genève: Imprimerie Jurassienne, 1882.",
              "analise": "Fragmento póstumo, escrito em 1871 e publicado por Cafiero e Reclus, com a fórmula “se Deus existisse, seria preciso aboli-lo” e a crítica conjunta a autoridade divina, estatal e até científica quando imposta. O debate discute seu ateísmo militante, sua defesa da ciência livre contra sábios oficiais e sua influência desproporcional como texto mais lido de Bakunin. Fecha o arco antiautoritário aberto por Godwin e Proudhon. Acessível no Project Gutenberg (link 28) e analisado na Stanford Encyclopedia (link 43). O fragmento integrava manuscrito maior sobre a Comuna e a ideia de Estado, cuja edição completa só veio posteriormente."
      }
    ],
    controversiasELimitacoesDasFontes: "ORIENTAÇÃO: As citações acima foram selecionadas para representar conceitos centrais das correntes estudadas. As traduções são identificadas como traduções livres quando não se utiliza uma edição portuguesa específica. Não se atribuem páginas sem a identificação da edição consultada."
  },
  10: {
  "title": "REGISTRO DE CITAÇÕES Nº 10 — O COMUNISMO INTERNACIONAL: REGIMES, REVOLUÇÕES E CATÁSTROFES HUMANITÁRIAS",
  "citations": [
    {
      "number": 1,
      "author": "CHINA — MAOÍSMO, GRANDE SALTO ADIANTE E REVOLUÇÃO CULTURAL",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "1.1. Decisão do Comitê Central do Partido Comunista Chinês — 1966\nDocumento: Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution.\nData: 8 de agosto de 1966.\nNatureza: Documento político oficial do Partido Comunista Chinês.\nTrecho documental — tradução para o português:\n“O objetivo atual é lutar contra e esmagar aquelas pessoas em posições de autoridade que estão seguindo o caminho capitalista.”\nContextualização histórica:\nO documento, conhecido como os Dezesseis Pontos, estabeleceu orientações políticas para a Revolução Cultural. Seu conteúdo revela a maneira pela qual a liderança maoísta transformou divergências políticas e disputas internas em uma campanha de mobilização ideológica contra supostos inimigos da revolução.\nA linguagem utilizada legitimava a intervenção das massas na estrutura partidária, na educação, na cultura e nas instituições estatais. O documento é particularmente importante para compreender a radicalização política de 1966 e a perseguição contra dirigentes, intelectuais, professores e outros grupos considerados representantes de valores burgueses.\nReferência primária:\nCHINESE COMMUNIST PARTY. Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution. 8 August 1966.\nDocumento reproduzido em material didático da Columbia University:\nhttps://www-1.gsb.columbia.edu/ps/cup/sixteen_points.pdf\n1.2. Discursos reservados de Mao Zedong — 1957–1958\nDocumento: The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward.\nOrganizadores: Roderick MacFarquhar, Timothy Cheek e Eugene Wu.\nNatureza: Compilação de discursos, intervenções e registros políticos de Mao Zedong.\nContextualização histórica:\nOs discursos reservados de Mao são importantes porque permitem comparar a retórica pública do governo com as discussões internas da liderança comunista durante a preparação do Grande Salto Adiante.\nA documentação contribui para compreender a centralização das decisões, a pressão política por metas produtivas extraordinárias e a relação entre autoridade pessoal, disciplina partidária e formulação econômica.\nReferência documental:\nMACFARQUHAR, Roderick; CHEEK, Timothy; WU, Eugene (org.). The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward. Cambridge, MA: Harvard University Asia Center, 1989.\nhttps://www.jstor.org/stable/j.ctt1sq5t53\n1.3. Documentação administrativa do Grande Salto Adiante\nAcervo: The Chinese Great Leap Forward Great Famine Database (1958–1962).\nInstituições responsáveis: Universidade Chinesa de Hong Kong e centros de pesquisa associados.\nNatureza: Coleção de fontes primárias.\nDocumentos disponíveis:\nDiretivas do Partido Comunista Chinês.\nRelatórios administrativos internos.\nDiscursos de dirigentes.\nBoletins oficiais.\nRegistros relativos à coletivização agrícola.\nDocumentos sobre aquisição estatal e distribuição de alimentos.\nRelatórios produzidos durante a fome.\nImportância histórica:\nEsse conjunto documental permite investigar como as políticas econômicas foram implementadas e como as informações sobre produção agrícola, abastecimento e mortalidade circulavam dentro da administração chinesa.\nÉ especialmente importante para estudar a distância entre os resultados oficialmente anunciados e as condições concretas enfrentadas pela população.\nReferência do acervo:\nCHINESE UNIVERSITY OF HONG KONG. The Chinese Great Leap Forward Great Famine Database (1958–1962).\nhttps://cup.cuhk.edu.hk/index.php?route=product%2Fproduct&product_id=3231",
      "source": "Capítulo 10 — Seção 1: CHINA — MAOÍSMO, GRANDE SALTO ADIANTE E REVOLUÇÃO CULTURAL",
      "analise": "1.1. Decisão do Comitê Central do Partido Comunista Chinês — 1966\nDocumento: Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution.\nData: 8 de agosto de 1966.\nNatureza: Documento político oficial do Partido Comunista Chinês.\nTrecho documental — tradução para o português:\n“O objetivo atual é lutar contra e esmagar aquelas pessoas em posições de autoridade que estão seguindo o caminho capitalista.”\nContextualização histórica:\nO documento, conhecido como os Dezesseis Pontos, estabeleceu orientações políticas para a Revolução Cultural. Seu conteúdo revela a maneira pela qual a liderança maoísta transformou divergências políticas e disputas internas em uma campanha de mobilização ideológica contra supostos inimigos da revolução.\nA linguagem utilizada legitimava a intervenção das massas na estrutura partidária, na educação, na cultura e nas instituições estatais. O documento é particularmente importante para compreender a radicalização política de 1966 e a perseguição contra dirigentes, intelectuais, professores e outros grupos considerados representantes de valores burgueses.\nReferência primária:\nCHINESE COMMUNIST PARTY. Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution. 8 August 1966.\nDocumento reproduzido em material didático da Columbia University:\nhttps://www-1.gsb.columbia.edu/ps/cup/sixteen_points.pdf\n1.2. Discursos reservados de Mao Zedong — 1957–1958\nDocumento: The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward.\nOrganizadores: Roderick MacFarquhar, Timothy Cheek e Eugene Wu.\nNatureza: Compilação de discursos, intervenções e registros políticos de Mao Zedong.\nContextualização histórica:\nOs discursos reservados de Mao são importantes porque permitem comparar a retórica pública do governo com as discussões internas da liderança comunista durante a preparação do Grande Salto Adiante.\nA documentação contribui para compreender a centralização das decisões, a pressão política por metas produtivas extraordinárias e a relação entre autoridade pessoal, disciplina partidária e formulação econômica.\nReferência documental:\nMACFARQUHAR, Roderick; CHEEK, Timothy; WU, Eugene (org.). The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward. Cambridge, MA: Harvard University Asia Center, 1989.\nhttps://www.jstor.org/stable/j.ctt1sq5t53\n1.3. Documentação administrativa do Grande Salto Adiante\nAcervo: The Chinese Great Leap Forward Great Famine Database (1958–1962).\nInstituições responsáveis: Universidade Chinesa de Hong Kong e centros de pesquisa associados.\nNatureza: Coleção de fontes primárias.\nDocumentos disponíveis:\nDiretivas do Partido Comunista Chinês.\nRelatórios administrativos internos.\nDiscursos de dirigentes.\nBoletins oficiais.\nRegistros relativos à coletivização agrícola.\nDocumentos sobre aquisição estatal e distribuição de alimentos.\nRelatórios produzidos durante a fome.\nImportância histórica:\nEsse conjunto documental permite investigar como as políticas econômicas foram implementadas e como as informações sobre produção agrícola, abastecimento e mortalidade circulavam dentro da administração chinesa.\nÉ especialmente importante para estudar a distância entre os resultados oficialmente anunciados e as condições concretas enfrentadas pela população.\nReferência do acervo:\nCHINESE UNIVERSITY OF HONG KONG. The Chinese Great Leap Forward Great Famine Database (1958–1962).\nhttps://cup.cuhk.edu.hk/index.php?route=product%2Fproduct&product_id=3231"
    },
    {
      "number": 2,
      "author": "CAMBOJA — KHMER VERMELHO E DEMOCRATIC KAMPUCHEA",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "2.1. Documentação do Centro de Documentação do Camboja\nInstituição: Documentation Center of Cambodia — DC-Cam.\nPeríodo documentado: 1975–1979.\nNatureza: Arquivo documental e testemunhal.\nMateriais preservados:\nCorrespondências oficiais do Partido Comunista do Kampuchea.\nTelegramas entre dirigentes.\nRelatórios de segurança.\nRegistros administrativos.\nFotografias de prisioneiros.\nConfissões produzidas durante interrogatórios.\nDocumentos relativos à prisão de Tuol Sleng, conhecida como S-21.\nEntrevistas com sobreviventes.\nMapas de valas comuns e locais de execução.\nContextualização histórica:\nA documentação do DC-Cam é fundamental para reconstruir o funcionamento do regime do Khmer Vermelho, especialmente suas estruturas de segurança, mecanismos de vigilância, prisões, interrogatórios e execução.\nOs registros devem ser analisados criticamente. As chamadas confissões de prisioneiros, por exemplo, foram frequentemente produzidas sob tortura e coerção. Portanto, não podem ser tratadas automaticamente como relatos verdadeiros dos fatos que atribuíam aos acusados.\nReferências primárias:\nDOCUMENTATION CENTER OF CAMBODIA. Archives and Documents: Democratic Kampuchea, 1975–1979.\nhttps://d.dccam.org/Archives/Documents/Documents.htm\nDOCUMENTATION CENTER OF CAMBODIA. Documentation Projects and Archives.\nhttps://d.dccam.org/Projects/Document_Projects/Documentation.htm\n2.2. Arquivos da prisão S-21 — Tuol Sleng\nInstituição: Tuol Sleng Genocide Museum.\nNatureza: Documentação produzida pelo aparato de segurança do Khmer Vermelho.\nMateriais:\nFotografias dos prisioneiros.\nFichas de identificação.\nRegistros de entrada e saída.\nRelatórios de interrogatório.\nDocumentos administrativos.\nRegistros de execução.\nImportância histórica:\nO arquivo de S-21 permite examinar a organização burocrática da repressão política. A prisão não era apenas um espaço de encarceramento: integrava um sistema de identificação, interrogatório, produção forçada de confissões e eliminação de pessoas consideradas inimigas do regime.\nA documentação evidencia a participação de estruturas administrativas e de segurança na execução das políticas repressivas.\n2.3. Julgamentos das Câmaras Extraordinárias dos Tribunais do Camboja\nInstituição: Extraordinary Chambers in the Courts of Cambodia — ECCC.\nNatureza: Documentação judicial.\nMateriais relevantes:\nAcusações contra dirigentes do Khmer Vermelho.\nDepoimentos de sobreviventes.\nDocumentos do Partido Comunista do Kampuchea.\nProvas relativas às estruturas de segurança.\nDecisões judiciais sobre crimes contra a humanidade e genocídio.\nContextualização jurídica:\nOs julgamentos das ECCC são fundamentais para distinguir as diferentes categorias de crimes cometidos durante o regime.\nA jurisprudência reconheceu genocídio contra os grupos étnicos vietnamita e cham muçulmano. Já o extermínio, a perseguição e outras violências praticadas contra integrantes da população khmer foram enquadrados em outras categorias de crimes, especialmente crimes contra a humanidade, conforme os elementos jurídicos demonstrados nos processos.\nReferências institucionais:\nEXTRAORDINARY CHAMBERS IN THE COURTS OF CAMBODIA. Case 002/19-09-2007: Judgments and Court Documents.\nDOCUMENTATION CENTER OF CAMBODIA. Cambodian Genocide Program.\nhttps://macmillan.yale.edu/gsp/bibliographic-database-cbib",
      "source": "Capítulo 10 — Seção 2: CAMBOJA — KHMER VERMELHO E DEMOCRATIC KAMPUCHEA",
      "analise": "2.1. Documentação do Centro de Documentação do Camboja\nInstituição: Documentation Center of Cambodia — DC-Cam.\nPeríodo documentado: 1975–1979.\nNatureza: Arquivo documental e testemunhal.\nMateriais preservados:\nCorrespondências oficiais do Partido Comunista do Kampuchea.\nTelegramas entre dirigentes.\nRelatórios de segurança.\nRegistros administrativos.\nFotografias de prisioneiros.\nConfissões produzidas durante interrogatórios.\nDocumentos relativos à prisão de Tuol Sleng, conhecida como S-21.\nEntrevistas com sobreviventes.\nMapas de valas comuns e locais de execução.\nContextualização histórica:\nA documentação do DC-Cam é fundamental para reconstruir o funcionamento do regime do Khmer Vermelho, especialmente suas estruturas de segurança, mecanismos de vigilância, prisões, interrogatórios e execução.\nOs registros devem ser analisados criticamente. As chamadas confissões de prisioneiros, por exemplo, foram frequentemente produzidas sob tortura e coerção. Portanto, não podem ser tratadas automaticamente como relatos verdadeiros dos fatos que atribuíam aos acusados.\nReferências primárias:\nDOCUMENTATION CENTER OF CAMBODIA. Archives and Documents: Democratic Kampuchea, 1975–1979.\nhttps://d.dccam.org/Archives/Documents/Documents.htm\nDOCUMENTATION CENTER OF CAMBODIA. Documentation Projects and Archives.\nhttps://d.dccam.org/Projects/Document_Projects/Documentation.htm\n2.2. Arquivos da prisão S-21 — Tuol Sleng\nInstituição: Tuol Sleng Genocide Museum.\nNatureza: Documentação produzida pelo aparato de segurança do Khmer Vermelho.\nMateriais:\nFotografias dos prisioneiros.\nFichas de identificação.\nRegistros de entrada e saída.\nRelatórios de interrogatório.\nDocumentos administrativos.\nRegistros de execução.\nImportância histórica:\nO arquivo de S-21 permite examinar a organização burocrática da repressão política. A prisão não era apenas um espaço de encarceramento: integrava um sistema de identificação, interrogatório, produção forçada de confissões e eliminação de pessoas consideradas inimigas do regime.\nA documentação evidencia a participação de estruturas administrativas e de segurança na execução das políticas repressivas.\n2.3. Julgamentos das Câmaras Extraordinárias dos Tribunais do Camboja\nInstituição: Extraordinary Chambers in the Courts of Cambodia — ECCC.\nNatureza: Documentação judicial.\nMateriais relevantes:\nAcusações contra dirigentes do Khmer Vermelho.\nDepoimentos de sobreviventes.\nDocumentos do Partido Comunista do Kampuchea.\nProvas relativas às estruturas de segurança.\nDecisões judiciais sobre crimes contra a humanidade e genocídio.\nContextualização jurídica:\nOs julgamentos das ECCC são fundamentais para distinguir as diferentes categorias de crimes cometidos durante o regime.\nA jurisprudência reconheceu genocídio contra os grupos étnicos vietnamita e cham muçulmano. Já o extermínio, a perseguição e outras violências praticadas contra integrantes da população khmer foram enquadrados em outras categorias de crimes, especialmente crimes contra a humanidade, conforme os elementos jurídicos demonstrados nos processos.\nReferências institucionais:\nEXTRAORDINARY CHAMBERS IN THE COURTS OF CAMBODIA. Case 002/19-09-2007: Judgments and Court Documents.\nDOCUMENTATION CENTER OF CAMBODIA. Cambodian Genocide Program.\nhttps://macmillan.yale.edu/gsp/bibliographic-database-cbib"
    },
    {
      "number": 3,
      "author": "ETIÓPIA — DERG E TERROR VERMELHO",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "3.1. Relatórios da Anistia Internacional sobre a Etiópia\nInstituição: Amnesty International.\nPeríodo: Década de 1970.\nNatureza: Documentação contemporânea de violações de direitos humanos.\nMateriais registrados:\nPrisões arbitrárias.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nPerseguição política.\nCondições de detenção.\nRelatos de estudantes e opositores presos.\nContextualização histórica:\nOs relatórios contemporâneos da Anistia Internacional são fontes importantes para investigar a repressão política promovida pelo regime militar do Derg.\nSua relevância está no fato de que parte das denúncias foi produzida enquanto os acontecimentos ainda estavam em curso, permitindo confrontar posteriormente os relatos com testemunhos, documentos oficiais e pesquisas históricas.\nReferência primária:\nAMNESTY INTERNATIONAL. Ethiopia: Reports on Human Rights Violations under the Military Government. Década de 1970.\nhttps://www.amnesty.org/ru/wp-content/uploads/2021/06/afr250101978en.pdf\n3.2. Documentação sobre o Terror Vermelho\nNatureza: Relatórios de organizações de direitos humanos, registros administrativos e testemunhos.\nAspectos documentados:\nCampanhas de repressão contra opositores.\nAtuação das estruturas de segurança.\nParticipação de milícias e organizações locais.\nPrisões e interrogatórios.\nExecuções e desaparecimentos.\nImportância histórica:\nA documentação deve ser utilizada para reconstruir a relação entre o governo militar, os organismos de segurança e as estruturas locais de mobilização política.\nÉ importante não reduzir o Terror Vermelho a uma simples campanha de violência espontânea: a pesquisa histórica demonstra a existência de mecanismos institucionais e políticos de repressão, embora a participação dos agentes locais variasse conforme a região.",
      "source": "Capítulo 10 — Seção 3: ETIÓPIA — DERG E TERROR VERMELHO",
      "analise": "3.1. Relatórios da Anistia Internacional sobre a Etiópia\nInstituição: Amnesty International.\nPeríodo: Década de 1970.\nNatureza: Documentação contemporânea de violações de direitos humanos.\nMateriais registrados:\nPrisões arbitrárias.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nPerseguição política.\nCondições de detenção.\nRelatos de estudantes e opositores presos.\nContextualização histórica:\nOs relatórios contemporâneos da Anistia Internacional são fontes importantes para investigar a repressão política promovida pelo regime militar do Derg.\nSua relevância está no fato de que parte das denúncias foi produzida enquanto os acontecimentos ainda estavam em curso, permitindo confrontar posteriormente os relatos com testemunhos, documentos oficiais e pesquisas históricas.\nReferência primária:\nAMNESTY INTERNATIONAL. Ethiopia: Reports on Human Rights Violations under the Military Government. Década de 1970.\nhttps://www.amnesty.org/ru/wp-content/uploads/2021/06/afr250101978en.pdf\n3.2. Documentação sobre o Terror Vermelho\nNatureza: Relatórios de organizações de direitos humanos, registros administrativos e testemunhos.\nAspectos documentados:\nCampanhas de repressão contra opositores.\nAtuação das estruturas de segurança.\nParticipação de milícias e organizações locais.\nPrisões e interrogatórios.\nExecuções e desaparecimentos.\nImportância histórica:\nA documentação deve ser utilizada para reconstruir a relação entre o governo militar, os organismos de segurança e as estruturas locais de mobilização política.\nÉ importante não reduzir o Terror Vermelho a uma simples campanha de violência espontânea: a pesquisa histórica demonstra a existência de mecanismos institucionais e políticos de repressão, embora a participação dos agentes locais variasse conforme a região."
    },
    {
      "number": 4,
      "author": "COREIA DO NORTE — DINASTIA KIM, CAMPOS POLÍTICOS E FOME",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "4.1. Comissão de Inquérito das Nações Unidas — 2014\nDocumento: Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea.\nIdentificação: A/HRC/25/63.\nData: 7 de fevereiro de 2014.\nInstituição: Conselho de Direitos Humanos das Nações Unidas.\nNatureza: Investigação internacional sobre violações sistemáticas de direitos humanos.\nTrecho documental — tradução para o português:\nA Comissão concluiu que determinados padrões de violações eram suficientemente graves para atingir o limiar jurídico dos crimes contra a humanidade.\nPrincipais violações investigadas:\nExtermínio.\nAssassinatos.\nEscravidão.\nTortura.\nPrisões arbitrárias.\nViolência sexual.\nPerseguição política.\nDesaparecimentos forçados.\nFome deliberadamente utilizada como instrumento de controle.\nCampos de prisioneiros políticos.\nContextualização histórica:\nO relatório é uma das principais fontes documentais internacionais para estudar o sistema político norte-coreano e suas estruturas repressivas.\nA Comissão investigou a relação entre o Partido dos Trabalhadores da Coreia, o aparato de segurança, o sistema de campos políticos e o controle exercido sobre a população.\nO documento também analisa a responsabilidade internacional diante das violações sistemáticas praticadas pelo Estado norte-coreano.\nReferência primária:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/63. Geneva, 2014.\nhttps://digitallibrary.un.org/record/766464\nRelatório detalhado:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Detailed Findings of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/CRP.1. 2014.\nhttps://www.refworld.org/reference/countryrep/unhrc/2014/98251\n4.2. Importância documental da Comissão da ONU\nO relatório permite estudar a Coreia do Norte a partir de testemunhos de sobreviventes, depoimentos de desertores, documentação internacional e análise das estruturas estatais.\nDeve ser utilizado com atenção às limitações inerentes à investigação de um país extremamente fechado, especialmente no que diz respeito ao acesso direto aos campos e aos arquivos internos do governo.",
      "source": "Capítulo 10 — Seção 4: COREIA DO NORTE — DINASTIA KIM, CAMPOS POLÍTICOS E FOME",
      "analise": "4.1. Comissão de Inquérito das Nações Unidas — 2014\nDocumento: Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea.\nIdentificação: A/HRC/25/63.\nData: 7 de fevereiro de 2014.\nInstituição: Conselho de Direitos Humanos das Nações Unidas.\nNatureza: Investigação internacional sobre violações sistemáticas de direitos humanos.\nTrecho documental — tradução para o português:\nA Comissão concluiu que determinados padrões de violações eram suficientemente graves para atingir o limiar jurídico dos crimes contra a humanidade.\nPrincipais violações investigadas:\nExtermínio.\nAssassinatos.\nEscravidão.\nTortura.\nPrisões arbitrárias.\nViolência sexual.\nPerseguição política.\nDesaparecimentos forçados.\nFome deliberadamente utilizada como instrumento de controle.\nCampos de prisioneiros políticos.\nContextualização histórica:\nO relatório é uma das principais fontes documentais internacionais para estudar o sistema político norte-coreano e suas estruturas repressivas.\nA Comissão investigou a relação entre o Partido dos Trabalhadores da Coreia, o aparato de segurança, o sistema de campos políticos e o controle exercido sobre a população.\nO documento também analisa a responsabilidade internacional diante das violações sistemáticas praticadas pelo Estado norte-coreano.\nReferência primária:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/63. Geneva, 2014.\nhttps://digitallibrary.un.org/record/766464\nRelatório detalhado:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Detailed Findings of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/CRP.1. 2014.\nhttps://www.refworld.org/reference/countryrep/unhrc/2014/98251\n4.2. Importância documental da Comissão da ONU\nO relatório permite estudar a Coreia do Norte a partir de testemunhos de sobreviventes, depoimentos de desertores, documentação internacional e análise das estruturas estatais.\nDeve ser utilizado com atenção às limitações inerentes à investigação de um país extremamente fechado, especialmente no que diz respeito ao acesso direto aos campos e aos arquivos internos do governo."
    },
    {
      "number": 5,
      "author": "VIETNÃ — CAMPOS DE REEDUCAÇÃO E BOAT PEOPLE",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "5.1. Documentação sobre os campos de reeducação após 1975\nPeríodo: A partir de 1975.\nNatureza: Registros governamentais, testemunhos de ex-prisioneiros, entrevistas e documentação produzida por organizações internacionais.\nAspectos investigados:\nInternamento de antigos militares sul-vietnamitas.\nDetenção de funcionários do antigo governo.\nProgramas de reeducação política.\nTrabalho obrigatório.\nSeparação familiar.\nCondições de sobrevivência nos campos.\nLibertação e permanência prolongada de determinados detidos.\nContextualização histórica:\nApós a queda de Saigon, em abril de 1975, o novo governo vietnamita implementou programas de reeducação destinados a antigos integrantes das estruturas políticas, administrativas e militares do Vietnã do Sul.\nA documentação de sobreviventes permite investigar a experiência concreta do internamento, os períodos de detenção e as consequências sociais e familiares.\nReferência de pesquisa:\nNGUYEN, Nathalie. Vietnam's Re-education Camps after 1975: Narratives of Detainees.\nMonash University.\n5.2. Documentação sobre os Boat People\nNatureza: Testemunhos de refugiados, registros de organismos internacionais e estudos sobre deslocamento forçado.\nAspectos documentados:\nFuga marítima de cidadãos vietnamitas.\nPerigos das travessias.\nNaufrágios e ataques de piratas.\nCampos de refugiados.\nProcessos de reassentamento.\nSeparação de famílias.\nMigração para países da América do Norte, Europa e Oceania.\nImportância histórica:\nOs testemunhos dos refugiados são essenciais para compreender a crise migratória vietnamita posterior a 1975.\nÉ necessário distinguir as diferentes motivações de saída: perseguição política, insegurança econômica, reunificação familiar, dificuldades de sobrevivência e medo de represálias.\nReferência de pesquisa:\nESPIRITU, Yến Lê. Body Counts: The Vietnam War and Militarized Refuge(es). Berkeley: University of California Press, 2014.",
      "source": "Capítulo 10 — Seção 5: VIETNÃ — CAMPOS DE REEDUCAÇÃO E BOAT PEOPLE",
      "analise": "5.1. Documentação sobre os campos de reeducação após 1975\nPeríodo: A partir de 1975.\nNatureza: Registros governamentais, testemunhos de ex-prisioneiros, entrevistas e documentação produzida por organizações internacionais.\nAspectos investigados:\nInternamento de antigos militares sul-vietnamitas.\nDetenção de funcionários do antigo governo.\nProgramas de reeducação política.\nTrabalho obrigatório.\nSeparação familiar.\nCondições de sobrevivência nos campos.\nLibertação e permanência prolongada de determinados detidos.\nContextualização histórica:\nApós a queda de Saigon, em abril de 1975, o novo governo vietnamita implementou programas de reeducação destinados a antigos integrantes das estruturas políticas, administrativas e militares do Vietnã do Sul.\nA documentação de sobreviventes permite investigar a experiência concreta do internamento, os períodos de detenção e as consequências sociais e familiares.\nReferência de pesquisa:\nNGUYEN, Nathalie. Vietnam's Re-education Camps after 1975: Narratives of Detainees.\nMonash University.\n5.2. Documentação sobre os Boat People\nNatureza: Testemunhos de refugiados, registros de organismos internacionais e estudos sobre deslocamento forçado.\nAspectos documentados:\nFuga marítima de cidadãos vietnamitas.\nPerigos das travessias.\nNaufrágios e ataques de piratas.\nCampos de refugiados.\nProcessos de reassentamento.\nSeparação de famílias.\nMigração para países da América do Norte, Europa e Oceania.\nImportância histórica:\nOs testemunhos dos refugiados são essenciais para compreender a crise migratória vietnamita posterior a 1975.\nÉ necessário distinguir as diferentes motivações de saída: perseguição política, insegurança econômica, reunificação familiar, dificuldades de sobrevivência e medo de represálias.\nReferência de pesquisa:\nESPIRITU, Yến Lê. Body Counts: The Vietnam War and Militarized Refuge(es). Berkeley: University of California Press, 2014."
    },
    {
      "number": 6,
      "author": "ANGOLA — MPLA E O 27 DE MAIO DE 1977",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "6.1. Documentação sobre o 27 de Maio de 1977\nNatureza: Documentos partidários, relatos de sobreviventes, testemunhos, pesquisas históricas e registros posteriores de memória e reconciliação.\nAspectos investigados:\nDisputas internas no MPLA.\nConflitos políticos posteriores à independência.\nPrisões e perseguições.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nExpurgos internos.\nContextualização histórica:\nO 27 de Maio de 1977 permanece um dos episódios mais controversos e dolorosos da história contemporânea angolana.\nA interpretação dos acontecimentos envolve disputas sobre a natureza da mobilização, a existência de uma tentativa de golpe e a extensão da repressão que se seguiu.\nA documentação disponível demonstra a ocorrência de uma violenta campanha repressiva, mas os números de mortos e desaparecidos continuam sendo objeto de controvérsia historiográfica.\nReferências de pesquisa:\nSILVA, Giselda Brito. O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977. 2023.\nPAWSON, Lara. In the Name of the People: Angola's Forgotten Massacre. London: I.B. Tauris, 2014.\n6.2. Fontes para investigação\nO estudo do episódio deve confrontar:\nDocumentos do MPLA.\nTestemunhos de sobreviventes.\nRelatos de familiares de desaparecidos.\nPesquisas acadêmicas sobre a repressão.\nDocumentos produzidos por organismos de direitos humanos.\nEstudos sobre memória e reconciliação nacional.\nA ausência de um arquivo estatal integralmente aberto e de uma reconstrução consensual dos acontecimentos exige cautela na apresentação de números e responsabilidades individuais.",
      "source": "Capítulo 10 — Seção 6: ANGOLA — MPLA E O 27 DE MAIO DE 1977",
      "analise": "6.1. Documentação sobre o 27 de Maio de 1977\nNatureza: Documentos partidários, relatos de sobreviventes, testemunhos, pesquisas históricas e registros posteriores de memória e reconciliação.\nAspectos investigados:\nDisputas internas no MPLA.\nConflitos políticos posteriores à independência.\nPrisões e perseguições.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nExpurgos internos.\nContextualização histórica:\nO 27 de Maio de 1977 permanece um dos episódios mais controversos e dolorosos da história contemporânea angolana.\nA interpretação dos acontecimentos envolve disputas sobre a natureza da mobilização, a existência de uma tentativa de golpe e a extensão da repressão que se seguiu.\nA documentação disponível demonstra a ocorrência de uma violenta campanha repressiva, mas os números de mortos e desaparecidos continuam sendo objeto de controvérsia historiográfica.\nReferências de pesquisa:\nSILVA, Giselda Brito. O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977. 2023.\nPAWSON, Lara. In the Name of the People: Angola's Forgotten Massacre. London: I.B. Tauris, 2014.\n6.2. Fontes para investigação\nO estudo do episódio deve confrontar:\nDocumentos do MPLA.\nTestemunhos de sobreviventes.\nRelatos de familiares de desaparecidos.\nPesquisas acadêmicas sobre a repressão.\nDocumentos produzidos por organismos de direitos humanos.\nEstudos sobre memória e reconciliação nacional.\nA ausência de um arquivo estatal integralmente aberto e de uma reconstrução consensual dos acontecimentos exige cautela na apresentação de números e responsabilidades individuais."
    },
    {
      "number": 7,
      "author": "MOÇAMBIQUE — FRELIMO, CAMPOS DE REEDUCAÇÃO E OPERAÇÃO PRODUÇÃO",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "7.1. Documentação sobre os campos de reeducação\nPeríodo: Principalmente a partir de 1974–1975.\nNatureza: Documentos administrativos, discursos políticos, registros governamentais, testemunhos e pesquisas históricas.\nAspectos investigados:\nPolítica de transformação socialista.\nCampanhas de reeducação política.\nEnvio compulsório de pessoas para campos.\nControle de comportamentos considerados incompatíveis com a nova sociedade.\nRelação entre disciplina política e construção do Estado.\nContextualização histórica:\nApós a independência, a FRELIMO procurou construir um Estado socialista e transformar profundamente as estruturas sociais herdadas do colonialismo português.\nOs campos de reeducação foram apresentados como instrumentos de transformação política e social. Na prática, a experiência de muitos detidos envolveu privação de liberdade, coerção e condições difíceis de sobrevivência.\nReferência de pesquisa:\nMACHAVA, Benedito. “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”. The Journal of African History, 2019.\n7.2. Operação Produção — 1983\nNatureza: Política estatal de deslocamento compulsório.\nAspectos documentados:\nTransferência de pessoas das cidades para regiões rurais.\nControle da população urbana.\nDisciplina do trabalho.\nReorganização territorial.\nRelação entre planejamento socialista e coerção estatal.\nContextualização histórica:\nA Operação Produção revela como projetos de reorganização econômica e social podiam ser implementados por meio de medidas coercitivas.\nSeu estudo deve considerar simultaneamente a crise econômica, as dificuldades de construção do Estado, a guerra civil e a concepção política de transformação social adotada pela liderança da FRELIMO.\nReferências de pesquisa:\nMACHAVA, Benedito. The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990. Athens: Ohio University Press, 2024.\nQUEMBO, Carlos. Poder do Poder: Operação Produção e a reorganização social em Moçambique.",
      "source": "Capítulo 10 — Seção 7: MOÇAMBIQUE — FRELIMO, CAMPOS DE REEDUCAÇÃO E OPERAÇÃO PRODUÇÃO",
      "analise": "7.1. Documentação sobre os campos de reeducação\nPeríodo: Principalmente a partir de 1974–1975.\nNatureza: Documentos administrativos, discursos políticos, registros governamentais, testemunhos e pesquisas históricas.\nAspectos investigados:\nPolítica de transformação socialista.\nCampanhas de reeducação política.\nEnvio compulsório de pessoas para campos.\nControle de comportamentos considerados incompatíveis com a nova sociedade.\nRelação entre disciplina política e construção do Estado.\nContextualização histórica:\nApós a independência, a FRELIMO procurou construir um Estado socialista e transformar profundamente as estruturas sociais herdadas do colonialismo português.\nOs campos de reeducação foram apresentados como instrumentos de transformação política e social. Na prática, a experiência de muitos detidos envolveu privação de liberdade, coerção e condições difíceis de sobrevivência.\nReferência de pesquisa:\nMACHAVA, Benedito. “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”. The Journal of African History, 2019.\n7.2. Operação Produção — 1983\nNatureza: Política estatal de deslocamento compulsório.\nAspectos documentados:\nTransferência de pessoas das cidades para regiões rurais.\nControle da população urbana.\nDisciplina do trabalho.\nReorganização territorial.\nRelação entre planejamento socialista e coerção estatal.\nContextualização histórica:\nA Operação Produção revela como projetos de reorganização econômica e social podiam ser implementados por meio de medidas coercitivas.\nSeu estudo deve considerar simultaneamente a crise econômica, as dificuldades de construção do Estado, a guerra civil e a concepção política de transformação social adotada pela liderança da FRELIMO.\nReferências de pesquisa:\nMACHAVA, Benedito. The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990. Athens: Ohio University Press, 2024.\nQUEMBO, Carlos. Poder do Poder: Operação Produção e a reorganização social em Moçambique."
    },
    {
      "number": 8,
      "author": "CUBA — REVOLUÇÃO, PARTIDO ÚNICO E REPRESSÃO POLÍTICA",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "8.1. Constituição cubana de 1976\nDocumento: Constituição da República de Cuba.\nData: 1976.\nNatureza: Documento constitucional.\nImportância histórica:\nA Constituição de 1976 formalizou a estrutura política socialista cubana e consolidou institucionalmente o papel dirigente do Partido Comunista.\nÉ uma fonte fundamental para investigar a organização constitucional do Estado, a relação entre partido e governo e a concepção oficial de soberania popular.\nReferência primária:\nREPÚBLICA DE CUBA. Constitución de la República de Cuba. 1976.\n8.2. Documentação sobre a Revolução Cubana\nFontes relevantes:\nDiscursos de Fidel Castro.\nDocumentos do Movimento 26 de Julho.\nDeclaração de Havana.\nDocumentos do Partido Comunista de Cuba.\nConstituição de 1976.\nDocumentos relativos à alfabetização e às reformas sociais.\nRelatórios de organizações internacionais sobre direitos humanos.\nContextualização histórica:\nEssas fontes permitem examinar tanto a construção da legitimidade revolucionária quanto a consolidação do sistema de partido único.\nA investigação deve considerar as reformas sociais promovidas pelo governo, especialmente nas áreas de educação e saúde, e também a censura, as restrições à oposição, as prisões políticas e o exílio.",
      "source": "Capítulo 10 — Seção 8: CUBA — REVOLUÇÃO, PARTIDO ÚNICO E REPRESSÃO POLÍTICA",
      "analise": "8.1. Constituição cubana de 1976\nDocumento: Constituição da República de Cuba.\nData: 1976.\nNatureza: Documento constitucional.\nImportância histórica:\nA Constituição de 1976 formalizou a estrutura política socialista cubana e consolidou institucionalmente o papel dirigente do Partido Comunista.\nÉ uma fonte fundamental para investigar a organização constitucional do Estado, a relação entre partido e governo e a concepção oficial de soberania popular.\nReferência primária:\nREPÚBLICA DE CUBA. Constitución de la República de Cuba. 1976.\n8.2. Documentação sobre a Revolução Cubana\nFontes relevantes:\nDiscursos de Fidel Castro.\nDocumentos do Movimento 26 de Julho.\nDeclaração de Havana.\nDocumentos do Partido Comunista de Cuba.\nConstituição de 1976.\nDocumentos relativos à alfabetização e às reformas sociais.\nRelatórios de organizações internacionais sobre direitos humanos.\nContextualização histórica:\nEssas fontes permitem examinar tanto a construção da legitimidade revolucionária quanto a consolidação do sistema de partido único.\nA investigação deve considerar as reformas sociais promovidas pelo governo, especialmente nas áreas de educação e saúde, e também a censura, as restrições à oposição, as prisões políticas e o exílio."
    },
    {
      "number": 9,
      "author": "NICARÁGUA — REVOLUÇÃO SANDINISTA E GOVERNO DA FSLN",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "9.1. Programa histórico da Frente Sandinista de Libertação Nacional\nInstituição: Frente Sandinista de Libertação Nacional — FSLN.\nPeríodo de referência: Revolução de 1979 e consolidação do governo sandinista.\nNatureza: Documento político-programático.\nImportância histórica:\nO programa político sandinista permite compreender a concepção de transformação social defendida pela FSLN, incluindo a reforma agrária, a alfabetização, a reorganização econômica e a construção de um Estado pós-ditadura.\nA documentação deve ser confrontada com os atos concretos do governo, especialmente no que diz respeito à liberdade de imprensa, à oposição política, aos conflitos com grupos indígenas e à guerra contra os Contras.\n9.2. Documentação sobre os povos indígenas Miskito\nNatureza: Relatórios de direitos humanos, testemunhos e documentação internacional.\nAspectos investigados:\nConflitos entre o governo sandinista e comunidades indígenas.\nDeslocamentos populacionais.\nOperações militares.\nRestrições à autonomia comunitária.\nRelação entre a guerra civil e os direitos dos povos indígenas.\nContextualização histórica:\nA questão Miskito evidencia as tensões entre o projeto revolucionário sandinista e as reivindicações de autonomia de comunidades indígenas.\nA análise deve considerar também a guerra financiada e apoiada pelos Estados Unidos contra o governo sandinista, sem utilizar esse contexto para apagar as violações cometidas pelas próprias autoridades nicaraguenses.",
      "source": "Capítulo 10 — Seção 9: NICARÁGUA — REVOLUÇÃO SANDINISTA E GOVERNO DA FSLN",
      "analise": "9.1. Programa histórico da Frente Sandinista de Libertação Nacional\nInstituição: Frente Sandinista de Libertação Nacional — FSLN.\nPeríodo de referência: Revolução de 1979 e consolidação do governo sandinista.\nNatureza: Documento político-programático.\nImportância histórica:\nO programa político sandinista permite compreender a concepção de transformação social defendida pela FSLN, incluindo a reforma agrária, a alfabetização, a reorganização econômica e a construção de um Estado pós-ditadura.\nA documentação deve ser confrontada com os atos concretos do governo, especialmente no que diz respeito à liberdade de imprensa, à oposição política, aos conflitos com grupos indígenas e à guerra contra os Contras.\n9.2. Documentação sobre os povos indígenas Miskito\nNatureza: Relatórios de direitos humanos, testemunhos e documentação internacional.\nAspectos investigados:\nConflitos entre o governo sandinista e comunidades indígenas.\nDeslocamentos populacionais.\nOperações militares.\nRestrições à autonomia comunitária.\nRelação entre a guerra civil e os direitos dos povos indígenas.\nContextualização histórica:\nA questão Miskito evidencia as tensões entre o projeto revolucionário sandinista e as reivindicações de autonomia de comunidades indígenas.\nA análise deve considerar também a guerra financiada e apoiada pelos Estados Unidos contra o governo sandinista, sem utilizar esse contexto para apagar as violações cometidas pelas próprias autoridades nicaraguenses."
    }
  ],
  "syntheses": [
    {
      "number": 1,
      "authorOrSchool": "CHINA — GRANDE SALTO ADIANTE E REVOLUÇÃO CULTURAL",
      "synthesisText": "10.1. Frank Dikötter\nObra: Mao's Great Famine: The History of China's Most Devastating Catastrophe, 1958–1962.\nEditora: Walker & Company, 2010.\nContribuição:\nDikötter investiga a fome associada ao Grande Salto Adiante a partir de documentação de arquivos chineses. Sua pesquisa enfatiza a violência institucional, as requisições de alimentos, a coerção administrativa e as consequências humanas das políticas econômicas.\nSua estimativa de mortalidade está entre as mais elevadas da historiografia. Deve ser confrontada com outras pesquisas demográficas e documentais, pois as estimativas variam conforme os métodos e os registros utilizados.\n10.2. Roderick MacFarquhar\nObra: The Origins of the Cultural Revolution.\nEditora: Oxford University Press.\nContribuição:\nMacFarquhar é uma referência fundamental para compreender as disputas internas do Partido Comunista Chinês, as motivações políticas de Mao e o processo de radicalização que culminou na Revolução Cultural.\n10.3. Yang Jisheng\nObra: Tombstone: The Great Chinese Famine, 1958–1962.\nContribuição:\nYang Jisheng apresenta uma investigação sobre a fome chinesa a partir de documentação, estatísticas e testemunhos. Sua obra é particularmente importante para o estudo da relação entre decisões políticas, coletivização e mortalidade.\n10.4. Timothy Cheek\nObra: Estudos sobre Mao Zedong, fontes documentais e história política da China contemporânea.\nContribuição:\nCheek contribui para a crítica documental dos discursos e registros políticos de Mao, discutindo a autenticidade, a origem e os limites interpretativos das fontes.",
      "supportingReference": "Capítulo 10 — Seção 10"
    },
    {
      "number": 2,
      "authorOrSchool": "CAMBOJA — POL POT E O KHMER VERMELHO",
      "synthesisText": "11.1. Ben Kiernan\nObra: The Pol Pot Regime: Race, Power, and Genocide in Cambodia under the Khmer Rouge, 1975–79.\nEditora: Yale University Press, 2008.\nContribuição:\nKiernan é um dos principais pesquisadores do regime do Khmer Vermelho. Sua obra examina a formação ideológica do movimento, a reorganização social, a perseguição de grupos populacionais e a violência política.\nO autor também investiga o componente étnico da violência, especialmente a perseguição contra vietnamitas e cham.\n11.2. David Chandler\nObra: Voices from S-21: Terror and History in Pol Pot's Secret Prison.\nEditora: University of California Press, 1999.\nContribuição:\nChandler analisa os arquivos da prisão S-21 e a estrutura burocrática do terror. Seu trabalho permite compreender como a documentação produzida pelo aparato repressivo pode ser utilizada para reconstruir o funcionamento de uma instituição de encarceramento e execução.\n11.3. Elizabeth Becker\nObra: When the War Was Over: Cambodia and the Khmer Rouge Revolution.\nEditora: PublicAffairs.\nContribuição:\nBecker investiga a revolução cambojana, a ascensão do Khmer Vermelho e as consequências sociais e políticas do regime.\n11.4. Craig Etcheson\nObra: After the Killing Fields: Lessons from the Cambodian Genocide.\nEditora: Praeger, 2005.\nContribuição:\nEtcheson examina a documentação, a justiça de transição e os esforços de reconstrução da memória histórica após o genocídio cambojano.",
      "supportingReference": "Capítulo 10 — Seção 11"
    },
    {
      "number": 3,
      "authorOrSchool": "ETIÓPIA — DERG E TERROR VERMELHO",
      "synthesisText": "12.1. Jacob Wiebel\nObra: “The Ethiopian Red Terror”.\nPublicação: Oxford Research Encyclopedia of African History, 2017.\nContribuição:\nWiebel analisa o Terror Vermelho como um processo de violência política e intercomunitária, destacando a atuação do regime militar, dos organismos de segurança e das milícias.\nSua pesquisa também chama atenção para as dificuldades de estabelecer números definitivos de vítimas e para a necessidade de diferenciar o Terror Vermelho de outros conflitos ocorridos simultaneamente na Etiópia.\n12.2. Bahru Zewde\nObra: Estudos sobre a história contemporânea da Etiópia e o Terror Vermelho.\nContribuição:\nZewde oferece uma perspectiva histórica sobre a revolução de 1974, a formação do Derg e as transformações políticas que levaram à repressão.\n12.3. Teshome Debasu\nObra: Political Violence During the Därg Regime: Red Terror in Däbrä Marqos Town, 1977–1978.\nInstituição: Addis Ababa University, 2019.\nContribuição:\nA pesquisa examina a repressão em uma localidade específica e ajuda a compreender a dimensão territorial do Terror Vermelho, incluindo a atuação de estruturas de segurança e instituições locais.",
      "supportingReference": "Capítulo 10 — Seção 12"
    },
    {
      "number": 4,
      "authorOrSchool": "COREIA DO NORTE — ESTADO TOTALITÁRIO, CAMPOS POLÍTICOS E FOME",
      "synthesisText": "13.1. Comissão de Inquérito das Nações Unidas\nObra: Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea.\nInstituição: Conselho de Direitos Humanos da ONU, 2014.\nContribuição:\nO relatório apresenta uma investigação internacional sobre o sistema de repressão norte-coreano, incluindo campos de prisioneiros políticos, desaparecimentos, tortura, controle da população e violações sistemáticas.\nEmbora seja uma fonte institucional e não uma monografia historiográfica, sua documentação constitui referência essencial para o capítulo.\n13.2. Andrei Lankov\nObras: Estudos sobre a história política e a sociedade da Coreia do Norte.\nContribuição:\nLankov investiga a formação do Estado norte-coreano, a consolidação da dinastia Kim, a estrutura política e as transformações da sociedade norte-coreana.\n13.3. Bradley K. Martin\nObra: Under the Loving Care of the Fatherly Leader: North Korea and the Kim Dynasty.\nEditora: Thomas Dunne Books, 2004.\nContribuição:\nMartin apresenta uma investigação extensa sobre a formação da dinastia Kim e o desenvolvimento do sistema político norte-coreano.\n13.4. Stephan Haggard e Marcus Noland\nObra: Famine in North Korea: Markets, Aid, and Reform.\nEditora: Columbia University Press, 2007.\nContribuição:\nOs autores estudam a fome da década de 1990, as respostas governamentais, os mercados informais e a assistência internacional.",
      "supportingReference": "Capítulo 10 — Seção 13"
    },
    {
      "number": 5,
      "authorOrSchool": "VIETNÃ — REEDUCAÇÃO E REFUGIADOS",
      "synthesisText": "14.1. Nathalie Nguyen\nPesquisa: Vietnam's Re-education Camps after 1975: Narratives of Detainees.\nInstituição: Monash University.\nContribuição:\nA pesquisa utiliza narrativas de ex-detidos para compreender a experiência dos campos de reeducação após a vitória comunista em 1975.\n14.2. Yến Lê Espiritu\nObra: Body Counts: The Vietnam War and Militarized Refuge(es).\nEditora: University of California Press, 2014.\nContribuição:\nEspiritu analisa a experiência dos refugiados vietnamitas, a militarização da condição de refugiado e a maneira pela qual a guerra continuou a produzir consequências sociais e políticas após seu encerramento formal.\n14.3. Tuan Hoang\nPesquisa: Estudos sobre a diáspora vietnamita e a memória da guerra.\nContribuição:\nHoang contribui para compreender a formação da diáspora vietnamita e a pluralidade das experiências de deslocamento, exílio e reassentamento.",
      "supportingReference": "Capítulo 10 — Seção 14"
    },
    {
      "number": 6,
      "authorOrSchool": "ANGOLA — MPLA E O 27 DE MAIO DE 1977",
      "synthesisText": "15.1. Lara Pawson\nObra: In the Name of the People: Angola's Forgotten Massacre.\nEditora: I.B. Tauris, 2014.\nContribuição:\nPawson investiga o 27 de Maio de 1977 e a memória da repressão que se seguiu. Sua pesquisa é importante para compreender o impacto do episódio sobre a sociedade angolana e as dificuldades de reconstrução histórica em contextos de silêncio político.\n15.2. Giselda Brito Silva\nPesquisa: “O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977”.\nAno: 2023.\nContribuição:\nA autora examina a formação do controle político do MPLA, a repressão dos discursos de oposição e o contexto do 27 de Maio.\n15.3. Estudos sobre memória, reconciliação e violência política em Angola\nContribuição:\nPesquisas sobre a reconciliação nacional e a memória do conflito angolano ajudam a compreender as disputas sobre a interpretação dos acontecimentos e a ausência de consenso sobre o número de vítimas.",
      "supportingReference": "Capítulo 10 — Seção 15"
    },
    {
      "number": 7,
      "authorOrSchool": "MOÇAMBIQUE — FRELIMO E O ESTADO SOCIALISTA",
      "synthesisText": "16.1. Benedito Machava\nObra: The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990.\nEditora: Ohio University Press, 2024.\nContribuição:\nMachava investiga os campos de reeducação, as políticas de punição e a construção do Estado socialista moçambicano.\nSua pesquisa é especialmente relevante por demonstrar a tensão entre a promessa de transformação social e as práticas de coerção e encarceramento.\n16.2. Benedito Machava\nArtigo: “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”.\nPublicação: The Journal of African History, 2019.\nContribuição:\nO artigo analisa a relação entre os campos de reeducação, a austeridade econômica e a formação de um sistema de controle estatal.\n16.3. Carlos Quembo\nObra: Poder do Poder: Operação Produção e a reorganização social em Moçambique.\nContribuição:\nA pesquisa contribui para o estudo da Operação Produção e dos mecanismos de reorganização social implementados pelo governo moçambicano.",
      "supportingReference": "Capítulo 10 — Seção 16"
    },
    {
      "number": 8,
      "authorOrSchool": "CUBA — REVOLUÇÃO E CONSOLIDAÇÃO DO PARTIDO ÚNICO",
      "synthesisText": "17.1. Luis Martínez-Fernández\nObra: Revolutionary Cuba: A History.\nContribuição:\nMartínez-Fernández apresenta uma interpretação histórica abrangente da Revolução Cubana, abordando a reforma agrária, as campanhas de alfabetização, as políticas sociais, a consolidação do partido único, a repressão política e os movimentos de exílio.\nSua pesquisa é importante porque permite compreender as realizações sociais e as restrições políticas dentro de uma mesma análise histórica.\n17.2. Marifeli Pérez-Stable\nObra: The Cuban Revolution: Origins, Course, and Legacy.\nEditora: Oxford University Press.\nContribuição:\nPérez-Stable analisa as origens da revolução, sua trajetória institucional e as transformações da sociedade cubana.\n17.3. Samuel Farber\nObras: Estudos sobre a Revolução Cubana e a formação do sistema político pós-1959.\nContribuição:\nFarber apresenta uma interpretação crítica da organização política cubana, com atenção à concentração do poder, à participação popular e às relações entre partido e sociedade.",
      "supportingReference": "Capítulo 10 — Seção 17"
    },
    {
      "number": 9,
      "authorOrSchool": "NICARÁGUA — REVOLUÇÃO SANDINISTA",
      "synthesisText": "18.1. Thomas W. Walker\nObra: Nicaragua: Living in the Shadow of the Eagle.\nContribuição:\nWalker examina a história política nicaraguense, a Revolução Sandinista, a intervenção dos Estados Unidos e os conflitos internos do país.\n18.2. Robert S. Leiken\nObra: Estudos sobre a Revolução Sandinista e a política internacional da América Central.\nContribuição:\nSeus trabalhos ajudam a compreender a relação entre o governo sandinista, a oposição interna e a conjuntura da Guerra Fria.\n18.3. Human Rights Watch\nDocumentação: Relatórios sobre direitos humanos na América Central e na Nicarágua.\nContribuição:\nOs relatórios permitem investigar denúncias de violações de direitos humanos, conflitos com comunidades indígenas e restrições políticas durante a década de 1980.",
      "supportingReference": "Capítulo 10 — Seção 18"
    }
  ],
  "referenceCategories": [
    {
      "category": "CHINA",
      "items": [
        "CHEEK, Timothy. Estudos sobre Mao Zedong e a história política chinesa.\nDIKÖTTER, Frank. Mao's Great Famine: The History of China's Most Devastating Catastrophe, 1958–1962. New York: Walker & Company, 2010.\nMACFARQUHAR, Roderick. The Origins of the Cultural Revolution. Oxford: Oxford University Press.\nMACFARQUHAR, Roderick; CHEEK, Timothy; WU, Eugene (org.). The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward. Cambridge, MA: Harvard University Asia Center, 1989.\nYANG, Jisheng. Tombstone: The Great Chinese Famine, 1958–1962."
      ]
    },
    {
      "category": "CAMBOJA",
      "items": [
        "BECKER, Elizabeth. When the War Was Over: Cambodia and the Khmer Rouge Revolution. New York: PublicAffairs.\nCHANDLER, David. Voices from S-21: Terror and History in Pol Pot's Secret Prison. Berkeley: University of California Press, 1999.\nETCHESON, Craig. After the Killing Fields: Lessons from the Cambodian Genocide. Westport: Praeger, 2005.\nKIERNAN, Ben. The Pol Pot Regime: Race, Power, and Genocide in Cambodia under the Khmer Rouge, 1975–79. New Haven: Yale University Press, 2008."
      ]
    },
    {
      "category": "ETIÓPIA",
      "items": [
        "WIEBEL, Jacob. “The Ethiopian Red Terror”. Oxford Research Encyclopedia of African History, 2017.\nTESHOME, Debasu. Political Violence During the Därg Regime: Red Terror in Däbrä Marqos Town, 1977–1978. Addis Ababa University, 2019.\nZEWDE, Bahru. Estudos sobre a história contemporânea da Etiópia.\nAMNESTY INTERNATIONAL. Relatórios sobre violações de direitos humanos na Etiópia durante o regime militar."
      ]
    },
    {
      "category": "COREIA DO NORTE",
      "items": [
        "HAGGARD, Stephan; NOLAND, Marcus. Famine in North Korea: Markets, Aid, and Reform. New York: Columbia University Press, 2007.\nLANKOV, Andrei. Estudos sobre a história política da Coreia do Norte.\nMARTIN, Bradley K. Under the Loving Care of the Fatherly Leader: North Korea and the Kim Dynasty. New York: Thomas Dunne Books, 2004.\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/63, 2014."
      ]
    },
    {
      "category": "VIETNÃ",
      "items": [
        "ESPIRITU, Yến Lê. Body Counts: The Vietnam War and Militarized Refuge(es). Berkeley: University of California Press, 2014.\nNGUYEN, Nathalie. Vietnam's Re-education Camps after 1975: Narratives of Detainees. Monash University.\nHOANG, Tuan. Estudos sobre a diáspora vietnamita e a memória da Guerra do Vietnã."
      ]
    },
    {
      "category": "ANGOLA",
      "items": [
        "PAWSON, Lara. In the Name of the People: Angola's Forgotten Massacre. London: I.B. Tauris, 2014.\nSILVA, Giselda Brito. “O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977”. 2023."
      ]
    },
    {
      "category": "MOÇAMBIQUE",
      "items": [
        "MACHAVA, Benedito. “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”. The Journal of African History, 2019.\nMACHAVA, Benedito. The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990. Athens: Ohio University Press, 2024.\nQUEMBO, Carlos. Poder do Poder: Operação Produção e a reorganização social em Moçambique."
      ]
    },
    {
      "category": "CUBA",
      "items": [
        "FARBER, Samuel. Estudos sobre a Revolução Cubana e o sistema político pós-1959.\nMARTÍNEZ-FERNÁNDEZ, Luis. Revolutionary Cuba: A History.\nPÉREZ-STABLE, Marifeli. The Cuban Revolution: Origins, Course, and Legacy. Oxford: Oxford University Press.\nREPÚBLICA DE CUBA. Constitución de la República de Cuba. 1976."
      ]
    },
    {
      "category": "NICARÁGUA",
      "items": [
        "WALKER, Thomas W. Nicaragua: Living in the Shadow of the Eagle.\nLEIKEN, Robert S. Estudos sobre a Revolução Sandinista e a política da América Central.\nHUMAN RIGHTS WATCH. Relatórios sobre direitos humanos na América Central e na Nicarágua."
      ]
    }
  ],
  "consensosAcademicos": "Consenso em torno da natureza autoritária dos regimes de partido único, da concentração extrema do poder estatal e do custo humano avassalador decorrente de políticas de coletivização forçada, expurgos e fomes coletivas.",
  "controversiasELimitacoesDasFontes": "Limitações no acesso irrestrito a arquivos centrais de segurança de Estado e debates historiográficos sobre a intencionalidade deliberada de determinadas fomes em comparação com falhas e rigores burocráticos e administrativos."
},
  110: {
  "title": "REGISTRO DE CITAÇÕES Nº 10 — O COMUNISMO INTERNACIONAL: REGIMES, REVOLUÇÕES E CATÁSTROFES HUMANITÁRIAS",
  "citations": [
    {
      "number": 1,
      "author": "CHINA — MAOÍSMO, GRANDE SALTO ADIANTE E REVOLUÇÃO CULTURAL",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "1.1. Decisão do Comitê Central do Partido Comunista Chinês — 1966\nDocumento: Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution.\nData: 8 de agosto de 1966.\nNatureza: Documento político oficial do Partido Comunista Chinês.\nTrecho documental — tradução para o português:\n“O objetivo atual é lutar contra e esmagar aquelas pessoas em posições de autoridade que estão seguindo o caminho capitalista.”\nContextualização histórica:\nO documento, conhecido como os Dezesseis Pontos, estabeleceu orientações políticas para a Revolução Cultural. Seu conteúdo revela a maneira pela qual a liderança maoísta transformou divergências políticas e disputas internas em uma campanha de mobilização ideológica contra supostos inimigos da revolução.\nA linguagem utilizada legitimava a intervenção das massas na estrutura partidária, na educação, na cultura e nas instituições estatais. O documento é particularmente importante para compreender a radicalização política de 1966 e a perseguição contra dirigentes, intelectuais, professores e outros grupos considerados representantes de valores burgueses.\nReferência primária:\nCHINESE COMMUNIST PARTY. Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution. 8 August 1966.\nDocumento reproduzido em material didático da Columbia University:\nhttps://www-1.gsb.columbia.edu/ps/cup/sixteen_points.pdf\n1.2. Discursos reservados de Mao Zedong — 1957–1958\nDocumento: The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward.\nOrganizadores: Roderick MacFarquhar, Timothy Cheek e Eugene Wu.\nNatureza: Compilação de discursos, intervenções e registros políticos de Mao Zedong.\nContextualização histórica:\nOs discursos reservados de Mao são importantes porque permitem comparar a retórica pública do governo com as discussões internas da liderança comunista durante a preparação do Grande Salto Adiante.\nA documentação contribui para compreender a centralização das decisões, a pressão política por metas produtivas extraordinárias e a relação entre autoridade pessoal, disciplina partidária e formulação econômica.\nReferência documental:\nMACFARQUHAR, Roderick; CHEEK, Timothy; WU, Eugene (org.). The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward. Cambridge, MA: Harvard University Asia Center, 1989.\nhttps://www.jstor.org/stable/j.ctt1sq5t53\n1.3. Documentação administrativa do Grande Salto Adiante\nAcervo: The Chinese Great Leap Forward Great Famine Database (1958–1962).\nInstituições responsáveis: Universidade Chinesa de Hong Kong e centros de pesquisa associados.\nNatureza: Coleção de fontes primárias.\nDocumentos disponíveis:\nDiretivas do Partido Comunista Chinês.\nRelatórios administrativos internos.\nDiscursos de dirigentes.\nBoletins oficiais.\nRegistros relativos à coletivização agrícola.\nDocumentos sobre aquisição estatal e distribuição de alimentos.\nRelatórios produzidos durante a fome.\nImportância histórica:\nEsse conjunto documental permite investigar como as políticas econômicas foram implementadas e como as informações sobre produção agrícola, abastecimento e mortalidade circulavam dentro da administração chinesa.\nÉ especialmente importante para estudar a distância entre os resultados oficialmente anunciados e as condições concretas enfrentadas pela população.\nReferência do acervo:\nCHINESE UNIVERSITY OF HONG KONG. The Chinese Great Leap Forward Great Famine Database (1958–1962).\nhttps://cup.cuhk.edu.hk/index.php?route=product%2Fproduct&product_id=3231",
      "source": "Capítulo 10 — Seção 1: CHINA — MAOÍSMO, GRANDE SALTO ADIANTE E REVOLUÇÃO CULTURAL",
      "analise": "1.1. Decisão do Comitê Central do Partido Comunista Chinês — 1966\nDocumento: Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution.\nData: 8 de agosto de 1966.\nNatureza: Documento político oficial do Partido Comunista Chinês.\nTrecho documental — tradução para o português:\n“O objetivo atual é lutar contra e esmagar aquelas pessoas em posições de autoridade que estão seguindo o caminho capitalista.”\nContextualização histórica:\nO documento, conhecido como os Dezesseis Pontos, estabeleceu orientações políticas para a Revolução Cultural. Seu conteúdo revela a maneira pela qual a liderança maoísta transformou divergências políticas e disputas internas em uma campanha de mobilização ideológica contra supostos inimigos da revolução.\nA linguagem utilizada legitimava a intervenção das massas na estrutura partidária, na educação, na cultura e nas instituições estatais. O documento é particularmente importante para compreender a radicalização política de 1966 e a perseguição contra dirigentes, intelectuais, professores e outros grupos considerados representantes de valores burgueses.\nReferência primária:\nCHINESE COMMUNIST PARTY. Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution. 8 August 1966.\nDocumento reproduzido em material didático da Columbia University:\nhttps://www-1.gsb.columbia.edu/ps/cup/sixteen_points.pdf\n1.2. Discursos reservados de Mao Zedong — 1957–1958\nDocumento: The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward.\nOrganizadores: Roderick MacFarquhar, Timothy Cheek e Eugene Wu.\nNatureza: Compilação de discursos, intervenções e registros políticos de Mao Zedong.\nContextualização histórica:\nOs discursos reservados de Mao são importantes porque permitem comparar a retórica pública do governo com as discussões internas da liderança comunista durante a preparação do Grande Salto Adiante.\nA documentação contribui para compreender a centralização das decisões, a pressão política por metas produtivas extraordinárias e a relação entre autoridade pessoal, disciplina partidária e formulação econômica.\nReferência documental:\nMACFARQUHAR, Roderick; CHEEK, Timothy; WU, Eugene (org.). The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward. Cambridge, MA: Harvard University Asia Center, 1989.\nhttps://www.jstor.org/stable/j.ctt1sq5t53\n1.3. Documentação administrativa do Grande Salto Adiante\nAcervo: The Chinese Great Leap Forward Great Famine Database (1958–1962).\nInstituições responsáveis: Universidade Chinesa de Hong Kong e centros de pesquisa associados.\nNatureza: Coleção de fontes primárias.\nDocumentos disponíveis:\nDiretivas do Partido Comunista Chinês.\nRelatórios administrativos internos.\nDiscursos de dirigentes.\nBoletins oficiais.\nRegistros relativos à coletivização agrícola.\nDocumentos sobre aquisição estatal e distribuição de alimentos.\nRelatórios produzidos durante a fome.\nImportância histórica:\nEsse conjunto documental permite investigar como as políticas econômicas foram implementadas e como as informações sobre produção agrícola, abastecimento e mortalidade circulavam dentro da administração chinesa.\nÉ especialmente importante para estudar a distância entre os resultados oficialmente anunciados e as condições concretas enfrentadas pela população.\nReferência do acervo:\nCHINESE UNIVERSITY OF HONG KONG. The Chinese Great Leap Forward Great Famine Database (1958–1962).\nhttps://cup.cuhk.edu.hk/index.php?route=product%2Fproduct&product_id=3231"
    },
    {
      "number": 2,
      "author": "CAMBOJA — KHMER VERMELHO E DEMOCRATIC KAMPUCHEA",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "2.1. Documentação do Centro de Documentação do Camboja\nInstituição: Documentation Center of Cambodia — DC-Cam.\nPeríodo documentado: 1975–1979.\nNatureza: Arquivo documental e testemunhal.\nMateriais preservados:\nCorrespondências oficiais do Partido Comunista do Kampuchea.\nTelegramas entre dirigentes.\nRelatórios de segurança.\nRegistros administrativos.\nFotografias de prisioneiros.\nConfissões produzidas durante interrogatórios.\nDocumentos relativos à prisão de Tuol Sleng, conhecida como S-21.\nEntrevistas com sobreviventes.\nMapas de valas comuns e locais de execução.\nContextualização histórica:\nA documentação do DC-Cam é fundamental para reconstruir o funcionamento do regime do Khmer Vermelho, especialmente suas estruturas de segurança, mecanismos de vigilância, prisões, interrogatórios e execução.\nOs registros devem ser analisados criticamente. As chamadas confissões de prisioneiros, por exemplo, foram frequentemente produzidas sob tortura e coerção. Portanto, não podem ser tratadas automaticamente como relatos verdadeiros dos fatos que atribuíam aos acusados.\nReferências primárias:\nDOCUMENTATION CENTER OF CAMBODIA. Archives and Documents: Democratic Kampuchea, 1975–1979.\nhttps://d.dccam.org/Archives/Documents/Documents.htm\nDOCUMENTATION CENTER OF CAMBODIA. Documentation Projects and Archives.\nhttps://d.dccam.org/Projects/Document_Projects/Documentation.htm\n2.2. Arquivos da prisão S-21 — Tuol Sleng\nInstituição: Tuol Sleng Genocide Museum.\nNatureza: Documentação produzida pelo aparato de segurança do Khmer Vermelho.\nMateriais:\nFotografias dos prisioneiros.\nFichas de identificação.\nRegistros de entrada e saída.\nRelatórios de interrogatório.\nDocumentos administrativos.\nRegistros de execução.\nImportância histórica:\nO arquivo de S-21 permite examinar a organização burocrática da repressão política. A prisão não era apenas um espaço de encarceramento: integrava um sistema de identificação, interrogatório, produção forçada de confissões e eliminação de pessoas consideradas inimigas do regime.\nA documentação evidencia a participação de estruturas administrativas e de segurança na execução das políticas repressivas.\n2.3. Julgamentos das Câmaras Extraordinárias dos Tribunais do Camboja\nInstituição: Extraordinary Chambers in the Courts of Cambodia — ECCC.\nNatureza: Documentação judicial.\nMateriais relevantes:\nAcusações contra dirigentes do Khmer Vermelho.\nDepoimentos de sobreviventes.\nDocumentos do Partido Comunista do Kampuchea.\nProvas relativas às estruturas de segurança.\nDecisões judiciais sobre crimes contra a humanidade e genocídio.\nContextualização jurídica:\nOs julgamentos das ECCC são fundamentais para distinguir as diferentes categorias de crimes cometidos durante o regime.\nA jurisprudência reconheceu genocídio contra os grupos étnicos vietnamita e cham muçulmano. Já o extermínio, a perseguição e outras violências praticadas contra integrantes da população khmer foram enquadrados em outras categorias de crimes, especialmente crimes contra a humanidade, conforme os elementos jurídicos demonstrados nos processos.\nReferências institucionais:\nEXTRAORDINARY CHAMBERS IN THE COURTS OF CAMBODIA. Case 002/19-09-2007: Judgments and Court Documents.\nDOCUMENTATION CENTER OF CAMBODIA. Cambodian Genocide Program.\nhttps://macmillan.yale.edu/gsp/bibliographic-database-cbib",
      "source": "Capítulo 10 — Seção 2: CAMBOJA — KHMER VERMELHO E DEMOCRATIC KAMPUCHEA",
      "analise": "2.1. Documentação do Centro de Documentação do Camboja\nInstituição: Documentation Center of Cambodia — DC-Cam.\nPeríodo documentado: 1975–1979.\nNatureza: Arquivo documental e testemunhal.\nMateriais preservados:\nCorrespondências oficiais do Partido Comunista do Kampuchea.\nTelegramas entre dirigentes.\nRelatórios de segurança.\nRegistros administrativos.\nFotografias de prisioneiros.\nConfissões produzidas durante interrogatórios.\nDocumentos relativos à prisão de Tuol Sleng, conhecida como S-21.\nEntrevistas com sobreviventes.\nMapas de valas comuns e locais de execução.\nContextualização histórica:\nA documentação do DC-Cam é fundamental para reconstruir o funcionamento do regime do Khmer Vermelho, especialmente suas estruturas de segurança, mecanismos de vigilância, prisões, interrogatórios e execução.\nOs registros devem ser analisados criticamente. As chamadas confissões de prisioneiros, por exemplo, foram frequentemente produzidas sob tortura e coerção. Portanto, não podem ser tratadas automaticamente como relatos verdadeiros dos fatos que atribuíam aos acusados.\nReferências primárias:\nDOCUMENTATION CENTER OF CAMBODIA. Archives and Documents: Democratic Kampuchea, 1975–1979.\nhttps://d.dccam.org/Archives/Documents/Documents.htm\nDOCUMENTATION CENTER OF CAMBODIA. Documentation Projects and Archives.\nhttps://d.dccam.org/Projects/Document_Projects/Documentation.htm\n2.2. Arquivos da prisão S-21 — Tuol Sleng\nInstituição: Tuol Sleng Genocide Museum.\nNatureza: Documentação produzida pelo aparato de segurança do Khmer Vermelho.\nMateriais:\nFotografias dos prisioneiros.\nFichas de identificação.\nRegistros de entrada e saída.\nRelatórios de interrogatório.\nDocumentos administrativos.\nRegistros de execução.\nImportância histórica:\nO arquivo de S-21 permite examinar a organização burocrática da repressão política. A prisão não era apenas um espaço de encarceramento: integrava um sistema de identificação, interrogatório, produção forçada de confissões e eliminação de pessoas consideradas inimigas do regime.\nA documentação evidencia a participação de estruturas administrativas e de segurança na execução das políticas repressivas.\n2.3. Julgamentos das Câmaras Extraordinárias dos Tribunais do Camboja\nInstituição: Extraordinary Chambers in the Courts of Cambodia — ECCC.\nNatureza: Documentação judicial.\nMateriais relevantes:\nAcusações contra dirigentes do Khmer Vermelho.\nDepoimentos de sobreviventes.\nDocumentos do Partido Comunista do Kampuchea.\nProvas relativas às estruturas de segurança.\nDecisões judiciais sobre crimes contra a humanidade e genocídio.\nContextualização jurídica:\nOs julgamentos das ECCC são fundamentais para distinguir as diferentes categorias de crimes cometidos durante o regime.\nA jurisprudência reconheceu genocídio contra os grupos étnicos vietnamita e cham muçulmano. Já o extermínio, a perseguição e outras violências praticadas contra integrantes da população khmer foram enquadrados em outras categorias de crimes, especialmente crimes contra a humanidade, conforme os elementos jurídicos demonstrados nos processos.\nReferências institucionais:\nEXTRAORDINARY CHAMBERS IN THE COURTS OF CAMBODIA. Case 002/19-09-2007: Judgments and Court Documents.\nDOCUMENTATION CENTER OF CAMBODIA. Cambodian Genocide Program.\nhttps://macmillan.yale.edu/gsp/bibliographic-database-cbib"
    },
    {
      "number": 3,
      "author": "ETIÓPIA — DERG E TERROR VERMELHO",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "3.1. Relatórios da Anistia Internacional sobre a Etiópia\nInstituição: Amnesty International.\nPeríodo: Década de 1970.\nNatureza: Documentação contemporânea de violações de direitos humanos.\nMateriais registrados:\nPrisões arbitrárias.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nPerseguição política.\nCondições de detenção.\nRelatos de estudantes e opositores presos.\nContextualização histórica:\nOs relatórios contemporâneos da Anistia Internacional são fontes importantes para investigar a repressão política promovida pelo regime militar do Derg.\nSua relevância está no fato de que parte das denúncias foi produzida enquanto os acontecimentos ainda estavam em curso, permitindo confrontar posteriormente os relatos com testemunhos, documentos oficiais e pesquisas históricas.\nReferência primária:\nAMNESTY INTERNATIONAL. Ethiopia: Reports on Human Rights Violations under the Military Government. Década de 1970.\nhttps://www.amnesty.org/ru/wp-content/uploads/2021/06/afr250101978en.pdf\n3.2. Documentação sobre o Terror Vermelho\nNatureza: Relatórios de organizações de direitos humanos, registros administrativos e testemunhos.\nAspectos documentados:\nCampanhas de repressão contra opositores.\nAtuação das estruturas de segurança.\nParticipação de milícias e organizações locais.\nPrisões e interrogatórios.\nExecuções e desaparecimentos.\nImportância histórica:\nA documentação deve ser utilizada para reconstruir a relação entre o governo militar, os organismos de segurança e as estruturas locais de mobilização política.\nÉ importante não reduzir o Terror Vermelho a uma simples campanha de violência espontânea: a pesquisa histórica demonstra a existência de mecanismos institucionais e políticos de repressão, embora a participação dos agentes locais variasse conforme a região.",
      "source": "Capítulo 10 — Seção 3: ETIÓPIA — DERG E TERROR VERMELHO",
      "analise": "3.1. Relatórios da Anistia Internacional sobre a Etiópia\nInstituição: Amnesty International.\nPeríodo: Década de 1970.\nNatureza: Documentação contemporânea de violações de direitos humanos.\nMateriais registrados:\nPrisões arbitrárias.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nPerseguição política.\nCondições de detenção.\nRelatos de estudantes e opositores presos.\nContextualização histórica:\nOs relatórios contemporâneos da Anistia Internacional são fontes importantes para investigar a repressão política promovida pelo regime militar do Derg.\nSua relevância está no fato de que parte das denúncias foi produzida enquanto os acontecimentos ainda estavam em curso, permitindo confrontar posteriormente os relatos com testemunhos, documentos oficiais e pesquisas históricas.\nReferência primária:\nAMNESTY INTERNATIONAL. Ethiopia: Reports on Human Rights Violations under the Military Government. Década de 1970.\nhttps://www.amnesty.org/ru/wp-content/uploads/2021/06/afr250101978en.pdf\n3.2. Documentação sobre o Terror Vermelho\nNatureza: Relatórios de organizações de direitos humanos, registros administrativos e testemunhos.\nAspectos documentados:\nCampanhas de repressão contra opositores.\nAtuação das estruturas de segurança.\nParticipação de milícias e organizações locais.\nPrisões e interrogatórios.\nExecuções e desaparecimentos.\nImportância histórica:\nA documentação deve ser utilizada para reconstruir a relação entre o governo militar, os organismos de segurança e as estruturas locais de mobilização política.\nÉ importante não reduzir o Terror Vermelho a uma simples campanha de violência espontânea: a pesquisa histórica demonstra a existência de mecanismos institucionais e políticos de repressão, embora a participação dos agentes locais variasse conforme a região."
    },
    {
      "number": 4,
      "author": "COREIA DO NORTE — DINASTIA KIM, CAMPOS POLÍTICOS E FOME",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "4.1. Comissão de Inquérito das Nações Unidas — 2014\nDocumento: Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea.\nIdentificação: A/HRC/25/63.\nData: 7 de fevereiro de 2014.\nInstituição: Conselho de Direitos Humanos das Nações Unidas.\nNatureza: Investigação internacional sobre violações sistemáticas de direitos humanos.\nTrecho documental — tradução para o português:\nA Comissão concluiu que determinados padrões de violações eram suficientemente graves para atingir o limiar jurídico dos crimes contra a humanidade.\nPrincipais violações investigadas:\nExtermínio.\nAssassinatos.\nEscravidão.\nTortura.\nPrisões arbitrárias.\nViolência sexual.\nPerseguição política.\nDesaparecimentos forçados.\nFome deliberadamente utilizada como instrumento de controle.\nCampos de prisioneiros políticos.\nContextualização histórica:\nO relatório é uma das principais fontes documentais internacionais para estudar o sistema político norte-coreano e suas estruturas repressivas.\nA Comissão investigou a relação entre o Partido dos Trabalhadores da Coreia, o aparato de segurança, o sistema de campos políticos e o controle exercido sobre a população.\nO documento também analisa a responsabilidade internacional diante das violações sistemáticas praticadas pelo Estado norte-coreano.\nReferência primária:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/63. Geneva, 2014.\nhttps://digitallibrary.un.org/record/766464\nRelatório detalhado:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Detailed Findings of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/CRP.1. 2014.\nhttps://www.refworld.org/reference/countryrep/unhrc/2014/98251\n4.2. Importância documental da Comissão da ONU\nO relatório permite estudar a Coreia do Norte a partir de testemunhos de sobreviventes, depoimentos de desertores, documentação internacional e análise das estruturas estatais.\nDeve ser utilizado com atenção às limitações inerentes à investigação de um país extremamente fechado, especialmente no que diz respeito ao acesso direto aos campos e aos arquivos internos do governo.",
      "source": "Capítulo 10 — Seção 4: COREIA DO NORTE — DINASTIA KIM, CAMPOS POLÍTICOS E FOME",
      "analise": "4.1. Comissão de Inquérito das Nações Unidas — 2014\nDocumento: Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea.\nIdentificação: A/HRC/25/63.\nData: 7 de fevereiro de 2014.\nInstituição: Conselho de Direitos Humanos das Nações Unidas.\nNatureza: Investigação internacional sobre violações sistemáticas de direitos humanos.\nTrecho documental — tradução para o português:\nA Comissão concluiu que determinados padrões de violações eram suficientemente graves para atingir o limiar jurídico dos crimes contra a humanidade.\nPrincipais violações investigadas:\nExtermínio.\nAssassinatos.\nEscravidão.\nTortura.\nPrisões arbitrárias.\nViolência sexual.\nPerseguição política.\nDesaparecimentos forçados.\nFome deliberadamente utilizada como instrumento de controle.\nCampos de prisioneiros políticos.\nContextualização histórica:\nO relatório é uma das principais fontes documentais internacionais para estudar o sistema político norte-coreano e suas estruturas repressivas.\nA Comissão investigou a relação entre o Partido dos Trabalhadores da Coreia, o aparato de segurança, o sistema de campos políticos e o controle exercido sobre a população.\nO documento também analisa a responsabilidade internacional diante das violações sistemáticas praticadas pelo Estado norte-coreano.\nReferência primária:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/63. Geneva, 2014.\nhttps://digitallibrary.un.org/record/766464\nRelatório detalhado:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Detailed Findings of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/CRP.1. 2014.\nhttps://www.refworld.org/reference/countryrep/unhrc/2014/98251\n4.2. Importância documental da Comissão da ONU\nO relatório permite estudar a Coreia do Norte a partir de testemunhos de sobreviventes, depoimentos de desertores, documentação internacional e análise das estruturas estatais.\nDeve ser utilizado com atenção às limitações inerentes à investigação de um país extremamente fechado, especialmente no que diz respeito ao acesso direto aos campos e aos arquivos internos do governo."
    },
    {
      "number": 5,
      "author": "VIETNÃ — CAMPOS DE REEDUCAÇÃO E BOAT PEOPLE",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "5.1. Documentação sobre os campos de reeducação após 1975\nPeríodo: A partir de 1975.\nNatureza: Registros governamentais, testemunhos de ex-prisioneiros, entrevistas e documentação produzida por organizações internacionais.\nAspectos investigados:\nInternamento de antigos militares sul-vietnamitas.\nDetenção de funcionários do antigo governo.\nProgramas de reeducação política.\nTrabalho obrigatório.\nSeparação familiar.\nCondições de sobrevivência nos campos.\nLibertação e permanência prolongada de determinados detidos.\nContextualização histórica:\nApós a queda de Saigon, em abril de 1975, o novo governo vietnamita implementou programas de reeducação destinados a antigos integrantes das estruturas políticas, administrativas e militares do Vietnã do Sul.\nA documentação de sobreviventes permite investigar a experiência concreta do internamento, os períodos de detenção e as consequências sociais e familiares.\nReferência de pesquisa:\nNGUYEN, Nathalie. Vietnam's Re-education Camps after 1975: Narratives of Detainees.\nMonash University.\n5.2. Documentação sobre os Boat People\nNatureza: Testemunhos de refugiados, registros de organismos internacionais e estudos sobre deslocamento forçado.\nAspectos documentados:\nFuga marítima de cidadãos vietnamitas.\nPerigos das travessias.\nNaufrágios e ataques de piratas.\nCampos de refugiados.\nProcessos de reassentamento.\nSeparação de famílias.\nMigração para países da América do Norte, Europa e Oceania.\nImportância histórica:\nOs testemunhos dos refugiados são essenciais para compreender a crise migratória vietnamita posterior a 1975.\nÉ necessário distinguir as diferentes motivações de saída: perseguição política, insegurança econômica, reunificação familiar, dificuldades de sobrevivência e medo de represálias.\nReferência de pesquisa:\nESPIRITU, Yến Lê. Body Counts: The Vietnam War and Militarized Refuge(es). Berkeley: University of California Press, 2014.",
      "source": "Capítulo 10 — Seção 5: VIETNÃ — CAMPOS DE REEDUCAÇÃO E BOAT PEOPLE",
      "analise": "5.1. Documentação sobre os campos de reeducação após 1975\nPeríodo: A partir de 1975.\nNatureza: Registros governamentais, testemunhos de ex-prisioneiros, entrevistas e documentação produzida por organizações internacionais.\nAspectos investigados:\nInternamento de antigos militares sul-vietnamitas.\nDetenção de funcionários do antigo governo.\nProgramas de reeducação política.\nTrabalho obrigatório.\nSeparação familiar.\nCondições de sobrevivência nos campos.\nLibertação e permanência prolongada de determinados detidos.\nContextualização histórica:\nApós a queda de Saigon, em abril de 1975, o novo governo vietnamita implementou programas de reeducação destinados a antigos integrantes das estruturas políticas, administrativas e militares do Vietnã do Sul.\nA documentação de sobreviventes permite investigar a experiência concreta do internamento, os períodos de detenção e as consequências sociais e familiares.\nReferência de pesquisa:\nNGUYEN, Nathalie. Vietnam's Re-education Camps after 1975: Narratives of Detainees.\nMonash University.\n5.2. Documentação sobre os Boat People\nNatureza: Testemunhos de refugiados, registros de organismos internacionais e estudos sobre deslocamento forçado.\nAspectos documentados:\nFuga marítima de cidadãos vietnamitas.\nPerigos das travessias.\nNaufrágios e ataques de piratas.\nCampos de refugiados.\nProcessos de reassentamento.\nSeparação de famílias.\nMigração para países da América do Norte, Europa e Oceania.\nImportância histórica:\nOs testemunhos dos refugiados são essenciais para compreender a crise migratória vietnamita posterior a 1975.\nÉ necessário distinguir as diferentes motivações de saída: perseguição política, insegurança econômica, reunificação familiar, dificuldades de sobrevivência e medo de represálias.\nReferência de pesquisa:\nESPIRITU, Yến Lê. Body Counts: The Vietnam War and Militarized Refuge(es). Berkeley: University of California Press, 2014."
    },
    {
      "number": 6,
      "author": "ANGOLA — MPLA E O 27 DE MAIO DE 1977",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "6.1. Documentação sobre o 27 de Maio de 1977\nNatureza: Documentos partidários, relatos de sobreviventes, testemunhos, pesquisas históricas e registros posteriores de memória e reconciliação.\nAspectos investigados:\nDisputas internas no MPLA.\nConflitos políticos posteriores à independência.\nPrisões e perseguições.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nExpurgos internos.\nContextualização histórica:\nO 27 de Maio de 1977 permanece um dos episódios mais controversos e dolorosos da história contemporânea angolana.\nA interpretação dos acontecimentos envolve disputas sobre a natureza da mobilização, a existência de uma tentativa de golpe e a extensão da repressão que se seguiu.\nA documentação disponível demonstra a ocorrência de uma violenta campanha repressiva, mas os números de mortos e desaparecidos continuam sendo objeto de controvérsia historiográfica.\nReferências de pesquisa:\nSILVA, Giselda Brito. O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977. 2023.\nPAWSON, Lara. In the Name of the People: Angola's Forgotten Massacre. London: I.B. Tauris, 2014.\n6.2. Fontes para investigação\nO estudo do episódio deve confrontar:\nDocumentos do MPLA.\nTestemunhos de sobreviventes.\nRelatos de familiares de desaparecidos.\nPesquisas acadêmicas sobre a repressão.\nDocumentos produzidos por organismos de direitos humanos.\nEstudos sobre memória e reconciliação nacional.\nA ausência de um arquivo estatal integralmente aberto e de uma reconstrução consensual dos acontecimentos exige cautela na apresentação de números e responsabilidades individuais.",
      "source": "Capítulo 10 — Seção 6: ANGOLA — MPLA E O 27 DE MAIO DE 1977",
      "analise": "6.1. Documentação sobre o 27 de Maio de 1977\nNatureza: Documentos partidários, relatos de sobreviventes, testemunhos, pesquisas históricas e registros posteriores de memória e reconciliação.\nAspectos investigados:\nDisputas internas no MPLA.\nConflitos políticos posteriores à independência.\nPrisões e perseguições.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nExpurgos internos.\nContextualização histórica:\nO 27 de Maio de 1977 permanece um dos episódios mais controversos e dolorosos da história contemporânea angolana.\nA interpretação dos acontecimentos envolve disputas sobre a natureza da mobilização, a existência de uma tentativa de golpe e a extensão da repressão que se seguiu.\nA documentação disponível demonstra a ocorrência de uma violenta campanha repressiva, mas os números de mortos e desaparecidos continuam sendo objeto de controvérsia historiográfica.\nReferências de pesquisa:\nSILVA, Giselda Brito. O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977. 2023.\nPAWSON, Lara. In the Name of the People: Angola's Forgotten Massacre. London: I.B. Tauris, 2014.\n6.2. Fontes para investigação\nO estudo do episódio deve confrontar:\nDocumentos do MPLA.\nTestemunhos de sobreviventes.\nRelatos de familiares de desaparecidos.\nPesquisas acadêmicas sobre a repressão.\nDocumentos produzidos por organismos de direitos humanos.\nEstudos sobre memória e reconciliação nacional.\nA ausência de um arquivo estatal integralmente aberto e de uma reconstrução consensual dos acontecimentos exige cautela na apresentação de números e responsabilidades individuais."
    },
    {
      "number": 7,
      "author": "MOÇAMBIQUE — FRELIMO, CAMPOS DE REEDUCAÇÃO E OPERAÇÃO PRODUÇÃO",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "7.1. Documentação sobre os campos de reeducação\nPeríodo: Principalmente a partir de 1974–1975.\nNatureza: Documentos administrativos, discursos políticos, registros governamentais, testemunhos e pesquisas históricas.\nAspectos investigados:\nPolítica de transformação socialista.\nCampanhas de reeducação política.\nEnvio compulsório de pessoas para campos.\nControle de comportamentos considerados incompatíveis com a nova sociedade.\nRelação entre disciplina política e construção do Estado.\nContextualização histórica:\nApós a independência, a FRELIMO procurou construir um Estado socialista e transformar profundamente as estruturas sociais herdadas do colonialismo português.\nOs campos de reeducação foram apresentados como instrumentos de transformação política e social. Na prática, a experiência de muitos detidos envolveu privação de liberdade, coerção e condições difíceis de sobrevivência.\nReferência de pesquisa:\nMACHAVA, Benedito. “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”. The Journal of African History, 2019.\n7.2. Operação Produção — 1983\nNatureza: Política estatal de deslocamento compulsório.\nAspectos documentados:\nTransferência de pessoas das cidades para regiões rurais.\nControle da população urbana.\nDisciplina do trabalho.\nReorganização territorial.\nRelação entre planejamento socialista e coerção estatal.\nContextualização histórica:\nA Operação Produção revela como projetos de reorganização econômica e social podiam ser implementados por meio de medidas coercitivas.\nSeu estudo deve considerar simultaneamente a crise econômica, as dificuldades de construção do Estado, a guerra civil e a concepção política de transformação social adotada pela liderança da FRELIMO.\nReferências de pesquisa:\nMACHAVA, Benedito. The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990. Athens: Ohio University Press, 2024.\nQUEMBO, Carlos. Poder do Poder: Operação Produção e a reorganização social em Moçambique.",
      "source": "Capítulo 10 — Seção 7: MOÇAMBIQUE — FRELIMO, CAMPOS DE REEDUCAÇÃO E OPERAÇÃO PRODUÇÃO",
      "analise": "7.1. Documentação sobre os campos de reeducação\nPeríodo: Principalmente a partir de 1974–1975.\nNatureza: Documentos administrativos, discursos políticos, registros governamentais, testemunhos e pesquisas históricas.\nAspectos investigados:\nPolítica de transformação socialista.\nCampanhas de reeducação política.\nEnvio compulsório de pessoas para campos.\nControle de comportamentos considerados incompatíveis com a nova sociedade.\nRelação entre disciplina política e construção do Estado.\nContextualização histórica:\nApós a independência, a FRELIMO procurou construir um Estado socialista e transformar profundamente as estruturas sociais herdadas do colonialismo português.\nOs campos de reeducação foram apresentados como instrumentos de transformação política e social. Na prática, a experiência de muitos detidos envolveu privação de liberdade, coerção e condições difíceis de sobrevivência.\nReferência de pesquisa:\nMACHAVA, Benedito. “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”. The Journal of African History, 2019.\n7.2. Operação Produção — 1983\nNatureza: Política estatal de deslocamento compulsório.\nAspectos documentados:\nTransferência de pessoas das cidades para regiões rurais.\nControle da população urbana.\nDisciplina do trabalho.\nReorganização territorial.\nRelação entre planejamento socialista e coerção estatal.\nContextualização histórica:\nA Operação Produção revela como projetos de reorganização econômica e social podiam ser implementados por meio de medidas coercitivas.\nSeu estudo deve considerar simultaneamente a crise econômica, as dificuldades de construção do Estado, a guerra civil e a concepção política de transformação social adotada pela liderança da FRELIMO.\nReferências de pesquisa:\nMACHAVA, Benedito. The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990. Athens: Ohio University Press, 2024.\nQUEMBO, Carlos. Poder do Poder: Operação Produção e a reorganização social em Moçambique."
    },
    {
      "number": 8,
      "author": "CUBA — REVOLUÇÃO, PARTIDO ÚNICO E REPRESSÃO POLÍTICA",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "8.1. Constituição cubana de 1976\nDocumento: Constituição da República de Cuba.\nData: 1976.\nNatureza: Documento constitucional.\nImportância histórica:\nA Constituição de 1976 formalizou a estrutura política socialista cubana e consolidou institucionalmente o papel dirigente do Partido Comunista.\nÉ uma fonte fundamental para investigar a organização constitucional do Estado, a relação entre partido e governo e a concepção oficial de soberania popular.\nReferência primária:\nREPÚBLICA DE CUBA. Constitución de la República de Cuba. 1976.\n8.2. Documentação sobre a Revolução Cubana\nFontes relevantes:\nDiscursos de Fidel Castro.\nDocumentos do Movimento 26 de Julho.\nDeclaração de Havana.\nDocumentos do Partido Comunista de Cuba.\nConstituição de 1976.\nDocumentos relativos à alfabetização e às reformas sociais.\nRelatórios de organizações internacionais sobre direitos humanos.\nContextualização histórica:\nEssas fontes permitem examinar tanto a construção da legitimidade revolucionária quanto a consolidação do sistema de partido único.\nA investigação deve considerar as reformas sociais promovidas pelo governo, especialmente nas áreas de educação e saúde, e também a censura, as restrições à oposição, as prisões políticas e o exílio.",
      "source": "Capítulo 10 — Seção 8: CUBA — REVOLUÇÃO, PARTIDO ÚNICO E REPRESSÃO POLÍTICA",
      "analise": "8.1. Constituição cubana de 1976\nDocumento: Constituição da República de Cuba.\nData: 1976.\nNatureza: Documento constitucional.\nImportância histórica:\nA Constituição de 1976 formalizou a estrutura política socialista cubana e consolidou institucionalmente o papel dirigente do Partido Comunista.\nÉ uma fonte fundamental para investigar a organização constitucional do Estado, a relação entre partido e governo e a concepção oficial de soberania popular.\nReferência primária:\nREPÚBLICA DE CUBA. Constitución de la República de Cuba. 1976.\n8.2. Documentação sobre a Revolução Cubana\nFontes relevantes:\nDiscursos de Fidel Castro.\nDocumentos do Movimento 26 de Julho.\nDeclaração de Havana.\nDocumentos do Partido Comunista de Cuba.\nConstituição de 1976.\nDocumentos relativos à alfabetização e às reformas sociais.\nRelatórios de organizações internacionais sobre direitos humanos.\nContextualização histórica:\nEssas fontes permitem examinar tanto a construção da legitimidade revolucionária quanto a consolidação do sistema de partido único.\nA investigação deve considerar as reformas sociais promovidas pelo governo, especialmente nas áreas de educação e saúde, e também a censura, as restrições à oposição, as prisões políticas e o exílio."
    },
    {
      "number": 9,
      "author": "NICARÁGUA — REVOLUÇÃO SANDINISTA E GOVERNO DA FSLN",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "9.1. Programa histórico da Frente Sandinista de Libertação Nacional\nInstituição: Frente Sandinista de Libertação Nacional — FSLN.\nPeríodo de referência: Revolução de 1979 e consolidação do governo sandinista.\nNatureza: Documento político-programático.\nImportância histórica:\nO programa político sandinista permite compreender a concepção de transformação social defendida pela FSLN, incluindo a reforma agrária, a alfabetização, a reorganização econômica e a construção de um Estado pós-ditadura.\nA documentação deve ser confrontada com os atos concretos do governo, especialmente no que diz respeito à liberdade de imprensa, à oposição política, aos conflitos com grupos indígenas e à guerra contra os Contras.\n9.2. Documentação sobre os povos indígenas Miskito\nNatureza: Relatórios de direitos humanos, testemunhos e documentação internacional.\nAspectos investigados:\nConflitos entre o governo sandinista e comunidades indígenas.\nDeslocamentos populacionais.\nOperações militares.\nRestrições à autonomia comunitária.\nRelação entre a guerra civil e os direitos dos povos indígenas.\nContextualização histórica:\nA questão Miskito evidencia as tensões entre o projeto revolucionário sandinista e as reivindicações de autonomia de comunidades indígenas.\nA análise deve considerar também a guerra financiada e apoiada pelos Estados Unidos contra o governo sandinista, sem utilizar esse contexto para apagar as violações cometidas pelas próprias autoridades nicaraguenses.",
      "source": "Capítulo 10 — Seção 9: NICARÁGUA — REVOLUÇÃO SANDINISTA E GOVERNO DA FSLN",
      "analise": "9.1. Programa histórico da Frente Sandinista de Libertação Nacional\nInstituição: Frente Sandinista de Libertação Nacional — FSLN.\nPeríodo de referência: Revolução de 1979 e consolidação do governo sandinista.\nNatureza: Documento político-programático.\nImportância histórica:\nO programa político sandinista permite compreender a concepção de transformação social defendida pela FSLN, incluindo a reforma agrária, a alfabetização, a reorganização econômica e a construção de um Estado pós-ditadura.\nA documentação deve ser confrontada com os atos concretos do governo, especialmente no que diz respeito à liberdade de imprensa, à oposição política, aos conflitos com grupos indígenas e à guerra contra os Contras.\n9.2. Documentação sobre os povos indígenas Miskito\nNatureza: Relatórios de direitos humanos, testemunhos e documentação internacional.\nAspectos investigados:\nConflitos entre o governo sandinista e comunidades indígenas.\nDeslocamentos populacionais.\nOperações militares.\nRestrições à autonomia comunitária.\nRelação entre a guerra civil e os direitos dos povos indígenas.\nContextualização histórica:\nA questão Miskito evidencia as tensões entre o projeto revolucionário sandinista e as reivindicações de autonomia de comunidades indígenas.\nA análise deve considerar também a guerra financiada e apoiada pelos Estados Unidos contra o governo sandinista, sem utilizar esse contexto para apagar as violações cometidas pelas próprias autoridades nicaraguenses."
    }
  ],
  "syntheses": [
    {
      "number": 1,
      "authorOrSchool": "CHINA — GRANDE SALTO ADIANTE E REVOLUÇÃO CULTURAL",
      "synthesisText": "10.1. Frank Dikötter\nObra: Mao's Great Famine: The History of China's Most Devastating Catastrophe, 1958–1962.\nEditora: Walker & Company, 2010.\nContribuição:\nDikötter investiga a fome associada ao Grande Salto Adiante a partir de documentação de arquivos chineses. Sua pesquisa enfatiza a violência institucional, as requisições de alimentos, a coerção administrativa e as consequências humanas das políticas econômicas.\nSua estimativa de mortalidade está entre as mais elevadas da historiografia. Deve ser confrontada com outras pesquisas demográficas e documentais, pois as estimativas variam conforme os métodos e os registros utilizados.\n10.2. Roderick MacFarquhar\nObra: The Origins of the Cultural Revolution.\nEditora: Oxford University Press.\nContribuição:\nMacFarquhar é uma referência fundamental para compreender as disputas internas do Partido Comunista Chinês, as motivações políticas de Mao e o processo de radicalização que culminou na Revolução Cultural.\n10.3. Yang Jisheng\nObra: Tombstone: The Great Chinese Famine, 1958–1962.\nContribuição:\nYang Jisheng apresenta uma investigação sobre a fome chinesa a partir de documentação, estatísticas e testemunhos. Sua obra é particularmente importante para o estudo da relação entre decisões políticas, coletivização e mortalidade.\n10.4. Timothy Cheek\nObra: Estudos sobre Mao Zedong, fontes documentais e história política da China contemporânea.\nContribuição:\nCheek contribui para a crítica documental dos discursos e registros políticos de Mao, discutindo a autenticidade, a origem e os limites interpretativos das fontes.",
      "supportingReference": "Capítulo 10 — Seção 10"
    },
    {
      "number": 2,
      "authorOrSchool": "CAMBOJA — POL POT E O KHMER VERMELHO",
      "synthesisText": "11.1. Ben Kiernan\nObra: The Pol Pot Regime: Race, Power, and Genocide in Cambodia under the Khmer Rouge, 1975–79.\nEditora: Yale University Press, 2008.\nContribuição:\nKiernan é um dos principais pesquisadores do regime do Khmer Vermelho. Sua obra examina a formação ideológica do movimento, a reorganização social, a perseguição de grupos populacionais e a violência política.\nO autor também investiga o componente étnico da violência, especialmente a perseguição contra vietnamitas e cham.\n11.2. David Chandler\nObra: Voices from S-21: Terror and History in Pol Pot's Secret Prison.\nEditora: University of California Press, 1999.\nContribuição:\nChandler analisa os arquivos da prisão S-21 e a estrutura burocrática do terror. Seu trabalho permite compreender como a documentação produzida pelo aparato repressivo pode ser utilizada para reconstruir o funcionamento de uma instituição de encarceramento e execução.\n11.3. Elizabeth Becker\nObra: When the War Was Over: Cambodia and the Khmer Rouge Revolution.\nEditora: PublicAffairs.\nContribuição:\nBecker investiga a revolução cambojana, a ascensão do Khmer Vermelho e as consequências sociais e políticas do regime.\n11.4. Craig Etcheson\nObra: After the Killing Fields: Lessons from the Cambodian Genocide.\nEditora: Praeger, 2005.\nContribuição:\nEtcheson examina a documentação, a justiça de transição e os esforços de reconstrução da memória histórica após o genocídio cambojano.",
      "supportingReference": "Capítulo 10 — Seção 11"
    },
    {
      "number": 3,
      "authorOrSchool": "ETIÓPIA — DERG E TERROR VERMELHO",
      "synthesisText": "12.1. Jacob Wiebel\nObra: “The Ethiopian Red Terror”.\nPublicação: Oxford Research Encyclopedia of African History, 2017.\nContribuição:\nWiebel analisa o Terror Vermelho como um processo de violência política e intercomunitária, destacando a atuação do regime militar, dos organismos de segurança e das milícias.\nSua pesquisa também chama atenção para as dificuldades de estabelecer números definitivos de vítimas e para a necessidade de diferenciar o Terror Vermelho de outros conflitos ocorridos simultaneamente na Etiópia.\n12.2. Bahru Zewde\nObra: Estudos sobre a história contemporânea da Etiópia e o Terror Vermelho.\nContribuição:\nZewde oferece uma perspectiva histórica sobre a revolução de 1974, a formação do Derg e as transformações políticas que levaram à repressão.\n12.3. Teshome Debasu\nObra: Political Violence During the Därg Regime: Red Terror in Däbrä Marqos Town, 1977–1978.\nInstituição: Addis Ababa University, 2019.\nContribuição:\nA pesquisa examina a repressão em uma localidade específica e ajuda a compreender a dimensão territorial do Terror Vermelho, incluindo a atuação de estruturas de segurança e instituições locais.",
      "supportingReference": "Capítulo 10 — Seção 12"
    },
    {
      "number": 4,
      "authorOrSchool": "COREIA DO NORTE — ESTADO TOTALITÁRIO, CAMPOS POLÍTICOS E FOME",
      "synthesisText": "13.1. Comissão de Inquérito das Nações Unidas\nObra: Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea.\nInstituição: Conselho de Direitos Humanos da ONU, 2014.\nContribuição:\nO relatório apresenta uma investigação internacional sobre o sistema de repressão norte-coreano, incluindo campos de prisioneiros políticos, desaparecimentos, tortura, controle da população e violações sistemáticas.\nEmbora seja uma fonte institucional e não uma monografia historiográfica, sua documentação constitui referência essencial para o capítulo.\n13.2. Andrei Lankov\nObras: Estudos sobre a história política e a sociedade da Coreia do Norte.\nContribuição:\nLankov investiga a formação do Estado norte-coreano, a consolidação da dinastia Kim, a estrutura política e as transformações da sociedade norte-coreana.\n13.3. Bradley K. Martin\nObra: Under the Loving Care of the Fatherly Leader: North Korea and the Kim Dynasty.\nEditora: Thomas Dunne Books, 2004.\nContribuição:\nMartin apresenta uma investigação extensa sobre a formação da dinastia Kim e o desenvolvimento do sistema político norte-coreano.\n13.4. Stephan Haggard e Marcus Noland\nObra: Famine in North Korea: Markets, Aid, and Reform.\nEditora: Columbia University Press, 2007.\nContribuição:\nOs autores estudam a fome da década de 1990, as respostas governamentais, os mercados informais e a assistência internacional.",
      "supportingReference": "Capítulo 10 — Seção 13"
    },
    {
      "number": 5,
      "authorOrSchool": "VIETNÃ — REEDUCAÇÃO E REFUGIADOS",
      "synthesisText": "14.1. Nathalie Nguyen\nPesquisa: Vietnam's Re-education Camps after 1975: Narratives of Detainees.\nInstituição: Monash University.\nContribuição:\nA pesquisa utiliza narrativas de ex-detidos para compreender a experiência dos campos de reeducação após a vitória comunista em 1975.\n14.2. Yến Lê Espiritu\nObra: Body Counts: The Vietnam War and Militarized Refuge(es).\nEditora: University of California Press, 2014.\nContribuição:\nEspiritu analisa a experiência dos refugiados vietnamitas, a militarização da condição de refugiado e a maneira pela qual a guerra continuou a produzir consequências sociais e políticas após seu encerramento formal.\n14.3. Tuan Hoang\nPesquisa: Estudos sobre a diáspora vietnamita e a memória da guerra.\nContribuição:\nHoang contribui para compreender a formação da diáspora vietnamita e a pluralidade das experiências de deslocamento, exílio e reassentamento.",
      "supportingReference": "Capítulo 10 — Seção 14"
    },
    {
      "number": 6,
      "authorOrSchool": "ANGOLA — MPLA E O 27 DE MAIO DE 1977",
      "synthesisText": "15.1. Lara Pawson\nObra: In the Name of the People: Angola's Forgotten Massacre.\nEditora: I.B. Tauris, 2014.\nContribuição:\nPawson investiga o 27 de Maio de 1977 e a memória da repressão que se seguiu. Sua pesquisa é importante para compreender o impacto do episódio sobre a sociedade angolana e as dificuldades de reconstrução histórica em contextos de silêncio político.\n15.2. Giselda Brito Silva\nPesquisa: “O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977”.\nAno: 2023.\nContribuição:\nA autora examina a formação do controle político do MPLA, a repressão dos discursos de oposição e o contexto do 27 de Maio.\n15.3. Estudos sobre memória, reconciliação e violência política em Angola\nContribuição:\nPesquisas sobre a reconciliação nacional e a memória do conflito angolano ajudam a compreender as disputas sobre a interpretação dos acontecimentos e a ausência de consenso sobre o número de vítimas.",
      "supportingReference": "Capítulo 10 — Seção 15"
    },
    {
      "number": 7,
      "authorOrSchool": "MOÇAMBIQUE — FRELIMO E O ESTADO SOCIALISTA",
      "synthesisText": "16.1. Benedito Machava\nObra: The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990.\nEditora: Ohio University Press, 2024.\nContribuição:\nMachava investiga os campos de reeducação, as políticas de punição e a construção do Estado socialista moçambicano.\nSua pesquisa é especialmente relevante por demonstrar a tensão entre a promessa de transformação social e as práticas de coerção e encarceramento.\n16.2. Benedito Machava\nArtigo: “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”.\nPublicação: The Journal of African History, 2019.\nContribuição:\nO artigo analisa a relação entre os campos de reeducação, a austeridade econômica e a formação de um sistema de controle estatal.\n16.3. Carlos Quembo\nObra: Poder do Poder: Operação Produção e a reorganização social em Moçambique.\nContribuição:\nA pesquisa contribui para o estudo da Operação Produção e dos mecanismos de reorganização social implementados pelo governo moçambicano.",
      "supportingReference": "Capítulo 10 — Seção 16"
    },
    {
      "number": 8,
      "authorOrSchool": "CUBA — REVOLUÇÃO E CONSOLIDAÇÃO DO PARTIDO ÚNICO",
      "synthesisText": "17.1. Luis Martínez-Fernández\nObra: Revolutionary Cuba: A History.\nContribuição:\nMartínez-Fernández apresenta uma interpretação histórica abrangente da Revolução Cubana, abordando a reforma agrária, as campanhas de alfabetização, as políticas sociais, a consolidação do partido único, a repressão política e os movimentos de exílio.\nSua pesquisa é importante porque permite compreender as realizações sociais e as restrições políticas dentro de uma mesma análise histórica.\n17.2. Marifeli Pérez-Stable\nObra: The Cuban Revolution: Origins, Course, and Legacy.\nEditora: Oxford University Press.\nContribuição:\nPérez-Stable analisa as origens da revolução, sua trajetória institucional e as transformações da sociedade cubana.\n17.3. Samuel Farber\nObras: Estudos sobre a Revolução Cubana e a formação do sistema político pós-1959.\nContribuição:\nFarber apresenta uma interpretação crítica da organização política cubana, com atenção à concentração do poder, à participação popular e às relações entre partido e sociedade.",
      "supportingReference": "Capítulo 10 — Seção 17"
    },
    {
      "number": 9,
      "authorOrSchool": "NICARÁGUA — REVOLUÇÃO SANDINISTA",
      "synthesisText": "18.1. Thomas W. Walker\nObra: Nicaragua: Living in the Shadow of the Eagle.\nContribuição:\nWalker examina a história política nicaraguense, a Revolução Sandinista, a intervenção dos Estados Unidos e os conflitos internos do país.\n18.2. Robert S. Leiken\nObra: Estudos sobre a Revolução Sandinista e a política internacional da América Central.\nContribuição:\nSeus trabalhos ajudam a compreender a relação entre o governo sandinista, a oposição interna e a conjuntura da Guerra Fria.\n18.3. Human Rights Watch\nDocumentação: Relatórios sobre direitos humanos na América Central e na Nicarágua.\nContribuição:\nOs relatórios permitem investigar denúncias de violações de direitos humanos, conflitos com comunidades indígenas e restrições políticas durante a década de 1980.",
      "supportingReference": "Capítulo 10 — Seção 18"
    }
  ],
  "referenceCategories": [
    {
      "category": "CHINA",
      "items": [
        "CHEEK, Timothy. Estudos sobre Mao Zedong e a história política chinesa.\nDIKÖTTER, Frank. Mao's Great Famine: The History of China's Most Devastating Catastrophe, 1958–1962. New York: Walker & Company, 2010.\nMACFARQUHAR, Roderick. The Origins of the Cultural Revolution. Oxford: Oxford University Press.\nMACFARQUHAR, Roderick; CHEEK, Timothy; WU, Eugene (org.). The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward. Cambridge, MA: Harvard University Asia Center, 1989.\nYANG, Jisheng. Tombstone: The Great Chinese Famine, 1958–1962."
      ]
    },
    {
      "category": "CAMBOJA",
      "items": [
        "BECKER, Elizabeth. When the War Was Over: Cambodia and the Khmer Rouge Revolution. New York: PublicAffairs.\nCHANDLER, David. Voices from S-21: Terror and History in Pol Pot's Secret Prison. Berkeley: University of California Press, 1999.\nETCHESON, Craig. After the Killing Fields: Lessons from the Cambodian Genocide. Westport: Praeger, 2005.\nKIERNAN, Ben. The Pol Pot Regime: Race, Power, and Genocide in Cambodia under the Khmer Rouge, 1975–79. New Haven: Yale University Press, 2008."
      ]
    },
    {
      "category": "ETIÓPIA",
      "items": [
        "WIEBEL, Jacob. “The Ethiopian Red Terror”. Oxford Research Encyclopedia of African History, 2017.\nTESHOME, Debasu. Political Violence During the Därg Regime: Red Terror in Däbrä Marqos Town, 1977–1978. Addis Ababa University, 2019.\nZEWDE, Bahru. Estudos sobre a história contemporânea da Etiópia.\nAMNESTY INTERNATIONAL. Relatórios sobre violações de direitos humanos na Etiópia durante o regime militar."
      ]
    },
    {
      "category": "COREIA DO NORTE",
      "items": [
        "HAGGARD, Stephan; NOLAND, Marcus. Famine in North Korea: Markets, Aid, and Reform. New York: Columbia University Press, 2007.\nLANKOV, Andrei. Estudos sobre a história política da Coreia do Norte.\nMARTIN, Bradley K. Under the Loving Care of the Fatherly Leader: North Korea and the Kim Dynasty. New York: Thomas Dunne Books, 2004.\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/63, 2014."
      ]
    },
    {
      "category": "VIETNÃ",
      "items": [
        "ESPIRITU, Yến Lê. Body Counts: The Vietnam War and Militarized Refuge(es). Berkeley: University of California Press, 2014.\nNGUYEN, Nathalie. Vietnam's Re-education Camps after 1975: Narratives of Detainees. Monash University.\nHOANG, Tuan. Estudos sobre a diáspora vietnamita e a memória da Guerra do Vietnã."
      ]
    },
    {
      "category": "ANGOLA",
      "items": [
        "PAWSON, Lara. In the Name of the People: Angola's Forgotten Massacre. London: I.B. Tauris, 2014.\nSILVA, Giselda Brito. “O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977”. 2023."
      ]
    },
    {
      "category": "MOÇAMBIQUE",
      "items": [
        "MACHAVA, Benedito. “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”. The Journal of African History, 2019.\nMACHAVA, Benedito. The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990. Athens: Ohio University Press, 2024.\nQUEMBO, Carlos. Poder do Poder: Operação Produção e a reorganização social em Moçambique."
      ]
    },
    {
      "category": "CUBA",
      "items": [
        "FARBER, Samuel. Estudos sobre a Revolução Cubana e o sistema político pós-1959.\nMARTÍNEZ-FERNÁNDEZ, Luis. Revolutionary Cuba: A History.\nPÉREZ-STABLE, Marifeli. The Cuban Revolution: Origins, Course, and Legacy. Oxford: Oxford University Press.\nREPÚBLICA DE CUBA. Constitución de la República de Cuba. 1976."
      ]
    },
    {
      "category": "NICARÁGUA",
      "items": [
        "WALKER, Thomas W. Nicaragua: Living in the Shadow of the Eagle.\nLEIKEN, Robert S. Estudos sobre a Revolução Sandinista e a política da América Central.\nHUMAN RIGHTS WATCH. Relatórios sobre direitos humanos na América Central e na Nicarágua."
      ]
    }
  ],
  "consensosAcademicos": "Consenso em torno da natureza autoritária dos regimes de partido único, da concentração extrema do poder estatal e do custo humano avassalador decorrente de políticas de coletivização forçada, expurgos e fomes coletivas.",
  "controversiasELimitacoesDasFontes": "Limitações no acesso irrestrito a arquivos centrais de segurança de Estado e debates historiográficos sobre a intencionalidade deliberada de determinadas fomes em comparação com falhas e rigores burocráticos e administrativos."
},
  111: {
  "title": "REGISTRO DE CITAÇÕES Nº 10 — O COMUNISMO INTERNACIONAL: REGIMES, REVOLUÇÕES E CATÁSTROFES HUMANITÁRIAS",
  "citations": [
    {
      "number": 1,
      "author": "CHINA — MAOÍSMO, GRANDE SALTO ADIANTE E REVOLUÇÃO CULTURAL",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "1.1. Decisão do Comitê Central do Partido Comunista Chinês — 1966\nDocumento: Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution.\nData: 8 de agosto de 1966.\nNatureza: Documento político oficial do Partido Comunista Chinês.\nTrecho documental — tradução para o português:\n“O objetivo atual é lutar contra e esmagar aquelas pessoas em posições de autoridade que estão seguindo o caminho capitalista.”\nContextualização histórica:\nO documento, conhecido como os Dezesseis Pontos, estabeleceu orientações políticas para a Revolução Cultural. Seu conteúdo revela a maneira pela qual a liderança maoísta transformou divergências políticas e disputas internas em uma campanha de mobilização ideológica contra supostos inimigos da revolução.\nA linguagem utilizada legitimava a intervenção das massas na estrutura partidária, na educação, na cultura e nas instituições estatais. O documento é particularmente importante para compreender a radicalização política de 1966 e a perseguição contra dirigentes, intelectuais, professores e outros grupos considerados representantes de valores burgueses.\nReferência primária:\nCHINESE COMMUNIST PARTY. Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution. 8 August 1966.\nDocumento reproduzido em material didático da Columbia University:\nhttps://www-1.gsb.columbia.edu/ps/cup/sixteen_points.pdf\n1.2. Discursos reservados de Mao Zedong — 1957–1958\nDocumento: The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward.\nOrganizadores: Roderick MacFarquhar, Timothy Cheek e Eugene Wu.\nNatureza: Compilação de discursos, intervenções e registros políticos de Mao Zedong.\nContextualização histórica:\nOs discursos reservados de Mao são importantes porque permitem comparar a retórica pública do governo com as discussões internas da liderança comunista durante a preparação do Grande Salto Adiante.\nA documentação contribui para compreender a centralização das decisões, a pressão política por metas produtivas extraordinárias e a relação entre autoridade pessoal, disciplina partidária e formulação econômica.\nReferência documental:\nMACFARQUHAR, Roderick; CHEEK, Timothy; WU, Eugene (org.). The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward. Cambridge, MA: Harvard University Asia Center, 1989.\nhttps://www.jstor.org/stable/j.ctt1sq5t53\n1.3. Documentação administrativa do Grande Salto Adiante\nAcervo: The Chinese Great Leap Forward Great Famine Database (1958–1962).\nInstituições responsáveis: Universidade Chinesa de Hong Kong e centros de pesquisa associados.\nNatureza: Coleção de fontes primárias.\nDocumentos disponíveis:\nDiretivas do Partido Comunista Chinês.\nRelatórios administrativos internos.\nDiscursos de dirigentes.\nBoletins oficiais.\nRegistros relativos à coletivização agrícola.\nDocumentos sobre aquisição estatal e distribuição de alimentos.\nRelatórios produzidos durante a fome.\nImportância histórica:\nEsse conjunto documental permite investigar como as políticas econômicas foram implementadas e como as informações sobre produção agrícola, abastecimento e mortalidade circulavam dentro da administração chinesa.\nÉ especialmente importante para estudar a distância entre os resultados oficialmente anunciados e as condições concretas enfrentadas pela população.\nReferência do acervo:\nCHINESE UNIVERSITY OF HONG KONG. The Chinese Great Leap Forward Great Famine Database (1958–1962).\nhttps://cup.cuhk.edu.hk/index.php?route=product%2Fproduct&product_id=3231",
      "source": "Capítulo 10 — Seção 1: CHINA — MAOÍSMO, GRANDE SALTO ADIANTE E REVOLUÇÃO CULTURAL",
      "analise": "1.1. Decisão do Comitê Central do Partido Comunista Chinês — 1966\nDocumento: Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution.\nData: 8 de agosto de 1966.\nNatureza: Documento político oficial do Partido Comunista Chinês.\nTrecho documental — tradução para o português:\n“O objetivo atual é lutar contra e esmagar aquelas pessoas em posições de autoridade que estão seguindo o caminho capitalista.”\nContextualização histórica:\nO documento, conhecido como os Dezesseis Pontos, estabeleceu orientações políticas para a Revolução Cultural. Seu conteúdo revela a maneira pela qual a liderança maoísta transformou divergências políticas e disputas internas em uma campanha de mobilização ideológica contra supostos inimigos da revolução.\nA linguagem utilizada legitimava a intervenção das massas na estrutura partidária, na educação, na cultura e nas instituições estatais. O documento é particularmente importante para compreender a radicalização política de 1966 e a perseguição contra dirigentes, intelectuais, professores e outros grupos considerados representantes de valores burgueses.\nReferência primária:\nCHINESE COMMUNIST PARTY. Decision of the Central Committee of the Chinese Communist Party Concerning the Great Proletarian Cultural Revolution. 8 August 1966.\nDocumento reproduzido em material didático da Columbia University:\nhttps://www-1.gsb.columbia.edu/ps/cup/sixteen_points.pdf\n1.2. Discursos reservados de Mao Zedong — 1957–1958\nDocumento: The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward.\nOrganizadores: Roderick MacFarquhar, Timothy Cheek e Eugene Wu.\nNatureza: Compilação de discursos, intervenções e registros políticos de Mao Zedong.\nContextualização histórica:\nOs discursos reservados de Mao são importantes porque permitem comparar a retórica pública do governo com as discussões internas da liderança comunista durante a preparação do Grande Salto Adiante.\nA documentação contribui para compreender a centralização das decisões, a pressão política por metas produtivas extraordinárias e a relação entre autoridade pessoal, disciplina partidária e formulação econômica.\nReferência documental:\nMACFARQUHAR, Roderick; CHEEK, Timothy; WU, Eugene (org.). The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward. Cambridge, MA: Harvard University Asia Center, 1989.\nhttps://www.jstor.org/stable/j.ctt1sq5t53\n1.3. Documentação administrativa do Grande Salto Adiante\nAcervo: The Chinese Great Leap Forward Great Famine Database (1958–1962).\nInstituições responsáveis: Universidade Chinesa de Hong Kong e centros de pesquisa associados.\nNatureza: Coleção de fontes primárias.\nDocumentos disponíveis:\nDiretivas do Partido Comunista Chinês.\nRelatórios administrativos internos.\nDiscursos de dirigentes.\nBoletins oficiais.\nRegistros relativos à coletivização agrícola.\nDocumentos sobre aquisição estatal e distribuição de alimentos.\nRelatórios produzidos durante a fome.\nImportância histórica:\nEsse conjunto documental permite investigar como as políticas econômicas foram implementadas e como as informações sobre produção agrícola, abastecimento e mortalidade circulavam dentro da administração chinesa.\nÉ especialmente importante para estudar a distância entre os resultados oficialmente anunciados e as condições concretas enfrentadas pela população.\nReferência do acervo:\nCHINESE UNIVERSITY OF HONG KONG. The Chinese Great Leap Forward Great Famine Database (1958–1962).\nhttps://cup.cuhk.edu.hk/index.php?route=product%2Fproduct&product_id=3231"
    },
    {
      "number": 2,
      "author": "CAMBOJA — KHMER VERMELHO E DEMOCRATIC KAMPUCHEA",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "2.1. Documentação do Centro de Documentação do Camboja\nInstituição: Documentation Center of Cambodia — DC-Cam.\nPeríodo documentado: 1975–1979.\nNatureza: Arquivo documental e testemunhal.\nMateriais preservados:\nCorrespondências oficiais do Partido Comunista do Kampuchea.\nTelegramas entre dirigentes.\nRelatórios de segurança.\nRegistros administrativos.\nFotografias de prisioneiros.\nConfissões produzidas durante interrogatórios.\nDocumentos relativos à prisão de Tuol Sleng, conhecida como S-21.\nEntrevistas com sobreviventes.\nMapas de valas comuns e locais de execução.\nContextualização histórica:\nA documentação do DC-Cam é fundamental para reconstruir o funcionamento do regime do Khmer Vermelho, especialmente suas estruturas de segurança, mecanismos de vigilância, prisões, interrogatórios e execução.\nOs registros devem ser analisados criticamente. As chamadas confissões de prisioneiros, por exemplo, foram frequentemente produzidas sob tortura e coerção. Portanto, não podem ser tratadas automaticamente como relatos verdadeiros dos fatos que atribuíam aos acusados.\nReferências primárias:\nDOCUMENTATION CENTER OF CAMBODIA. Archives and Documents: Democratic Kampuchea, 1975–1979.\nhttps://d.dccam.org/Archives/Documents/Documents.htm\nDOCUMENTATION CENTER OF CAMBODIA. Documentation Projects and Archives.\nhttps://d.dccam.org/Projects/Document_Projects/Documentation.htm\n2.2. Arquivos da prisão S-21 — Tuol Sleng\nInstituição: Tuol Sleng Genocide Museum.\nNatureza: Documentação produzida pelo aparato de segurança do Khmer Vermelho.\nMateriais:\nFotografias dos prisioneiros.\nFichas de identificação.\nRegistros de entrada e saída.\nRelatórios de interrogatório.\nDocumentos administrativos.\nRegistros de execução.\nImportância histórica:\nO arquivo de S-21 permite examinar a organização burocrática da repressão política. A prisão não era apenas um espaço de encarceramento: integrava um sistema de identificação, interrogatório, produção forçada de confissões e eliminação de pessoas consideradas inimigas do regime.\nA documentação evidencia a participação de estruturas administrativas e de segurança na execução das políticas repressivas.\n2.3. Julgamentos das Câmaras Extraordinárias dos Tribunais do Camboja\nInstituição: Extraordinary Chambers in the Courts of Cambodia — ECCC.\nNatureza: Documentação judicial.\nMateriais relevantes:\nAcusações contra dirigentes do Khmer Vermelho.\nDepoimentos de sobreviventes.\nDocumentos do Partido Comunista do Kampuchea.\nProvas relativas às estruturas de segurança.\nDecisões judiciais sobre crimes contra a humanidade e genocídio.\nContextualização jurídica:\nOs julgamentos das ECCC são fundamentais para distinguir as diferentes categorias de crimes cometidos durante o regime.\nA jurisprudência reconheceu genocídio contra os grupos étnicos vietnamita e cham muçulmano. Já o extermínio, a perseguição e outras violências praticadas contra integrantes da população khmer foram enquadrados em outras categorias de crimes, especialmente crimes contra a humanidade, conforme os elementos jurídicos demonstrados nos processos.\nReferências institucionais:\nEXTRAORDINARY CHAMBERS IN THE COURTS OF CAMBODIA. Case 002/19-09-2007: Judgments and Court Documents.\nDOCUMENTATION CENTER OF CAMBODIA. Cambodian Genocide Program.\nhttps://macmillan.yale.edu/gsp/bibliographic-database-cbib",
      "source": "Capítulo 10 — Seção 2: CAMBOJA — KHMER VERMELHO E DEMOCRATIC KAMPUCHEA",
      "analise": "2.1. Documentação do Centro de Documentação do Camboja\nInstituição: Documentation Center of Cambodia — DC-Cam.\nPeríodo documentado: 1975–1979.\nNatureza: Arquivo documental e testemunhal.\nMateriais preservados:\nCorrespondências oficiais do Partido Comunista do Kampuchea.\nTelegramas entre dirigentes.\nRelatórios de segurança.\nRegistros administrativos.\nFotografias de prisioneiros.\nConfissões produzidas durante interrogatórios.\nDocumentos relativos à prisão de Tuol Sleng, conhecida como S-21.\nEntrevistas com sobreviventes.\nMapas de valas comuns e locais de execução.\nContextualização histórica:\nA documentação do DC-Cam é fundamental para reconstruir o funcionamento do regime do Khmer Vermelho, especialmente suas estruturas de segurança, mecanismos de vigilância, prisões, interrogatórios e execução.\nOs registros devem ser analisados criticamente. As chamadas confissões de prisioneiros, por exemplo, foram frequentemente produzidas sob tortura e coerção. Portanto, não podem ser tratadas automaticamente como relatos verdadeiros dos fatos que atribuíam aos acusados.\nReferências primárias:\nDOCUMENTATION CENTER OF CAMBODIA. Archives and Documents: Democratic Kampuchea, 1975–1979.\nhttps://d.dccam.org/Archives/Documents/Documents.htm\nDOCUMENTATION CENTER OF CAMBODIA. Documentation Projects and Archives.\nhttps://d.dccam.org/Projects/Document_Projects/Documentation.htm\n2.2. Arquivos da prisão S-21 — Tuol Sleng\nInstituição: Tuol Sleng Genocide Museum.\nNatureza: Documentação produzida pelo aparato de segurança do Khmer Vermelho.\nMateriais:\nFotografias dos prisioneiros.\nFichas de identificação.\nRegistros de entrada e saída.\nRelatórios de interrogatório.\nDocumentos administrativos.\nRegistros de execução.\nImportância histórica:\nO arquivo de S-21 permite examinar a organização burocrática da repressão política. A prisão não era apenas um espaço de encarceramento: integrava um sistema de identificação, interrogatório, produção forçada de confissões e eliminação de pessoas consideradas inimigas do regime.\nA documentação evidencia a participação de estruturas administrativas e de segurança na execução das políticas repressivas.\n2.3. Julgamentos das Câmaras Extraordinárias dos Tribunais do Camboja\nInstituição: Extraordinary Chambers in the Courts of Cambodia — ECCC.\nNatureza: Documentação judicial.\nMateriais relevantes:\nAcusações contra dirigentes do Khmer Vermelho.\nDepoimentos de sobreviventes.\nDocumentos do Partido Comunista do Kampuchea.\nProvas relativas às estruturas de segurança.\nDecisões judiciais sobre crimes contra a humanidade e genocídio.\nContextualização jurídica:\nOs julgamentos das ECCC são fundamentais para distinguir as diferentes categorias de crimes cometidos durante o regime.\nA jurisprudência reconheceu genocídio contra os grupos étnicos vietnamita e cham muçulmano. Já o extermínio, a perseguição e outras violências praticadas contra integrantes da população khmer foram enquadrados em outras categorias de crimes, especialmente crimes contra a humanidade, conforme os elementos jurídicos demonstrados nos processos.\nReferências institucionais:\nEXTRAORDINARY CHAMBERS IN THE COURTS OF CAMBODIA. Case 002/19-09-2007: Judgments and Court Documents.\nDOCUMENTATION CENTER OF CAMBODIA. Cambodian Genocide Program.\nhttps://macmillan.yale.edu/gsp/bibliographic-database-cbib"
    },
    {
      "number": 3,
      "author": "ETIÓPIA — DERG E TERROR VERMELHO",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "3.1. Relatórios da Anistia Internacional sobre a Etiópia\nInstituição: Amnesty International.\nPeríodo: Década de 1970.\nNatureza: Documentação contemporânea de violações de direitos humanos.\nMateriais registrados:\nPrisões arbitrárias.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nPerseguição política.\nCondições de detenção.\nRelatos de estudantes e opositores presos.\nContextualização histórica:\nOs relatórios contemporâneos da Anistia Internacional são fontes importantes para investigar a repressão política promovida pelo regime militar do Derg.\nSua relevância está no fato de que parte das denúncias foi produzida enquanto os acontecimentos ainda estavam em curso, permitindo confrontar posteriormente os relatos com testemunhos, documentos oficiais e pesquisas históricas.\nReferência primária:\nAMNESTY INTERNATIONAL. Ethiopia: Reports on Human Rights Violations under the Military Government. Década de 1970.\nhttps://www.amnesty.org/ru/wp-content/uploads/2021/06/afr250101978en.pdf\n3.2. Documentação sobre o Terror Vermelho\nNatureza: Relatórios de organizações de direitos humanos, registros administrativos e testemunhos.\nAspectos documentados:\nCampanhas de repressão contra opositores.\nAtuação das estruturas de segurança.\nParticipação de milícias e organizações locais.\nPrisões e interrogatórios.\nExecuções e desaparecimentos.\nImportância histórica:\nA documentação deve ser utilizada para reconstruir a relação entre o governo militar, os organismos de segurança e as estruturas locais de mobilização política.\nÉ importante não reduzir o Terror Vermelho a uma simples campanha de violência espontânea: a pesquisa histórica demonstra a existência de mecanismos institucionais e políticos de repressão, embora a participação dos agentes locais variasse conforme a região.",
      "source": "Capítulo 10 — Seção 3: ETIÓPIA — DERG E TERROR VERMELHO",
      "analise": "3.1. Relatórios da Anistia Internacional sobre a Etiópia\nInstituição: Amnesty International.\nPeríodo: Década de 1970.\nNatureza: Documentação contemporânea de violações de direitos humanos.\nMateriais registrados:\nPrisões arbitrárias.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nPerseguição política.\nCondições de detenção.\nRelatos de estudantes e opositores presos.\nContextualização histórica:\nOs relatórios contemporâneos da Anistia Internacional são fontes importantes para investigar a repressão política promovida pelo regime militar do Derg.\nSua relevância está no fato de que parte das denúncias foi produzida enquanto os acontecimentos ainda estavam em curso, permitindo confrontar posteriormente os relatos com testemunhos, documentos oficiais e pesquisas históricas.\nReferência primária:\nAMNESTY INTERNATIONAL. Ethiopia: Reports on Human Rights Violations under the Military Government. Década de 1970.\nhttps://www.amnesty.org/ru/wp-content/uploads/2021/06/afr250101978en.pdf\n3.2. Documentação sobre o Terror Vermelho\nNatureza: Relatórios de organizações de direitos humanos, registros administrativos e testemunhos.\nAspectos documentados:\nCampanhas de repressão contra opositores.\nAtuação das estruturas de segurança.\nParticipação de milícias e organizações locais.\nPrisões e interrogatórios.\nExecuções e desaparecimentos.\nImportância histórica:\nA documentação deve ser utilizada para reconstruir a relação entre o governo militar, os organismos de segurança e as estruturas locais de mobilização política.\nÉ importante não reduzir o Terror Vermelho a uma simples campanha de violência espontânea: a pesquisa histórica demonstra a existência de mecanismos institucionais e políticos de repressão, embora a participação dos agentes locais variasse conforme a região."
    },
    {
      "number": 4,
      "author": "COREIA DO NORTE — DINASTIA KIM, CAMPOS POLÍTICOS E FOME",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "4.1. Comissão de Inquérito das Nações Unidas — 2014\nDocumento: Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea.\nIdentificação: A/HRC/25/63.\nData: 7 de fevereiro de 2014.\nInstituição: Conselho de Direitos Humanos das Nações Unidas.\nNatureza: Investigação internacional sobre violações sistemáticas de direitos humanos.\nTrecho documental — tradução para o português:\nA Comissão concluiu que determinados padrões de violações eram suficientemente graves para atingir o limiar jurídico dos crimes contra a humanidade.\nPrincipais violações investigadas:\nExtermínio.\nAssassinatos.\nEscravidão.\nTortura.\nPrisões arbitrárias.\nViolência sexual.\nPerseguição política.\nDesaparecimentos forçados.\nFome deliberadamente utilizada como instrumento de controle.\nCampos de prisioneiros políticos.\nContextualização histórica:\nO relatório é uma das principais fontes documentais internacionais para estudar o sistema político norte-coreano e suas estruturas repressivas.\nA Comissão investigou a relação entre o Partido dos Trabalhadores da Coreia, o aparato de segurança, o sistema de campos políticos e o controle exercido sobre a população.\nO documento também analisa a responsabilidade internacional diante das violações sistemáticas praticadas pelo Estado norte-coreano.\nReferência primária:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/63. Geneva, 2014.\nhttps://digitallibrary.un.org/record/766464\nRelatório detalhado:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Detailed Findings of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/CRP.1. 2014.\nhttps://www.refworld.org/reference/countryrep/unhrc/2014/98251\n4.2. Importância documental da Comissão da ONU\nO relatório permite estudar a Coreia do Norte a partir de testemunhos de sobreviventes, depoimentos de desertores, documentação internacional e análise das estruturas estatais.\nDeve ser utilizado com atenção às limitações inerentes à investigação de um país extremamente fechado, especialmente no que diz respeito ao acesso direto aos campos e aos arquivos internos do governo.",
      "source": "Capítulo 10 — Seção 4: COREIA DO NORTE — DINASTIA KIM, CAMPOS POLÍTICOS E FOME",
      "analise": "4.1. Comissão de Inquérito das Nações Unidas — 2014\nDocumento: Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea.\nIdentificação: A/HRC/25/63.\nData: 7 de fevereiro de 2014.\nInstituição: Conselho de Direitos Humanos das Nações Unidas.\nNatureza: Investigação internacional sobre violações sistemáticas de direitos humanos.\nTrecho documental — tradução para o português:\nA Comissão concluiu que determinados padrões de violações eram suficientemente graves para atingir o limiar jurídico dos crimes contra a humanidade.\nPrincipais violações investigadas:\nExtermínio.\nAssassinatos.\nEscravidão.\nTortura.\nPrisões arbitrárias.\nViolência sexual.\nPerseguição política.\nDesaparecimentos forçados.\nFome deliberadamente utilizada como instrumento de controle.\nCampos de prisioneiros políticos.\nContextualização histórica:\nO relatório é uma das principais fontes documentais internacionais para estudar o sistema político norte-coreano e suas estruturas repressivas.\nA Comissão investigou a relação entre o Partido dos Trabalhadores da Coreia, o aparato de segurança, o sistema de campos políticos e o controle exercido sobre a população.\nO documento também analisa a responsabilidade internacional diante das violações sistemáticas praticadas pelo Estado norte-coreano.\nReferência primária:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/63. Geneva, 2014.\nhttps://digitallibrary.un.org/record/766464\nRelatório detalhado:\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Detailed Findings of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/CRP.1. 2014.\nhttps://www.refworld.org/reference/countryrep/unhrc/2014/98251\n4.2. Importância documental da Comissão da ONU\nO relatório permite estudar a Coreia do Norte a partir de testemunhos de sobreviventes, depoimentos de desertores, documentação internacional e análise das estruturas estatais.\nDeve ser utilizado com atenção às limitações inerentes à investigação de um país extremamente fechado, especialmente no que diz respeito ao acesso direto aos campos e aos arquivos internos do governo."
    },
    {
      "number": 5,
      "author": "VIETNÃ — CAMPOS DE REEDUCAÇÃO E BOAT PEOPLE",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "5.1. Documentação sobre os campos de reeducação após 1975\nPeríodo: A partir de 1975.\nNatureza: Registros governamentais, testemunhos de ex-prisioneiros, entrevistas e documentação produzida por organizações internacionais.\nAspectos investigados:\nInternamento de antigos militares sul-vietnamitas.\nDetenção de funcionários do antigo governo.\nProgramas de reeducação política.\nTrabalho obrigatório.\nSeparação familiar.\nCondições de sobrevivência nos campos.\nLibertação e permanência prolongada de determinados detidos.\nContextualização histórica:\nApós a queda de Saigon, em abril de 1975, o novo governo vietnamita implementou programas de reeducação destinados a antigos integrantes das estruturas políticas, administrativas e militares do Vietnã do Sul.\nA documentação de sobreviventes permite investigar a experiência concreta do internamento, os períodos de detenção e as consequências sociais e familiares.\nReferência de pesquisa:\nNGUYEN, Nathalie. Vietnam's Re-education Camps after 1975: Narratives of Detainees.\nMonash University.\n5.2. Documentação sobre os Boat People\nNatureza: Testemunhos de refugiados, registros de organismos internacionais e estudos sobre deslocamento forçado.\nAspectos documentados:\nFuga marítima de cidadãos vietnamitas.\nPerigos das travessias.\nNaufrágios e ataques de piratas.\nCampos de refugiados.\nProcessos de reassentamento.\nSeparação de famílias.\nMigração para países da América do Norte, Europa e Oceania.\nImportância histórica:\nOs testemunhos dos refugiados são essenciais para compreender a crise migratória vietnamita posterior a 1975.\nÉ necessário distinguir as diferentes motivações de saída: perseguição política, insegurança econômica, reunificação familiar, dificuldades de sobrevivência e medo de represálias.\nReferência de pesquisa:\nESPIRITU, Yến Lê. Body Counts: The Vietnam War and Militarized Refuge(es). Berkeley: University of California Press, 2014.",
      "source": "Capítulo 10 — Seção 5: VIETNÃ — CAMPOS DE REEDUCAÇÃO E BOAT PEOPLE",
      "analise": "5.1. Documentação sobre os campos de reeducação após 1975\nPeríodo: A partir de 1975.\nNatureza: Registros governamentais, testemunhos de ex-prisioneiros, entrevistas e documentação produzida por organizações internacionais.\nAspectos investigados:\nInternamento de antigos militares sul-vietnamitas.\nDetenção de funcionários do antigo governo.\nProgramas de reeducação política.\nTrabalho obrigatório.\nSeparação familiar.\nCondições de sobrevivência nos campos.\nLibertação e permanência prolongada de determinados detidos.\nContextualização histórica:\nApós a queda de Saigon, em abril de 1975, o novo governo vietnamita implementou programas de reeducação destinados a antigos integrantes das estruturas políticas, administrativas e militares do Vietnã do Sul.\nA documentação de sobreviventes permite investigar a experiência concreta do internamento, os períodos de detenção e as consequências sociais e familiares.\nReferência de pesquisa:\nNGUYEN, Nathalie. Vietnam's Re-education Camps after 1975: Narratives of Detainees.\nMonash University.\n5.2. Documentação sobre os Boat People\nNatureza: Testemunhos de refugiados, registros de organismos internacionais e estudos sobre deslocamento forçado.\nAspectos documentados:\nFuga marítima de cidadãos vietnamitas.\nPerigos das travessias.\nNaufrágios e ataques de piratas.\nCampos de refugiados.\nProcessos de reassentamento.\nSeparação de famílias.\nMigração para países da América do Norte, Europa e Oceania.\nImportância histórica:\nOs testemunhos dos refugiados são essenciais para compreender a crise migratória vietnamita posterior a 1975.\nÉ necessário distinguir as diferentes motivações de saída: perseguição política, insegurança econômica, reunificação familiar, dificuldades de sobrevivência e medo de represálias.\nReferência de pesquisa:\nESPIRITU, Yến Lê. Body Counts: The Vietnam War and Militarized Refuge(es). Berkeley: University of California Press, 2014."
    },
    {
      "number": 6,
      "author": "ANGOLA — MPLA E O 27 DE MAIO DE 1977",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "6.1. Documentação sobre o 27 de Maio de 1977\nNatureza: Documentos partidários, relatos de sobreviventes, testemunhos, pesquisas históricas e registros posteriores de memória e reconciliação.\nAspectos investigados:\nDisputas internas no MPLA.\nConflitos políticos posteriores à independência.\nPrisões e perseguições.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nExpurgos internos.\nContextualização histórica:\nO 27 de Maio de 1977 permanece um dos episódios mais controversos e dolorosos da história contemporânea angolana.\nA interpretação dos acontecimentos envolve disputas sobre a natureza da mobilização, a existência de uma tentativa de golpe e a extensão da repressão que se seguiu.\nA documentação disponível demonstra a ocorrência de uma violenta campanha repressiva, mas os números de mortos e desaparecidos continuam sendo objeto de controvérsia historiográfica.\nReferências de pesquisa:\nSILVA, Giselda Brito. O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977. 2023.\nPAWSON, Lara. In the Name of the People: Angola's Forgotten Massacre. London: I.B. Tauris, 2014.\n6.2. Fontes para investigação\nO estudo do episódio deve confrontar:\nDocumentos do MPLA.\nTestemunhos de sobreviventes.\nRelatos de familiares de desaparecidos.\nPesquisas acadêmicas sobre a repressão.\nDocumentos produzidos por organismos de direitos humanos.\nEstudos sobre memória e reconciliação nacional.\nA ausência de um arquivo estatal integralmente aberto e de uma reconstrução consensual dos acontecimentos exige cautela na apresentação de números e responsabilidades individuais.",
      "source": "Capítulo 10 — Seção 6: ANGOLA — MPLA E O 27 DE MAIO DE 1977",
      "analise": "6.1. Documentação sobre o 27 de Maio de 1977\nNatureza: Documentos partidários, relatos de sobreviventes, testemunhos, pesquisas históricas e registros posteriores de memória e reconciliação.\nAspectos investigados:\nDisputas internas no MPLA.\nConflitos políticos posteriores à independência.\nPrisões e perseguições.\nExecuções extrajudiciais.\nTortura.\nDesaparecimentos.\nExpurgos internos.\nContextualização histórica:\nO 27 de Maio de 1977 permanece um dos episódios mais controversos e dolorosos da história contemporânea angolana.\nA interpretação dos acontecimentos envolve disputas sobre a natureza da mobilização, a existência de uma tentativa de golpe e a extensão da repressão que se seguiu.\nA documentação disponível demonstra a ocorrência de uma violenta campanha repressiva, mas os números de mortos e desaparecidos continuam sendo objeto de controvérsia historiográfica.\nReferências de pesquisa:\nSILVA, Giselda Brito. O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977. 2023.\nPAWSON, Lara. In the Name of the People: Angola's Forgotten Massacre. London: I.B. Tauris, 2014.\n6.2. Fontes para investigação\nO estudo do episódio deve confrontar:\nDocumentos do MPLA.\nTestemunhos de sobreviventes.\nRelatos de familiares de desaparecidos.\nPesquisas acadêmicas sobre a repressão.\nDocumentos produzidos por organismos de direitos humanos.\nEstudos sobre memória e reconciliação nacional.\nA ausência de um arquivo estatal integralmente aberto e de uma reconstrução consensual dos acontecimentos exige cautela na apresentação de números e responsabilidades individuais."
    },
    {
      "number": 7,
      "author": "MOÇAMBIQUE — FRELIMO, CAMPOS DE REEDUCAÇÃO E OPERAÇÃO PRODUÇÃO",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "7.1. Documentação sobre os campos de reeducação\nPeríodo: Principalmente a partir de 1974–1975.\nNatureza: Documentos administrativos, discursos políticos, registros governamentais, testemunhos e pesquisas históricas.\nAspectos investigados:\nPolítica de transformação socialista.\nCampanhas de reeducação política.\nEnvio compulsório de pessoas para campos.\nControle de comportamentos considerados incompatíveis com a nova sociedade.\nRelação entre disciplina política e construção do Estado.\nContextualização histórica:\nApós a independência, a FRELIMO procurou construir um Estado socialista e transformar profundamente as estruturas sociais herdadas do colonialismo português.\nOs campos de reeducação foram apresentados como instrumentos de transformação política e social. Na prática, a experiência de muitos detidos envolveu privação de liberdade, coerção e condições difíceis de sobrevivência.\nReferência de pesquisa:\nMACHAVA, Benedito. “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”. The Journal of African History, 2019.\n7.2. Operação Produção — 1983\nNatureza: Política estatal de deslocamento compulsório.\nAspectos documentados:\nTransferência de pessoas das cidades para regiões rurais.\nControle da população urbana.\nDisciplina do trabalho.\nReorganização territorial.\nRelação entre planejamento socialista e coerção estatal.\nContextualização histórica:\nA Operação Produção revela como projetos de reorganização econômica e social podiam ser implementados por meio de medidas coercitivas.\nSeu estudo deve considerar simultaneamente a crise econômica, as dificuldades de construção do Estado, a guerra civil e a concepção política de transformação social adotada pela liderança da FRELIMO.\nReferências de pesquisa:\nMACHAVA, Benedito. The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990. Athens: Ohio University Press, 2024.\nQUEMBO, Carlos. Poder do Poder: Operação Produção e a reorganização social em Moçambique.",
      "source": "Capítulo 10 — Seção 7: MOÇAMBIQUE — FRELIMO, CAMPOS DE REEDUCAÇÃO E OPERAÇÃO PRODUÇÃO",
      "analise": "7.1. Documentação sobre os campos de reeducação\nPeríodo: Principalmente a partir de 1974–1975.\nNatureza: Documentos administrativos, discursos políticos, registros governamentais, testemunhos e pesquisas históricas.\nAspectos investigados:\nPolítica de transformação socialista.\nCampanhas de reeducação política.\nEnvio compulsório de pessoas para campos.\nControle de comportamentos considerados incompatíveis com a nova sociedade.\nRelação entre disciplina política e construção do Estado.\nContextualização histórica:\nApós a independência, a FRELIMO procurou construir um Estado socialista e transformar profundamente as estruturas sociais herdadas do colonialismo português.\nOs campos de reeducação foram apresentados como instrumentos de transformação política e social. Na prática, a experiência de muitos detidos envolveu privação de liberdade, coerção e condições difíceis de sobrevivência.\nReferência de pesquisa:\nMACHAVA, Benedito. “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”. The Journal of African History, 2019.\n7.2. Operação Produção — 1983\nNatureza: Política estatal de deslocamento compulsório.\nAspectos documentados:\nTransferência de pessoas das cidades para regiões rurais.\nControle da população urbana.\nDisciplina do trabalho.\nReorganização territorial.\nRelação entre planejamento socialista e coerção estatal.\nContextualização histórica:\nA Operação Produção revela como projetos de reorganização econômica e social podiam ser implementados por meio de medidas coercitivas.\nSeu estudo deve considerar simultaneamente a crise econômica, as dificuldades de construção do Estado, a guerra civil e a concepção política de transformação social adotada pela liderança da FRELIMO.\nReferências de pesquisa:\nMACHAVA, Benedito. The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990. Athens: Ohio University Press, 2024.\nQUEMBO, Carlos. Poder do Poder: Operação Produção e a reorganização social em Moçambique."
    },
    {
      "number": 8,
      "author": "CUBA — REVOLUÇÃO, PARTIDO ÚNICO E REPRESSÃO POLÍTICA",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "8.1. Constituição cubana de 1976\nDocumento: Constituição da República de Cuba.\nData: 1976.\nNatureza: Documento constitucional.\nImportância histórica:\nA Constituição de 1976 formalizou a estrutura política socialista cubana e consolidou institucionalmente o papel dirigente do Partido Comunista.\nÉ uma fonte fundamental para investigar a organização constitucional do Estado, a relação entre partido e governo e a concepção oficial de soberania popular.\nReferência primária:\nREPÚBLICA DE CUBA. Constitución de la República de Cuba. 1976.\n8.2. Documentação sobre a Revolução Cubana\nFontes relevantes:\nDiscursos de Fidel Castro.\nDocumentos do Movimento 26 de Julho.\nDeclaração de Havana.\nDocumentos do Partido Comunista de Cuba.\nConstituição de 1976.\nDocumentos relativos à alfabetização e às reformas sociais.\nRelatórios de organizações internacionais sobre direitos humanos.\nContextualização histórica:\nEssas fontes permitem examinar tanto a construção da legitimidade revolucionária quanto a consolidação do sistema de partido único.\nA investigação deve considerar as reformas sociais promovidas pelo governo, especialmente nas áreas de educação e saúde, e também a censura, as restrições à oposição, as prisões políticas e o exílio.",
      "source": "Capítulo 10 — Seção 8: CUBA — REVOLUÇÃO, PARTIDO ÚNICO E REPRESSÃO POLÍTICA",
      "analise": "8.1. Constituição cubana de 1976\nDocumento: Constituição da República de Cuba.\nData: 1976.\nNatureza: Documento constitucional.\nImportância histórica:\nA Constituição de 1976 formalizou a estrutura política socialista cubana e consolidou institucionalmente o papel dirigente do Partido Comunista.\nÉ uma fonte fundamental para investigar a organização constitucional do Estado, a relação entre partido e governo e a concepção oficial de soberania popular.\nReferência primária:\nREPÚBLICA DE CUBA. Constitución de la República de Cuba. 1976.\n8.2. Documentação sobre a Revolução Cubana\nFontes relevantes:\nDiscursos de Fidel Castro.\nDocumentos do Movimento 26 de Julho.\nDeclaração de Havana.\nDocumentos do Partido Comunista de Cuba.\nConstituição de 1976.\nDocumentos relativos à alfabetização e às reformas sociais.\nRelatórios de organizações internacionais sobre direitos humanos.\nContextualização histórica:\nEssas fontes permitem examinar tanto a construção da legitimidade revolucionária quanto a consolidação do sistema de partido único.\nA investigação deve considerar as reformas sociais promovidas pelo governo, especialmente nas áreas de educação e saúde, e também a censura, as restrições à oposição, as prisões políticas e o exílio."
    },
    {
      "number": 9,
      "author": "NICARÁGUA — REVOLUÇÃO SANDINISTA E GOVERNO DA FSLN",
      "category": "Parte I — Fontes Primárias",
      "quoteText": "9.1. Programa histórico da Frente Sandinista de Libertação Nacional\nInstituição: Frente Sandinista de Libertação Nacional — FSLN.\nPeríodo de referência: Revolução de 1979 e consolidação do governo sandinista.\nNatureza: Documento político-programático.\nImportância histórica:\nO programa político sandinista permite compreender a concepção de transformação social defendida pela FSLN, incluindo a reforma agrária, a alfabetização, a reorganização econômica e a construção de um Estado pós-ditadura.\nA documentação deve ser confrontada com os atos concretos do governo, especialmente no que diz respeito à liberdade de imprensa, à oposição política, aos conflitos com grupos indígenas e à guerra contra os Contras.\n9.2. Documentação sobre os povos indígenas Miskito\nNatureza: Relatórios de direitos humanos, testemunhos e documentação internacional.\nAspectos investigados:\nConflitos entre o governo sandinista e comunidades indígenas.\nDeslocamentos populacionais.\nOperações militares.\nRestrições à autonomia comunitária.\nRelação entre a guerra civil e os direitos dos povos indígenas.\nContextualização histórica:\nA questão Miskito evidencia as tensões entre o projeto revolucionário sandinista e as reivindicações de autonomia de comunidades indígenas.\nA análise deve considerar também a guerra financiada e apoiada pelos Estados Unidos contra o governo sandinista, sem utilizar esse contexto para apagar as violações cometidas pelas próprias autoridades nicaraguenses.",
      "source": "Capítulo 10 — Seção 9: NICARÁGUA — REVOLUÇÃO SANDINISTA E GOVERNO DA FSLN",
      "analise": "9.1. Programa histórico da Frente Sandinista de Libertação Nacional\nInstituição: Frente Sandinista de Libertação Nacional — FSLN.\nPeríodo de referência: Revolução de 1979 e consolidação do governo sandinista.\nNatureza: Documento político-programático.\nImportância histórica:\nO programa político sandinista permite compreender a concepção de transformação social defendida pela FSLN, incluindo a reforma agrária, a alfabetização, a reorganização econômica e a construção de um Estado pós-ditadura.\nA documentação deve ser confrontada com os atos concretos do governo, especialmente no que diz respeito à liberdade de imprensa, à oposição política, aos conflitos com grupos indígenas e à guerra contra os Contras.\n9.2. Documentação sobre os povos indígenas Miskito\nNatureza: Relatórios de direitos humanos, testemunhos e documentação internacional.\nAspectos investigados:\nConflitos entre o governo sandinista e comunidades indígenas.\nDeslocamentos populacionais.\nOperações militares.\nRestrições à autonomia comunitária.\nRelação entre a guerra civil e os direitos dos povos indígenas.\nContextualização histórica:\nA questão Miskito evidencia as tensões entre o projeto revolucionário sandinista e as reivindicações de autonomia de comunidades indígenas.\nA análise deve considerar também a guerra financiada e apoiada pelos Estados Unidos contra o governo sandinista, sem utilizar esse contexto para apagar as violações cometidas pelas próprias autoridades nicaraguenses."
    },
{
        "number": 19,
        "author": "As 21 condições de admissão à Internacional Comunista (1920).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Texto aprovado no segundo congresso do Komintern, que exigia ruptura com reformistas, disciplina e subordinação ao Comitê Executivo. É a fonte primária fundamental para compreender a transformação da Internacional em organização hierárquica. DEGRAS, Jane (ed.). *The Communist International, 1919–1943: Documents*. London: Oxford University Press, 1956. v. 1.",
        "source": "As 21 condições de admissão à Internacional Comunista (1920).",
        "analise": "Texto aprovado no segundo congresso do Komintern, que exigia ruptura com reformistas, disciplina e subordinação ao Comitê Executivo. É a fonte primária fundamental para compreender a transformação da Internacional em organização hierárquica. DEGRAS, Jane (ed.). *The Communist International, 1919–1943: Documents*. London: Oxford University Press, 1956. v. 1."
    },
{
        "number": 20,
        "author": "Rosa Luxemburgo, *A Revolução Russa* (1918).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Escrito na prisão e publicado postumamente, o ensaio critica a supressão da democracia e da liberdade de imprensa em nome da ditadura do proletariado. LUXEMBURGO, Rosa. The Russian Revolution. In: WATERS, Mary-Alice (ed.). *Rosa Luxemburg Speaks*. New York: Pathfinder Press, 1970.",
        "source": "Rosa Luxemburgo, *A Revolução Russa* (1918).",
        "analise": "Escrito na prisão e publicado postumamente, o ensaio critica a supressão da democracia e da liberdade de imprensa em nome da ditadura do proletariado. LUXEMBURGO, Rosa. The Russian Revolution. In: WATERS, Mary-Alice (ed.). *Rosa Luxemburg Speaks*. New York: Pathfinder Press, 1970."
    },
{
        "number": 21,
        "author": "Alexandra Kollontai, *A Oposição Operária* (1921).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Plataforma que defendia maior autonomia de sindicatos e sovietes frente à burocracia partidária, derrotada no décimo congresso bolchevique. Documenta a presença de mulheres nas disputas fundadoras. KOLLONTAI, Alexandra. *The Workers' Opposition*. London: Solidarity, 1968.",
        "source": "Alexandra Kollontai, *A Oposição Operária* (1921).",
        "analise": "Plataforma que defendia maior autonomia de sindicatos e sovietes frente à burocracia partidária, derrotada no décimo congresso bolchevique. Documenta a presença de mulheres nas disputas fundadoras. KOLLONTAI, Alexandra. *The Workers' Opposition*. London: Solidarity, 1968."
    },
{
        "number": 22,
        "author": "Protocolo secreto do pacto Molotov–Ribbentrop (1939).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Anexo sigiloso ao tratado germano-soviético que delimitou esferas de influência na Europa Oriental. Negada por décadas, sua existência foi confirmada com a abertura dos arquivos. SONTAG, Raymond James; BEDDIE, James Stuart (eds.). *Nazi-Soviet Relations, 1939–1941*. Washington, DC: United States Government Printing Office, 1948.",
        "source": "Protocolo secreto do pacto Molotov–Ribbentrop (1939).",
        "analise": "Anexo sigiloso ao tratado germano-soviético que delimitou esferas de influência na Europa Oriental. Negada por décadas, sua existência foi confirmada com a abertura dos arquivos. SONTAG, Raymond James; BEDDIE, James Stuart (eds.). *Nazi-Soviet Relations, 1939–1941*. Washington, DC: United States Government Printing Office, 1948."
    },
{
        "number": 23,
        "author": "Declaração de fundação do Cominform (1947).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Documento da reunião de Szklarska Poręba que dividiu o mundo em dois campos e exigiu o alinhamento dos partidos europeus. Marca a passagem à disciplina regional do bloco. PROCACCI, Giuliano (ed.). *The Cominform: Minutes of the Three Conferences, 1947/1948/1949*. Milan: Feltrinelli, 1994.",
        "source": "Declaração de fundação do Cominform (1947).",
        "analise": "Documento da reunião de Szklarska Poręba que dividiu o mundo em dois campos e exigiu o alinhamento dos partidos europeus. Marca a passagem à disciplina regional do bloco. PROCACCI, Giuliano (ed.). *The Cominform: Minutes of the Three Conferences, 1947/1948/1949*. Milan: Feltrinelli, 1994."
    },
{
        "number": 24,
        "author": "Correspondência Tito–Stalin e resolução do Cominform sobre a Iugoslávia (1948).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Cartas e resolução que formalizaram o cisma iugoslavo, acusando Tito de nacionalismo e desvio. Fonte primária sobre os limites da obediência no campo socialista. CLISSOLD, Stephen (ed.). *Yugoslavia and the Soviet Union, 1939–1973: A Documentary Survey*. London: Oxford University Press, 1975.",
        "source": "Correspondência Tito–Stalin e resolução do Cominform sobre a Iugoslávia (1948).",
        "analise": "Cartas e resolução que formalizaram o cisma iugoslavo, acusando Tito de nacionalismo e desvio. Fonte primária sobre os limites da obediência no campo socialista. CLISSOLD, Stephen (ed.). *Yugoslavia and the Soviet Union, 1939–1973: A Documentary Survey*. London: Oxford University Press, 1975."
    },
{
        "number": 25,
        "author": "Relatório secreto de Nikita Khrushchev ao XX Congresso do PCUS (1956).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Discurso que denunciou crimes e o culto à personalidade de Stalin, abalando partidos comunistas em todo o mundo. Precedeu a dissolução do Cominform e os levantes de 1956. KHRUSHCHEV, Nikita. *The Secret Speech*. Nottingham: Spokesman Books, 1976.",
        "source": "Relatório secreto de Nikita Khrushchev ao XX Congresso do PCUS (1956).",
        "analise": "Discurso que denunciou crimes e o culto à personalidade de Stalin, abalando partidos comunistas em todo o mundo. Precedeu a dissolução do Cominform e os levantes de 1956. KHRUSHCHEV, Nikita. *The Secret Speech*. Nottingham: Spokesman Books, 1976."
    },
{
        "number": 26,
        "author": "Programa de Ação do Partido Comunista da Tchecoslováquia (1968).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Documento da Primavera de Praga que propunha liberdades, reabilitações e um socialismo de rosto humano. Distingue o reformismo de Dubček da dinâmica social que escapou ao partido. REMINGTON, Robin Alison (ed.). *Winter in Prague: Documents on Czechoslovak Communism in Crisis*. Cambridge: MIT Press, 1969.",
        "source": "Programa de Ação do Partido Comunista da Tchecoslováquia (1968).",
        "analise": "Documento da Primavera de Praga que propunha liberdades, reabilitações e um socialismo de rosto humano. Distingue o reformismo de Dubček da dinâmica social que escapou ao partido. REMINGTON, Robin Alison (ed.). *Winter in Prague: Documents on Czechoslovak Communism in Crisis*. Cambridge: MIT Press, 1969."
    },
{
        "number": 27,
        "author": "Santiago Carrillo, *Eurocomunismo e Estado* (1977).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Livro-manifesto do dirigente espanhol que defendia socialismo com pluralismo, liberdades e economia mista. Formulação primária mais explícita do eurocomunismo. CARRILLO, Santiago. *Eurocomunismo y Estado*. Barcelona: Crítica, 1977.",
        "source": "Santiago Carrillo, *Eurocomunismo e Estado* (1977).",
        "analise": "Livro-manifesto do dirigente espanhol que defendia socialismo com pluralismo, liberdades e economia mista. Formulação primária mais explícita do eurocomunismo. CARRILLO, Santiago. *Eurocomunismo y Estado*. Barcelona: Crítica, 1977."
    },
{
        "number": 28,
        "author": "As 21 reivindicações dos grevistas de Gdańsk (1980).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Plataforma do comitê de greve que deu origem ao Solidariedade, exigindo sindicatos livres, liberdade de expressão e libertação de presos políticos. Documenta a construção de sociedade civil autônoma no Leste. GARTON ASH, Timothy. *The Polish Revolution: Solidarity*. 3. ed. New Haven: Yale University Press, 2002.",
        "source": "As 21 reivindicações dos grevistas de Gdańsk (1980).",
        "analise": "Plataforma do comitê de greve que deu origem ao Solidariedade, exigindo sindicatos livres, liberdade de expressão e libertação de presos políticos. Documenta a construção de sociedade civil autônoma no Leste. GARTON ASH, Timothy. *The Polish Revolution: Solidarity*. 3. ed. New Haven: Yale University Press, 2002."
    },
{
        "number": 29,
        "author": "Relatório da Comissão de Inquérito da ONU sobre a Coreia do Norte (2014).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Baseado em testemunhos públicos e confidenciais de refugiados e ex-funcionários, concluiu pela existência de crimes contra a humanidade; seu limite é a impossibilidade de inspeção dentro do país, compensada por corroboração cruzada de depoimentos e imagens (ONU, 2014).",
        "source": "Relatório da Comissão de Inquérito da ONU sobre a Coreia do Norte (2014).",
        "analise": "Baseado em testemunhos públicos e confidenciais de refugiados e ex-funcionários, concluiu pela existência de crimes contra a humanidade; seu limite é a impossibilidade de inspeção dentro do país, compensada por corroboração cruzada de depoimentos e imagens (ONU, 2014)."
    },
{
        "number": 30,
        "author": "Relatório demográfico de Tabeau e Kheam para as Câmaras Extraordinárias do Camboja (2009).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Reconstrução de mortalidade por categorias, produzida para uso judicial; deve ser lido como estimativa pericial contestável pelas partes, não como censo de vítimas (TABEAU; KHEAM, 2009).",
        "source": "Relatório demográfico de Tabeau e Kheam para as Câmaras Extraordinárias do Camboja (2009).",
        "analise": "Reconstrução de mortalidade por categorias, produzida para uso judicial; deve ser lido como estimativa pericial contestável pelas partes, não como censo de vítimas (TABEAU; KHEAM, 2009)."
    },
{
        "number": 31,
        "author": "Julgamentos das Câmaras Extraordinárias sobre casamento forçado no Kampuchea Democrático.",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Sentenças e depoimentos de sobreviventes documentam cerimônias sem consentimento e vigilância da vida conjugal; o recorte jurisdicional do tribunal limita o alcance das conclusões (KIERNAN, 2008).",
        "source": "Julgamentos das Câmaras Extraordinárias sobre casamento forçado no Kampuchea Democrático.",
        "analise": "Sentenças e depoimentos de sobreviventes documentam cerimônias sem consentimento e vigilância da vida conjugal; o recorte jurisdicional do tribunal limita o alcance das conclusões (KIERNAN, 2008)."
    },
{
        "number": 32,
        "author": "Lei de Segurança Nacional de Hong Kong (2020).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Texto normativo promulgado por Pequim que define crimes de secessão, subversão, terrorismo e conluio; sua leitura deve ser acompanhada dos processos judiciais que o aplicaram, pois a amplitude das definições é parte central do debate (FONG, 2017; PEPPER, 2008).",
        "source": "Lei de Segurança Nacional de Hong Kong (2020).",
        "analise": "Texto normativo promulgado por Pequim que define crimes de secessão, subversão, terrorismo e conluio; sua leitura deve ser acompanhada dos processos judiciais que o aplicaram, pois a amplitude das definições é parte central do debate (FONG, 2017; PEPPER, 2008)."
    },
{
        "number": 33,
        "author": "Documentos chineses vazados sobre Xinjiang, incluindo os chamados China Cables e documentos de Karakax.",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Instruções administrativas e registros de detidos divulgados por consórcios jornalísticos e pesquisadores; autenticidade sustentada por especialistas e negada por Pequim, exigindo apresentação com essa disputa declarada (ZENZ, 2019; ROBERTS, 2020).",
        "source": "Documentos chineses vazados sobre Xinjiang, incluindo os chamados China Cables e documentos de Karakax.",
        "analise": "Instruções administrativas e registros de detidos divulgados por consórcios jornalísticos e pesquisadores; autenticidade sustentada por especialistas e negada por Pequim, exigindo apresentação com essa disputa declarada (ZENZ, 2019; ROBERTS, 2020)."
    },
{
        "number": 34,
        "author": "Listas de reabilitação e processos da comissão extraordinária mongol de 1937–1939.",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Registros arquivísticos de julgamentos sumários e reabilitações posteriores, base das listas nominais parciais; confissões obtidas sob coerção não podem ser lidas como prova das acusações (KAPLONSKI, 2014).",
        "source": "Listas de reabilitação e processos da comissão extraordinária mongol de 1937–1939.",
        "analise": "Registros arquivísticos de julgamentos sumários e reabilitações posteriores, base das listas nominais parciais; confissões obtidas sob coerção não podem ser lidas como prova das acusações (KAPLONSKI, 2014)."
    },
{
        "number": 35,
        "author": "Listas parciais de executados divulgadas após a queda de Amin no Afeganistão (1979).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Nomes de vítimas da prisão de Pul-e-Charkhi publicados pelo novo regime; fonte interessada em condenar o antecessor, útil para mínimos documentados e não para totais (RUBIN, 2002; BRAITHWAITE, 2011).",
        "source": "Listas parciais de executados divulgadas após a queda de Amin no Afeganistão (1979).",
        "analise": "Nomes de vítimas da prisão de Pul-e-Charkhi publicados pelo novo regime; fonte interessada em condenar o antecessor, útil para mínimos documentados e não para totais (RUBIN, 2002; BRAITHWAITE, 2011)."
    },
{
        "number": 36,
        "author": "Lei do Casamento da República Popular da China (1950) e legislação romena restritiva ao aborto (1966).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Textos normativos que, lidos em conjunto, mostram o Estado legislando em direções opostas sobre família e reprodução; a distância entre norma e prática deve ser verificada em arquivos locais e história oral (CROLL, 1978; KLIGMAN, 1998).",
        "source": "Lei do Casamento da República Popular da China (1950) e legislação romena restritiva ao aborto (1966).",
        "analise": "Textos normativos que, lidos em conjunto, mostram o Estado legislando em direções opostas sobre família e reprodução; a distância entre norma e prática deve ser verificada em arquivos locais e história oral (CROLL, 1978; KLIGMAN, 1998)."
    },
{
        "number": 37,
        "author": "Documentos compilados em *The Tiananmen Papers* (2001).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Atas e relatórios atribuídos à direção chinesa em 1989, cuja autenticidade é defendida pelos editores e contestada por Pequim; devem ser usados com essa ressalva e cruzados com testemunhos e registros diplomáticos (NATHAN; LINK, 2001; LIM, 2014).",
        "source": "Documentos compilados em *The Tiananmen Papers* (2001).",
        "analise": "Atas e relatórios atribuídos à direção chinesa em 1989, cuja autenticidade é defendida pelos editores e contestada por Pequim; devem ser usados com essa ressalva e cruzados com testemunhos e registros diplomáticos (NATHAN; LINK, 2001; LIM, 2014)."
    },
{
        "number": 38,
        "author": "Tratado de amizade e cooperação entre Laos e Vietnã (1977).",
        "category": "Documento primário comentado — expansão capítulo 10",
        "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Instrumento formal da dependência laosiana no pós-1975, a ser lido junto às práticas de presença militar e assessoria que o texto apenas parcialmente revela (STUART-FOX, 1997; EVANS, 2002).",
        "source": "Tratado de amizade e cooperação entre Laos e Vietnã (1977).",
        "analise": "Instrumento formal da dependência laosiana no pós-1975, a ser lido junto às práticas de presença militar e assessoria que o texto apenas parcialmente revela (STUART-FOX, 1997; EVANS, 2002)."
    }
  
  ],
  "syntheses": [
    {
      "number": 1,
      "authorOrSchool": "CHINA — GRANDE SALTO ADIANTE E REVOLUÇÃO CULTURAL",
      "synthesisText": "10.1. Frank Dikötter\nObra: Mao's Great Famine: The History of China's Most Devastating Catastrophe, 1958–1962.\nEditora: Walker & Company, 2010.\nContribuição:\nDikötter investiga a fome associada ao Grande Salto Adiante a partir de documentação de arquivos chineses. Sua pesquisa enfatiza a violência institucional, as requisições de alimentos, a coerção administrativa e as consequências humanas das políticas econômicas.\nSua estimativa de mortalidade está entre as mais elevadas da historiografia. Deve ser confrontada com outras pesquisas demográficas e documentais, pois as estimativas variam conforme os métodos e os registros utilizados.\n10.2. Roderick MacFarquhar\nObra: The Origins of the Cultural Revolution.\nEditora: Oxford University Press.\nContribuição:\nMacFarquhar é uma referência fundamental para compreender as disputas internas do Partido Comunista Chinês, as motivações políticas de Mao e o processo de radicalização que culminou na Revolução Cultural.\n10.3. Yang Jisheng\nObra: Tombstone: The Great Chinese Famine, 1958–1962.\nContribuição:\nYang Jisheng apresenta uma investigação sobre a fome chinesa a partir de documentação, estatísticas e testemunhos. Sua obra é particularmente importante para o estudo da relação entre decisões políticas, coletivização e mortalidade.\n10.4. Timothy Cheek\nObra: Estudos sobre Mao Zedong, fontes documentais e história política da China contemporânea.\nContribuição:\nCheek contribui para a crítica documental dos discursos e registros políticos de Mao, discutindo a autenticidade, a origem e os limites interpretativos das fontes.",
      "supportingReference": "Capítulo 10 — Seção 10"
    },
    {
      "number": 2,
      "authorOrSchool": "CAMBOJA — POL POT E O KHMER VERMELHO",
      "synthesisText": "11.1. Ben Kiernan\nObra: The Pol Pot Regime: Race, Power, and Genocide in Cambodia under the Khmer Rouge, 1975–79.\nEditora: Yale University Press, 2008.\nContribuição:\nKiernan é um dos principais pesquisadores do regime do Khmer Vermelho. Sua obra examina a formação ideológica do movimento, a reorganização social, a perseguição de grupos populacionais e a violência política.\nO autor também investiga o componente étnico da violência, especialmente a perseguição contra vietnamitas e cham.\n11.2. David Chandler\nObra: Voices from S-21: Terror and History in Pol Pot's Secret Prison.\nEditora: University of California Press, 1999.\nContribuição:\nChandler analisa os arquivos da prisão S-21 e a estrutura burocrática do terror. Seu trabalho permite compreender como a documentação produzida pelo aparato repressivo pode ser utilizada para reconstruir o funcionamento de uma instituição de encarceramento e execução.\n11.3. Elizabeth Becker\nObra: When the War Was Over: Cambodia and the Khmer Rouge Revolution.\nEditora: PublicAffairs.\nContribuição:\nBecker investiga a revolução cambojana, a ascensão do Khmer Vermelho e as consequências sociais e políticas do regime.\n11.4. Craig Etcheson\nObra: After the Killing Fields: Lessons from the Cambodian Genocide.\nEditora: Praeger, 2005.\nContribuição:\nEtcheson examina a documentação, a justiça de transição e os esforços de reconstrução da memória histórica após o genocídio cambojano.",
      "supportingReference": "Capítulo 10 — Seção 11"
    },
    {
      "number": 3,
      "authorOrSchool": "ETIÓPIA — DERG E TERROR VERMELHO",
      "synthesisText": "12.1. Jacob Wiebel\nObra: “The Ethiopian Red Terror”.\nPublicação: Oxford Research Encyclopedia of African History, 2017.\nContribuição:\nWiebel analisa o Terror Vermelho como um processo de violência política e intercomunitária, destacando a atuação do regime militar, dos organismos de segurança e das milícias.\nSua pesquisa também chama atenção para as dificuldades de estabelecer números definitivos de vítimas e para a necessidade de diferenciar o Terror Vermelho de outros conflitos ocorridos simultaneamente na Etiópia.\n12.2. Bahru Zewde\nObra: Estudos sobre a história contemporânea da Etiópia e o Terror Vermelho.\nContribuição:\nZewde oferece uma perspectiva histórica sobre a revolução de 1974, a formação do Derg e as transformações políticas que levaram à repressão.\n12.3. Teshome Debasu\nObra: Political Violence During the Därg Regime: Red Terror in Däbrä Marqos Town, 1977–1978.\nInstituição: Addis Ababa University, 2019.\nContribuição:\nA pesquisa examina a repressão em uma localidade específica e ajuda a compreender a dimensão territorial do Terror Vermelho, incluindo a atuação de estruturas de segurança e instituições locais.",
      "supportingReference": "Capítulo 10 — Seção 12"
    },
    {
      "number": 4,
      "authorOrSchool": "COREIA DO NORTE — ESTADO TOTALITÁRIO, CAMPOS POLÍTICOS E FOME",
      "synthesisText": "13.1. Comissão de Inquérito das Nações Unidas\nObra: Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea.\nInstituição: Conselho de Direitos Humanos da ONU, 2014.\nContribuição:\nO relatório apresenta uma investigação internacional sobre o sistema de repressão norte-coreano, incluindo campos de prisioneiros políticos, desaparecimentos, tortura, controle da população e violações sistemáticas.\nEmbora seja uma fonte institucional e não uma monografia historiográfica, sua documentação constitui referência essencial para o capítulo.\n13.2. Andrei Lankov\nObras: Estudos sobre a história política e a sociedade da Coreia do Norte.\nContribuição:\nLankov investiga a formação do Estado norte-coreano, a consolidação da dinastia Kim, a estrutura política e as transformações da sociedade norte-coreana.\n13.3. Bradley K. Martin\nObra: Under the Loving Care of the Fatherly Leader: North Korea and the Kim Dynasty.\nEditora: Thomas Dunne Books, 2004.\nContribuição:\nMartin apresenta uma investigação extensa sobre a formação da dinastia Kim e o desenvolvimento do sistema político norte-coreano.\n13.4. Stephan Haggard e Marcus Noland\nObra: Famine in North Korea: Markets, Aid, and Reform.\nEditora: Columbia University Press, 2007.\nContribuição:\nOs autores estudam a fome da década de 1990, as respostas governamentais, os mercados informais e a assistência internacional.",
      "supportingReference": "Capítulo 10 — Seção 13"
    },
    {
      "number": 5,
      "authorOrSchool": "VIETNÃ — REEDUCAÇÃO E REFUGIADOS",
      "synthesisText": "14.1. Nathalie Nguyen\nPesquisa: Vietnam's Re-education Camps after 1975: Narratives of Detainees.\nInstituição: Monash University.\nContribuição:\nA pesquisa utiliza narrativas de ex-detidos para compreender a experiência dos campos de reeducação após a vitória comunista em 1975.\n14.2. Yến Lê Espiritu\nObra: Body Counts: The Vietnam War and Militarized Refuge(es).\nEditora: University of California Press, 2014.\nContribuição:\nEspiritu analisa a experiência dos refugiados vietnamitas, a militarização da condição de refugiado e a maneira pela qual a guerra continuou a produzir consequências sociais e políticas após seu encerramento formal.\n14.3. Tuan Hoang\nPesquisa: Estudos sobre a diáspora vietnamita e a memória da guerra.\nContribuição:\nHoang contribui para compreender a formação da diáspora vietnamita e a pluralidade das experiências de deslocamento, exílio e reassentamento.",
      "supportingReference": "Capítulo 10 — Seção 14"
    },
    {
      "number": 6,
      "authorOrSchool": "ANGOLA — MPLA E O 27 DE MAIO DE 1977",
      "synthesisText": "15.1. Lara Pawson\nObra: In the Name of the People: Angola's Forgotten Massacre.\nEditora: I.B. Tauris, 2014.\nContribuição:\nPawson investiga o 27 de Maio de 1977 e a memória da repressão que se seguiu. Sua pesquisa é importante para compreender o impacto do episódio sobre a sociedade angolana e as dificuldades de reconstrução histórica em contextos de silêncio político.\n15.2. Giselda Brito Silva\nPesquisa: “O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977”.\nAno: 2023.\nContribuição:\nA autora examina a formação do controle político do MPLA, a repressão dos discursos de oposição e o contexto do 27 de Maio.\n15.3. Estudos sobre memória, reconciliação e violência política em Angola\nContribuição:\nPesquisas sobre a reconciliação nacional e a memória do conflito angolano ajudam a compreender as disputas sobre a interpretação dos acontecimentos e a ausência de consenso sobre o número de vítimas.",
      "supportingReference": "Capítulo 10 — Seção 15"
    },
    {
      "number": 7,
      "authorOrSchool": "MOÇAMBIQUE — FRELIMO E O ESTADO SOCIALISTA",
      "synthesisText": "16.1. Benedito Machava\nObra: The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990.\nEditora: Ohio University Press, 2024.\nContribuição:\nMachava investiga os campos de reeducação, as políticas de punição e a construção do Estado socialista moçambicano.\nSua pesquisa é especialmente relevante por demonstrar a tensão entre a promessa de transformação social e as práticas de coerção e encarceramento.\n16.2. Benedito Machava\nArtigo: “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”.\nPublicação: The Journal of African History, 2019.\nContribuição:\nO artigo analisa a relação entre os campos de reeducação, a austeridade econômica e a formação de um sistema de controle estatal.\n16.3. Carlos Quembo\nObra: Poder do Poder: Operação Produção e a reorganização social em Moçambique.\nContribuição:\nA pesquisa contribui para o estudo da Operação Produção e dos mecanismos de reorganização social implementados pelo governo moçambicano.",
      "supportingReference": "Capítulo 10 — Seção 16"
    },
    {
      "number": 8,
      "authorOrSchool": "CUBA — REVOLUÇÃO E CONSOLIDAÇÃO DO PARTIDO ÚNICO",
      "synthesisText": "17.1. Luis Martínez-Fernández\nObra: Revolutionary Cuba: A History.\nContribuição:\nMartínez-Fernández apresenta uma interpretação histórica abrangente da Revolução Cubana, abordando a reforma agrária, as campanhas de alfabetização, as políticas sociais, a consolidação do partido único, a repressão política e os movimentos de exílio.\nSua pesquisa é importante porque permite compreender as realizações sociais e as restrições políticas dentro de uma mesma análise histórica.\n17.2. Marifeli Pérez-Stable\nObra: The Cuban Revolution: Origins, Course, and Legacy.\nEditora: Oxford University Press.\nContribuição:\nPérez-Stable analisa as origens da revolução, sua trajetória institucional e as transformações da sociedade cubana.\n17.3. Samuel Farber\nObras: Estudos sobre a Revolução Cubana e a formação do sistema político pós-1959.\nContribuição:\nFarber apresenta uma interpretação crítica da organização política cubana, com atenção à concentração do poder, à participação popular e às relações entre partido e sociedade.",
      "supportingReference": "Capítulo 10 — Seção 17"
    },
    {
      "number": 9,
      "authorOrSchool": "NICARÁGUA — REVOLUÇÃO SANDINISTA",
      "synthesisText": "18.1. Thomas W. Walker\nObra: Nicaragua: Living in the Shadow of the Eagle.\nContribuição:\nWalker examina a história política nicaraguense, a Revolução Sandinista, a intervenção dos Estados Unidos e os conflitos internos do país.\n18.2. Robert S. Leiken\nObra: Estudos sobre a Revolução Sandinista e a política internacional da América Central.\nContribuição:\nSeus trabalhos ajudam a compreender a relação entre o governo sandinista, a oposição interna e a conjuntura da Guerra Fria.\n18.3. Human Rights Watch\nDocumentação: Relatórios sobre direitos humanos na América Central e na Nicarágua.\nContribuição:\nOs relatórios permitem investigar denúncias de violações de direitos humanos, conflitos com comunidades indígenas e restrições políticas durante a década de 1980.",
      "supportingReference": "Capítulo 10 — Seção 18"
    }
  ],
  "referenceCategories": [
    {
      "category": "CHINA",
      "items": [
        "CHEEK, Timothy. Estudos sobre Mao Zedong e a história política chinesa.\nDIKÖTTER, Frank. Mao's Great Famine: The History of China's Most Devastating Catastrophe, 1958–1962. New York: Walker & Company, 2010.\nMACFARQUHAR, Roderick. The Origins of the Cultural Revolution. Oxford: Oxford University Press.\nMACFARQUHAR, Roderick; CHEEK, Timothy; WU, Eugene (org.). The Secret Speeches of Chairman Mao: From the Hundred Flowers to the Great Leap Forward. Cambridge, MA: Harvard University Asia Center, 1989.\nYANG, Jisheng. Tombstone: The Great Chinese Famine, 1958–1962."
      ]
    },
    {
      "category": "CAMBOJA",
      "items": [
        "BECKER, Elizabeth. When the War Was Over: Cambodia and the Khmer Rouge Revolution. New York: PublicAffairs.\nCHANDLER, David. Voices from S-21: Terror and History in Pol Pot's Secret Prison. Berkeley: University of California Press, 1999.\nETCHESON, Craig. After the Killing Fields: Lessons from the Cambodian Genocide. Westport: Praeger, 2005.\nKIERNAN, Ben. The Pol Pot Regime: Race, Power, and Genocide in Cambodia under the Khmer Rouge, 1975–79. New Haven: Yale University Press, 2008."
      ]
    },
    {
      "category": "ETIÓPIA",
      "items": [
        "WIEBEL, Jacob. “The Ethiopian Red Terror”. Oxford Research Encyclopedia of African History, 2017.\nTESHOME, Debasu. Political Violence During the Därg Regime: Red Terror in Däbrä Marqos Town, 1977–1978. Addis Ababa University, 2019.\nZEWDE, Bahru. Estudos sobre a história contemporânea da Etiópia.\nAMNESTY INTERNATIONAL. Relatórios sobre violações de direitos humanos na Etiópia durante o regime militar."
      ]
    },
    {
      "category": "COREIA DO NORTE",
      "items": [
        "HAGGARD, Stephan; NOLAND, Marcus. Famine in North Korea: Markets, Aid, and Reform. New York: Columbia University Press, 2007.\nLANKOV, Andrei. Estudos sobre a história política da Coreia do Norte.\nMARTIN, Bradley K. Under the Loving Care of the Fatherly Leader: North Korea and the Kim Dynasty. New York: Thomas Dunne Books, 2004.\nUNITED NATIONS HUMAN RIGHTS COUNCIL. Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea. A/HRC/25/63, 2014."
      ]
    },
    {
      "category": "VIETNÃ",
      "items": [
        "ESPIRITU, Yến Lê. Body Counts: The Vietnam War and Militarized Refuge(es). Berkeley: University of California Press, 2014.\nNGUYEN, Nathalie. Vietnam's Re-education Camps after 1975: Narratives of Detainees. Monash University.\nHOANG, Tuan. Estudos sobre a diáspora vietnamita e a memória da Guerra do Vietnã."
      ]
    },
    {
      "category": "ANGOLA",
      "items": [
        "PAWSON, Lara. In the Name of the People: Angola's Forgotten Massacre. London: I.B. Tauris, 2014.\nSILVA, Giselda Brito. “O MPLA no processo de transição da independência de Angola: do controle dos discursos de oposição à repressão no 27 de maio de 1977”. 2023."
      ]
    },
    {
      "category": "MOÇAMBIQUE",
      "items": [
        "MACHAVA, Benedito. “Reeducation Camps, Austerity, and the Carceral Regime in Socialist Mozambique (1974–79)”. The Journal of African History, 2019.\nMACHAVA, Benedito. The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990. Athens: Ohio University Press, 2024.\nQUEMBO, Carlos. Poder do Poder: Operação Produção e a reorganização social em Moçambique."
      ]
    },
    {
      "category": "CUBA",
      "items": [
        "FARBER, Samuel. Estudos sobre a Revolução Cubana e o sistema político pós-1959.\nMARTÍNEZ-FERNÁNDEZ, Luis. Revolutionary Cuba: A History.\nPÉREZ-STABLE, Marifeli. The Cuban Revolution: Origins, Course, and Legacy. Oxford: Oxford University Press.\nREPÚBLICA DE CUBA. Constitución de la República de Cuba. 1976."
      ]
    },
    {
      "category": "NICARÁGUA",
      "items": [
        "WALKER, Thomas W. Nicaragua: Living in the Shadow of the Eagle.\nLEIKEN, Robert S. Estudos sobre a Revolução Sandinista e a política da América Central.\nHUMAN RIGHTS WATCH. Relatórios sobre direitos humanos na América Central e na Nicarágua."
      ]
    }
  ],
  "consensosAcademicos": "Consenso em torno da natureza autoritária dos regimes de partido único, da concentração extrema do poder estatal e do custo humano avassalador decorrente de políticas de coletivização forçada, expurgos e fomes coletivas.",
  "controversiasELimitacoesDasFontes": "Limitações no acesso irrestrito a arquivos centrais de segurança de Estado e debates historiográficos sobre a intencionalidade deliberada de determinadas fomes em comparação com falhas e rigores burocráticos e administrativos."
,
  "methodologicalNote": "Expansão capítulo 10: citações literais só com página conferida; sem página, síntese atribuída rotulada. Números com faixa, método, período e território. Links verificados em verifiedLinksDatabase (tópico 111).",
  "consolidatedReferences": [
      "ANDERSON, David L. *The Vietnam War*. New York: Palgrave Macmillan, 2005.",
      "ANDORS, Phyllis. *The Unfinished Liberation of Chinese Women, 1949–1980*. Bloomington: Indiana University Press, 1983.",
      "APPLEBAUM, Anne. *Iron Curtain: The Crushing of Eastern Europe, 1944–1956*. New York: Doubleday, 2012.",
      "ARENDT, Hannah. *The Origins of Totalitarianism*. New York: Harcourt, 1951.",
      "AVRICH, Paul. *Kronstadt, 1921*. Princeton: Princeton University Press, 1970.",
      "BAABAR. *Twentieth Century Mongolia*. Cambridge: White Horse Press, 1999.",
      "BANAC, Ivo. *With Stalin Against Tito: Cominformist Splits in Yugoslav Communism*. Ithaca: Cornell University Press, 1988.",
      "BAUM, Richard. *Burying Mao: Chinese Politics in the Age of Deng Xiaoping*. Princeton: Princeton University Press, 1994.",
      "BECKER, Elizabeth. *When the War Was Over: The Voices of Cambodia's Revolution and Its People*. New York: Simon & Schuster, 1986.",
      "BEREND, Ivan T. *Central and Eastern Europe, 1944–1993: Detour from the Periphery to the Periphery*. Cambridge: Cambridge University Press, 1996.",
      "BERNHARD, Michael H. *The Origins of Democratization in Poland: Workers, Intellectuals, and Oppositional Politics, 1976–1980*. New York: Columbia University Press, 1993.",
      "BOOTH, John A.; WADE, Christine J.; WALKER, Thomas W. *Understanding Central America: Global Forces, Rebellion, and Change*. 6. ed. Boulder: Westview Press, 2015.",
      "BRAITHWAITE, Rodric. *Afgantsy: The Russians in Afghanistan, 1979–1989*. New York: Oxford University Press, 2011.",
      "BROOK, Timothy. *Quelling the People: The Military Suppression of the Beijing Democracy Movement*. New York: Oxford University Press, 1992.",
      "BROWN, Archie. *The rise and fall of communism*. New York: Ecco, 2009.",
      "CHANDLER, David P. *Brother Number One: A Political Biography of Pol Pot*. Boulder: Westview Press, 1999.",
      "CHANDLER, David P. *The Tragedy of Cambodian History: Politics, War, and Revolution Since 1945*. New Haven: Yale University Press, 1991.",
      "CHANDLER, David. *Voices from S-21: Terror and History in Pol Pot's Secret Prison*. Berkeley: University of California Press, 1999.",
      "CHA, Victor. *The Impossible State: North Korea, Past and Future*. New York: Ecco, 2012.",
      "CLAPHAM, Christopher. *Transformation and Continuity in Revolutionary Ethiopia*. Cambridge: Cambridge University Press, 1988.",
      "CLAUDÍN, Fernando. *The Communist Movement: From Comintern to Cominform*. New York: Monthly Review Press, 1975.",
      "CLOSE, David. *Nicaragua: The Chamorro Years*. Boulder: Lynne Rienner, 1999.",
      "COHEN, Dara Kay. *Rape during Civil War*. Ithaca: Cornell University Press, 2016.",
      "CONQUEST, Robert. *The Great Terror: A Reassessment*. New York: Oxford University Press, 1990.",
      "CORRALES, Javier; PENFOLD, Michael. *Dragon in the Tropics: Hugo Chávez and the Political Economy of Revolution in Venezuela*. Washington: Brookings Institution Press, 2011.",
      "COURTOIS, Stéphane et al. *The Black Book of Communism: Crimes, Terror, Repression*. Cambridge: Harvard University Press, 1999.",
      "CRAMPTON, Richard J. *Eastern Europe in the Twentieth Century – and After*. 2. ed. London: Routledge, 1997.",
      "CROLL, Elisabeth. *Feminism and Socialism in China*. London: Routledge, 1978.",
      "CUMINGS, Bruce. *Korea's Place in the Sun: A Modern History*. New York: W. W. Norton, 1997.",
      "DELETANT, Dennis. *Communist Terror in Romania: Gheorghiu-Dej and the Police State, 1948–1965*. London: Hurst, 1999.",
      "DELETANT, Dennis. *Romania under Communism: Paradox and Degeneration*. London: Routledge, 2019.",
      "DESBARATS, Jacqueline. Repression in the Socialist Republic of Vietnam: Executions and Population Relocation. In: MOORE, John Norton (ed.). *The Vietnam Debate*. Lanham: University Press of America, 1990.",
      "DE WAAL, Alex. *Evil Days: Thirty Years of War and Famine in Ethiopia*. New York: Human Rights Watch, 1991.",
      "DE WAAL, Alex. *Famine Crimes: Politics and the Disaster Relief Industry in Africa*. Bloomington: Indiana University Press, 1997.",
      "DIKÖTTER, Frank. *Mao's Great Famine: The History of China's Most Devastating Catastrophe, 1958–1962*. New York: Walker & Company, 2010.",
      "DIKÖTTER, Frank. *The Cultural Revolution: A People's History, 1962–1976*. London: Bloomsbury, 2016.",
      "DIKÖTTER, Frank. *The Tragedy of Liberation: A History of the Chinese Revolution, 1945–1957*. London: Bloomsbury, 2013.",
      "DORRONSORO, Gilles. *Revolution Unending: Afghanistan, 1979 to the Present*. New York: Columbia University Press, 2005.",
      "DUNKERLEY, James. *Power in the Isthmus: A Political History of Modern Central America*. London: Verso, 1988.",
      "EBERSTADT, Nicholas. *The North Korean Economy: Between Crisis and Catastrophe*. New Brunswick: Transaction, 2007.",
      "EINHORN, Barbara. *Cinderella Goes to Market: Citizenship, Gender and Women's Movements in East Central Europe*. London: Verso, 1993.",
      "ELEY, Geoff. *Forging Democracy: The History of the Left in Europe, 1850–2000*. New York: Oxford University Press, 2002.",
      "ELLNER, Steve. *Rethinking Venezuelan Politics: Class, Conflict, and the Chávez Phenomenon*. Boulder: Lynne Rienner, 2008.",
      "ESPIRITU, Yến Lê. *Body Counts: The Vietnam War and Militarized Refuge(es)*. Berkeley: University of California Press, 2014.",
      "ETCHESON, Craig. *After the Killing Fields: Lessons from the Cambodian Genocide*. Westport: Praeger, 2005.",
      "EVANS, Grant. *A Short History of Laos: The Land in Between*. Crows Nest: Allen & Unwin, 2002.",
      "EVANS, Harriet. *Women and Sexuality in China: Dominant Discourses of Female Sexuality and Gender since 1949*. Cambridge: Polity, 1997.",
      "EXTRAORDINARY CHAMBERS IN THE COURTS OF CAMBODIA. *Case 002/19-09-2007*. Phnom Penh.",
      "FEWSMITH, Joseph. *China since Tiananmen: The Politics of Transition*. Cambridge: Cambridge University Press, 2001.",
      "FIGES, Orlando. *A people's tragedy*: the Russian Revolution, 1891-1924. New York: Viking, 1996.",
      "FITZPATRICK, Sheila. *Everyday Stalinism: Ordinary Life in Extraordinary Times: Soviet Russia in the 1930s*. New York: Oxford University Press, 1999.",
      "FITZPATRICK, Sheila. *The Russian Revolution*. 4. ed. Oxford: Oxford University Press, 2017.",
      "FONG, Brian C. H. *Hong Kong's Governance under Chinese Sovereignty: The Failure of the State-Business Alliance after 1997*. London: Routledge, 2017.",
      "FULBROOK, Mary. *Anatomy of a Dictatorship: Inside the GDR, 1949–1989*. Oxford: Oxford University Press, 1995.",
      "GAL, Susan; KLIGMAN, Gail. *The Politics of Gender after Socialism: A Comparative-Historical Essay*. Princeton: Princeton University Press, 2000.",
      "GARNAUT, Anthony. Hard Facts and Half-Truths: The New Archival History of China's Great Famine. *China Information*, v. 27, n. 2, 2013.",
      "GARNAUT, Anthony. Hard facts and half-truths: The new archival history of China's Great Famine. *Modern China*, 2013.",
      "GARTON ASH, Timothy. *The Polish Revolution: Solidarity*. 3. ed. New Haven: Yale University Press, 2002.",
      "GARTON ASH, Timothy. *The Polish revolution*: Solidarity. New Haven: Yale University Press, 1993.",
      "GATI, Charles. *Failed Illusions: Moscow, Washington, Budapest, and the 1956 Hungarian Revolt*. Stanford: Stanford University Press, 2006.",
      "GATI, Charles. *Failed illusions*: Moscow, Washington, Budapest, and the 1956 Hungarian revolt. Washington: Woodrow Wilson Center Press, 2006.",
      "GATRELL, Peter. *The Making of the Modern Refugee*. Oxford: Oxford University Press, 2013.",
      "GETTY, J. Arch; NAUMOV, Oleg V. *The Road to Terror: Stalin and the Self-Destruction of the Bolsheviks, 1932–1939*. New Haven: Yale University Press, 1999.",
      "GINSBORG, Paul. *A History of Contemporary Italy: Society and Politics, 1943–1988*. London: Penguin, 1990.",
      "GOODKIND, Daniel; WEST, Loraine; JOHNSON, Peter. A Reassessment of Mortality in North Korea, 1993–2008. *Population and Development Review*, v. 37, n. 2, 2011.",
      "GOTT, Richard. *Cuba: A New History*. New Haven: Yale University Press, 2004.",
      "GRANVILLE, Johanna. *The First Domino: International Decision Making During the Hungarian Crisis of 1956*. College Station: Texas A&M University Press, 2004.",
      "GREENHALGH, Susan. *Just One Child: Science and Policy in Deng's China*. Berkeley: University of California Press, 2008.",
      "GREGOR, A. James. *Marxism, Fascism, and Totalitarianism: Chapters in the Intellectual History of Radicalism*. Stanford: Stanford University Press, 2009.",
      "GROSS, Jan T. *Fear: Anti-Semitism in Poland After Auschwitz*. New York: Random House, 2006.",
      "HAGGARD, Stephan; NOLAND, Marcus. *Famine in North Korea: Markets, Aid, and Reform*. New York: Columbia University Press, 2007.",
      "HAGGARD, Stephan; NOLAND, Marcus. *Hard Target: Sanctions, Inducements, and the Case of North Korea*. Stanford: Stanford University Press, 2017.",
      "HAGGARD, Stephan; NOLAN, Marcus. *Famine in North Korea: Markets, Aid, and Reform*. New York: Columbia University Press, 2007.",
      "HASLAM, Jonathan. *The Spectre of War: International Communism and the Origins of World War II*. Princeton: Princeton University Press, 2021.",
      "HELLMAN, Stephen. *Italian Communism in Transition: The Rise and Fall of the Historic Compromise in Turin, 1975–1980*. New York: Oxford University Press, 1988.",
      "HERSHATTER, Gail. *The Gender of Memory: Rural Women and China's Collective Past*. Berkeley: University of California Press, 2011.",
      "HEUVELINE, Patrick. The Demographic Analysis of Mortality Crises: The Case of Cambodia, 1970–1979. In: REED, Holly E.; KEELY, Charles B. (ed.). *Forced Migration and Mortality*. Washington: National Academy Press, 2001.",
      "HOBSBAWM, Eric. *The Age of Extremes: The Short Twentieth Century, 1914–1991*. London: Michael Joseph, 1994.",
      "JUDT, Tony. *Postwar: A History of Europe Since 1945*. New York: Penguin Press, 2005.",
      "KALINOVSKY, Artemy M. *A Long Goodbye: The Soviet Withdrawal from Afghanistan*. Cambridge: Harvard University Press, 2011.",
      "KALYVAS, Stathis N. *The Logic of Violence in Civil War*. Cambridge: Cambridge University Press, 2006.",
      "KAPCIA, Antoni. *Cuba in Revolution: A History since the Fifties*. London: Reaktion, 2008.",
      "KAPLE, Deborah A. *Dream of a Red Factory: The Legacy of High Stalinism in China*. New York: Oxford University Press, 1994.",
      "KAPLONSKI, Christopher. *The Lama question*: violence, sovereignty, and exception in early socialist Mongolia. Honolulu: University of Hawai'i Press, 2014.",
      "KAPLONSKI, Christopher. *Truth, History and Politics in Mongolia: The Memory of Heroes*. London: Routledge, 2014.",
      "KELLER, Edmond J. *Revolutionary Ethiopia: From Empire to People's Republic*. Bloomington: Indiana University Press, 1988.",
      "KEMP-WELCH, Anthony. *Poland Under Communism: A Cold War History*. Cambridge: Cambridge University Press, 2008.",
      "KENNEY, Padraic. *A Carnival of Revolution: Central Europe, 1989*. Princeton: Princeton University Press, 2002.",
      "KERKVLIET, Benedict J. Tria. *The Power of Everyday Politics: How Vietnamese Peasants Transformed National Policy*. Ithaca: Cornell University Press, 2005.",
      "KIERNAN, Ben. *How Pol Pot Came to Power*. New Haven: Yale University Press, 2004.",
      "KIERNAN, Ben. *The Pol Pot Regime: Race, Power, and Genocide in Cambodia under the Khmer Rouge, 1975–79*. 3. ed. New Haven: Yale University Press, 2008.",
      "KIERNAN, Ben. *The Pol Pot Regime: Race, Power, and Genocide in Cambodia under the Khmer Rouge, 1975–1979*. 3. ed. New Haven: Yale University Press, 2008.",
      "KIERNAN, Ben. The Pol Pot regime's simultaneous war against Vietnam and genocide of Cambodia's ethnic Vietnamese minority. *Critical Asian Studies*, v. 53, n. 3, 2021.",
      "KLIGMAN, Gail. *The Politics of Duplicity: Controlling Reproduction in Ceaușescu's Romania*. Berkeley: University of California Press, 1998.",
      "KOTKIN, Stephen. *Armageddon averted*: the Soviet collapse, 1970-2000. Updated ed. Oxford: Oxford University Press, 2008.",
      "KOTKIN, Stephen. *Stalin: Paradoxes of Power, 1878–1928*. New York: Penguin Press, 2014.",
      "LANKOV, Andrei. *The Real North Korea: Life and Politics in the Failed Stalinist Utopia*. New York: Oxford University Press, 2013.",
      "LANKOV, Andrei. *The Real North Korea: Life and Politics in the Failed Stalinist Utopia*. Oxford: Oxford University Press, 2013.",
      "LEVY, Robert. *Ana Pauker: The Rise and Fall of a Jewish Communist*. Berkeley: University of California Press, 2001.",
      "LIM, Louisa. *The People's Republic of Amnesia: Tiananmen Revisited*. New York: Oxford University Press, 2014.",
      "LIM, Louisa. *The People's Republic of amnesia*: Tiananmen revisited. Oxford: Oxford University Press, 2014.",
      "LONDON, Jonathan D. *Politics in Contemporary Vietnam: Party, State, and Authority Relations*. London: Palgrave Macmillan, 2014.",
      "LÜTHI, Lorenz M. *The Sino-Soviet Split: Cold War in the Communist World*. Princeton: Princeton University Press, 2008.",
      "MACFARQUHAR, Roderick; SCHOENHALS, Michael. *Mao's Last Revolution*. Cambridge: Harvard University Press, 2006.",
      "MACHAVA, Benedito Luís. *The Morality of Revolution: Reeducation Camps and the Politics of Punishment in Socialist Mozambique, 1968–1990*. Athens: Ohio University Press, 2024.",
      "MACHAVA, Benedito. Reeducation camps, austerity, and the carceral regime in socialist Mozambique (1974–79). *The Journal of African History*, v. 60, n. 3, 2019.",
      "MAJOR, Patrick. *Behind the Berlin Wall: East Germany and the Frontiers of Power*. Oxford: Oxford University Press, 2010.",
      "MARGOLIN, Jean-Louis. China: A Long March into Night; Cambodia: The Country of Disconcerting Crimes. In: COURTOIS, Stéphane et al. *The Black Book of Communism*. Cambridge: Harvard University Press, 1999.",
      "MARKAKIS, John; AYELE, Nega. *Class and Revolution in Ethiopia*. Nottingham: Spokesman, 1978.",
      "MARTÍNEZ-FERNÁNDEZ, Luis. *Revolutionary Cuba: A History*. Gainesville: University Press of Florida, 2014.",
      "MAZOWER, Mark. *Dark Continent: Europe's Twentieth Century*. London: Allen Lane, 1998.",
      "McDERMOTT, Kevin; AGNEW, Jeremy. *The Comintern: A History of International Communism from Lenin to Stalin*. Basingstoke: Macmillan, 1996.",
      "MILLWARD, James A. *Eurasian Crossroads: A History of Xinjiang*. 2. ed. New York: Columbia University Press, 2021.",
      "MYERS, Brian Reynolds. *North Korea's Juche Myth*. Busan: Sthele Press, 2015.",
      "MYERS, Brian Reynolds. *The Cleanest Race: How North Koreans See Themselves and Why It Matters*. Brooklyn: Melville House, 2010.",
      "NAIMARK, Norman M. *Stalin's Genocides*. Princeton: Princeton University Press, 2010.",
      "NAIMARK, Norman M. *The Russians in Germany: A History of the Soviet Zone of Occupation, 1945–1949*. Cambridge: Harvard University Press, 1995.",
      "NATHAN, Andrew J.; LINK, E. Perry (org.). *The Tiananmen papers*. New York: PublicAffairs, 2001.",
      "NATHAN, Andrew J.; LINK, Perry (ed.). *The Tiananmen Papers*. New York: PublicAffairs, 2001.",
      "NAUGHTON, Barry. *The Chinese Economy: Adaptation and Growth*. 2. ed. Cambridge: MIT Press, 2018.",
      "NGUYEN, Lien-Hang T. (ed.). *The Cambridge History of the Vietnam War*. Cambridge: Cambridge University Press, 2024.",
      "NGUYEN, Lien-Hang T. *Hanoi's War: An International History of the War for Peace in Vietnam*. Chapel Hill: University of North Carolina Press, 2012.",
      "NGUYEN, Nathalie. Vietnam's re-education camps after 1975: Narratives of detainees. In: estudos sobre a diáspora vietnamita e memória do pós-guerra.",
      "ONU. *Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea*. Genebra: Nações Unidas, 2014.",
      "ORGANIZAÇÃO DAS NAÇÕES UNIDAS. *Report of the commission of inquiry on human rights in the Democratic People's Republic of Korea*. Genebra: Conselho de Direitos Humanos, 2014.",
      "OST, David. *Solidarity and the Politics of Anti-Politics: Opposition and Reform in Poland Since 1968*. Philadelphia: Temple University Press, 1990.",
      "OSTERMANN, Christian F. *Uprising in East Germany 1953*: the Cold War, the German question, and the first major upheaval behind the Iron Curtain. Budapest: Central European University Press, 2001.",
      "PACZKOWSKI, Andrzej. *Revolution and counterrevolution in Poland, 1980-1989*: Solidarity, martial law, and the end of communism in Europe. Rochester: University of Rochester Press, 2015.",
      "PAWSON, Lara. *In the Name of the People: Angola's Forgotten Massacre*. London: I.B. Tauris, 2014.",
      "PENN, Shana. *Solidarity's Secret: The Women Who Defeated Communism in Poland*. Ann Arbor: University of Michigan Press, 2005.",
      "PEPPER, Suzanne. *Keeping Democracy at Bay: Hong Kong and the Challenge of Chinese Political Reform*. Lanham: Rowman & Littlefield, 2008.",
      "PITTAWAY, Mark. *Eastern Europe, 1939–2000*. London: Arnold, 2004.",
      "PITTAWAY, Mark. *The Workers' State: Industrial Labor and the Making of Socialist Hungary, 1944–1958*. Pittsburgh: University of Pittsburgh Press, 2012.",
      "PONS, Silvio. *The Global Revolution: A History of International Communism, 1917–1991*. Oxford: Oxford University Press, 2014.",
      "PRAŻMOWSKA, Anita J. *Civil War in Poland, 1942–1948*. Basingstoke: Palgrave Macmillan, 2004.",
      "PRESTON, Paul. *The Triumph of Democracy in Spain*. London: Methuen, 1986.",
      "PÉREZ-STABLE, Marifeli. *The Cuban Revolution: Origins, Course, and Legacy*. 3. ed. New York: Oxford University Press, 2012.",
      "RADCHENKO, Sergey. *Two Suns in the Heavens: The Sino-Soviet Struggle for Supremacy, 1962–1967*. Stanford: Stanford University Press, 2009.",
      "RAMET, Sabrina P. (ed.). *Gender Politics in the Western Balkans: Women and Society in Yugoslavia and the Yugoslav Successor States*. University Park: Pennsylvania State University Press, 1999.",
      "RAMET, Sabrina P. *The Three Yugoslavias: State-Building and Legitimation, 1918–2005*. Washington, DC: Woodrow Wilson Center Press, 2006.",
      "RANDALL, Margaret. *Women in Cuba: Twenty Years Later*. New York: Smyrna Press, 1981.",
      "ROBERTS, Sean R. *The War on the Uyghurs: China's Internal Campaign against a Muslim Minority*. Princeton: Princeton University Press, 2020.",
      "ROSSABI, Morris. *Modern Mongolia: From Khans to Commissars to Capitalists*. Berkeley: University of California Press, 2005.",
      "ROSS, Corey. *Constructing Socialism at the Grass-Roots: The Transformation of East Germany, 1945–65*. Basingstoke: Macmillan, 2000.",
      "ROSS, George. *Workers and Communists in France: From Popular Front to Eurocommunism*. Berkeley: University of California Press, 1982.",
      "RUBIN, Barnett R. *The Fragmentation of Afghanistan: State Formation and Collapse in the International System*. 2. ed. New Haven: Yale University Press, 2002.",
      "SAIKAL, Amin. *Modern Afghanistan: A History of Struggle and Survival*. London: I. B. Tauris, 2004.",
      "SANDERS, Alan J. K. *Historical Dictionary of Mongolia*. 3. ed. Lanham: Scarecrow Press, 2010.",
      "SASOON, Donald. *One Hundred Years of Socialism: The West European Left in the Twentieth Century*. London: I.B. Tauris, 1996.",
      "SERVICE, Robert. *Comrades: A History of World Communism*. Cambridge: Harvard University Press, 2007.",
      "SHORT, Philip. *Pol Pot: Anatomy of a Nightmare*. New York: Henry Holt, 2004.",
      "SILVA, Giselda Brito. O MPLA no processo de transição da independência em Angola: do controle dos discursos de oposição à repressão no “27 de maio de 1977”. *História Unicap*, v. 10, n. 19, 2023.",
      "SKILLING, H. Gordon. *Czechoslovakia's interrupted revolution*. Princeton: Princeton University Press, 1976.",
      "STRAUS, Scott. *Fundamentals of Genocide and Mass Atrocity Prevention*. Washington: United States Holocaust Memorial Museum, 2016.",
      "STRAUS, Scott. *Making and Unmaking Nations: War, Leadership, and Genocide in Modern Africa*. Ithaca: Cornell University Press, 2015.",
      "STUART-FOX, Martin. *A History of Laos*. Cambridge: Cambridge University Press, 1997.",
      "SUMMERS, Tim. *China's Hong Kong*: the politics of a global city. Newcastle upon Tyne: Agenda Publishing, 2019.",
      "SU, Yang. *Collective Killings in Rural China during the Cultural Revolution*. Cambridge: Cambridge University Press, 2011.",
      "TABEAU, Ewa; KHEAM, They. *Demographic Expert Report: The Khmer Rouge Victimisation*. Phnom Penh: Câmaras Extraordinárias dos Tribunais do Camboja, 2009.",
      "TALI, Jean-Michel Mabeko. *Dissidências e poder de Estado: o MPLA perante si próprio*. Luanda: Nzila, 2001.",
      "TERRILL, Ross. *Madame Mao: The White-Boned Demon*. 2. ed. Stanford: Stanford University Press, 1999.",
      "THAXTON, Ralph A. *Catastrophe and Contention in Rural China: Mao's Great Leap Forward Famine and the Origins of Righteous Resistance in Da Fo Village*. Cambridge: Cambridge University Press, 2008.",
      "TISMANEANU, Vladimir. *Stalinism for All Seasons: A Political History of Romanian Communism*. Berkeley: University of California Press, 2003.",
      "TISMĂNEANU, Vladimir. *Stalinism for All Seasons: A Political History of Romanian Communism*. Berkeley: University of California Press, 2003.",
      "TOTEN, Michael; BARTROP, Paul R. (eds.). *The Genocide Studies Reader*. London: Routledge, 2009.",
      "TRONVOLL, Kjetil; SCHAEFER, Charles; ANEME, Girmachew Alemu (eds.). *The Ethiopian Red Terror Trials: Transitional Justice Challenged*. Oxford: James Currey, 2009.",
      "TSANG, Steve. *A modern history of Hong Kong*. London: I. B. Tauris, 2007.",
      "UNITED NATIONS. *Report of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea*. A/HRC/25/63, 2014.",
      "UNITED NATIONS. *Report of the Detailed Findings of the Commission of Inquiry on Human Rights in the Democratic People's Republic of Korea*. A/HRC/25/CRP.1, 2014.",
      "URBAN, Joan Barth. *Moscow and the Italian Communist Party: From Togliatti to Berlinguer*. Ithaca: Cornell University Press, 1986.",
      "VILAS, Carlos M. *State, Class, and Ethnicity in Nicaragua: Capitalist Modernization and Revolutionary Change*. Boulder: Lynne Rienner, 1989.",
      "VINES, Alex. Mozambique's FRELIMO: Implications for democracy and democratic consolidation. Konrad Adenauer Stiftung, 2023.",
      "VOGEL, Ezra F. *Deng Xiaoping and the Transformation of China*. Cambridge: Harvard University Press, 2011.",
      "WALKER, Thomas W. *Nicaragua: The Land of Sandino*. Boulder: Westview Press, 1991.",
      "WEMHEUER, Felix. *Famine Politics in Maoist China and the Soviet Union*. New Haven: Yale University Press, 2014.",
      "WERTH, Nicolas. A State against Its People: Violence, Repression, and Terror in the Soviet Union. In: COURTOIS, Stéphane et al. *The Black Book of Communism*. Cambridge: Harvard University Press, 1999.",
      "WESTAD, Odd Arne. *The Cold War: A World History*. New York: Basic Books, 2017.",
      "WESTAD, Odd Arne. *The Global Cold War: Third World Interventions and the Making of Our Times*. Cambridge: Cambridge University Press, 2005.",
      "WEST, Richard. *Tito and the rise and fall of Yugoslavia*. London: Sinclair-Stevenson, 1994.",
      "WHITE, Lynn T. *Policies of Chaos: The Organizational Causes of Violence in China's Cultural Revolution*. Princeton: Princeton University Press, 1989.",
      "WHITE, Tyrene. *China's Longest Campaign: Birth Planning in the People's Republic, 1949–2005*. Ithaca: Cornell University Press, 2006.",
      "WIEBEL, Jacob; ADMASIE, Samuel Andreas. Rethinking the Ethiopian Red Terror: Approaches to Political Violence in Revolutionary Ethiopia. *The Journal of African History*, 2019.",
      "WIEBEL, Jacob. “Let the Red Terror Intensify”: Political Violence, Governance and Society in Urban Ethiopia, 1976–78. *The International Journal of African Historical Studies*, v. 48, n. 1, 2015.",
      "WILLIAMS, Kieran. *The Prague Spring and Its Aftermath: Czechoslovak Politics, 1968–1970*. Cambridge: Cambridge University Press, 1997.",
      "WITKE, Roxane. *Comrade Chiang Ch'ing*. Boston: Little, Brown, 1977.",
      "WOOD, Elisabeth Jean. Variation in Sexual Violence during War. *Politics & Society*, v. 34, n. 3, 2006.",
      "WOODWARD, Susan L. *Socialist Unemployment: The Political Economy of Yugoslavia, 1945–1990*. Princeton: Princeton University Press, 1995.",
      "YANG, Jisheng. *Tombstone: The Great Chinese Famine, 1958–1962*. New York: Farrar, Straus and Giroux, 2012.",
      "ZENZ, Adrian. Brainwashing, Police Guards and Coercive Internment: Evidence from Chinese Government Documents about the Nature and Extent of Xinjiang's “Vocational Training Internment Camps”. *Journal of Political Risk*, v. 7, n. 7, 2019.",
      "ZEWDЕ, Bahru. The History of the Red Terror. In: TRONVOLL, Kjetil; SCHAEFER, Charles; ANEME, Girmachew Alemu (eds.). *The Ethiopian Red Terror Trials*. Oxford: James Currey, 2009.",
      "ZUBOK, Vladislav M. *A Failed Empire: The Soviet Union in the Cold War from Stalin to Gorbachev*. Chapel Hill: University of North Carolina Press, 2007."
  ]
},
  106: {
      "title": "CITAÇÕES E DOCUMENTOS — Vanguardas Insurrecionais e Regimes de Partido Único (1871–1945)",
      "citations": [
          {
              "number": 1,
              "author": "Manifesto da Comuna de Paris (1871)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Publicado em meio ao cerco de Versalhes, define a Comuna como autonomia comunal, funcionários revogáveis e defesa pela Guarda Nacional, sem programa socialista unificado. É documento de uma coalizão plural de proudhonianos, blanquistas, jacobinos e internacionalistas, e por isso impede ler 1871 como simples ensaio do partido de vanguarda posterior. A referência de circulação é o jornal Paris Libre, de 21 de abril de 1871. COMUNA DE PARIS. Manifesto da Comuna de Paris. Paris Libre, Paris, 21 abr. 1871.",
              "source": "Manifesto da Comuna de Paris (1871)",
              "analise": "Publicado em meio ao cerco de Versalhes, define a Comuna como autonomia comunal, funcionários revogáveis e defesa pela Guarda Nacional, sem programa socialista unificado. É documento de uma coalizão plural de proudhonianos, blanquistas, jacobinos e internacionalistas, e por isso impede ler 1871 como simples ensaio do partido de vanguarda posterior. A referência de circulação é o jornal Paris Libre, de 21 de abril de 1871. COMUNA DE PARIS. Manifesto da Comuna de Paris. Paris Libre, Paris, 21 abr. 1871."
          },
          {
              "number": 2,
              "author": "A Guerra Civil na França, terceiro endereço (1871)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Marx escreve para a Associação Internacional dos Trabalhadores ainda durante a repressão da Comuna e transforma a experiência parisiense em teoria do Estado. A tese de que a classe operária não pode simplesmente tomar a máquina estatal pronta fundamentará leituras leninistas, mas o texto também celebra autogoverno, revogabilidade e federação de comunas. Deve ser lido como intervenção política imediata, não como tratado posterior sistematizado. MARX, Karl. A Guerra Civil na França. Londres: Associação Internacional dos Trabalhadores, 1871.",
              "source": "A Guerra Civil na França, terceiro endereço (1871)",
              "analise": "Marx escreve para a Associação Internacional dos Trabalhadores ainda durante a repressão da Comuna e transforma a experiência parisiense em teoria do Estado. A tese de que a classe operária não pode simplesmente tomar a máquina estatal pronta fundamentará leituras leninistas, mas o texto também celebra autogoverno, revogabilidade e federação de comunas. Deve ser lido como intervenção política imediata, não como tratado posterior sistematizado. MARX, Karl. A Guerra Civil na França. Londres: Associação Internacional dos Trabalhadores, 1871."
          },
          {
              "number": 3,
              "author": "História da Primeira Internacional, capítulo sobre a fundação da AIT (1864-1872)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): A obra de Stekloff reconstrói a fundação londrina da Associação Internacional dos Trabalhadores e sua pluralidade de sindicatos, proudhonianos, mazzinianos e marxistas. Como fonte secundária antiga, vale para cronologia e memória militante, mas exige confronto com atas e correspondência. Ela mostra que a primeira forma internacional não nasceu como partido único nem como centro de comando. STEKLOFF, G. M. History of the First International. Londres: Martin Lawrence, 1928.",
              "source": "História da Primeira Internacional, capítulo sobre a fundação da AIT (1864-1872)",
              "analise": "A obra de Stekloff reconstrói a fundação londrina da Associação Internacional dos Trabalhadores e sua pluralidade de sindicatos, proudhonianos, mazzinianos e marxistas. Como fonte secundária antiga, vale para cronologia e memória militante, mas exige confronto com atas e correspondência. Ela mostra que a primeira forma internacional não nasceu como partido único nem como centro de comando. STEKLOFF, G. M. History of the First International. Londres: Martin Lawrence, 1928."
          },
          {
              "number": 4,
              "author": "Manifesto de Zimmerwald (1915)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Socialistas de países beligerantes e neutros denunciam a guerra imperialista e o colapso da Segunda Internacional após os votos de créditos de guerra de 1914. O texto é compromisso entre centristas e esquerda zimmerwaldiana, sem adotar integralmente a palavra de ordem leninista de transformar guerra imperialista em guerra civil. Sua importância está em abrir a cisão que levará à Terceira Internacional. CONFERÊNCIA SOCIALISTA INTERNACIONAL DE ZIMMERWALD. Manifesto. Zimmerwald, set. 1915.",
              "source": "Manifesto de Zimmerwald (1915)",
              "analise": "Socialistas de países beligerantes e neutros denunciam a guerra imperialista e o colapso da Segunda Internacional após os votos de créditos de guerra de 1914. O texto é compromisso entre centristas e esquerda zimmerwaldiana, sem adotar integralmente a palavra de ordem leninista de transformar guerra imperialista em guerra civil. Sua importância está em abrir a cisão que levará à Terceira Internacional. CONFERÊNCIA SOCIALISTA INTERNACIONAL DE ZIMMERWALD. Manifesto. Zimmerwald, set. 1915."
          },
          {
              "number": 5,
              "author": "Que Fazer? (1902)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Lenin formula partido de revolucionários profissionais, jornal como organizador coletivo e consciência socialista trazida de fora da luta econômica espontânea. Escrito na clandestinidade e no exílio, responde ao economicismo e à repressão czarista, não a um Estado já conquistado. A leitura posterior como matriz inevitável do terror é disputada, mas o documento já contém centralismo, disciplina e desconfiança da espontaneidade. LENIN, Vladimir Ilyich. Que Fazer? Problemas candentes do nosso movimento. Stuttgart: Dietz, 1902.",
              "source": "Que Fazer? (1902)",
              "analise": "Lenin formula partido de revolucionários profissionais, jornal como organizador coletivo e consciência socialista trazida de fora da luta econômica espontânea. Escrito na clandestinidade e no exílio, responde ao economicismo e à repressão czarista, não a um Estado já conquistado. A leitura posterior como matriz inevitável do terror é disputada, mas o documento já contém centralismo, disciplina e desconfiança da espontaneidade. LENIN, Vladimir Ilyich. Que Fazer? Problemas candentes do nosso movimento. Stuttgart: Dietz, 1902."
          },
          {
              "number": 6,
              "author": "Teses de Abril (1917)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Ao voltar a Petrogrado, Lenin rompe com apoio condicional ao Governo Provisório e propõe todo o poder aos sovietes, paz sem anexações, confisco das terras e república de sovietes em vez de república parlamentar. O texto também pede mudar o nome do partido para comunista e criar nova Internacional. É programa de transição em revolução aberta, ainda dependente de convencimento paciente das massas. LENIN, Vladimir Ilyich. As tarefas do proletariado na revolução atual. Pravda, Petrogrado, n. 26, 7 abr. 1917.",
              "source": "Teses de Abril (1917)",
              "analise": "Ao voltar a Petrogrado, Lenin rompe com apoio condicional ao Governo Provisório e propõe todo o poder aos sovietes, paz sem anexações, confisco das terras e república de sovietes em vez de república parlamentar. O texto também pede mudar o nome do partido para comunista e criar nova Internacional. É programa de transição em revolução aberta, ainda dependente de convencimento paciente das massas. LENIN, Vladimir Ilyich. As tarefas do proletariado na revolução atual. Pravda, Petrogrado, n. 26, 7 abr. 1917."
          },
          {
              "number": 7,
              "author": "O Estado e a Revolução (1917-1918)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Escrito na clandestinidade entre fevereiro e outubro, reconstrói Marx e Engels contra Kautsky e defende destruição do aparelho burguês, ditadura do proletariado e extinção gradual do Estado. O capítulo final sobre 1905 e 1917 não foi escrito, interrompido pela revolução, o que torna a obra simultaneamente teoria e promessa inacabada. Publicado em 1918, passou a legitimar um poder que já enfrentava guerra civil. LENIN, Vladimir Ilyich. O Estado e a Revolução. Petrogrado: Zhizn i Znanie, 1918.",
              "source": "O Estado e a Revolução (1917-1918)",
              "analise": "Escrito na clandestinidade entre fevereiro e outubro, reconstrói Marx e Engels contra Kautsky e defende destruição do aparelho burguês, ditadura do proletariado e extinção gradual do Estado. O capítulo final sobre 1905 e 1917 não foi escrito, interrompido pela revolução, o que torna a obra simultaneamente teoria e promessa inacabada. Publicado em 1918, passou a legitimar um poder que já enfrentava guerra civil. LENIN, Vladimir Ilyich. O Estado e a Revolução. Petrogrado: Zhizn i Znanie, 1918."
          },
          {
              "number": 8,
              "author": "Decreto sobre a Paz e Decreto sobre a Terra (1917)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Aprovados pelo Segundo Congresso dos Sovietes na noite da tomada do poder, prometem paz democrática sem anexações nem indenizações e abolem a propriedade fundiária sem compensação. O decreto da terra incorpora o mandato camponês compilado de 242 mandatos locais, programa próximo ao dos socialistas-revolucionários, para ganhar o campesinato. Juntos, mostram legitimação por demandas de massa e não apenas por doutrina partidária. CONGRESSO DOS SOVIETES. Decreto sobre a Paz; Decreto sobre a Terra. Petrogrado, 26 out. 1917.",
              "source": "Decreto sobre a Paz e Decreto sobre a Terra (1917)",
              "analise": "Aprovados pelo Segundo Congresso dos Sovietes na noite da tomada do poder, prometem paz democrática sem anexações nem indenizações e abolem a propriedade fundiária sem compensação. O decreto da terra incorpora o mandato camponês compilado de 242 mandatos locais, programa próximo ao dos socialistas-revolucionários, para ganhar o campesinato. Juntos, mostram legitimação por demandas de massa e não apenas por doutrina partidária. CONGRESSO DOS SOVIETES. Decreto sobre a Paz; Decreto sobre a Terra. Petrogrado, 26 out. 1917."
          },
          {
              "number": 9,
              "author": "Decretos sobre casamento civil e divórcio (1917)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Em dezembro de 1917, o novo poder retira da Igreja o controle do casamento, reconhece apenas o registro civil e permite divórcio a pedido de um dos cônjuges, com pensão prevista. Kollontai, Inessa Armand e Nadezhda Krupskaia ligam essas medidas ao Zhenotdel, criado em 1919, e a uma emancipação que ia além do voto. Os limites foram materiais e patriarcais, e o Zhenotdel seria fechado em 1930 sob alegação de questão feminina resolvida. RÚSSIA SOVIÉTICA. Decreto sobre casamento, filhos e registro do estado civil; Decreto sobre divórcio. Petrogrado, dez. 1917.",
              "source": "Decretos sobre casamento civil e divórcio (1917)",
              "analise": "Em dezembro de 1917, o novo poder retira da Igreja o controle do casamento, reconhece apenas o registro civil e permite divórcio a pedido de um dos cônjuges, com pensão prevista. Kollontai, Inessa Armand e Nadezhda Krupskaia ligam essas medidas ao Zhenotdel, criado em 1919, e a uma emancipação que ia além do voto. Os limites foram materiais e patriarcais, e o Zhenotdel seria fechado em 1930 sob alegação de questão feminina resolvida. RÚSSIA SOVIÉTICA. Decreto sobre casamento, filhos e registro do estado civil; Decreto sobre divórcio. Petrogrado, dez. 1917."
          },
          {
              "number": 10,
              "author": "Tratado de Brest-Litovsk (1918)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): A paz separada com as Potências Centrais retira a Rússia da guerra ao custo de vastos territórios, populações e recursos, e provoca crise com socialistas-revolucionários de esquerda e crítica de Luxemburg. Para Lenin, era respiro para preservar o poder soviético; para adversários, traição internacionalista e submissão ao imperialismo alemão. A transcrição de Yale deve ser citada como repositório, não como arquivo original. ALEMANHA; RÚSSIA SOVIÉTICA. Tratado de Paz de Brest-Litovsk. Brest-Litovsk, 3 mar. 1918.",
              "source": "Tratado de Brest-Litovsk (1918)",
              "analise": "A paz separada com as Potências Centrais retira a Rússia da guerra ao custo de vastos territórios, populações e recursos, e provoca crise com socialistas-revolucionários de esquerda e crítica de Luxemburg. Para Lenin, era respiro para preservar o poder soviético; para adversários, traição internacionalista e submissão ao imperialismo alemão. A transcrição de Yale deve ser citada como repositório, não como arquivo original. ALEMANHA; RÚSSIA SOVIÉTICA. Tratado de Paz de Brest-Litovsk. Brest-Litovsk, 3 mar. 1918."
          },
          {
              "number": 11,
              "author": "A Ditadura do Proletariado, de Kautsky (1918)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Kautsky defende democracia como meio e fim do socialismo e contrapõe a Comuna, obra de todo o proletariado parisiense, à exclusão de outros socialistas na Rússia. Lenin responde chamando-o renegado e opondo democracia burguesa formal à ditadura de classe. O par de textos fixa a cisão teórica entre social-democracia e comunismo no pós-guerra. KAUTSKY, Karl. A Ditadura do Proletariado. Viena: Ignaz Brand, 1918.",
              "source": "A Ditadura do Proletariado, de Kautsky (1918)",
              "analise": "Kautsky defende democracia como meio e fim do socialismo e contrapõe a Comuna, obra de todo o proletariado parisiense, à exclusão de outros socialistas na Rússia. Lenin responde chamando-o renegado e opondo democracia burguesa formal à ditadura de classe. O par de textos fixa a cisão teórica entre social-democracia e comunismo no pós-guerra. KAUTSKY, Karl. A Ditadura do Proletariado. Viena: Ignaz Brand, 1918."
          },
          {
              "number": 12,
              "author": "A Tragédia Russa, de Rosa Luxemburg (1918)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Luxemburg critica Brest-Litovsk, a política de nacionalidades e o isolamento da revolução russa, sem romper a solidariedade com os bolcheviques. Sua advertência posterior sobre liberdade apenas para partidários do governo tornou-se clássica no debate sobre democracia socialista. O documento impede opor de forma simples leninismo e luxemburguismo como blocos fechados desde 1902. LUXEMBURG, Rosa. A Tragédia Russa. Spartacus, Berlim, n. 11, set. 1918.",
              "source": "A Tragédia Russa, de Rosa Luxemburg (1918)",
              "analise": "Luxemburg critica Brest-Litovsk, a política de nacionalidades e o isolamento da revolução russa, sem romper a solidariedade com os bolcheviques. Sua advertência posterior sobre liberdade apenas para partidários do governo tornou-se clássica no debate sobre democracia socialista. O documento impede opor de forma simples leninismo e luxemburguismo como blocos fechados desde 1902. LUXEMBURG, Rosa. A Tragédia Russa. Spartacus, Berlim, n. 11, set. 1918."
          },
          {
              "number": 13,
              "author": "Manifesto e proposta de fundação da Terceira Internacional (1919)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Em Moscou, delegados de Europa, América e Ásia declaram continuar o Manifesto de 1848, limpar o movimento do oportunismo e unir partidos verdadeiramente revolucionários. A proposta de constituição exige organização internacional única e coesa, subordinando interesses nacionais ao centro comum. Nasce assim uma Internacional de partidos, não apenas de ideias, em plena guerra civil russa. INTERNACIONAL COMUNISTA. Manifesto do Primeiro Congresso; Proposta de constituição da Terceira Internacional. Moscou, mar. 1919.",
              "source": "Manifesto e proposta de fundação da Terceira Internacional (1919)",
              "analise": "Em Moscou, delegados de Europa, América e Ásia declaram continuar o Manifesto de 1848, limpar o movimento do oportunismo e unir partidos verdadeiramente revolucionários. A proposta de constituição exige organização internacional única e coesa, subordinando interesses nacionais ao centro comum. Nasce assim uma Internacional de partidos, não apenas de ideias, em plena guerra civil russa. INTERNACIONAL COMUNISTA. Manifesto do Primeiro Congresso; Proposta de constituição da Terceira Internacional. Moscou, mar. 1919."
          },
          {
              "number": 14,
              "author": "Teses nacional e colonial de Lenin e teses suplementares de M. N. Roy (1920)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): No Segundo Congresso, Lenin propõe aliança com movimentos de libertação nacional sem fusão, enquanto Roy, pela Índia, adverte que a burguesia nacional pode controlar massas camponesas e operárias e que o superlucro colonial sustenta o capitalismo europeu. O compromisso aprovado desloca o comunismo para além da Europa industrial. China e Índia aparecem como questão central, não apêndice exótico. LENIN, Vladimir Ilyich; ROY, M. N. Teses sobre as questões nacional e colonial. Moscou: Internacional Comunista, 1920.",
              "source": "Teses nacional e colonial de Lenin e teses suplementares de M. N. Roy (1920)",
              "analise": "No Segundo Congresso, Lenin propõe aliança com movimentos de libertação nacional sem fusão, enquanto Roy, pela Índia, adverte que a burguesia nacional pode controlar massas camponesas e operárias e que o superlucro colonial sustenta o capitalismo europeu. O compromisso aprovado desloca o comunismo para além da Europa industrial. China e Índia aparecem como questão central, não apêndice exótico. LENIN, Vladimir Ilyich; ROY, M. N. Teses sobre as questões nacional e colonial. Moscou: Internacional Comunista, 1920."
          },
          {
              "number": 15,
              "author": "Manifesto do Congresso dos Povos do Oriente, Baku (1920)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Dirigido a povos colonizados e semicolonizados, convoca luta contra o imperialismo britânico e francês e promete aliança com a Rússia soviética. O congresso reuniu delegados de Ásia e Oriente Médio e traduziu o anti-imperialismo em linguagem religiosa e nacional, além de classista. Seus efeitos práticos foram desiguais, mas simboliza o Komintern global antes da bolchevização. CONGRESSO DOS POVOS DO ORIENTE. Manifesto. Baku, 1 set. 1920.",
              "source": "Manifesto do Congresso dos Povos do Oriente, Baku (1920)",
              "analise": "Dirigido a povos colonizados e semicolonizados, convoca luta contra o imperialismo britânico e francês e promete aliança com a Rússia soviética. O congresso reuniu delegados de Ásia e Oriente Médio e traduziu o anti-imperialismo em linguagem religiosa e nacional, além de classista. Seus efeitos práticos foram desiguais, mas simboliza o Komintern global antes da bolchevização. CONGRESSO DOS POVOS DO ORIENTE. Manifesto. Baku, 1 set. 1920."
          },
          {
              "number": 16,
              "author": "Resolução de Kronstadt, os 15 pontos de Petropavlovsk (1921)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Marinheiros e operários que haviam apoiado outubro exigem eleições livres aos sovietes, liberdade de imprensa e reunião, libertação de presos políticos socialistas e fim das requisições forçadas. A repressão militar e a proibição de facções no Décimo Congresso marcam o fechamento do pluralismo soviético e partidário. O documento é prova de alternativa socialista interna, não apenas de contrarrevolução branca. ASSEMBLEIA DE KRONSTADT. Resolução de Petropavlovsk. Izvestia de Kronstadt, n. 1, 3 mar. 1921.",
              "source": "Resolução de Kronstadt, os 15 pontos de Petropavlovsk (1921)",
              "analise": "Marinheiros e operários que haviam apoiado outubro exigem eleições livres aos sovietes, liberdade de imprensa e reunião, libertação de presos políticos socialistas e fim das requisições forçadas. A repressão militar e a proibição de facções no Décimo Congresso marcam o fechamento do pluralismo soviético e partidário. O documento é prova de alternativa socialista interna, não apenas de contrarrevolução branca. ASSEMBLEIA DE KRONSTADT. Resolução de Petropavlovsk. Izvestia de Kronstadt, n. 1, 3 mar. 1921."
          },
          {
              "number": 17,
              "author": "A Oposição Operária, de Alexandra Kollontai (1921)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Kollontai e Aleksandr Shliapnikov defendem sindicatos na gestão econômica, democracia partidária e autoatividade das massas contra burocratização. A derrota da Oposição Operária e a marginalização de Kollontai ligam questão feminina, democracia interna e stalinização posterior. O texto mostra que a crítica ao aparelho nasceu dentro do bolchevismo, não só fora dele. KOLLONTAI, Alexandra. A Oposição Operária. Moscou, 1921.",
              "source": "A Oposição Operária, de Alexandra Kollontai (1921)",
              "analise": "Kollontai e Aleksandr Shliapnikov defendem sindicatos na gestão econômica, democracia partidária e autoatividade das massas contra burocratização. A derrota da Oposição Operária e a marginalização de Kollontai ligam questão feminina, democracia interna e stalinização posterior. O texto mostra que a crítica ao aparelho nasceu dentro do bolchevismo, não só fora dele. KOLLONTAI, Alexandra. A Oposição Operária. Moscou, 1921."
          },
          {
              "number": 18,
              "author": "As 21 Condições de admissão à Internacional Comunista (1920)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Aprovadas no Segundo Congresso, exigem ruptura com reformistas, imprensa sob controle partidário, células em sindicatos e exército, apoio às repúblicas soviéticas e disciplina internacional. O texto completo já consta na aba atual e não é repetido nos links novos; o guia da Library of Congress situa os arquivos do Komintern no RGASPI. As condições transformaram adesão ideológica em obediência organizativa verificável. INTERNACIONAL COMUNISTA. Condições de admissão à Internacional Comunista. Moscou, 1920.",
              "source": "As 21 Condições de admissão à Internacional Comunista (1920)",
              "analise": "Aprovadas no Segundo Congresso, exigem ruptura com reformistas, imprensa sob controle partidário, células em sindicatos e exército, apoio às repúblicas soviéticas e disciplina internacional. O texto completo já consta na aba atual e não é repetido nos links novos; o guia da Library of Congress situa os arquivos do Komintern no RGASPI. As condições transformaram adesão ideológica em obediência organizativa verificável. INTERNACIONAL COMUNISTA. Condições de admissão à Internacional Comunista. Moscou, 1920."
          },
          {
              "number": 19,
              "author": "Testamento de Lenin, Carta ao Congresso (1922-1923)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Ditado com saúde deteriorada, avalia Stalin, Trotsky, Zinoviev, Kamenev, Bukharin e Piatakov e recomenda remover Stalin da secretaria-geral por rudeza e concentração de poder. Lido de forma restrita em 1924 e suprimido sob o triunvirato, só foi revelado amplamente por Khrushchev em 1956. Não prova que outra sucessão evitaria autoritarismo, mas prova que Stalin não era escolha consensual nem inevitável. LENIN, Vladimir Ilyich. Carta ao Décimo Terceiro Congresso do Partido. Moscou, dez. 1922-jan. 1923.",
              "source": "Testamento de Lenin, Carta ao Congresso (1922-1923)",
              "analise": "Ditado com saúde deteriorada, avalia Stalin, Trotsky, Zinoviev, Kamenev, Bukharin e Piatakov e recomenda remover Stalin da secretaria-geral por rudeza e concentração de poder. Lido de forma restrita em 1924 e suprimido sob o triunvirato, só foi revelado amplamente por Khrushchev em 1956. Não prova que outra sucessão evitaria autoritarismo, mas prova que Stalin não era escolha consensual nem inevitável. LENIN, Vladimir Ilyich. Carta ao Décimo Terceiro Congresso do Partido. Moscou, dez. 1922-jan. 1923."
          },
          {
              "number": 20,
              "author": "Relatório de Dimitrov ao Sétimo Congresso do Komintern (1935)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Dimitrov define fascismo como ditadura terrorista aberta dos elementos mais reacionários do capital financeiro e propõe frente unida operária e frente popular ampla. A virada abandona na prática a linha de classe contra classe e busca aliança com democratas burgueses contra Hitler. Ao mesmo tempo, mantém subordinação das seções à estratégia soviética de segurança coletiva. DIMITROV, Georgi. A ofensiva fascista e as tarefas da Internacional Comunista. Moscou: Internacional Comunista, 1935.",
              "source": "Relatório de Dimitrov ao Sétimo Congresso do Komintern (1935)",
              "analise": "Dimitrov define fascismo como ditadura terrorista aberta dos elementos mais reacionários do capital financeiro e propõe frente unida operária e frente popular ampla. A virada abandona na prática a linha de classe contra classe e busca aliança com democratas burgueses contra Hitler. Ao mesmo tempo, mantém subordinação das seções à estratégia soviética de segurança coletiva. DIMITROV, Georgi. A ofensiva fascista e as tarefas da Internacional Comunista. Moscou: Internacional Comunista, 1935."
          },
          {
              "number": 21,
              "author": "A Revolução Traída, de Trotsky (1936)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): No exílio, Trotsky reconhece industrialização e fim da propriedade capitalista, mas denuncia burocracia privilegiada, Termidor soviético e degeneração do partido. O capítulo sobre sucessão liga derrotas internacionais, incluindo China em 1927 e Alemanha, ao fortalecimento do aparelho stalinista. É fonte primária de um derrotado e também interpretação historiográfica influente, devendo ser lida criticamente. TROTSKY, Leon. A Revolução Traída: o que é a URSS e para onde vai? Paris: Grasset, 1936.",
              "source": "A Revolução Traída, de Trotsky (1936)",
              "analise": "No exílio, Trotsky reconhece industrialização e fim da propriedade capitalista, mas denuncia burocracia privilegiada, Termidor soviético e degeneração do partido. O capítulo sobre sucessão liga derrotas internacionais, incluindo China em 1927 e Alemanha, ao fortalecimento do aparelho stalinista. É fonte primária de um derrotado e também interpretação historiográfica influente, devendo ser lida criticamente. TROTSKY, Leon. A Revolução Traída: o que é a URSS e para onde vai? Paris: Grasset, 1936."
          },
          {
              "number": 22,
              "author": "Ordem operacional secreta do NKVD n. 00447 (1937)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Assinada por Nikolai Ezhov em 30 de julho de 1937 após carta de Stalin de 2 de julho, fixa quotas regionais de primeira categoria, execução por troikas, e segunda categoria, dez anos de Gulag. Planejada para meses, durou até novembro de 1938 e condenou centenas de milhares, com totais disputados conforme inclusão de excessos não ratificados. É o documento central do lado oculto do Grande Terror, além dos processos de Moscou. NKVD. Ordem operacional n. 00447, sobre punição de ex-kulaks, criminosos e outros elementos antissoviéticos. Moscou, 30 jul. 1937.",
              "source": "Ordem operacional secreta do NKVD n. 00447 (1937)",
              "analise": "Assinada por Nikolai Ezhov em 30 de julho de 1937 após carta de Stalin de 2 de julho, fixa quotas regionais de primeira categoria, execução por troikas, e segunda categoria, dez anos de Gulag. Planejada para meses, durou até novembro de 1938 e condenou centenas de milhares, com totais disputados conforme inclusão de excessos não ratificados. É o documento central do lado oculto do Grande Terror, além dos processos de Moscou. NKVD. Ordem operacional n. 00447, sobre punição de ex-kulaks, criminosos e outros elementos antissoviéticos. Moscou, 30 jul. 1937."
          },
          {
              "number": 23,
              "author": "Pacto Molotov-Ribbentrop e protocolo adicional secreto (1939)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): O tratado público de não agressão por dez anos veio acompanhado de protocolo secreto dividindo esferas de influência no Báltico, Polônia e Bessarábia. Para partidos comunistas, a virada após a frente popular causou crise, deserções e obediência constrangida até a invasão alemã de 1941. Yale Avalon fornece transcrição; a existência do protocolo foi negada por décadas pela URSS. ALEMANHA; URSS. Tratado de Não Agressão e Protocolo Adicional Secreto. Moscou, 23 ago. 1939.",
              "source": "Pacto Molotov-Ribbentrop e protocolo adicional secreto (1939)",
              "analise": "O tratado público de não agressão por dez anos veio acompanhado de protocolo secreto dividindo esferas de influência no Báltico, Polônia e Bessarábia. Para partidos comunistas, a virada após a frente popular causou crise, deserções e obediência constrangida até a invasão alemã de 1941. Yale Avalon fornece transcrição; a existência do protocolo foi negada por décadas pela URSS. ALEMANHA; URSS. Tratado de Não Agressão e Protocolo Adicional Secreto. Moscou, 23 ago. 1939."
          },
          {
              "number": 24,
              "author": "Resolução de dissolução da Internacional Comunista (1943)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): O Presidium do Comitê Executivo propõe dissolver o Komintern alegando maturidade dos partidos nacionais, diferenças de condições e necessidade de unidade antifascista na guerra. A decisão também atendia à aliança com Estados Unidos e Reino Unido e encerrava formalmente o centro fundado em 1919. O OCR do National Security Archive deve ser conferido contra fac-símile quando citação literal for necessária. INTERNACIONAL COMUNISTA. Resolução do Presidium recomendando a dissolução da Internacional Comunista. Moscou, 15 maio 1943.",
              "source": "Resolução de dissolução da Internacional Comunista (1943)",
              "analise": "O Presidium do Comitê Executivo propõe dissolver o Komintern alegando maturidade dos partidos nacionais, diferenças de condições e necessidade de unidade antifascista na guerra. A decisão também atendia à aliança com Estados Unidos e Reino Unido e encerrava formalmente o centro fundado em 1919. O OCR do National Security Archive deve ser conferido contra fac-símile quando citação literal for necessária. INTERNACIONAL COMUNISTA. Resolução do Presidium recomendando a dissolução da Internacional Comunista. Moscou, 15 maio 1943."
          },
          {
              "number": 25,
              "author": "Registros das Brigadas Internacionais e da Comissão sobre a fome ucraniana (1936-1939; 1988-1994)",
              "category": "Documento primário comentado — expansão capítulo 6",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Os arquivos das Brigadas no RGASPI, Fundo 545, e as cópias e instrumentos de busca da NYU documentam voluntários, quadros e fotografias da Espanha republicana. Em paralelo, os registros da Comissão Internacional de Inquérito sobre 1932-1933, depositados em Harvard e com originais no Instituto Nobel, reúnem testemunhos e documentos sobre a fome. Juntos, mostram como arquivos pós-soviéticos e de memória corrigem tanto hagiografia quanto números sem método. INTERNATIONAL BRIGADES ARCHIVE. Moscou: RGASPI, Fundo 545; INTERNATIONAL COMMISSION OF INQUIRY INTO THE 1932-33 FAMINE IN UKRAINE. Records. C",
              "source": "Registros das Brigadas Internacionais e da Comissão sobre a fome ucraniana (1936-1939; 1988-1994)",
              "analise": "Os arquivos das Brigadas no RGASPI, Fundo 545, e as cópias e instrumentos de busca da NYU documentam voluntários, quadros e fotografias da Espanha republicana. Em paralelo, os registros da Comissão Internacional de Inquérito sobre 1932-1933, depositados em Harvard e com originais no Instituto Nobel, reúnem testemunhos e documentos sobre a fome. Juntos, mostram como arquivos pós-soviéticos e de memória corrigem tanto hagiografia quanto números sem método. INTERNATIONAL BRIGADES ARCHIVE. Moscou: RGASPI, Fundo 545; INTERNATIONAL COMMISSION OF INQUIRY INTO THE 1932-33 FAMINE IN UKRAINE. Records. Cambridge: Harvard Ukrainian Research Institute, 1994."
          }
      ],
      "syntheses": [
          {
              "number": 1,
              "authorOrSchool": "Tese examinada — nem inevitabilidade nem só circunstância",
              "synthesisText": "Síntese atribuída: a formação do regime de partido único resultou da interação entre tradição ideológica e organizativa, guerra civil e colapso estatal, e decisões institucionais concretas entre 1917 e 1921; nem estava contida em toda a tradição marxista, nem decorreu apenas das circunstâncias.",
              "supportingReference": "Ver referências consolidadas do capítulo e caixa de tese."
          },
          {
              "number": 2,
              "authorOrSchool": "Komintern global e mulheres",
              "synthesisText": "Síntese atribuída: a Internacional Comunista atuou também fora da Europa — Ásia, África, América Latina e Brasil — com efeitos ambíguos de organização e subordinação a Moscou; as mulheres participaram centralmente da revolução e sofreram recuo institucional nos anos 1930.",
              "supportingReference": "Ver referências consolidadas do capítulo."
          },
          {
              "number": 3,
              "authorOrSchool": "Fomes e números",
              "synthesisText": "Síntese atribuída: as vítimas das fomes de 1921–1922 e 1932–1933 devem ser apresentadas em faixa, com método, período e território, e o debate sobre intencionalidade permanece aberto entre especialistas.",
              "supportingReference": "Ver referências consolidadas do capítulo."
          }
      ],
      "methodologicalNote": "Citações literais só com página conferida; sem página, síntese atribuída rotulada. Números disputados com faixa, método, período e território. Links verificados ficam em verifiedLinksDatabase (tópico 106).",
      "consolidatedReferences": [
          "ABRAHAMIAN, Ervand. Iran Between Two Revolutions. Princeton: Princeton University Press, 1982.",
          "ADAMETS, Sergei. Guerre civile et famine en Russie: le pouvoir bolchevique et la population face à la catastrophe démographique, 1917–1923. Paris: Institut d'études slaves, 2003.",
          "ADI, Hakim. Pan-Africanism and Communism: The Communist International, Africa and the Diaspora, 1919–1939. Trenton: Africa World Press, 2013.",
          "ADLER, Nanci. The Gulag Survivor: Beyond the Soviet System. New Brunswick: Transaction Publishers, 2004.",
          "ALEXANDER, Robert J. Communism in Latin America. New Brunswick: Rutgers University Press, 1957.",
          "ANDREEV, Evgeny M.; DARSKIJ, Leonid E.; KHARKOVA, Tatiana L. Naselenie Sovetskogo Soiuza, 1922–1991. Moscou: Nauka, 1993.",
          "APPLEBAUM, Anne. Gulag: A History. New York: Doubleday, 2003.",
          "APPLEBAUM, Anne. Iron Curtain: The Crushing of Eastern Europe, 1944–1956. New York: Doubleday, 2012.",
          "APPLEBAUM, Anne. Red Famine: Stalin's War on Ukraine. Nova York: Doubleday, 2017.",
          "ARENDT, Hannah. *As Origens do Totalitarismo*. Publicado originalmente em 1951.",
          "ARENDT, Hannah. The Origins of Totalitarianism. New York: Harcourt, Brace and Company, 1951.",
          "ASCHER, Abraham. The Revolution of 1905: Russia in Disarray. Stanford: Stanford University Press, 1988.",
          "ATTWOOD, Lynne. Creating the New Soviet Woman: Women's Magazines as Engineers of Female Identity, 1922–1953. Londres: Macmillan, 1999.",
          "AVRICH, Paul. The Russian Anarchists. Princeton: Princeton University Press, 1967.",
          "BALABANOFF, Angelica. My Life as a Rebel. Nova York: Harper and Brothers, 1938.",
          "BARNES, Steven A. Death and Redemption: The Gulag and the Shaping of Soviet Society. Princeton: Princeton University Press, 2011.",
          "BATATU, Hanna. The Old Social Classes and the Revolutionary Movements of Iraq. Princeton: Princeton University Press, 1978.",
          "BECKMANN, George M.; OKUBO, Genji. The Japanese Communist Party, 1922–1945. Stanford: Stanford University Press, 1969.",
          "BEININ, Joel; LOCKMAN, Zachary. Workers on the Nile: Nationalism, Communism, Islam, and the Egyptian Working Class, 1882–1954. Princeton: Princeton University Press, 1987.",
          "BELLAMY, Chris. Absolute War: Soviet Russia in the Second World War. London: Macmillan, 2007.",
          "BERKMAN, Alexander. The Kronstadt Rebellion. Berlin: Der Syndikalist, 1922.",
          "BERNSTEIN, Eduard. *As Premissas do Socialismo e as Tarefas da Social-Democracia*. 1899.",
          "BROVKIN, Vladimir N. Behind the Front Lines of the Civil War: Political Parties and Social Movements in Russia, 1918–1922. Princeton: Princeton University Press, 1994.",
          "BUCKLEY, Mary. Women and Ideology in the Soviet Union. Ann Arbor: University of Michigan Press, 1989.",
          "BUDEIRI, Musa. The Palestine Communist Party, 1919–1948: Arab and Jew in the Struggle for Internationalism. Londres: Ithaca Press, 1979.",
          "CABALLERO, Manuel. Latin America and the Comintern, 1919–1943. Cambridge: Cambridge University Press, 1986.",
          "CAMERON, Sarah. The Hungry Steppe: Famine, Violence, and the Making of Soviet Kazakhstan. Ithaca: Cornell University Press, 2018.",
          "CARONE, Edgard. O PCB (1922–1943). São Paulo: Difel, 1982.",
          "CHAQUERI, Cosroe. The Soviet Socialist Republic of Iran, 1920–1921: Birth of the Trauma. Pittsburgh: University of Pittsburgh Press, 2001.",
          "CHILCOTE, Ronald H. The Brazilian Communist Party: Conflict and Integration, 1922–1972. New York: Oxford University Press, 1974.",
          "CILIGA, Ante. Au pays du mensonge déconcertant. Paris: Gallimard, 1938.",
          "CLEMENTS, Barbara Evans. Bolshevik Feminist: The Life of Aleksandra Kollontai. Bloomington: Indiana University Press, 1979.",
          "COHEN, Stephen F. Bukharin and the Bolshevik Revolution: A Political Biography, 1888–1938. New York: Alfred A. Knopf, 1973.",
          "COMITÊ CENTRAL DO PCUS. Decreto sobre medidas para eliminação das propriedades dos culaques em distritos de coletivização total. Moscou, 30 jan. 1930.",
          "CONFERÊNCIA DE IALTA. Protocolo e comunicado da Conferência da Crimeia. Ialta, fev. 1945.",
          "CONFERÊNCIA DE POTSDAM. Protocolo da Conferência de Potsdam. Potsdam, ago. 1945.",
          "CONQUEST, Robert. The Great Terror: A Reassessment. New York: Oxford University Press, 1990.",
          "CONQUEST, Robert. The Harvest of Sorrow: Soviet Collectivization and the Terror-Famine. New York: Oxford University Press, 1986.",
          "CONSELHO DOS COMISSÁRIOS DO POVO. Declaração dos Direitos dos Povos da Rússia. Petrogrado, 15 nov. 1917.",
          "COURTOIS, Stéphane et al. Le Livre noir du communisme: crimes, terreur, répression. Paris: Robert Laffont, 1997.",
          "DANIELS, Robert Vincent. The Conscience of the Revolution: Communist Opposition in Soviet Russia. Cambridge: Harvard University Press, 1960.",
          "DAVIES, R. W.; HARRISON, Mark; WHEATCROFT, S. G. The Economic Transformation of the Soviet Union, 1913–1945. Cambridge: Cambridge University Press, 1994.",
          "DAVIES, R. W.; WHEATCROFT, Stephen G. The Years of Hunger: Soviet Agriculture, 1931–1933. Basingstoke: Palgrave Macmillan, 2004.",
          "DE DECCA, Edgar Salvadori. O silêncio dos vencidos. São Paulo: Brasiliense, 1981.",
          "DEUTSCHER, Isaac. The Prophet Outcast: Trotsky, 1929–1940. London: Oxford University Press, 1959.",
          "DIRLIK, Arif. The Origins of Chinese Communism. Nova York: Oxford University Press, 1989.",
          "DREW, Allison. Discordant Comrades: Identities and Loyalties on the South African Left. Aldershot: Ashgate, 2000.",
          "DUIKER, William J. The Communist Road to Power in Vietnam. Boulder: Westview Press, 1981.",
          "DULLES, John W. F. Anarchists and Communists in Brazil, 1900–1935. Austin: University of Texas Press, 1973.",
          "EDELE, Mark. Soviet Veterans of the Second World War: A Popular Movement in an Authoritarian Society, 1941–1991. Oxford: Oxford University Press, 2008.",
          "EDGAR, Adrienne Lynn. Tribal Nation: The Making of Soviet Turkmenistan. Princeton: Princeton University Press, 2004.",
          "ELEY, Geoff. Forging Democracy: The History of the Left in Europe, 1850–2000. New York: Oxford University Press, 2002.",
          "ELLMAN, Michael. Soviet Repression Statistics: Some Comments. Europe-Asia Studies, Glasgow, v. 54, n. 7, p. 1151–1172, 2002.",
          "ENGEL, Barbara Alpern. Women in Russia, 1700–2000. Cambridge: Cambridge University Press, 2004.",
          "6. Estudos complementares",
          "FITZPATRICK, Sheila. Everyday Stalinism: Ordinary Life in Extraordinary Times: Soviet Russia in the 1930s. New York: Oxford University Press, 1999.",
          "FITZPATRICK, Sheila. *On Stalin's Team: The Years of Living Dangerously in Soviet Politics*. Princeton University Press, 2015.",
          "FITZPATRICK, Sheila (org.). Stalinism: New Directions. London: Routledge, 2000.",
          "FITZPATRICK, Sheila. Stalin's Peasants: Resistance and Survival in the Russian Village after Collectivization. Nova York: Oxford University Press, 1994.",
          "FITZPATRICK, Sheila. *The Russian Revolution*. Oxford University Press, 1982.",
          "1. Fontes primárias e textos políticos",
          "FURET, François. Le Passé d'une illusion: essai sur l'idée communiste au XXe siècle. Paris: Robert Laffont; Calmann-Lévy, 1995.",
          "GADDIS, John Lewis. The Cold War: A New History. New York: Penguin Press, 2005.",
          "GETTY, J. Arch; NAUMOV, Oleg V. *The Road to Terror: Stalin and the Self-Destruction of the Bolsheviks, 1932–1939*. Yale University Press, 1999.",
          "GETTY, J. Arch. Origins of the Great Purges: The Soviet Communist Party Reconsidered, 1933–1938. Cambridge: Cambridge University Press, 1985.",
          "GETTY, J. Arch; RITTERSPORN, Gábor T.; ZEMSKOV, Viktor N. Victims of the Soviet Penal System in the Pre-War Years: A First Approach on the Basis of Archival Evidence. The American Historical Review, Washington, v. 98, n. 4, p. 1017–1049, 1993.",
          "GINAT, Rami. A History of Egyptian Communism: Jews and Their Compatriots in Quest of Revolution. Boulder: Lynne Rienner, 2011.",
          "GITELMAN, Zvi Y. Jewish Nationality and Soviet Politics: The Jewish Sections of the CPSU, 1917–1930. Princeton: Princeton University Press, 1972.",
          "GOLDMAN, Emma. My Disillusionment in Russia. Garden City: Doubleday, Page and Company, 1923.",
          "GOLDMAN, Wendy Z. Women, the State and Revolution: Soviet Family Policy and Social Life, 1917–1936. Cambridge: Cambridge University Press, 1993.",
          "GOSCHA, Christopher. Vietnam: A New History. Nova York: Basic Books, 2016.",
          "GRAZIOSI, Andrea. The Soviet 1931–1933 Famines and the Ukrainian Holodomor: Is a New Interpretation Possible, and What Would Its Consequences Be? Harvard Ukrainian Studies, v. 27, n. 1/4, p. 97–115, 2005.",
          "GROSS, Jan T. Revolution from Abroad: The Soviet Conquest of Poland's Western Ukraine and Western Belorussia. Princeton: Princeton University Press, 1988.",
          "4. Guerra Civil, Estado soviético e stalinismo",
          "HAITHCOX, John Patrick. Communism and Nationalism in India: M. N. Roy and Comintern Policy, 1920–1939. Princeton: Princeton University Press, 1971.",
          "HEALEY, Dan. Homosexual Desire in Revolutionary Russia: The Regulation of Sexual and Gender Dissent. Chicago: University of Chicago Press, 2001.",
          "HEN-TOV, Jacob. Communism and Zionism in Palestine during the British Mandate. Cambridge: Schenkman, 1969.",
          "HIMKA, John-Paul. Encumbered Memory: The Ukrainian Famine of 1932–33. Kritika: Explorations in Russian and Eurasian History, v. 14, n. 2, p. 411–436, 2013.",
          "HIRSCH, Francine. Empire of Nations: Ethnographic Knowledge and the Making of the Soviet Union. Ithaca: Cornell University Press, 2005.",
          "2. História da Comuna de Paris e do movimento socialista",
          "5. História da Internacional Comunista",
          "3. História da Revolução Russa e do bolchevismo",
          "HOFFMANN, David L. Cultivating the Masses: Modern State Practices and Soviet Socialism, 1914–1939. Ithaca: Cornell University Press, 2011.",
          "HUYNH, Kim Khanh. Vietnamese Communism, 1925–1945. Ithaca: Cornell University Press, 1982.",
          "INTERNACIONAL COMUNISTA. Resolução do Presidium do Comitê Executivo sobre a dissolução da Internacional Comunista. Moscou, 15 maio 1943.",
          "ISAACS, Harold R. The Tragedy of the Chinese Revolution. London: Secker and Warburg, 1938.",
          "ISHIKAWA, Yoshihiro. The Formation of the Chinese Communist Party. Nova York: Columbia University Press, 2013.",
          "JAMES, C. L. R. World Revolution, 1917–1936: The Rise and Fall of the Communist International. Londres: Secker and Warburg, 1937.",
          "JONES, Gareth Stedman. “European Socialism from the 1790s to the 1890s”. In: *The Cambridge History of Modern European Thought*. Cambridge University Press, 2019.",
          "JONES, Polly. Myth, Memory, Trauma: Rethinking the Stalinist Past in the Soviet Union, 1953–70. New Haven: Yale University Press, 2013.",
          "JUDT, Tony. Postwar: A History of Europe Since 1945. New York: Penguin Press, 2005.",
          "KAHIN, George McTurnan. Nationalism and Revolution in Indonesia. Ithaca: Cornell University Press, 1952.",
          "KAMP, Marianne. The New Woman in Uzbekistan: Islam, Modernity, and Unveiling under Communism. Seattle: University of Washington Press, 2006.",
          "KAUTSKY, Karl. *A Ditadura do Proletariado*. 1918.",
          "KAUTSKY, Karl. Die Diktatur des Proletariats. Wien: Wiener Volksbuchhandlung, 1918.",
          "KHLEVNIUK, Oleg V. Stalin: New Biography of a Dictator. New Haven: Yale University Press, 2015.",
          "KHLEVNIUK, Oleg V. *Stalin: New Biography of a Dictator*. Yale University Press, 2015.",
          "KHLEVNIUK, Oleg V. The History of the Gulag: From Collectivization to the Great Terror. New Haven: Yale University Press, 2004.",
          "KHRUSHCHEV, Nikita S. Discurso secreto ao XX Congresso do Partido Comunista da União Soviética. Moscou, 25 fev. 1956.",
          "KOLLONTAI, Alexandra. A nova moral e a classe operária. Textos e conferências de 1918–1921, reunidos em edições posteriores das obras da autora. Moscou: Editora de Estado, 1921.",
          "KOLLONTAI, Alexandra. The Workers' Opposition. Chicago: Industrial Workers of the World, 1921.",
          "KOTKIN, Stephen. Magnetic Mountain: Stalinism as a Civilization. Berkeley: University of California Press, 1995.",
          "KOTKIN, Stephen. Stalin: Paradoxes of Power, 1878–1928. New York: Penguin Press, 2014.",
          "KOTKIN, Stephen. Stalin: Paradoxes of Power, 1878–1928. Nova York: Penguin Press, 2014.",
          "KOTKIN, Stephen. Stalin: Waiting for Hitler, 1929–1941. New York: Penguin Press, 2017.",
          "KULCHYTSKY, Stanislav. The Famine of 1932–1933 in Ukraine: An Anatomy of the Holodomor. Edmonton: Canadian Institute of Ukrainian Studies Press, 2018.",
          "KUROMIYA, Hiroaki. The Soviet Famine of 1932–1933 Reconsidered. Europe-Asia Studies, v. 60, n. 4, p. 663–675, 2008.",
          "LANDIS, Erik. “Bolshevism Enforced, 1917–1921”. In: *The Oxford Handbook of Modern Russian History*. Oxford University Press, 2013.",
          "LAPIDUS, Gail Warshofsky. Women in Soviet Society: Equality, Development, and Social Change. Berkeley: University of California Press, 1978.",
          "LAQUEUR, Walter Z. The Soviet Union and the Middle East. Londres: Routledge and Kegan Paul, 1959.",
          "LENIN, Vladimir Ilitch. *A Revolução Proletária e o Renegado Kautsky*. 1918.",
          "LENIN, Vladimir Ilitch. A revolução proletária e o renegado Kautsky. Moscou, 1918.",
          "LENIN, Vladimir Ilitch. Cartas ao Congresso e textos ditados conhecidos como testamento político. Moscou, dez. 1922–jan. 1923.",
          "LENIN, Vladimir Ilitch. *O Estado e a Revolução*. 1917.",
          "LENIN, Vladimir Ilitch. O poder soviético e a posição da mulher. Discurso e textos de 1919, publicados nas Obras completas do autor. Moscou: Editora de Estado, 1919.",
          "LENIN, Vladimir Ilitch. *Que Fazer?* 1902.",
          "LENIN, Vladimir Ilitch. Teses sobre a questão nacional e colonial. II Congresso da Internacional Comunista, Moscou, 1920. Publicado nos documentos do congresso.",
          "LEVCHUK, Nataliia; WOLOWYNA, Oleh; RUDNYTSKYI, Omelian; KOVBASIUK, Alla; KULYK, Natalia. Regional 1932–1933 Famine Losses: A Comparative Analysis of Ukraine and Russia. Nationalities Papers, v. 48, n. 3, p. 492–512, 2020.",
          "LEVINE, Robert M. The Vargas Regime: The Critical Years, 1934–1938. Nova York: Columbia University Press, 1970.",
          "LEWIN, Moshe. Russian Peasants and Soviet Power: A Study of Collectivization. London: George Allen and Unwin, 1968.",
          "LEWIN, Moshe. Russian Peasants and Soviet Power: A Study of Collectivization. Londres: Allen and Unwin, 1968.",
          "LEWIN, Moshe. The Soviet Century. London: Verso, 2005.",
          "LEWIN, Moshe. *The Soviet Century*. Verso, 2005.",
          "LIBER, George O. Soviet Nationality Policy, Urban Growth, and Identity Change in the Ukrainian SSR, 1923–1934. Cambridge: Cambridge University Press, 1992.",
          "LISSAGARAY, Prosper-Olivier. *História da Comuna de 1871*. 1876.",
          "LUXEMBURG, Rosa. *A Revolução Russa*. Manuscrito de 1918, publicado posteriormente.",
          "LUXEMBURG, Rosa. Die russische Revolution. Berlin: Gesellschaft und Erziehung, 1922. Manuscrito de 1918.",
          "LUXEMBURG, Rosa. *Reforma ou Revolução?* 1899.",
          "MACE, James E. Famine and Nationalism in Soviet Ukraine. Problems of Communism, v. 33, n. 3, p. 37–50, 1984.",
          "MALET, Michael. Nestor Makhno in the Russian Civil War. London: Macmillan, 1982.",
          "MANELA, Erez. The Wilsonian Moment: Self-Determination and the International Origins of Anticolonial Nationalism. Nova York: Oxford University Press, 2007.",
          "MARKEVICH, Andrei; NAUMENKO, Natalya; QIAN, Nancy. The Causes of Ukrainian Famine Mortality, 1932–33. Review of Economic Studies, v. 91, n. 4, p. 2453–2485, 2024.",
          "MARKWICK, Roger D. Rewriting History in Soviet Russia: The Politics of Revisionist Historiography, 1956–1974. Basingstoke: Palgrave, 2001.",
          "MARPLES, David R. Heroes and Villains: Creating National History in Contemporary Ukraine. Budapeste: Central European University Press, 2007.",
          "MARR, David G. Vietnamese Tradition on Trial, 1920–1945. Berkeley: University of California Press, 1981.",
          "MARTIN, Terry. The Affirmative Action Empire: Nations and Nationalism in the Soviet Union, 1923–1939. Ithaca: Cornell University Press, 2001.",
          "MARX, Karl. *A Guerra Civil na França*. 1871.",
          "MARX, Karl. A Guerra Civil na França. Londres: Conselho Geral da Associação Internacional dos Trabalhadores, 1871.",
          "MARX, Karl. *Crítica do Programa de Gotha*. 1875.",
          "MASSELL, Gregory J. The Surrogate Proletariat: Moslem Women and Revolutionary Strategies in Soviet Central Asia, 1919–1929. Princeton: Princeton University Press, 1974.",
          "MAZOWER, Mark. Dark Continent: Europe's Twentieth Century. London: Allen Lane, 1998.",
          "McDERMOTT, Kevin; AGNEW, Jeremy. The Comintern: A History of International Communism from Lenin to Stalin. Basingstoke: Macmillan, 1996.",
          "MCILROY, John. The Comintern. In: SMITH, Stephen A. (org.). The Oxford Handbook of the History of Communism. Oxford: Oxford University Press, 2014.",
          "MCILROY, John. “The Comintern”. In: *The Oxford Handbook of the History of Communism*. Oxford University Press, 2014.",
          "McVEY, Ruth T. The Rise of Indonesian Communism. Ithaca: Cornell University Press, 1965.",
          "MERRIDALE, Catherine. Ivan's War: Life and Death in the Red Army, 1939–1945. New York: Metropolitan Books, 2005.",
          "MERRIDALE, Catherine. Night of Stone: Death and Memory in Twentieth-Century Russia. New York: Viking, 2000.",
          "MOTTA, Rodrigo Patto Sá. Em guarda contra o perigo vermelho: o anticomunismo no Brasil, 1917–1964. São Paulo: Perspectiva; FAPESP, 2002.",
          "NAIMARK, Norman M. Stalin's Genocides. Princeton: Princeton University Press, 2010.",
          "NAIMARK, Norman M. The Russians in Germany: A History of the Soviet Zone of Occupation, 1945–1949. Cambridge: Harvard University Press, 1995.",
          "NAUMENKO, Natalya. The Political Economy of Famine: The Ukrainian Famine of 1933. Journal of Economic History, v. 81, n. 1, p. 156–197, 2021.",
          "NKVD DA URSS. Ordem operacional n. 00447 sobre operação repressiva contra ex-culaques, criminosos e outros elementos antissoviéticos. Moscou, 30 jul. 1937.",
          "NORTHROP, Douglas. Veiled Empire: Gender and Power in Stalinist Central Asia. Ithaca: Cornell University Press, 2004.",
          "ORWELL, George. Homage to Catalonia. London: Secker and Warburg, 1938.",
          "OVERSTREET, Gene D.; WINDMILLER, Marshall. Communism in India. Berkeley: University of California Press, 1959.",
          "OVERY, Richard. Russia's War. London: Allen Lane, 1997.",
          "PADMORE, George. Pan-Africanism or Communism? The Coming Struggle for Africa. Londres: Dennis Dobson, 1956.",
          "PANDOLFI, Dulce Chaves. Camaradas e companheiros: memória e história do PCB. Rio de Janeiro: Relume-Dumará, 1995.",
          "PANNEKOEK, Anton. Workers' Councils. Melbourne: International Bookshop, 1948.",
          "PANTSOV, Alexander V. Mao: The Real Story. Nova York: Simon and Schuster, 2012.",
          "PARTIDO COMUNISTA RUSSO (BOLCHEVIQUE). Resoluções do XII Congresso sobre a questão nacional e a korenizatsiya. Moscou, abr. 1923.",
          "PATENAUDE, Bertrand M. The Big Show in Bololand: The American Relief Expedition to Soviet Russia in the Famine of 1921. Stanford: Stanford University Press, 2002.",
          "PINHEIRO, Paulo Sérgio. Estratégias da ilusão: a revolução mundial e o Brasil, 1922–1935. São Paulo: Companhia das Letras, 1991.",
          "PINKUS, Benjamin. The Jews of the Soviet Union: The History of a National Minority. Cambridge: Cambridge University Press, 1988.",
          "PIPES, Richard. *The Russian Revolution*. Knopf, 1990.",
          "PIRANI, Simon. The Russian Revolution in Retreat, 1920–24: Soviet Workers and the New Communist Elite. London: Routledge, 2008.",
          "POLIAN, Pavel. Against Their Will: The History and Geography of Forced Migrations in the USSR. Budapest: Central European University Press, 2004.",
          "PONS, Silvio; SMITH, Stephen A. (org.). The Cambridge History of Communism. Cambridge: Cambridge University Press, 2017.",
          "PONS, Silvio; SMITH, Stephen A. (org.). *The Cambridge History of Communism*. Cambridge University Press, 2017.",
          "PONS, Silvio. The Global Revolution: A History of International Communism, 1917–1991. Oxford: Oxford University Press, 2014.",
          "PRESÍDIUM DO COMITÊ EXECUTIVO CENTRAL DA URSS. Lei sobre proteção da propriedade das empresas estatais, kolkhozes e cooperativas e fortalecimento da propriedade socialista. Moscou, 7 ago. 1932.",
          "PRESTES, Anita Leocádia. A Coluna Prestes. São Paulo: Brasiliense, 1990.",
          "QUINN-JUDGE, Sophie. Ho Chi Minh: The Missing Years, 1919–1941. Berkeley: University of California Press, 2002.",
          "RABINOWITCH, Alexander. *The Bolsheviks Come to Power: The Revolution of 1917 in Petrograd*. W. W. Norton, 1976.",
          "RABINOWITCH, Alexander. The Bolsheviks in Power: The First Year of Soviet Rule in Petrograd. Bloomington: Indiana University Press, 2007.",
          "RABINOWITCH, Alexander. *The Bolsheviks in Power: The First Year of Soviet Rule in Petrograd*. Indiana University Press, 2007.",
          "RALEIGH, Donald J. “The Russian Civil War, 1917–1922”. In: *The Cambridge History of Russia*. Cambridge University Press, 2006.",
          "ROY, Manabendra Nath. Teses suplementares sobre a questão nacional e colonial. II Congresso da Internacional Comunista, Moscou, 1920. Publicado nos documentos do congresso.",
          "RUDNYTSKYI, Omelian et al. Famine Losses in Ukraine in 1932 to 1933 within the Context of the Soviet Union. Canadian Studies in Population, Edmonton, v. 42, n. 3–4, p. 53–82, 2015.",
          "RUDNYTSKYI, Omelian; LEVCHUK, Nataliia; WOLOWYNA, Oleh; SHEVCHUK, Natalia; KOVBASIUK, Alla. Demography of a Man-Made Human Catastrophe: The Case of Massive Famine in Ukraine 1932–1933. Canadian Studies in Population, v. 42, n. 1–2, p. 53–80, 2015.",
          "RYUTIN, Martemian. Plataforma de Ryutin: Stalin e a crise da ditadura proletária. Moscou, 1932.",
          "SAICH, Tony. The Origins of the First United Front in China: The Role of Sneevliet (alias Maring). Leiden: E. J. Brill, 1991.",
          "SASSOON, Donald. One Hundred Years of Socialism: The West European Left in the Twentieth Century. London: I. B. Tauris, 1996.",
          "SCALAPINO, Robert A.; LEE, Chong-Sik. Communism in Korea. Berkeley: University of California Press, 1972.",
          "SEGATTO, José Antonio. Breve história do PCB. São Paulo: Ciências Humanas, 1981.",
          "SERGE, Victor. Destin d'une révolution: URSS, 1917–1936. Paris: Grasset, 1937.",
          "SERVICE, Robert. Comrades: A History of World Communism. London: Macmillan, 2007.",
          "SERVICE, Robert. Stalin: A Biography. London: Macmillan, 2004.",
          "SHEARER, David R. Policing Stalin's Socialism: Repression and Social Order in the Soviet Union, 1924–1953. New Haven: Yale University Press, 2009.",
          "SHIRAISHI, Takashi. An Age in Motion: Popular Radicalism in Java, 1912–1926. Ithaca: Cornell University Press, 1990.",
          "SLEZKINE, Yuri. The USSR as a Communal Apartment, or How a Socialist State Promoted Ethnic Particularism. Slavic Review, Cambridge, v. 53, n. 2, p. 414–452, 1994.",
          "SMITH, S. A. *The Russian Revolution: A Very Short Introduction*. Oxford University Press, 2002.",
          "SNYDER, Timothy. Bloodlands: Europe between Hitler and Stalin. New York: Basic Books, 2010.",
          "SNYDER, Timothy. Bloodlands: Europe Between Hitler and Stalin. Nova York: Basic Books, 2010.",
          "SOUVARINE, Boris. Staline: aperçu historique du bolchevisme. Paris: Plon, 1935.",
          "SPENSER, Daniela. Stumbling Its Way through Mexico: The Early Years of the Communist International. Tuscaloosa: University of Alabama Press, 2011.",
          "STALIN, Josef. Discurso na conferência de marxistas agrários sobre eliminação dos culaques como classe. Moscou, 27 dez. 1929.",
          "STALIN, Josef. Tontura provocada pelos êxitos: sobre questões do movimento kolkhoziano. Pravda, Moscou, 2 mar. 1930.",
          "STITES, Richard. The Women's Liberation Movement in Russia: Feminism, Nihilism, and Bolshevism, 1860–1930. Princeton: Princeton University Press, 1978.",
          "STUDER, Brigitte. The Transnational World of the Cominternians. Basingstoke: Palgrave Macmillan, 2015.",
          "SUH, Dae-Sook. The Korean Communist Movement, 1918–1948. Princeton: Princeton University Press, 1970.",
          "SUNY, Ronald Grigor. The Revenge of the Past: Nationalism, Revolution, and the Collapse of the Soviet Union. Stanford: Stanford University Press, 1993.",
          "SURH, Gerald D. 1905 in St. Petersburg: Labor, Society, and Revolution. Stanford: Stanford University Press, 1989.",
          "SWEARINGEN, Rodger; LANGER, Paul. Red Flag in Japan: International Communism in Action, 1919–1951. Cambridge: Harvard University Press, 1952.",
          "TAUGER, Mark B. Natural Disaster and Human Actions in the Soviet Famine of 1931–1933. Pittsburgh: Center for Russian and East European Studies, University of Pittsburgh, 2001.",
          "TROTSKY, Leon. *História da Revolução Russa*. Publicada originalmente em 1930–1932.",
          "TROTSKY, Leon. La Révolution trahie. Paris: Grasset, 1936.",
          "TROTSKY, Leon. Lições de Outubro. Moscou, 1924.",
          "TROTSKY, Leon. Questões do modo de vida. Moscou: Editora de Estado, 1923.",
          "TUCKER, Robert C. Stalin in Power: The Revolution from Above, 1928–1941. New York: W. W. Norton, 1990.",
          "VALLIN, Jacques; MESLÉ, France; ADAMETS, Sergei; VÉRON, Jacques. A New Estimate of Ukrainian Population Losses during the Crises of the 1930s and 1940s. Population Studies, v. 56, n. 3, p. 249–264, 2002.",
          "VAN DE VEN, Hans J. From Friend to Comrade: The Founding of the Chinese Communist Party, 1920–1927. Berkeley: University of California Press, 1991.",
          "VIANNA, Marly de Almeida Gomes. Revolucionários de 35: sonho e realidade. São Paulo: Companhia das Letras, 1992.",
          "VIOLA, Lynne. Peasant Rebels under Stalin: Collectivization and the Culture of Peasant Resistance. Nova York: Oxford University Press, 1996.",
          "VIOLA, Lynne. The Unknown Gulag: The Lost World of Stalin's Special Settlements. New York: Oxford University Press, 2007.",
          "WAACK, William. Camaradas: nos arquivos de Moscou, a história secreta da revolução brasileira de 1935. São Paulo: Companhia das Letras, 1993.",
          "WEINER, Amir. Making Sense of War: The Second World War and the Fate of the Bolshevik Revolution. Princeton: Princeton University Press, 2001.",
          "WERTH, Nicolas. Cannibal Island: Death in a Siberian Gulag. Princeton: Princeton University Press, 2007.",
          "WERTH, Nicolas. Um Estado contra seu povo: violência, repressões, terrores na União Soviética. In: COURTOIS, Stéphane et al. O livro negro do comunismo. Paris: Robert Laffont, 1997.",
          "WESTAD, Odd Arne. The Cold War: A World History. New York: Basic Books, 2017.",
          "WHEATCROFT, Stephen G.; DAVIES, R. W. Agriculture. In: DAVIES, R. W.; HARRISON, Mark; WHEATCROFT, Stephen G. (org.). The Economic Transformation of the Soviet Union, 1913–1945. Cambridge: Cambridge University Press, 1994.",
          "WHEATCROFT, Stephen G. Victims of Stalinism and the Soviet Secret Police: The Comparability and Reliability of the Archival Data — Not the Last Word. Europe-Asia Studies, Glasgow, v. 51, n. 2, p. 315–345, 1999.",
          "WOOD, Elizabeth A. The Baba and the Comrade: Gender and Politics in Revolutionary Russia. Bloomington: Indiana University Press, 1997.",
          "XII. REFERÊNCIAS BIBLIOGRÁFICAS E HISTORIOGRÁFICAS"
      ],
      "consensosAcademicos": "Consenso: houve tradição ideológica e organizativa favorável ao monopólio partidário, mas vitória e forma final dependeram de circunstâncias e decisões; a Komintern ligou internacionalismo e interesses do Estado soviético.",
      "controversiasELimitacoesDasFontes": "Debates: continuidade Lenin–Stalin, intencionalidade das fomes de 1932–1933, peso da ideologia versus circunstâncias, e acesso desigual a arquivos."
  },
  107: {
      "title": "CITAÇÕES E DOCUMENTOS — Fascismo Italiano: Ultranacionalismo, Totalitarismo e Corporativismo (1919–1945)",
      "citations": [
          {
              "number": 1,
              "author": "Programa dos Fasci Italiani di Combattimento — San Sepolcro (1919)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Documento fundacional aprovado na reunião de Milão de 23 de março de 1919 e publicado no *Popolo d’Italia*, reunindo demandas heterogêneas: sufrágio amplo, jornada de oito horas, participação operária, confisco parcial de lucros de guerra e política externa expansionista. Deve ser usado para mostrar o fascismo inicial como movimento de veteranos e interventistas, ainda sem doutrina fechada, e não como programa depois cumprido. A historiografia, de De Felice a Gentile, adverte contra ler 1919 a partir do regime de 1926. Originais e imprensa da época conservam-se em bibliotecas e no Archivio Cen",
              "source": "Programa dos Fasci Italiani di Combattimento — San Sepolcro (1919)",
              "analise": "Documento fundacional aprovado na reunião de Milão de 23 de março de 1919 e publicado no *Popolo d’Italia*, reunindo demandas heterogêneas: sufrágio amplo, jornada de oito horas, participação operária, confisco parcial de lucros de guerra e política externa expansionista. Deve ser usado para mostrar o fascismo inicial como movimento de veteranos e interventistas, ainda sem doutrina fechada, e não como programa depois cumprido. A historiografia, de De Felice a Gentile, adverte contra ler 1919 a partir do regime de 1926. Originais e imprensa da época conservam-se em bibliotecas e no Archivio Centrale dello Stato."
          },
          {
              "number": 2,
              "author": "Discurso de Udine e discurso do Bivacco (1922)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Em Udine, em setembro de 1922, Mussolini sinalizou à monarquia e às elites que o fascismo poderia governar sem república; no discurso do Bivacco, em 16 de novembro, já chefe de governo, ameaçou transformar a Câmara em acampamento de manipulos se ela o obstruísse. Lidos em sequência, os dois textos documentam a dupla estratégia de negociação institucional e intimidação armada durante a Marcha sobre Roma. São fontes primárias de discursos, preservadas em atas parlamentares, imprensa e na *Opera omnia*, e devem ser citados como performance política, não como descrição neutra dos fatos.",
              "source": "Discurso de Udine e discurso do Bivacco (1922)",
              "analise": "Em Udine, em setembro de 1922, Mussolini sinalizou à monarquia e às elites que o fascismo poderia governar sem república; no discurso do Bivacco, em 16 de novembro, já chefe de governo, ameaçou transformar a Câmara em acampamento de manipulos se ela o obstruísse. Lidos em sequência, os dois textos documentam a dupla estratégia de negociação institucional e intimidação armada durante a Marcha sobre Roma. São fontes primárias de discursos, preservadas em atas parlamentares, imprensa e na *Opera omnia*, e devem ser citados como performance política, não como descrição neutra dos fatos."
          },
          {
              "number": 3,
              "author": "Discurso de Mussolini à Câmara, 3 de janeiro de 1925",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Depois do assassinato de Matteotti e da secessão do Aventino, Mussolini assumiu publicamente a responsabilidade política pela violência fascista e anunciou o fim da fase de normalização. O discurso marca, na periodização consagrada por De Felice e Gentile, a passagem do governo autoritário à ditadura aberta, seguida das leis fascistíssimas. Deve ser usado como documento de ruptura e de autolegitimação, confrontando-o com atas da Câmara, imprensa antifascista e relatórios policiais. O texto consta dos atos parlamentares e das coletâneas oficiais de discursos do chefe de governo.",
              "source": "Discurso de Mussolini à Câmara, 3 de janeiro de 1925",
              "analise": "Depois do assassinato de Matteotti e da secessão do Aventino, Mussolini assumiu publicamente a responsabilidade política pela violência fascista e anunciou o fim da fase de normalização. O discurso marca, na periodização consagrada por De Felice e Gentile, a passagem do governo autoritário à ditadura aberta, seguida das leis fascistíssimas. Deve ser usado como documento de ruptura e de autolegitimação, confrontando-o com atas da Câmara, imprensa antifascista e relatórios policiais. O texto consta dos atos parlamentares e das coletâneas oficiais de discursos do chefe de governo."
          },
          {
              "number": 4,
              "author": "Leis fascistíssimas (1925–1926)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Conjunto de normas que dissolveu partidos e sindicatos não fascistas, censurou a imprensa, ampliou os poderes do chefe de governo, restabeleceu a pena de morte para crimes contra o Estado, criou o Tribunal Especial e generalizou o *confino* administrativo. O capítulo deve tratá-las como arquitetura jurídica da ditadura, e não como episódios isolados: a repressão tornou-se burocrática e previsível sem deixar de ser violenta. Textos oficiais encontram-se na *Gazzetta Ufficiale* e na Normattiva; processos e fichas de confinados, no Archivio Centrale dello Stato.",
              "source": "Leis fascistíssimas (1925–1926)",
              "analise": "Conjunto de normas que dissolveu partidos e sindicatos não fascistas, censurou a imprensa, ampliou os poderes do chefe de governo, restabeleceu a pena de morte para crimes contra o Estado, criou o Tribunal Especial e generalizou o *confino* administrativo. O capítulo deve tratá-las como arquitetura jurídica da ditadura, e não como episódios isolados: a repressão tornou-se burocrática e previsível sem deixar de ser violenta. Textos oficiais encontram-se na *Gazzetta Ufficiale* e na Normattiva; processos e fichas de confinados, no Archivio Centrale dello Stato."
          },
          {
              "number": 5,
              "author": "Carta del Lavoro (1927)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Publicada em 21 de abril de 1927 pelo Grande Conselho Fascista, a Carta enunciou os princípios do corporativismo: nação como unidade moral realizada no Estado, trabalho como dever social, sindicatos reconhecidos sob controle estatal e proibição prática da greve e do *lockout*. Deve ser lida como documento doutrinário e de propaganda social, confrontando promessas de proteção trabalhista com salários, contratos coletivos e repressão sindical. Seu texto foi incorporado ao Código Civil de 1942; originais e debates corporativos conservam-se em arquivos ministeriais e no Archivio Centrale dello Sta",
              "source": "Carta del Lavoro (1927)",
              "analise": "Publicada em 21 de abril de 1927 pelo Grande Conselho Fascista, a Carta enunciou os princípios do corporativismo: nação como unidade moral realizada no Estado, trabalho como dever social, sindicatos reconhecidos sob controle estatal e proibição prática da greve e do *lockout*. Deve ser lida como documento doutrinário e de propaganda social, confrontando promessas de proteção trabalhista com salários, contratos coletivos e repressão sindical. Seu texto foi incorporado ao Código Civil de 1942; originais e debates corporativos conservam-se em arquivos ministeriais e no Archivio Centrale dello Stato."
          },
          {
              "number": 6,
              "author": "Tratados de Latrão (1929)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Assinados em 11 de fevereiro de 1929 entre o Reino da Itália e a Santa Sé, compõem-se de tratado, concordata e convenção financeira: reconheceram a Cidade do Vaticano, encerraram a Questão Romana e regularam casamento, ensino religioso e Ação Católica. Para o capítulo, são o documento central da aliança negociada entre regime e Igreja, sem apagar conflitos posteriores. Kertzer e a historiografia vaticana divergem sobre quanto Pio XI cedeu ou obteve. Textos oficiais constam da *Gazzetta Ufficiale*, dos arquivos vaticanos e dos arquivos diplomáticos italianos.",
              "source": "Tratados de Latrão (1929)",
              "analise": "Assinados em 11 de fevereiro de 1929 entre o Reino da Itália e a Santa Sé, compõem-se de tratado, concordata e convenção financeira: reconheceram a Cidade do Vaticano, encerraram a Questão Romana e regularam casamento, ensino religioso e Ação Católica. Para o capítulo, são o documento central da aliança negociada entre regime e Igreja, sem apagar conflitos posteriores. Kertzer e a historiografia vaticana divergem sobre quanto Pio XI cedeu ou obteve. Textos oficiais constam da *Gazzetta Ufficiale*, dos arquivos vaticanos e dos arquivos diplomáticos italianos."
          },
          {
              "number": 7,
              "author": "Juramento de fidelidade dos professores universitários (1931)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Decreto de 1931 exigiu que docentes universitários jurassem fidelidade ao regime; apenas uma pequena minoria recusou, perdendo a cátedra, entre eles figuras depois celebradas pela memória antifascista. O documento permite discutir consentimento, conformismo e custo da dissidência nas elites culturais, evitando tanto a tese da adesão unânime quanto a da resistência generalizada. Deve ser usado com listas nominais, processos administrativos e correspondências pessoais. A documentação conserva-se em arquivos universitários, no Ministério da Educação e no Archivio Centrale dello Stato, em Roma.",
              "source": "Juramento de fidelidade dos professores universitários (1931)",
              "analise": "Decreto de 1931 exigiu que docentes universitários jurassem fidelidade ao regime; apenas uma pequena minoria recusou, perdendo a cátedra, entre eles figuras depois celebradas pela memória antifascista. O documento permite discutir consentimento, conformismo e custo da dissidência nas elites culturais, evitando tanto a tese da adesão unânime quanto a da resistência generalizada. Deve ser usado com listas nominais, processos administrativos e correspondências pessoais. A documentação conserva-se em arquivos universitários, no Ministério da Educação e no Archivio Centrale dello Stato, em Roma."
          },
          {
              "number": 8,
              "author": "Encíclica *Non abbiamo bisogno*, de Pio XI (1931)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Publicada em 29 de junho de 1931, após a dissolução de organizações juvenis católicas, a encíclica defendeu a Ação Católica e criticou a pretensão fascista de monopolizar a educação da juventude, sem romper com o regime nem condenar o fascismo em bloco. É fonte primária para os limites da aliança de Latrão: conflito por jurisdição sobre almas e jovens, não oposição democrática. O texto oficial está no site da Santa Sé e nos *Acta Apostolicae Sedis*; reações policiais e diplomáticas encontram-se em arquivos italianos e vaticanos.",
              "source": "Encíclica *Non abbiamo bisogno*, de Pio XI (1931)",
              "analise": "Publicada em 29 de junho de 1931, após a dissolução de organizações juvenis católicas, a encíclica defendeu a Ação Católica e criticou a pretensão fascista de monopolizar a educação da juventude, sem romper com o regime nem condenar o fascismo em bloco. É fonte primária para os limites da aliança de Latrão: conflito por jurisdição sobre almas e jovens, não oposição democrática. O texto oficial está no site da Santa Sé e nos *Acta Apostolicae Sedis*; reações policiais e diplomáticas encontram-se em arquivos italianos e vaticanos."
          },
          {
              "number": 9,
              "author": "Doutrina do fascismo — voz “Fascismo” da *Enciclopedia Italiana* (1932)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Texto assinado por Mussolini, com a primeira parte atribuída a Giovanni Gentile, publicado no volume XIV da enciclopédia Treccani em 1932. Formula o Estado totalitário como síntese de todos os valores, a concepção espiritual e religiosa da política e a rejeição de liberalismo, democracia e socialismo. Deve ser usado como autorrepresentação doutrinária do regime já consolidado, não como descrição de sua prática nem como programa de 1919. A edição de referência é a própria voz Treccani, acessível on-line e em bibliotecas.",
              "source": "Doutrina do fascismo — voz “Fascismo” da *Enciclopedia Italiana* (1932)",
              "analise": "Texto assinado por Mussolini, com a primeira parte atribuída a Giovanni Gentile, publicado no volume XIV da enciclopédia Treccani em 1932. Formula o Estado totalitário como síntese de todos os valores, a concepção espiritual e religiosa da política e a rejeição de liberalismo, democracia e socialismo. Deve ser usado como autorrepresentação doutrinária do regime já consolidado, não como descrição de sua prática nem como programa de 1919. A edição de referência é a própria voz Treccani, acessível on-line e em bibliotecas."
          },
          {
              "number": 10,
              "author": "Manifesto da raça e leis raciais (1938)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): O manifesto pseudocientífico publicado em julho de 1938 e os decretos de setembro a novembro definiram juridicamente quem era judeu, excluíram judeus de escolas, universidades, profissões, serviço militar e casamentos mistos e revogaram cidadanias concedidas a judeus estrangeiros. São documentos centrais para mostrar que a perseguição foi política de Estado italiana, anterior à ocupação alemã, ainda que radicalizada pela aliança com Hitler. Sarfatti e Picciotto são referências de síntese. Textos oficiais estão na Normattiva e na *Gazzetta Ufficiale*; processos de discriminação, em arquivos min",
              "source": "Manifesto da raça e leis raciais (1938)",
              "analise": "O manifesto pseudocientífico publicado em julho de 1938 e os decretos de setembro a novembro definiram juridicamente quem era judeu, excluíram judeus de escolas, universidades, profissões, serviço militar e casamentos mistos e revogaram cidadanias concedidas a judeus estrangeiros. São documentos centrais para mostrar que a perseguição foi política de Estado italiana, anterior à ocupação alemã, ainda que radicalizada pela aliança com Hitler. Sarfatti e Picciotto são referências de síntese. Textos oficiais estão na Normattiva e na *Gazzetta Ufficiale*; processos de discriminação, em arquivos ministeriais e municipais."
          },
          {
              "number": 11,
              "author": "Censo especial dos judeus (1938)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Levantamento ordenado pelo Ministério do Interior em agosto de 1938 para identificar e contar os judeus residentes na Itália, com fichas individuais preenchidas por prefeituras e municípios. O CDEC mostrou que esse instrumento burocrático serviu depois para reconstruir famílias, perseguições e deportações, e que sua conservação é fragmentada. No capítulo, o censo deve ilustrar a passagem da propaganda antissemita à administração da exclusão. As fichas conservam-se dispersas em arquivos municipais, prefeituras e coleções do CDEC e do Memoriale della Shoah de Milão.",
              "source": "Censo especial dos judeus (1938)",
              "analise": "Levantamento ordenado pelo Ministério do Interior em agosto de 1938 para identificar e contar os judeus residentes na Itália, com fichas individuais preenchidas por prefeituras e municípios. O CDEC mostrou que esse instrumento burocrático serviu depois para reconstruir famílias, perseguições e deportações, e que sua conservação é fragmentada. No capítulo, o censo deve ilustrar a passagem da propaganda antissemita à administração da exclusão. As fichas conservam-se dispersas em arquivos municipais, prefeituras e coleções do CDEC e do Memoriale della Shoah de Milão."
          },
          {
              "number": 12,
              "author": "Pacto de Aço (1939)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Tratado de aliança assinado em Berlim em 22 de maio de 1939 por Galeazzo Ciano e Joachim von Ribbentrop, comprometendo Itália e Alemanha a apoio militar mútuo em caso de guerra. Documento-chave para a subordinação crescente da política externa fascista ao Eixo, deve ser lido com os diários de Ciano e a correspondência diplomática, que registram hesitações italianas diante da pressa alemã. Não explica sozinho a entrada na guerra em 1940, mas criou o vínculo que Mussolini invocou. Originais e cópias estão nos arquivos diplomáticos italiano e alemão.",
              "source": "Pacto de Aço (1939)",
              "analise": "Tratado de aliança assinado em Berlim em 22 de maio de 1939 por Galeazzo Ciano e Joachim von Ribbentrop, comprometendo Itália e Alemanha a apoio militar mútuo em caso de guerra. Documento-chave para a subordinação crescente da política externa fascista ao Eixo, deve ser lido com os diários de Ciano e a correspondência diplomática, que registram hesitações italianas diante da pressa alemã. Não explica sozinho a entrada na guerra em 1940, mas criou o vínculo que Mussolini invocou. Originais e cópias estão nos arquivos diplomáticos italiano e alemão."
          },
          {
              "number": 13,
              "author": "Declaração de guerra à França e ao Reino Unido (1940)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Em 10 de junho de 1940, Mussolini anunciou da sacada do Palazzo Venezia a entrada da Itália na Segunda Guerra Mundial, quando a França já estava derrotada pela ofensiva alemã. O discurso é documento de oportunismo imperial e de cálculo errado sobre guerra breve, devendo ser confrontado com atas do Grande Conselho, relatórios militares e diários de Ciano. Bosworth e De Felice divergem sobre o peso de ideologia, prestígio e medo de ficar fora da partilha. O texto consta da imprensa oficial e das coletâneas de discursos.",
              "source": "Declaração de guerra à França e ao Reino Unido (1940)",
              "analise": "Em 10 de junho de 1940, Mussolini anunciou da sacada do Palazzo Venezia a entrada da Itália na Segunda Guerra Mundial, quando a França já estava derrotada pela ofensiva alemã. O discurso é documento de oportunismo imperial e de cálculo errado sobre guerra breve, devendo ser confrontado com atas do Grande Conselho, relatórios militares e diários de Ciano. Bosworth e De Felice divergem sobre o peso de ideologia, prestígio e medo de ficar fora da partilha. O texto consta da imprensa oficial e das coletâneas de discursos."
          },
          {
              "number": 14,
              "author": "Ordem do dia Grandi e queda de Mussolini (1943)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Na noite de 24 para 25 de julho de 1943, o Grande Conselho do Fascismo aprovou a moção de Dino Grandi pedindo a restauração das prerrogativas da Coroa, do Parlamento e das instituições estatutárias. O documento precipitou a destituição e prisão de Mussolini por Vítor Emanuel III. Deve ser usado para mostrar que o regime caiu por fratura interna das elites e derrota militar, não por insurreição popular, sem apagar a pressão dos bombardeios e das greves. Atas e memórias dos protagonistas conservam-se em arquivos de Estado e fundações privadas.",
              "source": "Ordem do dia Grandi e queda de Mussolini (1943)",
              "analise": "Na noite de 24 para 25 de julho de 1943, o Grande Conselho do Fascismo aprovou a moção de Dino Grandi pedindo a restauração das prerrogativas da Coroa, do Parlamento e das instituições estatutárias. O documento precipitou a destituição e prisão de Mussolini por Vítor Emanuel III. Deve ser usado para mostrar que o regime caiu por fratura interna das elites e derrota militar, não por insurreição popular, sem apagar a pressão dos bombardeios e das greves. Atas e memórias dos protagonistas conservam-se em arquivos de Estado e fundações privadas."
          },
          {
              "number": 15,
              "author": "Armistício de Cassibile e anúncio de 8 de setembro (1943)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Assinado em segredo em 3 de setembro de 1943 e anunciado em 8 de setembro pelo governo Badoglio, o armistício encerrou a guerra italiana ao lado do Eixo sem preparar defesa contra a ocupação alemã. O documento e sua comunicação desastrosa explicam a dissolução do exército, a captura de centenas de milhares de internados militares e o início da guerra civil. Deve ser lido com ordens militares, memórias e documentação aliada. Textos oficiais encontram-se em arquivos diplomáticos e militares italianos, britânicos e norte-americanos.",
              "source": "Armistício de Cassibile e anúncio de 8 de setembro (1943)",
              "analise": "Assinado em segredo em 3 de setembro de 1943 e anunciado em 8 de setembro pelo governo Badoglio, o armistício encerrou a guerra italiana ao lado do Eixo sem preparar defesa contra a ocupação alemã. O documento e sua comunicação desastrosa explicam a dissolução do exército, a captura de centenas de milhares de internados militares e o início da guerra civil. Deve ser lido com ordens militares, memórias e documentação aliada. Textos oficiais encontram-se em arquivos diplomáticos e militares italianos, britânicos e norte-americanos."
          },
          {
              "number": 16,
              "author": "Carta de Verona da República Social Italiana (1943)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Programa aprovado no congresso do Partido Fascista Republicano em Verona, em novembro de 1943, prometendo socialização da economia, república e punição dos traidores de julho, ao mesmo tempo em que definia os judeus como estrangeiros inimigos. É documento central da radicalização de Salò sob ocupação alemã: retórica social e anticapitalista combinada a violência antipartigiana e perseguição racial. Deve ser confrontado com decretos da RSI, relatórios alemães e imprensa de Salò. Conserva-se em arquivos de Estado, coleções da Resistência e bibliotecas de história contemporânea.",
              "source": "Carta de Verona da República Social Italiana (1943)",
              "analise": "Programa aprovado no congresso do Partido Fascista Republicano em Verona, em novembro de 1943, prometendo socialização da economia, república e punição dos traidores de julho, ao mesmo tempo em que definia os judeus como estrangeiros inimigos. É documento central da radicalização de Salò sob ocupação alemã: retórica social e anticapitalista combinada a violência antipartigiana e perseguição racial. Deve ser confrontado com decretos da RSI, relatórios alemães e imprensa de Salò. Conserva-se em arquivos de Estado, coleções da Resistência e bibliotecas de história contemporânea."
          },
          {
              "number": 17,
              "author": "Anistia de 22 de junho de 1946",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Decreto presidencial promovido por Palmiro Togliatti, ministro da Justiça, que anistiou grande parte dos crimes políticos e comuns do período de guerra, incluindo muitos delitos fascistas e de colaboração, com exclusões debatidas. É documento-chave para explicar a transição negociada, a impunidade de quadros do regime e a memória dividida da República. Deve ser usado sem reduzi-lo a traição ou a gesto de pacificação: historiadores o ligam à unidade nacional, ao medo de guerra civil e à estratégia comunista. Texto oficial na Normattiva e na *Gazzetta Ufficiale*.",
              "source": "Anistia de 22 de junho de 1946",
              "analise": "Decreto presidencial promovido por Palmiro Togliatti, ministro da Justiça, que anistiou grande parte dos crimes políticos e comuns do período de guerra, incluindo muitos delitos fascistas e de colaboração, com exclusões debatidas. É documento-chave para explicar a transição negociada, a impunidade de quadros do regime e a memória dividida da República. Deve ser usado sem reduzi-lo a traição ou a gesto de pacificação: historiadores o ligam à unidade nacional, ao medo de guerra civil e à estratégia comunista. Texto oficial na Normattiva e na *Gazzetta Ufficiale*."
          },
          {
              "number": 18,
              "author": "Constituição da República Italiana (1947)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Aprovada pela Assembleia Constituinte e promulgada em 27 de dezembro de 1947, entrou em vigor em 1º de janeiro de 1948, fundando a República sobre trabalho, direitos invioláveis, igualdade e repúdio à guerra, com disposição transitória que proibiu a reorganização do partido fascista. Para o capítulo, é o documento de fechamento institucional do antifascismo constituinte, sem apagar continuidades administrativas e judiciárias. Deve ser lida com atas da Constituinte e debates sobre Latrão incorporados ao artigo sétimo. Texto oficial na Normattiva e no arquivo da Câmara.",
              "source": "Constituição da República Italiana (1947)",
              "analise": "Aprovada pela Assembleia Constituinte e promulgada em 27 de dezembro de 1947, entrou em vigor em 1º de janeiro de 1948, fundando a República sobre trabalho, direitos invioláveis, igualdade e repúdio à guerra, com disposição transitória que proibiu a reorganização do partido fascista. Para o capítulo, é o documento de fechamento institucional do antifascismo constituinte, sem apagar continuidades administrativas e judiciárias. Deve ser lida com atas da Constituinte e debates sobre Latrão incorporados ao artigo sétimo. Texto oficial na Normattiva e no arquivo da Câmara."
          },
          {
              "number": 19,
              "author": "Antonio Gramsci, *Cadernos do cárcere* (1929–1935)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Os 33 cadernos escritos na prisão, depois da condenação pelo Tribunal Especial, desenvolveram conceitos como hegemonia, bloco histórico, revolução passiva e cesarismo para interpretar fascismo, Risorgimento e cultura italiana. Não são diário nem programa imediato: são laboratório teórico sob censura carcerária, editado postumamente a partir de 1948. Devem ser citados pela edição crítica e usados como interpretação antifascista de longa duração, não como profecia do pós-guerra. Manuscritos e cartas relacionam-se à Fondazione Gramsci e ao depósito no Archivio Centrale dello Stato.",
              "source": "Antonio Gramsci, *Cadernos do cárcere* (1929–1935)",
              "analise": "Os 33 cadernos escritos na prisão, depois da condenação pelo Tribunal Especial, desenvolveram conceitos como hegemonia, bloco histórico, revolução passiva e cesarismo para interpretar fascismo, Risorgimento e cultura italiana. Não são diário nem programa imediato: são laboratório teórico sob censura carcerária, editado postumamente a partir de 1948. Devem ser citados pela edição crítica e usados como interpretação antifascista de longa duração, não como profecia do pós-guerra. Manuscritos e cartas relacionam-se à Fondazione Gramsci e ao depósito no Archivio Centrale dello Stato."
          },
          {
              "number": 20,
              "author": "Carlo Rosselli, *Socialismo liberale* e escritos de Giustizia e Libertà (1930–1937)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Publicado em 1930 e desenvolvido no exílio parisiense, o livro propôs superar marxismo ortodoxo e liberalismo abstrato, ligando liberdade política e justiça social contra o fascismo. Com os escritos de Giustizia e Libertà e a intervenção na Guerra Civil Espanhola, Rosselli representa o antifascismo liberal-socialista e europeísta, assassinado com o irmão Nello por sicários ligados à extrema direita francesa em 1937. Cartas e manuscritos conservam-se no Archivio Rosselli, hoje no Archivio di Stato di Firenze, e em fundos do Istituto Storico Toscano della Resistenza.",
              "source": "Carlo Rosselli, *Socialismo liberale* e escritos de Giustizia e Libertà (1930–1937)",
              "analise": "Publicado em 1930 e desenvolvido no exílio parisiense, o livro propôs superar marxismo ortodoxo e liberalismo abstrato, ligando liberdade política e justiça social contra o fascismo. Com os escritos de Giustizia e Libertà e a intervenção na Guerra Civil Espanhola, Rosselli representa o antifascismo liberal-socialista e europeísta, assassinado com o irmão Nello por sicários ligados à extrema direita francesa em 1937. Cartas e manuscritos conservam-se no Archivio Rosselli, hoje no Archivio di Stato di Firenze, e em fundos do Istituto Storico Toscano della Resistenza."
          },
          {
              "number": 21,
              "author": "Piero Gobetti, *La rivoluzione liberale* (1924)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Livro e revista de Gobetti que interpretaram o fascismo como autobiografia da nação: revelação de vícios antigos da Itália liberal, da ausência de revolução burguesa e da fraqueza das elites. Escrito antes da ditadura plena e seguido de agressões fascistas e morte no exílio parisiense em 1926, é documento do antifascismo liberal intransigente. Deve ser usado para mostrar diagnósticos estruturais precoces, sem transformá-lo em consenso posterior. Edições, correspondência e papéis pessoais relacionam-se sobretudo ao Centro Studi Piero Gobetti, em Turim, sua cidade natal.",
              "source": "Piero Gobetti, *La rivoluzione liberale* (1924)",
              "analise": "Livro e revista de Gobetti que interpretaram o fascismo como autobiografia da nação: revelação de vícios antigos da Itália liberal, da ausência de revolução burguesa e da fraqueza das elites. Escrito antes da ditadura plena e seguido de agressões fascistas e morte no exílio parisiense em 1926, é documento do antifascismo liberal intransigente. Deve ser usado para mostrar diagnósticos estruturais precoces, sem transformá-lo em consenso posterior. Edições, correspondência e papéis pessoais relacionam-se sobretudo ao Centro Studi Piero Gobetti, em Turim, sua cidade natal."
          },
          {
              "number": 22,
              "author": "Discurso de Giacomo Matteotti à Câmara, 30 de maio de 1924",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Matteotti contestou a validade das eleições de abril de 1924, denunciando milícia de partido, violência contra candidatos e eleitores e impossibilidade de campanha livre das oposições. Dias depois foi sequestrado e assassinado por squadristi. O discurso, com interrupções registradas nas atas, é fonte primária sobre a crise do parlamentarismo sob violência fascista e sobre o que já era público antes do crime. Deve ser citado pelas atas oficiais da Câmara, complementadas pela transcrição do Centro Gobetti e pela documentação dos processos Matteotti.",
              "source": "Discurso de Giacomo Matteotti à Câmara, 30 de maio de 1924",
              "analise": "Matteotti contestou a validade das eleições de abril de 1924, denunciando milícia de partido, violência contra candidatos e eleitores e impossibilidade de campanha livre das oposições. Dias depois foi sequestrado e assassinado por squadristi. O discurso, com interrupções registradas nas atas, é fonte primária sobre a crise do parlamentarismo sob violência fascista e sobre o que já era público antes do crime. Deve ser citado pelas atas oficiais da Câmara, complementadas pela transcrição do Centro Gobetti e pela documentação dos processos Matteotti."
          },
          {
              "number": 23,
              "author": "Relatórios e ordens sobre a guerra da Etiópia e o uso de gases (1935–1936)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Telegramas, ordens operacionais e relatórios de comandantes como Badoglio e Graziani documentam bombardeios, uso de iperite e repressão após a conquista de Addis Abeba, incluindo o massacre de Debra Libanos em 1937. Del Boca e Labanca mostraram que a documentação militar italiana desmente a memória dos italianos como colonialistas humanos. Devem ser usados com crítica de fonte: eufemismos administrativos escondem violência contra civis etíopes. Conservam-se sobretudo no Archivio dell’Ufficio Storico dello Stato Maggiore dell’Esercito e no Archivio Centrale dello Stato.",
              "source": "Relatórios e ordens sobre a guerra da Etiópia e o uso de gases (1935–1936)",
              "analise": "Telegramas, ordens operacionais e relatórios de comandantes como Badoglio e Graziani documentam bombardeios, uso de iperite e repressão após a conquista de Addis Abeba, incluindo o massacre de Debra Libanos em 1937. Del Boca e Labanca mostraram que a documentação militar italiana desmente a memória dos italianos como colonialistas humanos. Devem ser usados com crítica de fonte: eufemismos administrativos escondem violência contra civis etíopes. Conservam-se sobretudo no Archivio dell’Ufficio Storico dello Stato Maggiore dell’Esercito e no Archivio Centrale dello Stato."
          },
          {
              "number": 24,
              "author": "Sentenças do Tribunal Especial e documentos dos campos da Cirenaica (1930–1933)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): As sentenças contra resistentes líbios e os relatórios da reconquista da Cirenaica sob Graziani documentam deportação forçada de populações beduínas para campos de internamento, fome, doenças e execuções, inclusive a de Omar al-Mukhtar em 1931. Bassani e Cantoni indicam o potencial das sentenças conservadas no Archivio Centrale dello Stato para estudar repressão colonial e fragmentação étnica. Os números de mortos devem ser dados em faixa e com método, pois censos coloniais são incompletos. Fontes líbias e memória oral devem acompanhar os arquivos italianos.",
              "source": "Sentenças do Tribunal Especial e documentos dos campos da Cirenaica (1930–1933)",
              "analise": "As sentenças contra resistentes líbios e os relatórios da reconquista da Cirenaica sob Graziani documentam deportação forçada de populações beduínas para campos de internamento, fome, doenças e execuções, inclusive a de Omar al-Mukhtar em 1931. Bassani e Cantoni indicam o potencial das sentenças conservadas no Archivio Centrale dello Stato para estudar repressão colonial e fragmentação étnica. Os números de mortos devem ser dados em faixa e com método, pois censos coloniais são incompletos. Fontes líbias e memória oral devem acompanhar os arquivos italianos."
          },
          {
              "number": 25,
              "author": "Manifesto dos intelectuais antifascistas, de Benedetto Croce (1925)",
              "category": "Documento primário comentado — expansão capítulo 7",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Publicado em 1º de maio de 1925 em resposta ao manifesto dos intelectuais fascistas redigido por Giovanni Gentile, o texto de Croce defendeu cultura livre contra a subordinação ao regime e reuniu assinaturas de intelectuais liberais e democráticos. É documento da batalha cultural que precedeu a ditadura plena e dos limites de uma oposição sobretudo moral e elitista. Deve ser lido em par com o manifesto gentiliano, mostrando disputa pela nação e pela tradição italiana. Originais e assinaturas constam da imprensa da época e de arquivos crocianos.",
              "source": "Manifesto dos intelectuais antifascistas, de Benedetto Croce (1925)",
              "analise": "Publicado em 1º de maio de 1925 em resposta ao manifesto dos intelectuais fascistas redigido por Giovanni Gentile, o texto de Croce defendeu cultura livre contra a subordinação ao regime e reuniu assinaturas de intelectuais liberais e democráticos. É documento da batalha cultural que precedeu a ditadura plena e dos limites de uma oposição sobretudo moral e elitista. Deve ser lido em par com o manifesto gentiliano, mostrando disputa pela nação e pela tradição italiana. Originais e assinaturas constam da imprensa da época e de arquivos crocianos."
          }
      ],
      "syntheses": [
          {
              "number": 1,
              "authorOrSchool": "Tese examinada — nem fantoche do capital nem parêntese de loucura",
              "synthesisText": "Síntese atribuída: o fascismo italiano foi projeto totalizante real, com ideologia, base social e religião política próprias, construído por alianças com monarquia, Igreja e elites que limitaram sua ambição sem anular sua natureza.",
              "supportingReference": "Ver referências consolidadas do capítulo e caixa de tese."
          },
          {
              "number": 2,
              "authorOrSchool": "Antifascismo, mulheres e Igreja",
              "synthesisText": "Síntese atribuída: oposição, exílio e resistência existiram do Aventino aos partigiani; as mulheres foram mobilizadas e controladas pelo regime e também resistiram; a Igreja negociou, cooperou e conflitou, com juízo diferenciado para Pio XI e Pio XII.",
              "supportingReference": "Ver referências consolidadas do capítulo."
          },
          {
              "number": 3,
              "authorOrSchool": "Vítimas e números",
              "synthesisText": "Síntese atribuída: vítimas do esquadrismo, da repressão, das guerras coloniais na Líbia e na Etiópia e das deportações devem ser apresentadas em faixa, com método, período e território, e o debate permanece aberto.",
              "supportingReference": "Ver referências consolidadas do capítulo."
          }
      ],
      "methodologicalNote": "Citações literais só com página conferida; sem página, síntese atribuída rotulada. Números disputados com faixa, método, período e território. Links verificados ficam em verifiedLinksDatabase (tópico 107).",
      "consolidatedReferences": [
          "AHMIDA, Ali Abdullatif. *Forgotten Voices: Power and Agency in Colonial and Postcolonial Libya*. New York: Routledge, 2005.",
          "AQUARONE, Alberto. *L'organizzazione dello Stato totalitario*. Torino: Einaudi, 1965.",
          "ARENDT, Hannah. *The Origins of Totalitarianism*. New York: Harcourt, Brace and Company, 1951.",
          "BATTAGLIA, Roberto. *Storia della Resistenza italiana*. Torino: Einaudi, 1964.",
          "BATTINI, Michele. *Peccati di memoria: la mancata Norimberga italiana*. Roma-Bari: Laterza, 2003.",
          "BEN-GHIAT, Ruth. *Fascist Modernities: Italy, 1922-1945*. Berkeley: University of California Press, 2001.",
          "BEREZIN, Mabel. *Making the Fascist Self: The Political Culture of Interwar Italy*. Ithaca: Cornell University Press, 1997.",
          "BERTONHA, João Fábio. *O fascismo e os imigrantes italianos no Brasil*. Porto Alegre: EDIPUCRS, 2001.",
          "BOBBIO, Norberto. *Italia civile: ritratti e testimonianze*. Firenze: Passigli, 1986.",
          "BOSWORTH, Richard J. B. *Mussolini's Italy: Life Under the Dictatorship, 1915-1945*. London: Penguin, 2006.",
          "BOSWORTH, R. J. B. Italy and the Wider World, 1860–1960. London: Routledge, 1996.",
          "BOSWORTH, R. J. B. *Mussolini's Italy: life under the dictatorship, 1915-1945*. London: Allen Lane, 2005.",
          "BOSWORTH, R. J. B. Mussolini's Italy: Life Under the Fascist Dictatorship, 1915–1945. London: Allen Lane, 2005.",
          "BRAVO, Anna; BRUZZONE, Anna Maria. *In guerra senza armi: storie di donne, 1940-1945*. Roma-Bari: Laterza, 1995.",
          "BURRIN, Philippe. *La dérive fasciste: Doriot, Déat, Bergery, 1933-1945*. Paris: Seuil, 1986.",
          "CALIL, Gilberto Grassi. *O integralismo no pós-guerra: a formação do PRP (1945-1950)*. Porto Alegre: EDIPUCRS, 2005.",
          "CAMPBELL, Ian. *The Addis Ababa Massacre: Italy's National Shame*. London: Hurst, 2017.",
          "CANALI, Mauro. *Le spie del regime*. Bologna: Il Mulino, 2004.",
          "CANOSA, Romano. *Storia dell'epurazione in Italia: le sanzioni contro il fascismo, 1943-1948*. Milano: Baldini & Castoldi, 1999.",
          "CAPOGRECO, Carlo Spartaco. *I campi del duce: l'internamento civile nell'Italia fascista (1940-1943)*. Torino: Einaudi, 2004.",
          "CENTO BULL, Anna. *Italian Neofascism: The Strategy of Tension and the Politics of Nonreconciliation*. New York: Berghahn, 2007.",
          "CHIARINI, Roberto. *Destra italiana: dall'Unità d'Italia a Alleanza Nazionale*. Venezia: Marsilio, 1995.",
          "COLLOTTI, Enzo. *Fascismo, fascismi*. Firenze: Sansoni, 2000.",
          "CORNER, Paul. *The Fascist Party and popular opinion in Mussolini's Italy*. Oxford: Oxford University Press, 2002.",
          "COSTA PINTO, António; KALLIS, Aristotle (org.). *Rethinking Fascism and Dictatorship in Europe*. Basingstoke: Palgrave Macmillan, 2014.",
          "CROCE, Benedetto. Manifesto degli intellettuali antifascisti. *Il Mondo*, Roma, 1 maio 1925.",
          "DAL PONT, Adriano; CAROLINI, Simonetta. *L'Italia dissidente e antifascista: le ordinanze, le sentenze istruttorie e le sentenze in Camera di consiglio emesse dal Tribunale speciale fascista contro gli imputati di antifascismo e di antinazismo*. Milano: La Pietra, 1983.",
          "DE FELICE, Renzo. Interpretations of Fascism. Cambridge, MA: Harvard University Press, 1977.",
          "DE FELICE, Renzo. *Intervista sul fascismo*. Roma-Bari: Laterza, 1975.",
          "DE FELICE, Renzo. *Mussolini il duce*. v. 1: Gli anni del consenso, 1929-1936. Torino: Einaudi, 1975.",
          "DE FELICE, Renzo. *Mussolini il duce*. v. 2: Lo Stato totalitario, 1936-1940. Torino: Einaudi, 1981.",
          "DE FELICE, Renzo. Mussolini il fascista: La conquista del potere, 1921–1925. Torino: Einaudi, 1966.",
          "DE FELICE, Renzo. Mussolini il fascista: L'organizzazione dello Stato fascista, 1925–1929. Torino: Einaudi, 1968.",
          "DE FELICE, Renzo. *Mussolini il fascista*. v. 1: La conquista del potere, 1921-1925. Torino: Einaudi, 1966.",
          "DE FELICE, Renzo. Mussolini il rivoluzionario, 1883–1920. Torino: Einaudi, 1965.",
          "DE FELICE, Renzo. *Storia degli ebrei italiani sotto il fascismo*. Torino: Einaudi, 1961.",
          "DE GRAND, Alexander. “Mussolini's Follies: Fascism in Its Imperial and Racist Phase, 1935–1940.” Contemporary European History, v. 13, n. 2, 2004.",
          "DE GRAZIA, Victoria. *How fascism ruled women: Italy, 1922-1945*. Berkeley: University of California Press, 1992.",
          "DEL BOCA, Angelo. Gli italiani in Africa Orientale. Roma-Bari: Laterza, 1976–1984.",
          "DEL BOCA, Angelo. *Gli italiani in Africa Orientale*. Roma-Bari: Laterza, 1979.",
          "DEL BOCA, Angelo. *Gli italiani in Libia*. Roma-Bari: Laterza, 1988.",
          "DEL BOCA, Angelo. *I gas di Mussolini: il fascismo e la guerra d'Etiopia*. Roma: Editori Riuniti, 1996.",
          "DEL BOCA, Angelo. *Italiani, brava gente? Un mito duro a morire*. Vicenza: Neri Pozza, 2005.",
          "DE LUNA, Giovanni. *La Repubblica del dolore: le memorie di un'Italia divisa*. Milano: Feltrinelli, 2011.",
          "DOGLIANI, Patrizia. *Il fascismo degli italiani: una storia sociale*. Torino: UTET, 2008.",
          "DUTRA, Eliana Regina de Freitas. *O ardil totalitário: imaginário político no Brasil dos anos 30*. Belo Horizonte: Editora UFMG, 1999.",
          "EATWELL, Roger. *Fascism: A History*. London: Chatto & Windus, 1995.",
          "EBNER, Michael H. Ordinary Violence in Mussolini's Italy. Cambridge: Cambridge University Press, 2011.",
          "FABBRI, Fabio. *Le origini della guerra civile: l'Italia dalla Grande Guerra al fascismo, 1918-1921*. Torino: UTET, 2009.",
          "FASCI ITALIANI DI COMBATTIMENTO. Programma di San Sepolcro. 1919.",
          "FATTORINI, Emma. *Pio XI, Hitler e Mussolini: la solitudine di un papa*. Torino: Einaudi, 2007.",
          "FERRARESI, Franco. *Threats to Democracy: The Radical Right in Italy After the War*. Princeton: Princeton University Press, 1996.",
          "FINCHELSTEIN, Federico. *Transatlantic Fascism: Ideology, Violence, and the Sacred in Argentina and Italy, 1919-1945*. Durham: Duke University Press, 2010.",
          "FIORI, Giuseppe. *Vita di Antonio Gramsci*. Bari: Laterza, 1966.",
          "FOCARDI, Filippo. *Il cattivo tedesco e il bravo italiano: la rimozione delle colpe della seconda guerra mondiale*. Roma-Bari: Laterza, 2013.",
          "FOOT, John. Milan Since the Miracle: City, Culture and Identity. Oxford: Berg, 2001.",
          "FOOT, John. “The March on Rome Revisited: Silences, Historians and the Power of the Counter-factual.” Modern Italy, v. 28, n. 2, 2023.",
          "FRANZINELLI, Mimmo. *L'amnistia Togliatti: 22 giugno 1946: colpo di spugna sui crimini fascisti*. Milano: Mondadori, 2006.",
          "FRANZINELLI, Mimmo. Squadristi: Protagonisti e tecniche della violenza fascista, 1919–1922. Milano: Mondadori, 2003.",
          "FRIEDRICH, Carl J.; BRZEZINSKI, Zbigniew K. *Totalitarian Dictatorship and Autocracy*. Cambridge: Harvard University Press, 1956.",
          "GAGLIANI, Dianella. *Brigate nere: Mussolini e la militarizzazione del Partito fascista repubblicano*. Torino: Bollati Boringhieri, 2002.",
          "GENTILE, Emilio. Fascismo: Storia e interpretazione. Roma-Bari: Laterza, 2002.",
          "GENTILE, Emilio. *La Grande Italia: il mito della nazione nel XX secolo*. Roma-Bari: Laterza, 2008.",
          "GENTILE, Emilio. *Storia del partito fascista, 1919-1922: movimento e milizia*. Roma-Bari: Laterza, 1989.",
          "GENTILE, Emilio. The Sacralization of Politics in Fascist Italy. Cambridge, MA: Harvard University Press, 1996.",
          "GENTILE, Emilio. The Struggle for Modernity: Nationalism, Futurism, and Fascism. Westport: Praeger, 2003.",
          "GENTILE, Giovanni. Manifesto degli intellettuali fascisti. *Il Popolo d'Italia*, Milano, 21 abr. 1925.",
          "GINSBORG, Paul. *A history of contemporary Italy: society and politics, 1943-1988*. London: Penguin, 1990.",
          "GOBETTI, Piero. *La rivoluzione liberale: saggio sulla lotta politica in Italia*. Bologna: Cappelli, 1924.",
          "GRAMSCI, Antonio. *Quaderni del carcere*. Edizione critica a cura di Valentino Gerratana. Torino: Einaudi, 1975.",
          "GRIFFIN, Roger. The Nature of Fascism. London: Routledge, 1991.",
          "HORN, David G. *Social bodies: science, reproduction, and Italian modernity*. Princeton: Princeton University Press, 1994.",
          "IGNAZI, Piero. *Il polo escluso: profilo storico del Movimento Sociale Italiano*. Bologna: Il Mulino, 1989.",
          "IPSEN, Carl. *Dictating demography: the problem of population in Fascist Italy*. Cambridge: Cambridge University Press, 1996.",
          "ISTITUTO NAZIONALE FERRUCCIO PARRI; ANPI. *Atlante delle stragi naziste e fasciste in Italia, 1943-1945*. Roma: Istituto Nazionale Ferruccio Parri; ANPI, 2016.",
          "ITALIA. Carta del Lavoro. 1927.",
          "ITALIA. Patti Lateranensi. 1929.",
          "ITALIA. Regio Decreto-Legge 17 novembre 1938, n. 1728. Provvedimenti per la difesa della razza italiana.",
          "ITÁLIA. *Carta del Lavoro*. Roma: Governo Italiano, 1927.",
          "ITÁLIA. *Constituição da República Italiana*. Roma: Assembleia Constituinte, 1948.",
          "ITÁLIA. *Decreto legislativo presidencial de 22 de junho de 1946: anistia para crimes políticos e de colaboracionismo*. Roma: Governo Italiano, 1946.",
          "ITÁLIA. *Leis de defesa da raça: decretos-leis de 1938 sobre escola, casamentos mistos, propriedade e cidadania de judeus*. Roma: Governo Italiano, 1938.",
          "ITÁLIA; SANTA SÉ. *Pactos de Latrão*. Roma: Governo Italiano; Santa Sé, 1929.",
          "KALLIS, Aristotle A. *Genocide and Fascism: The Eliminationist Drive in Fascist Europe*. New York: Routledge, 2009.",
          "KERSHAW, Ian. *The Nazi Dictatorship: Problems and Perspectives of Interpretation*. London: Edward Arnold, 1993.",
          "KERTZER, David I. *The Pope and Mussolini: the secret history of Pius XI and the rise of fascism in Europe*. New York: Random House, 2014.",
          "KERTZER, David I. *The Pope at war: the secret history of Pius XII, Mussolini, and Hitler*. New York: Random House, 2022.",
          "LABANCA, Nicola. Oltremare: Storia dell'espansione coloniale italiana. Bologna: Il Mulino, 2002.",
          "LINZ, Juan J. *Totalitarian and Authoritarian Regimes*. Boulder: Lynne Rienner, 2000.",
          "LUPO, Salvatore. *Il fascismo: la politica in un regime totalitario*. Roma: Donzelli, 2000.",
          "LUZZATTO, Sergio. *La crisi dell'antifascismo*. Torino: Einaudi, 2004.",
          "LYTTELTON, Adrian (org.). Liberal and Fascist Italy: 1900–1945. Oxford: Oxford University Press, 2002.",
          "LYTTELTON, Adrian. *The seizure of power: fascism in Italy, 1919-1929*. London: Weidenfeld and Nicolson, 1973.",
          "LYTTELTON, Adrian. The Seizure of Power: Fascism in Italy, 1919–1929. London: Weidenfeld & Nicolson, 1973.",
          "MACK SMITH, Denis. Mussolini. London: Weidenfeld & Nicolson, 1981.",
          "MAMMONE, Andrea. *Transnational Neofascism in France and Italy*. Cambridge: Cambridge University Press, 2015.",
          "MANIFESTO DA RAÇA. *Manifesto degli scienziati razzisti*. Roma: Governo Italiano, 1938.",
          "MANN, Michael. *Fascists*. Cambridge: Cambridge University Press, 2004.",
          "MATTEOTTI, Giacomo. *Discurso à Câmara dos Deputados sobre as eleições de 1924*. Roma: Câmara dos Deputados, 1924.",
          "MELDINI, Piero. *Sposa e madre esemplare: ideologia e politica della donna e della famiglia durante il fascismo*. Firenze: Guaraldi, 1975.",
          "MILLAN, Matteo. *Squadrismo e squadristi nella dittatura fascista*. Roma: Viella, 2014.",
          "MILLAN, Matteo. The Armed Forces and the Development of Fascist Paramilitarism in Italy. London: Routledge, 2014.",
          "MILZA, Pierre. *Fascisme français: passé et présent*. Paris: Flammarion, 1987.",
          "MOCKLER, Anthony. *Haile Selassie's War: The Italian-Ethiopian Campaign, 1935-1941*. Oxford: Oxford University Press, 1984.",
          "MORGAN, Philip. Italian Fascism, 1915–1945. 2. ed. Basingstoke: Palgrave Macmillan, 2004.",
          "MOSSE, George L. *The Crisis of German Ideology: Intellectual Origins of the Third Reich*. New York: Grosset & Dunlap, 1964.",
          "MOSSE, George L. *The Nationalization of the Masses: Political Symbolism and Mass Movements in Germany from the Napoleonic Wars Through the Third Reich*. New York: Howard Fertig, 1975.",
          "MUDDE, Cas. *Populist Radical Right Parties in Europe*. Cambridge: Cambridge University Press, 2007.",
          "MUSSOLINI, Benito. *Discurso à Câmara dos Deputados de 3 de janeiro de 1925*. Roma: Câmara dos Deputados, 1925.",
          "MUSSOLINI, Benito. *Discurso de declaração de guerra de 10 de junho de 1940*. Roma: Governo Italiano, 1940.",
          "MUSSOLINI, Benito. Il Popolo d'Italia. Periódico fundado em 1914.",
          "MUSSOLINI, Benito. La dottrina del fascismo. 1932.",
          "OLIVA, Gianni. *I vinti e i liberati: 8 settembre 1943-25 aprile 1945*. Milano: Mondadori, 2003.",
          "OLIVA, Gianni. *La resa dei conti: aprile-maggio 1945: foibe, piazzale Loreto e giustizia partigiana*. Milano: Mondadori, 1999.",
          "PANSA, Giampaolo. *Il sangue dei vinti: quello che accadde in Italia dopo il 25 aprile*. Milano: Sperling & Kupfer, 2003.",
          "PAVONE, Claudio. *Una guerra civile: saggio storico sulla moralità nella Resistenza*. Torino: Bollati Boringhieri, 1991.",
          "PAXTON, Robert O. The Anatomy of Fascism. New York: Alfred A. Knopf, 2004.",
          "PAXTON, Robert O. *The anatomy of fascism*. New York: Knopf, 2004.",
          "PAYNE, Stanley G. A History of Fascism, 1914–1945. Madison: University of Wisconsin Press, 1995.",
          "PELI, Santo. *La Resistenza in Italia: storia e critica*. Torino: Einaudi, 2004.",
          "PICCIOTTO, Liliana. *Il libro della memoria: gli ebrei deportati dall'Italia (1943-1945)*. Milano: Mursia, 2002.",
          "PIO XI. *Casti connubii*: lettera enciclica sul matrimonio cristiano. Città del Vaticano: Libreria Editrice Vaticana, 1930.",
          "PIO XI. *Divini Redemptoris*: lettera enciclica sul comunismo ateo. Città del Vaticano: Libreria Editrice Vaticana, 1937.",
          "PIO XI. *Mit brennender Sorge*: lettera enciclica sulla situazione della Chiesa cattolica nel Reich germanico. Città del Vaticano: Libreria Editrice Vaticana, 1937.",
          "PIO XI. *Non abbiamo bisogno*: lettera enciclica sull'Azione Cattolica italiana. Città del Vaticano: Libreria Editrice Vaticana, 1931.",
          "PIO XI. *Non abbiamo bisogno*. Roma: Santa Sé, 1931.",
          "POESIO, Camilla. *Il confino fascista: l'arma silenziosa del regime*. Roma-Bari: Laterza, 2011.",
          "POLLARD, John F. The Fascist Experience in Italy. London: Routledge, 1998.",
          "POLLARD, John F. *The papacy in the age of totalitarianism, 1914-1958*. Oxford: Oxford University Press, 2008.",
          "POLLARD, John F. The Vatican and Italian Fascism, 1929–32: A Study in Conflict. Cambridge: Cambridge University Press, 1985.",
          "PORTELLI, Alessandro. *L'ordine è già stato eseguito: Roma, le Fosse Ardeatine, la memoria*. Roma: Donzelli, 1999.",
          "PRESTON, Paul. *Franco: A Biography*. London: HarperCollins, 1993.",
          "REICHARDT, Sven. *Faschistische Kampfbünde: Gewalt und Gemeinschaft im italienischen Squadrismus und in der deutschen SA*. Köln: Böhlau, 2002.",
          "RÉMOND, René. *Les droites en France*. Paris: Aubier, 1982.",
          "ROCHAT, Giorgio. *Le guerre italiane, 1935-1943: dall'impero d'Etiopia alla disfatta*. Torino: Einaudi, 2005.",
          "ROSSELLI, Carlo. *Socialismo liberale*. Paris: Éditions de la Librairie Valois, 1930.",
          "SARACENO, Chiara. *Mutamenti della famiglia e politiche sociali in Italia*. Bologna: Il Mulino, 2003.",
          "SARFATTI, Michele. *Gli ebrei nell'Italia fascista: vicende, identità, persecuzione*. Torino: Einaudi, 2000.",
          "SBACCHI, Alberto. *Ethiopia Under Mussolini: Fascism and the Colonial Experience*. London: Zed Books, 1985.",
          "SCHWARZ, Guri. *Ritrovare se stessi: gli ebrei nell'Italia postfascista*. Roma-Bari: Laterza, 2004.",
          "SPRIANO, Paolo. *Storia del Partito comunista italiano*. v. 2: Gli anni della clandestinità. Torino: Einaudi, 1969.",
          "STERNHELL, Zeev. *Ni droite ni gauche: l'idéologie fasciste en France*. Paris: Seuil, 1983.",
          "STERNHELL, Zeev; SZNAJDER, Mario; ASHERI, Maia. *Naissance de l'idéologie fasciste*. Paris: Fayard, 1989.",
          "STERNHELL, Zeev; SZNAJDER, Mario; ASHERI, Maia. The Birth of Fascist Ideology: From Cultural Rebellion to Political Revolution. Princeton: Princeton University Press, 1994.",
          "STONE, Marla. *The Patron State: Culture and Politics in Fascist Italy*. Princeton: Princeton University Press, 1998.",
          "TASCA, Angelo. *Naissance du fascisme: l'Italie de l'armistice à la Marche sur Rome*. Paris: Gallimard, 1938.",
          "TRANFAGLIA, Nicola. *Carlo Rosselli dall'interventismo a Giustizia e Libertà*. Bari: Laterza, 1968.",
          "TRANFAGLIA, Nicola. *Un passato scomodo: fascismo e postfascismo*. Roma-Bari: Laterza, 1996.",
          "TRANFAGLIA, Nicola. *Un passato scomodo: fascismo e postfascismo*. Roma-Bari: Laterza, 1995.",
          "TRAVERSO, Enzo. *Il totalitarismo: storia di un dibattito*. Milano: Bruno Mondadori, 2001.",
          "TRINDADE, Hélgio. *Integralismo: o fascismo brasileiro na década de 30*. São Paulo: Difel, 1979.",
          "VENTRESCA, Robert A. *Soldier of Christ: the life of Pope Pius XII*. Cambridge, MA: Harvard University Press, 2013.",
          "WILLSON, Perry. *Peasant women and politics in Fascist Italy: the Massaie Rurali*. London: Routledge, 2002.",
          "WILLSON, Perry. *Women in twentieth-century Italy*. Basingstoke: Palgrave Macmillan, 2010.",
          "WINOCK, Michel. *Nationalisme, antisémitisme et fascisme en France*. Paris: Seuil, 1990.",
          "WOLF, Hubert. *Pope and devil: the Vatican's archives and the Third Reich*. Cambridge, MA: Harvard University Press, 2010.",
          "WOLLER, Hans. *I conti con il fascismo: l'epurazione in Italia, 1943-1948*. Bologna: Il Mulino, 1996.",
          "ZUCCOTTI, Susan. *The Italians and the Holocaust: Persecution, Rescue, and Survival*. New York: Basic Books, 1987."
      ],
      "consensosAcademicos": "Consenso: o fascismo foi regime totalitário pioneiro, com religião política e adesão de massas, nem mero fantoche do grande capital nem parêntese irracional.",
      "controversiasELimitacoesDasFontes": "Debates: consenso versus coerção, totalitarismo e seus limites, números das vítimas coloniais, Pio XII e o Holocausto, memória dividida e neofascismo."
  },
  108: {
      "title": "CITAÇÕES E DOCUMENTOS — Nazismo Alemão: Racialismo Biológico, Antissemitismo e a Ditadura Totalitária de Hitler (1920–1945)",
      "citations": [
          {
              "number": 1,
              "author": "Mein Kampf (1925–1926)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Escrito entre 1924 e 1926, em grande parte durante a prisão de Hitler em Landsberg após o Putsch de novembro de 1923, Mein Kampf é o texto programático central do nacional-socialismo: autobiografia estilizada, história inicial da NSDAP e programa político, no qual antissemitismo, anticomunismo, Führerprinzip e Lebensraum aparecem articulados como visão de mundo. A edição crítica do Institut für Zeitgeschichte, dirigida por Christian Hartmann e publicada em janeiro de 2016, logo após a expiração dos direitos autorais, desconstrói o texto com mais de 3.500 anotações e compara suas teses com a pr",
              "source": "Mein Kampf (1925–1926)",
              "analise": "Escrito entre 1924 e 1926, em grande parte durante a prisão de Hitler em Landsberg após o Putsch de novembro de 1923, Mein Kampf é o texto programático central do nacional-socialismo: autobiografia estilizada, história inicial da NSDAP e programa político, no qual antissemitismo, anticomunismo, Führerprinzip e Lebensraum aparecem articulados como visão de mundo. A edição crítica do Institut für Zeitgeschichte, dirigida por Christian Hartmann e publicada em janeiro de 2016, logo após a expiração dos direitos autorais, desconstrói o texto com mais de 3.500 anotações e compara suas teses com a prática do regime após 1933, razão pela qual deve ser a referência de citação, e não as edições propagandísticas ou as versões apócrifas da internet (HARTMANN et al., 2016). Como advertiu Eberhard Jäckel, citado pelo próprio IfZ, raramente um governante escreveu antes de chegar ao poder, com tanta precisão, o que faria depois; mas a historiografia também alerta que o livro não é um plano operacional detalhado do Holocausto, e sim a matriz ideológica que tornou pensáveis a exclusão, a guerra de conquista e o extermínio (KERSHAW, 2010). Link correspondente: item 40, Mein Kampf. A Critical Edition — IfZ."
          },
          {
              "number": 2,
              "author": "Declaração Teológica de Barmen (1934)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Adotada pelo Sínodo Confessante de Barmen, em maio de 1934, com redação principal de Karl Barth e Hans Asmussen, a declaração rejeitou as pretensões dos Cristãos Alemães de “arianizar” a Igreja, expulsar cristãos de origem judaica do ministério e adotar o Führerprinzip no governo eclesiástico. Suas seis teses confessam Jesus Cristo como única Palavra de Deus e negam que eventos, poderes ou figuras históricas possam ser fonte de revelação, bem como que o Estado possa tornar-se a ordem total da vida humana. É documento primário da resistência teológica protestante, mas também de seus limites: de",
              "source": "Declaração Teológica de Barmen (1934)",
              "analise": "Adotada pelo Sínodo Confessante de Barmen, em maio de 1934, com redação principal de Karl Barth e Hans Asmussen, a declaração rejeitou as pretensões dos Cristãos Alemães de “arianizar” a Igreja, expulsar cristãos de origem judaica do ministério e adotar o Führerprinzip no governo eclesiástico. Suas seis teses confessam Jesus Cristo como única Palavra de Deus e negam que eventos, poderes ou figuras históricas possam ser fonte de revelação, bem como que o Estado possa tornar-se a ordem total da vida humana. É documento primário da resistência teológica protestante, mas também de seus limites: defendia a autonomia e a confissão da Igreja, sem condenar frontalmente a perseguição aos judeus enquanto judeus, silêncio amplamente discutido pela historiografia (EVANS, 2011). Link correspondente: item 39, The Barmen Declaration — MIT (reprodução adaptada de Robert McAfee Brown)."
          },
          {
              "number": 3,
              "author": "Leis de Nuremberg (1935)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Promulgadas em 15 de setembro de 1935, durante o congresso da NSDAP em Nuremberg, a Lei de Cidadania do Reich e a Lei para a Proteção do Sangue e da Honra Alemães retiraram dos judeus a cidadania plena, reduzindo-os a “súditos do Estado”, e proibiram casamento e relações sexuais entre judeus e pessoas de “sangue alemão ou afim”. A definição de quem era judeu foi deslocada da religião para a ascendência, formalizada nos decretos complementares pela contagem de avós “racialmente judeus”. As leis coroaram a segregação jurídica iniciada em 1933 e serviram, anos depois, de base normativa invocada n",
              "source": "Leis de Nuremberg (1935)",
              "analise": "Promulgadas em 15 de setembro de 1935, durante o congresso da NSDAP em Nuremberg, a Lei de Cidadania do Reich e a Lei para a Proteção do Sangue e da Honra Alemães retiraram dos judeus a cidadania plena, reduzindo-os a “súditos do Estado”, e proibiram casamento e relações sexuais entre judeus e pessoas de “sangue alemão ou afim”. A definição de quem era judeu foi deslocada da religião para a ascendência, formalizada nos decretos complementares pela contagem de avós “racialmente judeus”. As leis coroaram a segregação jurídica iniciada em 1933 e serviram, anos depois, de base normativa invocada no próprio Protocolo de Wannsee para delimitar as vítimas da “Solução Final” (HILBERG, 2016). Link correspondente: item 1, Nuremberg Laws — USHMM (tradução integral das duas leis)."
          },
          {
              "number": 4,
              "author": "Legislação antissemita do Reich, dos Länder e dos municípios (1933–1939)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Mais do que um ato único, a exclusão dos judeus alemães foi obra cumulativa de centenas de leis, decretos, diretrizes e regulamentos — mais de 400 apenas até 1939, segundo o USHMM, e cerca de 2.000 no cômputo mais amplo do Deutsches Historisches Museum — emitidos pelo Reich, pelos estados e por municípios, muitas vezes por iniciativa própria de autoridades locais. A sequência vai do “parágrafo ariano” da Lei do Funcionalismo, de 7 de abril de 1933, às cotas escolares, à expulsão das profissões médicas e jurídicas, ao registro e confisco de bens, aos nomes compulsórios “Israel” e “Sara”, ao pas",
              "source": "Legislação antissemita do Reich, dos Länder e dos municípios (1933–1939)",
              "analise": "Mais do que um ato único, a exclusão dos judeus alemães foi obra cumulativa de centenas de leis, decretos, diretrizes e regulamentos — mais de 400 apenas até 1939, segundo o USHMM, e cerca de 2.000 no cômputo mais amplo do Deutsches Historisches Museum — emitidos pelo Reich, pelos estados e por municípios, muitas vezes por iniciativa própria de autoridades locais. A sequência vai do “parágrafo ariano” da Lei do Funcionalismo, de 7 de abril de 1933, às cotas escolares, à expulsão das profissões médicas e jurídicas, ao registro e confisco de bens, aos nomes compulsórios “Israel” e “Sara”, ao passaporte com “J” e, após a Kristallnacht, ao fechamento das empresas judaicas e à expulsão das escolas públicas. O conjunto documenta a burocratização da perseguição e a participação capilar do Estado e da sociedade na “arianização” (FRIEDLÄNDER, 2012). Links correspondentes: item 13, Antisemitic Legislation 1933–1939 — USHMM; item 3, Anti-Jewish Legislation in Prewar Germany — USHMM; item 28, Ausgrenzung und Verfolgung der jüdischen Bevölkerung — DHM/LeMO."
          },
          {
              "number": 5,
              "author": "Encíclica Mit brennender Sorge (1937)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Datada de 14 de março de 1937 e lida nas igrejas católicas alemãs no Domingo de Ramos, 21 de março, a encíclica de Pio XI denunciou a violação sistemática da Concordata de 1933 pelo regime, a campanha contra as escolas confessionais e a hostilidade contra Cristo e a Igreja. Seu núcleo teológico-político condena quem “exalta raça, ou povo, ou Estado” e diviniza esses valores em nível idolátrico, bem como a ideia de um “Deus nacional” confinado às fronteiras de um povo ou raça, defendendo ainda o Antigo Testamento contra a pretensão de bani-lo da Igreja e da escola. É o protesto público mais sol",
              "source": "Encíclica Mit brennender Sorge (1937)",
              "analise": "Datada de 14 de março de 1937 e lida nas igrejas católicas alemãs no Domingo de Ramos, 21 de março, a encíclica de Pio XI denunciou a violação sistemática da Concordata de 1933 pelo regime, a campanha contra as escolas confessionais e a hostilidade contra Cristo e a Igreja. Seu núcleo teológico-político condena quem “exalta raça, ou povo, ou Estado” e diviniza esses valores em nível idolátrico, bem como a ideia de um “Deus nacional” confinado às fronteiras de um povo ou raça, defendendo ainda o Antigo Testamento contra a pretensão de bani-lo da Igreja e da escola. É o protesto público mais solene do Vaticano contra o nazismo antes da guerra, embora formulado sobretudo em defesa dos direitos da Igreja e sem nomear Hitler ou condenar expressamente o antissemitismo como tal (EVANS, 2011). Link correspondente: item 38, Mit Brennender Sorge — Santa Sé/Vaticano."
          },
          {
              "number": 6,
              "author": "Diário de Alfred Jodl (1937–1939)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Os excertos do diário manuscrito do general Alfred Jodl, chefe do Estado-Maior de Operações da Wehrmacht, apresentados em Nuremberg como documento 1780-PS, registram por dentro a preparação militar e diplomática da expansão: Anschluss da Áustria, Caso Verde contra a Tchecoslováquia, crise dos Sudetos e Munique. Por serem anotações contemporâneas de um alto oficial, e não memórias posteriores, têm valor probatório especial sobre a intenção agressiva da liderança alemã e a cumplicidade do comando militar, desmentindo a tese pós-guerra de uma Wehrmacht alheia aos planos de Hitler. A limitação é a",
              "source": "Diário de Alfred Jodl (1937–1939)",
              "analise": "Os excertos do diário manuscrito do general Alfred Jodl, chefe do Estado-Maior de Operações da Wehrmacht, apresentados em Nuremberg como documento 1780-PS, registram por dentro a preparação militar e diplomática da expansão: Anschluss da Áustria, Caso Verde contra a Tchecoslováquia, crise dos Sudetos e Munique. Por serem anotações contemporâneas de um alto oficial, e não memórias posteriores, têm valor probatório especial sobre a intenção agressiva da liderança alemã e a cumplicidade do comando militar, desmentindo a tese pós-guerra de uma Wehrmacht alheia aos planos de Hitler. A limitação é a seleção: o que se lê em Avalon são excertos traduzidos escolhidos pela acusação (EVANS, 2011). Link correspondente: item 27, Document No. 1780-PS — Avalon Project/Yale."
          },
          {
              "number": 7,
              "author": "Acordo de Munique (1938)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Assinado na madrugada de 29 para 30 de setembro de 1938 por Alemanha, Reino Unido, França e Itália, sem participação da Tchecoslováquia, o acordo determinou a cessão dos Sudetos ao Reich em nome do apaziguamento. O texto primário mostra a linguagem jurídica da transferência territorial e das garantias prometidas ao Estado tchecoslovaco remanescente, garantias que Hitler violaria em março de 1939 ao ocupar Praga e criar o Protetorado da Boêmia e Morávia. Munique é documento-chave tanto da política de appeasement quanto da estratégia hitleriana de expansão por etapas, combinando ameaça de guerra",
              "source": "Acordo de Munique (1938)",
              "analise": "Assinado na madrugada de 29 para 30 de setembro de 1938 por Alemanha, Reino Unido, França e Itália, sem participação da Tchecoslováquia, o acordo determinou a cessão dos Sudetos ao Reich em nome do apaziguamento. O texto primário mostra a linguagem jurídica da transferência territorial e das garantias prometidas ao Estado tchecoslovaco remanescente, garantias que Hitler violaria em março de 1939 ao ocupar Praga e criar o Protetorado da Boêmia e Morávia. Munique é documento-chave tanto da política de appeasement quanto da estratégia hitleriana de expansão por etapas, combinando ameaça de guerra, propaganda sobre os alemães étnicos e divisão das democracias ocidentais (KERSHAW, 2010). Link correspondente: item 26, Munich Pact, September 29, 1938 — Avalon Project/Yale."
          },
          {
              "number": 8,
              "author": "Pacto Germano-Soviético de Não Agressão (1939)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Assinado em Moscou em 23 de agosto de 1939 por Ribbentrop e Molotov, o pacto público comprometia Alemanha e URSS a não se agredirem e a não apoiarem terceiros agressores, com vigência de dez anos. Para Hitler, neutralizava o risco de guerra em duas frentes e liberava o ataque à Polônia; para Stálin, adiava o confronto com a Alemanha e abria caminho a ganhos territoriais. O texto público, porém, só se compreende junto ao protocolo secreto que o acompanhava, revelado no pós-guerra e negado pela URSS até 1989. A leitura conjunta dos dois documentos é indispensável para não reproduzir nem a versão",
              "source": "Pacto Germano-Soviético de Não Agressão (1939)",
              "analise": "Assinado em Moscou em 23 de agosto de 1939 por Ribbentrop e Molotov, o pacto público comprometia Alemanha e URSS a não se agredirem e a não apoiarem terceiros agressores, com vigência de dez anos. Para Hitler, neutralizava o risco de guerra em duas frentes e liberava o ataque à Polônia; para Stálin, adiava o confronto com a Alemanha e abria caminho a ganhos territoriais. O texto público, porém, só se compreende junto ao protocolo secreto que o acompanhava, revelado no pós-guerra e negado pela URSS até 1989. A leitura conjunta dos dois documentos é indispensável para não reproduzir nem a versão nazista nem a versão soviética oficial do acordo (EVANS, 2011). Link correspondente: item 23, Treaty of Nonaggression Between Germany and the USSR — Avalon Project/Yale."
          },
          {
              "number": 9,
              "author": "Protocolo Secreto Adicional ao Pacto Germano-Soviético (1939)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): O protocolo secreto de 23 de agosto de 1939 delimitou esferas de influência no Leste europeu: Finlândia, Estônia e Letônia para a URSS; Lituânia inicialmente para a Alemanha; partilha da Polônia aproximadamente pela linha Narew–Vístula–San; e desinteresse alemão pela Bessarábia. É a prova documental da cumplicidade inicial dos dois regimes na destruição da Polônia e na anexação dos Estados bálticos, e de que a guerra iniciada em 1.º de setembro de 1939 nasceu de um acordo de partilha, não apenas de uma agressão unilateral. Sua autenticidade, confirmada pela cópia alemã capturada e, décadas dep",
              "source": "Protocolo Secreto Adicional ao Pacto Germano-Soviético (1939)",
              "analise": "O protocolo secreto de 23 de agosto de 1939 delimitou esferas de influência no Leste europeu: Finlândia, Estônia e Letônia para a URSS; Lituânia inicialmente para a Alemanha; partilha da Polônia aproximadamente pela linha Narew–Vístula–San; e desinteresse alemão pela Bessarábia. É a prova documental da cumplicidade inicial dos dois regimes na destruição da Polônia e na anexação dos Estados bálticos, e de que a guerra iniciada em 1.º de setembro de 1939 nasceu de um acordo de partilha, não apenas de uma agressão unilateral. Sua autenticidade, confirmada pela cópia alemã capturada e, décadas depois, pelo original soviético, encerrou uma das grandes disputas documentais da Guerra Fria (EVANS, 2011). Link correspondente: item 22, Secret Additional Protocol — Avalon Project/Yale."
          },
          {
              "number": 10,
              "author": "Cartaz semanal da NSDAP com a “profecia” de Hitler (1939/1941)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): O Wochenspruch der NSDAP de 7–13 de setembro de 1941 estampava, para exibição pública, a frase do discurso de Hitler de 30 de janeiro de 1939: se a “finança judaica internacional” provocasse nova guerra mundial, o resultado seria “a destruição da raça judaica na Europa”. O cartaz documenta como a ameaça de extermínio era repetida como propaganda oficial justamente quando começavam os assassinatos em massa no Leste e a deportação dos judeus do Reich, funcionando simultaneamente como intimidação, legitimação retrospectiva e sinal para os executores. A historiografia debate o estatuto da “profeci",
              "source": "Cartaz semanal da NSDAP com a “profecia” de Hitler (1939/1941)",
              "analise": "O Wochenspruch der NSDAP de 7–13 de setembro de 1941 estampava, para exibição pública, a frase do discurso de Hitler de 30 de janeiro de 1939: se a “finança judaica internacional” provocasse nova guerra mundial, o resultado seria “a destruição da raça judaica na Europa”. O cartaz documenta como a ameaça de extermínio era repetida como propaganda oficial justamente quando começavam os assassinatos em massa no Leste e a deportação dos judeus do Reich, funcionando simultaneamente como intimidação, legitimação retrospectiva e sinal para os executores. A historiografia debate o estatuto da “profecia” — programa, ameaça condicional ou fórmula de radicalização —, mas não sua centralidade na linguagem pública do regime (LONGERICH, 2010). Link correspondente: item 19, Wochenspruch der NSDAP — German Propaganda Archive/Calvin."
          },
          {
              "number": 11,
              "author": "Artigo de Joseph Goebbels, “Os judeus são culpados!” (1941)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Publicado em 16 de novembro de 1941, semanas após a imposição da estrela amarela e o início das deportações do Reich, o artigo de Goebbels apresenta a marcação e a expulsão dos judeus como medida de segurança de guerra e reativa a “profecia” de 1939, agora em vias de cumprimento. É fonte primária da propaganda que preparava a opinião pública alemã para o desaparecimento dos vizinhos judeus, culpando as vítimas pela guerra e pelo próprio destino. Lido ao lado dos diários de Goebbels e dos relatórios dos Einsatzgruppen, mostra a sincronia entre discurso público, conhecimento da liderança e assas",
              "source": "Artigo de Joseph Goebbels, “Os judeus são culpados!” (1941)",
              "analise": "Publicado em 16 de novembro de 1941, semanas após a imposição da estrela amarela e o início das deportações do Reich, o artigo de Goebbels apresenta a marcação e a expulsão dos judeus como medida de segurança de guerra e reativa a “profecia” de 1939, agora em vias de cumprimento. É fonte primária da propaganda que preparava a opinião pública alemã para o desaparecimento dos vizinhos judeus, culpando as vítimas pela guerra e pelo próprio destino. Lido ao lado dos diários de Goebbels e dos relatórios dos Einsatzgruppen, mostra a sincronia entre discurso público, conhecimento da liderança e assassinato em curso no Leste (LONGERICH, 2010). Link correspondente: item 17, Goebbels on the Jews (1941) — German Propaganda Archive/Calvin."
          },
          {
              "number": 12,
              "author": "Decreto Noite e Névoa (1941)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): As diretrizes secretas de 7 de dezembro de 1941, documento L-90 de Nuremberg, ordenaram que resistentes e opositores nos territórios ocupados do Oeste, quando não executados de imediato, fossem transferidos secretamente para a Alemanha, sem que familiares ou autoridades soubessem de seu destino, com pena de morte como princípio. O desaparecimento forçado era a própria punição, destinado a aterrorizar pela incerteza. O decreto documenta a juridicização do terror pela Wehrmacht e pela justiça militar, e seu nome, Nacht und Nebel, tornou-se categoria histórica e jurídica do crime de desaparecimen",
              "source": "Decreto Noite e Névoa (1941)",
              "analise": "As diretrizes secretas de 7 de dezembro de 1941, documento L-90 de Nuremberg, ordenaram que resistentes e opositores nos territórios ocupados do Oeste, quando não executados de imediato, fossem transferidos secretamente para a Alemanha, sem que familiares ou autoridades soubessem de seu destino, com pena de morte como princípio. O desaparecimento forçado era a própria punição, destinado a aterrorizar pela incerteza. O decreto documenta a juridicização do terror pela Wehrmacht e pela justiça militar, e seu nome, Nacht und Nebel, tornou-se categoria histórica e jurídica do crime de desaparecimento de pessoas (EVANS, 2011). Link correspondente: item 25, Night and Fog Decree — Avalon Project/Yale."
          },
          {
              "number": 13,
              "author": "Protocolo da Conferência de Wannsee (1942)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Redigido por Adolf Eichmann a partir da reunião de 20 de janeiro de 1942, presidida por Reinhard Heydrich, o protocolo registra a coordenação interministerial da “Solução Final”: cerca de 11 milhões de judeus arrolados país a país, incluindo Estados neutros e não ocupados; “evacuação para o Leste”, colunas de trabalho, “redução natural” e “tratamento adequado” do restante; e discussão detalhada de Mischlinge e casamentos mistos com base nas Leis de Nuremberg. Wannsee não foi o momento da decisão de exterminar — assassinatos em massa já ocorriam desde 1941 —, mas a ata prova a intenção genocida",
              "source": "Protocolo da Conferência de Wannsee (1942)",
              "analise": "Redigido por Adolf Eichmann a partir da reunião de 20 de janeiro de 1942, presidida por Reinhard Heydrich, o protocolo registra a coordenação interministerial da “Solução Final”: cerca de 11 milhões de judeus arrolados país a país, incluindo Estados neutros e não ocupados; “evacuação para o Leste”, colunas de trabalho, “redução natural” e “tratamento adequado” do restante; e discussão detalhada de Mischlinge e casamentos mistos com base nas Leis de Nuremberg. Wannsee não foi o momento da decisão de exterminar — assassinatos em massa já ocorriam desde 1941 —, mas a ata prova a intenção genocida em escala europeia, a linguagem eufemística da burocracia e o envolvimento de todo o aparelho de Estado (BROWNING, 2004). Links correspondentes: item 35, Protocol of the Wannsee Conference — Yad Vashem (tradução integral); item 2, Wannsee Protocol — USHMM (explicação historiográfica)."
          },
          {
              "number": 14,
              "author": "Relatórios operacionais dos Einsatzgruppen (1941–1942)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Os Ereignismeldungen e relatórios operacionais dos Einsatzgruppen e comandos subordinados, lidos em juízo no Caso IX de Nuremberg, registram com frieza burocrática fuzilamentos de judeus, Roma, comunistas, partisans e pacientes psiquiátricos, com números por localidade e justificativas como “perigo de epidemia”, “desobediência” ou falta de alimentos — condições criadas pelos próprios ocupantes. A transcrição da sessão de 8 de abril de 1947 mostra o método: registro dos judeus por conselhos de anciãos sob pretexto de reassentamento, entrega de roupas e valores, transporte à mata e fuzilamento, ",
              "source": "Relatórios operacionais dos Einsatzgruppen (1941–1942)",
              "analise": "Os Ereignismeldungen e relatórios operacionais dos Einsatzgruppen e comandos subordinados, lidos em juízo no Caso IX de Nuremberg, registram com frieza burocrática fuzilamentos de judeus, Roma, comunistas, partisans e pacientes psiquiátricos, com números por localidade e justificativas como “perigo de epidemia”, “desobediência” ou falta de alimentos — condições criadas pelos próprios ocupantes. A transcrição da sessão de 8 de abril de 1947 mostra o método: registro dos judeus por conselhos de anciãos sob pretexto de reassentamento, entrega de roupas e valores, transporte à mata e fuzilamento, incluindo o caso de Kiev, onde mais de 30.000 judeus compareceram crendo no reassentamento. São a prova documental mais direta do Holocausto por balas e de sua administração por relatórios (HILBERG, 2016). Links correspondentes: item 43, Transcript for NMT 9: Einsatzgruppen Case — Harvard; item 5, Mobile Killing Squads — USHMM; item 9, Einsatzgruppen and other SS and Police Units — USHMM."
          },
          {
              "number": 15,
              "author": "Discurso da “guerra total” de Joseph Goebbels (1943)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Pronunciado no Sportpalast de Berlim em 18 de fevereiro de 1943, após a derrota de Stalingrado, o discurso convocou a mobilização total da sociedade alemã e encenou o consentimento da plateia por perguntas retóricas respondidas em coro. A versão impressa, traduzida pelo German Propaganda Archive, difere da versão oral em ponto decisivo: falando, Goebbels começou a mencionar o extermínio dos judeus e corrigiu-se, episódio que documenta tanto o conhecimento público insinuado do crime quanto o cuidado em manter o eufemismo oficial. É fonte clássica para estudar propaganda, encenação do consenso e",
              "source": "Discurso da “guerra total” de Joseph Goebbels (1943)",
              "analise": "Pronunciado no Sportpalast de Berlim em 18 de fevereiro de 1943, após a derrota de Stalingrado, o discurso convocou a mobilização total da sociedade alemã e encenou o consentimento da plateia por perguntas retóricas respondidas em coro. A versão impressa, traduzida pelo German Propaganda Archive, difere da versão oral em ponto decisivo: falando, Goebbels começou a mencionar o extermínio dos judeus e corrigiu-se, episódio que documenta tanto o conhecimento público insinuado do crime quanto o cuidado em manter o eufemismo oficial. É fonte clássica para estudar propaganda, encenação do consenso e radicalização na fase defensiva da guerra (BYTWERK, [s.d.]; EVANS, 2011). Link correspondente: item 16, Goebbels’ 1943 Speech on Total War — German Propaganda Archive/Calvin."
          },
          {
              "number": 16,
              "author": "Artigo de Joseph Goebbels, “A guerra e os judeus” (1943)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Publicado em 9 de maio de 1943, o artigo reafirma que a guerra é, em sua essência, uma guerra contra os judeus, e que sua eliminação é condição da vitória alemã, em linguagem que já não esconde o caráter exterminador do objetivo. A página do German Propaganda Archive o aproxima da entrada do diário de Goebbels de 8 de maio de 1943, permitindo confrontar propaganda pública e registro privado do ministro. O texto documenta a fase em que, com a maré militar virando, o regime amarrava o destino da Alemanha ao crime cometido, argumento de cumplicidade destinado a impedir qualquer saída negociada (L",
              "source": "Artigo de Joseph Goebbels, “A guerra e os judeus” (1943)",
              "analise": "Publicado em 9 de maio de 1943, o artigo reafirma que a guerra é, em sua essência, uma guerra contra os judeus, e que sua eliminação é condição da vitória alemã, em linguagem que já não esconde o caráter exterminador do objetivo. A página do German Propaganda Archive o aproxima da entrada do diário de Goebbels de 8 de maio de 1943, permitindo confrontar propaganda pública e registro privado do ministro. O texto documenta a fase em que, com a maré militar virando, o regime amarrava o destino da Alemanha ao crime cometido, argumento de cumplicidade destinado a impedir qualquer saída negociada (LONGERICH, 2010). Link correspondente: item 18, The War and the Jews — German Propaganda Archive/Calvin."
          },
          {
              "number": 17,
              "author": "Relatório Stroop sobre a destruição do gueto de Varsóvia (1943)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): O relatório do SS-Brigadeführer Jürgen Stroop, documento 1061-PS, intitulado “O gueto de Varsóvia não existe mais”, descreve a liquidação do gueto entre abril e maio de 1943, após o levante judaico iniciado em 19 de abril, com efetivos empregados, quarteirões incendiados, judeus capturados, mortos e deportados para Treblinka. Redigido como prestação de contas triunfal a Himmler, o documento prova simultaneamente o crime e a resistência armada judaica, que Stroop reconhece ao relatar semanas de combate contra um inimigo quase desarmado. O álbum fotográfico que acompanhava o original, ausente na",
              "source": "Relatório Stroop sobre a destruição do gueto de Varsóvia (1943)",
              "analise": "O relatório do SS-Brigadeführer Jürgen Stroop, documento 1061-PS, intitulado “O gueto de Varsóvia não existe mais”, descreve a liquidação do gueto entre abril e maio de 1943, após o levante judaico iniciado em 19 de abril, com efetivos empregados, quarteirões incendiados, judeus capturados, mortos e deportados para Treblinka. Redigido como prestação de contas triunfal a Himmler, o documento prova simultaneamente o crime e a resistência armada judaica, que Stroop reconhece ao relatar semanas de combate contra um inimigo quase desarmado. O álbum fotográfico que acompanhava o original, ausente na tradução de Avalon, é parte inseparável da fonte (HILBERG, 2016). Link correspondente: item 24, The Stroop Report — Avalon Project/Yale."
          },
          {
              "number": 18,
              "author": "Documentação das câmaras de gás de Auschwitz (1941–1944)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): A página oficial do Memorial e Museu Auschwitz-Birkenau sintetiza a documentação sobre o primeiro assassinato com Zyklon B, em 3 de setembro de 1941, contra prisioneiros de guerra soviéticos e doentes poloneses, a adaptação dos Bunkers I e II em 1942 e a entrada em operação dos quatro grandes crematórios-câmaras de gás de Birkenau entre março e junho de 1943, com capacidade de incineração calculada pela Zentralbauleitung em 4.416 corpos por dia. Embora seja síntese museológica, e não o documento primário, ela aponta as séries documentais que a sustentam — arquivos da construção SS, certificado",
              "source": "Documentação das câmaras de gás de Auschwitz (1941–1944)",
              "analise": "A página oficial do Memorial e Museu Auschwitz-Birkenau sintetiza a documentação sobre o primeiro assassinato com Zyklon B, em 3 de setembro de 1941, contra prisioneiros de guerra soviéticos e doentes poloneses, a adaptação dos Bunkers I e II em 1942 e a entrada em operação dos quatro grandes crematórios-câmaras de gás de Birkenau entre março e junho de 1943, com capacidade de incineração calculada pela Zentralbauleitung em 4.416 corpos por dia. Embora seja síntese museológica, e não o documento primário, ela aponta as séries documentais que a sustentam — arquivos da construção SS, certificados de compra de Zyklon B, relatórios do Sonderkommando — e deve ser citada como referência oficial do local, confrontada com essas séries (LONGERICH, 2010). Link correspondente: item 32, Gas chambers / Auschwitz and Shoah — Memorial e Museu Auschwitz-Birkenau."
          },
          {
              "number": 19,
              "author": "Registros de deportação e mortalidade de Auschwitz (1940–1945)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): A página de topografia do Memorial apresenta os números consolidados da pesquisa do museu: pelo menos 1,3 milhão de deportados, pelo menos 1,1 milhão de mortos, cerca de 900.000 judeus assassinados sem registro, aproximadamente 400.000 prisioneiros registrados, além de poloneses, Roma e Sinti, prisioneiros soviéticos e outros grupos, com tabela de transportes judeus por país de origem. Esses números derivam do confronto entre listas de transporte, listas de registro, documentos SS e censos, método que a página sobre as fontes explicita. São a referência contra tanto o inflacionamento quanto a ",
              "source": "Registros de deportação e mortalidade de Auschwitz (1940–1945)",
              "analise": "A página de topografia do Memorial apresenta os números consolidados da pesquisa do museu: pelo menos 1,3 milhão de deportados, pelo menos 1,1 milhão de mortos, cerca de 900.000 judeus assassinados sem registro, aproximadamente 400.000 prisioneiros registrados, além de poloneses, Roma e Sinti, prisioneiros soviéticos e outros grupos, com tabela de transportes judeus por país de origem. Esses números derivam do confronto entre listas de transporte, listas de registro, documentos SS e censos, método que a página sobre as fontes explicita. São a referência contra tanto o inflacionamento quanto a minimização negacionista, e mostram Auschwitz como centro europeu de extermínio, não apenas campo polonês (HILBERG, 2016). Links correspondentes: item 33, The Topography of the Camp — Memorial e Museu Auschwitz-Birkenau; item 11, The Mass Murder of Jews at Auschwitz — USHMM."
          },
          {
              "number": 20,
              "author": "Manuscritos do Sonderkommando e demais fontes contemporâneas de Auschwitz (1944–1945)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): A página “Lack of sources” do Memorial inventaria as fontes produzidas durante o funcionamento do campo: manuscritos de prisioneiros do Sonderkommando enterrados junto aos crematórios de Birkenau, mensagens da resistência contrabandeadas, correspondência ilegal, relatórios de fugitivos, listas de transporte e de registro, radiogramas SS decifrados em Bletchley Park, arquivos da Zentralbauleitung e da administração, fotografias da resistência e da SS, fotos aéreas aliadas de 1944 e as próprias ruínas. O conjunto refuta a alegação negacionista de ausência de fontes e ensina o método: nenhuma fon",
              "source": "Manuscritos do Sonderkommando e demais fontes contemporâneas de Auschwitz (1944–1945)",
              "analise": "A página “Lack of sources” do Memorial inventaria as fontes produzidas durante o funcionamento do campo: manuscritos de prisioneiros do Sonderkommando enterrados junto aos crematórios de Birkenau, mensagens da resistência contrabandeadas, correspondência ilegal, relatórios de fugitivos, listas de transporte e de registro, radiogramas SS decifrados em Bletchley Park, arquivos da Zentralbauleitung e da administração, fotografias da resistência e da SS, fotos aéreas aliadas de 1944 e as próprias ruínas. O conjunto refuta a alegação negacionista de ausência de fontes e ensina o método: nenhuma fonte isolada é tomada como verdade, todas são confrontadas entre si e com a sequência causal dos fatos. É, assim, documento sobre os documentos, indispensável à crítica das fontes do capítulo (LONGERICH, 2010). Link correspondente: item 34, Lack of sources / Stop denial — Memorial e Museu Auschwitz-Birkenau."
          },
          {
              "number": 21,
              "author": "Abertura do Tribunal Militar Internacional e leitura da acusação (1945)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): A transcrição do primeiro dia do julgamento de Nuremberg, 20 de novembro de 1945, registra a constituição do Tribunal Militar Internacional e a leitura da acusação contra os principais criminosos de guerra: conspiração, crimes contra a paz, crimes de guerra e crimes contra a humanidade. É documento fundador do direito penal internacional e, ao mesmo tempo, fonte histórica primária sobre como os Aliados enquadraram juridicamente o regime nazista. Sua leitura exige crítica: o tribunal era dos vencedores, a URSS julgava crimes que também cometera e o Holocausto ainda não ocupava o centro conceitu",
              "source": "Abertura do Tribunal Militar Internacional e leitura da acusação (1945)",
              "analise": "A transcrição do primeiro dia do julgamento de Nuremberg, 20 de novembro de 1945, registra a constituição do Tribunal Militar Internacional e a leitura da acusação contra os principais criminosos de guerra: conspiração, crimes contra a paz, crimes de guerra e crimes contra a humanidade. É documento fundador do direito penal internacional e, ao mesmo tempo, fonte histórica primária sobre como os Aliados enquadraram juridicamente o regime nazista. Sua leitura exige crítica: o tribunal era dos vencedores, a URSS julgava crimes que também cometera e o Holocausto ainda não ocupava o centro conceitual que teria depois, mas o acervo probatório reunido permanece base insubstituível da pesquisa (EVANS, 2011). Links correspondentes: item 21, Nuremberg Trial Proceedings Vol. 2, First Day — Avalon Project/Yale; item 20, Contents of The Nuremberg Trials Collection — Avalon Project/Yale."
          },
          {
              "number": 22,
              "author": "Acervo dos julgamentos de Nuremberg no National Archives (1945–1949)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): O inventário do RG 238 no National Archives descreve os registros em microfilme do Tribunal Militar Internacional e dos tribunais militares americanos subsequentes: provas da acusação, diário de Jodl, livros da morte de Mauthausen, diário de Hans Frank, registros de entrada de Dachau, diário de Goebbels de 1942–1943, interrogatórios e os doze casos, do Caso Médico ao Caso do Alto Comando, passando pelo Caso IX, Einsatzgruppen, e pelo Caso IV, Pohl/SS. Como guia de acervo, o documento orienta onde está a prova primária e evita que o capítulo dependa apenas de sínteses; sua limitação é exigir co",
              "source": "Acervo dos julgamentos de Nuremberg no National Archives (1945–1949)",
              "analise": "O inventário do RG 238 no National Archives descreve os registros em microfilme do Tribunal Militar Internacional e dos tribunais militares americanos subsequentes: provas da acusação, diário de Jodl, livros da morte de Mauthausen, diário de Hans Frank, registros de entrada de Dachau, diário de Goebbels de 1942–1943, interrogatórios e os doze casos, do Caso Médico ao Caso do Alto Comando, passando pelo Caso IX, Einsatzgruppen, e pelo Caso IV, Pohl/SS. Como guia de acervo, o documento orienta onde está a prova primária e evita que o capítulo dependa apenas de sínteses; sua limitação é exigir consulta aos microfilmes e digitalizações, nem tudo estando em texto aberto na página. Link correspondente: item 41, Records of the IMT at Nuernberg (RG 238) — National Archives/NARA."
          },
          {
              "number": 23,
              "author": "Coleção dos julgamentos de Nuremberg da Harvard Law School (1945–1949)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): O guia da Harvard Law School Library apresenta uma das coleções mais completas do mundo sobre Nuremberg, com mais de um milhão de páginas: transcrições, peças da acusação e da defesa, documentos apresentados como prova, documentos-fonte dos quais as provas foram selecionadas e fotografias, reunidos a partir de doações de participantes como Francis Biddle. Com a digitalização de todos os julgamentos no Nuremberg Trials Project, indicada como concluída até novembro de 2025, a coleção permite verificar qualquer citação dos processos na imagem da página original. É a contraparte documental do índi",
              "source": "Coleção dos julgamentos de Nuremberg da Harvard Law School (1945–1949)",
              "analise": "O guia da Harvard Law School Library apresenta uma das coleções mais completas do mundo sobre Nuremberg, com mais de um milhão de páginas: transcrições, peças da acusação e da defesa, documentos apresentados como prova, documentos-fonte dos quais as provas foram selecionadas e fotografias, reunidos a partir de doações de participantes como Francis Biddle. Com a digitalização de todos os julgamentos no Nuremberg Trials Project, indicada como concluída até novembro de 2025, a coleção permite verificar qualquer citação dos processos na imagem da página original. É a contraparte documental do índice de Avalon e deve ser usada para conferir transcrições e traduções (BROWNING, 2004). Link correspondente: item 42, Nuremberg Trials Collection at Harvard Law School — Harvard Law School Library."
          },
          {
              "number": 24,
              "author": "Edição de fontes Die Verfolgung und Ermordung der europäischen Juden / guia do Bundesarchiv (1933–1945)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): O PDF público do Bundesarchiv, compilado por Sabine Dumschat, guia o pesquisador pelos fundos federais sobre a perseguição dos judeus, pelo sistema INVENIO, pelo Gedenkbuch das vítimas e pela edição em 16 volumes Die Verfolgung und Ermordung der europäischen Juden durch das nationalsozialistische Deutschland 1933–1945, publicada pelo IfZ e pelo Bundesarchiv entre 2005 e 2021, cuja versão inglesa disponibiliza 5.500 documentos online. Trata-se da maior edição científica de fontes sobre o Holocausto, com documentos de perpetradores, vítimas e observadores de toda a Europa. O guia também adverte ",
              "source": "Edição de fontes Die Verfolgung und Ermordung der europäischen Juden / guia do Bundesarchiv (1933–1945)",
              "analise": "O PDF público do Bundesarchiv, compilado por Sabine Dumschat, guia o pesquisador pelos fundos federais sobre a perseguição dos judeus, pelo sistema INVENIO, pelo Gedenkbuch das vítimas e pela edição em 16 volumes Die Verfolgung und Ermordung der europäischen Juden durch das nationalsozialistische Deutschland 1933–1945, publicada pelo IfZ e pelo Bundesarchiv entre 2005 e 2021, cuja versão inglesa disponibiliza 5.500 documentos online. Trata-se da maior edição científica de fontes sobre o Holocausto, com documentos de perpetradores, vítimas e observadores de toda a Europa. O guia também adverte que dados pessoais nem sempre podem estar online por razões jurídicas, limitação a declarar ao citar a ausência de um documento na rede (LONGERICH, 2010). Link correspondente: item 44, Verfolgung von Juden und Jüdinnen im Nationalsozialismus — Bundesarchiv (PDF público)."
          },
          {
              "number": 25,
              "author": "Origens do totalitarismo, de Hannah Arendt (1951)",
              "category": "Documento primário comentado — expansão capítulo 8",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): Publicado em 1951, Origens do totalitarismo interpreta o nazismo — e, em paralelo, o bolchevismo stalinista — a partir da cristalização de elementos como antissemitismo moderno, imperialismo, declínio do Estado-nação e aliança entre capital e ralé, culminando na pretensão de dominação total e no campo de concentração como instituição central. O ensaio da Library of Congress, detentora dos Hannah Arendt Papers, expõe esse argumento com trechos de manuscritos e adverte que, para Arendt, os “elementos” não são causas mecânicas do regime. A obra é referência teórica incontornável, mas deve ser lid",
              "source": "Origens do totalitarismo, de Hannah Arendt (1951)",
              "analise": "Publicado em 1951, Origens do totalitarismo interpreta o nazismo — e, em paralelo, o bolchevismo stalinista — a partir da cristalização de elementos como antissemitismo moderno, imperialismo, declínio do Estado-nação e aliança entre capital e ralé, culminando na pretensão de dominação total e no campo de concentração como instituição central. O ensaio da Library of Congress, detentora dos Hannah Arendt Papers, expõe esse argumento com trechos de manuscritos e adverte que, para Arendt, os “elementos” não são causas mecânicas do regime. A obra é referência teórica incontornável, mas deve ser lida criticamente: escrita antes da abertura dos arquivos e da historiografia empírica do Holocausto, suas teses sobre ideologia, terror e burocracia foram corrigidas e especificadas pela pesquisa posterior (ARENDT, 2012; BROWNING, 2004). Link correspondente: item 45, Totalitarianism, the Inversion of Politics — Library of Congress, Hannah Arendt Papers."
          }
      ],
      "syntheses": [
          {
              "number": 1,
              "authorOrSchool": "Tese examinada — nem inevitabilidade nem acidente",
              "synthesisText": "Síntese atribuída: o nazismo não era destino inevitável desde Lutero ou Versalhes nem acidente eleitoral; resultou de ideologia racial, crise de Weimar, escolhas das elites, cumplicidade institucional e radicalização cumulativa.",
              "supportingReference": "Ver referências consolidadas do capítulo e caixa de tese."
          },
          {
              "number": 2,
              "authorOrSchool": "Igrejas, mulheres e sociedade",
              "synthesisText": "Síntese atribuída: Igrejas negociaram, cooperaram e resistiram de forma desigual, com juízo diferenciado para Pio XI e Pio XII; mulheres foram mobilizadas, cúmplices, perpetradoras e resistentes.",
              "supportingReference": "Ver referências consolidadas do capítulo."
          },
          {
              "number": 3,
              "authorOrSchool": "Vítimas e números",
              "synthesisText": "Síntese atribuída: vítimas por grupo devem ser apresentadas em faixa, com método, período e território, distinguindo genocídio dos judeus, Porajmos, T4, guerra de aniquilação no Leste e trabalho forçado.",
              "supportingReference": "Ver referências consolidadas do capítulo."
          }
      ],
      "methodologicalNote": "Citações literais só com página conferida; sem página, síntese atribuída rotulada. Números disputados com faixa, método, período e território. Links verificados ficam em verifiedLinksDatabase (tópico 108).",
      "consolidatedReferences": [
          "A. História geral do nazismo e do Terceiro Reich",
          "ALEMANHA. *Autorização de Adolf Hitler a Philipp Bouhler e Karl Brandt*, datada de 1º de setembro de 1939. Documento em papel timbrado pessoal de Hitler que autorizou a ampliação da competência de médicos designados para conceder a chamada morte misericordiosa a pacientes considerados incuráveis, base escrita do programa de assassinato de pacientes conhecido como T4.",
          "ALEMANHA. *Código Penal do Reich, parágrafo 175*, na redação de 28 de junho de 1935. Reichsgesetzblatt, Berlim, 1935. Norma endurecida pelo regime para criminalizar de forma ampla atos e intenções atribuídas entre homens.",
          "ALEMANHA. *Decreto do presidente do Reich para a proteção do povo e do Estado*, de 28 de fevereiro de 1933. Reichsgesetzblatt, Berlim, 1933. Decreto de emergência promulgado após o incêndio do Reichstag, que suspendeu liberdades civis e fundamentou prisões em massa.",
          "ALEMANHA. *Diretrizes para o tratamento dos comissários políticos*, de 6 de junho de 1941. Ordem do alto comando das forças armadas alemãs, conhecida como ordem dos comissários, que determinou a execução de comissários políticos soviéticos capturados.",
          "ALEMANHA. *Estatísticas de Hartheim* do programa T4, 1940–1941. Contabilidade interna do programa de assassinato de pacientes referente aos seis centros de gaseamento da fase centralizada, preservada e utilizada como prova nos julgamentos do pós-guerra.",
          "ALEMANHA. *Lei de cidadania do Reich*, de 15 de setembro de 1935. Reichsgesetzblatt, Berlim, 1935. Uma das Leis de Nuremberg, reservou a cidadania plena às pessoas classificadas como de sangue alemão ou afim e rebaixou os judeus à condição de súditos.",
          "ALEMANHA. *Lei para a eliminação da aflição do povo e do Reich*, de 23 de março de 1933. Reichsgesetzblatt, Berlim, 1933. Conhecida como lei de plenos poderes, transferiu ao governo a faculdade de legislar sem o parlamento.",
          "ALEMANHA. *Lei para a prevenção de descendência com doenças hereditárias*, de 14 de julho de 1933. Reichsgesetzblatt, Berlim, 1933. Lei que instituiu a esterilização compulsória de pessoas classificadas como portadoras de doenças hereditárias, aplicada por tribunais de saúde hereditária.",
          "ALEMANHA. Lei para a Prevenção de Descendência com Doenças Hereditárias (*Gesetz zur Verhütung erbkranken Nachwuchses*), de 14 de julho de 1933. Berlim: Reichsgesetzblatt, 1933.",
          "ALEMANHA. *Lei para a proteção do sangue alemão e da honra alemã*, de 15 de setembro de 1935. Reichsgesetzblatt, Berlim, 1935. Uma das Leis de Nuremberg, proibiu casamentos e relações sexuais entre judeus e pessoas classificadas como de sangue alemão ou afim.",
          "ALEMANHA. Leis de Nuremberg: Lei da Cidadania do Reich e Lei para a Proteção do Sangue e da Honra Alemães, de 15 de setembro de 1935. Berlim: Reichsgesetzblatt, 1935.",
          "ALEMANHA. *Protocolo da conferência de Wannsee*, de 20 de janeiro de 1942. Ata da reunião de altos funcionários presidida por Reinhard Heydrich em Berlim-Wannsee para coordenar a chamada solução final da questão judaica na Europa.",
          "ALEMANHA. *Relatórios de acontecimentos da URSS* dos grupos de Einsatzgruppen, 1941–1942. Relatórios periódicos das unidades móveis de assassinato da polícia de segurança e do SD ao Escritório Central de Segurança do Reich, registrando fuzilamentos de judeus, comunistas e outros grupos nos territórios soviéticos ocupados.",
          "ALLEN, William Sheridan. *The Nazi Seizure of Power: the experience of a single German town*. Rev. ed. New York: Franklin Watts, 1984.",
          "ALY, Götz. *Die Belasteten: „Euthanasie“ 1939–1945. Eine Gesellschaftsgeschichte*. Frankfurt am Main: S. Fischer, 2013.",
          "ALY, Götz; HEIM, Susanne. *Architects of Annihilation: Auschwitz and the logic of destruction*. London: Weidenfeld & Nicolson, 2002.",
          "ALY, Götz. *Hitler's Beneficiaries: plunder, racial war, and the Nazi welfare state*. New York: Metropolitan Books, 2005.",
          "ARENDT, Hannah. Origens do totalitarismo. Tradução de Roberto Raposo. São Paulo: Companhia das Letras, 2012.",
          "Arolsen Archives — International Center on Nazi Persecution.",
          "ASSMANN, Aleida. *Cultural Memory and Western Civilization*: Functions, Media, Archives. Cambridge: Cambridge University Press, 2011.",
          "ASSMANN, Aleida. Re-framing memory: between individual and collective forms of constructing the past. In: TILMANS, Karin; VAN VREE, Frank; WINTER, Jay (ed.). *Performing the Past: Memory, History, and Identity in Modern Europe*. Amsterdam: Amsterdam University Press, 2010. p. 35-50.",
          "BARNETT, Victoria. *For the Soul of the People: Protestant protest against Hitler*. New York: Oxford University Press, 1992.",
          "BARTOV, Omer. *Anatomy of a Genocide: The Life and Death of a Town Called Buczacz*. New York: Simon & Schuster, 2018.",
          "BARTOV, Omer. *Hitler's Army: soldiers, Nazis, and war in the Third Reich*. New York: Oxford University Press, 1991.",
          "BAUER, Yehuda. *Rethinking the Holocaust*. New Haven: Yale University Press, 2001.",
          "BEEVOR, Antony. *Berlin: the downfall 1945*. London: Viking, 2002.",
          "BEEVOR, Antony. *Stalingrad*. London: Viking, 1998.",
          "BENZ, Wolfgang (org.). *Dimension des Völkermords*: Die Zahl der jüdischen Opfer des Nationalsozialismus. München: Oldenbourg, 1991.",
          "BERGEN, Doris L. *Twisted Cross: the German Christian movement in the Third Reich*. Chapel Hill: University of North Carolina Press, 1996.",
          "BERKHOFF, Karel C. *Harvest of Despair*: Life and Death in Ukraine under Nazi Rule. Cambridge, MA: Harvard University Press, 2004.",
          "BETHGE, Eberhard. *Dietrich Bonhoeffer: theologian, Christian, contemporary*. New York: Harper & Row, 1970.",
          "B. Ideologia racial, antissemitismo e pensamento völkisch",
          "BIESS, Frank. *Homecomings*: Returning POWs and the Legacies of Defeat in Postwar Germany. Princeton: Princeton University Press, 2006.",
          "BLET, Pierre. *Pius XII and the Second World War: according to the archives of the Vatican*. New York: Paulist Press, 1999.",
          "BLOXHAM, Donald. *Genocide on Trial*: War Crimes Trials and the Formation of Holocaust History and Memory. Oxford: Oxford University Press, 2001.",
          "BOCK, Gisela. *Zwangssterilisation im Nationalsozialismus: Studien zur Rassenpolitik und Frauenpolitik*. Opladen: Westdeutscher Verlag, 1986.",
          "BRACHER, Karl Dietrich. *The German Dictatorship: the origins, structure, and consequences of National Socialism*. New York: Praeger, 1970.",
          "BROSZAT, Martin. The Hitler State: The Foundation and Development of the Internal Structure of the Third Reich. London: Longman, 1981.",
          "BROWNING, Christopher R. Ordinary Men: Reserve Police Battalion 101 and the Final Solution in Poland. New York: HarperCollins, 1992.",
          "BROWNING, Christopher R. The Origins of the Final Solution: The Evolution of Nazi Jewish Policy, September 1939–March 1942. Lincoln: University of Nebraska Press, 2004.",
          "Bundesarchiv — Arquivo Federal Alemão.",
          "BURLEIGH, Michael. *Death and Deliverance: „euthanasia“ in Germany c. 1900–1945*. Cambridge: Cambridge University Press, 1994.",
          "BURLEIGH, Michael. Germany Turns Eastwards: A Study of Ostforschung in the Third Reich. Cambridge: Cambridge University Press, 1988.",
          "BURLEIGH, Michael; WIPPERMANN, Wolfgang. The Racial State: Germany 1933–1945. Cambridge: Cambridge University Press, 1991.",
          "BURRIN, Philippe. *France under the Germans*: Collaboration and Compromise. New York: New Press, 1996.",
          "BYTWERK, Randall (ed.). German Propaganda Archive. Grand Rapids: Calvin University, [s.d.]. Disponível em: https://research.calvin.edu/german-propaganda-archive/. Acesso em: 29 dez. 2026.",
          "CESARANI, David. *Final Solution: the fate of the Jews 1933–1949*. London: Macmillan, 2016.",
          "CESARANI, David. *Final Solution: The Fate of the Jews, 1933-1949*. New York: St. Martin's Press, 2016.",
          "CHILDERS, Thomas. *The Nazi Voter: the social foundations of fascism in Germany, 1919–1933*. Chapel Hill: University of North Carolina Press, 1983.",
          "CHILDERS, Thomas. The Third Reich: A History of Nazi Germany. New York: Simon & Schuster, 2017.",
          "C. Holocausto, genocídio e políticas de extermínio",
          "CONFINO, Alon. *Germany as a Culture of Remembrance*: Promises and Limits of Writing History. Chapel Hill: University of North Carolina Press, 2006.",
          "CONWAY, John S. *The Nazi Persecution of the Churches, 1933–45*. London: Weidenfeld & Nicolson, 1968.",
          "CORNWELL, John. *Hitler's Pope: the secret history of Pius XII*. New York: Viking, 1999.",
          "CZARNOWSKI, Gabriele. *Das kontrollierte Paar: Ehe- und Sexualpolitik im Nationalsozialismus*. Weinheim: Deutscher Studien Verlag, 1991.",
          "DAWIDOWICZ, Lucy S. The War Against the Jews, 1933–1945. New York: Holt, Rinehart and Winston, 1975.",
          "DEAN, Martin. *Collaboration in the Holocaust*: Crimes of the Local Police in Belorussia and Ukraine, 1941–44. Basingstoke: Macmillan, 2000.",
          "DEÁK, István. *Europe on Trial: The Story of Collaboration, Resistance, and Retribution during World War II*. Boulder: Westview Press, 2015.",
          "DEÁK, István; GROSS, Jan T.; JUDT, Tony (org.). *The Politics of Retribution in Europe*: World War II and Its Aftermath. Princeton: Princeton University Press, 2000.",
          "D. Estado, sociedade e economia nazista",
          "DOUGLAS, Lawrence. *The Memory of Judgment*: Making Law and History in the Trials of the Holocaust. New Haven: Yale University Press, 2001.",
          "E. Expansão territorial, guerra e ocupação",
          "EVANS, Richard J. *Lying About Hitler: History, Holocaust, and the David Irving Trial*. New York: Basic Books, 2002.",
          "EVANS, Richard J. O Terceiro Reich em guerra. Tradução de Lúcia Brito. São Paulo: Planeta, 2011.",
          "EVANS, Richard J. *Telling Lies about Hitler*: The Holocaust, History and the David Irving Trial. London: Verso, 2002.",
          "EVANS, Richard J. *The Coming of the Third Reich*. London: Allen Lane, 2003.",
          "EVANS, Richard J. The Coming of the Third Reich. New York: Penguin, 2003.",
          "EVANS, Richard J. *The Third Reich at War, 1939–1945*. London: Allen Lane, 2008.",
          "EVANS, Richard J. The Third Reich at War. New York: Penguin, 2008.",
          "EVANS, Richard J. *The Third Reich in Power, 1933–1939*. London: Allen Lane, 2005.",
          "EVANS, Richard J. The Third Reich in Power. New York: Penguin, 2005.",
          "FALTER, Jürgen W. *Hitlers Wähler*. München: Beck, 1991.",
          "F. Fontes institucionais e documentais",
          "FREI, Norbert. *Adenauer's Germany and the Nazi Past*: The Politics of Amnesty and Integration. New York: Columbia University Press, 2002.",
          "FREI, Norbert. *National Socialist Rule in Germany: the Führer state, 1933–1945*. Oxford: Blackwell, 1993.",
          "FRIEDLANDER, Henry. The Origins of Nazi Genocide: From Euthanasia to the Final Solution. Chapel Hill: University of North Carolina Press, 1995.",
          "FRIEDLÄNDER, Saul. A Alemanha nazista e os judeus: os anos de perseguição, 1933-1939. Tradução de Fany Kon, J. Guinsburg e Ana Maria Alves. São Paulo: Perspectiva, 2012.",
          "FRIEDLÄNDER, Saul. *Nazi Germany and the Jews: the years of persecution, 1933–1939*. New York: HarperCollins, 1997.",
          "FRIEDLÄNDER, Saul. Nazi Germany and the Jews, Volume II: The Years of Extermination, 1939–1945. New York: HarperCollins, 2007.",
          "FRIEDLÄNDER, Saul. Nazi Germany and the Jews, Volume I: The Years of Persecution, 1933–1939. New York: HarperCollins, 1997.",
          "FRIEDLÄNDER, Saul. *Nazi Germany and the Jews*. v. 1: The Years of Persecution, 1933–1939. New York: HarperCollins, 1997.",
          "FRIEDLÄNDER, Saul. *The Years of Extermination: Nazi Germany and the Jews, 1939–1945*. New York: HarperCollins, 2007.",
          "FULBROOK, Mary. *Dissonant Lives*: Generations and Violence through the German Dictatorships. Oxford: Oxford University Press, 2011.",
          "GALEN, Clemens August von. Sermão proferido na igreja de São Lamberto, Münster, em 3 de agosto de 1941. Münster, 1941.",
          "GARBE, Detlef. *Between Resistance and Martyrdom: Jehovah's Witnesses in the Third Reich*. Madison: University of Wisconsin Press, 2008.",
          "Gedenkstätte Haus der Wannsee-Konferenz — Memorial da Conferência de Wannsee.",
          "GELLATELY, Robert. Backing Hitler: Consent and Coercion in Nazi Germany. Oxford: Oxford University Press, 2001.",
          "GERLACH, Christian. *Kalkulierte Morde*: Die deutsche Wirtschafts- und Vernichtungspolitik in Weißrußland 1941 bis 1944. Hamburg: Hamburger Edition, 1999.",
          "GERLACH, Christian. *The Extermination of the European Jews*. Cambridge: Cambridge University Press, 2016.",
          "German History in Documents and Images — German Historical Institute.",
          "GOLDHAGEN, Daniel Jonah. Hitler's Willing Executioners: Ordinary Germans and the Holocaust. New York: Knopf, 1996.",
          "GRAU, Günter (org.). *Hidden Holocaust?* Gay and Lesbian Persecution in Germany, 1933–45. London: Cassell, 1995.",
          "GROSS, Jan T. *Neighbors: The Destruction of the Jewish Community in Jedwabne, Poland*. Princeton: Princeton University Press, 2001.",
          "GROSS, Jan Tomasz. *Neighbors*: The Destruction of the Jewish Community in Jedwabne, Poland. Princeton: Princeton University Press, 2001.",
          "GROSS, Jan Tomasz. *Polish Society under German Occupation*: The Generalgouvernement, 1939–1944. Princeton: Princeton University Press, 1979.",
          "GROSSMANN, Atina. *Jews, Germans, and Allies: close encounters in occupied Germany*. Princeton: Princeton University Press, 2007.",
          "GUTMAN, Yisrael. *The Jews of Warsaw, 1939–1943*: Ghetto, Underground, Revolt. Bloomington: Indiana University Press, 1982.",
          "HAMILTON, Richard F. *Who Voted for Hitler?* Princeton: Princeton University Press, 1982.",
          "HARTMANN, Christian et al. (ed.). Hitler, Mein Kampf: eine kritische Edition. München: Institut für Zeitgeschichte, 2016. 2 v.",
          "HARTMANN, Christian. *Operation Barbarossa*: Nazi Germany's War in the East, 1941–1945. Oxford: Oxford University Press, 2013.",
          "HARVEY, Elizabeth. *Women and the Nazi East: agents and witnesses of Germanization*. New Haven: Yale University Press, 2003.",
          "HAYES, Peter. *Industry and Ideology*: IG Farben in the Nazi Era. Cambridge: Cambridge University Press, 1987.",
          "HEINEMAN, Elizabeth. *What Difference Does a Husband Make? Women and marital status in Nazi and postwar Germany*. Berkeley: University of California Press, 1999.",
          "HELMREICH, Ernst Christian. *The German Churches under Hitler: background, struggle, and epilogue*. Detroit: Wayne State University Press, 1979.",
          "HERBERT, Ulrich. *Fremdarbeiter*: Politik und Praxis des “Ausländer-Einsatzes” in der Kriegswirtschaft des Dritten Reiches. Berlin; Bonn: Dietz, 1985.",
          "HERBERT, Ulrich. *Hitler's Foreign Workers: Enforced Foreign Labor in Germany under the Third Reich*. Cambridge: Cambridge University Press, 1997.",
          "HERF, Jeffrey. *Divided Memory*: The Nazi Past in the Two Germanys. Cambridge, MA: Harvard University Press, 1997.",
          "HILBERG, Raul. A destruição dos judeus europeus. Tradução de Carolina Barcellos et al. São Paulo: Amarilys, 2016.",
          "HILBERG, Raul. *The Destruction of the European Jews*. Chicago: Quadrangle Books, 1961.",
          "HILBERG, Raul. *The Destruction of the European Jews*. 3. ed. New Haven: Yale University Press, 2003.",
          "HILBERG, Raul. The Destruction of the European Jews. New Haven: Yale University Press, 2003.",
          "HOFFMANN, Peter. *German Resistance to Hitler*. Cambridge: Harvard University Press, 1988.",
          "HOFFMANN, Peter. *The History of the German Resistance, 1933-1945*. 3. ed. Montreal: McGill-Queen's University Press, 1996.",
          "HOFFMANN, Peter. *The History of the German Resistance, 1933–1945*. Montreal: McGill-Queen's University Press, 1996.",
          "ICKX, Johan. *Le Bureau: les Juifs de Pie XII*. Paris: Michel Lafon, 2020.",
          "IGREJA CATÓLICA. Concílio Vaticano II. *Nostra Aetate*: declaração sobre as relações da Igreja com as religiões não cristãs. Cidade do Vaticano, 28 de outubro de 1965.",
          "IGREJA CATÓLICA. Papa Pio XII. Mensagem de Natal de 1942. Cidade do Vaticano, 24 de dezembro de 1942.",
          "IGREJA CATÓLICA. Papa Pio XI. *Mit brennender Sorge*: encíclica sobre a situação da Igreja Católica no Reich alemão. Cidade do Vaticano, 14 de março de 1937.",
          "IGREJA EVANGÉLICA NA ALEMANHA. Declaração de Culpa de Stuttgart (*Stuttgarter Schuldbekenntnis*), de 19 de outubro de 1945. Stuttgart, 1945.",
          "INGLATERRA E PAÍS DE GALES. High Court of Justice. *Irving v. Penguin Books Ltd and Deborah E. Lipstadt*, sentença de 11 de abril de 2000. Londres, 2000. Decisão que concluiu pela falsificação deliberada de evidências históricas pelo autor negacionista David Irving.",
          "Institut für Zeitgeschichte — Institut de História Contemporânea de Munique.",
          "International Military Tribunal — Trial of the Major War Criminals.",
          "JARAUSCH, Konrad H. *After Hitler*: Recivilizing Germans, 1945–1995. Oxford: Oxford University Press, 2006.",
          "JÄCKEL, Eberhard. *Hitler's Weltanschauung: a blueprint for power*. Cambridge: Harvard University Press, 1981.",
          "JÄCKEL, Eberhard. *Hitlers Weltanschauung: Entwurf einer Herrschaft*. Tübingen: Rainer Wunderlich Verlag, 1969.",
          "JOHNSON, Eric A. *Nazi Terror*: The Gestapo, Jews, and Ordinary Germans. New York: Basic Books, 1999.",
          "JUDT, Tony. *Postwar*: A History of Europe since 1945. New York: Penguin Press, 2005.",
          "KALLIS, Aristotle A. *Nazi Propaganda and the Second World War*. Basingstoke: Palgrave Macmillan, 2005.",
          "KAPLAN, Marion A. *Between Dignity and Despair: Jewish life in Nazi Germany*. New York: Oxford University Press, 1998.",
          "KAY, Alex J. *Empire of Destruction: A History of Nazi Mass Killing*. New Haven: Yale University Press, 2021.",
          "KAY, Alex J. *Exploitation, Resettlement, Mass Murder*: Political and Economic Planning for German Occupation Policy in the Soviet Union, 1940–1941. New York: Berghahn Books, 2006.",
          "KENRICK, Donald; PUXON, Grattan. *The Destiny of Europe's Gypsies*. New York: Basic Books, 1972.",
          "KERSHAW, Ian. Fateful Choices: Ten Decisions That Changed the World, 1940–1941. London: Allen Lane, 2007.",
          "KERSHAW, Ian. Hitler, 1889–1936: Hubris. London: Allen Lane, 1998.",
          "KERSHAW, Ian. Hitler, 1936–1945: Nemesis. London: Allen Lane, 2000.",
          "KERSHAW, Ian. Hitler. Tradução de Pedro Maia Soares. São Paulo: Companhia das Letras, 2010.",
          "KERSHAW, Ian. Popular Opinion and Political Dissent in the Third Reich. Oxford: Oxford University Press, 1983.",
          "KERSHAW, Ian. The Hitler Myth: Image and Reality in the Third Reich. Oxford: Oxford University Press, 1987.",
          "KERSHAW, Ian. *The Nazi Dictatorship: problems and perspectives of interpretation*. 4. ed. London: Arnold, 2000.",
          "KERSHAW, Ian. The Nazi Dictatorship: Problems and Perspectives of Interpretation. London: Arnold, várias edições.",
          "KERTZER, David I. *The Pope and Mussolini: the secret history of Pius XI and the rise of fascism in Europe*. New York: Random House, 2014.",
          "KERTZER, David I. *The Pope at War: The Secret History of Pius XII, Mussolini, and Hitler*. New York: Random House, 2022.",
          "KING, Christine Elizabeth. *The Nazi State and the New Religions*: Five Case Studies in Non-Conformity. New York: Edwin Mellen Press, 1982.",
          "KING, Christine E. *The Nazi State and the New Religions: five case studies in non-conformity*. New York: Edwin Mellen Press, 1982.",
          "KNESEBECK, Julia von dem. *The Roma Struggle for Compensation in Post-War Germany*. Hatfield: University of Hertfordshire Press, 2011.",
          "KOONZ, Claudia. *Mothers in the Fatherland: women, the family and Nazi politics*. New York: St. Martin's Press, 1987.",
          "KOONZ, Claudia. The Nazi Conscience. Cambridge: Harvard University Press, 2003.",
          "LAGROU, Pieter. *The Legacy of Nazi Occupation*: Patriotic Memory and National Recovery in Western Europe, 1945–1965. Cambridge: Cambridge University Press, 2000.",
          "LAUTMANN, Rüdiger (org.). *Seminar: Gesellschaft und Homosexualität*. Frankfurt am Main: Suhrkamp, 1977.",
          "LESTSCHINSKY, Jacob. *Crisis, Catastrophe and Survival*: A Jewish Balance Sheet, 1914–1948. New York: Institute of Jewish Affairs, 1948.",
          "LEVY, Daniel; SZNAIDER, Natan. *The Holocaust and Memory in the Global Age*. Philadelphia: Temple University Press, 2006.",
          "LEWY, Guenter. *The Nazi Persecution of the Gypsies*. Oxford: Oxford University Press, 2000.",
          "LIPSTADT, Deborah E. *Denying the Holocaust*: The Growing Assault on Truth and Memory. New York: Free Press, 1993.",
          "LONGERICH, Peter. Holocaust: The Nazi Persecution and Murder of the Jews. Oxford: Oxford University Press, 2010.",
          "LOWER, Wendy. *Hitler's Furies: German women in the Nazi killing fields*. Boston: Houghton Mifflin Harcourt, 2013.",
          "LOWER, Wendy. *Nazi Empire-Building and the Holocaust in Ukraine*. Chapel Hill: University of North Carolina Press, 2005.",
          "LUKAS, Richard C. *The Forgotten Holocaust*: The Poles under German Occupation, 1939–1944. Lexington: University Press of Kentucky, 1986.",
          "MAILÄNDER, Elissa. *Female SS Guards and Workaday Violence: the Majdanek concentration camp, 1942–1944*. East Lansing: Michigan State University Press, 2015.",
          "MAMMONE, Andrea; GODIN, Emmanuel; JENKINS, Brian (org.). *Mapping the Extreme Right in Contemporary Europe*: From Local to Transnational. London: Routledge, 2012.",
          "MASON, Timothy W. *Nazism, Fascism and the Working Class: essays*. Edited by Jane Caplan. Cambridge: Cambridge University Press, 1995.",
          "MASON, Tim. Social Policy in the Third Reich: The Working Class and the National Community. Oxford: Berg, 1993.",
          "MAZOWER, Mark. Hitler's Empire: Nazi Rule in Occupied Europe. London: Allen Lane, 2008.",
          "MCDONOUGH, Frank. *Sophie Scholl: the real story of the woman who defied Hitler*. Stroud: The History Press, 2009.",
          "MOELLER, Robert G. *War Stories*: The Search for a Usable Past in the Federal Republic of Germany. Berkeley: University of California Press, 2001.",
          "MOMMSEN, Hans. *Alternatives to Hitler*: German Resistance under the Third Reich. Princeton: Princeton University Press, 2003.",
          "MOMMSEN, Hans. From Weimar to Auschwitz: Essays in German History. Princeton: Princeton University Press, 1991.",
          "MORRISON, Jack G. *Ravensbrück: everyday life in a women's concentration camp, 1939–45*. Princeton: Markus Wiener, 2000.",
          "MOSSE, George L. The Crisis of German Ideology: Intellectual Origins of the Third Reich. New York: Grosset & Dunlap, 1964.",
          "MUDDE, Cas. *Populist Radical Right Parties in Europe*. Cambridge: Cambridge University Press, 2007.",
          "NAIMARK, Norman M. *The Russians in Germany: a history of the Soviet zone of occupation, 1945–1949*. Cambridge: Harvard University Press, 1995.",
          "NEITZEL, Sönke; WELZER, Harald. *Soldaten: on fighting, killing, and dying. The secret World War II transcripts of German POWs*. New York: Alfred A. Knopf, 2012.",
          "NIVEN, Bill. *Facing the Nazi Past*: United Germany and the Legacy of the Third Reich. London: Routledge, 2002.",
          "NOVICK, Peter. *The Holocaust in American Life*. Boston: Houghton Mifflin, 1999.",
          "OFER, Dalia; WEITZMAN, Lenore J. (ed.). *Women in the Holocaust*. New Haven: Yale University Press, 1998.",
          "ORTH, Karin. *Das System der nationalsozialistischen Konzentrationslager*: Eine politische Organisationsgeschichte. Hamburg: Hamburger Edition, 1999.",
          "PAXTON, Robert O. *Vichy France*: Old Guard and New Order, 1940–1944. New York: Alfred A. Knopf, 1972.",
          "PENDAS, Devin O. *The Frankfurt Auschwitz Trial, 1963–1965*: Genocide, History, and the Limits of the Law. Cambridge: Cambridge University Press, 2006.",
          "PEUKERT, Detlev. Inside Nazi Germany: Conformity, Opposition, and Racism in Everyday Life. New Haven: Yale University Press, 1987.",
          "PEUKERT, Detlev J. K. *Inside Nazi Germany: conformity, opposition, and racism in everyday life*. New Haven: Yale University Press, 1987.",
          "PHAYER, Michael. *The Catholic Church and the Holocaust, 1930–1965*. Bloomington: Indiana University Press, 2000.",
          "PINE, Lisa. *Nazi Family Policy, 1933–1945*. Oxford: Berg, 1997.",
          "PLANT, Richard. *The Pink Triangle*: The Nazi War against Homosexuals. New York: Henry Holt, 1986.",
          "POHL, Dieter. *Die Herrschaft der Wehrmacht*: Deutsche Militärbesatzung und einheimische Bevölkerung in der Sowjetunion 1941–1944. München: Oldenbourg, 2008.",
          "REESE, Dagmar. *Growing Up Female in Nazi Germany*. Ann Arbor: University of Michigan Press, 2006.",
          "RINGELHEIM, Joan. Women and the Holocaust: a reconsideration of research. *Signs: Journal of Women in Culture and Society*, Chicago, v. 10, n. 4, 1985.",
          "ROSEMAN, Mark. The Wannsee Conference and the Final Solution: A Reconsideration. London: Pimlico, 2002.",
          "RUPP, Leila J. *Mobilizing Women for War: German and American propaganda, 1939–1945*. Princeton: Princeton University Press, 1978.",
          "RYCHLAK, Ronald J. *Hitler, the War, and the Pope*. Huntington: Our Sunday Visitor, 2000.",
          "SAIDEL, Rochelle G. *The Jewish Women of Ravensbrück Concentration Camp*. Madison: University of Wisconsin Press, 2004.",
          "SANDER, Helke; JOHR, Barbara. *BeFreier und Befreite: Krieg, Vergewaltigungen, Kinder*. München: Kunstmann, 1992.",
          "SANTA SÉ; REICH ALEMÃO. Concordata entre a Santa Sé e o Reich Alemão (*Reichskonkordat*), assinada em Roma em 20 de julho de 1933. Cidade do Vaticano; Berlim, 1933.",
          "SCHOLDER, Klaus. *Die Kirchen und das Dritte Reich: Vorgeschichte und Zeit der Illusionen 1918–1934*. Frankfurt am Main: Propyläen, 1977.",
          "SCHOLL, Hans; SCHOLL, Sophie; SCHMORELL, Alexander; GRAF, Willi; PROBST, Christoph. Panfletos da Rosa Branca (*Flugblätter der Weissen Rose*), Munique, 1942–1943.",
          "SCHOLL, Inge. *The White Rose: Munich, 1942–1943*. 2. ed. Middletown: Wesleyan University Press, 1983.",
          "SHERMER, Michael; GROBMAN, Alex. *Denying History*: Who Says the Holocaust Never Happened and Why Do They Say It? Berkeley: University of California Press, 2000.",
          "SÍNODO CONFESSANTE DE BARMEN. Declaração Teológica de Barmen (*Theologische Erklärung von Barmen*), aprovada em 31 de maio de 1934. Barmen, 1934.",
          "SNYDER, Timothy. Bloodlands: Europe Between Hitler and Stalin. New York: Basic Books, 2010.",
          "SPOERER, Mark. *Forced Labor in the Third Reich, 1939-1945*. New York: Berghahn Books, 2010.",
          "SPOERER, Mark. *Zwangsarbeit unter dem Hakenkreuz*: Ausländische Zivilarbeiter, Kriegsgefangene und Häftlinge im Dritten Reich und im besetzten Europa 1939–1945. Stuttgart: Deutsche Verlags-Anstalt, 2001.",
          "STEPHENSON, Jill. *Women in Nazi Germany*. Harlow: Longman, 2001.",
          "STEPHENSON, Jill. *Women in Nazi Society*. London: Croom Helm, 1975.",
          "STONE, Dan. *Concentration Camps*: A Short History. Oxford: Oxford University Press, 2017.",
          "STONE, Dan. *Histories of the Holocaust*. Basingstoke: Palgrave Macmillan, 2010.",
          "STREIT, Christian. *Keine Kameraden*: Die Wehrmacht und die sowjetischen Kriegsgefangenen, 1941–1945. Stuttgart: Deutsche Verlags-Anstalt, 1978.",
          "STREIT, Christian. No Comrades: The Wehrmacht and the Soviet Prisoners of War, 1941–1945. London: Macmillan, 1978.",
          "TAYLOR, Telford. *The Anatomy of the Nuremberg Trials*: A Personal Memoir. New York: Alfred A. Knopf, 1992.",
          "TOOZE, Adam. The Wages of Destruction. London: Allen Lane, 2006.",
          "TOOZE, Adam. The Wages of Destruction: The Making and Breaking of the Nazi Economy. London: Allen Lane, 2006.",
          "TRIBUNAL MILITAR INTERNACIONAL. *Sentença de Nuremberg*, de 30 de setembro e 1º de outubro de 1946. Nuremberg, 1946. Julgamento dos principais dirigentes do regime por crimes contra a paz, crimes de guerra e crimes contra a humanidade.",
          "TURNER, Henry Ashby. *German Big Business and the Rise of Hitler*. Oxford: Oxford University Press, 1985.",
          "TURNER, Henry Ashby. *Hitler's Thirty Days to Power: January 1933*. Reading: Addison-Wesley, 1996.",
          "TUSA, Ann; TUSA, John. *The Nuremberg Trial*. London: Macmillan, 1983.",
          "UNITED STATES HOLOCAUST MEMORIAL MUSEUM. *Documenting Numbers of Victims of the Holocaust and Nazi Persecution*. Holocaust Encyclopedia. Washington, DC: United States Holocaust Memorial Museum, [s.d.].",
          "United States Holocaust Memorial Museum — Holocaust Encyclopedia.",
          "VIDAL-NAQUET, Pierre. *Assassins of Memory*: Essays on the Denial of the Holocaust. New York: Columbia University Press, 1992.",
          "WACHSMANN, Nikolaus. *KL: a history of the Nazi concentration camps*. New York: Farrar, Straus and Giroux, 2015.",
          "WEINBERG, Gerhard L. *A World at Arms: a global history of World War II*. Cambridge: Cambridge University Press, 1994.",
          "WEINDLING, Paul. Health, Race and German Politics between National Unification and Nazism, 1870–1945. Cambridge: Cambridge University Press, 1989.",
          "WEITZ, Eric D. *Weimar Germany: promise and tragedy*. Princeton: Princeton University Press, 2007.",
          "WEIZSÄCKER, Richard von. *Discurso por ocasião dos quarenta anos do fim da guerra na Europa*, de 8 de maio de 1985. Bonn: Presidência Federal da República Federal da Alemanha, 1985. Discurso que definiu o dia da derrota alemã como dia de libertação e nomeou publicamente os grupos de vítimas do regime.",
          "WELCH, David. *The Third Reich: politics and propaganda*. London: Routledge, 1993.",
          "WILDT, Michael. *An Uncompromising Generation: the Nazi leadership of the Reich Security Main Office*. Madison: University of Wisconsin Press, 2009.",
          "WOLF, Hubert. *Pope and Devil: The Vatican's Archives and the Third Reich*. Cambridge: Belknap Press of Harvard University Press, 2010.",
          "Yad Vashem — International Institute for Holocaust Research.",
          "ZIMMERMANN, Michael. *Rassenutopie und Genozid*: Die nationalsozialistische “Lösung der Zigeunerfrage”. Hamburg: Christians, 1996.",
          "ZUCCOTTI, Susan. *Under His Very Windows: the Vatican and the Holocaust in Italy*. New Haven: Yale University Press, 2000."
      ],
      "consensosAcademicos": "Consenso: ditadura racial totalitária, antissemitismo redentor como núcleo ideológico, Holocausto como genocídio sistemático de cerca de seis milhões de judeus, com faixas e métodos por grupo de vítimas.",
      "controversiasELimitacoesDasFontes": "Debates: intencionalistas × funcionalistas, Goldhagen × Browning, Pio XII, colaboração e empresas, números de roma/sinti e civis soviéticos, memória e negacionismo."
  },
  109: {
      "title": "CITAÇÕES E DOCUMENTOS — Social-Democracia e Democracia Liberal: Reformismo, Bem-Estar Social e Ordem Constitucional (1899–Presente)",
      "citations": [
          {
              "number": 1,
              "author": "Programa de Erfurt do Partido Social-Democrata da Alemanha (1891)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): SOZIALDEMOKRATISCHE PARTEI DEUTSCHLANDS. **Das Erfurter Programm**. Erfurt: Parteitag der SPD, 1891. Adotado no congresso de Erfurt, após o fim das leis antissocialistas de Bismarck, o programa combinava uma parte teórica redigida sobretudo por Karl Kautsky, de inspiração marxista, com reivindicações práticas imediatas: sufrágio universal, jornada de oito horas, proibição do trabalho infantil, imposto progressivo, educação laica e gratuita e proteção legal ao trabalho. Essa dualidade entre horizonte revolucionário e reformas cotidianas tornou-se a marca clássica da social-democracia europeia e",
              "source": "Programa de Erfurt do Partido Social-Democrata da Alemanha (1891)",
              "analise": "SOZIALDEMOKRATISCHE PARTEI DEUTSCHLANDS. **Das Erfurter Programm**. Erfurt: Parteitag der SPD, 1891. Adotado no congresso de Erfurt, após o fim das leis antissocialistas de Bismarck, o programa combinava uma parte teórica redigida sobretudo por Karl Kautsky, de inspiração marxista, com reivindicações práticas imediatas: sufrágio universal, jornada de oito horas, proibição do trabalho infantil, imposto progressivo, educação laica e gratuita e proteção legal ao trabalho. Essa dualidade entre horizonte revolucionário e reformas cotidianas tornou-se a marca clássica da social-democracia europeia e também a fonte da tensão que Bernstein depois denunciaria. O texto permite mostrar que, já em 1891, o partido disputava eleições e reformas dentro do Estado, sem abandonar a linguagem da superação do capitalismo. Pode ser consultado em tradução inglesa integral no Marxists.org e em edições alemãs dos programas do SPD."
          },
          {
              "number": 2,
              "author": "Eduard Bernstein, *Os pressupostos do socialismo e as tarefas da social-democracia* (1899)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): BERNSTEIN, Eduard. **Die Voraussetzungen des Sozialismus und die Aufgaben der Sozialdemokratie**. Stuttgart: J. H. W. Dietz, 1899. Publicado em inglês como *Evolutionary Socialism*, o livro sistematizou a revisão do marxismo ortodoxo: Bernstein sustentava que o capitalismo não caminhava para o colapso iminente, que as classes médias não desapareciam e que sindicatos, cooperativas e parlamento permitiam avançar gradualmente para o socialismo. Daí a fórmula de que o movimento é tudo e o objetivo final, nada, frequentemente citada contra ele. O documento é central para entender o revisionismo e a",
              "source": "Eduard Bernstein, *Os pressupostos do socialismo e as tarefas da social-democracia* (1899)",
              "analise": "BERNSTEIN, Eduard. **Die Voraussetzungen des Sozialismus und die Aufgaben der Sozialdemokratie**. Stuttgart: J. H. W. Dietz, 1899. Publicado em inglês como *Evolutionary Socialism*, o livro sistematizou a revisão do marxismo ortodoxo: Bernstein sustentava que o capitalismo não caminhava para o colapso iminente, que as classes médias não desapareciam e que sindicatos, cooperativas e parlamento permitiam avançar gradualmente para o socialismo. Daí a fórmula de que o movimento é tudo e o objetivo final, nada, frequentemente citada contra ele. O documento é central para entender o revisionismo e a resposta de Kautsky e Luxemburgo, bem como a prática reformista que o partido já exercia. A leitura deve distinguir a crítica empírica às previsões de Marx da proposta política gradualista. Texto primário em inglês, por capítulos, no Marxists.org; o original alemão está em edições da Dietz."
          },
          {
              "number": 3,
              "author": "Rosa Luxemburgo, *Reforma social ou revolução?* (1900)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): LUXEMBURGO, Rosa. **Sozialreform oder Revolution?**. Leipzig: Leipziger Volkszeitung, 1899; edição em livro, 1908. Escrito como resposta direta a Bernstein, o texto argumenta que reformas são meios de luta e de organização da classe trabalhadora, mas não substituem a conquista do poder político nem eliminam as contradições do capitalismo, que Luxemburgo considerava insuperáveis por via puramente gradual. A alternativa do título não opõe reforma e revolução como escolhas excludentes no cotidiano, e sim duas concepções de finalidade: adaptar-se à ordem existente ou usá-la como terreno de acumula",
              "source": "Rosa Luxemburgo, *Reforma social ou revolução?* (1900)",
              "analise": "LUXEMBURGO, Rosa. **Sozialreform oder Revolution?**. Leipzig: Leipziger Volkszeitung, 1899; edição em livro, 1908. Escrito como resposta direta a Bernstein, o texto argumenta que reformas são meios de luta e de organização da classe trabalhadora, mas não substituem a conquista do poder político nem eliminam as contradições do capitalismo, que Luxemburgo considerava insuperáveis por via puramente gradual. A alternativa do título não opõe reforma e revolução como escolhas excludentes no cotidiano, e sim duas concepções de finalidade: adaptar-se à ordem existente ou usá-la como terreno de acumulação de forças. É documento indispensável para não reduzir o debate a reformistas contra revolucionários caricaturais. A tradução inglesa, *Reform or Revolution*, está no Marxists.org, com introdução e capítulos; edições críticas modernas reúnem também os artigos de 1898–1899 na imprensa do partido."
          },
          {
              "number": 4,
              "author": "Declaração da bancada social-democrata na votação dos créditos de guerra (1914)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): SOZIALDEMOKRATISCHE PARTEI DEUTSCHLANDS. **Erklärung der sozialdemokratischen Reichstagsfraktion zu den Kriegskrediten**. Berlim: Reichstag, 4 ago. 1914. Lida por Hugo Haase, que internamente votara contra, a declaração aprovou por unanimidade aparente os créditos de guerra, invocando a defesa da pátria contra a Rússia czarista e a promessa de não abandonar o país na hora do perigo. Na reunião fechada da véspera, 14 deputados haviam se oposto, mas a disciplina de bancada impôs o voto único. O episódio simboliza a ruptura da Segunda Internacional, a trégua política interna e o início da cisão q",
              "source": "Declaração da bancada social-democrata na votação dos créditos de guerra (1914)",
              "analise": "SOZIALDEMOKRATISCHE PARTEI DEUTSCHLANDS. **Erklärung der sozialdemokratischen Reichstagsfraktion zu den Kriegskrediten**. Berlim: Reichstag, 4 ago. 1914. Lida por Hugo Haase, que internamente votara contra, a declaração aprovou por unanimidade aparente os créditos de guerra, invocando a defesa da pátria contra a Rússia czarista e a promessa de não abandonar o país na hora do perigo. Na reunião fechada da véspera, 14 deputados haviam se oposto, mas a disciplina de bancada impôs o voto único. O episódio simboliza a ruptura da Segunda Internacional, a trégua política interna e o início da cisão que levaria ao USPD e, depois, ao Partido Comunista. Consultar os protocolos do Reichstag e, como orientação secundária, o artigo de Paul Blackledge republicado no Marxists.org, sempre confrontando a declaração oficial com as atas internas do partido."
          },
          {
              "number": 5,
              "author": "Constituição da República de Weimar (1919)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): ALEMANHA. **Verfassung des Deutschen Reichs**. Weimar: Assembleia Nacional, 11 ago. 1919. Redigida principalmente por Hugo Preuß e assinada pelo presidente Friedrich Ebert, a primeira constituição democrática alemã combinava soberania popular, representação proporcional, igualdade jurídica das mulheres e um catálogo amplo de direitos fundamentais. Na seção da vida econômica, os artigos 151 a 165 subordinavam a ordem econômica à justiça social, previam função social da propriedade, socialização possível e conselhos de trabalhadores, desenhando um compromisso entre capitalismo e democracia socia",
              "source": "Constituição da República de Weimar (1919)",
              "analise": "ALEMANHA. **Verfassung des Deutschen Reichs**. Weimar: Assembleia Nacional, 11 ago. 1919. Redigida principalmente por Hugo Preuß e assinada pelo presidente Friedrich Ebert, a primeira constituição democrática alemã combinava soberania popular, representação proporcional, igualdade jurídica das mulheres e um catálogo amplo de direitos fundamentais. Na seção da vida econômica, os artigos 151 a 165 subordinavam a ordem econômica à justiça social, previam função social da propriedade, socialização possível e conselhos de trabalhadores, desenhando um compromisso entre capitalismo e democracia social. Ao mesmo tempo, o artigo 48 permitia ao presidente suspender direitos em emergência, cláusula depois explorada contra a própria República. Tradução inglesa selecionada, com resumo histórico, no Germanhistorydocs; para citação precisa, conferir o texto oficial alemão publicado no *Reichsgesetzblatt*, confrontando sempre tradução, artigo citado e contexto da Assembleia Nacional constituinte de Weimar."
          },
          {
              "number": 6,
              "author": "Per Albin Hansson e o discurso do Folkhemmet, a “casa do povo” (1928)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): HANSSON, Per Albin. **Folkhemmet**: discurso na segunda câmara do Riksdag. Estocolmo, 18 jan. 1928. Líder do Partido Social-Democrata sueco, Hansson apresentou a Suécia como uma casa comum em que não haveria privilegiados nem deserdados, nem favoritos nem enteados, e em que igualdade, consideração mútua e cooperação substituiriam as barreiras de classe. A metáfora do Folkhemmet deslocou a linguagem da luta de classes para a da comunidade nacional democrática, sem abandonar o objetivo de reduzir desigualdades por políticas públicas universais. É a chave simbólica do modelo sueco posterior: univ",
              "source": "Per Albin Hansson e o discurso do Folkhemmet, a “casa do povo” (1928)",
              "analise": "HANSSON, Per Albin. **Folkhemmet**: discurso na segunda câmara do Riksdag. Estocolmo, 18 jan. 1928. Líder do Partido Social-Democrata sueco, Hansson apresentou a Suécia como uma casa comum em que não haveria privilegiados nem deserdados, nem favoritos nem enteados, e em que igualdade, consideração mútua e cooperação substituiriam as barreiras de classe. A metáfora do Folkhemmet deslocou a linguagem da luta de classes para a da comunidade nacional democrática, sem abandonar o objetivo de reduzir desigualdades por políticas públicas universais. É a chave simbólica do modelo sueco posterior: universalismo, serviços públicos e compromisso entre capital e trabalho. O discurso deve ser lido junto ao acordo de Kohanden de 1932 e a Saltsjöbaden. Trechos e análises constam da historiografia do modelo nórdico e de artigos acadêmicos abertos sobre o plano Rehn-Meidner."
          },
          {
              "number": 7,
              "author": "John Maynard Keynes, *A teoria geral do emprego, do juro e da moeda* (1936)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): KEYNES, John Maynard. **The General Theory of Employment, Interest and Money**. Londres: Macmillan, 1936. Escrito após a Grande Depressão, o livro rompeu com a ideia de que mercados livres garantem pleno emprego: a demanda efetiva insuficiente poderia manter desemprego involuntário, cabendo ao Estado sustentar investimento e consumo por política fiscal e monetária. Keynes não era social-democrata, mas sua teoria forneceu a base macroeconômica do compromisso do pós-guerra, em que governos trabalhistas e social-democratas perseguiram pleno emprego sem nacionalizar toda a economia. Também fundame",
              "source": "John Maynard Keynes, *A teoria geral do emprego, do juro e da moeda* (1936)",
              "analise": "KEYNES, John Maynard. **The General Theory of Employment, Interest and Money**. Londres: Macmillan, 1936. Escrito após a Grande Depressão, o livro rompeu com a ideia de que mercados livres garantem pleno emprego: a demanda efetiva insuficiente poderia manter desemprego involuntário, cabendo ao Estado sustentar investimento e consumo por política fiscal e monetária. Keynes não era social-democrata, mas sua teoria forneceu a base macroeconômica do compromisso do pós-guerra, em que governos trabalhistas e social-democratas perseguiram pleno emprego sem nacionalizar toda a economia. Também fundamentou, décadas depois, as críticas neoliberais à inflação e ao endividamento. A ficha do exemplar de 1936 e opções de leitura estão no archive.org; para estudo, preferir as edições dos *Collected Writings* de Keynes, da Macmillan e da Royal Economic Society."
          },
          {
              "number": 8,
              "author": "Acordo de Saltsjöbaden entre LO e SAF (1938)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): LANDSORGANISATIONEN; SVENSKA ARBETSGIVAREFÖRENINGEN. **Saltsjöbadsavtalet** [Acordo de Saltsjöbaden]. Saltsjöbaden, 20 dez. 1938. Assinado pela confederação sindical LO e pela confederação patronal SAF, o acordo regulou negociação coletiva, mediação e limites ao conflito industrial, consagrando a norma de que as partes do mercado de trabalho acertam suas regras sem interferência direta do governo. Nascia o “espírito de Saltsjöbaden”: sindicatos fortes e centralizados, empregadores organizados e previsibilidade para a política econômica social-democrata. O acordo não eliminou o conflito de clas",
              "source": "Acordo de Saltsjöbaden entre LO e SAF (1938)",
              "analise": "LANDSORGANISATIONEN; SVENSKA ARBETSGIVAREFÖRENINGEN. **Saltsjöbadsavtalet** [Acordo de Saltsjöbaden]. Saltsjöbaden, 20 dez. 1938. Assinado pela confederação sindical LO e pela confederação patronal SAF, o acordo regulou negociação coletiva, mediação e limites ao conflito industrial, consagrando a norma de que as partes do mercado de trabalho acertam suas regras sem interferência direta do governo. Nascia o “espírito de Saltsjöbaden”: sindicatos fortes e centralizados, empregadores organizados e previsibilidade para a política econômica social-democrata. O acordo não eliminou o conflito de classes, mas o institucionalizou, e suas regras foram atualizadas ao longo do tempo, com alterações ainda em 2022. Dados básicos, foto da assinatura e referências suecas estão no verbete enciclopédico aberto; o texto histórico integral deve ser buscado nos arquivos da LO e em edições suecas do acordo principal."
          },
          {
              "number": 9,
              "author": "William Beveridge, *Seguro social e serviços afins* — o Relatório Beveridge (1942)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): BEVERIDGE, William. **Social Insurance and Allied Services**: report by Sir William Beveridge. Londres: His Majesty’s Stationery Office, 1942. Cmd. 6404. Apresentado em plena Segunda Guerra Mundial, o relatório propôs atacar os cinco gigantes — carência, doença, ignorância, miséria habitacional e ociosidade — com seguro social abrangente, abonos familiares, pleno emprego e serviço nacional de saúde. Beveridge, liberal de formação, ofereceu o desenho técnico que o governo trabalhista de Attlee converteria em Estado de bem-estar do berço ao túmulo. A recepção popular foi enorme, com centenas de ",
              "source": "William Beveridge, *Seguro social e serviços afins* — o Relatório Beveridge (1942)",
              "analise": "BEVERIDGE, William. **Social Insurance and Allied Services**: report by Sir William Beveridge. Londres: His Majesty’s Stationery Office, 1942. Cmd. 6404. Apresentado em plena Segunda Guerra Mundial, o relatório propôs atacar os cinco gigantes — carência, doença, ignorância, miséria habitacional e ociosidade — com seguro social abrangente, abonos familiares, pleno emprego e serviço nacional de saúde. Beveridge, liberal de formação, ofereceu o desenho técnico que o governo trabalhista de Attlee converteria em Estado de bem-estar do berço ao túmulo. A recepção popular foi enorme, com centenas de milhares de exemplares vendidos até 1944, apesar do receio inicial do governo Churchill. O National Archives guarda o arquivo PREM 4/89/2 e publica material educativo com trechos; o relatório integral deve ser consultado na edição oficial de 1942."
          },
          {
              "number": 10,
              "author": "Declaração de Filadélfia da Organização Internacional do Trabalho (1944)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): ORGANIZAÇÃO INTERNACIONAL DO TRABALHO. **Declaração referente aos fins e objetivos da Organização Internacional do Trabalho**. Filadélfia: Conferência Internacional do Trabalho, 10 maio 1944. A declaração afirmou que trabalho não é mercadoria, que a pobreza em qualquer lugar constitui perigo para a prosperidade de todos e que todos os seres humanos têm direito ao bem-estar material e ao desenvolvimento espiritual em liberdade, dignidade e segurança econômica. Incorporada depois como anexo à Constituição da OIT, ela ligou pleno emprego, seguridade social e direitos trabalhistas à ordem internac",
              "source": "Declaração de Filadélfia da Organização Internacional do Trabalho (1944)",
              "analise": "ORGANIZAÇÃO INTERNACIONAL DO TRABALHO. **Declaração referente aos fins e objetivos da Organização Internacional do Trabalho**. Filadélfia: Conferência Internacional do Trabalho, 10 maio 1944. A declaração afirmou que trabalho não é mercadoria, que a pobreza em qualquer lugar constitui perigo para a prosperidade de todos e que todos os seres humanos têm direito ao bem-estar material e ao desenvolvimento espiritual em liberdade, dignidade e segurança econômica. Incorporada depois como anexo à Constituição da OIT, ela ligou pleno emprego, seguridade social e direitos trabalhistas à ordem internacional do pós-guerra, muito além do europeu. É documento-chave para mostrar que o Estado de bem-estar teve também uma dimensão normativa global, e não apenas nacional. O texto integral autenticado está no PDF oficial da OIT, em edição comemorativa dos oitenta anos da declaração."
          },
          {
              "number": 11,
              "author": "Partido Trabalhista britânico, manifesto *Let Us Face the Future* (1945)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): LABOUR PARTY. **Let Us Face the Future**: a declaration of Labour policy for the consideration of the nation. Londres: Labour Party, 1945. Manifesto da eleição que deu a Clement Attlee maioria esmagadora, o documento prometia nacionalizar setores básicos, planejar a reconstrução, garantir pleno emprego e implantar a seguridade social proposta por Beveridge, incluindo serviço de saúde. Diferente dos programas continentais de inspiração marxista, combinava linguagem socialista moderada, patriotismo do pós-guerra e compromisso parlamentar. É a ponte entre o relatório técnico de 1942 e as leis de ",
              "source": "Partido Trabalhista britânico, manifesto *Let Us Face the Future* (1945)",
              "analise": "LABOUR PARTY. **Let Us Face the Future**: a declaration of Labour policy for the consideration of the nation. Londres: Labour Party, 1945. Manifesto da eleição que deu a Clement Attlee maioria esmagadora, o documento prometia nacionalizar setores básicos, planejar a reconstrução, garantir pleno emprego e implantar a seguridade social proposta por Beveridge, incluindo serviço de saúde. Diferente dos programas continentais de inspiração marxista, combinava linguagem socialista moderada, patriotismo do pós-guerra e compromisso parlamentar. É a ponte entre o relatório técnico de 1942 e as leis de 1946–1948. A leitura deve notar tanto as nacionalizações quanto os limites: austeridade, escassez de divisas e dependência de empréstimos norte-americanos. Texto transcrito, com cortes indicados, na coleção de fontes da Fordham University; o panfleto original consta de arquivos e bibliotecas britânicas."
          },
          {
              "number": 12,
              "author": "National Health Service Act — lei de criação do NHS (1946)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): REINO UNIDO. **National Health Service Act 1946**. Londres: His Majesty’s Stationery Office, 1946. 9 & 10 Geo. 6, c. 81. Aprovada sob o ministro da Saúde Aneurin Bevan, a lei nacionalizou hospitais e criou um serviço de saúde universal, gratuito no ponto de uso e financiado por impostos, inaugurado em 5 de julho de 1948. Para vencer a oposição da Associação Médica Britânica, o governo fez concessões: clínicos gerais seguiram como profissionais independentes contratados e consultores puderam manter prática privada limitada. O NHS tornou-se o símbolo mais duradouro do Estado de bem-estar britâni",
              "source": "National Health Service Act — lei de criação do NHS (1946)",
              "analise": "REINO UNIDO. **National Health Service Act 1946**. Londres: His Majesty’s Stationery Office, 1946. 9 & 10 Geo. 6, c. 81. Aprovada sob o ministro da Saúde Aneurin Bevan, a lei nacionalizou hospitais e criou um serviço de saúde universal, gratuito no ponto de uso e financiado por impostos, inaugurado em 5 de julho de 1948. Para vencer a oposição da Associação Médica Britânica, o governo fez concessões: clínicos gerais seguiram como profissionais independentes contratados e consultores puderam manter prática privada limitada. O NHS tornou-se o símbolo mais duradouro do Estado de bem-estar britânico e o exemplo clássico de universalismo social-democrata, mesmo sob governos conservadores posteriores. A ficha oficial e a referência de catálogo estão no Parlamento britânico; o texto legal deve ser consultado nas coleções oficiais de legislação do Reino Unido."
          },
          {
              "number": 13,
              "author": "T. H. Marshall, *Cidadania e classe social* (1950)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): MARSHALL, T. H. **Citizenship and Social Class and Other Essays**. Cambridge: Cambridge University Press, 1950. Nas conferências que dão título ao livro, Marshall distinguiu direitos civis, políticos e sociais como dimensões históricas da cidadania: depois das liberdades do século XVIII e do voto do século XIX, o século XX acrescentaria educação, saúde e seguridade como direitos do cidadão. A tese não era um programa partidário, mas deu linguagem teórica ao Estado de bem-estar e à ideia de que desigualdade de classe pode ser modificada sem abolir o mercado. Críticas posteriores apontaram o esq",
              "source": "T. H. Marshall, *Cidadania e classe social* (1950)",
              "analise": "MARSHALL, T. H. **Citizenship and Social Class and Other Essays**. Cambridge: Cambridge University Press, 1950. Nas conferências que dão título ao livro, Marshall distinguiu direitos civis, políticos e sociais como dimensões históricas da cidadania: depois das liberdades do século XVIII e do voto do século XIX, o século XX acrescentaria educação, saúde e seguridade como direitos do cidadão. A tese não era um programa partidário, mas deu linguagem teórica ao Estado de bem-estar e à ideia de que desigualdade de classe pode ser modificada sem abolir o mercado. Críticas posteriores apontaram o esquematismo da sequência e a pouca atenção a gênero, raça e império. A ficha da edição de 1950 está no Google Books; o ensaio foi republicado em coletâneas amplamente disponíveis em bibliotecas universitárias."
          },
          {
              "number": 14,
              "author": "Declaração de Frankfurt da Internacional Socialista (1951)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): INTERNACIONAL SOCIALISTA. **Aims and Tasks of Democratic Socialism**. Frankfurt am Main: Congresso da Internacional Socialista, 1951. Adotada no congresso fundador da Internacional Socialista do pós-guerra, com trinta partidos participantes, a declaração definiu o socialismo democrático pela liberdade, pela democracia pluralista e pelos direitos econômicos e sociais, repudiando tanto o capitalismo sem controle quanto o comunismo de partido único. Defendeu economia mista, planejamento democrático, seguridade social e cooperação internacional sob a ONU. É o documento que separa programaticamente",
              "source": "Declaração de Frankfurt da Internacional Socialista (1951)",
              "analise": "INTERNACIONAL SOCIALISTA. **Aims and Tasks of Democratic Socialism**. Frankfurt am Main: Congresso da Internacional Socialista, 1951. Adotada no congresso fundador da Internacional Socialista do pós-guerra, com trinta partidos participantes, a declaração definiu o socialismo democrático pela liberdade, pela democracia pluralista e pelos direitos econômicos e sociais, repudiando tanto o capitalismo sem controle quanto o comunismo de partido único. Defendeu economia mista, planejamento democrático, seguridade social e cooperação internacional sob a ONU. É o documento que separa programaticamente a social-democracia ocidental do bloco soviético no início da Guerra Fria. Deve ser lido ao lado de Bad Godesberg, que oito anos depois fez movimento semelhante no plano nacional alemão. O texto integral oficial em inglês está no site da Internacional Socialista, na página do congresso de Frankfurt."
          },
          {
              "number": 15,
              "author": "Programa de Bad Godesberg do SPD (1959)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): SOZIALDEMOKRATISCHE PARTEI DEUTSCHLANDS. **Grundsatzprogramm der Sozialdemokratischen Partei Deutschlands**. Bad Godesberg: Congresso extraordinário do SPD, 1959. O programa abandonou o marxismo como doutrina oficial e definiu o socialismo democrático pelos valores de liberdade, justiça e solidariedade, enraizados na ética cristã, no humanismo e na filosofia clássica. Na economia, aceitou mercado e propriedade privada com a fórmula “concorrência tanto quanto possível, planejamento tanto quanto necessário”, defendendo pleno emprego, seguridade social e cogestão. A virada permitiu ao SPD disputa",
              "source": "Programa de Bad Godesberg do SPD (1959)",
              "analise": "SOZIALDEMOKRATISCHE PARTEI DEUTSCHLANDS. **Grundsatzprogramm der Sozialdemokratischen Partei Deutschlands**. Bad Godesberg: Congresso extraordinário do SPD, 1959. O programa abandonou o marxismo como doutrina oficial e definiu o socialismo democrático pelos valores de liberdade, justiça e solidariedade, enraizados na ética cristã, no humanismo e na filosofia clássica. Na economia, aceitou mercado e propriedade privada com a fórmula “concorrência tanto quanto possível, planejamento tanto quanto necessário”, defendendo pleno emprego, seguridade social e cogestão. A virada permitiu ao SPD disputar o eleitorado médio e chegar ao governo em 1966–1969, mas também é criticada como renúncia à transformação estrutural. Texto integral em alemão no portal 1000dokumente e em PDF do CVCE, com fonte no protocolo do congresso e no arquivo da Fundação Friedrich Ebert, instituição ligada historicamente à memória documental e à formação política do partido."
          },
          {
              "number": 16,
              "author": "Olof Palme, discurso de encerramento do congresso do SAP (1969)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): PALME, Olof. **Speech at the conclusion of the Party Congress**. Estocolmo: Sveriges socialdemokratiska arbetareparti, 4 out. 1969. Publicado em folheto em 1970, ao assumir a liderança após Tage Erlander, Palme recusou a ideia de mudança radical por vontade de um líder: a política social-democrata nasceria do movimento, dos sindicatos e do debate democrático interno. Ao mesmo tempo, defendeu continuar reformando passo a passo, com base nos avanços dos anos 1960 em educação, moradia, pensões e seguridade social, e com economia em expansão e finanças públicas firmes. O discurso condensa o estilo",
              "source": "Olof Palme, discurso de encerramento do congresso do SAP (1969)",
              "analise": "PALME, Olof. **Speech at the conclusion of the Party Congress**. Estocolmo: Sveriges socialdemokratiska arbetareparti, 4 out. 1969. Publicado em folheto em 1970, ao assumir a liderança após Tage Erlander, Palme recusou a ideia de mudança radical por vontade de um líder: a política social-democrata nasceria do movimento, dos sindicatos e do debate democrático interno. Ao mesmo tempo, defendeu continuar reformando passo a passo, com base nos avanços dos anos 1960 em educação, moradia, pensões e seguridade social, e com economia em expansão e finanças públicas firmes. O discurso condensa o estilo sueco de radicalismo gradual e segurança social. O PDF do folheto está no arquivo do movimento operário sueco, Arbetarrörelsens arkiv, com direitos da família Palme; a digitalização tem OCR imperfeito."
          },
          {
              "number": 17,
              "author": "Willy Brandt, declaração de governo “Ousar mais democracia” e Ostpolitik (1969)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): BRANDT, Willy. **Regierungserklärung des Bundeskanzlers Willy Brandt**. Bonn: Deutscher Bundestag, 28 out. 1969. Na primeira declaração de um chanceler social-democrata da República Federal, Brandt prometeu “ousar mais democracia”, ampliar participação e direitos sociais e, na política externa, reconhecer a existência de dois Estados alemães dentro de uma mesma nação, buscando coexistência ordenada com a Alemanha Oriental e entendimento com a Europa do Leste, sem abandonar a OTAN. Nascia a Ostpolitik, que lhe valeria o Nobel da Paz de 1971. O documento articula reforma interna e distensão exte",
              "source": "Willy Brandt, declaração de governo “Ousar mais democracia” e Ostpolitik (1969)",
              "analise": "BRANDT, Willy. **Regierungserklärung des Bundeskanzlers Willy Brandt**. Bonn: Deutscher Bundestag, 28 out. 1969. Na primeira declaração de um chanceler social-democrata da República Federal, Brandt prometeu “ousar mais democracia”, ampliar participação e direitos sociais e, na política externa, reconhecer a existência de dois Estados alemães dentro de uma mesma nação, buscando coexistência ordenada com a Alemanha Oriental e entendimento com a Europa do Leste, sem abandonar a OTAN. Nascia a Ostpolitik, que lhe valeria o Nobel da Paz de 1971. O documento articula reforma interna e distensão externa como duas faces do mesmo projeto. Trechos traduzidos, com referência às páginas do protocolo do Bundestag, estão no Germanhistorydocs; o texto integral consta dos protocolos parlamentares alemães digitalizados, que permitem conferir promessas sociais, política externa e reações imediatas da oposição democrata-cristã no debate."
          },
          {
              "number": 18,
              "author": "John Rawls, *Uma teoria da justiça* (1971)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): RAWLS, John. **A Theory of Justice**. Cambridge, MA: Harvard University Press, 1971. Rawls propôs pensar princípios de justiça a partir de uma posição original sob véu de ignorância: liberdades básicas iguais para todos e desigualdades econômicas apenas quando beneficiam os menos favorecidos, pelo princípio da diferença, com igualdade equitativa de oportunidades. Embora liberal e não social-democrata, o livro forneceu a justificativa filosófica mais influente para redistribuição, Estado de bem-estar e limites morais ao mercado no debate anglo-saxão posterior. Também recebeu críticas de comunit",
              "source": "John Rawls, *Uma teoria da justiça* (1971)",
              "analise": "RAWLS, John. **A Theory of Justice**. Cambridge, MA: Harvard University Press, 1971. Rawls propôs pensar princípios de justiça a partir de uma posição original sob véu de ignorância: liberdades básicas iguais para todos e desigualdades econômicas apenas quando beneficiam os menos favorecidos, pelo princípio da diferença, com igualdade equitativa de oportunidades. Embora liberal e não social-democrata, o livro forneceu a justificativa filosófica mais influente para redistribuição, Estado de bem-estar e limites morais ao mercado no debate anglo-saxão posterior. Também recebeu críticas de comunitaristas, marxistas, feministas e de Amartya Sen, que deslocou o foco de bens primários para capacitações. O verbete acadêmico da *Stanford Encyclopedia of Philosophy* resume a obra e as objeções; a edição revista de 1999 deve ser indicada quando for a utilizada."
          },
          {
              "number": 19,
              "author": "François Mitterrand, discurso de investidura presidencial (1981)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): MITTERRAND, François. **Allocution lors de la cérémonie d’investiture**. Paris: Palácio do Élysée, 21 maio 1981. Ao tomar posse após vencer Valéry Giscard d’Estaing, Mitterrand apresentou sua vitória como terceira etapa de um caminho aberto pela Frente Popular e pela Libertação, prometendo realizar a nova aliança do socialismo e da liberdade e fazer a maioria política coincidir com a maioria social. O discurso, com homenagem a Jean Jaurès, Jean Moulin e Victor Schoelcher no Panthéon, legitimava simbolicamente o programa de nacionalizações, descentralização e reformas sociais do primeiro govern",
              "source": "François Mitterrand, discurso de investidura presidencial (1981)",
              "analise": "MITTERRAND, François. **Allocution lors de la cérémonie d’investiture**. Paris: Palácio do Élysée, 21 maio 1981. Ao tomar posse após vencer Valéry Giscard d’Estaing, Mitterrand apresentou sua vitória como terceira etapa de um caminho aberto pela Frente Popular e pela Libertação, prometendo realizar a nova aliança do socialismo e da liberdade e fazer a maioria política coincidir com a maioria social. O discurso, com homenagem a Jean Jaurès, Jean Moulin e Victor Schoelcher no Panthéon, legitimava simbolicamente o programa de nacionalizações, descentralização e reformas sociais do primeiro governo socialista da Quinta República. Dois anos depois, a virada da austeridade mostraria os limites externos desse projeto. O texto oficial, junto ao discurso de investidura de 1988, está no site do Élysée, permitindo comparar a promessa de ruptura de 1981 com a linguagem de unidade nacional do segundo mandato."
          },
          {
              "number": 20,
              "author": "Felipe González, discurso de investidura como presidente do Governo espanhol (1982)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): GONZÁLEZ MÁRQUEZ, Felipe. **Discurso de investidura**. Madri: Congreso de los Diputados, 30 nov. 1982. Após a vitória socialista de outubro de 1982, a primeira de um partido de esquerda na Espanha democrática desde a Guerra Civil, González apresentou um programa de mudança, modernização, defesa das liberdades e integração europeia, já distante do marxismo que o PSOE abandonara como definição oficial em 1979. Os governos seguintes expandiram saúde e educação públicas e consolidaram a democracia, mas também promoveram reconversão industrial, flexibilização e conflito aberto com os sindicatos na ",
              "source": "Felipe González, discurso de investidura como presidente do Governo espanhol (1982)",
              "analise": "GONZÁLEZ MÁRQUEZ, Felipe. **Discurso de investidura**. Madri: Congreso de los Diputados, 30 nov. 1982. Após a vitória socialista de outubro de 1982, a primeira de um partido de esquerda na Espanha democrática desde a Guerra Civil, González apresentou um programa de mudança, modernização, defesa das liberdades e integração europeia, já distante do marxismo que o PSOE abandonara como definição oficial em 1979. Os governos seguintes expandiram saúde e educação públicas e consolidaram a democracia, mas também promoveram reconversão industrial, flexibilização e conflito aberto com os sindicatos na greve geral de 1988. O documento marca a social-democracia mediterrânea de modernização europeia. A biografia oficial e os marcos eleitorais estão na Presidência do Governo espanhol; o discurso integral consta do *Diario de Sesiones* do Congresso."
          },
          {
              "number": 21,
              "author": "Gøsta Esping-Andersen, *Os três mundos do capitalismo de bem-estar* (1990)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): ESPING-ANDERSEN, Gøsta. **The Three Worlds of Welfare Capitalism**. Princeton: Princeton University Press, 1990. O livro classificou os regimes de bem-estar em liberal, conservador-corporativo e social-democrata, conforme o grau de desmercadorização — isto é, quanto a pessoa pode viver sem depender da venda de sua força de trabalho — e de estratificação social produzida pelas políticas. O regime social-democrata, exemplificado pela Escandinávia, combinaria universalismo, serviços públicos amplos e igualdade promovida pelo Estado. A tipologia tornou-se referência obrigatória e também alvo de cr",
              "source": "Gøsta Esping-Andersen, *Os três mundos do capitalismo de bem-estar* (1990)",
              "analise": "ESPING-ANDERSEN, Gøsta. **The Three Worlds of Welfare Capitalism**. Princeton: Princeton University Press, 1990. O livro classificou os regimes de bem-estar em liberal, conservador-corporativo e social-democrata, conforme o grau de desmercadorização — isto é, quanto a pessoa pode viver sem depender da venda de sua força de trabalho — e de estratificação social produzida pelas políticas. O regime social-democrata, exemplificado pela Escandinávia, combinaria universalismo, serviços públicos amplos e igualdade promovida pelo Estado. A tipologia tornou-se referência obrigatória e também alvo de críticas feministas pela pouca atenção ao trabalho de cuidado e às famílias. É documento teórico central para comparar modelos sem reduzir tudo a gasto social. Ficha, resumo e sumário da edição de 1990 estão no Google Books; o texto integral exige biblioteca ou edição comercial."
          },
          {
              "number": 22,
              "author": "Norberto Bobbio, *Direita e esquerda* (1994)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): BOBBIO, Norberto. **Destra e sinistra: ragioni e significati di una distinzione politica**. Roma: Donzelli, 1994. Escrito após a queda do Muro de Berlim e a crise dos partidos italianos, o ensaio defendeu que a distinção entre direita e esquerda continua válida e se organiza sobretudo pela atitude diante da igualdade: a esquerda tende a considerar as desigualdades sociais mais artificiais e removíveis, a direita, mais naturais ou inevitáveis. Bobbio, socialista liberal, também separou extremistas de moderados pelo respeito ou não à democracia. O texto ajuda a discutir a identidade social-democ",
              "source": "Norberto Bobbio, *Direita e esquerda* (1994)",
              "analise": "BOBBIO, Norberto. **Destra e sinistra: ragioni e significati di una distinzione politica**. Roma: Donzelli, 1994. Escrito após a queda do Muro de Berlim e a crise dos partidos italianos, o ensaio defendeu que a distinção entre direita e esquerda continua válida e se organiza sobretudo pela atitude diante da igualdade: a esquerda tende a considerar as desigualdades sociais mais artificiais e removíveis, a direita, mais naturais ou inevitáveis. Bobbio, socialista liberal, também separou extremistas de moderados pelo respeito ou não à democracia. O texto ajuda a discutir a identidade social-democrata quando o anticomunismo deixou de defini-la. A tradução inglesa, *Left and Right*, saiu pela University of Chicago Press em 1996; ficha e sumário estão no Google Books, devendo citar-se o original italiano para a polêmica de origem."
          },
          {
              "number": 23,
              "author": "Tony Blair e Anthony Giddens, a terceira via (1998)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): BLAIR, Tony. **The Third Way: new politics for the new century**. Londres: Fabian Society, 1998. GIDDENS, Anthony. **The Third Way: the renewal of social democracy**. Cambridge: Polity Press, 1998. O panfleto de Blair e o livro de Giddens formularam a renovação trabalhista após os anos Thatcher: aceitar economia de mercado globalizada, mas investir em educação, empregabilidade, inclusão social e modernização do Estado, substituindo redistribuição clássica por igualdade de oportunidades. A proposta influenciou governos de centro-esquerda na Europa e foi criticada por esvaziar o socialismo, apro",
              "source": "Tony Blair e Anthony Giddens, a terceira via (1998)",
              "analise": "BLAIR, Tony. **The Third Way: new politics for the new century**. Londres: Fabian Society, 1998. GIDDENS, Anthony. **The Third Way: the renewal of social democracy**. Cambridge: Polity Press, 1998. O panfleto de Blair e o livro de Giddens formularam a renovação trabalhista após os anos Thatcher: aceitar economia de mercado globalizada, mas investir em educação, empregabilidade, inclusão social e modernização do Estado, substituindo redistribuição clássica por igualdade de oportunidades. A proposta influenciou governos de centro-esquerda na Europa e foi criticada por esvaziar o socialismo, aproximar-se do neoliberalismo e subestimar desigualdade de riqueza e poder. Os dois textos devem ser lidos juntos e contra os resultados sociais dos governos Blair. Comentário crítico com citações do panfleto está no site *Chartist*; os textos integrais constam das edições da Fabian Society e da Polity."
          },
          {
              "number": 24,
              "author": "Amartya Sen, *Desenvolvimento como liberdade* (1999)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): SEN, Amartya. **Development as Freedom**. Nova York: Alfred A. Knopf, 1999. Sen argumentou que desenvolvimento deve ser avaliado pela expansão das liberdades reais das pessoas — suas capacitações de ser e fazer — e não apenas por renda ou crescimento do produto. Pobreza é privação de capacitações, e democracia, educação, saúde e direitos das mulheres são fins e meios do desenvolvimento. A obra dialoga criticamente com Rawls e oferece fundamento para políticas sociais universais que vão além de transferências monetárias, influenciando relatórios do Programa das Nações Unidas para o Desenvolvime",
              "source": "Amartya Sen, *Desenvolvimento como liberdade* (1999)",
              "analise": "SEN, Amartya. **Development as Freedom**. Nova York: Alfred A. Knopf, 1999. Sen argumentou que desenvolvimento deve ser avaliado pela expansão das liberdades reais das pessoas — suas capacitações de ser e fazer — e não apenas por renda ou crescimento do produto. Pobreza é privação de capacitações, e democracia, educação, saúde e direitos das mulheres são fins e meios do desenvolvimento. A obra dialoga criticamente com Rawls e oferece fundamento para políticas sociais universais que vão além de transferências monetárias, influenciando relatórios do Programa das Nações Unidas para o Desenvolvimento. Sen recebera o Nobel de Economia em 1998 por contribuições à economia do bem-estar, cuja ficha oficial está no site do Prêmio Nobel. O livro integral está em edições comerciais e bibliotecas universitárias."
          },
          {
              "number": 25,
              "author": "Agenda 2010 e as reformas Hartz do mercado de trabalho alemão (2003–2005)",
              "category": "Documento primário comentado — expansão capítulo 9",
              "quoteText": "Síntese atribuída (sem citação literal sem página conferida): ALEMANHA. **Gesetze für moderne Dienstleistungen am Arbeitsmarkt** [Leis Hartz I–IV]. Berlim: Bundesgesetzblatt, 2002–2005. SCHRÖDER, Gerhard. **Agenda 2010**: declaração de governo. Berlim: Deutscher Bundestag, 14 mar. 2003. Sob o chanceler social-democrata Gerhard Schröder, as reformas Hartz reorganizaram a agência de emprego, ampliaram trabalho temporário e de baixa remuneração e, com a lei Hartz IV, fundiram assistência ao desemprego e ajuda social em benefício mais restrito e condicionado. O objetivo declarado era reduzir desemprego estrutural e ativar beneficiários; os efeitos incluíram ",
              "source": "Agenda 2010 e as reformas Hartz do mercado de trabalho alemão (2003–2005)",
              "analise": "ALEMANHA. **Gesetze für moderne Dienstleistungen am Arbeitsmarkt** [Leis Hartz I–IV]. Berlim: Bundesgesetzblatt, 2002–2005. SCHRÖDER, Gerhard. **Agenda 2010**: declaração de governo. Berlim: Deutscher Bundestag, 14 mar. 2003. Sob o chanceler social-democrata Gerhard Schröder, as reformas Hartz reorganizaram a agência de emprego, ampliaram trabalho temporário e de baixa remuneração e, com a lei Hartz IV, fundiram assistência ao desemprego e ajuda social em benefício mais restrito e condicionado. O objetivo declarado era reduzir desemprego estrutural e ativar beneficiários; os efeitos incluíram queda do desemprego nos anos seguintes e crescimento de trabalho precário e pobreza relativa, com forte custo eleitoral para o SPD. Avaliação institucional da OCDE está em documento de trabalho aberto de 2012; os textos legais constam do boletim oficial federal alemão."
          }
      ],
      "syntheses": [
          {
              "number": 1,
              "authorOrSchool": "Tese examinada — conquista real e reversível",
              "synthesisText": "Síntese atribuída: a transformação gradual via democracia produziu os mais amplos sistemas de direitos sociais conhecidos, mas depende de crescimento, pleno emprego, organização sindical e legitimidade fiscal, condições não garantidas depois de 1970 e de 2008.",
              "supportingReference": "Ver referências consolidadas do capítulo e caixa de tese."
          },
          {
              "number": 2,
              "authorOrSchool": "Escandinávia como prova e limite",
              "synthesisText": "Síntese atribuída: o modelo nórdico prova a possibilidade de universalismo com mercado aberto, mas foi reformado nos anos 1990 e pressionado por envelhecimento, migração e competição tributária; não é destino transferível sem instituições.",
              "supportingReference": "Ver referências consolidadas do capítulo."
          },
          {
              "number": 3,
              "authorOrSchool": "Dados e método",
              "synthesisText": "Síntese atribuída: gasto social, pobreza, Gini e densidade sindical só têm sentido com faixa, método, período, território e fonte, distinguindo gasto público de total e limiares de pobreza relativa.",
              "supportingReference": "Ver referências consolidadas do capítulo."
          }
      ],
      "methodologicalNote": "Citações literais só com página conferida; sem página, síntese atribuída rotulada. Números disputados com faixa, método, período e território. Links verificados ficam em verifiedLinksDatabase (tópico 109).",
      "consolidatedReferences": [
          "ABOU-CHADI, Tarik. Niche party success and mainstream party policy shifts: how green and radical right parties differ in their impact. *British Journal of Political Science*, Cambridge, 2016.",
          "ABOU-CHADI, Tarik; WAGNER, Markus. The electoral appeal of party strategies in postindustrial societies: when can the mainstream left succeed? *The Journal of Politics*, Chicago, 2019.",
          "ALEMANHA. *Constituição do Reich Alemão (Constituição de Weimar)*. Weimar, 1919.",
          "ALTO COMISSARIADO DAS NAÇÕES UNIDAS PARA OS REFUGIADOS. *Global trends: forced displacement*. Genebra: ACNUR, 2024.",
          "ANDERSON, Bridget. *Doing the dirty work? The global politics of domestic labour*. Londres: Zed Books, 2000.",
          "ARTS, Wil; GELISSEN, John. *Three worlds of welfare capitalism or more? A state-of-the-art report*. Londres: Journal of European Social Policy, 2002.",
          "ATKINSON, Anthony B. *Inequality: what can be done?* Cambridge, MA: Harvard University Press, 2015.",
          "AUTOR, David H.; DORN, David; HANSON, Gordon H. The China shock: learning from labor-market adjustment to large changes in trade. *Annual Review of Economics*, Palo Alto, 2016.",
          "BALDWIN, Peter. *The Politics of Social Solidarity*: class bases of the European welfare state, 1875-1975. Cambridge: Cambridge University Press, 1990.",
          "BAMBRA, Clare. Worlds of welfare and the health care discrepancy. *Social Policy and Society*, Cambridge, 2005.",
          "BANCO MUNDIAL. *World Development Indicators*. Washington, DC: Banco Mundial, 2024.",
          "BEBEL, August; LIEBKNECHT, Wilhelm. *Programa de Erfurt*. Erfurt: Partido Social-Democrata da Alemanha, 1891.",
          "BERGH, Andreas; BJØRNSKOV, Christian. Historical trust levels predict the current size of the welfare state. *Kyklos*, Oxford, v. 64, n. 1, p. 1-19, 2011.",
          "BERGH, Andreas. *What are the policy lessons from Sweden? On the rise, fall and revival of a capitalist welfare state*. Londres: New Political Economy, 2014.",
          "BERMAN, Sheri. *The Primacy of Politics: Social Democracy and the Making of Europe's Twentieth Century*. Nova York: Cambridge University Press, 2006.",
          "BERNSTEIN, Eduard. *Die Voraussetzungen des Sozialismus und die Aufgaben der Sozialdemokratie*. Stuttgart: J. H. W. Dietz, 1899.",
          "BERNSTEIN, Eduard. *Evolutionary Socialism: A Criticism and Affirmation*. Tradução de Edith C. Harvey. New York: B. W. Huebsch, 1909.",
          "BEVERIDGE, William. *Social Insurance and Allied Services*. Londres: His Majesty's Stationery Office, 1942.",
          "BEVERIDGE, William. *Social Insurance and Allied Services* (Relatório Beveridge). London: HMSO, 1942.",
          "BEVERIDGE, William. *Social insurance and allied services: report by Sir William Beveridge*. Londres: His Majesty's Stationery Office, 1942.",
          "BIRKELUND, Gunn Elisabeth; SANDER, Thea. *The Norwegian gender equality paradox*. Oslo: Scandinavian Journal of Educational Research, 2019.",
          "BLOMQVIST, Paula. *The choice revolution: privatization of Swedish welfare services in the 1990s*. Londres: Social Policy & Administration, 2004.",
          "BLYTH, Mark. *Austerity: the history of a dangerous idea*. Oxford: Oxford University Press, 2013.",
          "BOBBIO, Norberto. *Liberalism and Democracy*. London: Verso, 1990.",
          "BOBBIO, Norberto. *Liberalismo e democracia*. São Paulo: Brasiliense, 1988. Edição original italiana: *Liberalismo e democrazia*. Milão: Franco Angeli, 1985.",
          "BOCK, Gisela; THANE, Pat (org.). *Maternity and gender policies: women and the rise of the European welfare states, 1880s-1950s*. Londres: Routledge, 1991.",
          "BOIX, Carles. *Political Parties, Growth and Equality*: conservative and social democratic economic strategies in the world economy. Cambridge: Cambridge University Press, 1998.",
          "BONOLI, Giuliano. *The Origins of Active Social Policy*: labour market and childcare policies in a comparative perspective. Oxford: Oxford University Press, 2013.",
          "BORCHORST, Anette; SIIM, Birte. *Woman-friendly policies and state feminism: theorizing Scandinavian gender equality*. Londres: Feminist Theory, 2008.",
          "BRADY, David. *Rich democracies, poor people: how politics explain poverty*. Oxford: Oxford University Press, 2009.",
          "CALLAGHAN, John. *The Retreat of Social Democracy*. Manchester: Manchester University Press, 2000.",
          "CANTILLON, Bea. The paradox of the social investment state: growth, employment and poverty in the Lisbon era. *Journal of European Social Policy*, Londres, 2011.",
          "CASTLES, Francis G. (org.). *The future of the welfare state: crisis myths and crisis realities*. Oxford: Oxford University Press, 2004.",
          "CASTLES, Francis G. *The Future of the Welfare State*: crisis myths and crisis realities. Oxford: Oxford University Press, 2004.",
          "CHRISTIANSEN, Niels Finn; PETERSEN, Klaus; EDLING, Nils; HAAVE, Per (ed.). *The Nordic Model of Welfare*: a historical reappraisal. Copenhague: Museum Tusculanum Press, 2006.",
          "CHRISTIANSEN, Niels Finn; PETERSEN, Klaus. *The dynamics of social solidarity: the Danish welfare state, 1900-2000*. Oslo: Scandinavian Journal of History, 2001.",
          "COLANTONE, Italo; STANIG, Piero. Global competition and Brexit. *American Political Science Review*, Cambridge, 2018.",
          "CONFEDERAÇÃO DOS EMPREGADORES DINAMARQUESES; CONFEDERAÇÃO DOS SINDICATOS DINAMARQUESES. *Compromisso de Setembro*. Copenhague: DA; LO, 1899.",
          "CONFEDERAÇÃO DOS EMPREGADORES NORUEGUESES; CONFEDERAÇÃO DOS SINDICATOS NORUEGUESES. *Acordo Básico*. Oslo: NAF; LO, 1935.",
          "CONFEDERAÇÃO DOS EMPREGADORES SUECOS; CONFEDERAÇÃO DOS SINDICATOS SUECOS. *Acordo de Saltsjöbaden*. Saltsjöbaden: SAF; LO, 1938.",
          "CONFEDERAÇÃO DOS SINDICATOS SUECOS; ASSOCIAÇÃO DOS EMPREGADORES SUECOS. *Acordo básico de Saltsjöbaden*. Saltsjöbaden, Suécia, 1938.",
          "DALY, Mary. *Welfare*. Cambridge: Polity Press, 2011.",
          "EJPR. *Political Data Yearbook*. Colchester: European Journal of Political Research, 2023.",
          "EKBERG, John; ERIKSSON, Rickard; FRIBEL, Guido. *Parental leave: a policy evaluation of the Swedish \"daddy-month\" reform*. Amsterdã: Journal of Public Economics, 2013.",
          "ELEY, Geoff. *Forging Democracy: The History of the Left in Europe, 1850-2000*. Nova York: Oxford University Press, 2002.",
          "ELEY, Geoff. *Forging Democracy*: the history of the left in Europe, 1850-2000. Oxford: Oxford University Press, 2002.",
          "ELLINGSAETER, Anne Lise; LEIRA, Arnlaug (org.). *Politicising parenthood in Scandinavia: gender relations in welfare states*. Bristol: Policy Press, 2006.",
          "EMMENEGGER, Patrick et al. (org.). *The age of dualization: the changing face of inequality in deindustrializing societies*. Oxford: Oxford University Press, 2012.",
          "EMMENEGGER, Patrick. *The Power to Dismiss: Trade Unions and the Regulation of Job Security in Western Europe*. Nova York: Oxford University Press, 2014.",
          "ERHARD, Ludwig. *Wohlstand für Alle*. Düsseldorf: Econ Verlag, 1957.",
          "ESPING-ANDERSEN, Gøsta. *Social Foundations of Postindustrial Economies*. Nova York: Oxford University Press, 1999.",
          "ESPING-ANDERSEN, Gøsta. *Social foundations of postindustrial economies*. Oxford: Oxford University Press, 1999.",
          "ESPING-ANDERSEN, Gøsta. *The incomplete revolution: adapting to women's new roles*. Cambridge: Polity Press, 2009.",
          "ESPING-ANDERSEN, Gøsta. *The Three Worlds of Welfare Capitalism*. Cambridge: Polity Press, 1990.",
          "ESPING-ANDERSEN, Gøsta. *The Three Worlds of Welfare Capitalism*. Princeton: Princeton University Press, 1990.",
          "EUROSTAT. *Statistics database: population, labour market, income and living conditions, health and migration*. Luxemburgo: Eurostat, 2024.",
          "EUROSTAT. *Statistics on employment, gender pay gap, social protection and migration*. Luxemburgo: Eurostat, 2023.",
          "FERRARINI, Tommy. *Families, states and labour markets: institutions, causes and consequences of family policy in post-war welfare states*. Cheltenham: Edward Elgar, 2006.",
          "FERRERA, Maurizio. The southern model of welfare in social Europe. *Journal of European Social Policy*, Londres, 1996.",
          "FLORA, Peter; HEIDENHEIMER, Arnold J. (org.). *The Development of Welfare States in Europe and America*. New Brunswick: Transaction Books, 1981.",
          "FORSAKRINGSKASSAN. *Parental benefit*. Estocolmo: Swedish Social Insurance Agency, 2023.",
          "FRANKFURT, Internacional Socialista. *Declaração de Frankfurt*. Frankfurt: Internacional Socialista, 1951.",
          "FRASER, Nancy. After the family wage: gender equity and the welfare state. *Political Theory*, Thousand Oaks, 1994.",
          "FRASER, Nancy. *Fortunes of feminism: from state-managed capitalism to neoliberal crisis*. Londres: Verso, 2013.",
          "FÖRSÄKRINGSKASSAN. *Parental benefit statistics*. Estocolmo: Försäkringskassan, 2023.",
          "FULCHER, James. *Labour Movements, Employers and the State: Conflict and Cooperation in Britain and Sweden*. Oxford: Clarendon Press, 1991.",
          "GARRETT, Geoffrey. *Partisan Politics in the Global Economy*. Cambridge: Cambridge University Press, 1998.",
          "GIDDENS, Anthony. *A Terceira Via*. Rio de Janeiro: Record, 1999. Edição original: *The Third Way: The Renewal of Social Democracy*. Cambridge: Polity Press, 1998.",
          "GIDDENS, Anthony. *The Third Way: The Renewal of Social Democracy*. Cambridge: Polity Press, 1998.",
          "GIDRON, Noam; HALL, Peter A. The politics of social status: economic and cultural roots of the populist right. *British Journal of Sociology*, Londres, 2017.",
          "GREVE, Bent. *What characterises the Nordic welfare state model*. Londres: Journal of Social Sciences, 2007.",
          "HALL, Peter A. *Governing the Economy: The Politics of State Intervention in Britain and France*. Oxford: Oxford University Press, 1986.",
          "HALL, Peter A.; SOSKICE, David (ed.). *Varieties of Capitalism*: the institutional foundations of comparative advantage. Oxford: Oxford University Press, 2001.",
          "HANSSON, Per Albin. *Folkhemmet*. Estocolmo: Sveriges riksdag, 1928.",
          "HASSEL, Anke. *The paradox of liberalization: understanding dualism and the recovery of the German political economy*. Londres: British Journal of Industrial Relations, 2014.",
          "HAUSERMANN, Silja. *The politics of welfare state reform in continental Europe: modernization in hard times*. Cambridge: Cambridge University Press, 2010.",
          "HEMERIJCK, Anton. *Changing welfare states*. Oxford: Oxford University Press, 2013.",
          "HERNES, Helga Maria. *Welfare State and Woman Power: Essays in State Feminism*. Oslo: Norwegian University Press, 1987.",
          "HICKS, Alexander. *Social Democracy and Welfare Capitalism*: a century of income security politics. Ithaca: Cornell University Press, 1999.",
          "HIRDMAN, Yvonne. *Att lägga livet till rätta: studier i svensk folkhemspolitik*. Estocolmo: Carlsson, 1989.",
          "HOCHSCHILD, Arlie Russell. Global care chains and emotional surplus value. In: HUTTON, Will; GIDDENS, Anthony (org.). *On the edge: living with global capitalism*. Londres: Jonathan Cape, 2000.",
          "HUBER, Evelyne; STEPHENS, John D. *Development and crisis of the welfare state: parties and policies in global markets*. Chicago: University of Chicago Press, 2001.",
          "HÄUSERMANN, Silja. *The Politics of Welfare State Reform in Continental Europe*: modernization in hard times. Cambridge: Cambridge University Press, 2010.",
          "IMMERGUT, Ellen M. *Health Politics*: interests and institutions in Western Europe. Cambridge: Cambridge University Press, 1992.",
          "INE. *Encuesta de Población Activa*. Madri: Instituto Nacional de Estadística, 2023.",
          "IPU. *Women in national parliaments*. Genebra: Inter-Parliamentary Union, 2023.",
          "IVERSEN, Torben. *Capitalism, Democracy, and Welfare*. Cambridge: Cambridge University Press, 2005.",
          "IVERSEN, Torben. *Contested Economic Institutions: The Politics of Macroeconomics and Wage Bargaining in Advanced Democracies*. Nova York: Cambridge University Press, 1999.",
          "JENSON, Jane. Redesigning citizenship regimes after neoliberalism: moving towards social investment. In: MOREL, Nathalie; PALIER, Bruno; PALME, Joakim (org.). *What future for social investment?* Estocolmo: Institute for Futures Studies, 2009.",
          "JONUNG, Lars. *The Swedish model for resolving the banking crisis of 1991-93*. Bruxelas: European Commission, 2006.",
          "JUDT, Tony. *Postwar: A History of Europe Since 1945*. Nova York: Penguin Press, 2005.",
          "KAUTSKY, Karl. *Die soziale Revolution*. 1902.",
          "KENWORTHY, Lane. *Progress for the poor*. Oxford: Oxford University Press, 2011.",
          "KENWORTHY, Lane. *Social democratic America*. Oxford: Oxford University Press, 2014.",
          "KETTUNEN, Pauli. *The Nordic welfare state in Finland*. Oslo: Scandinavian Journal of History, 2001.",
          "KEYNES, John Maynard. *A Teoria Geral do Emprego, do Juro e da Moeda*. São Paulo: Atlas, 1992. Edição original: *The General Theory of Employment, Interest and Money*. Londres: Macmillan, 1936.",
          "KEYNES, John Maynard. *The End of Laissez-Faire*. London: Hogarth Press, 1926.",
          "KEYNES, John Maynard. *The General Theory of Employment, Interest and Money*. London: Macmillan, 1936.",
          "KIANDER, Jaakko; VARTIA, Pentti. *Lessons from the crisis in Finland and Sweden in the 1990s*. Bruxelas: Empirica, 2011.",
          "KITSCHELT, Herbert. *The transformation of European social democracy*. Cambridge: Cambridge University Press, 1994.",
          "KITSCHELT, Herbert. *The Transformation of European Social Democracy*. Nova York: Cambridge University Press, 1994.",
          "KNIJN, Trudie; KREMER, Monique. Gender and the caring dimension of welfare states: toward inclusive citizenship. *Social Politics*, Oxford, 1997.",
          "KOLLONTAI, Alexandra. *A nova moral e a classe operária*. Moscou, 1919.",
          "KOLLONTAI, Alexandra. *A questão social e a questão feminina*. São Petersburgo, 1909.",
          "KORPI, Walter. Faces of inequality: gender, class, and patterns of inequalities in different types of welfare states. *Social Politics*, Oxford, 2000.",
          "KORPI, Walter; PALME, Joakim. *The paradox of redistribution and strategies of equality: welfare state institutions, inequality, and poverty in the Western countries*. Chicago: American Sociological Review, 1998.",
          "KORPI, Walter. *The Democratic Class Struggle*. Londres: Routledge & Kegan Paul, 1983.",
          "KORPI, Walter. *Welfare-state regress in Western Europe: politics, institutions, globalization, and Europeanization, 1975-95*. Palo Alto: Annual Review of Sociology, 2003.",
          "KOTSADAM, Andreas; FINN, Henning. *The effects of parental leave on mothers' labour market outcomes*. Oslo: Journal of Population Economics, 2019.",
          "KOVEN, Seth; MICHEL, Sonya (org.). *Mothers of a new world: maternalist politics and the origins of welfare states*. Nova York: Routledge, 1993.",
          "KRIESI, Hanspeter et al. *West European politics in the age of globalization*. Cambridge: Cambridge University Press, 2008.",
          "KUHNLE, Stein; HORT, Sven E. O. *The developmental welfare state in Scandinavia: lessons for the developing world*. Genebra: United Nations Research Institute for Social Development, 2004.",
          "LABOUR PARTY. *Let Us Face the Future*. Londres: Labour Party, 1945.",
          "LEWIS, Jane. Gender and the development of welfare regimes. *Journal of European Social Policy*, Londres, 1992.",
          "LEWIS, Jane. The decline of the male breadwinner model: implications for work and care. *Social Politics*, Oxford, 2001.",
          "LINDBECK, Assar et al. *Turning Sweden Around*. Cambridge, MA: MIT Press, 1994.",
          "LINDBECK, Assar. *The Swedish experiment*. Estocolmo: Journal of Economic Literature, 1997.",
          "LIS. *Luxembourg Income Study Database*. Luxemburgo: Luxembourg Income Study, 2023.",
          "LUTZ, Helma. *The new maids: transnational women and the care economy*. Londres: Zed Books, 2011.",
          "LUXEMBURGO, Rosa. *Reforma ou Revolução*. São Paulo: Expressão Popular, 2003. Edição original: *Sozialreform oder Revolution?*. Leipzig: Leipziger Volkszeitung, 1900.",
          "LUXEMBURGO, Rosa. *Reforma Social ou Revolução?*. 1899–1900.",
          "MADSEN, Per Kongshøj. *The Danish model of flexicurity: a paradise with some snakes*. Bruxelas: European Commission, 2004.",
          "MAHON, Rianne. Gender and welfare state restructuring: through the lens of child care. In: MICHEL, Sonya; MAHON, Rianne (org.). *Child care policy at the crossroads: gender and welfare state restructuring*. Nova York: Routledge, 2002.",
          "MANOW, Philip. *In the King’s Shadow*: the political anatomy of democratic representation. Cambridge: Polity Press, 2010.",
          "MANOW, Philip. *Unter Beobachtung: die Bestimmung der liberalen Demokratie und ihrer Freunde*. Berlim: Suhrkamp, 2024.",
          "MARGALIT, Yotam. Political responses to economic shocks. *Annual Review of Political Science*, Palo Alto, 2019.",
          "MARMOT, Michael. *The health gap: the challenge of an unequal world*. Londres: Bloomsbury, 2015.",
          "MARSHALL, T. H. *Citizenship and Social Class and Other Essays*. Cambridge: Cambridge University Press, 1950.",
          "MARSHALL, T. H. *Citizenship and Social Class*. Cambridge: Cambridge University Press, 1950.",
          "MAZZUCATO, Mariana. *The entrepreneurial state: debunking public vs. private sector myths*. Londres: Anthem Press, 2013.",
          "MERKEL, Wolfgang. Is capitalism compatible with democracy? *Zeitschrift für Vergleichende Politikwissenschaft*, Wiesbaden, 2014.",
          "MERKEL, Wolfgang; PETRING, Alexander; HENKES, Christian; EGLE, Christoph. *Social Democracy in Power*: the capacity to reform. Londres: Routledge, 2008.",
          "MIGRATIONSVERKET. *Statistics on asylum applications*. Norrköping: Migrationsverket, 2023.",
          "MILANOVIC, Branko. *Global inequality: a new approach for the age of globalization*. Cambridge, MA: Harvard University Press, 2016.",
          "MÜLLER-ARMACK, Alfred. *Wirtschaftslenkung und Marktwirtschaft*. Hamburgo: Verlag für Wirtschaft und Sozialpolitik, 1947.",
          "MÜLLER-ARMACK, Alfred. *Wirtschaftslenkung und Marktwirtschaft*. Hamburg: Verlag für Wirtschaft und Sozialpolitik, 1947.",
          "MOREL, Nathalie; PALIER, Bruno; PALME, Joakim (org.). *Towards a social investment welfare state? Ideas, policies and challenges*. Bristol: Policy Press, 2012.",
          "MORGAN, Kenneth O. *Labour in Power, 1945-1951*. Oxford: Clarendon Press, 1984.",
          "MOSCHONAS, Gerassimos. *In the Name of Social Democracy*: the great transformation, 1945 to the present. Londres: Verso, 2002.",
          "MUDDE, Cas. *Populist radical right parties in Europe*. Cambridge: Cambridge University Press, 2007.",
          "MYRDAL, Alva; KLEIN, Viola. *Women's two roles: home and work*. Londres: Routledge; Kegan Paul, 1956.",
          "MYRDAL, Alva; MYRDAL, Gunnar. *Kris i befolkningsfrågan*. Estocolmo: Albert Bonniers, 1934.",
          "MYRDAL, Alva. *Nation and Family: The Swedish Experiment in Democratic Family and Population Policy*. Nova York: Harper & Brothers, 1941.",
          "MYRDAL, Gunnar. *Finanzpolitikens ekonomiska verkningar*. Estocolmo: Statens offentliga utredningar, 1934.",
          "NORRIS, Pippa; INGLEHART, Ronald. *Cultural backlash: Trump, Brexit, and authoritarian populism*. Cambridge: Cambridge University Press, 2019.",
          "NOZICK, Robert. *Anarchy, State, and Utopia*. Nova York: Basic Books, 1974.",
          "NUSSBAUM, Martha C. *Women and Human Development: The Capabilities Approach*. Nova York: Cambridge University Press, 2000.",
          "OECD. *OECD Social Expenditure Database; OECD Revenue Statistics; OECD Labour Force Statistics; OECD Trade Union Dataset; OECD Family Database*. Paris: OECD, 2023.",
          "OFFE, Claus. *Contradictions of the Welfare State*. Cambridge, MA: MIT Press, 1984.",
          "OKIN, Susan Moller. *Justice, Gender, and the Family*. Nova York: Basic Books, 1989.",
          "ONS. *Labour market statistics*. Londres: Office for National Statistics, 2023.",
          "ORGANIZAÇÃO INTERNACIONAL DO TRABALHO. *Constituição da Organização Internacional do Trabalho*, parte XIII do Tratado de Versalhes. Versalhes, 1919.",
          "ORGANIZAÇÃO INTERNACIONAL DO TRABALHO. *World employment and social outlook*. Genebra: OIT, 2024.",
          "ORGANIZAÇÃO PARA A COOPERAÇÃO E DESENVOLVIMENTO ECONÔMICO. *Education at a glance 2024*. Paris: OCDE, 2024g.",
          "ORGANIZAÇÃO PARA A COOPERAÇÃO E DESENVOLVIMENTO ECONÔMICO. *Health at a glance*. Paris: OCDE, 2024f.",
          "ORGANIZAÇÃO PARA A COOPERAÇÃO E DESENVOLVIMENTO ECONÔMICO. *Income distribution database*. Paris: OCDE, 2024d.",
          "ORGANIZAÇÃO PARA A COOPERAÇÃO E DESENVOLVIMENTO ECONÔMICO. *International migration outlook 2024*. Paris: OCDE, 2024b.",
          "ORGANIZAÇÃO PARA A COOPERAÇÃO E DESENVOLVIMENTO ECONÔMICO. *OECD employment outlook 2024*; base OCDE/AIAS ICTWSS de densidade sindical e cobertura coletiva. Paris: OCDE, 2024e.",
          "ORGANIZAÇÃO PARA A COOPERAÇÃO E DESENVOLVIMENTO ECONÔMICO. *PISA 2022 results*. Paris: OCDE, 2023.",
          "ORGANIZAÇÃO PARA A COOPERAÇÃO E DESENVOLVIMENTO ECONÔMICO. *Social expenditure database (SOCX)*. Paris: OCDE, 2024c.",
          "ORGANIZAÇÃO PARA A COOPERAÇÃO E DESENVOLVIMENTO ECONÔMICO. *Society at a glance 2024: OECD social indicators*. Paris: OCDE, 2024a.",
          "ORLOFF, Ann Shola. *Gender and the social rights of citizenship: the comparative analysis of gender relations and welfare states*. Chicago: American Sociological Review, 1993.",
          "PADGETT, Stephen; PATERSON, William E. *A History of Social Democracy in Postwar Europe*. Londres: Longman, 1991.",
          "PALIER, Bruno (ed.). *A Long Goodbye to Bismarck?*: the politics of welfare reforms in continental Europe. Amsterdã: Amsterdam University Press, 2010.",
          "PALME, Joakim. *Pension reform in Sweden and the changing boundaries between public and private*. Nova York: Oxford University Press, 2002.",
          "PARTIDO SOCIAL-DEMOCRATA DA ALEMANHA. *Programa básico de Bad Godesberg*. Bad Godesberg, Alemanha, 1959.",
          "PARTIDO SOCIAL-DEMOCRATA DA ALEMANHA. *Programa de Erfurt*. Erfurt, Alemanha, 1891.",
          "PIERSON, Paul. *Dismantling the Welfare State?*: Reagan, Thatcher, and the politics of retrenchment. Cambridge: Cambridge University Press, 1994.",
          "PIERSON, Paul. *Dismantling the Welfare State? Reagan, Thatcher and the Politics of Retrenchment*. Nova York: Cambridge University Press, 1994.",
          "PIKETTY, Thomas. *Capital in the Twenty-First Century*. Cambridge, MA: Harvard University Press, 2014.",
          "PIKETTY, Thomas. *Le capital au XXIe siècle*. Paris: Seuil, 2014.",
          "PIKETTY, Thomas. *O Capital no Século XXI*. Rio de Janeiro: Intrínseca, 2014. Edição original: *Le Capital au XXIe siècle*. Paris: Seuil, 2013.",
          "POLANYI, Karl. *A Grande Transformação: As origens da nossa época*. Rio de Janeiro: Campus, 2000. Edição original: *The Great Transformation*. Nova York: Farrar & Rinehart, 1944.",
          "POLANYI, Karl. *The Great Transformation*. New York: Farrar & Rinehart, 1944.",
          "PONTUSSON, Jonas. *The Limits of Social Democracy: Investment Politics in Sweden*. Ithaca: Cornell University Press, 1992.",
          "PRZEWORSKI, Adam. *Capitalism and Social Democracy*. Cambridge: Cambridge University Press, 1985.",
          "PRZEWORSKI, Adam. *Capitalism and Social Democracy*. Nova York: Cambridge University Press, 1985.",
          "RAWLS, John. *A Theory of Justice*. Cambridge, MA: Harvard University Press, 1971.",
          "RAWLS, John. *Justice as Fairness: A Restatement*. Cambridge, MA: Harvard University Press, 2001.",
          "RAWLS, John. *Political Liberalism*. New York: Columbia University Press, 1993.",
          "RAWLS, John. *Uma Teoria da Justiça*. São Paulo: Martins Fontes, 2002. Edição original: *A Theory of Justice*. Cambridge: Harvard University Press, 1971.",
          "REHN, Gösta; MEIDNER, Rudolf. *Fackföreningsrörelsen och den fulla sysselsättningen*. Estocolmo: Landsorganisationen i Sverige, 1951.",
          "ROTHSTEIN, Bo. *Just Institutions Matter: The Moral and Political Logic of the Universal Welfare State*. Nova York: Cambridge University Press, 1998.",
          "ROTHSTEIN, Bo; STOLLE, Dietlind. *The state and social capital: an institutional theory of generalized trust*. Cambridge: Comparative Politics, 2008.",
          "RUEDA, David. Insider-outsider politics in industrialized democracies: the challenge to social democratic parties. *American Political Science Review*, Cambridge, 2005.",
          "RUEDA, David. *Social Democracy Inside Out*: partisanship and labor market policy in industrialized democracies. Oxford: Oxford University Press, 2007.",
          "RYDGREN, Jens. Is extreme right-wing populism contagious? Explaining the emergence of a new party family. *European Journal of Political Research*, Oxford, 2005.",
          "SAHLBERG, Pasi. *Finnish Lessons: What Can the World Learn from Educational Change in Finland?*. Nova York: Teachers College Press, 2011.",
          "SAINSBURY, Diane. *Gender, equality and welfare states*. Cambridge: Cambridge University Press, 1996.",
          "SAINSBURY, Diane (org.). *Gender and welfare state regimes*. Oxford: Oxford University Press, 1999.",
          "SASSOON, Donald. *One Hundred Years of Socialism: The West European Left in the Twentieth Century*. London: I. B. Tauris, 1996.",
          "SCB. *Labour Force Surveys; Income Distribution Statistics*. Estocolmo: Statistics Sweden, 2023.",
          "SCHARPF, Fritz W. *Governing in Europe: Effective and Democratic?*. Nova York: Oxford University Press, 1999.",
          "SEJERSTED, Francis. *The Age of Social Democracy: Norway and Sweden in the Twentieth Century*. Princeton: Princeton University Press, 2011.",
          "SEN, Amartya. *Commodities and Capabilities*. Amsterdam: North-Holland, 1985.",
          "SEN, Amartya. *Desenvolvimento como Liberdade*. São Paulo: Companhia das Letras, 2000. Edição original: *Development as Freedom*. Nova York: Knopf, 1999.",
          "SEN, Amartya. *Development as Freedom*. New York: Alfred A. Knopf, 1999.",
          "SEN, Amartya. *The Idea of Justice*. Cambridge, MA: Harvard University Press, 2009.",
          "SIIM, Birte. *Gender and citizenship: politics and agency in France, Britain and Denmark*. Cambridge: Cambridge University Press, 2000.",
          "SKIDELSKY, Robert. *John Maynard Keynes: Fighting for Britain, 1937–1946*. London: Macmillan, 2000.",
          "SKIDELSKY, Robert. *John Maynard Keynes: The Economist as Saviour, 1920–1937*. London: Macmillan, 1992.",
          "SKILBREI, May-Len; HOLMSTRÖM, Charlotta. *Prostitution Policy in the Nordic Region: Ambiguous Sympathies*. Farnham: Ashgate, 2013.",
          "SPD. *Agenda 2010*. Berlim: Governo Federal da Alemanha, 2003.",
          "SPD. *Grundsatzprogramm* (Programa de Bad Godesberg). Aprovado em Bad Godesberg, 15 nov. 1959.",
          "SPD. *Programa de Bad Godesberg*. Bonn: Partido Social-Democrata da Alemanha, 1959.",
          "SSB. *Labour Force Survey*. Oslo: Statistics Norway, 2023.",
          "STATISTICS FINLAND. *Labour Force Survey*. Helsinque: Statistics Finland, 2023.",
          "STREECK, Wolfgang. *Buying time: the delayed crisis of democratic capitalism*. Londres: Verso, 2014.",
          "STREECK, Wolfgang. *Re-Forming Capitalism: Institutional Change in the German Political Economy*. Nova York: Oxford University Press, 2009.",
          "SWENSON, Peter A. *Capitalists against Markets: The Making of Labor Markets and Welfare States in the United States and Sweden*. Nova York: Oxford University Press, 2002.",
          "TILTON, Tim. *The Political Theory of Swedish Social Democracy: Through the Welfare State to Socialism*. Oxford: Clarendon Press, 1990.",
          "TRAXLER, Franz. *Bargaining, state regulation and the trajectories of industrial relations*. Londres: European Journal of Industrial Relations, 2003.",
          "TURNER, Henry Ashby Jr. [título a confirmar na edição citada]. Oxford: Oxford University Press, 1956.",
          "UNIÃO INTERPARLAMENTAR. *Women in national parliaments: world classification*. Genebra: União Interparlamentar, 2024.",
          "VAN KERSBERGEN, Kees. *Social Capitalism: A Study of Christian Democracy and the Welfare State*. Londres: Routledge, 1995.",
          "WEBSTER, Charles. *The Health Services since the War*. Londres: Her Majesty's Stationery Office, 1988.",
          "WILLIAMS, Fiona. Race/ethnicity, gender, and class in welfare states: a framework for comparative analysis. *Social Politics*, Oxford, 1995.",
          "WILLIAMS, Fiona. *Social policy: a critical and intersectional analysis*. Cambridge: Polity Press, 2021.",
          "WILTHAGEN, Ton; TROS, Frank. *The concept of flexicurity: a new approach to regulating employment and labour markets*. Londres: Transfer, 2004.",
          "YEATES, Nicola. *Globalizing care economies and migrant workers: explorations in global care chains*. Basingstoke: Palgrave Macmillan, 2009.",
          "ZETKIN, Clara. *Die Arbeiterinnen- und Frauenfrage der Gegenwart*. Berlim, 1889; discurso sobre a questão feminina no Congresso de Gotha do SPD, 1896.",
          "ZETKIN, Clara. Discurso sobre a questão feminina no Congresso de Gotha do Partido Social-Democrata da Alemanha. Gotha, Alemanha, 1896."
      ],
      "consensosAcademicos": "Consenso: o consenso do pós-guerra combinou democracia constitucional, economia mista e direitos sociais amplos, com regimes de bem-estar profundamente distintos entre países.",
      "controversiasELimitacoesDasFontes": "Debates: reformismo versus administração do capitalismo, terceira via, austeridade pós-2008, declínio eleitoral e populismo, migração e sustentabilidade do universalismo nórdico."
  },
  113: {
    "title": "Citações, Sínteses e Fontes Documentais — Adam Smith e o pensamento econômico (tópico 113)",
    "methodologicalNote": "Bloco formal criado na expansão de 2026, sem excluir nada do capítulo de 10 abas: documentos primários comentados como síntese atribuída (sem fala literal inventada), sínteses historiográficas com contraponto, referências ABNT consolidadas de todas as obras citadas nas ampliações e links verificados em verifiedLinksDatabase (tópico 113). Citação direta só com página verificada; na ausência, síntese atribuída.",
    "citations": [
      {
        "number": 1,
        "author": "The Theory of Moral Sentiments, primeira edição (1759)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "A primeira edição, publicada em Londres por Andrew Millar, apresenta o sistema da simpatia e do espectador imparcial antes das revisões que Smith faria ao longo de trinta anos (SMITH, 1759). Seu valor documental está em mostrar o ponto de partida: uma teoria do juízo moral formada em sala de aula em Glasgow, em diálogo com Hutcheson e Hume, e não um tratado de benevolência ingênua (RAPHAEL, 2007). Comparar 1759 com as edições seguintes permite ver Smith respondendo a críticos, ajustando a relação entre utilidade, costume e aprovação, e preparando o terreno para a jurisprudência e a economia política (RAPHAEL; MACFIE, 1976). É também o texto que Wollstonecraft leria e corrigiria em 1792, o que faz dele documento de recepção feminista, e não apenas de origem (WOLLSTONECRAFT, 1792).",
        "source": "The Theory of Moral Sentiments, primeira edição (1759) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 2,
        "author": "The Theory of Moral Sentiments, sexta edição (1790)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "A sexta edição, publicada no ano da morte de Smith, é a última autorizada e incorpora acréscimos substanciais, sobretudo sobre o caráter do homem virtuoso, prudência, benevolência e autodomínio (SMITH, 1790). Editores modernos a tomam como texto-base, registrando variantes anteriores, porque ela representa a vontade final do autor sem apagar a história das revisões (RAPHAEL; MACFIE, 1976). Para o capítulo, ela importa porque desmente a ideia de um Smith que teria abandonado a moral pela economia: aos 67 anos, ele ainda revisava a obra moral (HANLEY, 2009). A advertência da edição, em que Smith reconhece ter cumprido só parte do plano anunciado de tratar de direito e governo, é documento primário do sistema incompleto (SMITH, 1790; FLEISCHACKER, 2025).",
        "source": "The Theory of Moral Sentiments, sexta edição (1790) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 3,
        "author": "An Inquiry into the Nature and Causes of the Wealth of Nations, primeira edição (1776)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "A primeira edição, em dois volumes, contém a arquitetura completa dos cinco livros e o ataque ao sistema mercantil, às companhias privilegiadas e às restrições coloniais (SMITH, 1776). Como documento, deve ser lida com atenção ao vocabulário: Smith fala de sociedade comercial, liberdade natural e economia política, não de capitalismo, termo posterior (WEINSTEIN, [s.d.]). Os exemplos — alfinetes, preços de grãos, salários de mineiros, rendas — têm estatuto misto de observação, relato e ilustração, e a edição de Cannan ajuda a rastrear fontes e limites (CANNAN, 1904). A data de 9 de março de 1776, ano também da independência americana, é coincidência cronológica útil para ensino, mas não prova de influência direta em nenhum dos dois sentidos (NORMAN, 2018).",
        "source": "An Inquiry into the Nature and Causes of the Wealth of Nations, primeira edição (1776) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 4,
        "author": "Edições de A riqueza das nações em vida (1778-1789)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "Smith publicou cinco edições em vida, com correções, acréscimos e, na terceira, de 1784, adições relevantes, incluindo novo capítulo de conclusão do sistema mercantil e apêndice (CANNAN, 1904; SMITH, 1976). O estudo das variantes mostra um autor que respondia a acontecimentos — guerra americana, finanças públicas, debates comerciais — e a críticas, sem reescrever a estrutura da obra (ROSS, 1995). Para fins de citação, a Glasgow Edition e a edição Cannan permitem indicar livro, capítulo e parágrafo, evitando depender da paginação de uma edição comercial qualquer (SMITH, 1976). Traduções portuguesas integrais ou selecionadas devem ser conferidas contra esse texto-base, pois seleções antigas omitem digressões históricas e tabelas que fazem parte do argumento (CANNAN, 1904).",
        "source": "Edições de A riqueza das nações em vida (1778-1789) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 5,
        "author": "Lectures on Rhetoric and Belles Lettres, notas de alunos (1762-1763)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "As notas de aulas de retórica, descobertas em 1958 e editadas por J. C. Bryce, registram trinta lições sobre estilo, narrativa, descrição e persuasão, a partir de apontamentos de estudantes em Glasgow (SMITH, 1983). Não são texto autorizado por Smith, e toda citação deve declarar essa mediação: ouvimos o professor através da mão do aluno (BRYCE, 1983). Seu interesse é ligar linguagem e moral: propriedade de expressão, clareza e adequação ao caráter do orador espelham, no discurso, a propriedade de sentimento da Teoria (GRISWOLD, 1999). Incluem ainda a dissertação sobre a origem das línguas, publicada em vida como apêndice da Teoria, ponte entre retórica, história e filosofia da linguagem (SMITH, 1983).",
        "source": "Lectures on Rhetoric and Belles Lettres, notas de alunos (1762-1763) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 6,
        "author": "Lectures on Jurisprudence, relatórios de 1762-1763 e 1766",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "Os relatórios de aulas de jurisprudência, editados por Meek, Raphael e Stein, conservam o curso em que Smith tratava de justiça, polícia, receita e armas, além de um esboço inicial de A riqueza das nações (MEEK; RAPHAEL; STEIN, 1978). São a melhor aproximação do tratado de direito e governo que Smith anunciou e não publicou, e por isso exigem cautela redobrada: são notas, com lacunas, repetições e possível interferência do copista (FLEISCHACKER, 2025). Neles aparece a teoria dos estágios — caça, pastoreio, agricultura e comércio — como esquema histórico de formas de propriedade e governo, a ser lido como modelo conjectural, não como lei empírica universal (STEWART, 1795; PHILLIPSON, 2010). A edição Cannan de 1896, a partir de outro manuscrito, foi o primeiro acesso moderno a esse material (CANNAN, 1896).",
        "source": "Lectures on Jurisprudence, relatórios de 1762-1763 e 1766 — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 7,
        "author": "History of Astronomy e Essays on Philosophical Subjects (1795)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "Publicados postumamente em 1795, os ensaios filosóficos reúnem textos antigos sobre astronomia, lógica antiga, física antiga, sentidos externos e artes imitativas, precedidos pelo relato de Stewart (SMITH, 1980; STEWART, 1795). A História da astronomia, escrita provavelmente nas décadas de 1740-1750, apresenta a filosofia como construção de sistemas que conectam fenômenos e dissipam surpresa e admiração, com Newton como exemplo maior (SMITH, 1980). Fleischacker e outros leem esse ensaio como chave metodológica: Smith desconfia de sistemas que substituem o juízo comum, mas reconhece a necessidade humana de ordem explicativa (FLEISCHACKER, 2025). Como documento, exige datação cuidadosa, pois publicar em 1795 não significa pensar em 1795 (ROSS, 1995).",
        "source": "History of Astronomy e Essays on Philosophical Subjects (1795) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 8,
        "author": "Correspondência com David Hume",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "As cartas trocadas com Hume, reunidas na Glasgow Edition, documentam amizade, leitura mútua, notícias de publicação e divergências sobre religião, história e economia (MOSSNER; ROSS, 1977). Hume atuou como leitor, promotor e crítico de Smith em Londres e Paris, e Smith, por sua vez, foi executor literário encarregado de providências sobre os Diálogos de Hume, tarefa que cumpriu com cautela diante do escândalo religioso esperado (ROSS, 1995). A correspondência corrige a imagem de dois sistemas isolados: houve conversa contínua, empréstimos de argumentos e ajustes recíprocos (PHILLIPSON, 2010). Como toda correspondência preservada seletivamente, ela mostra o que sobreviveu a destruições e escolhas familiares, não o total do que foi escrito (MOSSNER; ROSS, 1977).",
        "source": "Correspondência com David Hume — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 9,
        "author": "Carta a William Strahan sobre a morte de Hume (1776)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "A carta de Smith a Strahan, editor comum, narrando os últimos dias de Hume e seu bom humor diante da morte, foi publicada como apêndice à autobiografia póstuma de Hume e provocou escândalo entre leitores religiosos (MOSSNER; ROSS, 1977; RAE, 1895). Nela, Smith apresenta Hume como modelo de sabedoria e virtude sem fé cristã declarada, gesto de lealdade que lhe custou críticas e que ele próprio reconheceu como arriscado para sua reputação (PHILLIPSON, 2010). O documento é primário para a história da tolerância e da amizade intelectual, e também para entender por que Smith tratava religião pública com prudência estratégica (FLEISCHACKER, 2025). Deve ser lido como relato de amigo e executor, não como ata médica ou teológica neutra (ROSS, 1995).",
        "source": "Carta a William Strahan sobre a morte de Hume (1776) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 10,
        "author": "Carta sobre a nomeação para a alfândega (1777-1778)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "Cartas de dezembro de 1777 e fevereiro de 1778 registram a espera pela comissão de comissário da alfândega, a publicação na Gazette e o agradecimento pela nomeação, permitindo datar com precisão a passagem do autor ao funcionário do Estado fiscal (MOSSNER; ROSS, 1977; ROSS, 1995). O tom é prático — prazos, taxas, intermediários — e contrasta com a solenidade das obras, lembrando que clássicos também pagavam emolumentos (RAE, 1895). Para o capítulo, o documento sustenta a crônica de 1778 sem depender só de biografias posteriores (PHILLIPSON, 2010). Arquivos britânicos conservam descrições catalográficas de cartas desse período, úteis para localizar originais, embora nem todo item esteja digitalizado em acesso aberto.",
        "source": "Carta sobre a nomeação para a alfândega (1777-1778) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 11,
        "author": "Revisões e edições preparadas em Panmure House (1778-1790)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "Em Panmure House, Smith preparou novas edições de suas obras, incluindo a terceira e a quinta de A riqueza das nações e a sexta da Teoria, com ajuda de copistas, editores e da sociabilidade doméstica mantida por Margaret e Janet Douglas (ROSS, 1995; PHILLIPSON, 2010). Variantes e acréscimos desse período mostram um autor idoso ainda corrigindo dados, respondendo a debates fiscais e refinando a moral das virtudes (SMITH, 1790; CANNAN, 1904). A casa, restaurada e reaberta em 2018, é hoje documento material dessa fase, mas sua interpretação museológica deve ser distinguida das fontes do século XVIII (NORMAN, 2018). O trabalho invisível de mulheres e servidores na manutenção da casa faz parte das condições de produção dessas revisões (WOLLSTONECRAFT, 1792).",
        "source": "Revisões e edições preparadas em Panmure House (1778-1790) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 12,
        "author": "Dugald Stewart, Account of the Life and Writings of Adam Smith (1795)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "O relato de Stewart é a primeira biografia intelectual autorizada e, ao mesmo tempo, documento de recepção: seleciona, ordena e defende Smith no clima pós-revolucionário (STEWART, 1795). Dele vêm informações sobre o plano sistemático, o método de história conjectural e episódios da vida que fontes posteriores repetem, às vezes sem conferir (PHILLIPSON, 2010). Usá-lo exige dupla leitura: fonte primária sobre como Edimburgo quis lembrar Smith e fonte secundária, mediada, sobre o próprio Smith (ROSS, 1995). A edição moderna nos Ensaios permite cotejar Stewart com a correspondência e com as notas de aulas (SMITH, 1980).",
        "source": "Dugald Stewart, Account of the Life and Writings of Adam Smith (1795) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 13,
        "author": "Biblioteca pessoal e marginalia de Smith",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "Os livros que pertenceram a Smith, catalogados por Bonar em 1894 e por Mizuta em 2000, e hoje reconstruídos digitalmente pela Universidade de Glasgow, formam documento primário de leitura: edições possuídas, ex-libris, assinaturas e anotações marginais atribuíveis com graus variados de certeza (BONAR, 1894; MIZUTA, 2000; UNIVERSITY OF GLASGOW, 2025). Cerca de metade da biblioteca original, em ordem de grandeza de 850 obras em 1.600 volumes segundo a Universidade de Edimburgo, está nessa instituição, enquanto outros conjuntos estão em Glasgow, Tóquio, Kirkcaldy e demais repositórios, totalizando dezenas de coleções em vários países (UNIVERSITY OF EDINBURGH, 2024; UNIVERSITY OF GLASGOW, 2025). Marginalia exigem método paleográfico: nem toda marca é de Smith, e o projeto de Glasgow explicita critérios de autenticação comparando letras de cartas autógrafas (UNIVERSITY OF GLASGOW, 2025). O exemplar anotado dos Dois tratados de Locke, exibido em Kirkcaldy, ilustra como uma margem pode documentar formação intelectual (UNIVERSITY OF GLASGOW, 2024).",
        "source": "Biblioteca pessoal e marginalia de Smith — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 14,
        "author": "Manuscritos destruídos e inventário da ausência",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "A queima de manuscritos por instrução de Smith, relatada por executores e biógrafos, é documento negativo: sabemos que houve perda ampla, mas não dispomos de inventário confiável do conteúdo (RAE, 1895; WEINSTEIN, [s.d.]). Estimativas em volumes variam conforme a tradição, e o número de dezesseis deve ser citado como relato transmitido, não como contagem arquivística (ROSS, 1995). Essa ausência explica por que notas de alunos e ensaios póstumos têm peso desproporcional na reconstrução do sistema (MEEK; RAPHAEL; STEIN, 1978). Para o ensino, vale explicitar o método: onde o texto autorizado falta, a hipótese deve ser marcada como hipótese (FLEISCHACKER, 2025).",
        "source": "Manuscritos destruídos e inventário da ausência — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 15,
        "author": "Resenhas e recepção contemporânea (1759-1790)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "Resenhas em periódicos como Monthly Review e Critical Review, cartas de leitores e registros de vendas e reedições compõem o dossiê da recepção em vida (ROSS, 1995; NORMAN, 2018). A Teoria foi lida como filosofia moral; A riqueza das nações, como sistema de economia política útil a legisladores, embora sua influência prática imediata sobre tarifas e colônias tenha sido lenta e mediada (ROTHSCHILD, 2001). Números de tiragem e velocidade de esgotamento, quando citados por museus e biografias, devem ser tratados como ordens de grandeza de história do livro, pois registros editoriais completos nem sempre sobrevivem. A recepção feminina contemporânea, de leitoras e tradutoras a Wollstonecraft, faz parte desse dossiê e corrige a ideia de público exclusivamente masculino (WOLLSTONECRAFT, 1792).",
        "source": "Resenhas e recepção contemporânea (1759-1790) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 16,
        "author": "Traduções europeias e circulação atlântica",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "Traduções francesas, alemãs, espanholas e italianas de Smith, ainda no século XVIII e início do XIX, mostram como conceitos como simpatia, divisão do trabalho e liberdade natural mudavam ao passar de língua e de regime político (ROTHSCHILD, 2001). Sophie de Grouchy, na França revolucionária, e tradutores em contextos absolutistas ou coloniais, adaptavam prefácios e notas ao público local. No mundo atlântico, Smith foi lido por comerciantes, funcionários coloniais e críticos da escravidão, usos contraditórios que impedem uma linha única de influência (SMITH, 1776; NORMAN, 2018). Estudar tradução é estudar interpretação: cada versão é documento primário de recepção, não cópia transparente (PHILLIPSON, 2010).",
        "source": "Traduções europeias e circulação atlântica — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 17,
        "author": "Edição Cannan de A riqueza das nações (1904)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "A edição de Edwin Cannan colacionou a quinta edição com as anteriores, registrou variantes, identificou fontes e anotou referências, tornando-se instrumento de trabalho por um século (CANNAN, 1904). Sua introdução e notas são fonte secundária de alto valor, mas datadas: refletem a economia e a historiografia de 1904, incluindo juízos que hoje seriam reformulados. A versão eletrônica do EconLib reproduz texto e notas de Cannan em domínio público, com referências por livro, capítulo e parágrafo, útil para citação verificável (CANNAN, 1904). Para variantes finas, a Glasgow Edition supersede Cannan, sem apagar seu papel histórico (SMITH, 1976).",
        "source": "Edição Cannan de A riqueza das nações (1904) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 18,
        "author": "Glasgow Edition of the Works and Correspondence (1976-1983)",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "A Glasgow Edition reuniu, com aparato crítico, Teoria, Riqueza, ensaios, aulas de retórica, aulas de jurisprudência e correspondência, sob editores como Raphael, Macfie, Campbell, Skinner, Bryce, Meek, Stein, Mossner e Ross (SMITH, 1976; SMITH, 1978; SMITH, 1983; MOSSNER; ROSS, 1977). É a referência padrão para citação acadêmica, por indicar texto-base, variantes e contexto de cada peça (RAPHAEL; MACFIE, 1976). Reimpressões em brochura e disponibilização eletrônica parcial ampliaram o acesso, mas nem todo volume está em acesso aberto integral, limitação que deve ser declarada ao indicar links. O índice da obra completa, publicado posteriormente, ajuda a rastrear temas entre moral, direito e economia (HAKONSSEN; SKINNER, 2001).",
        "source": "Glasgow Edition of the Works and Correspondence (1976-1983) — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 19,
        "author": "Objetos de Kirkcaldy: primeira edição, tinteiro e caixa de rapé",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "Kirkcaldy Galleries conserva e exibe primeira edição de A riqueza das nações, livros da biblioteca de Smith, caixa de rapé, tinteiro e retrato de Margaret Douglas, objetos que materializam a ligação entre cidade natal, mãe e obra (ONFIFE, 2024). Como documentos, valem pela proveniência museológica e devem ser citados com a cautela própria de atribuições tradicionais, sobretudo em itens de uso pessoal. O museu informa preço e esgotamento da primeira edição em termos que devem ser lidos como síntese expositiva, não como contabilidade editorial completa (ONFIFE, 2024). A presença do retrato materno no conjunto corrige, visualmente, a biografia só de homens e livros.",
        "source": "Objetos de Kirkcaldy: primeira edição, tinteiro e caixa de rapé — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      },
      {
        "number": 20,
        "author": "Nota de 20 libras e estátua da Royal Mile como documentos de memória",
        "category": "Fonte primária comentada — síntese atribuída (sem fala literal inventada)",
        "quoteText": "A cédula de 20 libras com Smith e a fábrica de alfinetes, emitida pelo Banco da Inglaterra em 2007 e retirada de curso legal em 2022, é documento primário da memória pública britânica, não do pensamento de Smith (BANK OF ENGLAND, 2007). A estátua inaugurada em 2008 na Royal Mile, com arado, colmeia e globo sob a mão coberta pela beca, condensa em bronze uma interpretação liberal e agrário-industrial de Smith, financiada por subscrição privada (ADAM SMITH INSTITUTE, 2008). Ambos mostram como Estados e institutos selecionam um Smith utilizável — divisão do trabalho, indústria, comércio — e deixam em segundo plano espectador imparcial, crítica a monopólios e deveres públicos (ROTHSCHILD, 2001; NORMAN, 2018). Para o capítulo, servem como fecho sobre legado, desde que distinguidos das obras (UNIVERSITY OF GLASGOW, 2023).",
        "source": "Nota de 20 libras e estátua da Royal Mile como documentos de memória — comentário e localização verificável nos complementos da expansão; referências completas em consolidatedReferences."
      }
    ],
    "syntheses": [
      {
        "number": 1,
        "authorOrSchool": "Projeto moral-econômico unitário (Winch, Rothschild, Fleischacker)",
        "synthesisText": "A economia política de Smith é inseparável de filosofia moral, política e instituições; A Riqueza das Nações se justifica também pela melhoria de vida dos trabalhadores pobres e pela liberdade contra privilégios.",
        "supportingReference": "Contraponto: leituras que isolam o mercado como mecanismo autossuficiente projetam sobre Smith um laissez-faire posterior que o texto não sustenta sem qualificação."
      },
      {
        "number": 2,
        "authorOrSchool": "Mão invisível em contexto (Grampp, Kennedy, Rothschild)",
        "synthesisText": "A expressão aparece em contextos limitados e não como lei geral de harmonia automática; Smith desconfiava de conluios de comerciantes e monopólios.",
        "supportingReference": "Contraponto: a recepção liberal e de Chicago transformou a metáfora em teorema de política econômica, uso que deve ser distinguido do texto de 1776."
      },
      {
        "number": 3,
        "authorOrSchool": "Escravidão, colônias e sociedade comercial (Pitts, Inikori, Brown, Davis)",
        "synthesisText": "Smith criticou o sistema colonial e argumentou contra a escravidão também por ineficiência, mas viveu numa Escócia integrada ao império e ao comércio atlântico; crítica e inserção coexistem e devem ser lidas juntas.",
        "supportingReference": "Contraponto: nem absolvição anacrônica nem condenação sem mediação; o debate é sobre alcance e limites da crítica smithiana."
      },
      {
        "number": 4,
        "authorOrSchool": "Mulheres, família e trabalho invisível (Folbre, Federici, Werhane, Rothschild)",
        "synthesisText": "A casa de Smith foi sustentada por Margaret e Janet Douglas e a economia clássica deixou o trabalho doméstico e de cuidado fora da conta da riqueza; mulheres autoras e divulgadoras — Wollstonecraft, Marcet, Martineau — disputaram essa herança desde cedo.",
        "supportingReference": "Contraponto: recuperar essas presenças não apaga o silêncio relativo de Smith sobre a igualdade das mulheres; marca o limite histórico do projeto."
      }
    ],
    "consolidatedReferences": [
      "ADAM SMITH INSTITUTE. The Adam Smith Statue. Londres: Adam Smith Institute, 2008. Disponível em: https://www.adamsmith.org/the-adam-smith-statue. Acesso em: 29 dez. 2026.",
      "ALLAN, David. *Scotland in the Eighteenth Century: Union and Enlightenment*. Harlow: Longman, 2002.",
      "ASTELL, Mary. A Serious Proposal to the Ladies, for the Advancement of Their True and Greatest Interest. Londres: R. Wilkin, 1694.",
      "BANK OF ENGLAND. Adam Smith to Feature on New-Series £20 Banknote. Londres: Bank of England, 30 out. 2006. Disponível em: https://www.bankofengland.co.uk/-/media/boe/files/news/2006/october/adam-smith-to-feature-on-new-series-20-banknote.pdf. Acesso em: 29 dez. 2026.",
      "BENTHAM, Jeremy. *Defence of Usury*. London: T. Payne and Son, 1787.",
      "BERG, Maxine. *The Age of Manufactures, 1700-1820: Industry, Innovation and Work in Britain*. London: Fontana, 1985.",
      "BERRY, Christopher J. *Social Theory of the Scottish Enlightenment*. Edinburgh: Edinburgh University Press, 1997.",
      "BERRY, Christopher J. *The Idea of Commercial Society in the Scottish Enlightenment*. Edinburgh: Edinburgh University Press, 2013.",
      "BIANCHI, Ana Maria. *A pré-história da economia: de Maquiavel a Adam Smith*. São Paulo: Hucitec, 1988.",
      "BLACKBURN, Robin. *The Making of New World Slavery: From the Baroque to the Modern, 1492-1800*. London: Verso, 1997.",
      "BLAIR, Hugh. *Lectures on Rhetoric and Belles Lettres*. London: W. Strahan and T. Cadell, 1783.",
      "BLAUG, Mark. *Economic Theory in Retrospect*. 5. ed. Cambridge: Cambridge University Press, 1997.",
      "BONAR, James. A Catalogue of the Library of Adam Smith. Londres: Macmillan, 1894.",
      "BREWER, John. *The Sinews of Power: War, Money and the English State, 1688-1783*. London: Unwin Hyman, 1989.",
      "BROADIE, Alexander (org.). *The Cambridge Companion to the Scottish Enlightenment*. Cambridge: Cambridge University Press, 2003.",
      "BROWN, Christopher Leslie. *Moral Capital: Foundations of British Abolitionism*. Chapel Hill: University of North Carolina Press, 2006.",
      "BROWN, Vivienne. *Adam Smith's Discourse: Canonicity, Commerce and Conscience*. London: Routledge, 1994.",
      "BRYCE, J. C. Introduction. In: SMITH, Adam. Lectures on Rhetoric and Belles Lettres. Oxford: Clarendon Press, 1983. p. 1-37. Glasgow Edition, v. 4.",
      "CANNAN, Edwin (ed.). An Inquiry into the Nature and Causes of the Wealth of Nations. By Adam Smith. Londres: Methuen, 1904. 2 v.",
      "CANNAN, Edwin (ed.). Lectures on Justice, Police, Revenue and Arms, Delivered in the University of Glasgow by Adam Smith. Oxford: Clarendon Press, 1896.",
      "CLARKE, Simon. *Marx, Marginalism and Modern Sociology: From Adam Smith to Max Weber*. 2. ed. Basingstoke: Macmillan, 1991.",
      "COASE, Ronald H. Adam Smith's View of Man. *Journal of Law and Economics*, Chicago, v. 19, n. 3, p. 529-546, 1976.",
      "CONDORCET, Jean-Antoine-Nicolas de Caritat, marquês de. *Esquisse d'un tableau historique des progrès de l'esprit humain*. Paris: Agasse, 1795.",
      "COUTINHO, Maurício Chalfin. *Lições de economia política clássica*. São Paulo: Hucitec, 1993.",
      "DARWALL, Stephen. *The Second-Person Standpoint: Morality, Respect, and Accountability*. Cambridge, MA: Harvard University Press, 2006.",
      "DAUNTON, Martin. *Trusting Leviathan: The Politics of Taxation in Britain, 1799-1914*. Cambridge: Cambridge University Press, 2001.",
      "DAVIS, David Brion. *The Problem of Slavery in Western Culture*. Ithaca: Cornell University Press, 1966.",
      "DEVINE, T. M. *Scotland's Empire, 1600-1815*. London: Allen Lane, 2003.",
      "DOBB, Maurice. *Theories of Value and Distribution since Adam Smith: Ideology and Economic Theory*. Cambridge: Cambridge University Press, 1973.",
      "DRAPER, Nicholas. *The Price of Emancipation: Slave-Ownership, Compensation and British Society at the End of Slavery*. Cambridge: Cambridge University Press, 2010.",
      "DRESCHER, Seymour. *Econocide: British Slavery in the Era of Abolition*. Pittsburgh: University of Pittsburgh Press, 1977.",
      "DUMONT, Louis. *From Mandeville to Marx: The Genesis and Triumph of Economic Ideology*. Chicago: University of Chicago Press, 1977.",
      "EDGEWORTH, Maria; EDGEWORTH, Richard Lovell. *Practical Education*. London: J. Johnson, 1798.",
      "ELTIS, David; RICHARDSON, David (org.). *Atlas of the Transatlantic Slave Trade*. New Haven: Yale University Press, 2010.",
      "EMERSON, Roger L. *Academic Patronage in the Scottish Enlightenment: Glasgow, Edinburgh and St Andrews Universities*. Edinburgh: Edinburgh University Press, 2008.",
      "ENGELS, Friedrich. *Der Ursprung der Familie, des Privateigenthums und des Staats*. Hottingen-Zürich: Schweizerische Genossenschaftsbuchdruckerei, 1884.",
      "ENGELS, Friedrich. *Die Lage der arbeitenden Klasse in England*. Leipzig: Otto Wigand, 1845.",
      "EVENSKY, Jerry. *Adam Smith's Moral Philosophy: A Historical and Contemporary Perspective on Markets, Law, Ethics, and Culture*. Cambridge: Cambridge University Press, 2005.",
      "FAWCETT, Millicent Garrett. *Political Economy for Beginners*. London: Macmillan, 1870.",
      "FEDERICI, Silvia. *Caliban and the Witch: Women, the Body and Primitive Accumulation*. New York: Autonomedia, 2004.",
      "FERGUSON, Adam. *An Essay on the History of Civil Society*. Edinburgh: A. Kincaid and J. Bell, 1767.",
      "FINKELSTEIN, Andrea. *Harmony and the Balance: An Intellectual History of Seventeenth-Century English Economic Thought*. Ann Arbor: University of Michigan Press, 2000.",
      "FLEISCHACKER, Samuel. Adam Smith's Moral and Political Philosophy. In: ZALTA, Edward N.; NODELMAN, Uri (ed.). The Stanford Encyclopedia of Philosophy. Stanford: Metaphysics Research Lab, Stanford University, 2025. Disponível em: https://plato.stanford.edu/archIves/sum2015/entries/smith-moral-political/. Acesso em: 29 dez. 2026. Nota: URL verificada corresponde ao arquivo de 2015 retornado pela busca; citar a edição efetivamente consultada.",
      "FLEISCHACKER, Samuel. *A Third Concept of Liberty: Judgment and Freedom in Kant and Adam Smith*. Princeton: Princeton University Press, 1999.",
      "FLEISCHACKER, Samuel. *On Adam Smith's Wealth of Nations: A Philosophical Companion*. Princeton: Princeton University Press, 2004.",
      "FOLBRE, Nancy. *Greed, Lust and Gender: A History of Economic Ideas*. Oxford: Oxford University Press, 2009.",
      "FORCE, Pierre. *Self-Interest before Adam Smith: A Genealogy of Economic Science*. Cambridge: Cambridge University Press, 2003.",
      "FORGET, Evelyn L. *The Social Economics of Jean-Baptiste Say: Markets and Virtue*. London: Routledge, 1999.",
      "FORMAN-BARZILAI, Fonna. *Adam Smith and the Circles of Sympathy: Cosmopolitanism and Moral Theory*. Cambridge: Cambridge University Press, 2010.",
      "FORMAN, Fonna. *Adam Smith and the Circles of Sympathy: Cosmopolitanism and Moral Theory*. Cambridge: Cambridge University Press, 2010.",
      "FRIEDMAN, Milton. *Capitalism and Freedom*. Chicago: University of Chicago Press, 1962.",
      "GLOVER, Katharine. *Elite Women and Polite Society in Eighteenth-Century Scotland*. Woodbridge: Boydell Press, 2011.",
      "GRAMPP, William D. Adam Smith and the Economic Man. *Journal of Political Economy*, Chicago, v. 56, n. 4, p. 315-336, 1948.",
      "GRISWOLD, Charles L. *Adam Smith and the Virtues of Enlightenment*. Cambridge: Cambridge University Press, 1999.",
      "HAAKONSSEN, Knud (ed.). *The Cambridge Companion to Adam Smith*. Cambridge: Cambridge University Press, 2006.",
      "HAAKONSSEN, Knud; SKINNER, Andrew S. (comp.). Index to the Works of Adam Smith. Oxford: Oxford University Press, 2001. Glasgow Edition, v. 7.",
      "HAAKONSSEN, Knud. *The Science of a Legislator: The Natural Jurisprudence of David Hume and Adam Smith*. Cambridge: Cambridge University Press, 1981.",
      "HALL, Catherine et al. *Legacies of British Slave-ownership: Colonial Slavery and the Formation of Victorian Britain*. Cambridge: Cambridge University Press, 2014.",
      "HAMILTON, Elizabeth. *Translation of the Letters of a Hindoo Rajah*. London: G. G. and J. Robinson, 1796.",
      "HANLEY, Ryan Patrick. *Adam Smith and the Character of Virtue*. Cambridge: Cambridge University Press, 2009.",
      "HARVEY, David. *A Companion to Marx's Capital*. London: Verso, 2010.",
      "HAYEK, Friedrich A. *The Road to Serfdom*. London: Routledge, 1944.",
      "HAYEK, Friedrich A. The Road to Serfdom. Londres: Routledge, 1944.",
      "HEILBRONER, Robert L. Adam Smith. In: ENCYCLOPAEDIA BRITANNICA. Chicago: Encyclopaedia Britannica, 2026. Disponível em: https://www.britannica.com/biography/Adam-Smith. Acesso em: 29 dez. 2026.",
      "HEINRICH, Michael. *An Introduction to the Three Volumes of Karl Marx's Capital*. New York: Monthly Review Press, 2012.",
      "HILL, Lisa. *The Passionate Society: The Social, Political and Moral Thought of Adam Smith*. Dordrecht: Springer, 2006.",
      "HIRSCHMAN, Albert O. *The Passions and the Interests: Political Arguments for Capitalism before Its Triumph*. Princeton: Princeton University Press, 1977.",
      "HONEYMAN, Katrina. *Women, Gender and Industrialisation in England, 1700-1870*. Basingstoke: Macmillan, 2000.",
      "HONT, Istvan; IGNATIEFF, Michael (eds.). *Wealth and Virtue: The Shaping of Political Economy in the Scottish Enlightenment*. Cambridge: Cambridge University Press, 1983.",
      "HONT, Istvan; IGNATIEFF, Michael (org.). *Wealth and Virtue: The Shaping of Political Economy in the Scottish Enlightenment*. Cambridge: Cambridge University Press, 1983.",
      "HONT, Istvan. *Jealousy of Trade: International Competition and the Nation-State in Historical Perspective*. Cambridge, MA: Harvard University Press, 2005.",
      "HUME, David. *A Treatise of Human Nature*. London: John Noon, 1739.",
      "HUME, David. *Essays and Treatises on Several Subjects*. London: T. Cadell, 1777.",
      "HUTCHESON, Francis. *An Inquiry into the Original of Our Ideas of Beauty and Virtue*. London: J. Darby, 1725.",
      "HUTCHESON, Francis. An Inquiry into the Original of Our Ideas of Beauty and Virtue. Londres: J. Darby, 1725.",
      "INIKORI, Joseph E. *Africans and the Industrial Revolution in England: A Study in International Trade and Economic Development*. Cambridge: Cambridge University Press, 2002.",
      "INNES, Joanna. *Inferior Politics: Social Problems and Social Policies in Eighteenth-Century Britain*. Oxford: Oxford University Press, 2009.",
      "JEVONS, William Stanley. *The Theory of Political Economy*. London: Macmillan, 1871.",
      "KAMES, Henry Home, Lord. *Sketches of the History of Man*. Edinburgh: W. Creech, 1774.",
      "KENNEDY, Gavin. *Adam Smith: A Moral Philosopher and His Political Economy*. Basingstoke: Palgrave Macmillan, 2008.",
      "KEYNES, John Maynard. *The General Theory of Employment, Interest and Money*. London: Macmillan, 1936.",
      "KEYNES, John Maynard. The General Theory of Employment, Interest and Money. Londres: Macmillan, 1936.",
      "LIST, Friedrich. *Das nationale System der politischen Oekonomie*. Stuttgart: J. G. Cotta, 1841.",
      "LIU, Glory M. *Adam Smith's America: How a Scottish Philosopher Became an Icon of American Capitalism*. Princeton: Princeton University Press, 2022.",
      "MACAULAY, Catharine. *Letters on Education*. London: C. Dilly, 1790.",
      "MAGNUSSON, Lars. *Mercantilism: The Shaping of an Economic Language*. London: Routledge, 1994.",
      "MALTHUS, Thomas Robert. *An Essay on the Principle of Population*. London: J. Johnson, 1798.",
      "MARCET, Jane. *Conversations on Political Economy*. London: Longman, Hurst, Rees, Orme, and Brown, 1816.",
      "MARSHALL, Alfred. *Principles of Economics*. London: Macmillan, 1890.",
      "MARTINEAU, Harriet. *Illustrations of Political Economy*. London: Charles Fox, 1832.",
      "MARTINEAU, Harriet. Illustrations of Political Economy. Londres: Charles Fox, 1832-1834. 9 v.",
      "MARX, Karl. *Das Kapital: Kritik der politischen Oekonomie*. Erster Band. Hamburg: Otto Meissner, 1867.",
      "MARX, Karl. Das Kapital. Kritik der politischen Oekonomie. Hamburgo: Otto Meissner, 1867. v. 1.",
      "MARX, Karl. *Das Kapital: Kritik der politischen Oekonomie*. Hamburg: Otto Meissner, 1867.",
      "MARX, Karl. *Early Writings*. Harmondsworth: Penguin, 1975.",
      "MARX, Karl; ENGELS, Friedrich. *Manifest der Kommunistischen Partei*. London: Workers' Educational Association, 1848.",
      "MARX, Karl. *Theorien über den Mehrwert*. Stuttgart: J. H. W. Dietz, 1905.",
      "MARX, Karl. *Theories of Surplus-Value*. Moscow: Progress Publishers, 1963.",
      "McCLOSKEY, Deirdre N. *Bourgeois Dignity: Why Economics Can't Explain the Modern World*. Chicago: University of Chicago Press, 2010.",
      "MCCLOSKEY, Deirdre N. The Bourgeois Virtues: Ethics for an Age of Commerce. Chicago: University of Chicago Press, 2006.",
      "MEEK, Ronald L.; RAPHAEL, D. D.; STEIN, Peter (ed.). Lectures on Jurisprudence. Oxford: Clarendon Press, 1978. Glasgow Edition, v. 5.",
      "MEEK, Ronald L. *Smith, Marx, and After: Ten Essays in the Development of Economic Thought*. London: Chapman and Hall, 1977.",
      "MEEK, Ronald L. *Social Science and the Ignoble Savage*. Cambridge: Cambridge University Press, 1976.",
      "MENGER, Carl. *Grundsätze der Volkswirthschaftslehre*. Wien: Wilhelm Braumüller, 1871.",
      "MENGER, Carl. *Grundsätze der Volkswirtschaftslehre*. Wien: Wilhelm Braumüller, 1871.",
      "MIES, Maria. *Patriarchy and Accumulation on a World Scale: Women in the International Division of Labour*. London: Zed Books, 1986.",
      "MILLAR, John. *Observations Concerning the Distinction of Ranks in Society*. London: J. Murray, 1771.",
      "MILL, John Stuart. *Principles of Political Economy with Some of Their Applications to Social Philosophy*. London: John W. Parker, 1848.",
      "MILL, John Stuart. *The Subjection of Women*. London: Longmans, Green, Reader, and Dyer, 1869.",
      "MIROWSKI, Philip. *More Heat than Light: Economics as Social Physics, Physics as Nature's Economics*. Cambridge: Cambridge University Press, 1989.",
      "MIZUTA, Hiroshi. Adam Smith's Library: A Catalogue. Oxford: Oxford University Press, 2000.",
      "MONTES, Leonidas. *Adam Smith in Context: A Critical Reassessment of Some Central Components of His Thought*. Basingstoke: Palgrave Macmillan, 2004.",
      "MORE, Hannah. *Strictures on the Modern System of Female Education*. London: T. Cadell Junior and W. Davies, 1799.",
      "MORGAN, Kenneth. *Slavery and the British Empire: From Africa to America*. Oxford: Oxford University Press, 2007.",
      "MORGAN, Mary S. *The World in the Model: How Economists Work and Think*. Cambridge: Cambridge University Press, 2012.",
      "MOSSNER, Ernest C.; ROSS, Ian Simpson (ed.). The Correspondence of Adam Smith. Oxford: Clarendon Press, 1977. Glasgow Edition, v. 6.",
      "MULLER, Jerry Z. *Adam Smith in His Time and Ours: Designing the Decent Society*. New York: Free Press, 1993.",
      "MUTHU, Sankar. *Enlightenment against Empire*. Princeton: Princeton University Press, 2003.",
      "NELSON, Julie A. *Economics for Humans*. Chicago: University of Chicago Press, 2006.",
      "NENADIC, Stana. *Lairds and Luxury: The Highland Gentry in Eighteenth-Century Scotland*. Edinburgh: John Donald, 2007.",
      "NORMAN, Jesse. Adam Smith: Father of Economics. Nova York: Basic Books, 2018.",
      "NORMAN, Jesse. *Adam Smith: What He Thought, and Why It Matters*. London: Allen Lane, 2018.",
      "O'BRIEN, D. P. *The Classical Economists Revisited*. Princeton: Princeton University Press, 2004.",
      "ONFIFE. Kirkcaldy Galleries: Museum Displays. Kirkcaldy: OnFife, 2024. Disponível em: https://www.onfife.com/visit-explore/museums-galleries/kirkcaldy-galleries/museum-displays/. Acesso em: 29 dez. 2026.",
      "OTTESON, James R. *Adam Smith's Marketplace of Life*. Cambridge: Cambridge University Press, 2002.",
      "PAGANELLI, Maria Pia. *The Routledge Guidebook to Smith's Wealth of Nations*. London: Routledge, 2020.",
      "PEART, Sandra J.; LEVY, David M. *The \"Vanity of the Philosopher\": From Equality to Hierarchy in Post-Classical Economics*. Ann Arbor: University of Michigan Press, 2005.",
      "PERELMAN, Michael. *The Invention of Capitalism: Classical Political Economy and the Secret History of Primitive Accumulation*. Durham: Duke University Press, 2000.",
      "PHILLIPSON, Nicholas. *Adam Smith: An Enlightened Life*. London: Allen Lane, 2010.",
      "PHILLIPSON, Nicholas. Adam Smith: An Enlightened Life. Londres: Allen Lane, 2010.",
      "PINCHBECK, Ivy. *Women Workers and the Industrial Revolution, 1750-1850*. London: Routledge, 1930.",
      "PITTS, Jennifer. *A Turn to Empire: The Rise of Imperial Liberalism in Britain and France*. Princeton: Princeton University Press, 2005.",
      "POLANYI, Karl. *The Great Transformation*. New York: Farrar and Rinehart, 1944.",
      "POSTONE, Moishe. *Time, Labor, and Social Domination: A Reinterpretation of Marx's Critical Theory*. Cambridge: Cambridge University Press, 1993.",
      "QUESNAY, François. Tableau économique. Versalhes: [s.n.], 1758.",
      "RAE, John. Life of Adam Smith. Londres: Macmillan, 1895.",
      "RAPHAEL, D. D. *Adam Smith*. Oxford: Oxford University Press, 1985.",
      "RAPHAEL, D. D.; MACFIE, A. L. Introduction. In: SMITH, Adam. The Theory of Moral Sentiments. Oxford: Clarendon Press, 1976. p. 1-52. Glasgow Edition, v. 1.",
      "RAPHAEL, D. D. The Impartial Spectator: Adam Smith's Moral Philosophy. Oxford: Oxford University Press, 2007.",
      "REID, Thomas. *An Inquiry into the Human Mind on the Principles of Common Sense*. Edinburgh: A. Kincaid and J. Bell, 1764.",
      "RENDALL, Jane. *The Origins of the Scottish Enlightenment*. London: Macmillan, 1978.",
      "RICARDO, David. *On the Principles of Political Economy, and Taxation*. London: John Murray, 1817.",
      "ROBERTSON, John. *The Case for the Enlightenment: Scotland and Naples, 1680-1760*. Cambridge: Cambridge University Press, 2005.",
      "ROBERTSON, William. *The History of Scotland during the Reigns of Queen Mary and of King James VI*. London: A. Millar, 1759.",
      "ROSS, Ian Simpson. *The Life of Adam Smith*. 2. ed. Oxford: Oxford University Press, 2010.",
      "ROSS, Ian Simpson. *The Life of Adam Smith*. Oxford: Clarendon Press, 1995.",
      "ROTHSCHILD, Emma. *Economic Sentiments: Adam Smith, Condorcet, and the Enlightenment*. Cambridge, MA: Harvard University Press, 2001.",
      "RUBIN, Isaak Illich. *A History of Economic Thought*. London: Ink Links, 1979.",
      "SAYER, Derek. *The Violence of Abstraction: The Analytic Foundations of Historical Materialism*. Oxford: Blackwell, 1987.",
      "SAY, Jean-Baptiste. *Traité d'économie politique*. Paris: Deterville, 1803.",
      "SCHABAS, Margaret. *The Natural Origins of Economics*. Chicago: University of Chicago Press, 2005.",
      "SCHUMPETER, Joseph A. *History of Economic Analysis*. New York: Oxford University Press, 1954.",
      "SCHWARZE, Michelle A. *Recognizing Resentment: Sympathy, Injustice, and Liberal Political Thought*. Cambridge: Cambridge University Press, 2020.",
      "SEBASTIANI, Silvia. *The Scottish Enlightenment: Race, Gender, and the Limits of Progress*. New York: Palgrave Macmillan, 2013.",
      "SEN, Amartya. *On Ethics and Economics*. Oxford: Basil Blackwell, 1987.",
      "SEN, Amartya. The Idea of Justice. Cambridge, MA: Belknap Press of Harvard University Press, 2009.",
      "SEN, Amartya. *The Idea of Justice*. Cambridge, MA: Harvard University Press, 2009.",
      "SEN, Amartya. *The Idea of Justice*. London: Allen Lane, 2009.",
      "SHER, Richard B. *Church and University in the Scottish Enlightenment: The Moderate Literati of Edinburgh*. Edinburgh: Edinburgh University Press, 1985.",
      "SKINNER, Andrew S. *A System of Social Science: Papers Relating to Adam Smith*. Oxford: Clarendon Press, 1979.",
      "SLEGERS, Roos. Localized and Isolated: Mary Wollstonecraft and Adam Smith on the Rich, Women, and Public Opinion. Social Philosophy and Policy, v. 42, n. 2, p. 295-313, 2025.",
      "SMITH, Adam. *An Inquiry into the Nature and Causes of the Wealth of Nations*. Edição de R. H. Campbell, A. S. Skinner e W. B. Todd. Oxford: Clarendon Press, 1976b.",
      "SMITH, Adam. An Inquiry into the Nature and Causes of the Wealth of Nations. Edição de R. H. Campbell e A. S. Skinner. Oxford: Clarendon Press, 1976. 2 v. Glasgow Edition, v. 2.",
      "SMITH, Adam. *An Inquiry into the Nature and Causes of the Wealth of Nations*. London: W. Strahan and T. Cadell, 1776.",
      "SMITH, Adam. *An Inquiry into the Nature and Causes of the Wealth of Nations*. London: W. Strahan; T. Cadell, 1776.",
      "SMITH, Adam. An Inquiry into the Nature and Causes of the Wealth of Nations. Londres: W. Strahan; T. Cadell, 1776. 2 v.",
      "SMITH, Adam. *A riqueza das nações: investigação sobre sua natureza e suas causas*. Tradução de Luiz João Baraúna. São Paulo: Abril Cultural, 1983.",
      "SMITH, Adam. *A riqueza das nações*. Tradução de Alexandre Amaral Rodrigues e Eunice Ostrensky. São Paulo: Martins Fontes, 2003.",
      "SMITH, Adam. *Essays on Philosophical Subjects*. Edição de W. P. D. Wightman e J. C. Bryce. Oxford: Clarendon Press, 1980.",
      "SMITH, Adam. Essays on Philosophical Subjects. Edição de W. P. D. Wightman e J. C. Bryce. Oxford: Clarendon Press, 1980. Glasgow Edition, v. 3.",
      "SMITH, Adam. *Essays on Philosophical Subjects*. Organização de W. P. D. Wightman e J. C. Bryce. Oxford: Clarendon Press, 1980.",
      "SMITH, Adam. *Lectures on Jurisprudence*. Edição de R. L. Meek, D. D. Raphael e P. G. Stein. Oxford: Clarendon Press, 1978.",
      "SMITH, Adam. *Lectures on Jurisprudence*. Organização de Ronald L. Meek, D. D. Raphael e Peter G. Stein. Oxford: Clarendon Press, 1978.",
      "SMITH, Adam. Lectures on Rhetoric and Belles Lettres. Edição de J. C. Bryce. Oxford: Clarendon Press, 1983. Glasgow Edition, v. 4.",
      "SMITH, Adam. *Recherches sur la nature et les causes de la richesse des nations*. Tradução de Germain Garnier. Paris: H. Agasse, 1802.",
      "SMITH, Adam. *Teoria dos sentimentos morais*. Tradução de Lya Luft. São Paulo: Martins Fontes, 1999.",
      "SMITH, Adam. *The Correspondence of Adam Smith*. Edição de Ernest Campbell Mossner e Ian Simpson Ross. Oxford: Clarendon Press, 1977.",
      "SMITH, Adam. *Theorie der moralischen Empfindungen*. Tradução de Christian Garve. Leipzig: Dyck, 1791.",
      "SMITH, Adam. *The Theory of Moral Sentiments*. Edição de D. D. Raphael e A. L. Macfie. Oxford: Clarendon Press, 1976.",
      "SMITH, Adam. The Theory of Moral Sentiments. Edição de D. D. Raphael e A. L. Macfie. Oxford: Clarendon Press, 1976. Glasgow Edition, v. 1.",
      "SMITH, Adam. The Theory of Moral Sentiments. 6. ed. Londres: A. Strahan; T. Cadell, 1790.",
      "SMITH, Adam. *The Theory of Moral Sentiments*. London: A. Millar, 1759.",
      "SMITH, Adam. The Theory of Moral Sentiments. Londres: Andrew Millar, 1759.",
      "SMOUT, T. C. *A History of the Scottish People, 1560-1830*. London: Collins, 1969.",
      "STEWART, Dugald. Account of the Life and Writings of Adam Smith, LL.D. In: SMITH, Adam. *Essays on Philosophical Subjects*. Oxford: Clarendon Press, 1980.",
      "STIGLER, George J. Smith's Travels on the Ship of State. *History of Political Economy*, Durham, v. 3, n. 2, p. 265-277, 1971.",
      "STIGLER, George J. *The Economist as Preacher and Other Essays*. Chicago: University of Chicago Press, 1982.",
      "TRIBE, Keith. *Land, Labour and Economic Discourse*. London: Routledge and Kegan Paul, 1978.",
      "TRIBE, Keith. *Strategies of Economic Order: German Economic Discourse, 1750-1950*. Cambridge: Cambridge University Press, 1995.",
      "TRIBE, Keith. *The Economy of the Word: Language, History, and Economics*. Oxford: Oxford University Press, 2015.",
      "UNIVERSITY OF EDINBURGH. Adam Smith. Edimburgo: University of Edinburgh Library, 2024. Disponível em: https://library.ed.ac.uk/heritage-collections/collections-and-search/rare-books-manuscripts/rare-books-directory-section/adam-smith. Acesso em: 29 dez. 2026.",
      "UNIVERSITY OF GLASGOW. Adam Smith's Library. Glasgow: University of Glasgow, 2025. Disponível em: https://adamsmithslibrary.gla.ac.uk/. Acesso em: 29 dez. 2026.",
      "UNIVERSITY OF GLASGOW. Rare Text by Adam Smith on Display in His Hometown. Glasgow: University of Glasgow, 2024. Disponível em: https://www.gla.ac.uk/explore/glasgowsocialscienceshub/resources/all/headline_1133980_en.html. Acesso em: 29 dez. 2026.",
      "UNIVERSITY OF GLASGOW. University of Glasgow Marks Adam Smith's 300th Birthday. Glasgow: University of Glasgow, 2023. Disponível em: https://www.gla.ac.uk/news/archiveofnews/2023/june/headline_972623_en.html. Acesso em: 29 dez. 2026.",
      "VALENZE, Deborah. *The First Industrial Woman*. New York: Oxford University Press, 1995.",
      "VINER, Jacob. Adam Smith and Laissez Faire. *Journal of Political Economy*, Chicago, v. 35, n. 2, p. 198-232, 1927.",
      "WALRAS, Léon. *Éléments d'économie politique pure*. Lausanne: L. Corbaz, 1874.",
      "WARING, Marilyn. *If Women Counted: A New Feminist Economics*. San Francisco: Harper and Row, 1988.",
      "WEINSTEIN, Jack Russell. Adam Smith (1723-1790). In: INTERNET ENCYCLOPEDIA OF PHILOSOPHY. [S.l.]: Internet Encyclopedia of Philosophy, [s.d.]. Disponível em: https://iep.utm.edu/smith/. Acesso em: 29 dez. 2026.",
      "WENNERLIND, Carl. *Casualties of Credit: The English Financial Revolution, 1620-1720*. Cambridge, MA: Harvard University Press, 2011.",
      "WERHANE, Patricia H. *Adam Smith and His Legacy for Modern Capitalism*. New York: Oxford University Press, 1991.",
      "WHATMORE, Richard. *Against War and Empire: Geneva, Britain, and France in the Eighteenth Century*. New Haven: Yale University Press, 2012.",
      "WILLIAMS, Eric. *Capitalism and Slavery*. Chapel Hill: University of North Carolina Press, 1944.",
      "WINCH, Donald. *Adam Smith's Politics: An Essay in Historiographic Revision*. Cambridge: Cambridge University Press, 1978.",
      "WINCH, Donald. *Riches and Poverty: An Intellectual History of Political Economy in Britain, 1750-1834*. Cambridge: Cambridge University Press, 1996.",
      "WOLLSTONECRAFT, Mary. *A Vindication of the Rights of Woman*. London: J. Johnson, 1792.",
      "WOLLSTONECRAFT, Mary. A Vindication of the Rights of Woman: With Strictures on Political and Moral Subjects. Londres: J. Johnson, 1792.",
      "YOUNG, Jeffrey T. *Economics as a Moral Science: The Political Economy of Adam Smith*. Cheltenham: Edward Elgar, 1997."
    ],
    "consensosAcademicos": "Consenso: Smith não foi fundador isolado nem profeta do laissez-faire absoluto; simpatia/espectador imparcial e divisão do trabalho/mercado pertencem a um mesmo projeto, com deveres do soberano e desconfiança de monopólios.",
    "controversiasELimitacoesDasFontes": "Debates: alcance da mão invisível, problema Adam Smith, escravidão/colonialismo, mulheres e cuidado, números de edições/tiragens e recepção política posterior. Papéis destruídos em 1790 limitam o arquivo; anotações de alunos não são texto autógrafo."
  },
};
