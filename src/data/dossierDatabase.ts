import { DossierTopic, QuizQuestion } from '../types/dossier';

export const DOSSIER_TOPICS: DossierTopic[] = [
  {
    id: 1,
    categoryNumber: '01',
    title: 'Revolução Russa e Tomada do Poder',
    category: 'Revolução Russa',
    period: '1905-1917',
    periodLabel: '1905–1917 · Queda Czarista e Outubro',
    tagline: 'Domingo Sangrento de 1905, Revoluções de Fevereiro e Outubro de 1917 e dissolução da Constituinte.',
    summary: 'A trajetória de desagregação do Império Russo através da revolta popular de 1905, a abdicação do Czar Nicolau II em 2 [15] de março de 1917, a dualidade de poderes entre o Governo Provisório e o Soviete de Petrogrado, culminando no golpe armado bolchevique de 24–25 de outubro [6–7 de novembro] de 1917 e no encerramento forçado da Assembleia Constituinte em 5–6 [18–19] de janeiro de 1918.',
    mainSubjects: ['Revolução de 1905', 'Revolução de Fevereiro de 1917', 'Revolução de Outubro de 1917', 'Teses de Abril de Lenin', 'Dissolução da Assembleia Constituinte'],
    historicalContext: 'Com a mobilização militar de mais de 15 milhões de camponeses na Primeira Guerra Mundial, hiperinflação de 400% (1914–1917) e colapso ferroviário, motins de operários e soldados forçaram a abdicação de Nicolau II. Os bolcheviques, sob liderança de Lenin e Trotsky, capitalizaram o descontentamento com o slogan "Paz, Pão e Terra". Ao tomarem os centros nevrálgicos de Petrogrado em 24–25 de outubro [6–7 de novembro] de 1917, assumiram o controle governamental antes da ratificação no II Congresso dos Sovietes.',
    academicConsensus: 'Historiadores contemporâneos como Richard Pipes, Orlando Figes e J. Arch Getty documentam que a tomada de poder em outubro foi uma insurreição militar conspiratória altamente coordenada pelo Comitê Militar Revolucionário (VRK), seguida da repressão imediata ao pluripartidarismo socialista e pelo fechamento à mão armada da Assembleia Constituinte em janeiro de 1918, onde os bolcheviques obtiveram apenas 23,5% dos votos frente a 40,4% dos Socialistas-Revolucionários. Esse consenso, porém, não é unilateral: Alexander Rabinowitch e Sheila Fitzpatrick mostram que a insurreição só foi viável pela radicalização de operários, soldados e marinheiros de Petrogrado e pela dissolução prévia da autoridade do Governo Provisório, de modo que organização conspiratória e apoio social parcial coexistiram, sem maioria nacional bolchevique, como confirmaram as eleições para a Assembleia Constituinte.',
    keyActors: ['Vladimir Lenin', 'Leon Trotsky', 'Alexander Kerensky', 'Nicolau II', 'Viktor Chernov'],
    historiansInvolved: ['Sheila Fitzpatrick', 'J. Arch Getty', 'Orlando Figes', 'Richard Pipes', 'Alexander Rabinowitch'],
    historicalImpact: 'Encerrou mais de três séculos da dinastia Romanov, liquidou a jovem experiência parlamentar russa e estabeleceu as bases do primeiro Estado socialista unipartidário da história moderna.',
    quote: {
      text: 'Todo o poder aos sovietes! Não apoiar em nada o Governo Provisório.',
      author: 'Vladimir Lenin',
      context: 'Teses de Abril, Pravda nº 26, 7 [20] de abril de 1917 (RGASPI f. 2)'
    },
    primarySources: [
      {
        title: 'Decreto sobre a Paz e Decreto sobre a Terra (Outubro de 1917)',
        institution: 'Yale Avalon Project / Soviet Diplomatic Archives',
        documentType: 'Decreto / Ordem',
        year: '1917',
        archiveReference: 'RGASPI f. 2, op. 1, d. 4390 (Manuscritos originais com correções de próprio punho de Lenin)',
        transcriptionPt: 'O Governo Operário e Camponês abole imediatamente a propriedade latifundiária sobre a terra sem qualquer indenização. As terras passam à disposição dos comitês agrários locais.',
        abntCitation: 'LENIN, V. I. Decretos do II Congresso dos Sovietes de Toda a Rússia. Moscou: Coleção Documental do Estado Soviético, 1917. Disponível via Yale Avalon Project e RGASPI f. 2.',
        chicagoCitation: 'Lenin, Vladimir. 1917. "Decrees on Peace and Land." Second All-Russian Congress of Soviets. Yale Avalon Historical Collection.',
        relatedHistorians: ['Sheila Fitzpatrick', 'Richard Pipes']
      },
      {
        title: 'Decreto de Dissolução da Assembleia Constituinte de Toda a Rússia (6 de janeiro [19 de janeiro] de 1918)',
        institution: 'German History in Documents and Images / Library of Congress',
        documentType: 'Decreto / Ordem',
        year: '1918',
        archiveReference: 'RGASPI f. 17, op. 1, d. 102; Izvestia nº 5 (269), 6 de janeiro de 1918; LoC Revelations Box 1',
        transcriptionPt: 'A Assembleia Constituinte, eleita sob velhas listas e controlada pela burguesia contrarrevolucionária, recusou-se a reconhecer a Declaração dos Direitos do Povo Trabalhador. O Comitê Executivo Central decreta: a Assembleia Constituinte fica dissolvida.',
        abntCitation: 'RÚSSIA SOVIÉTICA. Decreto sobre a Dissolução da Assembleia Constituinte. VTsIK, 6 de janeiro de 1918. Arquivo Estatal RGASPI f. 17 / Library of Congress.',
        chicagoCitation: 'All-Russian Central Executive Committee. 1918. "Decree on the Dissolution of the Constituent Assembly." Petrograd: VTsIK. LoC.',
        relatedHistorians: ['J. Arch Getty', 'Orlando Figes']
      }
    ]
  },
  {
    id: 2,
    categoryNumber: '02',
    title: 'Lenin e o Bolchevismo: Monopólio Político e Repressão Interna',
    category: 'Lenin e o Bolchevismo',
    period: '1917-1924',
    periodLabel: '1917–1924 · Governo de Lenin, Guerra Civil e Terror',
    tagline: 'Cheka, Terror Vermelho de 1918, telegramas de Penza, insurreição de Tambov e massacre de Kronstadt.',
    summary: 'A investigação sobre a concentração do poder político, a repressão aos partidos concorrentes e a institucionalização dos órgãos de segurança do Estado sob a liderança de Vladimir Lenin (1917–1924). Examina os telegramas de Penza, a fundação e poderes extraordinários da Cheka por Dzerzhinsky, a coerção no campo durante a Guerra Civil, a revolta de Tambov e a repressão militar aos marinheiros de Kronstadt, além dos antecedentes do sistema de campos de detenção.',
    mainSubjects: ['Terror Vermelho de 1918', 'Cheka e Poderes Extraordinários', 'Telegramas de Lenin a Penza', 'Rebelião de Tambov (1920–1921)', 'Revolta de Kronstadt (1921)', 'Primeiros Campos de Confinamento'],
    historicalContext: 'Em meio ao colapso do Estado imperial, à Guerra Civil e à crise catastrófica de abastecimento urbano, o governo bolchevique institucionalizou medidas de exceção. A supressão de garantias judiciais, a criação da Cheka e as requisições forçadas de grãos (Comunismo de Guerra) desencadearam revoltas massivas no campo e sublevações na base naval de Kronstadt, reprimidas com rigor militar e punições coletivas.',
    academicConsensus: 'A historiografia contemporânea (Oleg Khlevniuk, Sheila Fitzpatrick, Alexander Rabinowitch, Richard Pipes, Matthew Rendle, Alan Barenberg) documenta que o monopólio político e os primeiros campos de detenção foram estabelecidos diretamente sob Lenin e Dzerzhinsky. Há consenso metodológico de que ordens como o telegrama de Penza comprovam diretrizes de violência extrema da liderança central, mas exigem distinção crítica entre intenção governamental, execução efetiva e desagregação analítica das vítimas. O debate historiográfico não opõe violência e ausência de violência, mas interpretações sobre sua origem e alcance: Richard Pipes enfatiza a responsabilidade direta do regime de Lenin, enquanto Sheila Fitzpatrick e Alexander Rabinowitch destacam como guerra civil, colapso econômico e disputas internas moldaram a institucionalização da repressão, sem que isso apague as ordens documentadas da liderança central.',
    keyActors: ['Vladimir Lenin', 'Felix Dzerzhinsky', 'Mikhail Tukhachevsky', 'Stepan Petrichenko', 'Yevgenia Bosch', 'Aleksandr Antonov'],
    historiansInvolved: ['Oleg V. Khlevniuk', 'Matthew Rendle', 'Alan Barenberg', 'Paul Avrich', 'Sheila Fitzpatrick', 'Richard Pipes', 'Alexander Rabinowitch'],
    historicalImpact: 'Eliminou o pluralismo político na Rússia, subordinou os sovietes e sindicatos ao partido único e estabeleceu os precedentes e instrumentos policiais que serviram de matriz para a subsequente consolidação do totalitarismo soviético.',
    quote: {
      text: 'Camaradas! A revolta dos kulaks nos vossos cinco distritos deve ser esmagada sem piedade... Enforquem (e façam de modo que o povo veja) nada menos que 100 kulaks conhecidos, homens ricos, sanguessugas. Façam isso de forma que a centenas de verstas as pessoas vejam e tremam.',
      author: 'Vladimir Lenin',
      context: 'Telegrama aos comunistas de Penza, 11 de agosto de 1918 (RTsKhIDNI / RGASPI f. 2, op. 1, d. 6898)'
    },
    primarySources: [
      {
        title: 'Telegrama de Lenin a Yevgenia Bosch (9 de agosto de 1918)',
        institution: 'Marxists Internet Archive / Progress Publishers',
        documentType: 'Telegrama Oficial',
        year: '1918',
        archiveReference: 'Lenin Collected Works, v. 36, p. 489',
        transcriptionPt: 'É necessário conduzir um terror de massa implacável contra os kulaks, padres e guardas-brancos; os indivíduos suspeitos devem ser trancados em um campo de concentração fora da cidade.',
        abntCitation: 'LENIN, V. I. Telegram to Yevgenia Bosch. 9 ago. 1918. Lenin Collected Works, v. 36, p. 489. Progress Publishers.',
        chicagoCitation: 'Lenin, Vladimir I. 1918. "Telegram to Yevgenia Bosch." Lenin Collected Works 36: 489.',
        relatedHistorians: ['Alan Barenberg', 'Oleg V. Khlevniuk']
      },
      {
        title: 'Telegrama de Lenin aos Comunistas de Penza - Ordem de Enforcamento (11 de agosto de 1918)',
        institution: 'RGASPI (Arquivo Estatal Russo de História Sociopolítica)',
        documentType: 'Telegrama de Comando',
        year: '1918',
        archiveReference: 'RTsKhIDNI / RGASPI f. 2, op. 1, d. 6898, ll. 1–1 verso',
        transcriptionPt: 'Camaradas! A insurreição dos kulaks deve ser esmagada sem piedade. 1) Enforcar publicamente (de modo que a população veja) nada menos que 100 kulaks e sanguessugas conhecidos. 2) Publicar seus nomes. 3) Tomar todo o seu trigo. 4) Designar reféns. Façam isso de forma que as pessoas a centenas de verstas vejam e tremam.',
        abntCitation: 'LENIN, V. I. Telegrama a Kuraev, Bosch, Minkin e outros comunistas de Penza. 11 de agosto de 1918. Arquivo RTsKhIDNI / RGASPI f. 2, op. 1, d. 6898.',
        chicagoCitation: 'Lenin, Vladimir. 1918. "Telegram to Penza Communists." Russian State Archive of Socio-Political History (RGASPI), fond 2, opis 1, delo 6898.',
        relatedHistorians: ['Richard Pipes', 'Oleg V. Khlevniuk']
      },
      {
        title: 'Relatório Oficial de Antonov-Ovseenko sobre Tambov (1921)',
        institution: 'Slavic Review / Arquivos Militares da Guerra Civil',
        documentType: 'Relatório Administrativo Militar',
        year: '1921',
        archiveReference: 'Slavic Review, v. 25, n. 3, p. 497–512, 1966 (DOI: 10.2307/2492859)',
        transcriptionPt: 'Relatório detalhado à liderança central sobre as causas socioeconômicas da revolta camponesa na província de Tambov, a resistência armada contra os destacamentos de confisco e a aplicação de medidas de cerco, internação de reféns e repressão militar.',
        abntCitation: 'ANTONOV-OVSEENKO, V. Relatório sobre a Insurreição de Tambov. 1921. Reconstrução documental em Slavic Review, v. 25, n. 3, 1966.',
        chicagoCitation: 'Antonov-Ovseenko, Vladimir. 1921. "Report on the Tambov Rebellion." Reconstructed in Slavic Review 25 (3): 497–512.',
        relatedHistorians: ['Lynne Viola', 'Alexander Rabinowitch']
      },
      {
        title: 'Resolução da Tripulação do Navio Petropavlovsk e Registros de Kronstadt (1921)',
        institution: 'Hoover Institution Archives / Memorial Society',
        documentType: 'Resolução Política / Registros Militares',
        year: '1921',
        archiveReference: 'Avrich (1970) / Hoover Archival Document Coll. Russian Civil War, Box 14',
        transcriptionPt: 'Exigimos: 1. Novas eleições secretas para os sovietes com plena liberdade de agitação; 2. Liberdade de expressão e de imprensa para operários, camponeses e anarquistas; 3. Libertação de todos os presos políticos socialistas; 4. Fim do monopólio do Partido Comunista sobre os órgãos de representação popular.',
        abntCitation: 'MARINHEIROS DE KRONSTADT. Resolução da Reunião Geral da 1ª e 2ª Esquadras do Báltico. Kronstadt: Navio Petropavlovsk, 28 fev. 1921. In: AVRICH, Paul. Kronstadt 1921. Princeton: Princeton University Press, 1970.',
        chicagoCitation: 'Kronstadt Sailors. 1921. "Resolution of the Petropavlovsk Meeting." In Kronstadt 1921, by Paul Avrich. Princeton University Press.',
        relatedHistorians: ['Paul Avrich', 'Sheila Fitzpatrick']
      }
    ]
  },
  {
    id: 3,
    categoryNumber: '03',
    title: 'Stalin e o Grande Terror: Expurgos e Culto',
    category: 'Stalin e o Grande Terror',
    period: '1924-1953',
    periodLabel: '1924–1953 · Governo de Stalin (Auge do Terror: 1937–1938)',
    tagline: 'Os Julgamentos de Moscou, a Ordem Operacional nº 00447 do NKVD, cotas de fuzilamento e culto ao líder.',
    summary: 'A investigação histórica sobre a consolidação do poder de Stalin, os Processos de Moscou, as operações secretas de massa geridas por cotas territoriais, a atuação do NKVD sob Nikolai Yezhov e a edificação do culto à personalidade. Examina a documentação primária soviética, incluindo a Ordem nº 00447, a decisão do Politburo de 2 de julho de 1937, as listas de execução rubricadas por Stalin e a comunicação de 10 de janeiro de 1939 sobre métodos físicos em interrogatórios.',
    mainSubjects: ['Ordem Operacional nº 00447', 'Processos de Moscou (1936–1938)', 'Cotas Regionais de Fuzilamento', 'Comunicação sobre Métodos Físicos (1939)', 'Operações Nacionais do NKVD', 'Culto à Personalidade'],
    historicalContext: 'A partir da coletivização forçada e da fome de 1932–1933, o Estado soviético intensificou o emprego de categorias penais de inimigos de classe. O assassinato de Sergei Kirov em dezembro de 1934 serviu de pretexto para leis extraordinárias de exceção. Entre 1937 e 1938, operações secretas de massa do NKVD e comissões extraordinárias (Troikas) executaram mais de 681.000 pessoas em escala industrial, enquanto os julgamentos públicos eliminavam a liderança histórica bolchevique.',
    academicConsensus: 'A historiografia contemporânea baseada em arquivos desclassificados (Oleg Khlevniuk, J. Arch Getty, Stephen Kotkin, Robert Conquest, Sheila Fitzpatrick, Marc Jansen, Nikita Petrov, Nicolas Werth) estabelece que o Grande Terror foi uma política de Estado concebida e monitorada pela direção central do Kremlin. Reconhece-se a cifra arquivística de 681.692 fuzilamentos no biênio 1937–1938, ressaltando o cuidado metodológico em desagregações de categorias (prisões, condenações e execuções) e a interação entre diretrizes superiores e histerias burocráticas provinciais. Permanece em debate o peso relativo entre comando central, iniciativa de Yezhov e do NKVD e radicalização das instâncias regionais: J. Arch Getty e Oleg Naumov documentam a dinâmica burocrática da repressão, enquanto Oleg Khlevniuk e Stephen Kotkin sublinham a supervisão direta de Stalin, de modo que responsabilidade central e participação institucional não são alternativas excludentes.',
    keyActors: ['Iosif Stalin', 'Nikolai Yezhov', 'Vyacheslav Molotov', 'Andrei Vyshinsky', 'Nikolai Bukharin', 'Grigory Zinoviev', 'Lev Kamenev', 'Mikhail Tukhachevsky'],
    historiansInvolved: ['Oleg V. Khlevniuk', 'J. Arch Getty', 'Stephen Kotkin', 'Robert Conquest', 'Sheila Fitzpatrick', 'Marc Jansen', 'Nikita Petrov', 'Nicolas Werth', 'Gábor T. Rittersporn'],
    historicalImpact: 'Consolidou o poder autocrático absoluto de Stalin, eliminou qualquer dissenso político na URSS, decapitou o comando militar às vésperas da Segunda Guerra Mundial e institucionalizou o terror e a vigilância permanente como pilares do regime.',
    quote: {
      text: 'O Comitê Central do Partido considera que os métodos de pressão física contra sabotadores e agentes de espionagem teimosos foram autorizados pelo Comitê Central em 1937 e devem continuar sendo aplicados obrigatoriamente.',
      author: 'Iosif Stalin e Vyacheslav Molotov',
      context: 'Comunicação oficial do Comitê Central do PCUS, 10 de janeiro de 1939 (RGASPI f. 558, op. 11, d. 56)'
    },
    primarySources: [
      {
        title: 'Ordem Operacional nº 00447 do NKVD (30 de julho de 1937)',
        institution: 'Arquivo Estatal da Federação Russa (GARF) / Memorial Krasnoyarsk',
        documentType: 'Ordem Operacional Secreta',
        year: '1937',
        archiveReference: 'GARF f. R-9401, op. 1, d. 4157, ll. 1-24',
        transcriptionPt: 'Operação de repressão contra ex-kulaks, criminosos e elementos anti-soviéticos. As pessoas sujeitas a repressão são divididas em duas categorias: 1ª Categoria: indivíduos mais hostis, sujeitos a fuzilamento imediato; 2ª Categoria: indivíduos menos ativos, sentenciados a 8 a 10 anos de campo de concentração. Criação das Troikas provinciais e fixação de cotas territoriais preliminares.',
        abntCitation: 'YEZHOV, Nikolai. Ordem Operacional nº 00447 do Comissariado do Povo de Assuntos Internos. Moscou: NKVD, 30 de julho de 1937. Arquivo GARF f. R-9401. Transcrição: Memorial Krasnoyarsk.',
        chicagoCitation: 'Yezhov, Nikolai. 1937. "Operational Order No. 00447: On the Operation to Repress Former Kulaks, Criminals and Other Anti-Soviet Elements." Moscow: NKVD. GARF.',
        relatedHistorians: ['Oleg V. Khlevniuk', 'Nicolas Werth']
      },
      {
        title: 'Decisão do Politburo do CC do PCUS de 2 de julho de 1937',
        institution: 'RGASPI (Arquivo Estatal Russo de História Sociopolítica)',
        documentType: 'Resolução Política de Cúpula',
        year: '1937',
        archiveReference: 'RGASPI f. 17, op. 163, d. 1152, l. 41',
        transcriptionPt: 'Decisão determinando aos secretários do partido e chefes regionais do NKVD o cadastramento de todos os elementos anti-soviéticos retornados e a apresentação urgente ao Comitê Central de cotas para fuzilamento e deportação em até 5 dias.',
        abntCitation: 'STALIN, Iosif. Resolução do Politburo sobre Elementos Antissoviéticos. Moscou: Comitê Central do PCUS, 2 de julho de 1937. Arquivo RGASPI f. 17.',
        chicagoCitation: 'Stalin, Joseph. 1937. "Politburo Decision on Anti-Soviet Elements." Moscow: Central Committee. RGASPI.',
        relatedHistorians: ['J. Arch Getty', 'Oleg V. Khlevniuk']
      },
      {
        title: 'Listas de Execução do Politburo rubricadas por Stalin (1937–1938)',
        institution: 'Arquivo do Presidente da Federação Russa (AP RF) / Yale University Press',
        documentType: 'Listas Nominais de Condenação',
        year: '1938',
        archiveReference: 'AP RF f. 3, op. 24, d. 419, ll. 165-170; Annals of Communism Series',
        transcriptionPt: 'Listas nominais de indivíduos processados pelo Colégio Militar da Suprema Corte da URSS na 1ª Categoria (Fuzilamento). No cabeçalho da maioria das 383 pastas consta de próprio punho: "A favor do fuzilamento. I. Stalin. V. Molotov".',
        abntCitation: 'STALIN, Iosif; MOLOTOV, Vyacheslav. Listas de Fuzilamento do Politburo (1937–1938). Moscou: Arquivo Presidencial da Federação Russa (AP RF). Série Annals of Communism.',
        chicagoCitation: 'Stalin, Joseph, and Vyacheslav Molotov. 1938. "Stalinist Execution Lists for the Military Collegium." Moscow: AP RF.',
        relatedHistorians: ['Stephen Kotkin', 'Oleg V. Khlevniuk']
      },
      {
        title: 'Comunicação Circular de Stalin e Molotov sobre Métodos Físicos (10 de janeiro de 1939)',
        institution: 'RGASPI / Hoover Institution Archives',
        documentType: 'Circular Secreta Partidária',
        year: '1939',
        archiveReference: 'RGASPI f. 558, op. 11, d. 56, ll. 17-18',
        transcriptionPt: 'O Comitê Central do Partido esclarece que a aplicação de métodos de pressão física nos interrogatórios do NKVD foi permitida desde 1937 com a autorização expressa do Comitê Central... Deve ser aplicada sem exceção contra os inimigos desmascarados do povo.',
        abntCitation: 'STALIN, Iosif; MOLOTOV, Vyacheslav. Telegrama Circular aos Comitês Regionais sobre Métodos de Pressão Física. Moscou: RGASPI f. 558, 10 de janeiro de 1939.',
        chicagoCitation: 'Stalin, Joseph, and Vyacheslav Molotov. 1939. "Secret Telegram on Physical Pressure Methods." Moscow: RGASPI.',
        relatedHistorians: ['Marc Jansen', 'Nikita Petrov']
      }
    ]
  },
  {
    id: 4,
    categoryNumber: '04',
    title: 'Perseguição Religiosa, Científica e Censura',
    category: 'Perseguição Religiosa e Intelectual',
    period: '1924-1953',
    periodLabel: '1917–1953 · Repressão Ideológica',
    tagline: 'Liga dos Ateus Militantes, destruição de templos, o obscurantismo do lysenkoísmo e a censura do Glavlit.',
    summary: 'A tentativa sistemática do Estado soviético de extirpar a fé religiosa e subordinar as ciências e as artes aos dogmas do marxismo-leninismo. Incluiu a dinamitação da Catedral de Cristo Salvador (1931), a execução de dezenas de milhares de padres ortodoxos, rabinos e clérigos islâmicos, o aprisionamento de cientistas (como Nikolai Vavilov) e a imposição do realismo socialista.',
    mainSubjects: ['Liga dos Ateus Militantes', 'Destruição de Templos Religiosos', 'Caso Trofim Lysenko na Genética', 'Censura Prévia (Glavlit)', 'Perseguição a Escritores (Mandelstam, Akhmatova, Pasternak)'],
    historicalContext: 'A Constituição soviética garantia formalmente liberdade de culto, mas o decreto de separação Igreja-Estado permitiu confisco de bens e campanhas de difamação pública. Na ciência, a biologia mendeliana foi declarada "ciência burguesa reacionária" em favor da pseudociência lamarckiana de Lysenko, arruinando a agricultura.',
    academicConsensus: 'A historiografia documenta que a repressão à Igreja Ortodoxa e a minorias religiosas foi uma das mais ferozes do século XX. O caso Lysenko é estudado como exemplo máximo de subversão da verdade científica pelo dogma ideológico sob coerção policial. A historiografia nomeia, porém, variações decisivas de intensidade e de alvo: Victoria Smolkin mostra que o ateísmo oficial nunca ocupou por completo o espaço religioso, Brian Kassof reconstrói a censura como instituição com práticas próprias e os estudos sobre Lysenko distinguem o caso extremo da genética de outras áreas científicas, de modo que princípio de controle comum não significou campanha uniforme.',
    keyActors: ['Emelian Yaroslavsky (Liga dos Ateus)', 'Trofim Lysenko', 'Nikolai Vavilov', 'Osip Mandelstam'],
    historiansInvolved: ['Sheila Fitzpatrick', 'Hiroaki Kuromiya', 'Richard Pipes'],
    historicalImpact: 'Centenas de milhares de mosteiros e templos históricos foram destruídos ou transformados em depósitos e prisões; a genética soviética retrocedeu décadas em relação ao padrão internacional.',
    quote: {
      text: 'A genética formal e a teoria dos genes de Morgan são invenções burguesas decadentes. O ambiente modifica diretamente as características hereditárias da planta cultivada.',
      author: 'Trofim Lysenko',
      context: 'Discurso na Sessão da Academia Lenin de Ciências Agrícolas (VASKhNIL), agosto de 1948'
    },
    primarySources: [
      {
        title: 'Decreto sobre as Associações Religiosas de Toda a Rússia (8 de abril de 1929)',
        institution: 'Library of Congress / USHMM',
        documentType: 'Decreto / Ordem',
        year: '1929',
        archiveReference: 'Sobranie Uzakonenii RSFSR, 1929, nº 35, art. 353 / LoC Revelations Box 3',
        transcriptionPt: 'É terminantemente proibido às organizações religiosas criar fundos de ajuda mútua, organizar círculos para estudos bíblicos ou literários, abrir bibliotecas e salas de leitura, ou ministrar qualquer instrução religiosa a menores de idade.',
        abntCitation: 'UNIÃO SOVIÉTICA. Decreto sobre Associações Religiosas. VTsIK e Sovnarkom da RSFSR, 8 de abril de 1929. Tradução arquivada Library of Congress / Harvard.',
        chicagoCitation: 'All-Russian Central Executive Committee. 1929. "Law on Religious Associations." Moscow: Sovnarkom. Library of Congress.'
      },
      {
        title: 'Prontuário do NKVD sobre a Prisão do Acadêmico Nikolai Vavilov (6 de agosto de 1940)',
        institution: 'Memorial Society / Arquivos Centrais do FSB',
        documentType: 'Relatório de Inteligência',
        year: '1940',
        archiveReference: 'FSB Archival File nº R-23114 (Vavilov, N. I.)',
        transcriptionPt: 'Acusação: Vavilov liderava organização antisoviética de sabotagem no Instituto de Produção Vegetal, sabotando a produção agrícola da URSS em conluio com centros científicos capitalistas britânicos. Sentença: Pena capital (comutada para 20 anos; Vavilov morreu de inanição na prisão de Saratov em 1943).',
        abntCitation: 'NKVD. Dossiê Investigativo nº R-23114: Nikolai Ivanovich Vavilov. Moscou: Arquivo Central da Segurança de Estado (FSB), 1940.',
        chicagoCitation: 'People\'s Commissariat for Internal Affairs (NKVD). 1940. "Investigative Case of Academician N. I. Vavilov." Central FSB Archives.'
      }
    ]
  },
  {
    id: 5,
    categoryNumber: '05',
    title: 'Economia e Sociedade: Planos Quinquenais e Escassez',
    category: 'Economia e Sociedade Soviética',
    period: '1924-1953',
    periodLabel: '1928–1985 · Economia de Comando',
    tagline: 'Gosplan, metas industriais irrealistas, coletivização forçada, stakhanovismo e as filas perenes do consumidor.',
    summary: 'A edificação do modelo de planificação centralizada soviética após o fim da NEP. O Estado monopolizou os meios de produção, impôs a coletivização forçada da terra através dos Kolkhozes, priorizou indústrias pesadas e militares em detrimento dos bens de consumo básico, gerando escassez crônica, filas e o florescimento da economia informal subterrânea (blat).',
    mainSubjects: ['Planos Quinquenais (Pyatiletka)', 'Gosplan e Metas Centrais', 'Stakhanovismo e Mobilização Operária', 'Filas e Escassez de Alimentos', 'Kolkhozes e Sovkhozes'],
    historicalContext: 'Em 1928, Stalin proclamou a necessidade de "superar o atraso de cem anos em dez anos, ou seremos esmagados". O esforço colossal de industrialização foi custeado pela extração predatória de recursos do campo e pelo trabalho compulsório penal, sacrificando o padrão de vida civil.',
    academicConsensus: 'Economistas como Alec Nove, R. W. Davies e Stephen G. Wheatcroft demonstraram a irracionalidade intrínseca da economia de comando soviética ("economia de escassez"), incapaz de calcular preços de mercado, coordenar milhões de insumos e satisfazer as necessidades da população. Esse juízo convive com o reconhecimento, na historiografia econômica, de que a industrialização foi real e mensurável: Mark Harrison e Paul Gregory medem crescimento, produtividade e inflação oculta das estatísticas, enquanto os estudos sobre escassez e economia informal mostram o custo cotidiano do modelo, de modo que eficácia mobilizadora e irracionalidade alocativa são duas faces documentadas do mesmo sistema.',
    keyActors: ['Iosif Stalin', 'Valerian Kuibyshev (Gosplan)', 'Alexei Stakhanov'],
    historiansInvolved: ['Sheila Fitzpatrick', 'R. W. Davies', 'Stephen G. Wheatcroft', 'Lynne Viola'],
    historicalImpact: 'Construiu indústrias de base e armamentos que sustentaram o esforço da Segunda Guerra Mundial, mas condenou gerações a moradias comunais precárias (kommunalka), racionamento e baixa qualidade de bens vitais.',
    quote: {
      text: 'O plano não é apenas uma previsão; ele é uma diretiva que tem força de lei para todos os escalões da produção socialista.',
      author: 'Resolução do XV Congresso do PCUS',
      context: 'Moscou, dezembro de 1927'
    },
    primarySources: [
      {
        title: 'Diretrizes do Primeiro Plano Quinquenal de Desenvolvimento Econômico da URSS (1928-1932)',
        institution: 'Cambridge University Press / Yale Economic History Collections',
        documentType: 'Decreto / Ordem',
        year: '1929',
        archiveReference: 'Gosplan SSSR: Pyatiletnii plan narodno-khoziaistvennogo stroitelstva SSSR, Moscou, 1929',
        transcriptionPt: 'O Plano Quinquenal estabelece o crescimento anual da indústria pesada em mais de 20%, priorizando usinas hidrelétricas, siderurgia nos Montes Urais e tratores, subordinando a indústria leve à acumulação interna.',
        abntCitation: 'GOSPLAN URSS. O Primeiro Plano Quinquenal de Construção Econômica Nacional da URSS. Moscou: Comitê Estatal de Planejamento, 1929.',
        chicagoCitation: 'Gosplan USSR. 1929. "The Five-Year Plan for the Economic Construction of the USSR." Moscow: State Planning Commission.'
      },
      {
        title: 'Relatório Técnico do Gosplan sobre Balanços Materiais e Descompasso na Indústria Pesada (1930)',
        institution: 'Arquivo Estatal Russo de Economia (RGAE) / GARF',
        documentType: 'Relatório de Inteligência',
        year: '1930',
        archiveReference: 'GARF f. R-5446, op. 12, d. 104; RGAE f. 4372',
        transcriptionPt: 'Relatórios técnicos internos registrando desequilíbrios crônicos na entrega de insumos essenciais, gargalos de transporte ferroviário e discrepâncias estruturais entre o volume quantitativo bruto de produção e a deterioração da qualidade dos bens manufaturados.',
        abntCitation: 'GOSPLAN DA URSS. Balanço da Execução do Plano Quinquenal na Indústria Pesada. Moscou: RGAE f. 4372 / GARF f. R-5446, 1930.',
        chicagoCitation: 'State Planning Commission (Gosplan). 1930. "Material Balances and Industrial Plan Execution Report." Moscow: RGAE.'
      }
    ]
  },
  {
    id: 6,
    categoryNumber: '06',
    title: 'Expansão e Ocupações Soviéticas',
    category: 'Expansão e Ocupações',
    period: '1924-1953',
    periodLabel: '1939–1945 · Invasões e Anexações',
    tagline: 'Invasão da Polônia oriental, anexação forçada dos Estados Bálticos, Guerra de Inverno e Besarábia.',
    summary: 'A expansão territorial da URSS em 1939-1940 executada em estrita conformidade com as cláusulas do Protocolo Secreto Molotov-Ribbentrop. O Exército Vermelho invadiu a Polônia em 17 de setembro de 1939, forçou tratados de "assistência mútua" sobre Estônia, Letônia e Lituânia culminando na anexação em 1940, atacou a Finlândia na Guerra de Inverno e tomou a Besarábia e Bucovina do Norte da Romênia.',
    mainSubjects: ['Invasão da Polônia (17/09/1939)', 'Anexação dos Estados Bálticos (1940)', 'Guerra de Inverno contra a Finlândia (1939-1940)', 'Expulsão da URSS da Liga das Nações', 'Desfile Militar Conjunto Teuto-Soviético em Brest-Litovsk'],
    historicalContext: 'Enquanto o Reino Unido e a França declararam guerra à Alemanha após a invasão da Polônia ocidental, a URSS avançou sobre o território polonês oriental afirmando hipocritamente "proteger as populações irmãs ucranianas e bielorrussas do Estado polonês falido".',
    academicConsensus: 'A historiografia internacional (Timothy Snyder, Geoffrey Roberts, Norman Davies) reconhece a ocupação soviética de 1939-1941 como um regime de terror caracterizado por deportações massivas de civis para a Sibéria e liquidação sistemática das elites administrativas polonesas e bálticas. A historiografia debate, contudo, o peso relativo de segurança estratégica, ideologia e oportunidade expansionista: Geoffrey Roberts e Anna Cienciala reconstroem os cálculos de Stalin diante da Alemanha nazista, enquanto Norman Naimark analisa a sovietização da Europa Oriental como dominação política própria, de modo que buscar profundidade defensiva e impor controle sobre vizinhos foram dimensões simultâneas, e não explicações que se anulem.',
    keyActors: ['Vyacheslav Molotov', 'Iosif Stalin', 'Heinz Guderian', 'Semyon Krivoshein (Brest)'],
    historiansInvolved: ['Timothy Snyder', 'Geoffrey Roberts', 'Anne Applebaum', 'Hiroaki Kuromiya'],
    historicalImpact: 'Rearranjou as fronteiras do Leste Europeu, impôs a sovietização forçada sobre milhões de cidadãos e levou à expulsão da URSS da Liga das Nações em dezembro de 1939 por agressão militar covarde.',
    quote: {
      text: 'O Estado polonês e seu governo deixaram de existir. As cláusulas dos tratados concluídos entre a URSS e a Polônia perderam o efeito.',
      author: 'Vyacheslav Molotov',
      context: 'Nota diplomática entregue ao embaixador polonês em Moscou, 17 de setembro de 1939'
    },
    primarySources: [
      {
        title: 'Nota Diplomática Soviética ao Governo Polonês (17 de setembro de 1939)',
        institution: 'Yale Avalon Project: Documents on Soviet-Polish Relations',
        documentType: 'Telegrama Oficial',
        year: '1939',
        archiveReference: 'Yale Avalon Doc: Nazi-Soviet Relations 1939-1941, No. 41',
        transcriptionPt: 'O Governo soviético deu ordens ao Alto Comando do Exército Vermelho para ordenar que as tropas cruzem a fronteira e tomem sob sua proteção a vida e propriedade da população da Ucrânia Ocidental e da Bielorrússia Ocidental.',
        abntCitation: 'MOLOTOV, Vyacheslav. Nota do Governo Soviético ao Embaixador da Polônia em Moscou. 17 de setembro de 1939. Yale Avalon Project.',
        chicagoCitation: 'Molotov, Vyacheslav. 1939. "Soviet Diplomatic Note to the Polish Ambassador." Moscow: People\'s Commissariat of Foreign Affairs. Yale Avalon Project.'
      },
      {
        title: 'Tratado de Não Agressão e Limites Soviético-Estadunidenses / Bálticos (Verão de 1940)',
        institution: 'German History in Documents and Images (GHDI)',
        documentType: 'Tratado Diplomático',
        year: '1940',
        archiveReference: 'GHDI Doc-1940-Baltic-Annexation / RGASPI f. 17',
        transcriptionPt: 'Declarações conjuntas dos novos parlamentos marionetes criados após a entrada do Exército Vermelho requerendo a admissão da Lituânia, Letônia e Estônia como repúblicas federadas da URSS.',
        abntCitation: 'SUPREMO SOVIETE DA URSS. Resoluções sobre a Admissão das Repúblicas Soviéticas Socialistas da Lituânia, Letônia e Estônia. Moscou, agosto de 1940. GHDI Archive.',
        chicagoCitation: 'Supreme Soviet of the USSR. 1940. "Decrees on the Admission of the Baltic Republics." GHDI.'
      }
    ]
  },
  {
    id: 7,
    categoryNumber: '07',
    title: 'Crises e Dissolução da URSS',
    category: 'Crises e Dissolução da URSS',
    period: '1985-1991',
    periodLabel: '1985–1991 · Era Gorbachev e Colapso',
    tagline: 'O segredo em Chernobyl, a revolta operária de Novocherkassk, Glasnost, Perestroika e o Tratado de Belavezha.',
    summary: 'A trajetória de esgotamento do sistema comunista: desde o massacre encoberto de operários em Novocherkassk (1962), a catástrofe de Chernobyl (1986) que escancarou a cultura de mentira e censura estatal, até as reformas de Mikhail Gorbachev (abertura política e reestruturação econômica) que libertaram forças centrífugas, culminando no colapso da URSS em 25 de dezembro de 1991.',
    mainSubjects: ['Acidente Nuclear de Chernobyl (1986)', 'Massacre de Novocherkassk (1962)', 'Glasnost (Transparência) e Perestroika (Reestruturação)', 'Golpe da Linha-Dura de Agosto de 1991 (GKChP)', 'Acordos de Belavezha e Fim da URSS'],
    historicalContext: 'A tentativa tardia de reformar uma economia falida por gastos militares e paralisada por uma burocracia ineficiente levou à perda do controle sobre a imprensa e à eclosão de movimentos de independência nacional na Ucrânia, nos Bálticos e no Cáucaso.',
    academicConsensus: 'Stephen Kotkin e Serhii Plokhy ressaltam que Chernobyl desmoralizou a legitimidade moral e técnica do Partido Comunista perante os cidadãos, enquanto a recusa de Gorbachev em usar repressão em massa permitiu a desintegração pacífica do império. A historiografia, porém, recusa uma causa única para o colapso: Yegor Gaidar enfatiza a vulnerabilidade financeira do modelo, Chris Miller os limites da tentativa de reforma econômica, Serhii Plokhy a erosão de legitimidade após Chernobyl e Mark Kramer o peso das escolhas políticas de 1990–1991, inserindo Novocherkassk numa trajetória longa de esgotamento, e não como origem isolada da dissolução.',
    keyActors: ['Mikhail Gorbachev', 'Boris Yeltsin', 'Nikita Kruschev (Novocherkassk)', 'Gennady Yanayev'],
    historiansInvolved: ['Stephen Kotkin', 'Serhii Plokhy', 'Oleg V. Khlevniuk'],
    historicalImpact: 'Pôs fim a 74 anos de regime comunista em Moscou, desmantelou a superpotência nuclear euroasiática e libertou 15 repúblicas independentes.',
    quote: {
      text: 'O antigo sistema desabou antes que o novo começasse a funcionar, e a crise na sociedade tornou-se mais aguda... Renuncio ao cargo de Presidente da URSS.',
      author: 'Mikhail Gorbachev',
      context: 'Discurso de renúncia televisionado em Moscou, 25 de dezembro de 1991'
    },
    primarySources: [
      {
        title: 'Relatório Secreto do Politburo sobre o Acidente de Chernobyl (29 de abril de 1986)',
        institution: 'Wilson Center Cold War International History Project',
        documentType: 'Relatório de Inteligência',
        year: '1986',
        archiveReference: 'CWIHP Digital Archive / TsDAHO Ucrânia f. 1, op. 25, spr. 3113',
        transcriptionPt: 'Ata secreta: A radiação na usina e em Pripyat excede os limites de segurança em milhares de vezes. Decidido: manter silêncio informativo total para evitar pânico público e cancelar comunicados à imprensa internacional.',
        abntCitation: 'POLITBURO DO PCUS. Atas das Sessões Secretas sobre as Consequências da Avaria no Reator 4 da Usina Atômica de Chernobyl. 29 de abril de 1986. Wilson Center Digital Archive.',
        chicagoCitation: 'Politburo of the CPSU. 1986. "Top Secret Protocol on the Disaster at Chernobyl." Wilson Center Cold War International History Project.'
      },
      {
        title: 'Acordo de Belavezha sobre a Criação da Comunidade de Estados Independentes (8 de dezembro de 1991)',
        institution: 'Yale Avalon Project / Arquivos Nacionais de Minsk',
        documentType: 'Tratado Diplomático',
        year: '1991',
        archiveReference: 'Vedomosti SND i VS RF, 1991, nº 51, art. 1798',
        transcriptionPt: 'Nós, dirigentes da República da Bielorrússia, Federação Russa e Ucrânia, constatamos que a União das Repúblicas Socialistas Soviéticas, enquanto sujeito de direito internacional e realidade geopolítica, cessa de existir.',
        abntCitation: 'RÚSSIA; UCRÂNIA; BIELORRÚSSIA. Acordo que Institui a Comunidade de Estados Independentes (Pacto de Belavezha). Minsk, 8 de dezembro de 1991.',
        chicagoCitation: 'Yeltsin, Boris, Leonid Kravchuk, and Stanislav Shushkevich. 1991. "The Belavezha Accords: Dissolution of the Soviet Union." Minsk.'
      }
    ]
  },
  {
    id: 8,
    categoryNumber: '08',
    title: 'Stalin, Hitler e o Nazismo: Pactos e Comércio',
    category: 'Stalin, Hitler e Nazismo',
    period: '1924-1953',
    periodLabel: '1939–1941 · Aliança Tática Molotov-Ribbentrop',
    tagline: 'O Tratado de Não-Agressão de 23 de agosto de 1939, Protocolo Secreto, tratados comerciais e partilha da Europa.',
    summary: 'A estreita cooperação diplomática, militar e econômica entre a União Soviética stalinista e a Alemanha nacional-socialista de Adolf Hitler entre agosto de 1939 e junho de 1941. O pacto permitiu a Hitler invadir a Polônia sem receio de guerra em duas frentes, enquanto a URSS expandiu suas fronteiras e forneceu milhões de toneladas de petróleo, grãos, borracha e metais vitais para o esforço de guerra nazista contra a Grã-Bretanha.',
    mainSubjects: ['Pacto Molotov-Ribbentrop (23/08/1939)', 'Protocolo Secreto Adicional (Partilha da Polônia e Bálticos)', 'Tratado de Fronteiras e Amizade Teuto-Soviético (28/09/1939)', 'Acordo Comercial Econômico de 1940', 'Discurso de Molotov no Reichstag e Reunião em Berlim'],
    historicalContext: 'Após o fracasso das negociações com a França e Grã-Bretanha, Stalin optou pela partilha imperial do Leste Europeu com Hitler. Durante quase dois anos, a propaganda soviética cessou qualquer ataque ao fascismo e retratou as democracias ocidentais como as únicas instigadoras da guerra.',
    academicConsensus: 'Documentos do Ministério das Relações Exteriores da Alemanha capturados pelos Aliados e desclassificados pelo Yale Avalon Project, NARA (Record Group 242) e GHDI confirmam a autenticidade inquestionável do Protocolo Secreto (negado pela URSS até 1989) e a dependência da economia de guerra alemã dos carregamentos soviéticos até as vésperas da Operação Barbarossa.',
    keyActors: ['Iosif Stalin', 'Adolf Hitler', 'Vyacheslav Molotov', 'Joachim von Ribbentrop'],
    historiansInvolved: ['Geoffrey Roberts', 'Timothy Snyder', 'Ian Kershaw', 'Richard J. Evans'],
    historicalImpact: 'Desencadeou a Segunda Guerra Mundial na Europa, causou a destruição da Polônia independente e fortaleceu militarmente a máquina de guerra do Terceiro Reich.',
    quote: {
      text: 'Sei o quanto o povo alemão ama seu Führer; gostaria, portanto, de beber à sua saúde.',
      author: 'Iosif Stalin',
      context: 'Brinde de Stalin em homenagem a Adolf Hitler no Kremlin, na noite de 23 de agosto de 1939 (Yale Avalon Project)'
    },
    primarySources: [
      {
        title: 'Protocolo Secreto Adicional ao Pacto de Não Agressão Teuto-Soviético (23 de agosto de 1939)',
        institution: 'Yale Avalon Project / German History in Documents and Images (GHDI) / NARA',
        documentType: 'Protocolo Secreto',
        year: '1939',
        archiveReference: 'Yale Avalon: Nazi-Soviet Relations 1939-1941, German Foreign Office Files; NARA RG 242; GHDI Doc-623',
        transcriptionPt: 'Por ocasião da assinatura do Tratado de Não Agressão, os plenipotenciários assinaram em discussão estritamente confidencial a questão dos limites de suas respectivas esferas de interesse no Leste Europeu: 1. No caso de uma reorganização territorial nos Estados Bálticos (Finlândia, Estônia, Letônia, Lituânia), o limite norte da Lituânia representará o limite das esferas de interesse da Alemanha e da URSS. 2. No caso da Polônia, as esferas de interesse serão delimitadas aproximadamente pelos rios Narew, Vístula e San. Assinado: J. v. Ribbentrop; V. Molotov.',
        abntCitation: 'ALEMANHA; UNIÃO SOVIÉTICA. Protocolo Secreto Adicional ao Pacto de Não-Agressão. Moscou, 23 de agosto de 1939. Yale Avalon Project: Nazi-Soviet Relations 1939-1941.',
        chicagoCitation: 'Ribbentrop, Joachim von, and Vyacheslav Molotov. 1939. "Secret Additional Protocol to the Treaty of Non-Aggression." Moscow: German Foreign Office and Soviet Commissariat for Foreign Affairs. Yale Avalon Project.'
      },
      {
        title: 'Acordo Econômico e Comercial Teuto-Soviético (11 de fevereiro de 1940)',
        institution: 'Persée (Manfred Schwendemann) / Bundesarchiv / Cambridge University Press',
        documentType: 'Tratado Diplomático',
        year: '1940',
        archiveReference: 'Reichsgesetzblatt / Schwendemann, Les relations économiques germano-soviétiques 1939-1941; Bundesarchiv R 43-II',
        transcriptionPt: 'A União Soviética compromete-se a fornecer à Alemanha nos primeiros 12 meses: 1 milhão de toneladas de grãos alimentícios, 900.000 toneladas de petróleo e derivados de combustível, 100.000 toneladas de algodão, 500.000 toneladas de minérios de ferro e metais raros (manganês, platina), permitindo furar o bloqueio naval britânico.',
        abntCitation: 'SCHWENDEMANN, Manfred. Les relations économiques germano-soviétiques, 1939-1941. Cahiers du Monde Russe et Soviétique / Persée, 1969. Transcrição dos tratados de intercâmbio.',
        chicagoCitation: 'Schwendemann, Manfred. 1969. "German-Soviet Economic Relations, 1939–1941." Cambridge and Paris: Persée Review.'
      }
    ]
  },
  {
    id: 9,
    categoryNumber: '09',
    title: 'Comunismo e Fascismo: Frentes e Rupturas',
    category: 'Comunismo e Fascismo',
    period: '1924-1953',
    periodLabel: '1920–1939 · Komintern e Totalitarismo',
    tagline: 'Mussolini e a matriz socialista, o Komintern, a tese do "Social-Fascismo" e as Frentes Populares de 1935.',
    summary: 'A complexa interação teórica e política entre os movimentos comunistas e fascistas no entreguerras. As origens de Benito Mussolini como diretor do jornal socialista Avanti! e líder da ala maximalista do PSI antes de fundar os Fasci di Combattimento; a catastrófica doutrina stalinista do "Social-Fascismo" (1928-1934) imposta pelo Komintern que rotulava os sociais-democratas como "a ala esquerda do fascismo", paralisando a resistência alemã à ascensão de Hitler; e a posterior guinada para as Frentes Populares no VII Congresso do Komintern (1935).',
    mainSubjects: ['Mussolini e a Ala Maximalista do PSI', 'Doutrina do Social-Fascismo do Komintern', 'VII Congresso da Internacional Comunista (1935)', 'Georgi Dimitrov e as Frentes Populares', 'Comparação Historiográfica do Totalitarismo'],
    historicalContext: 'A Terceira Internacional (Komintern), subordinada a Moscou, ordenou ao Partido Comunista da Alemanha (KPD) que tratasse os sociais-democratas (SPD) como inimigos primários, facilitando a ascensão do Partido Nazista em 1933.',
    academicConsensus: 'O United States Holocaust Memorial Museum (USHMM) e estudos de Robert O. Paxton, Kevin Passmore e Ian Kershaw analisam as analogias estruturais nos regimes totalitários: partido único, polícia política onipresente, culto carismático ao chefe, militarização social e eliminação forçada de grupos categorizados como "inimigos objetivos".',
    keyActors: ['Benito Mussolini', 'Ernst Thälmann (KPD)', 'Georgi Dimitrov', 'Iosif Stalin'],
    historiansInvolved: ['Robert O. Paxton', 'Kevin Passmore', 'Ian Kershaw', 'Andrea Graziosi'],
    historicalImpact: 'A divisão sectária promovida pela teoria do social-fascismo destruiu a República de Weimar; as posteriores Frentes Populares levaram a confrontos fratricidas na Guerra Civil Espanhola.',
    quote: {
      text: 'O fascismo e a social-democracia não são antípodas, mas irmãos gêmeos. A social-democracia é objetivamente a ala moderada do fascismo.',
      author: 'Iosif Stalin',
      context: 'Sobre a Situação Internacional, Pravda nº 214, 20 de setembro de 1924'
    },
    primarySources: [
      {
        title: 'Definição Histórica de Fascismo e Totalitarismo Comparado',
        institution: 'USHMM (United States Holocaust Memorial Museum)',
        documentType: 'Estudo Acadêmico Pari',
        year: '1933',
        archiveReference: 'USHMM Holocaust Encyclopedia: Totalitarianism & Fascism in Interwar Europe',
        transcriptionPt: 'Análise documental sobre as táticas totalitárias: o colapso da democracia parlamentar através da polarização radical, o uso de forças paramilitares, a censura total da imprensa e o controle corporativo da economia pelo Estado burocrático centralizador.',
        abntCitation: 'UNITED STATES HOLOCAUST MEMORIAL MUSEUM. Totalitarianism, Fascism, and Ideological Repression in Europe (1919-1945). Washington, DC: USHMM Encyclopedia, 2023.',
        chicagoCitation: 'United States Holocaust Memorial Museum. 2023. "Fascism and Totalitarianism: Interwar Historical Analysis." USHMM Historical Studies.'
      },
      {
        title: 'Relatório de Georgi Dimitrov no VII Congresso do Komintern (Agosto de 1935)',
        institution: 'German History in Documents and Images / Komintern Archives',
        documentType: 'Decreto / Ordem',
        year: '1935',
        archiveReference: 'RGASPI f. 495, op. 18, d. 1024; GHDI Doc Coll.',
        transcriptionPt: 'A ascensão do fascismo ao poder na Alemanha exige a substituição da tática de classe contra classe pela Frente Única Popular anti-fascista com todos os setores operários e democráticos.',
        abntCitation: 'DIMITROV, Georgi. A ofensiva do fascismo e as tarefas da Internacional Comunista. VII Congresso Mundial do Komintern. Cambridge University Press / RGASPI, 1935.',
        chicagoCitation: 'Dimitrov, Georgi. 1935. "The Fascist Offensive and the Tasks of the Communist International." VII Congress of the Comintern. Moscow.'
      }
    ]
  },
  {
    id: 10,
    categoryNumber: '10',
    title: 'Cooperação Militar Teuto-Soviética (1922-1933)',
    category: 'Cooperação e Contradições Políticas',
    period: '1917-1924',
    periodLabel: '1922–1933 · Tratado de Rapallo',
    tagline: 'O Tratado de Rapallo (1922) e os acordos secretos de armamento e treinamento entre Reichswehr e Exército Vermelho.',
    summary: 'A cooperação militar e tecnológica clandestina entre a República de Weimar alemã e a Rússia Soviética iniciada com o Tratado de Rapallo em 1922. Para burlar as restrições punitivas do Tratado de Versalhes, a Alemanha estabeleceu em território soviético centros secretos de testes de blindados (escola de tanques de Kama em Kazan), de aviação militar (escola de Lipetsk) e de guerra química (Tomka), em troca de treinamento tático da elite do Exército Vermelho.',
    mainSubjects: ['Tratado de Rapallo (1922)', 'Escola Secreta de Blindados de Kama (Kazan)', 'Centro de Aviação Militar de Lipetsk', 'Instalações de Armas Químicas em Tomka', 'General Hans von Seeckt e Trotsky'],
    historicalContext: 'Ambos os países eram nações párias derrotadas na Primeira Guerra Mundial e isoladas pela Liga das Nações. O chanceler alemão Walter Rathenau e o comissário soviético Georgiy Chicherin firmaram a renúncia mútua a reparações e pavimentaram o conluio militar secreto chefiado pelo general Hans von Seeckt.',
    academicConsensus: 'Pesquisas publicadas pela Cambridge University Press e Bundesarchiv (F. L. Carsten, Richard J. Evans) detalham os registros dos testes alemães na URSS onde futuros generais da Wehrmacht (como Heinz Guderian) e comandantes soviéticos aperfeiçoaram a doutrina de guerra móvel de blindados. A historiografia adverte, contudo, contra transformar essa cooperação em aliança ou em origem única da guerra móvel alemã: Hans Gatzke e Manfred Zeidler documentam estações limitadas e quadros restritos, e o caso de Heinz Guderian, cuja passagem por Kama é frequentemente exagerada, deve ser tratado com cautela documental, como examina a seção própria deste capítulo.',
    keyActors: ['Georgiy Chicherin', 'Walter Rathenau', 'Hans von Seeckt', 'Leon Trotsky'],
    historiansInvolved: ['Richard J. Evans', 'Geoffrey Roberts', 'Ian Kershaw'],
    historicalImpact: 'Permitiu que a Alemanha reconstruísse sua tecnologia militar proibida e que a União Soviética absorvesse a engenharia militar alemã durante a década de 1920.',
    quote: {
      text: 'A Polônia é o cerne do problema oriental. A existência da Polônia é intolerável e incompatível com os interesses vitais da Alemanha... A Rússia e a Alemanha devem conspirar juntas.',
      author: 'General Hans von Seeckt',
      context: 'Memorando secreto do Comandante da Reichswehr, 11 de setembro de 1922'
    },
    primarySources: [
      {
        title: 'Tratado de Rapallo entre a Alemanha e a República Socialista Federativa Soviética da Rússia (16 de abril de 1922)',
        institution: 'Yale Avalon Project / German History in Documents and Images',
        documentType: 'Tratado Diplomático',
        year: '1922',
        archiveReference: 'Yale Avalon Doc: Treaty of Rapallo; Reichsgesetzblatt 1922 II, p. 495',
        transcriptionPt: 'Artigo 1: Os dois Governos concordam que os acordos entre o Reich alemão e a RSFSR sobre as consequências da guerra serão regidos pela renúncia mútua a todas as reivindicações por custos de guerra e perdas de propriedade privada.',
        abntCitation: 'ALEMANHA; RÚSSIA SOVIÉTICA. Tratado de Rapallo. Rapallo, 16 de abril de 1922. Yale Avalon Project: Diplomatic Treaties Collection.',
        chicagoCitation: 'German Foreign Ministry and Russian Soviet Federative Socialist Republic. 1922. "The Treaty of Rapallo." Yale Avalon Project.'
      },
      {
        title: 'Cooperação Militar Alemã-Soviética na Década de 1920 (Documentos de Kama e Lipetsk)',
        institution: 'Cambridge University Press / Arquivo Militar Federal da Alemanha (BA-MA)',
        documentType: 'Estudo Acadêmico Pari',
        year: '1926',
        archiveReference: 'BA-MA RH 2/2218; Cambridge Historical Journal Series',
        transcriptionPt: 'Contratos operacionais secretos entre a empresa de fachada Sondergruppe R da Reichswehr e o Comissariado Militar Soviético para financiamento conjunto e testes com protótipos de tanques Krupp e Rheinmetall em Kazan.',
        abntCitation: 'CARSTEN, F. L. The Reichswehr and the Red Army, 1920-1933. Cambridge: Cambridge University Press, 1966. Arquivos BA-MA.',
        chicagoCitation: 'Carsten, Francis L. 1966. "The Reichswehr and the Red Army." Cambridge University Press.'
      }
    ]
  },
  {
    id: 11,
    categoryNumber: '11',
    title: 'O Sistema Gulag e o Trabalho Forçado',
    category: 'Gulag e Trabalho Forçado',
    period: '1924-1953',
    periodLabel: '1929–1953 · Trabalho Penitenciário em Massa',
    tagline: 'O arquipélago concentracionário: Belomorkanal, Kolyma, Vorkuta, Norilsk e a mortalidade forçada no Ártico.',
    summary: 'A vasta rede de campos de trabalho penitenciário forçado administrada pela Diretoria Geral dos Campos (GULAG) do NKVD. Milhões de prisioneiros políticos (condenados sob o célebre Artigo 58 por "crime contra-revolucionário") foram submetidos à escravidão estatal em condições polares inóspitas, construindo canais, ferrovias e extraindo ouro e carvão.',
    mainSubjects: ['Canal Mar Branco-Báltico (Belomorkanal)', 'Complexo de Minas de Ouro de Kolyma (Dalstroy)', 'Campos de Carvão de Vorkuta', 'Complexo Metalúrgico de Norilsk', 'Artigo 58 do Código Penal Soviético'],
    historicalContext: 'Em 1929, o Politburo decidiu formalmente substituir o sistema carcerário comum pelo trabalho forçado em grande escala para colonizar regiões despovoadas ricas em recursos naturais sem pagar salários.',
    academicConsensus: 'Anne Applebaum e os dados compilados pela ONG Memorial registram que pelo menos 18 a 20 milhões de pessoas passaram pelos campos e colônias do Gulag entre 1929 e 1953, com cerca de 1,6 a 2 milhões de mortes documentadas por inanição, hipotermia, exaustão e maus-tratos. O debate historiográfico persiste sobre a função econômica exata do sistema: Anne Applebaum e Oleg Khlevniuk documentam sua lógica repressiva e política, Lynne Viola os assentamentos especiais que o cercavam e os estudos econômicos reunidos por Paul Gregory medem a baixa produtividade do trabalho forçado, de modo que mobilização para obras e ineficiência estrutural coexistiram.',
    keyActors: ['Iosif Stalin', 'Naftaly Frenkel (idealizador do sistema)', 'Aleksandr Soljenítsin', 'Varlam Shalamov'],
    historiansInvolved: ['Anne Applebaum', 'Oleg V. Khlevniuk', 'Lynne Viola', 'Stephen G. Wheatcroft'],
    historicalImpact: 'Tornou-se o símbolo supremo da violência totalitária soviética, deixando valas comuns por toda a Sibéria e destruindo a saúde física e mental de milhões de sobreviventes.',
    quote: {
      text: 'O prisioneiro deve produzir de acordo com a quantidade de alimento que recebe; quem não atinge a cota de produção recebe ração de fome.',
      author: 'Naftaly Frenkel',
      context: 'Princípio de calibração calórica por rendimento adotado no Gulag das Ilhas Solovki e no Belomorkanal'
    },
    primarySources: [
      {
        title: 'Decreto do Conselho de Comissários do Povo sobre a Utilização do Trabalho Prisional (11 de julho de 1929)',
        institution: 'Memorial Society / GARF',
        documentType: 'Decreto / Ordem',
        year: '1929',
        archiveReference: 'GARF f. 5446, op. 1, d. 48, l. 21',
        transcriptionPt: 'Decisão do Sovnarkom: Transferir todos os condenados a penas superiores a 3 anos para a jurisdição do OGPU a fim de organizar campos de trabalho correcional para a exploração econômica e colonização das regiões remotas do Norte e da Sibéria.',
        abntCitation: 'SOVNARKOM URSS. Sobre a utilização do trabalho de prisioneiros criminosos. Moscou: Resolução do Conselho de Comissários do Povo, 11 de julho de 1929. GARF.',
        chicagoCitation: 'Council of People\'s Commissars. 1929. "On the Utilization of the Labor of Criminal Prisoners." State Archive of the Russian Federation (GARF).'
      },
      {
        title: 'Relatório Estatístico da 1ª Seção Especial do NKVD sobre a Mortalidade nos Campos (1930-1953)',
        institution: 'GARF / Memorial Human Rights Society / Hoover Institution',
        documentType: 'Relatório de Inteligência',
        year: '1953',
        archiveReference: 'GARF f. 9414, op. 1, d. 1155, ll. 1-12; Hoover Soviet Archives',
        transcriptionPt: 'Censo geral do contingente do GULAG: contagem ano a ano de internados, mortes registradas em hospitais do campo, mortes por escorbuto e desnutrição crônica (distrofia alimentar), com picos em 1933 (15,3% de mortalidade geral) e 1942 (24,9%).',
        abntCitation: 'NKVD/MVD URSS. Relatório estatístico sobre o movimento de prisioneiros no Gulag (1930–1953). Moscou: Departamento de Arquivos do MVD, 1953. Coleção Memorial.',
        chicagoCitation: 'Gulag Administration. 1953. "Statistical Report on Prison Camp Population and Mortality (1930–1953)." GARF.'
      }
    ]
  },
  {
    id: 12,
    categoryNumber: '12',
    title: 'Fomes e Catástrofes Humanitárias de Estado',
    category: 'Fomes e Catástrofes Humanitárias',
    period: '1924-1953',
    periodLabel: '1921–1947 · Fomes na URSS',
    tagline: 'O Holodomor ucraniano, a tragédia do Cazaquistão (Asharshylyq) e as fomes devastadoras de 1921 e 1946.',
    summary: 'As crises de fome catastróficas provocadas diretamente por políticas coercitivas de requisição de grãos e destruição da estrutura camponesa tradicional. O Holodomor na Ucrânia e região de Kuban (1932-1933), a fome no Cazaquistão (1930-1933) que dizimou mais de um terço da população nômade cazaque, além das crises de 1921-1922 (Povolzhye) e do pós-guerra em 1946-1947.',
    mainSubjects: ['Holodomor na Ucrânia (1932-1933)', 'Lei das Cinco Espigas (07/08/1932)', 'Fome no Cazaquistão / Asharshylyq', 'Fome do Volga de 1921-1922', 'Exportação de Grãos durante o Racionamento'],
    historicalContext: 'Para financiar a compra de maquinário ocidental durante o Primeiro Plano Quinquenal, o regime stalinista confiscou não apenas as cotas normais, mas as sementes de plantio futuras dos camponeses, impondo bloqueio militar contra a fuga de famintos.',
    academicConsensus: 'Robert Conquest (A Colheita da Dor), Anne Applebaum (Red Famine), Sarah Cameron (The Hungry Steppe) e Davies & Wheatcroft (The Years of Hunger) documentam que as cotas punitivas e os bloqueios de estradas impostos especificamente às aldeias ucranianas e cazaques constituíram armas deliberadas de repressão contra qualquer aspiração nacionalista. Esse consenso sobre a responsabilidade do Estado convive com divergência historiográfica sobre intencionalidade e classificação: Robert Conquest e Anne Applebaum enfatizam a coerção e a dimensão nacional, R. W. Davies, Mark Tauger e Stephen Wheatcroft ponderam colheitas, estoques e desorganização administrativa e Sarah Cameron mostra a especificidade cazaque, sem que o debate sobre genocídio apague as decisões documentadas da liderança.',
    keyActors: ['Iosif Stalin', 'Vyacheslav Molotov', 'Lazar Kaganovich', 'Filipp Goloshchyokin (Cazaquistão)'],
    historiansInvolved: ['Anne Applebaum', 'Sarah Cameron', 'R. W. Davies', 'Stephen G. Wheatcroft', 'Andrea Graziosi'],
    historicalImpact: 'Resultou na morte estimada de 5 a 7 milhões de seres humanos entre 1931 e 1933 (cerca de 4 milhões na Ucrânia e 1,5 milhão no Cazaquistão), com o trauma sendo reconhecido como genocídio por dezenas de parlamentos mundiais.',
    quote: {
      text: 'Qualquer furto de bens pertencentes aos kolkhozes ou ferrovias, mesmo grãos caídos no chão após a colheita, será punido com a pena máxima: fuzilamento com confisco de bens.',
      author: 'Lei da Proteção da Propriedade Socialista',
      context: 'Conhecida popularmente como Lei das Cinco Espigas, 7 de agosto de 1932'
    },
    primarySources: [
      {
        title: 'Lei sobre a Salvaguarda dos Bens das Empresas Estatais e Kolkhozes (Lei das Cinco Espigas - 7 de agosto de 1932)',
        institution: 'Yale Avalon Project / Harvard Ukrainian Research Institute',
        documentType: 'Decreto / Ordem',
        year: '1932',
        archiveReference: 'Sobranie Zakonov SSSR, 1932, nº 62, art. 360',
        transcriptionPt: 'Decisão do Comitê Executivo Central e Sovnarkom: Considerar a propriedade das cooperativas e kolkhozes sagrada e inviolável. Pessoas culpadas de roubo de bens kolkhozianos (inclusive espigas de trigo) devem ser punidas com pena suprema: fuzilamento.',
        abntCitation: 'UNIÃO SOVIÉTICA. Decreto sobre a Salvaguarda da Propriedade Socialista. TsIK e Sovnarkom, 7 de agosto de 1932. Harvard Ukrainian Research Institute.',
        chicagoCitation: 'Central Executive Committee of the USSR. 1932. "Decree on the Protection of Socialist Property." Moscow. Harvard HURI Archive.'
      },
      {
        title: 'Diretiva Secreta do Comitê Central e Sovnarkom sobre o Bloqueio de Fronteiras da Ucrânia (22 de janeiro de 1933)',
        institution: 'Memorial Society / RGASPI / Hoover Institution',
        documentType: 'Decreto / Ordem',
        year: '1933',
        archiveReference: 'RGASPI f. 558, op. 11, d. 45, ll. 109-111; Hoover Archives',
        transcriptionPt: 'Instrução assinada por Stalin e Molotov: Foi constatado que camponeses famintos da Ucrânia e do norte do Cáucaso estão fugindo em massa para as províncias centrais em busca de pão. Ordena-se à GPU e aos órgãos de transporte ferroviário que impeçam essa saída a todo custo e enviem os fugitivos de volta às suas aldeias.',
        abntCitation: 'STALIN, Iosif; MOLOTOV, Vyacheslav. Diretiva sobre o Bloqueio da Fuga de Camponeses da Ucrânia e Kuban. Moscou: Comitê Central do PCUS, 22 de janeiro de 1933. RGASPI.',
        chicagoCitation: 'Stalin, Joseph, and Vyacheslav Molotov. 1933. "Directive on Preventing the Flight of Peasants from Ukraine." RGASPI fond 558.'
      }
    ]
  },
  {
    id: 13,
    categoryNumber: '13',
    title: 'Crimes de Guerra e Massacres de Estado',
    category: 'Crimes e Massacres',
    period: '1924-1953',
    periodLabel: '1937–1945 · Execuções em Massa',
    tagline: 'O massacre na Floresta de Katyn, as valas comuns de Butovo, Vinnytsia e as execuções sumárias de prisioneiros em 1941.',
    summary: 'Os assassinatos em massa deliberados executados pelas forças de segurança soviéticas. O caso paradigmático do Massacre de Katyn na primavera de 1940, no qual cerca de 22.000 oficiais militares, policiais e intelectuais poloneses foram assassinados com tiros na nuca pela NKVD sob despacho formal assinado por Stalin e membros do Politburo.',
    mainSubjects: ['Massacre da Floresta de Katyn (1940)', 'Despacho Secreto do Politburo de 5 de março de 1940', 'Valas de Butovo em Moscou', 'Massacres de Prisioneiros da NKVD durante a Retirada de 1941', 'Massacre de Vinnytsia'],
    historicalContext: 'Durante meio século, a URSS atribuiu oficialmente o crime de Katyn às tropas alemãs. Somente em abril de 1990 o governo de Mikhail Gorbachev admitiu formalmente a culpa da NKVD soviética, e em 1992 Boris Yeltsin entregou à Polônia cópias autenticadas do "Pacote Fechado nº 1" contendo as assinaturas do Politburo.',
    academicConsensus: 'A investigação histórica e pericial é definitiva e incontestável, analisada detalhadamente por Timothy Snyder (Bloodlands) e Norman M. Naimark (Stalin\'s Genocides), reconhecida pela Duma Estatal russa em 2010 como crime ordenado diretamente por Stalin.',
    keyActors: ['Iosif Stalin', 'Lavrentiy Beria', 'Vyacheslav Molotov', 'Vasily Blokhin (carrasco-chefe da NKVD)'],
    historiansInvolved: ['Timothy Snyder', 'Norman M. Naimark', 'Oleg V. Khlevniuk', 'David P. Chandler'],
    historicalImpact: 'Causou uma fratura duradoura nas relações polaco-russas e estabeleceu o padrão de eliminação preventiva das lideranças cívicas das nações ocupadas.',
    quote: {
      text: 'Os casos dos 14.700 oficiais poloneses detidos em campos e dos 11.000 presos nas prisões ocidentais devem ser examinados em ordem especial, aplicando-lhes a pena suprema: fuzilamento.',
      author: 'Lavrentiy Beria',
      context: 'Proposta confidencial encaminhada a Stalin e aprovada pelo Politburo, 5 de março de 1940'
    },
    primarySources: [
      {
        title: 'Decisão do Politburo do PCUS sobre a Execução dos Prisioneiros Poloneses (5 de março de 1940)',
        institution: 'Yale Avalon Project / Wilson Center / Arquivo do Presidente da Federação Russa (AP RF)',
        documentType: 'Decreto / Ordem',
        year: '1940',
        archiveReference: 'AP RF f. 3, op. 128, d. 638, ll. 1-4; Yale Avalon Polish-Soviet Documents',
        transcriptionPt: 'Decisão do Politburo: Instruir o NKVD da URSS a aplicar a pena suprema — fuzilamento — a 14.700 ex-oficiais, policiais e proprietários de terras poloneses mantidos nos campos de Kozelsk, Starobelsk e Ostashkov, bem como a 11.000 prisioneiros mantidos em prisões ocidentais da Ucrânia e Bielorrússia. Assinado por: I. Stalin, K. Voroshilov, V. Molotov, A. Mikoyan; votos a favor anotados: Kalinin, Kaganovich.',
        abntCitation: 'POLITBURO DO PCUS. Protocolo nº 13 do Politburo: Resolução sobre o fuzilamento de oficiais e prisioneiros poloneses. Moscou: Arquivo Presidencial da Federação Russa, 5 de março de 1940. Yale Avalon Project.',
        chicagoCitation: 'Politburo of the Central Committee. 1940. "Resolution on the Execution of Polish Officers (Katyn)." Moscow: Presidential Archive of the Russian Federation.'
      },
      {
        title: 'Memorando de Alexander Shelepin (Chefe da KGB) a Nikita Kruschev sobre a Destruição dos Dossiês de Katyn (3 de março de 1959)',
        institution: 'Wilson Center Cold War History / Memorial Society',
        documentType: 'Relatório de Inteligência',
        year: '1959',
        archiveReference: 'AP RF f. 3, op. 128, d. 638, ll. 5-7',
        transcriptionPt: 'O Presidente da KGB Shelepin relata: De acordo com a decisão de 1940, foram fuzilados 21.857 cidadãos poloneses. Recomenda-se destruir todos os processos individuais de investigação para evitar que o segredo de Estado seja comprometido no futuro, conservando apenas os protocolos de execução.',
        abntCitation: 'SHELEPIN, Alexander. Carta confidencial ao camarada N. S. Kruschev. Moscou: KGB, 3 de março de 1959. Wilson Center Digital Archive.',
        chicagoCitation: 'Shelepin, Alexander. 1959. "Memorandum from KGB Chairman Shelepin to Nikita Khrushchev." Wilson Center.'
      }
    ]
  },
  {
    id: 14,
    categoryNumber: '14',
    title: 'Nacionalidades e Deportações de Minorias Étnicas',
    category: 'Nacionalidades e Minorias Étnicas',
    period: '1924-1953',
    periodLabel: '1937–1949 · Limpeza Étnica e Deportações',
    tagline: 'Operações Nacionais do NKVD, deportações em massa de tártaros da Crimeia, chechenos, inguches e alemães do Volga.',
    summary: 'A expulsão forçada de povos e etnias inteiras sob acusação coletiva de "traição" e "colaboracionismo". Em vagões de gado sem água ou aquecimento, populações completas — tártaros da Crimeia, chechenos e inguches (Operação Lentil de 1944), alemães do Volga, calmuques, coreanos do Extremo Oriente e gregos do Mar Negro — foram desterradas para os desertos da Ásia Central e esteppes da Sibéria sob o regime de colonos especiais.',
    mainSubjects: ['Deportação dos Tártaros da Crimeia (Sürgünlik)', 'Operação Lentil (Deportação de Chechenos e Inguches - 1944)', 'Dissolução da República dos Alemães do Volga', 'Deportação de Coreanos Soviéticos (1937)', 'Operação Nacional Polonesa da NKVD (Ordem nº 00485)'],
    historicalContext: 'Embora a constituição proclamasse a "amizade dos povos", a paranoia stalinista temia minorias fronteiriças com lealdades transnacionais. Durante a guerra, etnias inteiras foram punidas coletivamente sem julgamento individual.',
    academicConsensus: 'Norman M. Naimark (Stalin\'s Genocides) e Sarah Cameron classificam as operações como episódios brutais de engenharia demográfica e limpeza étnica. A mortalidade durante os transportes e primeiros invernos no desterro atingiu entre 20% e 40% das populações deportadas.',
    keyActors: ['Iosif Stalin', 'Lavrentiy Beria', 'Ivan Serov'],
    historiansInvolved: ['Norman M. Naimark', 'Sarah Cameron', 'Timothy Snyder', 'Hiroaki Kuromiya'],
    historicalImpact: 'Apagou repúblicas autônomas centenárias do mapa, destruiu patrimônios culturais milenares e gerou conflitos territoriais que eclodiram após 1991 (como as Guerras da Chechênia).',
    quote: {
      text: 'Todos os chechenos e inguches residentes no território da República Autônoma da Chechênia-Inguchétia devem ser reassentados permanentemente nas regiões do Cazaquistão e Quirguistão.',
      author: 'Lavrentiy Beria',
      context: 'Relatório do NKVD a Stalin sobre o início da Operação Lentil, 24 de fevereiro de 1944'
    },
    primarySources: [
      {
        title: 'Decreto do Comitê de Defesa do Estado nº 5859-ss sobre os Tártaros da Crimeia (11 de maio de 1944)',
        institution: 'Memorial Human Rights Society / GARF',
        documentType: 'Decreto / Ordem',
        year: '1944',
        archiveReference: 'GARF f. R-5446, op. 47, d. 433, ll. 11-14',
        transcriptionPt: 'Decisão do GKO: Todos os tártaros devem ser expulsos do território da Crimeia e assentados como colonos especiais no Uzbequistão. A operação deve ser concluída até 1º de junho sob a responsabilidade do camarada Beria.',
        abntCitation: 'COMITÊ DE DEFESA DO ESTADO DA URSS. Resolução nº 5859-ss sobre os tártaros da Crimeia. Moscou: GKO, 11 de maio de 1944. Arquivo Estatal GARF.',
        chicagoCitation: 'State Defense Committee (GKO). 1944. "Decree No. 5859-ss: On the Crimean Tatars." Moscow: GARF.'
      },
      {
        title: 'Decreto do Comitê de Defesa do Estado nº 5076-ss sobre a Deportação de Chechenos e Inguches (Operação Lentil, 1944)',
        institution: 'GARF / Memorial Society',
        documentType: 'Decreto / Ordem',
        year: '1944',
        archiveReference: 'GARF f. R-9401, op. 2, d. 65, ll. 1–8',
        transcriptionPt: 'Decisão do GKO: Todos os chechenos e inguches residentes no território da República Autônoma da Chechênia-Inguchétia devem ser reassentados permanentemente nas regiões do Cazaquistão e Quirguistão sob escolta armada do NKVD.',
        abntCitation: 'COMITÊ DE DEFESA DO ESTADO DA URSS. Resolução nº 5076-ss sobre o desterro das populações chechenas e inguches. Moscou: GKO, 31 de janeiro de 1944. Arquivo Estatal GARF.',
        chicagoCitation: 'State Defense Committee (GKO). 1944. "Decree No. 5076-ss: On the Resettlement of Chechens and Ingush." Moscow: GARF.'
      }
    ]
  },
  {
    id: 15,
    categoryNumber: '15',
    title: 'Guerra Fria, KGB e Espionagem Global',
    category: 'Guerra Fria e Espionagem',
    period: '1964-1982',
    periodLabel: '1945–1989 · Bipolaridade e Inteligência',
    tagline: 'O Muro de Berlim (1961), a Crise dos Mísseis em Cuba (1962), a rede atômica Venona e as operações da Primeira Diretoria da KGB.',
    summary: 'O confronto geopolítico, ideológico e de inteligência entre o bloco soviético e as democracias ocidentais. A infiltração de espiões atômicos no Projeto Manhattan (Klaus Fuchs, casal Rosenberg), a construção clandestina do Muro de Berlim em agosto de 1961 pela Alemanha Oriental e URSS para estancar a fuga de 3 milhões de cidadãos para o Ocidente, e o quase holocausto nuclear na Crise dos Mísseis de Cuba em 1962.',
    mainSubjects: ['Construção do Muro de Berlim (1961)', 'Crise dos Mísseis em Cuba (1962)', 'Projeto Venona e Espionagem Atômica', 'A Primeira Diretoria Geral da KGB (Espionagem Externa)', 'Guerra por Procuração no Terceiro Mundo'],
    historicalContext: 'A doutrina stalinista e pós-stalinista de expansão global enfrentou a política de contenção dos EUA. A espionagem e a desinformação (Active Measures) tornaram-se o teatro principal da disputa mundial.',
    academicConsensus: 'Geoffrey Roberts (The Soviet Union and the Origins of the Cold War) e Bruce Cumings documentam as tensões nucleares e a revelação dos arquivos do Wilson Center (CWIHP) e do Projeto Venona provando a rede de financiamento soviético a partidos e guerrilhas em todo o mundo. A historiografia dos arquivos marca, ao mesmo tempo, os limites dessa espionagem: Christopher Andrew e Vasili Mitrokhin documentam sucessos e fracassos do KGB, e John Earl Haynes e Harvey Klehr demonstram com o Venona a extensão das redes soviéticas, mas nenhum dos lados converteu informação em controle dos acontecimentos, como mostram a espionagem atômica, o Muro de Berlim e a Crise dos Mísseis de Cuba.',
    keyActors: ['Nikita Kruschev', 'John F. Kennedy', 'Yuri Andropov', 'Fidel Castro', 'Klaus Fuchs'],
    historiansInvolved: ['Geoffrey Roberts', 'Bruce Cumings', 'Hiroaki Kuromiya'],
    historicalImpact: 'Manteve a humanidade sob a ameaça contínua de destruição mútua assegurada (MAD) e dividiu o continente europeu por uma Cortina de Ferro física durante quatro décadas.',
    quote: {
      text: 'Ninguém tem a intenção de construir um muro!',
      author: 'Walter Ulbricht',
      context: 'Declaração pública do líder da Alemanha Oriental dois meses antes de ordenar o fechamento da fronteira de Berlim, 15 de junho de 1961'
    },
    primarySources: [
      {
        title: 'Carta Confidencial de Nikita Kruschev ao Presidente John F. Kennedy (27 de outubro de 1962)',
        institution: 'Yale Avalon Project: Cold War / Cuban Missile Crisis',
        documentType: 'Telegrama Oficial',
        year: '1962',
        archiveReference: 'Yale Avalon: Cuban Missile Crisis Documents; Foreign Relations of the United States, Vol. XI',
        transcriptionPt: 'Estamos dispostos a retirar de Cuba as armas que considerais ofensivas se os Estados Unidos, por sua parte, retirarem seus mísseis análogos instalados na Turquia e prometerem respeitar a soberania de Cuba.',
        abntCitation: 'KRUSCHEV, Nikita. Mensagem do Presidente do Conselho de Ministros da URSS ao Presidente Kennedy. 27 de outubro de 1962. Yale Avalon Project: Cuban Missile Crisis.',
        chicagoCitation: 'Khrushchev, Nikita. 1962. "Letter to President Kennedy during the Cuban Missile Crisis." Yale Avalon Project.'
      },
      {
        title: 'Projeto VENONA: Despacho Decifrado do KGB sobre Espionagem Nuclear em Los Alamos (1944)',
        institution: 'National Security Agency (NSA) / Wilson Center Cold War Project',
        documentType: 'Relatório de Inteligência',
        year: '1944',
        archiveReference: 'VENONA Document New York KGB Station to Moscow Center, No. 1699 (NARA RG 457)',
        transcriptionPt: 'Comunicação criptografada sobre a cooperação de fontes infiltradas no laboratório de Los Alamos ("Enormoz"), transmitindo diagramas técnicos preliminares e dados sobre o mecanismo de implosão da bomba atômica.',
        abntCitation: 'NATIONAL SECURITY AGENCY. VENONA Soviet Espionage Decryptions: KGB New York to Moscow, 1944. Washington, DC: NSA / National Archives, 1995.',
        chicagoCitation: 'National Security Agency. 1995. "VENONA Soviet Espionage Decryptions, 1944." Washington, DC: NSA.'
      }
    ]
  },
  {
    id: 16,
    categoryNumber: '16',
    title: 'Dissidência, Samizdat e Luta por Direitos Humanos',
    category: 'Dissidência e Direitos Humanos',
    period: '1964-1982',
    periodLabel: '1965–1989 · Resistência Civil e Direitos Humanos',
    tagline: 'Resistência civil, censura e repressão na União Soviética (1965–1989): Samizdat, Grupo de Helsinque, Andrei Sakharov e Vladimir Bukovsky.',
    summary: 'A contestação ao monopólio estatal da informação e a defesa de liberdades civis na União Soviética entre 1965 e 1989. A emergência do Samizdat e Tamizdat, a compilação metódica da Crônica dos Acontecimentos Correntes, o impacto normativo da Ata Final de Helsinque e a criação do Grupo de Helsinque de Moscou (Yuri Orlov, Elena Bonner, Lyudmila Alexeyeva), a repressão judicial e psiquiátrica conduzida pelo KGB (denunciada por Vladimir Bukovsky e Aleksandr Podrabinek), a diversidade das correntes dissidentes e seu papel formativo na emergência da sociedade civil durante a Glasnost.',
    mainSubjects: ['Samizdat e Tamizdat', 'A Crônica dos Acontecimentos Correntes', 'Ata Final de Helsinque e Grupo de Helsinque de Moscou', 'Repressão Estatal e Psiquiatria Punitiva', 'Andrei Sakharov, Soljenítsin e Vladimir Bukovsky', 'Glasnost e Legado Cívico'],
    historicalContext: 'Após a queda de Khrushchev em 1964 e o julgamento dos escritores Siniavski e Daniel em 1965-1966, a oposição intelectual adotou a resistência cívica legalista. A invasão militar da Tchecoslováquia em 1968 e a assinatura da Ata de Helsinque em 1975 estruturaram redes de denúncia internacional de violações aos direitos humanos.',
    academicConsensus: 'Historiadores concordam que a dissidência soviética foi um movimento plural e descentralizado que rompeu o monopólio da informação, redefiniu o vocabulário ético-jurídico da resistência perante o Estado totalitário e articulou a sociedade civil que veio à tona nas reformas de 1985–1989. O consenso sobre a pluralidade do movimento convive com debate sobre sua escala e eficácia: Liudmila Alexeyeva e Marshall Shatz reconstroem suas correntes, Ann Komaromi estuda o samizdat como prática cultural e Daniel Thomas e Sarah Snyder examinam o efeito de Helsinque, convergindo para um movimento minoritário e descentralizado cuja importância foi desproporcional ao seu tamanho.',
    keyActors: ['Andrei Sakharov', 'Aleksandr Soljenítsin', 'Vladimir Bukovsky', 'Yuri Orlov', 'Lyudmila Alexeyeva', 'Elena Bonner', 'Aleksandr Podrabinek', 'Yuri Andropov'],
    historiansInvolved: ['Liudmila Alexeyeva', 'Ann Komaromi', 'Marshall S. Shatz', 'Daniel C. Thomas', 'Sarah B. Snyder', 'Sidney Bloch'],
    historicalImpact: 'Pulverizou a unanimidade oficial da propaganda soviética, converteu compromissos diplomáticos em instrumentos cívicos de fiscalização internacional, desmascarou a psiquiatria punitiva e originou a Associação Memorial e o pluripartidarismo.',
    quote: {
      text: 'A liberdade intelectual é essencial à sociedade humana: a liberdade de obter e distribuir informações, a liberdade para um debate aberto e sem medo, a liberdade de livrar-se de preconceitos oficiais e da autoridade cega.',
      author: 'Andrei Sakharov',
      context: 'Reflexões sobre o Progresso, a Coexistência Pacífica e a Liberdade Intelectual (1968)'
    },
    primarySources: [
      {
        title: 'Ata Final da Conferência sobre Segurança e Cooperação na Europa (Princípio VII, Direitos Humanos, Helsinque, 1975)',
        institution: 'OSCE / Arquivo Central de Tratados Internacionais',
        documentType: 'Ato Diplomático / Declaração Multilateral',
        year: '1975',
        archiveReference: 'OSCE Archive, Helsinki Final Act Records, Basket I & III',
        transcriptionPt: 'Os Estados participantes respeitarão os direitos humanos e as liberdades fundamentais, incluindo a liberdade de pensamento, de consciência, de religião ou de convicção para todos, sem distinção de raça, sexo, língua ou religião.',
        abntCitation: 'ORGANIZATION FOR SECURITY AND CO-OPERATION IN EUROPE (OSCE). Helsinki Final Act: Principle VII on Human Rights and Fundamental Freedoms. Helsinki, 1º de agosto de 1975.',
        chicagoCitation: 'CSCE. 1975. "Final Act of the Conference on Security and Co-operation in Europe." Helsinki: OSCE Archive.'
      },
      {
        title: 'Documento Fundacional nº 1 do Grupo de Apoio à Implementação dos Acordos de Helsinque na URSS (Moscou, 1976)',
        institution: 'Sakharov Center Archive / U.S. Helsinki Commission',
        documentType: 'Manifesto Cívico Fundacional',
        year: '1976',
        archiveReference: 'Moscow Helsinki Group Archive, Doc. No. 1, May 12, 1976',
        transcriptionPt: 'O Grupo de Helsinque de Moscou tem por objetivo aceitar informações diretas de cidadãos soviéticos sobre violações das disposições humanitárias da Ata Final, compilar documentação factual fidedigna e remetê-la conjuntamente aos governos signatários e à opinião pública.',
        abntCitation: 'ORLOV, Yuri et al. Declaração de Fundação do Grupo de Helsinque de Moscou (Documento nº 1). Moscou, 12 de maio de 1976. Moscow Helsinki Group Archive.',
        chicagoCitation: 'Orlov, Yuri, Lyudmila Alexeyeva, Aleksandr Ginzburg, and Elena Bonner. 1976. "Foundation Declaration of the Moscow Helsinki Group." Moscow.'
      },
      {
        title: 'Crônica dos Acontecimentos Correntes — Edição nº 1 (Moscou, 30 de abril de 1968)',
        institution: 'Memorial International / Forschungsstelle Osteuropa (Universidade de Bremen)',
        documentType: 'Publicação Samizdat Clandestina',
        year: '1968',
        archiveReference: 'FSO Samizdat Archive, Khronika Tekushchikh Sobytiy, No. 1',
        transcriptionPt: 'O ano de 1968 foi proclamado pela Organização das Nações Unidas como o Ano dos Direitos Humanos. Esta publicação tem por finalidade registrar com exatidão e sem preconceito os fatos relativos a violações de direitos individuais e julgamentos na URSS.',
        abntCitation: 'KHRONIKA TEKUSHCHIKH SOBYTIY. A Chronicle of Current Events, issue no. 1. Moscou: Samizdat clandestino, 30 de abril de 1968.',
        chicagoCitation: 'Khronika Tekushchikh Sobytiy. 1968. "A Chronicle of Current Events, No. 1." Moscow: Samizdat Archive.'
      },
      {
        title: 'Manual de Psiquiatria para Dissidentes (Vladimir Bukovsky e Dr. Semyon Gluzman, 1975)',
        institution: 'Khronika Press / Survey: A Journal of East and West Studies',
        documentType: 'Dossiê Técnico-Clandestino',
        year: '1975',
        archiveReference: 'Survey Archive, Vol. 21, Nos. 1-2, Winter-Spring 1975, pp. 179-199',
        transcriptionPt: 'O cidadão soviético submetido a exame psiquiátrico com fins políticos deve saber que o diagnóstico de esquizofrenia de progressão lenta é atribuído àqueles que defendem a legalidade. Não manifeste arrogância nem delírios messiânicos; responda com calma documental.',
        abntCitation: 'BUKOVSKY, Vladimir; GLUZMAN, Semyon. A Manual on Psychiatry for Dissenters. Samizdat, 1975. Republicado em Survey, v. 21, n. 1-2, 1975.',
        chicagoCitation: 'Bukovsky, Vladimir, and Semyon Gluzman. 1975. "A Manual on Psychiatry for Dissenters." Survey 21 (1-2): 179-199.'
      }
    ]
  },
  {
    id: 17,
    categoryNumber: '17',
    title: 'Propaganda, Agitprop e Controle Social',
    category: 'Propaganda e Controle Social',
    period: '1924-1953',
    periodLabel: '1917–1985 · Monopólio da Informação',
    tagline: 'O departamento de Agitprop, os jornais Pravda e Izvestia, a organização dos Pioneiros e os passaportes internos.',
    summary: 'Os mecanismos pervasivos de engenharia social utilizados pelo Estado para moldar a mentalidade do "Homo Sovieticus". Desde a infância na organização dos Jovens Pioneiros e no Komsomol, a censura rígida de toda a imprensa e rádio, a celebração iconográfica do líder supremo, até a restrição da liberdade de locomoção física por meio do sistema de passaportes internos compulsórios (propiska).',
    mainSubjects: ['Departamento de Agitprop do Comitê Central', 'Monopólio de Imprensa (Pravda, Izvestia, TASS)', 'Juventude Soviética (Komsomol e Pioneiros)', 'Sistema de Passaportes Internos (Propiska)', 'Culto aos Heróis Falsificados (Pavlik Morozov)'],
    historicalContext: 'Nenhum meio de reprodução mecânica (nem mesmo mimeógrafos ou máquinas de fotocópia) podia ser operado sem autorização especial da polícia secreta para impedir qualquer manifestação não estatal.',
    academicConsensus: 'Peter Kenez (The Birth of the Propaganda State) e Sheila Fitzpatrick (Everyday Stalinism) demonstram que a propaganda soviética não funcionava apenas como persuasão, mas como instrumento de terror psicológico para isolar os cidadãos e destruir os laços interpessoais de confiança. A historiografia, porém, distingue propaganda de terror e de crença: Peter Kenez reconstrói a formação do Estado de propaganda, David Brandenberger mostra suas crises internas mesmo sob Stalin e Stephen Lovell e Christine Evans estudam as audiências reais de rádio e televisão, de modo que recepção variou entre adesão, negociação, cinismo e resistência, sem população simplesmente passiva.',
    keyActors: ['Vladimir Mayakovsky (primeiros pôsteres)', 'Andrei Zhdanov (doutrina cultural)', 'Pavlik Morozov (mito propagandístico)'],
    historiansInvolved: ['Sheila Fitzpatrick', 'Frank Dikötter', 'J. Arch Getty'],
    historicalImpact: 'Criou uma sociedade marcada pelo "duplo pensamento" orwelliano, onde os cidadãos expressavam lealdade pública em comícios enquanto mantinham silêncio e desconfiança na esfera privada.',
    quote: {
      text: 'Os escritores são os engenheiros da alma humana; sua tarefa é educar os trabalhadores no espírito do socialismo.',
      author: 'Iosif Stalin',
      context: 'Encontro com escritores soviéticos na residência de Maxim Gorky, 26 de outubro de 1932'
    },
    primarySources: [
      {
        title: 'Decreto do Comitê Central sobre a Criação do Sistema Único de Passaportes Internos (27 de dezembro de 1932)',
        institution: 'GARF / Memorial Society',
        documentType: 'Decreto / Ordem',
        year: '1932',
        archiveReference: 'Sobranie Zakonov SSSR, 1932, nº 84, art. 516',
        transcriptionPt: 'Decisão: Instituir para todos os cidadãos das cidades e zonas industriais o sistema de passaporte único obrigatório com registro de domicílio (propiska). Os camponeses dos kolkhozes não recebem passaporte, ficando proibidos de abandonar seus povoados sem autorização expressa da administração.',
        abntCitation: 'UNIÃO SOVIÉTICA. Decreto sobre o Estabelecimento do Sistema Unificado de Passaportes na URSS. TsIK e Sovnarkom, 27 de dezembro de 1932. GARF.',
        chicagoCitation: 'Central Executive Committee of the USSR. 1932. "Decree on the Internal Passport System." Moscow: GARF.'
      },
      {
        title: 'Decreto do Sovnarkom da RSFSR sobre a Criação da Glavlit e Centralização da Censura Prévia (6 de junho de 1922)',
        institution: 'GARF / Library of Congress',
        documentType: 'Decreto / Ordem',
        year: '1922',
        archiveReference: 'Sobranie Uzakonenii RSFSR, 1922, nº 40, art. 461 / GARF f. R-2306',
        transcriptionPt: 'Fica criada a Diretoria Geral de Literatura e Editoras (Glavlit) junto ao Comissariado do Povo da Instrução, com o dever de exercer a censura prévia total sobre todos os livros, revistas, boletins, peças teatrais e cartazes produzidos ou importados na República Soviética.',
        abntCitation: 'UNIÃO SOVIÉTICA. Regulamento sobre a Diretoria Geral de Literatura e Assuntos Editoriais (Glavlit). Sovnarkom, 6 de junho de 1922. GARF.',
        chicagoCitation: 'Council of People\'s Commissars (Sovnarkom). 1922. "Decree on the Establishment of Glavlit." Moscow: GARF.'
      }
    ]
  },
  {
    id: 18,
    categoryNumber: '18',
    title: 'Intervenções Soviéticas no Bloco Oriental',
    category: 'Intervenções Soviéticas',
    period: '1953-1964',
    periodLabel: '1953–1979 · Tanques e a Doutrina Brejnev',
    tagline: 'O levante operário de 1953 em Berlim, a Revolução Húngara de 1956, a invasão de Praga em 1968 e o Afeganistão em 1979.',
    summary: 'A resposta armada de Moscou a qualquer tentativa dos países satélites do Pacto de Varsóvia de romper com a tutela soviética ou democratizar seus regimes. O esmagamento da greve de operários de construção em Berlim Oriental (1953), o massacre sangrento dos insurgentes húngaros liderados por Imre Nagy com tanques soviéticos (1956), a invasão da Tchecoslováquia por meio milhão de soldados sob a Doutrina Brejnev da "soberania limitada" (1968) e a invasão do Afeganistão (1979).',
    mainSubjects: ['Levante Operário na Alemanha Oriental (17/06/1953)', 'Revolução Húngara de 1956 e Execução de Imre Nagy', 'Primavera de Praga e Operação Danúbio (1968)', 'Doutrina Brejnev de Soberania Limitada', 'Invasão Soviética do Afeganistão (1979)'],
    historicalContext: 'O Pacto de Varsóvia, fundado ostensivamente como aliança defensiva contra a OTAN, funcionou na prática como instrumento policial de ocupação militar contra os próprios países membros que buscavam reformas democráticas.',
    academicConsensus: 'A historiografia internacional (Anne Applebaum, Geoffrey Roberts) demonstra que a cada intervenção armada com tanques soviéticos contra populações civis desarmadas, os partidos comunistas ocidentais perdiam contingentes expressivos de intelectuais e militantes que renunciavam à filiação. Esse custo de legitimidade deve ser lido junto ao debate sobre a natureza da hegemonia soviética: Mark Kramer reconstrói as decisões de Moscou crise a crise e Vladislav Zubok as situa na estratégia da Guerra Fria, mostrando soberania limitada e negociada dentro de limites impostos pela força, com o Afeganistão como caso-limite distinto dos satélites europeus.',
    keyActors: ['Nikita Kruschev', 'Leonid Brejnev', 'Imre Nagy', 'Alexander Dubček', 'Hafizullah Amin'],
    historiansInvolved: ['Anne Applebaum', 'Geoffrey Roberts'],
    historicalImpact: 'Exibiu ao mundo que o império soviético no Leste Europeu se sustentava exclusivamente pela força militar dos blindados do Exército Vermelho.',
    quote: {
      text: 'Quando as forças hostis ao socialismo tentam desviar o desenvolvimento de um país socialista para o capitalismo, isso não é apenas problema desse país, mas uma preocupação comum de todos os países do campo socialista.',
      author: 'Leonid Brejnev',
      context: 'Discurso no V Congresso do Partido Operário Unificado Polonês, formulando a Doutrina Brejnev, 12 de novembro de 1968'
    },
    primarySources: [
      {
        title: 'Ordem de Operações das Tropas Soviéticas para Esmagamento da Insurreição em Budapeste (Operação Whirlwind - 4 de novembro de 1956)',
        institution: 'Wilson Center Cold War History / Arquivos Militares Russos (TsAMO)',
        documentType: 'Decreto / Ordem',
        year: '1956',
        archiveReference: 'TsAMO f. 32, op. 701291, d. 15, ll. 2-5; CWIHP Bulletin 5',
        transcriptionPt: 'Diretiva do Marechal Konev: As tropas do Exército Soviético devem entrar em Budapeste, desarmar os insurgentes, capturar os prédios de comunicações, dissolver o governo de Imre Nagy e restaurar a ordem revolucionária dos trabalhadores leais.',
        abntCitation: 'KONEV, Ivan. Ordem Operacional de Combate para a Operação "Torvelinho" na Hungria. Moscou: Ministério da Defesa da URSS, 4 de novembro de 1956. Wilson Center.',
        chicagoCitation: 'Konev, Ivan. 1956. "Operational Order for Operation Whirlwind in Budapest." Central Archive of the Russian Ministry of Defense (TsAMO).'
      },
      {
        title: 'Resolução Conjunta dos Cinco Membros do Pacto de Varsóvia sobre a Ocupação da Tchecoslováquia (20 de agosto de 1968)',
        institution: 'German History in Documents and Images / Wilson Center / Bundesarchiv',
        documentType: 'Tratado Diplomático',
        year: '1968',
        archiveReference: 'CWIHP Digital Archive: Warsaw Pact Czechoslovak Crisis 1968; Bundesarchiv SED Archive',
        transcriptionPt: 'Comunicado oficial: Tropas da União Soviética, Polônia, Hungria, Bulgária e RDA cruzaram as fronteiras da Tchecoslováquia em resposta ao "pedido de auxílio urgente" de líderes patriotas contra o perigo da restauração capitalista.',
        abntCitation: 'PACTO DE VARSÓVIA. Comunicado dos Governos dos Cinco Países sobre a Entrada de Tropas na República Socialista da Tchecoslováquia. Moscou: TASS, 21 de agosto de 1968.',
        chicagoCitation: 'Warsaw Pact High Command. 1968. "Communique on the Military Intervention in Czechoslovakia." TASS News Agency.'
      }
    ]
  },
  {
    id: 19,
    categoryNumber: '19',
    title: 'Crise e Falência Estrutural do Sistema Soviético',
    category: 'Crise do Sistema Soviético',
    period: '1964-1982',
    periodLabel: '1970–1985 · A Estagnação (Zastoy)',
    tagline: 'A era Brejnev, gerontocracia, corrupção endêmica, a armadilha do petróleo e o colapso tecnológico.',
    summary: 'O declínio estrutural cumulativo que inviabilizou a URSS como modelo socioeconômico sustentável. A Era da Estagnação (Zastoy) sob Leonid Brejnev, a obsolescência das indústrias frente à revolução da microeletrônica ocidental, a dependência crônica das receitas de exportação de petróleo bruto e as importações de grãos dos Estados Unidos para evitar a fome alimentar nas cidades. Escopo do capítulo: 1970–1985, da desaceleração sob Brejnev à chegada de Gorbachev, com antecedentes desde 1964 (queda de Khrushchev e reformas de Kosygin); o período interno 1964-1982 é o filtro cronológico da coleção, não o recorte do texto. Em linguagem sóbria: desaceleração prolongada do crescimento, perda de eficiência do capital, escassez persistente de bens de consumo, dependência de receitas de energia e rigidez institucional, sem paralisação completa da produção.',
    mainSubjects: ['A Estagnação Brejneviana (Zastoy)', 'A Gerontocracia do Politburo', 'O Mercado Negro e a Economia Informal (Blat)', 'A Queda do Preço do Petróleo nos Anos 1980', 'A Corrida Armamentista e a Guerra nas Estrelas (SDI)'],
    historicalContext: 'A URSS gastava cerca de 20% a 25% de todo o seu Produto Interno Bruto no complexo militar-industrial, privando a população de investimentos essenciais em saúde, infraestrutura e bens de consumo civil. Precisão do capítulo: as estimativas de gasto militar soviético variam por método, preços e cobertura — de cerca de 12% a mais de 20% do produto, conforme a reconstrução —, e devem ser lidas como faixa debatida entre especialistas, não como cifra única; o intervalo de 20% a 25% corresponde às estimativas mais altas.',
    academicConsensus: 'Yegor Gaidar (A Queda de um Império), R. W. Davies e Stephen G. Wheatcroft demonstraram documentalmente que a URSS tornou-se financeiramente insolvente após o choque de queda nos preços internacionais do petróleo em 1985-1986, sobrevivendo no final à base de empréstimos bancários ocidentais. A nuance do próprio capítulo deve acompanhar esse juízo: houve desaceleração prolongada, perda de eficiência do capital e rigidez institucional, sem paralisação completa da produção, e a dissolução de 1991 não estava predeterminada em 1970 nem em 1985, permanecendo em debate entre os especialistas o peso relativo de planejamento, burocracia, petróleo, gastos militares e demografia.',
    keyActors: ['Leonid Brejnev', 'Alexei Kosygin', 'Yuri Andropov', 'Konstantin Chernenko', 'Ronald Reagan'],
    historiansInvolved: ['Sheila Fitzpatrick', 'R. W. Davies', 'Stephen G. Wheatcroft', 'Alec Nove', 'Peter Rutland', 'Robert C. Allen', 'Thane Gustafson', 'Mark Harrison', 'Gregory Grossman', 'Tatiana Zaslavskaya', 'Yegor Gaidar', 'Michael Voslensky', 'Leonard Kukić', 'William Easterly e Stanley Fischer'],
    historicalImpact: 'Evidenciou o esgotamento inescapável do planejamento burocrático soviético e acelerou as condições materiais para a dissolução geopolítica do império em 1991.',
    quote: {
      text: 'Nós fingimos que trabalhamos, e eles fingem que nos pagam.',
      author: 'Ditado popular soviético',
      context: 'Expressão corrente entre os trabalhadores urbanos durante a era da estagnação brejneviana'
    },
    primarySources: [
      {
        title: 'Memorando Econômico do Primeiro-Ministro Alexei Kosygin ao Politburo sobre o Déficit Agrícola e Importação de Grãos (1972)',
        institution: 'Wilson Center Cold War History / RGANI',
        documentType: 'Relatório de Inteligência',
        year: '1972',
        archiveReference: 'RGANI f. 4, op. 20, d. 112, ll. 45-49',
        transcriptionPt: 'Alerta urgente: A safra nacional é incapaz de abastecer a população das grandes cidades com pão e forragem para o gado. É imperativo despender com urgência as reservas de ouro do Estado para comprar 19 milhões de toneladas de trigo dos EUA e Canadá. [Síntese atribuída, sem fac-símile público localizado; literalidade da transcrição a confirmar. Os 19 milhões referem-se a trigo dos EUA e Canadá cogitados no alerta de 1972; os cerca de 28 milhões da Crônica 1 são o total de grãos contratado para 1972–1973 de todos os fornecedores, segundo memorando da CIA de fevereiro de 1973 — critérios diferentes, sem contradição.]',
        abntCitation: 'KOSYGIN, Alexei. Relatório sobre a Situação do Abastecimento de Cereais e Balança de Pagamentos. Moscou: Conselho de Ministros da URSS, 1972. RGANI.',
        chicagoCitation: 'Kosygin, Alexei. 1972. "Memorandum on Soviet Grain Crisis and Foreign Exchange Deficits." Moscow: RGANI.'
      },
      {
        title: 'Relatório Confidencial da Comissão Estatal de Planejamento (Gosplan) sobre Déficit de Bens de Consumo (1982)',
        institution: 'Wilson Center / RGAE (Arquivo Estatal Russo de Economia)',
        documentType: 'Relatório Administrativo Militar',
        year: '1982',
        archiveReference: 'RGAE f. 4372, op. 67, d. 1891, ll. 12-28; CWIHP Digital Archive',
        transcriptionPt: 'O desequilíbrio entre a massa monetária em poder da população e a disponibilidade física de mercadorias atingiu proporções críticas. A escassez crônica de alimentos básicos e manufaturados essenciais estimula o mercado negro e a perda de confiança no rublo. [Síntese atribuída, sem fac-símile público localizado; literalidade da transcrição a confirmar.]',
        abntCitation: 'GOSPLAN DA URSS. Relatório Confidencial sobre o Desequilíbrio entre Demanda Monetária e Oferta de Bens de Consumo. Moscou: RGAE, 1982. Wilson Center.',
        chicagoCitation: 'Gosplan. 1982. "Confidential Report on the Imbalance between Monetary Income and Consumer Goods Supply." Moscow: RGAE.'
      }
    ]
  }
];

export const HISTORICAL_PERIODS = [
  { id: 'todos', label: 'Todos os Períodos (20 Temas)' },
  { id: '1905-1917', label: '1905–1917: Revolução Russa e Queda Czarista' },
  { id: '1917-1924', label: '1917–1924: Lenin, Guerra Civil e Terror' },
  { id: '1924-1953', label: '1924–1953: Stalin, Grande Terror e Guerra' },
  { id: '1953-1964', label: '1953–1964: Desestalinização e Kruschev' },
  { id: '1964-1982', label: '1964–1982: Era Brejnev e Dissidência' },
  { id: '1985-1991', label: '1985–1991: Gorbachev, Chernobyl e Fim da URSS' },
  { id: 'internacional', label: 'Panorama Internacional e Guerra Fria' },
];

export const HISTORICAL_ARCHIVES = [
  {
    name: 'Yale Avalon Project',
    description: 'Coleção diplomática de tratados, telegramas e correspondências diplomáticas teuto-soviéticas de 1939–1941.',
    focus: 'Tratados e pactos diplomáticos',
    url: 'https://avalon.law.yale.edu/'
  },
  {
    name: 'German History in Documents and Images (GHDI)',
    description: 'Documentos do Ministério das Relações Exteriores da Alemanha capturados sobre o Pacto Molotov-Ribbentrop e partilhas territoriais.',
    focus: 'Documentos alemães e partilha da Polônia',
    url: 'https://germanhistorydocs.org/'
  },
  {
    name: 'United States Holocaust Memorial Museum (USHMM)',
    description: 'Acervo e enciclopédia sobre o fascismo, perseguição ideológica, totalitarismo e alianças bélicas.',
    focus: 'Totalitarismo e perseguição política',
    url: 'https://www.ushmm.org/'
  },
  {
    name: 'Cambridge University Press Archives',
    description: 'Estudos historiográficos pari passu sobre a cooperação militar e tecnológica soviético-alemã (Rapallo, Kama, Lipetsk) entre 1917 e 1941.',
    focus: 'Cooperação militar e estudos acadêmicos',
    url: 'https://www.cambridge.org/'
  },
  {
    name: 'Persée / Manfred Schwendemann',
    description: 'Registros dos acordos comerciais de matérias-primas e petróleo fornecidos por Stalin a Hitler entre 1939 e 1941.',
    focus: 'Comércio de guerra germano-soviético',
    url: 'https://www.persee.fr/'
  },
  {
    name: 'Memorial Human Rights Society',
    description: 'Página oficial atual do Memorial (laureado com o Prêmio Nobel da Paz 2022), organização de direitos humanos e memória histórica; página geral da instituição.',
    focus: 'Direitos humanos, prisioneiros políticos e memória do terror',
    url: 'https://www.memo.site/'
  },
  {
    name: 'Wilson Center Cold War Project (CWIHP)',
    description: 'Documentos desclassificados do Politburo, KGB e Pacto de Varsóvia sobre Chernobyl, Berlim, Cuba e Katyn.',
    focus: 'Documentos desclassificados do Politburo e KGB',
    url: 'https://www.wilsoncenter.org/program/cold-war-international-history-project'
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    topicId: 8,
    question: 'Qual cláusula do Pacto Molotov-Ribbentrop de agosto de 1939 foi mantida em segredo oficial por 50 anos?',
    options: [
      'A renúncia alemã à tecnologia de submarinos',
      'O Protocolo Secreto que dividia a Polônia e os Estados Bálticos em esferas de influência',
      'A entrega de tanques soviéticos ao exército japonês',
      'O empréstimo bancário compulsório da França'
    ],
    correctIndex: 1,
    explanation: 'O Protocolo Secreto Adicional, assinado por Ribbentrop e Molotov em 23 de agosto de 1939, demarcou secretamente as esferas de interesse soviética e alemã, partilhando a Polônia e entregando os Bálticos e a Finlândia à órbita de Stalin. Sua existência foi negada pela URSS até 1989.',
    sourceDoc: 'Yale Avalon Project: Secret Additional Protocol of August 23, 1939'
  },
  {
    id: 2,
    topicId: 13,
    question: 'Em que consistiu a decisão de 5 de março de 1940 assinada por Stalin e membros do Politburo soviético?',
    options: [
      'A construção do metrô de Moscou',
      'A declaração de guerra imediata à Finlândia',
      'A execução sumária por fuzilamento de mais de 21.000 oficiais e prisioneiros poloneses em Katyn',
      'O encerramento de todos os campos de trabalho do Gulag'
    ],
    correctIndex: 2,
    explanation: 'A resolução do Politburo de 5 de março de 1940 aprovou a proposta de Lavrentiy Beria para aplicar a pena suprema (fuzilamento) a cerca de 22.000 oficiais militares, policiais e intelectuais poloneses detidos após a invasão soviética.',
    sourceDoc: 'Arquivo Presidencial da Federação Russa (AP RF): Resolução nº 13 do Politburo'
  },
  {
    id: 3,
    topicId: 10,
    question: 'Onde funcionaram as instalações clandestinas de teste de blindados e aviação entre a Alemanha e a URSS nos anos 1920?',
    options: [
      'Em Paris e Lyon após a rendição francesa',
      'Nas bases secretas de Kama (Kazan) e Lipetsk em território soviético',
      'Em Vladivostok com apoio do Japão',
      'Nos portos do Mar Negro sob supervisão britânica'
    ],
    correctIndex: 1,
    explanation: 'Para contornar o Tratado de Versalhes, a Reichswehr alemã e o Exército Vermelho cooperaram secretamente operando a escola de tanques de Kama (Kazan), a base de aviação de Lipetsk e o centro químico de Tomka em solo russo.',
    sourceDoc: 'Cambridge University Press: The Reichswehr and the Red Army, 1920–1933'
  },
  {
    id: 4,
    topicId: 11,
    question: 'Qual foi o canal construído com trabalho forçado de prisioneiros do Gulag entre 1931 e 1933 com altíssima mortalidade?',
    options: [
      'Canal de Suez',
      'Canal do Panamá',
      'Canal Mar Branco-Báltico (Belomorkanal)',
      'Canal de Kiel'
    ],
    correctIndex: 2,
    explanation: 'O Belomorkanal foi escavado com ferramentas manuais por mais de 100.000 prisioneiros do Gulag em condições brutais sob o comando de Naftaly Frenkel e Genrikh Yagoda, resultando em dezenas de milhares de mortes por exaustão e frio.',
    sourceDoc: 'Arquivo Estatal GARF / Memorial Society: Registros do Belomorkanal'
  },
  {
    id: 5,
    topicId: 12,
    question: 'O que estipulava a conhecida "Lei das Cinco Espigas" (7 de agosto de 1932) durante o Holodomor?',
    options: [
      'O prêmio em dinheiro para o agricultor que colhesse mais trigo',
      'Pena de fuzilamento ou 10 anos de campo por qualquer recolhimento de grãos ou espigas caídas no solo',
      'A distribuição gratuita de farinha aos idosos',
      'A importação de fertilizantes dos Estados Unidos'
    ],
    correctIndex: 1,
    explanation: 'A draconiana lei stalinista de 7 de agosto de 1932 punia como furto da propriedade socialista até mesmo a apanha de espigas de trigo caídas nos campos após a colheita com a pena de fuzilamento ou dez anos de prisão em regime fechado.',
    sourceDoc: 'Sobranie Zakonov SSSR, 1932, nº 62, art. 360'
  },
  {
    id: 6,
    topicId: 9,
    question: 'Qual era a doutrina imposta por Stalin e pelo Komintern que rotulava os sociais-democratas antes da ascensão de Hitler?',
    options: [
      'Aliança Eterna dos Trabalhadores',
      'Doutrina do Social-Fascismo',
      'Tratado de Desarmamento Geral',
      'Comunismo Neoliberal'
    ],
    correctIndex: 1,
    explanation: 'A teoria do "Social-Fascismo", sustentada pelo Komintern entre 1928 e 1934, alegava que a social-democracia era a "ala moderada do fascismo", proibindo os comunistas alemães (KPD) de formarem frente unida com o SPD para barrar o nazismo.',
    sourceDoc: 'Stalin, I. V. Pravda nº 214, 1924; Atas do VI Congresso do Komintern'
  },
  {
    id: 7,
    topicId: 2,
    question: 'Qual revolta de marinheiros em março de 1921 exigiu sovietes livres e o fim do monopólio do Partido Bolchevique?',
    options: [
      'Revolta do Encouraçado Potemkin',
      'Revolta de Kronstadt',
      'Insurreição dos Bôeres',
      'Motim de Kiel'
    ],
    correctIndex: 1,
    explanation: 'Os marinheiros da fortaleza naval de Kronstadt, anteriormente descritos por Trotsky como "o orgulho da revolução", rebelaram-se em 1921 contra a ditadura da Cheka e as requisições forçadas, sendo esmagados militarmente por tropas bolcheviques.',
    sourceDoc: 'Resolução da Tripulação do Navio Petropavlovsk (Kronstadt, 28 de fevereiro de 1921)'
  },
  {
    id: 8,
    topicId: 17,
    question: 'Qual escritor soviético recebeu o Nobel de Literatura e publicou no Ocidente "O Arquipélago Gulag"?',
    options: [
      'Maxim Gorky',
      'Aleksandr Soljenítsin',
      'Vladimir Mayakovsky',
      'Mikhail Sholokhov'
    ],
    correctIndex: 1,
    explanation: 'Aleksandr Soljenítsin, ex-prisioneiro do Gulag, reuniu testemunhos de mais de duas centenas de sobreviventes em "O Arquipélago Gulag". Publicada no Ocidente em 1973, a obra resultou em sua prisão e expulsão forçada da URSS pela KGB em 1974.',
    sourceDoc: 'Memorando da KGB ao Politburo sobre Soljenítsin (RGANI, 1974)'
  },

  // Coleção II — Ideologias Políticas: 2 perguntas por capítulo expandido (2026-12-29)
{
    id: 9,
    topicId: 101,
    question: 'O que a Revolução de Saint-Domingue (atual Haiti) revelou sobre os limites do universalismo iluminista?',
    options: [
      'Que os filósofos iluministas haviam abolido a escravidão colonial já na Declaração de 1789',
      'Que os escravizados rejeitaram qualquer linguagem de direitos e lutaram apenas por vingança',
      'Que escravizados invocaram os direitos universais contra a própria França, levando a Convenção a abolir a escravidão nas colônias em 1794 — medida depois revertida por Napoleão em 1802',
      'Que a independência do Haiti, em 1804, foi concedida pacificamente pela França em nome dos direitos do homem'
    ],
    correctIndex: 2,
    explanation: 'A partir de 1791, os escravizados de Saint-Domingue apropriaram-se da linguagem universal dos direitos para contestar uma ordem colonial que os excluía. Sob pressão da revolta e da guerra, a Convenção Nacional decretou em 4 de fevereiro de 1794 a abolição da escravidão nas colônias francesas; Napoleão restaurou o regime escravista em 1802, e o Haiti tornou-se independente em 1804. Como mostra Laurent Dubois, o episódio expõe a tensão entre a universalidade proclamada e sua aplicação seletiva.',
    sourceDoc: 'Decreto da Convenção Nacional de 16 pluvioso do Ano II (4 de fevereiro de 1794), que aboliu a escravidão nas colônias francesas',
    historianRef: 'Laurent Dubois, Avengers of the New World: The Story of the Haitian Revolution (2004)'
  },
  {
    id: 10,
    topicId: 101,
    question: 'Qual é o argumento central de Mary Wollstonecraft em "Reivindicação dos Direitos da Mulher" (1792)?',
    options: [
      'Que as mulheres, dotadas da mesma razão que os homens, têm direito a educação racional e a direitos civis, e que sua aparente inferioridade resulta da educação que recebiam',
      'Que as mulheres devem ser educadas apenas para o lar, como defendia Rousseau no "Emílio"',
      'Que os direitos naturais valem somente para proprietários do sexo masculino',
      'Que a monarquia absoluta é a única garantia dos direitos das mulheres'
    ],
    correctIndex: 0,
    explanation: 'Wollstonecraft estendeu às mulheres a lógica dos direitos naturais e criticou autores como Rousseau, que reservavam às meninas uma educação voltada a agradar e obedecer. Para ela, sem educação racional e independência, as mulheres eram mantidas em dependência artificial. Barbara Taylor situa a obra no debate radical britânico dos anos 1790, em diálogo com a Revolução Francesa.',
    sourceDoc: 'WOLLSTONECRAFT, Mary. A Vindication of the Rights of Woman. Londres, 1792',
    historianRef: 'Barbara Taylor, Mary Wollstonecraft and the Feminist Imagination (2003)'
  },
  {
    id: 11,
    topicId: 112,
    question: 'O que fez Olympe de Gouges em 1791, em resposta à Declaração dos Direitos do Homem e do Cidadão de 1789?',
    options: [
      'Pediu a restauração dos privilégios da nobreza feminina',
      'Publicou a Declaração dos Direitos da Mulher e da Cidadã, afirmando que a mulher nasce livre e igual em direitos ao homem',
      'Fundou o Tribunal Revolucionário para julgar os inimigos da Revolução',
      'Defendeu que as mulheres não deveriam participar da vida pública'
    ],
    correctIndex: 1,
    explanation: 'Gouges reescreveu artigo por artigo a Declaração de 1789 incluindo as mulheres como cidadãs plenas, com direitos de liberdade, propriedade e resistência à opressão. A proposta foi ignorada pela Assembleia, e Gouges acabou guilhotinada em novembro de 1793, no período do Terror. Joan Wallach Scott analisa como sua trajetória expõe os paradoxos do universalismo revolucionário francês.',
    sourceDoc: 'GOUGES, Olympe de. Déclaration des droits de la femme et de la citoyenne. Paris, 1791',
    historianRef: 'Joan Wallach Scott, Only Paradoxes to Offer: French Feminists and the Rights of Man (1996)'
  },
  {
    id: 12,
    topicId: 112,
    question: 'Qual é o debate historiográfico clássico sobre as causas do Terror (1793–1794)?',
    options: [
      'Se o Terror existiu ou foi inventado pela historiografia posterior',
      'Se o Terror foi causado exclusivamente pela personalidade de Robespierre, sem relação com a guerra ou com as ideias revolucionárias',
      'Se o Terror deve ser datado do século XVIII ou do século XIX',
      'Se ele resultou sobretudo das circunstâncias — guerra externa, contrarrevolução e pressão popular, como sustentou Albert Soboul — ou de uma lógica ideológica inscrita já em 1789, como argumentou François Furet'
    ],
    correctIndex: 3,
    explanation: 'A historiografia social clássica, representada por Albert Soboul, explicou o Terror como resposta de emergência à invasão estrangeira, à revolta da Vendeia e às exigências dos sans-culottes. François Furet, em "Penser la Révolution française" (1978), contestou essa leitura e viu no Terror o desdobramento de uma concepção de soberania popular una e indivisível presente desde 1789. O debate segue central para interpretar a Revolução.',
    sourceDoc: 'Lei dos Suspeitos, aprovada pela Convenção Nacional em 17 de setembro de 1793',
    historianRef: 'François Furet, Penser la Révolution française (1978); Albert Soboul, Précis d’histoire de la Révolution française (1962)'
  },
  {
    id: 13,
    topicId: 103,
    question: 'Por que o debate sobre o padrão de vida dos trabalhadores na Revolução Industrial britânica permanece aberto entre historiadores?',
    options: [
      'Porque não restou nenhum dado sobre salários, preços ou saúde no período',
      'Porque indicadores diferentes apontam em direções distintas conforme período, região e grupo: séries de salários reais e indicadores de saúde, altura e mortalidade urbana nem sempre coincidem',
      'Porque todos os historiadores concordam que houve melhora imediata e generalizada desde 1780',
      'Porque a industrialização não afetou as condições de vida da população'
    ],
    correctIndex: 1,
    explanation: 'No debate clássico entre "otimistas" e "pessimistas", Eric Hobsbawm questionou as séries salariais que sugeriam melhora precoce e chamou atenção para desemprego, insegurança e condições urbanas. Estudos posteriores mostram resultados variados: ganhos salariais reais em certas fases e ocupações convivem com estagnação ou piora em indicadores antropométricos e de mortalidade em cidades industriais. Por isso a resposta depende de indicador, período e grupo analisados.',
    sourceDoc: 'Relatório da Comissão Sadler sobre o trabalho infantil nas fábricas (Select Committee on Factory Children’s Labour), Câmara dos Comuns, 1832',
    historianRef: 'Eric J. Hobsbawm, “The British Standard of Living, 1790–1850”, Economic History Review (1957)'
  },
  {
    id: 14,
    topicId: 103,
    question: 'Qual foi a principal inovação da Lei das Fábricas britânica de 1833 (Factory Act)?',
    options: [
      'Aboliu de uma vez todo o trabalho infantil na Grã-Bretanha',
      'Estabeleceu a jornada de oito horas para todos os trabalhadores adultos',
      'Limitou as horas de trabalho de crianças e adolescentes nas fábricas têxteis e criou um corpo de inspetores remunerados para fiscalizar o cumprimento da lei',
      'Proibiu a formação de sindicatos operários'
    ],
    correctIndex: 2,
    explanation: 'A lei de 1833 proibiu o emprego de menores de nove anos na maioria das fábricas têxteis, limitou a jornada dos de 9 a 13 anos e a dos adolescentes, e — inovação decisiva — instituiu inspetores de fábrica pagos pelo Estado, dando à legislação um mecanismo de fiscalização que leis anteriores não tinham. Jane Humphries mostra como o trabalho infantil era estrutural na economia das famílias operárias, o que tornava a regulação um processo lento e disputado.',
    sourceDoc: 'Factory Act de 1833 (3 & 4 Will. IV, c. 103), Parlamento do Reino Unido',
    historianRef: 'Jane Humphries, Childhood and Child Labour in the British Industrial Revolution (2010)'
  },
  {
    id: 15,
    topicId: 104,
    question: 'O que Pierre-Joseph Proudhon quis dizer com a frase "a propriedade é um roubo", de 1840?',
    options: [
      'Que a propriedade que gera renda sem trabalho — como aluguel e juros cobrados sobre o trabalho alheio — é ilegítima, distinguindo-a da posse pessoal e do uso',
      'Que toda posse pessoal, inclusive roupas e utensílios, deveria ser confiscada pelo Estado',
      'Que o roubo deveria ser legalizado como forma de redistribuição',
      'Que apenas a propriedade da Igreja era legítima'
    ],
    correctIndex: 0,
    explanation: 'Em "O que é a propriedade?" (1840), Proudhon atacou a propriedade como direito absoluto de dispor e de extrair renda — aluguel, juro e lucro sobre o trabalho de outros —, mas defendeu a posse ligada ao uso e ao trabalho do próprio possuidor. A frase tornou-se o lema mais conhecido do pensamento anarquista inicial. K. Steven Vincent reconstrói como essa crítica se formou no meio artesanal e republicano francês.',
    sourceDoc: 'PROUDHON, Pierre-Joseph. Qu’est-ce que la propriété? Paris, 1840',
    historianRef: 'K. Steven Vincent, Pierre-Joseph Proudhon and the Rise of French Republican Socialism (1984)'
  },
  {
    id: 16,
    topicId: 104,
    question: 'Qual divergência levou à expulsão de Mikhail Bakunin e seus aliados da Associação Internacional dos Trabalhadores no Congresso de Haia, em 1872?',
    options: [
      'Bakunin defendia a monarquia constitucional, e Marx, a república',
      'Bakunin queria transferir a sede da Internacional para Moscou',
      'Marx defendia a abolição imediata de todo Estado, e Bakunin, um Estado forte e centralizado',
      'Bakunin e os federalistas rejeitavam a estratégia de conquistar o poder político por meio de um partido e de um Estado de transição, defendendo a abolição do Estado e uma federação livre de comunas e associações'
    ],
    correctIndex: 3,
    explanation: 'O conflito opôs a linha de Marx e Engels — organização política da classe trabalhadora e uso transitório do poder estatal — à de Bakunin, para quem qualquer Estado, mesmo "operário", reproduziria dominação. No Congresso de Haia (1872), Bakunin e James Guillaume foram expulsos, e a Internacional se partiu entre marxistas e antiautoritários. Paul Avrich traça esse percurso no retrato que dedica a Bakunin.',
    sourceDoc: 'Resoluções do Congresso de Haia da Associação Internacional dos Trabalhadores, setembro de 1872',
    historianRef: 'Paul Avrich, Anarchist Portraits (1988)'
  },
  {
    id: 17,
    topicId: 105,
    question: 'O que Marx chama de "fetichismo da mercadoria" no Livro I de "O Capital" (1867)?',
    options: [
      'A adoração religiosa de objetos por povos que Marx considerava primitivos',
      'O fato de relações sociais entre pessoas aparecerem, na troca de mercadorias, como se fossem relações entre coisas, ocultando o trabalho humano que produziu o valor',
      'O efeito da publicidade moderna sobre os desejos dos consumidores',
      'A ideia de que o preço de uma mercadoria depende apenas da utilidade subjetiva de cada comprador'
    ],
    correctIndex: 1,
    explanation: 'No capítulo 1 de "O Capital", Marx argumenta que, na sociedade produtora de mercadorias, o caráter social do trabalho assume a forma fantasmagórica de uma propriedade das próprias coisas — seu valor. As relações entre produtores aparecem assim como relações entre produtos. Moishe Postone fez dessa análise da forma-mercadoria o eixo de sua reinterpretação da teoria marxiana da dominação social.',
    sourceDoc: 'MARX, Karl. Das Kapital, Livro I, capítulo 1, seção 4. Hamburgo, 1867',
    historianRef: 'Moishe Postone, Time, Labor, and Social Domination (1993)'
  },
  {
    id: 18,
    topicId: 105,
    question: 'Por que os "Grundrisse", manuscritos de Marx de 1857–1858, só influenciaram o debate marxista muito tempo depois de escritos?',
    options: [
      'Porque foram publicados junto com o Manifesto Comunista, em 1848, e esquecidos',
      'Porque Engels os destruiu após a morte de Marx',
      'Porque permaneceram inéditos em vida de Marx e só foram publicados em Moscou em 1939–1941, difundindo-se amplamente apenas nas décadas seguintes',
      'Porque Marx os escreveu como testamento final, depois de concluir todos os volumes de "O Capital"'
    ],
    correctIndex: 2,
    explanation: 'Os "Grundrisse der Kritik der politischen Ökonomie" são cadernos de estudo e esboço redigidos em 1857–1858, antes de "O Capital". Publicados pela primeira vez em Moscou em 1939–1941, só ganharam circulação ampla no pós-guerra, quando trechos como o "Fragmento sobre as Máquinas" e a noção de "general intellect" passaram a alimentar novas leituras de Marx. A introdução de Martin Nicolaus à edição inglesa de 1973 foi decisiva para essa difusão.',
    sourceDoc: 'MARX, Karl. Grundrisse der Kritik der politischen Ökonomie, manuscritos de 1857–1858, publicados em Moscou em 1939–1941',
    historianRef: 'Martin Nicolaus, introdução à edição inglesa dos Grundrisse (Penguin, 1973)'
  },
  {
    id: 19,
    topicId: 106,
    question: 'Qual é a tese central de Lênin em "Que Fazer?" (1902) sobre a organização revolucionária?',
    options: [
      'Que a consciência socialista não surge espontaneamente das lutas econômicas operárias e deve ser levada ao movimento por um partido de revolucionários profissionais, uma vanguarda organizada',
      'Que o partido deveria ser dissolvido para dar lugar apenas a sindicatos',
      'Que os operários deveriam limitar-se a reivindicações salariais, sem objetivos políticos',
      'Que a revolução seria feita exclusivamente por camponeses, sem partido'
    ],
    correctIndex: 0,
    explanation: 'Contra os chamados "economicistas", Lênin sustentou que a luta espontânea dos trabalhadores gera apenas consciência sindical, cabendo a um partido disciplinado de revolucionários profissionais introduzir a teoria socialista e dirigir a luta política. Lars T. Lih mostrou, relendo o texto em seu contexto, como a polêmica se ligava aos debates da social-democracia russa e europeia da época.',
    sourceDoc: 'LÊNIN, Vladimir. Que Fazer? Problemas candentes do nosso movimento. Stuttgart, 1902',
    historianRef: 'Lars T. Lih, Lenin Rediscovered: What Is to Be Done? in Context (2006)'
  },
  {
    id: 20,
    topicId: 106,
    question: 'Por que os historiadores apresentam uma faixa de estimativas, e não um número único, para as mortes na fome ucraniana de 1932–1933 (Holodomor)?',
    options: [
      'Porque nenhum documento do período sobreviveu',
      'Porque a URSS publicou estatísticas completas e todos os especialistas as aceitam sem discussão',
      'Porque o número de vítimas é conhecido com exatidão, mas proibido de divulgar',
      'Porque os registros de óbitos são incompletos e subnotificados, e os resultados variam conforme o método — excesso de mortalidade, mortes diretas por fome, perdas de nascimentos, migração — e o período e território considerados'
    ],
    correctIndex: 3,
    explanation: 'As estimativas demográficas mais citadas para a Ucrânia situam-se, em geral, entre cerca de três e cinco milhões de mortes em excesso, mas o valor muda conforme se contem apenas óbitos diretos por fome ou também o déficit de nascimentos, e conforme as correções aplicadas ao sub-registro e aos censos de 1926 e 1937. R. W. Davies e Stephen G. Wheatcroft reconstruíram a crise agrícola soviética a partir dos arquivos abertos após 1991, explicitando essas margens de incerteza.',
    sourceDoc: 'Censos soviéticos de 1926 e 1937 e registros de óbitos da República Socialista Soviética da Ucrânia, 1932–1933',
    historianRef: 'R. W. Davies e Stephen G. Wheatcroft, The Years of Hunger: Soviet Agriculture, 1931–1933 (2004)'
  },
  {
    id: 21,
    topicId: 107,
    question: 'Como se caracterizou a relação entre a Igreja Católica e o regime de Mussolini após o Tratado de Latrão (1929)?',
    options: [
      'A Igreja rompeu totalmente com o regime e excomungou Mussolini em 1929',
      'Houve acomodação — o tratado resolveu a Questão Romana e reconheceu o Estado da Cidade do Vaticano —, mas também atritos, como o protesto de Pio XI na encíclica "Non Abbiamo Bisogno" (1931) contra o fechamento de círculos da Ação Católica',
      'O fascismo tornou-se a religião oficial da Igreja Católica',
      'O Vaticano passou a governar diretamente a Itália em nome de Mussolini'
    ],
    correctIndex: 1,
    explanation: 'Os Pactos de Latrão (1929) encerraram o conflito aberto desde a tomada de Roma em 1870 e deram ao regime legitimidade junto a muitos católicos. A convivência, porém, foi tensa: em 1931, após o fechamento de associações da Ação Católica, Pio XI denunciou na encíclica "Non Abbiamo Bisogno" a pretensão fascista de monopolizar a educação da juventude. David Kertzer documenta essa relação de cooperação e conflito a partir dos arquivos do Vaticano.',
    sourceDoc: 'PIO XI. Encíclica Non Abbiamo Bisogno, 29 de junho de 1931; Tratado de Latrão, 11 de fevereiro de 1929',
    historianRef: 'David I. Kertzer, The Pope and Mussolini: The Secret History of Pius XI and the Rise of Fascism in Europe (2014)'
  },
  {
    id: 22,
    topicId: 107,
    question: 'Como Mussolini chegou ao cargo de primeiro-ministro da Itália em outubro de 1922?',
    options: [
      'Venceu uma eleição geral com maioria absoluta dos votos',
      'Tomou Roma após derrotar o exército italiano em batalha campal',
      'Foi nomeado pelo rei Vítor Emanuel III, sob a pressão da Marcha sobre Roma das milícias fascistas e da conivência de elites liberais e conservadoras que preferiam incorporá-lo a enfrentá-lo',
      'Foi escolhido por um referendo popular convocado pelo Parlamento'
    ],
    correctIndex: 2,
    explanation: 'A Marcha sobre Roma foi menos uma conquista militar do que uma demonstração de força: o rei recusou-se a decretar estado de sítio e convidou Mussolini a formar governo, com apoio de liberais, nacionalistas e setores do exército e da indústria que viam no fascismo um antídoto ao socialismo. Robert Paxton sublinha esse papel das elites conservadoras na chegada dos fascistas ao poder, na Itália e em outros países.',
    sourceDoc: 'Discurso de Mussolini à Câmara dos Deputados, conhecido como discurso do Bivaque, 16 de novembro de 1922',
    historianRef: 'Robert O. Paxton, The Anatomy of Fascism (2004)'
  },
  {
    id: 23,
    topicId: 108,
    question: 'Por que os totais de vítimas do regime nazista variam conforme o estudo, mesmo entre especialistas?',
    options: [
      'Porque os resultados dependem das definições adotadas — por exemplo, Holocausto em sentido estrito, o assassinato dos judeus, ou o conjunto mais amplo de grupos perseguidos — e da combinação de fontes distintas, como registros nazistas incompletos, relatórios dos Einsatzgruppen e reconstruções demográficas',
      'Porque os arquivos nazistas foram integralmente destruídos e não resta nenhuma fonte',
      'Porque os historiadores escolhem os números por preferência política, sem método',
      'Porque o regime nazista não registrava suas ações por escrito'
    ],
    correctIndex: 0,
    explanation: 'O assassinato de cerca de seis milhões de judeus é estabelecido pela convergência de documentos alemães, relatórios das unidades móveis de extermínio, registros de campos e demografia do antes e depois. Totais mais amplos somam outros grupos — como roma, prisioneiros de guerra soviéticos, poloneses, pessoas com deficiência assassinadas no programa "T4" — e por isso variam conforme o recorte. Raul Hilberg foi pioneiro ao reconstruir a máquina burocrática do extermínio a partir dos próprios documentos nazistas.',
    sourceDoc: 'Protocolo da Conferência de Wannsee, 20 de janeiro de 1942; relatórios de atividades dos Einsatzgruppen (Ereignismeldungen), 1941–1942',
    historianRef: 'Raul Hilberg, The Destruction of the European Jews (1961; edição revista e ampliada, 1985)'
  },
  {
    id: 24,
    topicId: 108,
    question: 'No que consiste o debate entre "intencionalistas" e "funcionalistas" (ou estruturalistas) sobre o regime nazista?',
    options: [
      'Se Hitler existiu ou é uma figura inventada pela propaganda aliada',
      'Se a Alemanha deveria ter vencido a Segunda Guerra Mundial',
      'Se o nazismo era um movimento de esquerda ou de direita no Parlamento de Weimar',
      'Se as políticas do regime, inclusive o extermínio, decorreram sobretudo das intenções e ordens de Hitler, ou também da radicalização cumulativa de uma estrutura de poder policrática, com agências e chefes locais competindo entre si'
    ],
    correctIndex: 3,
    explanation: 'Intencionalistas enfatizam o papel central de Hitler e de sua ideologia; funcionalistas como Martin Broszat e Hans Mommsen destacaram a desorganização competitiva do Estado nazista, que gerava radicalização mesmo sem ordens detalhadas do Führer. Ian Kershaw propôs uma síntese com a fórmula "trabalhar em direção ao Führer": subordinados antecipavam e executavam o que supunham ser a vontade de Hitler.',
    sourceDoc: 'BROSZAT, Martin. Der Staat Hitlers (1969); edição inglesa: The Hitler State (1981)',
    historianRef: 'Ian Kershaw, Hitler: Hubris, 1889–1936 (1998)'
  },
  {
    id: 25,
    topicId: 109,
    question: 'O que significava a metáfora do "Folkhemmet" (a casa do povo), lançada por Per Albin Hansson em 1928, para a social-democracia sueca?',
    options: [
      'A nacionalização imediata de toda a indústria sueca',
      'Um programa de assistência apenas para os mais pobres, sem direitos universais',
      'A ideia da sociedade como uma casa comum, sem privilegiados nem excluídos, que fundamentou políticas universais de bem-estar e compromissos entre capital e trabalho',
      'A criação de um partido único sueco inspirado nos regimes autoritários europeus'
    ],
    correctIndex: 2,
    explanation: 'No discurso ao Riksdag em janeiro de 1928, o líder social-democrata Per Albin Hansson comparou a boa sociedade a uma casa em que não há favoritos nem enteados. A metáfora legitimou um caminho reformista: sufrágio e parlamentarismo, negociação coletiva e, nas décadas seguintes, serviços públicos universais financiados por impostos. Sheri Berman analisa como essa estratégia distinguiu a social-democracia sueca tanto do comunismo quanto do liberalismo clássico.',
    sourceDoc: 'Discurso de Per Albin Hansson ao Riksdag, conhecido como Folkhemstalet, 18 de janeiro de 1928',
    historianRef: 'Sheri Berman, The Primacy of Politics: Social Democracy and the Making of Europe’s Twentieth Century (2006)'
  },
  {
    id: 26,
    topicId: 109,
    question: 'O que o Programa de Bad Godesberg, aprovado pelo Partido Social-Democrata da Alemanha (SPD) em 1959, representou?',
    options: [
      'A adoção oficial do leninismo pelo SPD',
      'O abandono do marxismo como doutrina oficial do partido e a aceitação da economia de mercado combinada com regulação e políticas sociais — "concorrência tanto quanto possível, planejamento tanto quanto necessário"',
      'A fusão do SPD com o Partido Comunista alemão',
      'A defesa da monarquia e do retorno do Kaiser'
    ],
    correctIndex: 1,
    explanation: 'Após derrotas eleitorais nos anos 1950, o SPD reformulou seu programa: deixou de se apresentar como partido de classe marxista, aceitou a propriedade privada e o mercado como mecanismos a serem corrigidos por políticas públicas e afirmou valores como liberdade, justiça e solidariedade. Donald Sassoon situa Bad Godesberg na transformação mais ampla da social-democracia europeia do pós-guerra.',
    sourceDoc: 'Programa Fundamental do SPD, aprovado no congresso de Bad Godesberg, novembro de 1959',
    historianRef: 'Donald Sassoon, One Hundred Years of Socialism: The West European Left in the Twentieth Century (1996)'
  },
  {
    id: 27,
    topicId: 111,
    question: 'O que exigiam as "21 Condições" de admissão aprovadas pelo II Congresso da Internacional Comunista (Komintern), em 1920?',
    options: [
      'Que os partidos membros mantivessem total autonomia em relação a Moscou',
      'Que os partidos socialistas se aliassem aos partidos liberais contra os comunistas',
      'Que cada partido decidisse livremente sua linha, sem disciplina internacional',
      'Que os partidos rompessem com os reformistas, aceitassem a disciplina e as decisões da Internacional e organizassem-se de forma centralizada, subordinando-se ao seu Comitê Executivo'
    ],
    correctIndex: 3,
    explanation: 'Redigidas sob forte influência de Lênin, as 21 Condições impunham a expulsão de reformistas e centristas, a defesa da ditadura do proletariado, a combinação de trabalho legal e ilegal e a obediência às resoluções do Comitê Executivo da Internacional. O objetivo era separar os comunistas da social-democracia e garantir uma organização mundial disciplinada. Kevin McDermott e Jeremy Agnew reconstruíram essa história do Komintern de Lênin a Stalin.',
    sourceDoc: 'Condições de admissão dos partidos na Internacional Comunista (21 Condições), II Congresso da IC, Moscou, 1920',
    historianRef: 'Kevin McDermott e Jeremy Agnew, The Comintern: A History of International Communism from Lenin to Stalin (1996)'
  },
  {
    id: 28,
    topicId: 111,
    question: 'Por que Stalin dissolveu a Internacional Comunista em 1943?',
    options: [
      'Para tranquilizar os aliados ocidentais, Estados Unidos e Reino Unido, no esforço comum contra a Alemanha nazista, afastando o temor de que Moscou dirigisse os partidos comunistas de outros países',
      'Porque todos os partidos comunistas do mundo haviam sido extintos',
      'Porque a URSS havia abandonado oficialmente o marxismo',
      'Por exigência de Hitler, como condição de um acordo de paz'
    ],
    correctIndex: 0,
    explanation: 'Em maio de 1943, em plena Segunda Guerra Mundial, o Presidium do Comitê Executivo anunciou a dissolução da Internacional, apresentando-a como reconhecimento da maturidade dos partidos nacionais. Na prática, o gesto buscava fortalecer a aliança anti-Hitler com as potências ocidentais — sem que Moscou renunciasse à influência sobre os partidos comunistas. Silvio Pons insere o episódio na trajetória do comunismo internacional entre 1917 e 1991.',
    sourceDoc: 'Resolução do Presidium do Comitê Executivo da Internacional Comunista sobre a dissolução da IC, 15 de maio de 1943',
    historianRef: 'Silvio Pons, The Global Revolution: A History of International Communism, 1917–1991 (2014)'
  },
  {
    id: 29,
    topicId: 113,
    question: 'Como a expressão "mão invisível" aparece em "A Riqueza das Nações" (1776), de Adam Smith?',
    options: [
      'É o título de um capítulo que defende a abolição de todos os impostos',
      'Aparece uma única vez, no Livro IV, a propósito do indivíduo que, preferindo empregar seu capital na indústria doméstica, promove o interesse público sem que isso fizesse parte de sua intenção',
      'É repetida em todos os capítulos como slogan do laissez-faire absoluto',
      'Foi cunhada por Smith para designar o funcionamento da Bolsa de Valores de Londres'
    ],
    correctIndex: 1,
    explanation: 'A metáfora ocorre uma só vez em "A Riqueza das Nações" (Livro IV, capítulo 2), num argumento contra restrições ao comércio: ao buscar seu próprio ganho e preferir o mercado interno, o indivíduo acaba promovendo um fim que não estava em suas intenções. Smith já usara a imagem em "Teoria dos Sentimentos Morais" (1759). Emma Rothschild mostra como a expressão foi depois transformada em símbolo de um liberalismo econômico mais absoluto do que o texto de Smith sustenta.',
    sourceDoc: 'SMITH, Adam. An Inquiry into the Nature and Causes of the Wealth of Nations, Livro IV, capítulo 2. Londres, 1776',
    historianRef: 'Emma Rothschild, Economic Sentiments: Adam Smith, Condorcet, and the Enlightenment (2001)'
  },
  {
    id: 30,
    topicId: 113,
    question: 'Qual era a posição de Adam Smith sobre as funções do Estado e os monopólios?',
    options: [
      'Defendia que o Estado não tivesse nenhuma função além de cobrar impostos',
      'Defendia monopólios concedidos pelo rei como a melhor forma de organizar o comércio',
      'Atribuía ao Estado deveres como defesa, administração da justiça e obras e instituições públicas úteis que o lucro privado não sustentaria, e criticava monopólios e privilégios corporativos que restringiam a concorrência',
      'Propunha a estatização de todas as manufaturas britânicas'
    ],
    correctIndex: 2,
    explanation: 'No Livro V de "A Riqueza das Nações", Smith enumera os deveres do soberano: defesa nacional, justiça e a manutenção de obras e instituições públicas — como estradas, pontes e educação — benéficas à sociedade, mas não lucrativas para particulares. Ao mesmo tempo, atacou monopólios, companhias privilegiadas e regras corporativas que limitavam a entrada de concorrentes. Nicholas Phillipson reconstrói esse Smith mais complexo do que o estereótipo do Estado mínimo.',
    sourceDoc: 'SMITH, Adam. An Inquiry into the Nature and Causes of the Wealth of Nations, Livro V, capítulo 1. Londres, 1776',
    historianRef: 'Nicholas Phillipson, Adam Smith: An Enlightened Life (2010)'
  },
  {
    id: 31,
    topicId: 114,
    question: 'Qual foi o contexto político da criação dos seguros sociais por Bismarck na Alemanha, nos anos 1880?',
    options: [
      'Um governo conservador, que ao mesmo tempo reprimia os socialistas com as Leis Antissocialistas (1878), criou seguros de doença (1883), acidentes de trabalho (1884) e velhice e invalidez (1889) também para conter o avanço da social-democracia entre os operários',
      'Um governo socialista eleito pelo voto operário implantou o Estado de bem-estar universal',
      'Os seguros foram impostos à Alemanha pelos países vencedores da Primeira Guerra Mundial',
      'Bismarck aboliu qualquer proteção social para favorecer as empresas'
    ],
    correctIndex: 0,
    explanation: 'A Alemanha de Bismarck foi pioneira no seguro social obrigatório, financiado por contribuições de empregados, empregadores e, em parte, do Estado. A medida combinava cálculo político — esvaziar o apelo do Partido Social-Democrata, então perseguido — e resposta aos riscos da industrialização. Gøsta Esping-Andersen classifica esse modelo como a origem do regime de bem-estar conservador-corporativo, organizado por categorias ocupacionais.',
    sourceDoc: 'Mensagem Imperial de Guilherme I ao Reichstag, 17 de novembro de 1881; leis de seguro de doença (1883), acidentes (1884) e invalidez e velhice (1889)',
    historianRef: 'Gøsta Esping-Andersen, The Three Worlds of Welfare Capitalism (1990)'
  },
  {
    id: 32,
    topicId: 114,
    question: 'Como surgiu o Bolsa Família, criado no governo Lula em 2003 e regulamentado pela Lei nº 10.836/2004?',
    options: [
      'Foi criado do zero, sem nenhum programa anterior de transferência de renda no Brasil',
      'Substituiu a Previdência Social, passando a pagar aposentadorias a todos os idosos',
      'Era um benefício sem nenhuma condição, pago a toda a população brasileira',
      'Unificou e expandiu programas anteriores de transferência de renda — como Bolsa Escola, Bolsa Alimentação, Auxílio-Gás e Cartão Alimentação —, com condicionalidades de frequência escolar e acompanhamento de saúde'
    ],
    correctIndex: 3,
    explanation: 'O Bolsa Família consolidou iniciativas criadas nos anos anteriores, em especial o Bolsa Escola (2001), e ampliou escala, valor e cobertura, condicionando o benefício à frequência escolar das crianças e ao acompanhamento de saúde e vacinação. Avaliações como a de Sergei Soares e colaboradores analisaram seus efeitos sobre pobreza e desigualdade em perspectiva comparada com outros programas de transferência condicionada.',
    sourceDoc: 'Lei nº 10.836, de 9 de janeiro de 2004, que cria o Programa Bolsa Família',
    historianRef: 'Sergei Soares, Rafael Perez Ribas e Rafael Guerreiro Osório, “Evaluating the Impact of Brazil’s Bolsa Família”, Latin American Research Review (2010)'
  },

  // Coleção III — Guerras Mundiais: 1 pergunta por capítulo já escrito (2026-12-29)
{
    id: 33,
    topicId: 201,
    question: 'Em que consistia a ideia central do Plano Schlieffen, elaborado pelo Estado-Maior alemão antes de 1914?',
    options: [
      'Defender a fronteira ocidental e concentrar o ataque principal contra a Rússia',
      'Atravessar a Bélgica neutra para derrotar rapidamente a França antes que a Rússia concluísse sua mobilização',
      'Invadir a Grã-Bretanha por mar logo nas primeiras semanas de guerra',
      'Manter a neutralidade alemã enquanto Áustria-Hungria e Rússia se enfrentavam nos Bálcãs'
    ],
    correctIndex: 1,
    explanation: 'O memorando de Alfred von Schlieffen, de 1905–1906, previa uma ofensiva maciça pelo flanco direito através da Bélgica e do norte da França para envolver e derrotar o exército francês em poucas semanas, voltando-se depois contra a Rússia, cuja mobilização se supunha lenta. Historiadores debatem quanto o plano era rígido e determinante em 1914, mas sua lógica de guerra em duas frentes e a violação da neutralidade belga são pontos centrais do debate sobre as origens do conflito.',
    sourceDoc: 'Memorando de Alfred von Schlieffen sobre a guerra contra a França (1905–1906), preservado no Bundesarchiv-Militärarchiv',
    historianRef: 'Annika Mombauer (Helmuth von Moltke and the Origins of the First World War)'
  },
  {
    id: 34,
    topicId: 202,
    question: 'Como a Sérvia respondeu ao ultimato austro-húngaro de 23 de julho de 1914, cujo prazo era de 48 horas?',
    options: [
      'Recusou todas as exigências e mobilizou imediatamente contra a Áustria-Hungria',
      'Ignorou o ultimato e pediu proteção militar à Alemanha',
      'Aceitou a maior parte das exigências, recusando a atuação de funcionários austro-húngaros em seu território e propondo o Tribunal de Haia',
      'Aceitou integralmente o ultimato, inclusive a ocupação de Belgrado'
    ],
    correctIndex: 2,
    explanation: 'A resposta sérvia, entregue dentro do prazo, aceitou a maioria das dez exigências, com reservas de redação em alguns pontos. O item recusado em sua forma literal previa a participação de agentes austro-húngaros nas investigações em solo sérvio, considerada incompatível com a soberania do país; Belgrado propôs submeter a divergência ao Tribunal de Haia. Viena declarou a resposta insatisfatória e declarou guerra em 28 de julho de 1914.',
    sourceDoc: 'Resposta oficial do governo sérvio ao ultimato austro-húngaro, 25 de julho de 1914 (documentos diplomáticos publicados em 1914)',
    historianRef: 'Christopher Clark (The Sleepwalkers: How Europe Went to War in 1914)'
  },
  {
    id: 35,
    topicId: 203,
    question: 'Onde e quando ocorreu o primeiro uso em larga escala de gás venenoso como arma na Primeira Guerra Mundial?',
    options: [
      'Em Ypres, em abril de 1915, quando tropas alemãs liberaram cloro contra posições aliadas',
      'No Somme, em julho de 1916, com o primeiro ataque de tanques britânicos',
      'Em Verdun, em fevereiro de 1916, durante o bombardeio inicial alemão',
      'No Marne, em setembro de 1914, durante a retirada alemã de Paris'
    ],
    correctIndex: 0,
    explanation: 'Em 22 de abril de 1915, na segunda batalha de Ypres, unidades alemãs liberaram cloro a partir de cilindros, aproveitando o vento, contra tropas francesas e coloniais. O gás abriu uma brecha temporária que os alemães não conseguiram explorar plenamente. O episódio inaugurou a guerra química em larga escala, depois adotada por todos os beligerantes com agentes cada vez mais letais, como o fosgênio e o gás mostarda.',
    sourceDoc: 'Relatórios oficiais aliados e alemães sobre os combates de Ypres de abril de 1915; Convenção de Haia de 1907 sobre meios de guerra',
    historianRef: 'Tim Cook (No Place to Run: The Canadian Corps and Gas Warfare in the First World War)'
  },
  {
    id: 36,
    topicId: 204,
    question: 'O que estabeleceu o Tratado de Brest-Litovsk, assinado em março de 1918?',
    options: [
      'A entrada da Rússia bolchevique na guerra ao lado da Alemanha',
      'A partilha da Polônia entre Alemanha e Áustria-Hungria',
      'Um armistício temporário de trinta dias na frente oriental',
      'A saída da Rússia da guerra, com a cessão de vastos territórios ocidentais às Potências Centrais'
    ],
    correctIndex: 3,
    explanation: 'Assinado em 3 de março de 1918 entre a Rússia bolchevique e as Potências Centrais, o tratado retirou a Rússia da guerra ao custo da perda de territórios como Ucrânia, Polônia russa, Estados bálticos e partes do Cáucaso, com dezenas de milhões de habitantes e parcela importante da indústria e das terras agrícolas do antigo império. Lenin defendeu a assinatura como uma paz humilhante, porém necessária para preservar o regime revolucionário; o tratado foi anulado pela derrota alemã meses depois.',
    sourceDoc: 'Texto oficial do Tratado de Paz de Brest-Litovsk, 3 de março de 1918',
    historianRef: 'Borislav Chernev (Twilight of Empire: The Brest-Litovsk Conference and the Remaking of East-Central Europe, 1917–1918)'
  },
  {
    id: 37,
    topicId: 205,
    question: 'O que prometia a Declaração Balfour, emitida pelo governo britânico em novembro de 1917?',
    options: [
      'A independência imediata de um Estado árabe unificado no Oriente Médio',
      'Apoio à criação de um lar nacional para o povo judeu na Palestina, sem prejudicar os direitos civis e religiosos das comunidades não judias existentes',
      'A entrega da Palestina ao Império Otomano em troca de um armistício',
      'A proibição da imigração judaica para a Palestina até o fim da guerra'
    ],
    correctIndex: 1,
    explanation: 'Na carta do secretário de Relações Exteriores Arthur Balfour a Lord Rothschild, de 2 de novembro de 1917, o governo britânico declarou ver com bons olhos o estabelecimento de um lar nacional para o povo judeu na Palestina, ressalvando que nada deveria prejudicar os direitos civis e religiosos das comunidades não judias já existentes nem os direitos dos judeus em outros países. A ambiguidade dos termos e sua relação com promessas simultâneas aos árabes tornaram o documento central nas disputas posteriores sobre a região.',
    sourceDoc: 'Carta de Arthur Balfour a Lord Rothschild, 2 de novembro de 1917 (Declaração Balfour)',
    historianRef: 'Tom Segev (One Palestine, Complete: Jews and Arabs under the British Mandate)'
  },
  {
    id: 38,
    topicId: 206,
    question: 'O que a Lei de Representação do Povo de 1918 mudou quanto ao voto feminino no Reino Unido?',
    options: [
      'Concedeu voto a todas as mulheres maiores de 21 anos, em igualdade com os homens',
      'Aboliu o voto feminino conquistado antes da guerra',
      'Concedeu voto a mulheres com 30 anos ou mais que cumprissem requisitos de propriedade, enquanto homens votavam a partir dos 21',
      'Restringiu o voto feminino apenas às enfermeiras que serviram na frente'
    ],
    correctIndex: 2,
    explanation: 'A lei de 1918 ampliou enormemente o eleitorado britânico: homens passaram a votar a partir dos 21 anos e, pela primeira vez, mulheres puderam votar nas eleições parlamentares, mas apenas as que tivessem 30 anos ou mais e cumprissem requisitos ligados à propriedade ou ao casamento com um eleitor qualificado. A igualdade plena de idade só veio em 1928. Historiadoras debatem o peso do trabalho feminino de guerra e o da mobilização sufragista anterior a 1914 nessa conquista parcial.',
    sourceDoc: 'Texto da Representation of the People Act 1918 (Parlamento do Reino Unido)',
    historianRef: 'Martin Pugh (Women and the Women’s Movement in Britain since 1914)'
  },
  {
    id: 39,
    topicId: 207,
    question: 'Qual destas propostas fazia parte dos Quatorze Pontos apresentados pelo presidente Woodrow Wilson em janeiro de 1918?',
    options: [
      'A criação de uma associação geral de nações para garantir a independência política e a integridade territorial dos Estados',
      'A imposição de reparações punitivas à Alemanha por cem anos',
      'A divisão da Alemanha em vários Estados independentes',
      'A manutenção permanente das colônias alemãs sob ocupação norte-americana'
    ],
    correctIndex: 0,
    explanation: 'No discurso ao Congresso de 8 de janeiro de 1918, Wilson apresentou um programa de paz que incluía diplomacia aberta, liberdade dos mares, redução de armamentos, ajustes territoriais com base na autodeterminação e, no décimo quarto ponto, a criação de uma associação geral de nações — origem da Liga das Nações. O programa serviu de base declarada para o armistício de novembro de 1918, embora sua aplicação em Versalhes tenha sido parcial e disputada.',
    sourceDoc: 'Discurso de Woodrow Wilson ao Congresso dos Estados Unidos, 8 de janeiro de 1918 (Quatorze Pontos)',
    historianRef: 'John Milton Cooper Jr. (Woodrow Wilson: A Biography)'
  },
  {
    id: 40,
    topicId: 208,
    question: 'Como foi definido o valor das reparações alemãs após a Primeira Guerra Mundial?',
    options: [
      'O Tratado de Versalhes fixou em 1919 a soma exata a ser paga em ouro',
      'A Alemanha escolheu livremente o valor e o pagou integralmente até 1923',
      'Os Estados Unidos pagaram as reparações em nome da Alemanha',
      'Versalhes criou uma comissão para calcular o valor, fixado em 1921 em 132 bilhões de marcos-ouro pelo Plano de Pagamentos de Londres'
    ],
    correctIndex: 3,
    explanation: 'O tratado de 1919 estabeleceu a obrigação de reparar, fundamentada no artigo 231, mas deixou o montante a uma comissão de reparações. Em maio de 1921, o Plano de Pagamentos de Londres fixou a soma nominal de 132 bilhões de marcos-ouro, embora grande parte correspondesse a títulos de cobrança improvável. Renegociações nos planos Dawes e Young e a Conferência de Lausanne, em 1932, reduziram e encerraram de fato as reparações, restando dívidas de juros de empréstimos dos anos 1920 quitadas apenas em 2010.',
    sourceDoc: 'Tratado de Versalhes (1919), parte VIII; Plano de Pagamentos de Londres, 5 de maio de 1921',
    historianRef: 'Margaret MacMillan (Paris 1919: Six Months That Changed the World) & Sally Marks (estudos sobre as reparações alemãs)'
  },
  {
    id: 41,
    topicId: 209,
    question: 'Como Adolf Hitler se tornou chanceler da Alemanha em janeiro de 1933?',
    options: [
      'Vencendo as eleições com maioria absoluta dos votos e das cadeiras no Reichstag',
      'Sendo nomeado pelo presidente Hindenburg após negociações com elites conservadoras, sem que os nazistas tivessem maioria parlamentar',
      'Tomando o poder por um golpe militar apoiado pelo exército',
      'Sendo eleito diretamente pelo voto popular para o cargo de chanceler'
    ],
    correctIndex: 1,
    explanation: 'Nas eleições de julho de 1932, o Partido Nazista tornou-se a maior bancada do Reichstag, com 37,3% dos votos, mas nunca obteve maioria absoluta em eleições livres; em novembro de 1932, sua votação até recuou. Hitler chegou à chancelaria em 30 de janeiro de 1933 por nomeação do presidente Paul von Hindenburg, resultado de intrigas e negociações com políticos e elites conservadoras que imaginavam controlá-lo num gabinete de maioria não nazista — cálculo que fracassou em poucos meses.',
    sourceDoc: 'Resultados oficiais das eleições para o Reichstag de 31 de julho e 6 de novembro de 1932; decreto de nomeação de 30 de janeiro de 1933',
    historianRef: 'Richard J. Evans (The Coming of the Third Reich)'
  },
  {
    id: 42,
    topicId: 210,
    question: 'O que foi decidido no Acordo de Munique, de setembro de 1938?',
    options: [
      'A Alemanha renunciou a qualquer reivindicação territorial na Europa Central',
      'A Tchecoslováquia entrou para a aliança militar com a França e a Grã-Bretanha',
      'A região dos Sudetos foi cedida pela Tchecoslováquia à Alemanha, em negociação da qual os tchecoslovacos foram excluídos',
      'A Áustria foi separada da Alemanha e restaurada como Estado independente'
    ],
    correctIndex: 2,
    explanation: 'Assinado em 29 de setembro de 1938 por Alemanha, Itália, França e Grã-Bretanha, o acordo transferiu à Alemanha a região dos Sudetos, de população majoritariamente germanófona e onde ficavam as principais fortificações tchecoslovacas, sem que representantes da Tchecoslováquia participassem da decisão. A política de apaziguamento buscava evitar uma guerra geral, mas enfraqueceu decisivamente o Estado tchecoslovaco, desmembrado meses depois com a ocupação de Praga em março de 1939.',
    sourceDoc: 'Texto do Acordo de Munique, 29 de setembro de 1938',
    historianRef: 'Zara Steiner (The Triumph of the Dark: European International History, 1933–1939)'
  }
];
