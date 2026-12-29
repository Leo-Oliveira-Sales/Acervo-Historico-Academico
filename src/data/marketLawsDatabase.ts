export interface MarketLawsSection {
  number: string;
  title: string;
  content: string;
  subsections?: {
    number: string;
    title: string;
    content: string;
  }[];
}

export interface MarketLawsChapter {
  topicId: number;
  title: string;
  subtitle: string;
  authorCatedra: string;
  introduction: string;
  sections: MarketLawsSection[];
  conclusion: string;
  bibliographicReferences: string[];
  rawMarkdown?: string;
}

export const MARKET_LAWS_CHAPTERS: Record<number, MarketLawsChapter> = {
  103: {
    topicId: 103,
    title: 'CAPÍTULO IX — AS LEIS DE MERCADO SÃO ABSOLUTAS?',
    subtitle: 'Capitalismo, ordem espontânea, preços e os limites do controle econômico',
    authorCatedra: 'Cátedra de Teoria Econômica, Epistemologia dos Mercados e Filosofia Política',
    introduction: `A questão sobre a natureza das "leis de mercado" constitui um dos debates mais duradouros e apaixonados da história do pensamento econômico e da filosofia política. Desde que Adam Smith formulou sistematicamente a ideia de que o comércio e a divisão do trabalho geram um alinhamento impessoal entre o interesse próprio e a riqueza coletiva, teóricos, governantes e cidadãos têm se interrogado: as forças de mercado operam como leis físicas invariáveis — tais como a gravidade ou a termodinâmica —, ou constituem convenções institucionais historicamente contingentes, passíveis de moldagem, regulação e subversão pela vontade política?

A crença na soberania irrestrita dos mecanismos de mercado inspirou o liberalismo clássico do século XIX e as reformas de desregulamentação do final do século XX. Por outro lado, a constatação de crises recorrentes, miséria social, concentração monopolista e degradação ambiental estimulou correntes que vão do reformismo social-democrata e ordoliberal até o socialismo revolucionário, as quais sustentam que o mercado deixado a si próprio é autodestrutivo.

Este capítulo investiga o estatuto epistemológico e histórico das chamadas "leis econômicas". Analisa a descoberta da ordem espontânea, a função informacional insubstituível do sistema de preços, a revolução subjetivista do valor, o célebre debate sobre a impossibilidade do cálculo econômico socialista e, em contraponto rigoroso, as falhas de mercado, as assimetrias de informação, a crítica polanyiana à "mercadoria fictícia" e a necessidade de instituições jurídicas e democráticas que subordinem a economia à vida humana.

Nota de recorte temporal — como ler esta aba. Esta aba exige uma advertência inicial de método. O capítulo ao qual ela pertence trata da Revolução Industrial entre 1760 e 1900, isto é, da transformação das formas de produzir, trabalhar, comerciar e governar que, partindo sobretudo da Grã-Bretanha, se difundiu de modo desigual pela Europa, pelas Américas e, mais tarde, por outras regiões do mundo. As seções reunidas sob o título “As Leis de Mercado”, porém, não se limitam a esse período. Elas acompanham uma tradição de teoria econômica que começa antes de 1760, com os debates mercantilistas e com a obra de Adam Smith, atravessa o século XIX, com o marginalismo e com as críticas socialistas, e chega ao século XXI, com a economia da informação, a economia institucional, os debates sobre externalidades, os ciclos econômicos e as crises financeiras contemporâneas. Declarar essa diferença não é um preciosismo editorial: é uma condição para que o leitor não confunda a história de um processo com a história das ideias formuladas para interpretá-lo. O título herdado “CAPÍTULO IX” é numeração de outra organização do material e não corresponde à posição deste capítulo na coleção Ideologias, onde ele é o capítulo 3; o título original é mantido e esta nota registra a divergência, sem apagar o existente.

Há, portanto, dois tempos sobrepostos nesta aba. O primeiro é o tempo dos acontecimentos: fábricas, cercamentos, leis fabris, comércio atlântico, mercados de trabalho e de capitais, crises e intervenções estatais entre 1760 e 1900. O segundo é o tempo das teorias: conceitos como ordem espontânea, utilidade marginal, equilíbrio entre oferta e procura, assimetria de informação e custos de transação foram elaborados em contextos específicos, alguns contemporâneos da industrialização, outros muito posteriores. Quando Friedrich Hayek escreveu sobre a dispersão do conhecimento, no século XX, não descrevia simplesmente o mercado de Manchester em 1820; participava de um debate marcado pela planificação central, pelas guerras mundiais e pelo Estado de bem-estar social (HAYEK, 1945). Do mesmo modo, a economia da informação associada a George Akerlof, Michael Spence e Joseph Stiglitz, reconhecida pelo Prêmio Nobel de 2001, nasceu de problemas do século XX, ainda que possa iluminar, retrospectivamente, mercados anteriores (AKERLOF, 1970). Usar um conceito posterior para compreender um processo anterior é legítimo; atribuí-lo aos agentes da época seria anacronismo.

A distinção importa também porque as palavras mudam de sentido. “Mercado”, para um comerciante britânico do século XVIII, podia designar um lugar físico de troca, uma feira, privilégios legais ou uma rede de correspondentes. Para a teoria posterior, passou a designar, muitas vezes, um mecanismo abstrato de coordenação por preços, ou um modelo formal com pressupostos sobre informação, concorrência e racionalidade. “Livre mercado”, por sua vez, nunca significou ausência completa de Estado: mesmo na maior liberalização do século XIX, havia tribunais, moeda, polícia, marinha, leis de propriedade, patentes, normas sanitárias e regras sobre contratos de trabalho. A pergunta produtiva, portanto, não é se existiu um mercado puro, sem instituições, mas quais instituições tornaram as trocas possíveis, quem podia participar delas, em que condições e com que custos para terceiros.

É por essa razão que esta aba deve ser lida em diálogo com outros capítulos da coleção Ideologias. O capítulo dedicado a Adam Smith permite situar a origem de argumentos que aqui reaparecem de forma resumida: a divisão do trabalho, a crítica aos monopólios e aos privilégios mercantis, a defesa de uma ordem em que o interesse individual pode, sob certas regras, produzir resultados socialmente úteis, mas também a desconfiança de Smith diante de conspirações de comerciantes contra o público (SMITH, 1776). Sem esse capítulo, o leitor corre o risco de reduzir Smith a um slogan posterior. O capítulo sobre Karl Marx, por sua vez, apresenta a crítica mais influente à ideia de que mercados capitalistas se autorregulam de maneira harmoniosa: para Marx, a concorrência, a acumulação e a relação salarial produzem simultaneamente riqueza, crises e desigualdade estrutural (MARX, 1867). Ler as seções sobre cálculo socialista, ciclos e instituições sem conhecer essa crítica seria transformar um debate em monólogo. Por fim, o capítulo sobre a História do Assistencialismo mostra que a relação entre mercado e proteção social não nasceu no século XX: Poor Laws, filantropia, mutualismo, seguros sociais e, depois, programas de transferência de renda fazem parte de uma longa disputa sobre quem deve arcar com os riscos da doença, da velhice, do desemprego e da pobreza.

A ordem das seções é um percurso argumentativo, não uma cronologia rigorosa. Começa-se pela ordem espontânea e pelos preços, passa-se pelo marginalismo e pela oferta e procura, examina-se o cálculo econômico socialista e só depois se introduzem complicações decisivas: externalidades, destruição criativa, a crítica de Karl Polanyi à mercantilização da terra, do trabalho e do dinheiro, assimetria de informação, ordoliberalismo, ciclos e instituições (POLANYI, 1944; SCHUMPETER, 1942). A sequência apresenta primeiro a versão mais forte do argumento favorável à coordenação descentralizada, para depois mostrar condições e limites. Não se deve, porém, lê-la como progresso em linha reta até uma síntese final: escolas rivais coexistiram, foram esquecidas e retomadas, e controvérsias sobre crises, monopólios, regulação e proteção social permanecem abertas porque envolvem não apenas modelos, mas valores e interesses.

Três cuidados de leitura decorrem dessa advertência. Primeiro, sempre que uma seção afirmar que “o mercado” faz alguma coisa, convém perguntar: qual mercado, em que lugar, sob quais leis, com que grau de concorrência e com que informação disponível? Segundo, sempre que um número for apresentado, ele deve vir acompanhado de faixa, método e fonte, porque estatísticas históricas — salários, produção, mortalidade, crescimento — dependem de registros incompletos e de definições que variam. Terceiro, nenhuma conclusão teórica dispensa o exame dos casos: uma teoria pode ser logicamente coerente e, ainda assim, descrever mal uma situação concreta marcada por monopólio, violência, discriminação ou guerra. Com esses cuidados, a aba cumpre sua função: não substituir o capítulo histórico, mas fornecer ao leitor um mapa das ideias com as quais, desde Smith até o presente, se tentou compreender — e disputar — o lugar dos mercados na vida social.`,
    sections: [
      {
        number: '1',
        title: 'A Natureza do Mercado: Mecanismo Construtivo ou Ordem Espontânea?',
        content: `A primeira grande controvérsia teórica diz respeito à própria ontologia do mercado. Para a tradição do racionalismo construtivista — criticada com veemência por Friedrich Hayek —, a sociedade e a economia seriam produtos de um projeto deliberado, passíveis de serem desenhadas e planejadas a partir de um centro de decisão racional.

Em contrapartida, a tradição evolucionária britânica e a Escola Austríaca de Economia argumentam que o mercado é uma ordem espontânea (termo grego: cosmos), resultante da ação humana, mas não do desígnio humano deliberado. Nenhum comitê de sábios inventou a moeda, a linguagem ou o comércio internacional. Tais instituições emergiram gradualmente a partir da interação descentralizada de milhões de indivíduos que buscavam satisfazer seus objetivos específicos, aprendendo por tentativa e erro ao longo de gerações.

Contudo, reconhecer a espontaneidade do mercado não implica afirmar sua independência das leis. A ordem de mercado não opera no vácuo anárquico: ela exige um arcabouço prévio de regras gerais e abstratas — especialmente o reconhecimento da propriedade privada, o cumprimento coercitivo dos contratos e a vedação à fraude e à violência. A questão crucial, portanto, não é mercado versus regras, mas quais regras permitem que a coordenação social ocorra com máxima liberdade e mínima coerção.

A contribuição de Smith deve ser compreendida em seu contexto histórico. Ao publicar A riqueza das nações, em 1776, ele observava uma economia britânica na qual manufaturas, comércio exterior e divisão do trabalho já se expandiam, mas ainda coexistiam com privilégios corporativos, restrições mercantilistas e mercados locais pouco integrados (SMITH, 1776). Sua defesa da concorrência não equivalia, portanto, à afirmação de que qualquer mercado funcionaria adequadamente sem instituições. Smith reconhecia funções públicas relacionadas à defesa, à justiça e às obras de interesse coletivo. Autoras como Jane Marcet e Harriet Martineau divulgaram posteriormente essas ideias para públicos mais amplos, contribuindo para transformar a economia política em linguagem pública do século XIX (MARCET, 1816; MARTINEAU, 1832–1834). Para o período de 1760 a 1900, a questão central não é saber se existia uma “mão invisível” operando de forma automática, mas em que condições a busca de interesses particulares produziu coordenação social e em que situações gerou monopólios, conflitos ou custos transferidos a terceiros. A linguagem sóbria acrescentada nesta revisão lê a ordem espontânea como hipótese institucional condicionada, não como lei natural absoluta.`
      },
      {
        number: '2',
        title: 'O Sistema de Preços como Transmissor de Informação e Conhecimento Disperso',
        content: `Em seu célebre ensaio de 1945, "The Use of Knowledge in Society", Friedrich Hayek demonstrou que o problema econômico fundamental enfrentado por qualquer civilização não é meramente a alocação de recursos dados, mas sim a utilização de um conhecimento que não se encontra concentrado na mente de nenhum indivíduo ou agência central.

O conhecimento relevante para a tomada de decisões econômicas — as preferências dos consumidores, as condições geológicas de uma mina distante, as inovações técnicas repentinas, o clima de uma colheita — é essencialmente tácito, disperso, fragmentado e frequentemente contraditório. Nenhum planejador central, por mais poderoso que seja seu aparato burocrático ou computacional, é capaz de reunir a totalidade desses dados antes que eles mudem.

É exatamente aqui que o sistema de preços atua como uma máquina cibernética de coordenação. Quando ocorre uma escassez repentina de estanho ou trigo, o preço do produto sobe no mercado mundial. Esse simples aumento numérico transmite a todos os agentes econômicos — sem a necessidade de nenhuma ordem governamental centralizada — duas instruções vitais: aos consumidores, que economizem o uso daquele insumo ou procurem substitutos; aos produtores, que invistam recursos para ampliar sua extração ou cultivo. O preço funciona como um sinal condensado que resume uma imensa teia de fatos econômicos complexos.

Mises e Hayek enfatizaram que o conhecimento econômico está disperso entre milhões de pessoas e que preços ajudam a coordenar decisões sem que uma autoridade central precise reunir todas as informações relevantes (MISES, 1920; HAYEK, 1945). Esse argumento possui força particular em economias complexas, nas quais preferências, tecnologias e disponibilidades locais mudam continuamente. Durante a industrialização, comerciantes, engenheiros, agricultores e fabricantes precisavam responder a variações de demanda, custos de transporte e oferta de matérias-primas que nenhum órgão central conhecia integralmente. Todavia, reconhecer a função informacional dos preços não resolve todas as questões institucionais. Preços transmitem sinais mediados pela distribuição de renda, pelo acesso ao crédito e pelo poder de mercado; além disso, alguns conhecimentos relevantes — como riscos sanitários ou efeitos ambientais — podem não estar incorporados às transações. A tese do conhecimento disperso demonstra limites importantes do planejamento centralizado, mas não prova que qualquer resultado de mercado seja eficiente ou justo. Ela estabelece uma vantagem comparativa de coordenação, não uma lei absoluta.`
      },
      {
        number: '3',
        title: 'A Teoria do Valor Subjetivo e a Revolução Marginalista',
        content: `A economia clássica de Adam Smith e David Ricardo, retomada posteriormente por Karl Marx, tentou fundamentar o valor das mercadorias na quantidade de trabalho humano socialmente necessária para sua produção (Teoria do Valor-Trabalho). Essa formulação, no entanto, esbarrava no célebre "paradoxo da água e do diamante": por que a água, indispensável à sobrevivência, tem preço tão baixo, enquanto o diamante, supérfluo, alcança cifras astronômicas?

A resposta foi encontrada na década de 1870 com a Revolução Marginalista, protagonizada simultaneamente por Carl Menger em Viena, William Stanley Jevons na Inglaterra e Léon Walras na Suíça. Os marginalistas estabeleceram que o valor não é uma substância física intrínseca ao objeto, tampouco a soma das horas de suor empregadas em sua confecção. O valor é eminentemente subjetivo: reflete a utilidade atribuída pelo indivíduo à última unidade disponível daquele bem (utilidade marginal decrescente).

A água é abundante; logo, a utilidade da última unidade de um copo de água é ínfima. Os diamantes são escassos; logo, a satisfação trazida por uma unidade adicional é muito alta. Ao dissociar o valor dos custos físicos de produção e vinculá-lo às valorações subjetivas dos indivíduos na margem, a teoria econômica demonstrou que o mercado não é regido por leis de determinação mecânica material, mas pela dinâmica psicológica e circunstancial das escolhas humanas livres.

A partir da década de 1870, Menger, Jevons e Walras reformularam a teoria do valor ao enfatizar utilidade marginal, escassez e escolhas dos agentes (MENGER, 1871; JEVONS, 1871; WALRAS, 1954). Böhm-Bawerk estendeu essa abordagem ao capital e aos juros, relacionando-os à estrutura temporal da produção (BÖHM-BAWERK, 1959). O avanço analítico foi considerável: preços passaram a ser explicados pela interação entre preferências, recursos e restrições, e não apenas pelos custos de produção. Entretanto, modelos de equilíbrio dependem de hipóteses sobre informação, concorrência, divisibilidade dos bens e ausência de efeitos externos. Na economia industrial de 1760 a 1900, ferrovias, minas, fábricas e redes comerciais envolviam custos fixos elevados, economias de escala e poder desigual entre empregadores e trabalhadores. Portanto, a análise marginalista oferece instrumentos para compreender escolhas e escassez, mas não transforma o equilíbrio competitivo em uma lei absoluta da história. Seu alcance depende da correspondência entre as hipóteses do modelo e as instituições concretas examinadas.`
      },
      {
        number: '4',
        title: 'A Lei da Oferta e da Procura: Forças Gravitacionais e Ajustes Dinâmicos',
        content: `A chamada "lei da oferta e da procura" é frequentemente citada como o núcleo inegociável do funcionamento capitalista. Quando a demanda por um produto supera a oferta disponível ao preço corrente, a concorrência entre os compradores tende a elevar as cotações. Inversamente, quando a oferta supera a demanda, a necessidade de desovar estoques força a redução dos preços.

No entanto, longe de ser um ponto estático de repouso (como sugerem os modelos de equilíbrio geral matemático walrasiano), o mercado real é um processo dinâmico contínuo de descoberta e arbitragem. O empreendedor não atua em um ambiente de certeza perfeita: ele antecipa demandas futuras incertas, corre riscos e coordena recursos para preencher vazios onde os preços vigentes não refletem as preferências reais do público.

Tentativas governamentais de revogar a lei da oferta e da procura por meio de decretos de congelamento de preços invariavelmente fracassam. Ao fixar artificialmente o preço de um alimento abaixo de seu patamar de mercado, o Estado desestimula os produtores a ofertá-lo (pois o custo supera a receita) e incentiva o consumo desenfreado. O resultado histórico universal é a escassez, a formação de filas, o racionamento burocrático e a emergência imediata do mercado negro (câmbio paralelo), demonstrando que as forças de ajuste de preços não desaparecem, mas se deslocam para a ilegalidade.

Os economistas clássicos procuraram formular regularidades capazes de explicar produção, distribuição, população e crescimento. A proposição associada a Say sustentava que a produção gera renda correspondente à oferta, embora isso não garantisse, por si só, igualdade permanente entre oferta e demanda em cada setor (SAY, 1986). Ricardo relacionou lucros, salários, renda da terra e rendimentos decrescentes, enquanto Malthus chamou atenção para a tensão entre crescimento populacional e disponibilidade de alimentos (RICARDO, 1996; MALTHUS, 1996). Mill, por sua vez, distinguiu leis da produção, consideradas mais próximas de restrições físicas, das leis da distribuição, dependentes de instituições e costumes (MILL, 1996). Essa distinção é decisiva para interpretar a Revolução Industrial. Entre 1760 e 1900, máquinas, energia e transporte ampliaram possibilidades produtivas, mas salários, jornada, trabalho infantil e acesso à terra resultaram também de leis, costumes e relações de poder. As chamadas leis clássicas descreviam tendências condicionadas, não determinações absolutas independentes da sociedade. Contraexemplos de controles temporários bem-sucedidos e de congelamentos que geraram escassez são examinados, com faixa e método, na seção 16 acrescentada a esta aba.`
      },
      {
        number: '5',
        title: 'O Debate sobre o Cálculo Econômico no Socialismo (Mises, Hayek, Lange)',
        content: `Em 1920, Ludwig von Mises publicou o artigo divisor de águas "O Cálculo Econômico na Comunidade Socialista", lançando o desafio mais profundo à viabilidade de uma economia centralmente planejada. Mises argumentou que, para alocar recursos escassos de forma racional entre infinitos usos concorrentes na sociedade moderna, é indispensável calcular custos e receitas em termos de uma unidade monetária comum.

Todavia, para que existam preços monetários autênticos para bens de capital (máquinas, terrenos, matérias-primas industriais), é imperativo que esses bens sejam negociados em um mercado livre entre proprietários privados concorrentes. Se o Estado estatiza a totalidade dos meios de produção — como pretendia o socialismo marxista soviético —, os bens de capital deixam de ser comprados e vendidos. Não havendo mercado, não há trocas; não havendo trocas, não há preços; não havendo preços, torna-se impossível calcular se a construção de uma ferrovia ou usina foi economicamente eficiente ou um desperdício monstruoso de riqueza social.

Economistas socialistas como Oskar Lange e Abba Lerner tentaram responder propondo o "socialismo de mercado", onde comitês de planejamento imitariam o mecanismo de preços por meio de equações matemáticas e tentativa e erro. A história do colapso econômico da União Soviética e do Bloco do Leste ao longo do século XX conferiu ampla validação empírica à tese austríaca: sem a propriedade privada e os preços livres, a economia de comando ruiu sob o peso da descoordenação sistêmica e do desperdício de capitais.

Lange e Lerner responderam às críticas de Mises e Hayek propondo modelos nos quais gestores públicos utilizariam preços paramétricos e regras de ajustamento semelhantes às de mercados competitivos (LANGE, 1936; LERNER, 1944). Nesse desenho, se houvesse escassez, o preço administrativo aumentaria; se houvesse excedente, diminuiria, enquanto empresas públicas buscariam igualar preço e custo marginal. O debate revelou que a oposição entre “mercado” e “planejamento” é menos simples do que frequentemente se apresenta. Mesmo sistemas sem propriedade privada generalizada dos meios de produção precisariam de sinais de escassez, critérios de eficiência e mecanismos de correção de erros. Por outro lado, a existência formal de preços não garante inovação, responsabilidade administrativa ou informações confiáveis. Para o capítulo sobre 1760 a 1900, esse debate posterior ajuda a separar três questões distintas: propriedade, coordenação e incentivos. As leis de mercado não decorrem apenas da existência de preços; dependem de quem decide, quem assume riscos, quem recebe recompensas e quem pode corrigir decisões equivocadas.`
      },
      {
        number: '6',
        title: 'Externalidades, Bens Públicos e Falhas de Mercado (Pigou, Coase, Samuelson)',
        content: `Se o mecanismo de preços é formidável na coordenação privada, por que não podemos afirmar que as leis de mercado são absolutas e perfeitas? A resposta reside nas imperfeições intrínsecas identificadas pela própria ciência econômica: as chamadas "falhas de mercado".

Arthur Cecil Pigou, em The Economics of Welfare (1920), formulou o conceito de externalidades — custos ou benefícios gerados por uma transação econômica que recaem sobre terceiros sem que haja compensação no preço de mercado. O exemplo paradigmático é a poluição: uma fábrica química pode produzir tecidos baratos e lucrativos para seus clientes, enquanto despeja efluentes tóxicos em um rio, destruindo a pesca e a saúde da comunidade ribeirinha. O preço de mercado do tecido não embute o custo ambiental da destruição, gerando superprodução do bem poluente.

Ronald Coase (Prêmio Nobel de 1991), em The Problem of Social Cost (1960), sofisticou a análise ao demonstrar que as externalidades decorrem fundamentalmente da ausência de direitos de propriedade bem definidos e dos custos de transação. Além disso, a teoria dos bens públicos puros de Paul Samuelson demonstrou que bens não rivais e não excludentes — tais como a defesa nacional, a iluminação pública e a proteção das águas internacionais — não podem ser providos eficientemente pelo mercado privado devido ao problema do "carona" (free rider), exigindo o poder tributário e coercitivo do Estado.

Pigou mostrou que divergências entre custos privados e custos sociais podem impedir que o mercado, sem correção, produza o resultado mais eficiente (PIGOU, 1920). Joan Robinson, por sua vez, analisou situações nas quais empresas possuem poder para influenciar preços, afastando a análise da concorrência perfeita como descrição geral da indústria moderna (ROBINSON, 1933). Essas contribuições são especialmente pertinentes para a Revolução Industrial. Fumaça, poluição dos rios, acidentes, doenças ocupacionais e degradação urbana frequentemente recaíam sobre pessoas que não participavam diretamente das transações. Da mesma forma, patentes, controle de transporte, acesso ao crédito e concentração regional podiam conferir poder de mercado a determinadas empresas. Reconhecer esses problemas não implica negar os ganhos de produtividade gerados pela industrialização. Implica apenas distinguir eficiência privada de eficiência social. Se preços não incorporam todos os custos e benefícios, eles continuam sendo sinais econômicos importantes, mas não constituem medida completa do bem-estar nem prova de que o resultado alcançado seja socialmente ótimo.`
      },
      {
        number: '7',
        title: 'Monopólios Naturais, Concorrência e Destruição Criativa (Schumpeter)',
        content: `A visão idílica da concorrência perfeita descrita pelos manuais econômicos — onde milhares de pequenos produtores vendem mercadorias homogêneas sem nenhum poder sobre o preço — não descreve o capitalismo real. No mundo contemporâneo, a existência de vultosos custos fixos e economias de escala gera tendências à concentração e ao surgimento de monopólios naturais (distribuição de energia elétrica, saneamento, ferrovias e grandes plataformas digitais de rede).

Joseph Schumpeter, em Capitalismo, Socialismo e Democracia (1942), desmistificou o horror liberal convencional aos monopólios temporários. Schumpeter explicou que o motor supremo do capitalismo não é a concorrência estática de preços de produtos iguais, mas a "destruição criativa": o vendaval incessante pelo qual novos métodos de produção, novas fontes de matérias-primas e novas tecnologias aniquilam os monopólios do passado.

O fabricante de velas não compete baixando o preço da cera; ele é varrido do mapa pela lâmpada elétrica de Edison. A máquina de escrever não compete com o processador de texto digital. Para Schumpeter, os lucros extraordinários do inovador funcionam como o prêmio indispensável para incentivar o risco do progresso técnico. No entanto, quando corporações gigantescas utilizam seu poder financeiro para erigir barreiras artificiais de entrada e capturar os órgãos reguladores do Estado, as leis de mercado deixam de funcionar a favor da sociedade e passam a servir a cartéis parasitários.

Schumpeter colocou o empresário inovador e a “destruição criadora” no centro do desenvolvimento capitalista: novos produtos, processos e formas de organização deslocam empresas e ocupações estabelecidas (SCHUMPETER, 1942). Samuelson, por sua vez, sistematizou a economia moderna combinando análise microeconômica, macroeconomia keynesiana e formalização matemática (SAMUELSON, 1948). Ambas as contribuições permitem compreender a Revolução Industrial como processo simultâneo de criação e deslocamento. Máquinas têxteis, vapor, ferrovias e novas fontes de energia elevaram a produtividade, mas também tornaram obsoletas habilidades, oficinas e rotas comerciais. O crescimento agregado pode coexistir com perdas concentradas em trabalhadores, regiões e setores específicos. Além disso, a inovação frequentemente depende de ciência, educação, infraestrutura, financiamento e proteção jurídica, não apenas de incentivos individuais. Assim, o mercado pode selecionar inovações e difundir tecnologias, mas não explica sozinho sua origem nem distribui automaticamente seus benefícios. A dinâmica industrial resulta da interação entre concorrência, conhecimento, instituições e conflitos sociais.`
      },
      {
        number: '8',
        title: 'A Crítica Institucionalista e a Mercadoria Fictícia (Karl Polanyi)',
        content: `A crítica mais devastadora à crença de que o mercado possui leis absolutas e naturais veio do historiador econômico húngaro Karl Polanyi em sua obra-prima A Grande Transformação (1944). Polanyi atacou a tese liberal de que a humanidade sempre foi regida pela propensão individual a trocar e barganhar. Pelo contrário, na esmagadora maioria das sociedades pré-capitalistas, a atividade econômica encontrava-se "enraizada" (embedded) em normas de reciprocidade, redistribuição comunitária e obrigações religiosas.

A criação do "mercado autorregulado" no século XIX exigiu uma intervenção estatal massiva e violenta para transformar elementos que não são mercadorias em itens transacionáveis na bolsa de valores. Polanyi cunhou o conceito de "mercadorias fictícias":

1. O Trabalho humano: que é nada mais que a própria atividade vital do ser humano em sua dignidade corporal e psíquica;
2. A Terra: que é a natureza viva e o ecossistema que sustenta a biosfera terrestre;
3. O Dinheiro: que é um símbolo contábil de poder de compra e crédito garantido pela soberania do Estado.

Permitir que o destino de milhões de seres humanos e a integridade da natureza sejam regulados exclusivamente pela flutuação cega da oferta e da procura significa aniquilar a substância humana e ecológica da civilização. Por essa razão, Polanyi demonstrou que a história do capitalismo é regida por um "duplo movimento": à medida que o mercado avança mercantilizando tudo, a sociedade espontaneamente reage criando contramovimentos de autodefesa (sindicatos, previdência social, leis ambientais e regulação fabril).

Polanyi sustentou que mercados autorregulados não surgiram espontaneamente como ordem natural, mas foram historicamente construídos por decisões políticas e jurídicas; além disso, tratar terra, trabalho e dinheiro como mercadorias comuns produziria tensões sociais profundas (POLANYI, 1944). Ostrom, estudando recursos de uso comum, demonstrou que comunidades podem criar regras próprias de monitoramento, sanção e resolução de conflitos, sem depender exclusivamente de privatização ou controle estatal centralizado (OSTROM, 1990). Essas perspectivas ampliam o quadro institucional. Durante a industrialização, cercamentos, leis trabalhistas, moeda, crédito, saúde pública e educação alteraram continuamente as condições sob as quais mercados funcionavam. Também existiam formas cooperativas, associativas e comunitárias de gestão. Portanto, não há apenas duas alternativas abstratas — mercado livre ou Estado —, mas arranjos variados de propriedade, regulação, cooperação e concorrência. As leis de mercado são reais enquanto mecanismos de escassez e incentivo, porém seu alcance e seus efeitos dependem do enraizamento social das instituições que as sustentam.`
      },
      {
        number: '9',
        title: 'Assimetria de Informação, Mercados Incompletos e Seleção Adversa',
        content: `Durante a segunda metade do século XX, a economia da informação — liderada por George Akerlof, Joseph Stiglitz e Michael Spence (laureados com o Nobel de 2001) — desferiu um golpe definitivo no dogma da perfeição informacional dos mercados.

Em seu célebre artigo "The Market for 'Lemons'" (1970), Akerlof demonstrou que, quando os vendedores sabem mais sobre a qualidade de um produto do que os compradores (assimetria de informação), a lei da concorrência de preços pode causar a destruição do próprio mercado. Os compradores, desconfiados de adquirirem produtos defeituosos, só aceitam pagar um preço médio; a esse preço, os proprietários de produtos de alta qualidade retiram suas ofertas, deixando apenas os piores produtos em circulação (seleção adversa).

O mesmo mecanismo se aplica a mercados de seguros de saúde, crédito bancário e emprego. Se deixados exclusivamente ao livre jogo de preços sem regulação pública, idosos e portadores de doenças pré-existentes são excluídos de qualquer seguro privado, e pequenas empresas viáveis não obtêm crédito. Os teoremas de Greenwald-Stiglitz comprovaram matematicamente que, em presença de assimetria informacional e mercados incompletos, os mercados livres não alcançam a eficiência de Pareto, justificando intervenções governamentais corretivas.

Akerlof mostrou que, quando vendedores conhecem melhor a qualidade dos bens do que compradores, mercados podem deteriorar-se ou até desaparecer (AKERLOF, 1970). Spence analisou como sinais custosos, como credenciais educacionais, podem transmitir informações sobre características não observáveis (SPENCE, 1973). Greenwald e Stiglitz demonstraram que, com informação imperfeita e mercados incompletos, equilíbrios competitivos podem ser ineficientes de forma generalizada (GREENWALD; STIGLITZ, 1986). Essas análises ajudam a compreender problemas presentes já no século XIX: adulteração de alimentos, qualidade variável de medicamentos, crédito concedido com informações limitadas, seguros e contratação de trabalhadores cuja produtividade era difícil de avaliar. Marcas, reputação, inspeções, associações profissionais e regulamentações surgiram, em parte, como respostas a essas dificuldades. A existência de preços, portanto, não garante que compradores e vendedores possuam informações equivalentes. As leis de mercado continuam operando, mas sob assimetrias que podem gerar seleção adversa, risco moral e exclusão. A eficiência depende também das instituições que produzem confiança e verificação.`
      },
      {
        number: '10',
        title: 'O Estado como Garantidor de Regras: Ordoliberalismo e a Escola de Friburgo',
        content: `Na Alemanha devastada do pós-Segunda Guerra Mundial, os economistas e juristas da Escola de Friburgo — Walter Eucken, Franz Böhm, Wilhelm Röpke e Alfred Müller-Armack — formularam o Ordoliberalismo, que deu origem ao modelo da "Economia Social de Mercado".

Os ordoliberais rejeitaram tanto o planejamento socialista soviético quanto o laissez-faire ingênuo do século XIX. Para Eucken, o mercado não é uma selva darwinista nem um mecanismo cósmico autônomo. O mercado concorrencial é uma instituição artificial e frágil que precisa ser permanentemente protegida, tanto contra a intervenção arbitrária dos governantes quanto contra o poder predatório dos cartéis empresariais.

O papel do Estado ordoliberal é ser o "árbitro do jogo": ele estabelece a Ordnungspolitik (política de ordenamento institucional) — moeda estável, responsabilidade fiscal, defesa impiedosa da concorrência através de órgãos antitruste e redes de seguridade social —, mas abstém-se terminantemente de interferir discricionariamente no resultado do jogo diário (fixação casuística de preços ou subsídios a empresas amigas). É a distinção fundamental entre criar regras transparentes para todos e favorecer grupos de interesse particulares.

Os ordoliberais alemães defenderam que mercados funcionais exigem uma ordem jurídica capaz de preservar concorrência, estabilidade monetária, responsabilidade e liberdade contratual (EUCKEN, 1952; BÖHM, 1933). Röpke e Müller-Armack associaram a economia de mercado a instituições sociais e políticas que limitassem concentração de poder e exclusão (RÖPKE, 1960; MÜLLER-ARMACK, 1947). Essa posição difere tanto do planejamento central quanto da ideia de que o Estado deve apenas retirar-se. Para os ordoliberais, monopólios privados também podem restringir a liberdade econômica, razão pela qual regras gerais e autoridades de concorrência seriam necessárias. A experiência industrial do século XIX oferece exemplos compatíveis com essa preocupação: empresas podiam controlar transporte, moradia operária, crédito ou canais de comercialização em determinadas regiões. Assim, o mercado aparece como instituição construída e mantida por normas, não como estado natural anterior à sociedade. A pergunta deixa de ser apenas “mercado ou Estado?” e passa a ser quais regras permitem concorrência efetiva sem transformar poder econômico privado em poder social sem controle.`
      },
      {
        number: '11',
        title: 'Ciclos Econômicos, Moeda e Intervenção Monetária',
        content: `A recorrência de crises de superprodução, recessões e desemprego em massa ao longo dos séculos XIX e XX colocou em xeque a famosa Lei de Say — o postulado clássico segundo o qual "a oferta cria sua própria procura" e, portanto, uma crise generalizada de demanda seria impossível.

John Maynard Keynes, em sua monumental Teoria Geral do Emprego, do Juro e da Moeda (1936), demonstrou que, em tempos de incerteza profunda, os agentes econômicos preferem entesourar moeda em vez de investir ou consumir (preferência pela liquidez). Ao reterem papel-moeda, a demanda agregada desaba, as empresas não encontram compradores para sua produção e demitem trabalhadores, deflagrando uma espiral descendente onde a frugalidade individual gera desastre coletivo ("paradoxo da parcimônia").

A Escola Austríaca de Hayek e Mises ofereceu uma explicação antagônica para os ciclos: as crises não decorrem de deficiências da demanda, mas da expansão artificial de crédito promovida pelos Bancos Centrais, que mantêm os juros artificialmente baixos e induzem empresários a realizarem investimentos insustentáveis no longo prazo (má alocação de capital ou malinvestment). Quando a inflação obriga a alta dos juros, os projetos deficitários colapsam. O debate contemporâneo entre keynesianos e austríacos continua no centro das políticas monetárias mundiais.

Keynes questionou a ideia de que uma economia de mercado tenderia necessariamente ao pleno emprego por meio de ajustes automáticos de preços e salários (KEYNES, 1936). Em sua análise, investimento, expectativas e demanda efetiva desempenham papel central; em períodos de incerteza, empresas podem reduzir produção e contratações mesmo havendo trabalhadores e capacidade produtiva disponíveis. Essa perspectiva permite reinterpretar crises comerciais e industriais do século XIX sem reduzi-las a erros individuais de empresários ou trabalhadores. Ferrovias, siderurgia, construção naval e produção têxtil dependiam de expectativas sobre demanda futura, crédito e comércio internacional. Quando essas expectativas se deterioravam, o ajustamento ocorria frequentemente por desemprego, falências e queda da renda. A lição não é que preços sejam irrelevantes, mas que sua flexibilidade nem sempre restaura rapidamente o equilíbrio. Portanto, as leis de oferta e demanda operam dentro de um sistema monetário e financeiro sujeito a expectativas, dívidas e incerteza, elementos que limitam qualquer interpretação mecânica do mercado.`
      },
      {
        number: '12',
        title: 'O Mito do Mercado Autorregulado e a Realidade das Instituições Sociais',
        content: `O exame histórico rigoroso revela que a ideia de leis de mercado "absolutas" é uma abstração teórica. Nenhum mercado existiu jamais em estado puro desprovido de instituições criadas pela cultura, pela moral e pelo direito.

Os mercados dependem de:
1. Direitos de propriedade juridicamente definidos e garantidos por um sistema judiciário confiável e independente;
2. Padrões técnicos, medidas sanitárias e controle de pesos e balanças que garantem a segurança do consumidor;
3. Proteção aos trabalhadores contra a servidão por dívidas, limitação de jornadas e vedação absoluta ao trabalho infantil escravo;
4. Legislação societária e falimentar que permita a dissolução ordenada de empresas sem a prisão de devedores;
5. Segurança jurídica que impeça a expropriação violenta de capitais por governos tiranos ou oligarcas armados.

As leis de mercado não caíram do céu como tábuas de pedra dadas a Moisés no Sinai: elas funcionam como forças gravitacionais dentro de canais desenhados pelas escolhas normativas da sociedade. Negar a realidade das forças de oferta e procura conduz ao caos e à escassez; absolutizá-las às custas da justiça social e da sustentabilidade ambiental conduz à barbárie.

Coase argumentou que, na ausência de custos de transação, a atribuição inicial de direitos poderia não impedir uma negociação eficiente entre as partes afetadas por uma externalidade (COASE, 1960). Sua análise posterior sobre a natureza da empresa também mostrou que organizações surgem, em parte, porque utilizar o mercado envolve custos de busca, negociação, fiscalização e cumprimento de contratos (COASE, 1937). Essas ideias são úteis para compreender a industrialização. Fábricas integraram etapas produtivas, ferrovias criaram estruturas administrativas complexas e empresas passaram a coordenar internamente atividades que poderiam, em princípio, ser contratadas externamente. Ao mesmo tempo, custos de transação raramente são insignificantes quando há muitos afetados, informação desigual ou direitos mal definidos. Poluição urbana e acidentes de trabalho dificilmente seriam resolvidos apenas por barganhas individuais. Portanto, a contribuição de Coase não deve ser lida como defesa automática da não intervenção. Ela demonstra que instituições, direitos e custos de negociação determinam se mecanismos de mercado conseguem funcionar e quais resultados eles produzem.`
      },
      {
        number: '13',
        title: 'Conclusão Histórico-Analítica: As Leis Econômicas perante a Dignidade Humana',
        content: `Responder à questão "As leis de mercado são absolutas?" exige uma distinção epistemológica fundamental entre realidade dos mecanismos econômicos e absolutismo normativo.

Em termos analíticos e descritivos, as leis econômicas expressam regularidades reais do comportamento humano em ambientes de escassez: os incentivos importam, os preços refletem a escassez relativa, a coerção destrói o cálculo informacional e a inflação corrói o poder de compra dos mais pobres. Qualquer política pública que ignore essas forças — tabelando juros por decreto, ignorando restrições orçamentárias ou imprimindo dinheiro sem lastro — é punida inexoravelmente pela realidade com recessão, inflação descontrolada e miséria.

No entanto, em termos éticos, políticos e normativos, as leis de mercado NÃO são absolutas. O mercado é um extraordinário servo e instrumento de alocação de recursos, mas um péssimo mestre para definir os fins morais de uma civilização. A dignidade da pessoa humana, a saúde universal, a educação infantil, o patrimônio cultural e a preservação do equilíbrio ecológico da Terra não podem ser leiloados pelo melhor lance da bolsa de valores.

A verdadeira sabedoria civilizatória construída entre 1760 e o século XXI reside em harmonizar a insubstituível vitalidade produtiva e inovadora dos mercados livres com a firmeza de um Estado democrático de direito, capaz de impor limites civilizatórios e garantir que o progresso material sirva à elevação de todos os seres humanos.

Marx deslocou o debate ao sustentar que as regularidades do mercado capitalista são historicamente específicas. Para ele, concorrência, acumulação, busca de mais-valor e pressão sobre os salários não expressariam uma natureza econômica universal, mas relações sociais baseadas na propriedade privada dos meios de produção e na venda da força de trabalho (MARX, 2013). Essa interpretação ajuda a compreender aspectos da industrialização britânica, como a concentração fabril, a disciplina do tempo, a mecanização e os conflitos em torno da jornada. Contudo, também deve ser examinada historicamente: a evolução dos salários reais, a diversificação industrial e as reformas trabalhistas do século XIX não seguiram uma trajetória única em todos os países e setores. A contribuição marxiana permanece relevante porque pergunta quem suporta os custos do ajustamento e quem controla os ativos produtivos. Assim, uma “lei de mercado” pode descrever um mecanismo real de concorrência e, ao mesmo tempo, depender de uma estrutura institucional que poderia ser organizada de outra maneira.`
      },
      {
        number: '14',
        title: 'O mercado antes da teoria: instituições, império, escravidão e o mundo atlântico (1760–1900)',
        content: `Antes de ser um modelo, o mercado da era industrial foi um conjunto de instituições, rotas, coerções e leis. A imagem de produtores livres encontrando consumidores livres, mediados apenas por preços, descreve mal o mundo atlântico entre 1760 e 1900. O algodão das fábricas de Lancashire vinha, em grande parte, de plantações escravistas nas Américas; os navios operavam sob bandeiras, seguros e regras de impérios rivais; a terra inglesa era reorganizada por cercamentos sancionados pelo Parlamento; e os trabalhadores estavam submetidos a leis sobre pobreza, vagabundagem e aprendizagem e, mais tarde, a uma legislação fabril que limitava jornadas e idade mínima. Compreender esse mercado exige começar pelas condições que tornaram a troca possível — e desigualmente possível.

O caso do algodão é o mais conhecido e também um dos mais debatidos. Sven Beckert argumentou que a expansão global do algodão articulou capital, Estado e violência numa ordem que ele denominou capitalismo de guerra, na qual a escravidão e a expropriação de terras indígenas foram centrais para fornecer matéria-prima barata e em larga escala (BECKERT, 2014). Os números ajudam a dimensionar o fenômeno, desde que lidos com seu método: a base de dados do tráfico transatlântico, construída a partir de registros de viagens e de imputações para viagens não documentadas, estima cerca de 12,5 milhões de africanos embarcados e aproximadamente 10,7 milhões desembarcados vivos nas Américas entre os séculos XVI e XIX, com margens de incerteza que variam conforme o período e a rota (ELTIS; RICHARDSON, 2010). Nos Estados Unidos, o censo de 1860 contou cerca de 3,95 milhões de pessoas escravizadas, e a produção de algodão, que no início da década de 1790 se media em poucos milhões de libras, alcançava, por volta de 1860, algo entre 2,0 e 2,3 bilhões de libras anuais, conforme a conversão adotada para fardos de pesos variáveis. A correlação entre escravidão, algodão e industrialização têxtil britânica é, assim, empiricamente forte; a questão disputada é o seu peso causal relativo.

Esse debate remonta a Eric Williams, que sustentou que os lucros do sistema escravista colonial ajudaram a financiar a industrialização britânica e que a abolição se ligou também a mudanças nos interesses econômicos do império (WILLIAMS, 1944). Seymour Drescher respondeu que a abolição ocorreu quando o sistema escravista britânico ainda era viável — um “econocídio”, decisão política e moral tomada contra interesses materiais imediatos relevantes (DRESCHER, 1977). A historiografia posterior recusou tanto a tese da escravidão como causa única da Revolução Industrial quanto a de episódio lateral. Estimativas dos lucros do tráfico e das plantações em relação ao investimento nacional britânico variam amplamente — de percentuais de um dígito a valores bem mais altos quando se incluem efeitos indiretos sobre crédito, seguros, construção naval e demanda por manufaturados — e a divergência decorre do método: medir lucros repatriados produz um número; medir encadeamentos produtivos, outro. O consenso mínimo é que, sem algodão escravista em larga escala, a indústria têxtil britânica enfrentaria custos e restrições de oferta muito diferentes, ainda que técnica, carvão, capital e mercados internos também fossem indispensáveis (MOKYR, 2009; POMERANZ, 2000).

O comércio atlântico, ademais, não era livre no sentido posterior do termo. As Navigation Acts inglesas, iniciadas no século XVII e mantidas, com modificações, até meados do século XIX, reservavam parcelas do comércio colonial a navios e mercadores britânicos, integrando colônias e metrópole num sistema mercantilista (DAVIS, 1962). Tarifas, proibições de manufaturas coloniais, companhias privilegiadas e guerras comerciais faziam parte dessa arquitetura. A liberalização foi gradual e seletiva: a revogação das Corn Laws, em 1846, e a abolição das Navigation Acts, em 1849, marcaram a virada britânica para o livre comércio quando sua indústria já era competitiva, e conviveram com um vasto império formal e informal. Mercados amplos foram construídos por decisões estatais, inclusive decisões de abrir, e não simplesmente descobertos pela retirada do Estado.

Dentro da Grã-Bretanha, os cercamentos reorganizaram direitos sobre a terra. Por atos parlamentares e acordos privados, terras de uso comum e campos abertos foram convertidos em propriedades individualmente controladas. As estimativas do total cercado por atos do Parlamento entre meados do século XVIII e meados do XIX situam-se entre cerca de 6 e 7 milhões de acres na Inglaterra, mas dependem de como se contam acordos não parlamentares e terras já cercadas (MINGAY, 1997; NEESON, 1993). Os efeitos são disputados: defensores destacam produtividade e clareza de direitos; críticos, como Jeanette Neeson, enfatizam a perda de direitos de uso comum — pastagem, lenha, respiga — que complementavam a renda dos pobres. Para a formação do mercado de trabalho, o decisivo é que a separação entre trabalhadores e meios de subsistência resultou também de mudanças legais na propriedade, não apenas de escolhas individuais.

As Poor Laws e as Factory Acts mostram o outro lado dessa construção. A assistência aos pobres, reformada em 1834, buscava desestimular a dependência por meio de workhouses e do princípio da “menor elegibilidade”: a condição do assistido deveria ser pior que a do trabalhador independente mais mal pago. Os gastos na Inglaterra e no País de Gales, cerca de 7 milhões de libras anuais no início da década de 1830, caíram para algo em torno de 4 a 5 milhões após a reforma, segundo séries administrativas cuja cobertura nem sempre é comparável ao longo do tempo. Já os Factory Acts de 1833, 1844, 1847 e 1878 limitaram progressivamente trabalho infantil e jornada, criaram inspetores e impuseram regras de segurança. Longe de interferências externas a um mercado já existente, essas leis definiram o que podia ser vendido como força de trabalho, em que idade e por quantas horas.

O mercado de 1760–1900 nasceu dentro de impérios, escravidão, cercamentos, assistência aos pobres e regulação fabril. Preços, concorrência e iniciativa privada não eram irrelevantes, mas operavam sob regras que distribuíam oportunidades e coerções desigualmente. A teoria que esquece essa gênese transforma em natureza o que foi construção histórica; a que a recorda é mais precisa: mercados são instituições, com autores, beneficiários e vítimas identificáveis.`
      },
      {
        number: '15',
        title: 'Mulheres, trabalho e mercado: quem a teoria clássica não via',
        content: `A teoria econômica clássica construiu suas categorias centrais — trabalho, salário, produção, consumo — observando sobretudo o trabalhador masculino adulto, chefe de família, empregado fora de casa. O trabalho das mulheres e das crianças foi tratado ora como complemento natural da renda familiar, ora como problema moral, raramente como parte constitutiva da economia industrial. No entanto, sem o trabalho feminino e infantil nas fábricas, minas, serviço doméstico, costura por encomenda e agricultura, e sem o trabalho doméstico não remunerado que reproduzia diariamente a força de trabalho, a industrialização do século XIX é incompreensível. Esta seção recoloca essas trabalhadoras no centro da análise e apresenta as mulheres que, como autoras, participaram da formação e da crítica da teoria econômica.

Nas fábricas têxteis, mulheres e crianças formavam parcela substancial da mão de obra. Retornos de inspetores fabris e levantamentos parlamentares da década de 1830 indicam que, em muitos distritos algodoeiros de Lancashire, mulheres e meninas representavam algo entre metade e três quintos dos operários, e que menores de dezoito anos podiam constituir entre dois quintos e metade da força de trabalho, com variação considerável entre fiação e tecelagem e entre estabelecimentos grandes e pequenos (HUMPHRIES, 2010; HONEYMAN, 2000). Esses números devem ser lidos com cautela metodológica: inspetores visitavam sobretudo fábricas registradas, idades eram por vezes declaradas falsamente para contornar limites legais, e o trabalho domiciliar e por encomenda escapava quase por completo às estatísticas. Ainda assim, a conclusão qualitativa é robusta: a fábrica inicial não foi um espaço exclusivamente masculino, e a busca por mão de obra mais barata e considerada mais dócil foi um dos motores da mecanização. Maxine Berg mostrou, além disso, que grande parte do emprego feminino estava fora da fábrica, em manufaturas dispersas, no comércio varejista e nos serviços, setores que a história econômica tradicional, fascinada pela máquina a vapor, tendia a subestimar (BERG, 1993).

Os salários revelam a hierarquia que estruturava esse mercado de trabalho. Estudos baseados em folhas de pagamento e orçamentos familiares, como os de Sara Horrell e Jane Humphries, indicam que, em muitos ofícios do século XIX, os ganhos semanais das mulheres situavam-se tipicamente entre um terço e metade dos ganhos masculinos, ainda que a razão variasse por setor, região e forma de pagamento, e que comparações por peça produzida mostrassem, por vezes, diferenças menores que as comparações por tempo (HORRELL; HUMPHRIES, 1995; BURNETTE, 2008). Joyce Burnette argumentou que parte do diferencial refletia segregação ocupacional, restrições legais e costumeiras ao acesso a ofícios, e expectativas sobre a força física, e não apenas discriminação salarial direta dentro da mesma função — distinção importante, porque mostra que a desigualdade operava também antes da contratação, na definição de quais trabalhos eram considerados “de mulher” (BURNETTE, 2008). A economia doméstica completava o quadro: cozinhar, limpar, cuidar de crianças, idosos e doentes, remendar roupas e administrar escassez eram trabalhos indispensáveis, mas, por não passarem pelo mercado, não entravam nas contas nacionais. Marilyn Waring denunciou essa invisibilidade contábil, e Nancy Folbre desenvolveu a análise do cuidado como atividade econômica com custos e beneficiários identificáveis (WARING, 1988; FOLBRE, 2001). Estimativas contemporâneas da Organização Internacional do Trabalho, calculadas a partir de pesquisas de uso do tempo e valoradas por salários de substituição, indicam cerca de 16,4 bilhões de horas diárias de trabalho de cuidado não remunerado no mundo, aproximadamente três quartos realizadas por mulheres, equivalentes a algo em torno de 9% do produto mundial — número que depende inteiramente do método de valoração adotado e que deve ser lido como ordem de grandeza, não como medida exata (ILO, 2018).

Mulheres foram também divulgadoras e críticas precoces da economia política. Jane Marcet publicou, em 1816, Conversations on Political Economy, diálogo que apresentou ideias de Adam Smith, Thomas Malthus e David Ricardo a um público amplo, incluindo leitoras excluídas das universidades (MARCET, 1816). Harriet Martineau popularizou a disciplina nas Illustrations of Political Economy (1832–1834), usando narrativas ficcionais para discutir salários, impostos, monopólios e assistência aos pobres, com influência incomum para a época (MARTINEAU, 1832–1834). Seria um erro tratá-las apenas como divulgadoras de ideias alheias: selecionar, traduzir e dramatizar conceitos para novos públicos molda o que uma sociedade entende por economia. Ao mesmo tempo, suas obras partilhavam limites do liberalismo clássico, inclusive a confiança de que mercados competitivos e educação moral resolveriam problemas que envolviam também poder, lei e costume.

No século XX, Joan Robinson e Elinor Ostrom deslocaram fronteiras teóricas decisivas para esta aba. Robinson mostrou que mercados reais, com empresas dotadas de poder sobre preços e salários, não se comportam como o modelo de concorrência perfeita; sua análise do monopsônio — o empregador com poder de mercado sobre trabalhadores — permanece central para entender diferenciais salariais, inclusive de gênero, em mercados concentrados (ROBINSON, 1933). Ostrom demonstrou empiricamente que comunidades podem governar bens comuns sem privatização completa nem controle estatal centralizado, desde que existam regras claras, monitoramento e sanções graduadas; seu trabalho, reconhecido pelo Prêmio Nobel de Economia de 2009, corrigiu a suposição de que apenas mercado ou Estado coordenam a ação coletiva (OSTROM, 1990). Robinson lembra que poder de mercado distorce preços e salários; Ostrom, que instituições também se constroem de baixo para cima.

Recolocar as mulheres na história do mercado não é acrescentar um capítulo de cortesia. É corrigir a descrição do objeto. O mercado de trabalho industrial funcionou com salários familiares desiguais, trabalho infantil, segregação ocupacional e uma imensa economia de cuidado não remunerada que subsidiava os custos de reprodução da mão de obra. Uma teoria que não vê esses elementos pode ser elegante, mas descreve um mundo menor que o real. As autoras aqui lembradas — de Marcet e Martineau a Robinson, Ostrom, Waring e Folbre — mostram que a correção dessa cegueira foi, ela mesma, uma longa conquista intelectual.`
      },
      {
        number: '16',
        title: 'Contraexemplos e limites: quando o controle funcionou, quando o mercado falhou',
        content: `Uma defesa séria dos mercados precisa enfrentar os casos em que o controle estatal funcionou razoavelmente, assim como uma defesa séria do planejamento precisa enfrentar os casos em que ele fracassou de forma custosa. Esta seção reúne contraexemplos dos dois lados para identificar condições. Controles tendem a funcionar melhor quando são temporários, têm objetivo claro, capacidade administrativa e legitimidade social, e são removidos ou ajustados quando as circunstâncias mudam. Mercados tendem a falhar gravemente quando há monopólio, externalidades não precificadas, informação muito assimétrica, pânico financeiro ou poder de barganha extremamente desigual. Generalizações apressadas — “o Estado sempre distorce” ou “o mercado sempre explora” — descrevem mal a evidência.

O racionamento e o controle de preços em guerra são o exemplo clássico de controle bem-sucedido dentro de limites definidos. Na Grã-Bretanha da Segunda Guerra Mundial, o racionamento de alimentos, combinado com subsídios e política nutricional explícita, manteve calorias e proteínas de grande parte da população em níveis considerados adequados, sem a deterioração da saúde infantil que se temia, segundo avaliações baseadas em orçamentos familiares e registros de mortalidade (OVERY, 1995). Nos Estados Unidos, os controles do Office of Price Administration contiveram a inflação oficial entre 1942 e 1945, embora com escassezes, filas, deterioração de qualidade e mercados negros de magnitude difícil de medir, pois escapavam aos registros (ROCKOFF, 1984). Hugh Rockoff concluiu que controles drásticos podem funcionar em guerra, com consenso sobre o sacrifício e expectativa de temporariedade, mas perdem eficácia em tempos de paz. O congelamento norte-americano de preços e salários de 1971 confirma a lição pelo avesso: conteve a inflação medida por alguns meses, mas gerou pressões reprimidas e distorções de oferta ao ser relaxado. O controle não aboliu a escassez; decidiu politicamente como distribuí-la, e só se sustentou enquanto durou a legitimidade excepcional que o apoiava.

A industrialização planejada é o contraexemplo mais amplo e ambíguo. Na União Soviética, a planificação mobilizou recursos para a indústria pesada em ritmo elevado: reconstruções como as de Robert Allen e as séries de Angus Maddison estimam crescimento do produto per capita da ordem de 3% a 5% ao ano entre o fim da década de 1920 e o início da de 1970, com desaceleração posterior; as estimativas variam conforme preços, tratamento da qualidade e revisão de estatísticas oficiais que superestimavam resultados (ALLEN, 2003; MADDISON, 2001). Os custos foram enormes: coletivização forçada, fomes no início da década de 1930 — mortalidade excedente estimada em vários milhões, conforme método demográfico e cobertura territorial —, escassez de bens de consumo, baixa inovação fora dos setores prioritários e estagnação quando a mobilização extensiva se esgotou (DAVIES; HARRISON; WHEATCROFT, 1994). Na China, o planejamento maoísta industrializou parcialmente com custos igualmente altos, inclusive a fome do Grande Salto Adiante; após 1978, descoletivização agrícola, incentivos de mercado e abertura elevaram o crescimento. Justin Lin estimou, por função de produção com dados provinciais, que o sistema de responsabilidade familiar respondeu por cerca de metade do crescimento agrícola entre 1978 e 1984, magnitude dependente de especificações contestadas, ainda que a direção do efeito seja amplamente aceita (LIN, 1992; NAUGHTON, 2007). O balanço é duplo: o planejamento mobilizou recursos para metas prioritárias em sociedades pobres, mas foi persistentemente fraco para inovar, alocar com eficiência fina e corrigir erros sem sinais de preços e sem liberdade de crítica.

Do outro lado, as crises mostram falhas que nenhuma teoria da autorregulação pode ignorar. A crise de 1873, iniciada com colapsos bancários e ferroviários na Europa e nos Estados Unidos, inaugurou longa deflação que durou, com interrupções, até meados da década de 1890; produção industrial e preços por atacado caíram severamente nos primeiros anos, em magnitude variável por país e índice. Na Grande Depressão, o produto real norte-americano caiu entre um quarto e um terço entre 1929 e 1933, conforme a série, e o desemprego alcançou cerca de um quarto da força de trabalho em 1933, segundo estimativas reconstruídas de censos e registros administrativos (MADDISON, 2001). A crise de 2008 nasceu de mercados financeiros com informação assimétrica, incentivos distorcidos e risco sistêmico subestimado: o produto mundial contraiu-se em 2009, o comércio internacional caiu em dois dígitos em termos reais e governos socorreram bancos e sustentaram demanda em escala excepcional, segundo o Fundo Monetário Internacional e as contas nacionais. Defensores do mercado observam, com razão parcial, que políticas estatais agravaram crises — padrão-ouro, contração monetária, regulação mal desenhada; críticos observam, também com razão parcial, que crédito privado, especulação e pânico criaram a fragilidade inicial. A historiografia tende hoje a combinar os dois mecanismos.

Os monopólios completam o quadro. A Standard Oil, desmembrada pela Suprema Corte dos Estados Unidos em 1911, e a AT&T, desmembrada em 1984, ilustram situações em que concorrência efetiva não emergiu espontaneamente e em que a intervenção antitruste alterou a estrutura do mercado; ao mesmo tempo, economistas debatem até que ponto eficiências de escala justificavam parte da concentração e se os desmembramentos beneficiaram consumidores em preços, inovação ou ambos. O ponto teórico é o de Joan Robinson e da economia da organização industrial: onde uma empresa controla preço, oferta ou acesso a uma infraestrutura essencial, o sinal de preços deixa de coordenar em benefício geral e passa a transferir renda para o detentor do poder de mercado (ROBINSON, 1933).

A conclusão desta aba, portanto, não é um veredito único, mas um critério de julgamento. Mercados descentralizados têm vantagens reais de informação, incentivo e adaptação, sobretudo onde há concorrência efetiva, regras claras e custos sociais incorporados aos preços. Controles e planejamento têm vantagens reais de mobilização e distribuição em emergências e em metas prioritárias, mas pagam por isso com rigidez, escassez e dificuldade de correção. A história de 1760 até o presente sugere que as sociedades que melhor navegaram entre esses polos foram as que trataram mercados como instituições a serem desenhadas, vigiadas e reformadas — nem como forças naturais intocáveis, nem como inimigos a abolir.`
      },
      {
        number: '17',
        title: 'Fontes primárias e links verificados de acesso',
        content: `Links verificados abrindo em 29/12/2026, com o que cada um abre e sua limitação declarada. Smith, página do eBook no Project Gutenberg (não o texto direto): https://dev.gutenberg.org/ebooks/3300 — Ricardo, Econlib, sumário da 3ª edição de 1821: https://www.econlib.org/library/Ricardo/ricP.html — Malthus, texto integral de 1798 em arquivo antigo: https://www.gutenberg.org/files/4239/old/prppl10.txt — Marx, Capital vol. I integral OCR da edição inglesa de 1887: https://archive.org/stream/CapitalVolume1/Capital-Volume-I_djvu.txt — Jevons, Econlib, 3ª edição de 1888: https://www.econlib.org/library/YPDBooks/Jevons/jvnPE.html — Menger, PDF integral em tradução inglesa moderna: https://cdn.mises.org/principles_of_economics.pdf — Walras, OCR em francês da edição de 1874: https://archive.org/stream/lmentsdconomiep01walrgoog/lmentsdconomiep01walrgoog_djvu.txt — Mises, cálculo econômico integral em HTML traduzido: https://mises.org/book/export/html/152155 — Lange/Taylor, volume de 1938 integral OCR: https://archive.org/stream/in.ernet.dli.2015.263328/2015.263328.On-The_djvu.txt — Hayek 1945, PDF oficial da American Economic Association, pp. 519-530: https://www.aeaweb.org/aer/top20/35.4.519-530.pdf — Pigou, Econlib, 4ª edição de 1932: https://www.econlib.org/library/NPDBooks/Pigou/pgEW.html — Coase 1960, PDF integral em página de curso, não no periódico: https://www.caseyjwichman.com/econ7102/readings/coase-1960.pdf — Samuelson, artigo diagramático de 1955 (não o de 1954), PDF em página de curso: https://sites.socsci.uci.edu/~jkbrueck/course%20readings/Econ%20272B%20readings/samuelson.pdf — Schumpeter, capítulos VII-VIII em página universitária, trecho selecionado: https://richard-langlois.uconn.edu/home/teaching/econ-5463-the-economics-of-organization/capitalism-socialism-and-democracy/ — Polanyi, OCR da edição Beacon de 2001, cópia não oficial: https://archive.org/stream/calibre_library_68.132.22.122.231/The%20Great%20Transformation_%20The%20%20-%20Karl%20Polanyi_796_djvu.txt — Keynes, texto longo em HTML em domínio universitário, sem metadados editoriais: https://people.duke.edu/~garci/cibertextos/ingles/KEYNES-JM/GENERAL-THEORY/GENERAL-THEORY.HTM — Robinson 1933, OCR integral da edição Macmillan: https://archive.org/stream/in.ernet.dli.2015.217918/2015.217918.The-Economics_djvu.txt — Ordoliberalismo, fonte secundária oficial BIS/Bundesbank de 2014: https://www.bis.org/speeches/20140217-dentists-and-economists-importance-consistent-economic-policy-framework — Akerlof 1970, PDF integral em domínio universitário: https://www.sfu.ca/~allen/Ackerlof.pdf — Stiglitz, página oficial da conferência do Nobel 2001: https://www.nobelprize.org/prizes/economic-sciences/2001/stiglitz/lecture/ — Stiglitz, PDF oficial direto da conferência: https://www.nobelprize.org/uploads/2018/06/stiglitz-lecture.pdf — Ostrom, PDF oficial da conferência do Nobel 2009: http://www.nobelprize.org/uploads/2018/06/ostrom%5Flecture.pdf — Factory Act 1833, resumo oficial do Parlamento britânico: https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/19thcentury/overview/factoryact/ — Factories Act 1833, texto integral transcrito em site educacional: https://www.education-uk.org/documents/acts/1833-factories-act.html — Sadler Report 1832, excerto educacional de depoimentos: https://www.oerproject.com/-/media/WHP-Origins/PDF/Unit7/The-Sadler-Report-Text.pdf?rev=daaeefd6eff5495489bbc8ea72942644 — Banco da Inglaterra, guia oficial de história do museu: https://www.bankofengland.co.uk/museum/plan-your-visit/inside-the-museum/boe-museum-gallery-guide — Maddison Project Database 2023, portal oficial do conjunto de dados: https://research.rug.nl/en/datasets/maddison-project-database-2023/`
      }
    ],
    conclusion: `A interrogação sobre o absolutismo das leis de mercado encerra o núcleo dramático da modernidade econômica. A história demonstra que os mercados livres são indispensáveis para gerar riqueza, incentivar a inovação científica e coordenar o conhecimento de sociedades complexas sem recorrer à tirania da planificação totalitária.

Todavia, a própria longevidade e legitimidade do capitalismo dependem de sua capacidade de reconhecer limites: onde a vida humana, a dignidade do trabalho e a biosfera planetária são ameaçadas, o direito soberano da cidadania e a autoridade moral da democracia devem prevalecer sobre a maximização contábil do lucro. A economia foi feita para o homem, e não o homem para a economia.

A história das teorias econômicas examinadas nesta aba não autoriza a conclusão de que existam leis de mercado absolutas, válidas da mesma forma para qualquer sociedade, época ou estrutura institucional. Ela permite, contudo, reconhecer mecanismos recorrentes que precisam ser levados a sério. Escassez, custos de oportunidade, incentivos, concorrência, especialização e formação de preços influenciaram profundamente a industrialização entre 1760 e 1900. Empresas que ignoravam custos, demanda e mudanças tecnológicas tendiam a perder espaço; trabalhadores e regiões também eram afetados quando produtos, máquinas ou rotas comerciais se tornavam obsoletos. Negar esses mecanismos seria tão inadequado quanto transformá-los em destino inevitável. O problema histórico consiste em identificar sob quais condições eles produziram aumento de produtividade, ampliação do consumo e novas oportunidades, e sob quais condições geraram desemprego, concentração de poder, degradação ambiental ou transferência de custos para grupos com menor capacidade de defesa.

Smith já indicava que a coordenação produzida pela concorrência dependia de um quadro institucional e de funções públicas determinadas (SMITH, 1776). Os clássicos formularam tendências importantes sobre população, renda da terra, acumulação e distribuição, mas Mill distinguiu restrições da produção de arranjos sociais de distribuição, abrindo espaço para reconhecer que instituições alteram resultados econômicos (MILL, 1996). Marx acrescentou que as regularidades do capitalismo não devem ser confundidas com leis universais da vida econômica, pois decorrem de relações historicamente constituídas de propriedade e trabalho (MARX, 2013). A economia marginalista refinou a análise das escolhas e dos preços, mas seus modelos de equilíbrio dependem de hipóteses que nem sempre correspondem a indústrias com custos fixos elevados, monopólios locais, informação incompleta ou externalidades (MENGER, 1871; JEVONS, 1871; WALRAS, 1954). Pigou e Robinson mostraram, por caminhos diferentes, que divergências entre custos privados e sociais e a presença de poder de mercado podem afastar o resultado competitivo de uma alocação socialmente eficiente (PIGOU, 1920; ROBINSON, 1933).

O século XX aprofundou essa revisão sem eliminar a importância dos mercados. Keynes demonstrou que demanda insuficiente, incerteza e expectativas podem produzir desemprego persistente, de modo que o ajustamento não ocorre necessariamente de forma rápida ou socialmente neutra (KEYNES, 1936). Hayek e Mises, em sentido distinto, advertiram que nenhum planejador central reúne todo o conhecimento disperso necessário para coordenar uma economia complexa, e que preços desempenham função informacional relevante (MISES, 1920; HAYEK, 1945). Lange e Lerner mostraram que mesmo modelos socialistas de mercado precisariam de preços, regras de escassez e critérios de eficiência, embora isso não resolvesse problemas de incentivo, inovação e responsabilidade (LANGE, 1936; LERNER, 1944). Os ordoliberais acrescentaram que concorrência duradoura exige ordem jurídica, controle de monopólios e instituições capazes de impedir que poder econômico se converta em dominação social (EUCKEN, 1952; BÖHM, 1933; MÜLLER-ARMACK, 1947). Coase deslocou a atenção para direitos de propriedade e custos de transação, indicando que a própria existência de empresas e contratos revela limites práticos da coordenação exclusivamente mercantil (COASE, 1937; COASE, 1960). Akerlof, Spence, Greenwald e Stiglitz evidenciaram que informação assimétrica e mercados incompletos podem comprometer a eficiência mesmo quando agentes agem racionalmente (AKERLOF, 1970; SPENCE, 1973; GREENWALD; STIGLITZ, 1986). Schumpeter, por fim, lembrou que desenvolvimento envolve criação e destruição simultâneas, enquanto Polanyi e Ostrom demonstraram, respectivamente, o enraizamento social dos mercados e a possibilidade de instituições coletivas de governança (SCHUMPETER, 1942; POLANYI, 1944; OSTROM, 1990).

Aplicado ao período de 1760 a 1900, esse conjunto sugere um veredito intermediário e historicamente fundamentado. A Revolução Industrial não foi simplesmente o resultado espontâneo de leis econômicas naturais, nem apenas produto de decisões políticas. Ela emergiu da interação entre tecnologia, energia, capital, trabalho, ciência, transporte, império, crédito, direito e conflitos sociais. Mercados ampliaram incentivos para produzir, comerciar e inovar; também transmitiram crises, disciplinaram trabalhadores e recompensaram agentes com acesso privilegiado a terra, capital, informação e poder político. Reformas trabalhistas, saneamento, educação, regulação de alimentos e medicamentos, leis de responsabilidade e organização sindical não foram elementos externos estranhos à economia industrial: fizeram parte da construção institucional que tornou seus resultados socialmente mais sustentáveis.

Portanto, a expressão “leis de mercado” deve ser usada com cautela. Se por lei se entende uma regularidade condicional — por exemplo, que preços tendem a responder à escassez, que concorrência pode reduzir margens ou que incentivos afetam comportamento —, ela é útil e empiricamente relevante. Se, porém, significa uma ordem absoluta, moralmente neutra e independente de instituições, a história da Revolução Industrial e a evolução da teoria econômica não sustentam essa conclusão. Mercados funcionam dentro de regras; regras distribuem poder, risco e oportunidade. A questão decisiva não é escolher abstratamente entre mercado e sociedade, mas examinar quais instituições permitem que concorrência, inovação e liberdade econômica coexistam com responsabilidade, informação confiável e proteção contra custos impostos a terceiros.`,
    bibliographicReferences: [
      'AKERLOF, George A. The Market for "Lemons": Quality Uncertainty and the Market Mechanism. The Quarterly Journal of Economics, v. 84, n. 3, p. 488-500, 1970.',
      'COASE, Ronald H. The Problem of Social Cost. Journal of Law and Economics, v. 3, p. 1-44, 1960.',
      'EUCKEN, Walter. The Foundations of Economics. London: William Hodge, 1950.',
      'HAYEK, Friedrich A. The Use of Knowledge in Society. American Economic Review, v. 35, n. 4, p. 519-530, 1945.',
      'HAYEK, Friedrich A. The Constitution of Liberty. Chicago: The University of Chicago Press, 1960.',
      'KEYNES, John Maynard. The General Theory of Employment, Interest and Money. London: Macmillan, 1936.',
      'MENGER, Carl. Princípios de Economia Política. São Paulo: Nova Cultural, 1988 [1871].',
      'MISES, Ludwig von. Economic Calculation in the Socialist Commonwealth. London: Institute of Economic Affairs, 1990 [1920].',
      'PIGOU, Arthur Cecil. The Economics of Welfare. London: Macmillan, 1920.',
      'POLANYI, Karl. A Grande Transformação: As Origens Políticas e Econômicas da Nossa Época. Rio de Janeiro: Campus, 2000 [1944].',
      'SAMUELSON, Paul A. The Pure Theory of Public Expenditure. The Review of Economics and Statistics, v. 36, n. 4, p. 387-389, 1954.',
      'SCHUMPETER, Joseph A. Capitalismo, Socialismo e Democracia. Rio de Janeiro: Fundo de Cultura, 1961 [1942].',
      'SMITH, Adam. Uma Investigação sobre a Natureza e as Causas da Riqueza das Nações. São Paulo: Martins Fontes, 2003 [1776].',
      'STIGLITZ, Joseph E. Whither Socialism? Cambridge, MA: MIT Press, 1994.',
      'ALLEN, Robert C. The British Industrial Revolution in global perspective. Cambridge: Cambridge University Press, 2009.',
      'ALLEN, Robert C. Farm to factory: a reinterpretation of the Soviet industrial revolution. Princeton: Princeton University Press, 2003.',
      'BACKHOUSE, Roger E. The Penguin history of economics. London: Penguin Books, 2002.',
      'BECKERT, Sven. Empire of cotton: a global history. New York: Alfred A. Knopf, 2014.',
      'BERG, Maxine. The age of manufactures, 1700-1820: industry, innovation and work in Britain. 2. ed. London: Routledge, 1994.',
      'BLAUG, Mark. Economic theory in retrospect. 5. ed. Cambridge: Cambridge University Press, 1997.',
      'BÖHM, Franz. Wettbewerb und Monopolkampf. Berlin: Carl Heymanns, 1933.',
      'BÖHM-BAWERK, Eugen von. Capital and interest: a critical history of economical theory. Tradução de George D. Huncke e Hans F. Sennholz. South Holland: Libertarian Press, 1959.',
      'BURNETTE, Joyce. Gender, work and wages in industrial revolution Britain. Cambridge: Cambridge University Press, 2008.',
      'COASE, Ronald H. The nature of the firm. Economica, London, v. 4, n. 16, p. 386-405, 1937.',
      'DAVIES, Robert W.; HARRISON, Mark; WHEATCROFT, Stephen G. (ed.). The economic transformation of the Soviet Union, 1913-1945. Cambridge: Cambridge University Press, 1994.',
      'DAVIS, Ralph. The rise of the English shipping industry in the seventeenth and eighteenth centuries. London: Macmillan, 1962.',
      'DRESCHER, Seymour. Econocide: British slavery in the era of abolition. Pittsburgh: University of Pittsburgh Press, 1977.',
      'ELTIS, David; RICHARDSON, David. Atlas of the transatlantic slave trade. New Haven: Yale University Press, 2010.',
      'EUCKEN, Walter. Grundsätze der Wirtschaftspolitik. Tübingen: J. C. B. Mohr, 1952.',
      'FOLBRE, Nancy. The invisible heart: economics and family values. New York: The New Press, 2001.',
      'GREENWALD, Bruce C.; STIGLITZ, Joseph E. Externalities in economies with imperfect information and incomplete markets. The Quarterly Journal of Economics, Oxford, v. 101, n. 2, p. 229-264, 1986.',
      'HONEYMAN, Katrina. Women, gender and industrialisation in England, 1700-1870. London: Macmillan, 2000.',
      'HORRELL, Sara; HUMPHRIES, Jane. Women\'s labour force participation and the transition to the male-breadwinner family, 1790-1865. The Economic History Review, v. 48, n. 1, p. 89-117, 1995.',
      'HUMPHRIES, Jane. Childhood and child labour in the British Industrial Revolution. Cambridge: Cambridge University Press, 2010.',
      'ILO. Care work and care jobs for the future of decent work. Geneva: International Labour Organization, 2018.',
      'JEVONS, William Stanley. The theory of political economy. London: Macmillan, 1871.',
      'LANGE, Oskar. On the economic theory of socialism: part one. The Review of Economic Studies, Oxford, v. 4, n. 1, p. 53-71, 1936.',
      'LERNER, Abba P. The economics of control: principles of welfare economics. New York: Macmillan, 1944.',
      'LIN, Justin Yifu. Rural reforms and agricultural growth in China. The American Economic Review, v. 82, n. 1, p. 34-51, 1992.',
      'MADDISON, Angus. The world economy: a millennial perspective. Paris: OECD, 2001.',
      'MALTHUS, Thomas Robert. Ensaio sobre o princípio da população. Tradução de Antonio Alves Cury. São Paulo: Nova Cultural, 1996.',
      'MARCET, Jane. Conversations on political economy. London: Longman, Hurst, Rees, Orme, and Brown, 1816.',
      'MARX, Karl. O capital: crítica da economia política. Livro I. Tradução de Rubens Enderle. São Paulo: Boitempo, 2013.',
      'MARTINEAU, Harriet. Illustrations of political economy. London: Charles Fox, 1832-1834. 9 v.',
      'MILL, John Stuart. Princípios de economia política. Tradução de Luiz João Baraúna. São Paulo: Nova Cultural, 1996. 2 v.',
      'MINGAY, Gordon E. Parliamentary enclosure in England. London: Longman, 1997.',
      'MOKYR, Joel. The enlightened economy: Britain and the Industrial Revolution, 1700-1850. New Haven: Yale University Press, 2009.',
      'MÜLLER-ARMACK, Alfred. Wirtschaftslenkung und Marktwirtschaft. Hamburg: Verlag für Wirtschaft und Sozialpolitik, 1947.',
      'NAUGHTON, Barry. The Chinese economy: transitions and growth. Cambridge, MA: MIT Press, 2007.',
      'NEESON, Jeanette M. Commoners: common right, enclosure and social change in England, 1700-1820. Cambridge: Cambridge University Press, 1993.',
      'OSTROM, Elinor. Governing the commons: the evolution of institutions for collective action. Cambridge: Cambridge University Press, 1990.',
      'OVERY, Richard. Why the Allies won. New York: W. W. Norton, 1995.',
      'POMERANZ, Kenneth. The great divergence: China, Europe, and the making of the modern world economy. Princeton: Princeton University Press, 2000.',
      'RICARDO, David. Princípios de economia política e tributação. Tradução de Paulo Henrique Ribeiro Sandroni. São Paulo: Nova Cultural, 1996.',
      'ROBINSON, Joan. The economics of imperfect competition. London: Macmillan, 1933.',
      'ROCKOFF, Hugh. Drastic measures: a history of wage and price controls in the United States. Cambridge: Cambridge University Press, 1984.',
      'RÖPKE, Wilhelm. A humane economy: the social framework of the free market. Chicago: Henry Regnery, 1960.',
      'SAMUELSON, Paul A. Foundations of economic analysis. Cambridge, MA: Harvard University Press, 1948.',
      'SAY, Jean-Baptiste. Tratado de economia política. Tradução de Balthazar Barbosa Filho. São Paulo: Nova Cultural, 1986.',
      'SCREPANTI, Ernesto; ZAMAGNI, Stefano. An outline of the history of economic thought. 2. ed. Oxford: Oxford University Press, 2005.',
      'SPENCE, Michael. Job market signaling. The Quarterly Journal of Economics, Oxford, v. 87, n. 3, p. 355-374, 1973.',
      'WALRAS, Léon. Elements of pure economics. Tradução de William Jaffé. London: George Allen & Unwin, 1954.',
      'WARING, Marilyn. If women counted: a new feminist economics. San Francisco: Harper & Row, 1988.',
      'WILLIAMS, Eric. Capitalism and slavery. Chapel Hill: University of North Carolina Press, 1944.'
    ]
  },
  105: {
    topicId: 105,
    title: 'A VIRADA EPISTEMOLÓGICA DO MARXISMO',
    subtitle: 'Da infraestrutura econômica à hegemonia cultural: Gramsci, Escola de Frankfurt e a crítica de Leszek Kołakowski',
    authorCatedra: 'Cátedra de Teoria Marxista, Epistemologia Histórica e Filosofia Política',
    introduction: `Uma das transformações mais importantes da tradição marxista no século XX foi a ampliação de seu objeto de investigação.

No século XIX, Marx e Engels desenvolveram uma interpretação da sociedade que atribuía papel fundamental às condições materiais de produção.

A economia constituía o ponto de partida para compreender as instituições políticas, as formas jurídicas e as representações ideológicas.

Entretanto, a experiência histórica do século XX apresentou problemas que exigiram reformulações.

O capitalismo industrial não entrou em colapso automático nos países mais desenvolvidos.

As crises econômicas não produziram necessariamente revoluções socialistas.

Movimentos de trabalhadores participaram de instituições parlamentares, sindicatos e sistemas de proteção social.

O fascismo conseguiu mobilizar setores importantes das classes trabalhadoras.

As sociedades capitalistas desenvolveram meios de comunicação de massa, publicidade, indústria cultural e novas formas de integração social.

Essas experiências colocaram uma questão diante dos marxistas:

**Se a estrutura econômica é fundamental para explicar a sociedade, por que as condições econômicas não conduzem automaticamente à consciência revolucionária?**

A resposta exigiu ampliar a análise para instituições, cultura, educação, religião, comunicação, psicologia e linguagem.

Essa transformação não ocorreu de maneira uniforme nem foi planejada por uma organização central.

Foi resultado de diferentes experiências intelectuais e políticas.`,
    sections: [
      {
        number: '1',
        title: 'O ponto de origem: Marx e Engels',
        content: ``,
        subsections: [
          {
            number: '1.1',
            title: 'A vida material e a consciência',
            content: `Em A Ideologia Alemã, Marx e Engels procuram demonstrar que a história deve começar pelos indivíduos concretos e pelas condições nas quais produzem sua existência.

A consciência não é apresentada como uma entidade independente das relações sociais.

Os seres humanos desenvolvem ideias dentro de condições históricas determinadas.

Essa formulação será posteriormente sintetizada no prefácio de 1859 à Contribuição à Crítica da Economia Política.

Marx escreve que não é a consciência dos homens que determina seu ser, mas seu ser social que determina sua consciência.

A afirmação estabelece a base de uma interpretação materialista da sociedade.`
          },
          {
            number: '1.2',
            title: 'As ideias dominantes',
            content: `Em outro trecho de A Ideologia Alemã, Marx e Engels relacionam o poder material ao poder intelectual.

A classe que controla os meios de produção material dispõe também de condições privilegiadas para influenciar os meios de produção intelectual.

O argumento é particularmente importante porque demonstra que Marx já reconhecia a importância política da produção das ideias.

A dimensão cultural não foi inventada por Gramsci.

O que Gramsci fez foi desenvolver essa questão de maneira muito mais sistemática.`
          },
          {
            number: '1.3',
            title: 'O problema da interpretação economicista',
            content: `Uma dificuldade surgiu quando parte da tradição marxista passou a interpretar a infraestrutura como causa praticamente automática das transformações políticas e culturais.

Nessa leitura, mudanças econômicas deveriam produzir necessariamente mudanças na consciência.

O problema é que a experiência histórica mostrou uma realidade mais complexa.

Uma crise econômica pode provocar radicalização revolucionária, mas também pode produzir nacionalismo, conservadorismo, autoritarismo ou desmobilização política.

A mesma situação material pode ser interpretada de maneiras diferentes por grupos sociais distintos.

Essa dificuldade abriu espaço para novas investigações.`
          }
        ]
      },
      {
        number: '2',
        title: 'A experiência histórica que desafiou o marxismo tradicional',
        content: `No início do século XX, a Europa industrializada não apresentou a transformação revolucionária prevista por determinadas interpretações do marxismo.

A Primeira Guerra Mundial, a Revolução Russa de 1917, a crise do liberalismo, o crescimento dos movimentos fascistas e a consolidação dos Estados nacionais modificaram profundamente o cenário político.

Em sociedades industrializadas como Alemanha e Itália, movimentos revolucionários socialistas não conseguiram conquistar o poder.

Na Alemanha, o movimento operário possuía organizações importantes, mas o país também se tornou um dos principais centros de desenvolvimento do fascismo.

Na Itália, o fascismo conseguiu consolidar uma ditadura.

Essas experiências estimularam a investigação de fatores que ultrapassavam a economia.

Era necessário compreender:

- nacionalismo;
- religião;
- autoridade;
- propaganda;
- educação;
- comunicação;
- identidade coletiva;
- comportamento de massas;
- instituições políticas;
- formação do consentimento.

A pergunta deixou de ser apenas como as relações econômicas produzem determinadas formas de consciência.

Passou a incluir como determinadas formas de consciência ajudam a reproduzir relações sociais e políticas.`
      },
      {
        number: '3',
        title: 'Antonio Gramsci: hegemonia e sociedade civil',
        content: `Antonio Gramsci é um dos autores mais importantes dessa transformação.

Seus Cadernos do Cárcere foram escritos entre 1929 e 1935, durante sua prisão pelo regime fascista italiano.

Gramsci procurou compreender por que as sociedades ocidentais apresentavam maior resistência à revolução socialista do que algumas interpretações marxistas tradicionais supunham.`,
        subsections: [
          {
            number: '3.1',
            title: 'A diferença entre dominação e direção',
            content: `Gramsci distinguiu duas dimensões do exercício do poder:

**Dominação:** capacidade de impor decisões por meio da coerção.

**Direção intelectual e moral:** capacidade de construir consentimento e apresentar determinada visão de mundo como legítima ou aceitável.

Uma classe dominante não se sustenta apenas porque possui força econômica, militar ou administrativa.

Também precisa estabelecer alianças, influenciar instituições e apresentar seus interesses como compatíveis com os interesses gerais da sociedade.

Essa capacidade constitui a hegemonia.`
          },
          {
            number: '3.2',
            title: 'Sociedade política e sociedade civil',
            content: `Gramsci desenvolveu uma análise complexa da relação entre Estado e sociedade civil.

A sociedade política está relacionada aos mecanismos de governo, administração e coerção.

A sociedade civil envolve instituições, organizações e espaços nos quais se desenvolvem disputas culturais e políticas.

Entre esses espaços podem estar:

- escolas;
- associações;
- sindicatos;
- igrejas;
- jornais;
- organizações culturais;
- universidades;
- partidos;
- instituições intelectuais.

Esses espaços participam da formação de valores e da organização da vida social.

Entretanto, não devem ser entendidos como instrumentos controlados automaticamente por uma única classe ou partido.

São também espaços de conflito, resistência e disputa.`
          },
          {
            number: '3.3',
            title: 'Guerra de posição',
            content: `Uma das contribuições mais importantes de Gramsci é o conceito de guerra de posição.

Ele utiliza uma metáfora militar para distinguir duas formas de disputa política.

**Guerra de movimento:** confronto direto e relativamente rápido contra o aparelho estatal.

**Guerra de posição:** disputa prolongada pela direção política e cultural da sociedade, envolvendo instituições, alianças e organizações da sociedade civil.

A ideia central é que, em sociedades ocidentais complexas, a conquista do poder estatal não poderia ser compreendida apenas como uma operação militar ou insurrecional.

Seria necessário construir capacidade de direção política e moral.`
          },
          {
            number: '3.4',
            title: 'Gramsci defendia simplesmente ocupar escolas e universidades?',
            content: `Essa interpretação aparece frequentemente em debates políticos contemporâneos, mas é uma simplificação.

Gramsci atribuía grande importância à educação, aos intelectuais e à cultura.

Entretanto, seu conceito de hegemonia envolve muito mais do que ocupar instituições.

Inclui:

- construção de alianças sociais;
- organização política;
- elaboração de uma visão de mundo;
- formação de intelectuais;
- direção moral;
- disputa de interesses;
- capacidade de representar projetos coletivos.

Portanto, não é rigoroso reduzir sua teoria a uma receita de controle institucional.`
          },
          {
            number: '3.5',
            title: 'A transformação epistemológica',
            content: `Gramsci ampliou a análise marxista porque passou a investigar como a sociedade produz consentimento.

A economia continuava sendo importante, mas não explicava sozinha a estabilidade política.

A hegemonia permitia compreender por que grupos sociais podiam aceitar instituições que não correspondiam diretamente aos seus interesses econômicos imediatos.

Esse desenvolvimento representa uma importante ampliação da teoria marxista.`
          }
        ]
      },
      {
        number: '4',
        title: 'A Escola de Frankfurt: cultura, psicologia e dominação',
        content: `A Escola de Frankfurt desenvolveu outra resposta aos problemas da sociedade industrial moderna.

O Instituto de Pesquisa Social, associado à Universidade de Frankfurt, tornou-se um importante centro de investigação interdisciplinar.

Seus pesquisadores utilizaram elementos de Marx, Hegel, Weber, Freud e outras tradições intelectuais.

Entre os principais nomes estavam:

- Max Horkheimer;
- Theodor Adorno;
- Herbert Marcuse;
- Erich Fromm;
- Walter Benjamin;
- Friedrich Pollock.`,
        subsections: [
          {
            number: '4.1',
            title: 'A crise da expectativa revolucionária',
            content: `A experiência do fascismo, a derrota de movimentos revolucionários e a integração de trabalhadores às sociedades capitalistas levaram esses autores a questionar explicações simplificadas da consciência de classe.

Por que pessoas submetidas a condições de desigualdade podiam apoiar movimentos autoritários?

Por que a propaganda podia mobilizar massas?

Por que o desenvolvimento tecnológico não produzia necessariamente emancipação?

Essas perguntas exigiam investigar a psicologia e a cultura.`
          },
          {
            number: '4.2',
            title: 'A indústria cultural',
            content: `Em Dialética do Esclarecimento, Horkheimer e Adorno desenvolveram a crítica da indústria cultural.

A expressão procura analisar a transformação de produtos culturais em mercadorias produzidas e distribuídas em larga escala.

Cinema, rádio, música e entretenimento passam a integrar estruturas industriais.

A cultura deixa de ser compreendida exclusivamente como produção artística individual e passa a ser analisada também como atividade econômica organizada.

Os autores argumentaram que a padronização cultural poderia reduzir a autonomia crítica dos indivíduos.

A indústria cultural não seria simplesmente um conjunto de produtos ruins.

Seria uma estrutura de produção e distribuição que influencia os hábitos, os desejos e as formas de percepção.`
          },
          {
            number: '4.3',
            title: 'Herbert Marcuse e o homem unidimensional',
            content: `Em O Homem Unidimensional, publicado em 1964, Marcuse desenvolveu uma crítica às sociedades industriais avançadas.

Sua tese era que a sociedade tecnológica poderia integrar os indivíduos por meio do consumo, da produção e de formas de satisfação administradas.

O conflito social não desapareceria, mas poderia ser enfraquecido por mecanismos de integração.

O indivíduo poderia experimentar a sociedade como um ambiente de liberdade e satisfação mesmo quando permanecesse submetido a estruturas de dominação.`
          },
          {
            number: '4.4',
            title: 'A incorporação da psicologia',
            content: `A Escola de Frankfurt também utilizou elementos da psicanálise freudiana.

A intenção era compreender como estruturas sociais influenciavam a formação da personalidade, da autoridade e das disposições políticas.

Essa abordagem permitia investigar fenômenos que não poderiam ser explicados exclusivamente pela posição econômica dos indivíduos.

A análise da sociedade passou a incluir processos psicológicos e culturais.`
          },
          {
            number: '4.5',
            title: 'A Escola de Frankfurt abandonou a economia?',
            content: `Não completamente.

A crítica da economia política permaneceu presente em diferentes autores e momentos da Escola.

O que ocorreu foi uma ampliação interdisciplinar da teoria crítica.

A economia passou a ser analisada em conjunto com cultura, psicologia, comunicação, racionalidade e instituições.

Essa distinção é importante para não confundir ampliação teórica com abandono completo do pensamento econômico.`
          }
        ]
      },
      {
        number: '5',
        title: 'Leszek Kołakowski: a crítica ao destino histórico do marxismo',
        content: `Leszek Kołakowski ocupa posição diferente de Gramsci e da Escola de Frankfurt.

Ele foi inicialmente um intelectual marxista polonês, mas progressivamente se tornou um crítico do marxismo oficial e do comunismo autoritário.

Sua trajetória é especialmente relevante porque conheceu o sistema comunista por dentro.`,
        subsections: [
          {
            number: '5.1',
            title: 'Da adesão à crítica',
            content: `Kołakowski participou inicialmente da vida intelectual do marxismo polonês.

Com o tempo, passou a criticar o dogmatismo, o autoritarismo e as pretensões de verdade absoluta do sistema ideológico oficial.

Foi afastado do Partido Operário Unificado Polonês em 1966 e posteriormente deixou a Polônia.

Sua experiência permitiu que analisasse não apenas os textos de Marx, mas também a evolução política das organizações que reivindicavam seu pensamento.`
          },
          {
            number: '5.2',
            title: 'Main Currents of Marxism',
            content: `Sua obra mais conhecida sobre o tema é Main Currents of Marxism: Its Rise, Growth and Dissolution, publicada originalmente em três volumes entre 1976 e 1978.

O trabalho reconstrói a formação do marxismo, suas origens filosóficas, suas diferentes correntes e sua evolução política.

Kołakowski não trata o marxismo como uma doutrina perfeitamente uniforme.

Examina suas tensões, contradições, transformações e consequências históricas.

Sua crítica é especialmente forte em relação à associação entre a pretensão de possuir uma interpretação científica definitiva da história e a legitimação de sistemas políticos autoritários.`
          },
          {
            number: '5.3',
            title: 'O problema do marxismo como projeto de poder',
            content: `Uma questão fundamental em Kołakowski é a transformação de uma teoria crítica em uma doutrina oficial de Estado.

Quando determinada interpretação do marxismo passa a ser considerada verdade histórica incontestável, a divergência pode ser classificada como erro ideológico ou oposição política.

O pensamento crítico corre o risco de transformar-se em instrumento de legitimação do poder.

Esse problema não é apenas econômico.

É também epistemológico e político.

Envolve a relação entre conhecimento, liberdade, verdade e autoridade.`
          },
          {
            number: '5.4',
            title: 'Kołakowski e a crítica cultural',
            content: `É possível investigar como o marxismo continuou influenciando universidades, filosofia, sociologia, história e estudos culturais mesmo depois da crise dos regimes comunistas europeus.

Entretanto, é importante não atribuir a Kołakowski uma frase que não foi verificada.

Ele não deve ser apresentado como autor de uma suposta afirmação de que o marxismo deixou de ser teoria econômica e se tornou exclusivamente uma crítica cultural.

Sua obra oferece uma crítica histórica e filosófica muito mais ampla.

Também é importante distinguir três fenômenos:

1. crise dos sistemas de planejamento central;
2. sobrevivência intelectual do marxismo;
3. desenvolvimento de correntes acadêmicas de crítica cultural.

Eles estão relacionados historicamente, mas não são acontecimentos idênticos.`
          }
        ]
      },
      {
        number: '6',
        title: 'A linguagem como instrumento de influência social',
        content: `Chegamos a uma das questões mais importantes da investigação.

Se as instituições culturais participam da formação da consciência, qual é o papel da linguagem?

A linguagem não serve apenas para transmitir informações.

Ela também organiza categorias, estabelece distinções, apresenta interpretações e influencia a maneira como acontecimentos são compreendidos.

A escolha de palavras pode modificar a percepção de uma situação.

Compare:

- imposto versus contribuição;
- manifestação versus distúrbio;
- reforma versus retirada de direitos;
- liberdade econômica versus exploração;
- segurança pública versus repressão;
- resistência versus radicalismo.

Cada expressão pode destacar aspectos diferentes de uma mesma situação.

Isso não significa que todas as palavras tenham o mesmo efeito em todos os indivíduos.

O significado depende do contexto, das experiências, dos valores e das informações disponíveis.`,
        subsections: [
          {
            number: '6.1',
            title: 'A hipótese de Sapir-Whorf',
            content: `A hipótese da relatividade linguística investiga a relação entre língua e pensamento.

Em sua versão mais forte, sugeriria que a língua determina a maneira como as pessoas pensam.

Essa versão determinista não possui sustentação científica suficiente.

Entretanto, pesquisas contemporâneas demonstram que a linguagem pode influenciar a atenção, a categorização e determinados processos cognitivos.

A conclusão mais equilibrada é que a língua pode influenciar a maneira como organizamos determinadas experiências, sem determinar integralmente nossa capacidade de pensar.`
          },
          {
            number: '6.2',
            title: 'Enquadramento comunicacional',
            content: `O conceito de framing, ou enquadramento, é especialmente importante.

Um enquadramento destaca determinados aspectos de um acontecimento e deixa outros em segundo plano.

Imagine duas notícias sobre a mesma política pública.

A primeira enfatiza o custo tributário.

A segunda enfatiza os benefícios sociais.

As duas podem descrever o mesmo programa, mas conduzem a interpretações diferentes.

O enquadramento não precisa envolver mentira.

Pode ocorrer simplesmente pela seleção dos aspectos destacados.`
          },
          {
            number: '6.3',
            title: 'Estudos científicos sobre framing',
            content: `A pesquisa de Dennis Chong e James Druckman, publicada em 2007 na Annual Review of Political Science, revisou a teoria do enquadramento e os mecanismos pelos quais a apresentação das informações pode influenciar a opinião pública.

Em 2022, Eran Amsalem e Alon Zoizner publicaram uma meta-análise de 138 experimentos sobre efeitos de enquadramento na política.

Os autores identificaram efeitos de tamanho médio sobre atitudes e emoções políticas.

Entretanto, os efeitos sobre o comportamento foram negligenciáveis na análise agregada.

Essa distinção é fundamental.

A linguagem pode influenciar opiniões, emoções e julgamentos, mas não existe comprovação de que controlar palavras seja suficiente para controlar as ações de uma população.`
          },
          {
            number: '6.4',
            title: 'Repetição, propaganda e persuasão',
            content: `A repetição de mensagens pode aumentar sua familiaridade e influenciar a percepção de credibilidade.

A propaganda política utiliza diferentes mecanismos:

- repetição;
- símbolos;
- identificação coletiva;
- simplificação;
- apelo emocional;
- seleção de informações;
- construção de inimigos;
- enquadramento moral.

Entretanto, os efeitos dependem da credibilidade da fonte, da exposição, do contexto e das predisposições individuais.

Os indivíduos também podem resistir, reinterpretar ou rejeitar mensagens.`
          },
          {
            number: '6.5',
            title: 'O poder da nomeação',
            content: `A linguagem pode transformar categorias sociais.

Quando uma instituição define determinada conduta como crime, direito, ameaça, privilégio ou dever, ela participa da construção de interpretações socialmente relevantes.

A nomeação pode influenciar:

- percepção de legitimidade;
- identificação de grupos;
- julgamentos morais;
- expectativas sociais;
- decisões políticas.

Mas a linguagem não cria sozinha a realidade material.

Uma palavra não elimina uma crise econômica, não produz alimentos e não modifica automaticamente as relações de propriedade.

O poder simbólico opera em interação com instituições, recursos e relações sociais.`
          }
        ]
      },
      {
        number: '7',
        title: 'Olavo de Carvalho e a interpretação da guerra cultural no Brasil',
        content: `Olavo de Carvalho foi um dos principais divulgadores brasileiros de uma interpretação segundo a qual a esquerda teria deslocado sua estratégia para a disputa cultural e intelectual.

Sua leitura enfatizou Gramsci, a Escola de Frankfurt e a influência de correntes marxistas nas universidades, na imprensa e na produção cultural.

Essa interpretação teve influência importante na formação de setores da direita brasileira contemporânea.

Entretanto, é necessário separar três dimensões:

**Primeira:** a existência de teorias acadêmicas sobre hegemonia cultural, ideologia, comunicação e disputa simbólica.

**Segunda:** a existência de movimentos políticos que procuram influenciar instituições educacionais, culturais e comunicacionais.

**Terceira:** a afirmação de que existe uma estratégia centralizada, contínua e coordenada de conquista de todas essas instituições por uma organização marxista.

As duas primeiras afirmações podem ser investigadas empiricamente.

A terceira exige provas específicas e não pode ser presumida a partir da existência das teorias de Gramsci ou Frankfurt.

A expressão "marxismo cultural" é frequentemente utilizada em debates políticos contemporâneos, mas não representa uma categoria acadêmica consensual que descreva uma organização centralizada de transformação cultural.`
      },
      {
        number: '8',
        title: 'A virada epistemológica: o que realmente mudou?',
        content: `A transformação pode ser organizada em quatro momentos.

### Primeiro momento — Marx e Engels
A investigação começa pelas condições materiais de existência.
A estrutura econômica ocupa posição fundamental na explicação das instituições e das formas de consciência.

### Segundo momento — Gramsci
A investigação se amplia para compreender como a direção intelectual e moral contribui para a estabilidade da sociedade.
O consentimento passa a ser uma dimensão central da reprodução do poder.

### Terceiro momento — Escola de Frankfurt
A análise incorpora psicologia, comunicação, indústria cultural e racionalidade instrumental.
A dominação passa a ser estudada também por meio da formação de desejos, hábitos e formas de percepção.

### Quarto momento — Crítica de Kołakowski
O próprio desenvolvimento do marxismo torna-se objeto de investigação crítica.
A questão deixa de ser apenas como o capitalismo reproduz suas relações sociais e passa a incluir como uma teoria revolucionária pode transformar-se em doutrina oficial e instrumento de poder.

### Esquema da transformação

Marx e Engels
**Produção material, classes e ideologia**

↓

Gramsci
**Hegemonia, sociedade civil e consentimento**

↓

Escola de Frankfurt
**Cultura de massas, psicologia e comunicação**

↓

Kołakowski
**Crítica filosófica e histórica do marxismo**

Essa sequência representa uma linha de desenvolvimento intelectual, não uma sucessão obrigatória ou uma evolução homogênea.

Os autores possuem diferenças importantes e não formam uma única escola teórica.`
      },
      {
        number: '9',
        title: 'Conclusão — Da produção material à produção de sentidos',
        content: `A história do marxismo demonstra que uma teoria inicialmente concentrada na crítica da economia política acabou influenciando investigações muito mais amplas.

A produção material permaneceu importante, mas tornou-se necessário estudar como as instituições culturais, os meios de comunicação, a educação e a linguagem participam da organização da sociedade.

Gramsci demonstrou a importância da hegemonia.

A Escola de Frankfurt investigou a cultura de massas e os mecanismos psicológicos e sociais da dominação.

Kołakowski analisou criticamente a transformação histórica do marxismo e suas relações com o autoritarismo político.

A pesquisa contemporânea sobre linguagem e comunicação confirma que o enquadramento das informações pode influenciar julgamentos e atitudes.

Entretanto, a influência não equivale a controle absoluto.

A conclusão mais consistente é que **o poder social não se manifesta apenas no controle dos recursos econômicos ou das instituições políticas. Também envolve a capacidade de influenciar as categorias, os valores e as interpretações por meio das quais os indivíduos compreendem a realidade.**

A linguagem é uma dimensão importante desse processo, mas atua em conjunto com condições materiais, instituições, experiências e relações de poder. As seções 11 a 18 desta ampliação mostram que essa virada não apaga o Marx dos Grundrisse, do colonialismo, das mulheres e da reprodução social, da ecologia, da Segunda Internacional e dos marxismos posteriores: ela só se entende voltando a esse conjunto, com citações encaixadas e debate historiográfico.`
      }
    ,
      {
        number: '10',
        title: 'Estudos científicos especialmente relevantes para a investigação sobre linguagem',
        content: `1. John A. Lucy — relatividade linguística (2016)

Examina a relação entre linguagem e pensamento e apresenta uma avaliação crítica das pesquisas contemporâneas. A conclusão é que a linguagem influencia determinados processos cognitivos, e parte do pensamento.

2. Dennis Chong e James Druckman — teoria do enquadramento (2007)

Analisa como a maneira de apresentar informações pode influenciar a opinião pública.

3. Eran Amsalem e Alon Zoizner — meta-análise de efeitos de enquadramento (2022)

É especialmente importante porque reúne 138 experimentos. Encontrou efeitos médios sobre atitudes e emoções políticas, mas efeitos negligenciáveis sobre comportamento na análise agregada.

4. Phillip Wolff e Kevin Holmes — relatividade linguística (2011)`
      }
      ,{
        number: '11',
        title: "Os Grundrisse e o método: como Marx investigava antes de expor",
        content: `Os *Grundrisse der Kritik der politischen Ökonomie* são os cadernos manuscritos redigidos por Marx, sobretudo no inverno de 1857–1858, como preparação para a *Contribuição à crítica da economia política* (1859) e, mais tarde, para *O capital* (1867). Não foram escritos para publicação: são notas de autoesclarecimento, com repetições, desvios e formulações provisórias. Publicados em alemão de forma limitada em 1939–1941 e de modo mais efetivo em 1953, só se tornaram amplamente conhecidos fora do círculo de especialistas nas décadas seguintes, em traduções como a inglesa de Martin Nicolaus (MARX, 2011; MUSTO, 2008). Essa história editorial importa para a epistemologia do marxismo: durante boa parte do século XX, partidos e manuais trabalharam com um Marx recortado, sem acesso fácil a textos em que o próprio método aparece em formação.

A introdução dos *Grundrisse* contém a exposição mais explícita de Marx sobre método. Contra uma economia política que começaria por categorias aparentemente simples e eternas — população, indivíduo produtor isolado, trabalho em geral —, Marx sustenta que categorias são históricas: o “trabalho” como abstração geral só se torna praticamente verdadeiro numa sociedade em que os indivíduos podem passar de um ramo a outro, isto é, no capitalismo desenvolvido. O método correto não seria, portanto, subir do concreto caótico ao abstrato e parar aí, nem deduzir o real de conceitos, mas partir de determinações abstratas simples e reconstruir, por aproximações sucessivas, o concreto como “síntese de muitas determinações”. É a distinção, retomada por leitores como Roman Rosdolsky (2001), entre método de investigação — apropriar-se da matéria em detalhe, analisar suas formas de desenvolvimento — e método de exposição, que apresenta o resultado como se as categorias se desdobrassem umas das outras.

Três consequências decorrem daí para esta aba. Primeira: “produção”, “distribuição”, “troca” e “consumo” não são esferas separadas ligadas externamente; formam momentos de uma totalidade, em que a produção predomina sem anular a autonomia relativa dos demais. Segunda: a abstração não é um defeito a eliminar, mas um instrumento que deve ser controlado historicamente; uma categoria válida para o capitalismo não pode ser projetada, sem exame, sobre sociedades antigas ou futuras. Terceira: o fetichismo e a alienação não desaparecem no Marx “maduro”; reaparecem transformados na análise do dinheiro, do capital como relação social e do chamado “fragmento sobre as máquinas”, em que Marx especula que, com a automação e o conhecimento social geral — o *general intellect* — incorporados ao sistema produtivo, a medida do valor pelo tempo de trabalho direto entraria em tensão com a própria produção de riqueza (MARX, 2011).

O debate permanece aberto. Leituras influenciadas por Louis Althusser (1979) tenderam a marcar uma ruptura entre o jovem Marx humanista e o Marx científico de *O capital*; leitores dos *Grundrisse*, ao contrário, sublinham continuidades de vocabulário e de problema entre 1844 e 1857–1858. O consenso filológico atual é mais modesto: há deslocamentos reais de objeto e de rigor, mas não dois autores incomunicáveis; e os manuscritos, justamente por serem rascunhos, não podem ser tratados como um sistema acabado que corrigiria *O capital* por fora. Para o leitor desta aba, a lição é direta: quando Gramsci ou a Escola de Frankfurt ampliam o objeto para cultura e consentimento, eles não estão necessariamente traindo um método econômico fechado; estão disputando, dentro de um método que já pensava totalidade e mediações, quais determinações merecem ser reconstruídas primeiro.`
      }
      ,{
        number: '12',
        title: "Acumulação primitiva, colonialismo e um Marx global: Índia, Irlanda, Rússia",
        content: `A chamada acumulação primitiva, tratada na parte final do Livro I de *O capital*, é a resposta de Marx a uma pergunta de origem: se o capitalismo pressupõe, de um lado, proprietários de meios de produção e, de outro, trabalhadores “livres” que só têm sua força de trabalho para vender, como essa separação foi produzida? Contra a fábula de uma poupança originária dos diligentes, Marx descreve expropriação de camponeses, cercamentos, legislação sanguinária contra vagabundos, dívida pública, protecionismo, escravidão colonial e saque das Américas, da África e da Ásia como alavancas históricas da acumulação (MARX, 2013). O ponto epistemológico é decisivo: a violência não é um acidente externo ao mercado; ela constitui as condições para que o mercado de trabalho exista. Leituras posteriores, como as de David Harvey (2004), retomaram o tema sob a fórmula da “acumulação por espoliação”, para pensar privatizações e expropriações contemporâneas; críticos observam, porém, que estender o conceito a todo processo de privatização pode diluir sua especificidade histórica (WOOD, 2001).

Esse Marx não é apenas o teórico da fábrica inglesa. Nos artigos sobre a Índia publicados no *New York Daily Tribune* em 1853, Marx condenou a destruição britânica das comunidades aldeãs e da indústria têxtil indiana e, ao mesmo tempo, escreveu páginas hoje muito criticadas em que apresentava o colonialismo como agente involuntário de modernização. A crítica pós-colonial, associada a Edward Said (2007), leu aí um eurocentrismo estrutural; historiadores como Kevin Anderson (2010) e Lucia Pradella (2015) responderam com o arquivo completo: nos cadernos de leitura e nos textos tardios, Marx estudou sociedades não europeias, apoiou revoltas anticoloniais e revisou juízos anteriores. O estado do debate não autoriza nem a absolvição nem a condenação simples: autoriza distinguir o Marx jornalista de 1853, que ainda operava com esquemas etapistas, do Marx que, nas décadas de 1860 e 1870, passou a tratar o colonialismo também como obstáculo e a questão nacional como problema próprio.

A Irlanda é o caso mais nítido dessa revisão. Marx e Engels acompanharam a dominação britânica, a fome dos anos 1840 e a emigração em massa, e Marx passou a defender que a emancipação irlandesa era condição para a emancipação dos trabalhadores ingleses, divididos pelo preconceito nacional e pela concorrência no mercado de trabalho (ANDERSON, 2010). A Polônia, a escravidão nos Estados Unidos — cuja abolição Marx apoiou publicamente durante a Guerra Civil — e a Comuna de Paris completam um mapa em que classe, nação e raça aparecem articuladas, ainda que sem uma teoria acabada dessa articulação.

É na Rússia que a revisão se torna documento. Vera Zasulich escreveu a Marx em 16 de fevereiro de 1881 perguntando se a comuna rural russa (*obshchina*) estava condenada a dissolver-se no capitalismo ou se poderia ser base de um desenvolvimento socialista. Marx redigiu vários rascunhos de resposta e enviou uma carta breve, datada de 8 de março de 1881, na qual afirmou que a “fatalidade histórica” da expropriação dos produtores, tal como analisada em *O capital*, estava expressamente limitada aos países da Europa ocidental; que a análise do livro não fornecia, por si, argumentos a favor ou contra a vitalidade da comuna; e que sua pesquisa sobre fontes originais o convencera de que a comuna poderia ser o ponto de apoio da regeneração social russa, desde que fossem eliminadas as influências destrutivas que a assaltavam (MARX, 1975). Os rascunhos, mais longos, acrescentam a condição do contato com um Ocidente revolucionário e com as conquistas técnicas do capitalismo.

A carta não transforma Marx num narodnik nem apaga o etapismo de outros textos; ela mostra um autor corrigindo a universalização da própria teoria quando confrontado com um caso que ela não previa. Para esta aba, é um antídoto contra duas simplificações simétricas: a de que o marxismo seria, por essência, uma filosofia da história de via única, e a de que qualquer desvio posterior seria simples traição. O problema da universalidade — o que vale para a Inglaterra clássica vale para onde, sob quais condições? — já estava posto dentro da obra.`
      }
      ,{
        number: '13',
        title: "Mulheres, família e reprodução social: das autoras do século XIX à teoria contemporânea",
        content: `A história intelectual do marxismo foi frequentemente contada sem as mulheres que a produziram. Jenny von Westphalen Marx não foi apenas esposa de Marx: copiou manuscritos de caligrafia difícil, manteve correspondência política, escreveu resenhas teatrais e sustentou, com trabalho doméstico e de cuidado em condições de pobreza e exílio, a possibilidade material da obra — fato documentado por biógrafas como Mary Gabriel (2011), sem que isso a converta, retroativamente, em coautora de *O capital*. Sua filha Eleanor Marx, ao contrário, foi autora pública: tradutora, organizadora sindical, jornalista e coautora, com Edward Aveling, de *The Woman Question* (1886), texto que ligava a opressão das mulheres à propriedade privada e à dependência econômica, ainda que dentro dos limites teóricos da época (MARX; AVELING, 1886; HOLMES, 2014).

No plano teórico, o ponto de partida clássico é *A origem da família, da propriedade privada e do Estado* (1884), de Friedrich Engels, apoiado nos cadernos etnográficos de Marx e na obra de Lewis Morgan: a subordinação das mulheres não seria natural nem eterna, mas histórica, ligada à formação da família monogâmica e à transmissão da herança (ENGELS, 1884). A tese teve força emancipadora — o que foi historicamente produzido pode ser historicamente transformado — e limites hoje reconhecidos: cronologia evolucionista frágil, generalizações a partir de fontes secundárias e subestimação do patriarcado anterior ao capitalismo. August Bebel, em *A mulher no passado, no presente e no futuro* (1879), obra depois conhecida como *A mulher e o socialismo*, e Clara Zetkin, organizadora das mulheres socialistas alemãs e editora do jornal *Die Gleichheit*, levaram a questão para dentro dos partidos, contra a ideia de que a emancipação feminina viria automaticamente com a abolição da propriedade privada (ZETKIN, 1984).

Alexandra Kollontai deu o passo seguinte depois de 1917. Em textos como “O comunismo e a família” (1920), ela argumentou que o capitalismo já dissolvia a família patriarcal ao empurrar as mulheres para o trabalho assalariado, mas sem libertá-las: somava à jornada na fábrica a jornada doméstica. A resposta não seria restaurar a família antiga, e sim socializar tarefas — cantinas, lavanderias, creches — e fundar relações entre os sexos em igualdade e camaradagem (KOLLONTAI, 1977). A experiência soviética inicial, com divórcio facilitado, descriminalização do aborto em 1920 e debates sobre sexualidade, foi depois revertida em parte significativa a partir dos anos 1930; registrar as duas coisas — a abertura e o recuo — é condição para não transformar Kollontai nem em heroína sem contexto nem em nota de rodapé.

A teoria da reprodução social, formulada a partir dos anos 1970 e 1980, recolocou o problema em termos analíticos. Lise Vogel (1983) criticou tanto o marxismo que tratava a opressão das mulheres como resíduo ideológico quanto o feminismo que a explicava por um patriarcado trans-histórico, e propôs pensar a reprodução da força de trabalho — gestação, criação de filhos, manutenção cotidiana dos trabalhadores — como processo material indispensável ao capital, embora organizado em grande parte fora do mercado. Silvia Federici (2017), em *Calibã e a bruxa*, releu a acumulação primitiva a partir do corpo das mulheres: caça às bruxas, controle da reprodução e desvalorização do trabalho doméstico teriam sido condições da transição ao capitalismo, tese influente e debatida quanto às suas generalizações históricas. Nancy Fraser (2013; FRASER; JAEGGI, 2018) descreveu o capitalismo como ordem institucional que depende de esferas não mercantilizadas de cuidado ao mesmo tempo em que tende a desestabilizá-las — uma “crise do cuidado”. Tithi Bhattacharya (2017), organizadora do volume que consolidou o campo, e o manifesto de Cinzia Arruzza, Bhattacharya e Fraser (2019) defenderam que greves e lutas de reprodução — de professoras, enfermeiras, trabalhadoras domésticas — são lutas de classe, não seu complemento.

Esse campo dialoga, nem sempre pacificamente, com o feminismo negro e com a interseccionalidade: Angela Davis (2016) mostrou como raça, classe e gênero se entrelaçam desde a escravidão; Kimberlé Crenshaw (1989) cunhou o termo para criticar enquadramentos jurídicos que tratavam raça e sexo separadamente; Patricia Hill Collins (2019) sistematizou um pensamento feminista negro como teoria social. O consenso mínimo entre essas autoras é que “classe” sem gênero e raça é uma abstração pobre; o debate continua sobre se a reprodução social é a categoria unificadora adequada ou uma entre várias. Para esta aba, o ganho epistemológico é claro: quem reproduz a vida e a força de trabalho deixa de ser cenário e passa a ser objeto de teoria — ampliação comparável, em importância, à que Gramsci operou para a cultura.`
      }
      ,{
        number: '14',
        title: "Ecologia e metabolismo: Marx, a natureza e a fratura metabólica",
        content: `Durante décadas, predominou a imagem de um Marx prometeico, celebrante do domínio industrial sobre a natureza, e de um marxismo oficial que, em nome das forças produtivas, legitimou devastação ambiental. A pesquisa filológica e histórica das últimas décadas complicou essa imagem sem apagá-la. John Bellamy Foster (2005) reconstruiu, a partir dos cadernos de Marx e de sua leitura do químico Justus von Liebig, o conceito de metabolismo (*Stoffwechsel*): os seres humanos produzem sua vida por meio de um intercâmbio material com a natureza, mediado pelo trabalho. No capitalismo, a separação entre cidade e campo, a exportação de alimentos e matérias-primas e a não devolução dos nutrientes ao solo produziriam uma “fratura metabólica” — Marx falava de roubo da fertilidade da terra e, ao mesmo tempo, do trabalhador. A agricultura capitalista apareceria, assim, como progresso técnico e regressão ecológica simultâneos.

Kohei Saito (2017), trabalhando com os cadernos de ciências naturais do Marx tardio — geologia, química agrícola, clima —, argumentou que a ecologia não é um acréscimo tardio, mas parte da crítica da economia política: o capital trata a natureza como fonte gratuita de matérias e sumidouro gratuito de resíduos, e essa gratuidade é uma forma de irracionalidade sistêmica. Paul Burkett (1999) já sustentara que valor e natureza não são mundos separados em Marx. Jason Moore (2015) e Andreas Malm (2016) deslocaram o debate: Moore propôs “Capitaloceno” contra um Antropoceno genérico que culparia a humanidade em bloco; Malm, em *Fossil Capital*, mostrou historicamente como o carvão venceu a energia hidráulica não por superioridade técnica abstrata, mas por razões de controle sobre o trabalho e de localização fabril.

As objeções devem ser registradas. Críticos observam que Marx não formulou uma teoria ecológica acabada, que suas referências são fragmentárias e que transformá-lo em precursor direto do ecologismo contemporâneo pode ser anacronismo; outros lembram que regimes que se reivindicavam marxistas cometeram desastres ambientais de grande escala, do mar de Aral à poluição industrial soviética, o que nenhuma filologia apaga. A posição mais defensável é intermediária: há em Marx categorias — metabolismo, fratura, apropriação gratuita da natureza — que a crise climática tornou novamente legíveis, e há uma história política posterior que frequentemente as ignorou. Epistemologicamente, o episódio repete o padrão desta aba: um objeto antes tratado como exterior (a natureza como palco) revela-se interno à reprodução do capital.

Um exemplo concreto ajuda a fixar o conceito. No século XIX, o esgotamento dos solos europeus levou à importação em larga escala de guano do Peru e de ossos para fertilizantes: a fertilidade arrancada de ecossistemas distantes era transferida para os campos ingleses e alemães, enquanto os dejetos urbanos, em vez de retornarem à terra, poluíam rios como o Tâmisa. Marx leu Liebig sobre esse ciclo interrompido e incorporou o problema ao Livro I e aos manuscritos do Livro III de *O capital* (FOSTER, 2005; SAITO, 2017). Transportado para o presente, o esquema não prova sozinho nenhuma política climática específica — há marxistas ecológicos partidários de crescimento planejado e outros, como o Saito tardio, próximos do decrescimento —, mas oferece uma pergunta verificável: quais custos materiais uma contabilidade centrada no valor tende a tratar como gratuitos, e quem os paga?`
      }
      ,{
        number: '15',
        title: "A Segunda Internacional: Bernstein, Kautsky, Rosa Luxemburgo e Lênin",
        content: `Entre a morte de Marx, em 1883, e a Primeira Guerra Mundial, o marxismo tornou-se doutrina de partidos de massa, sobretudo na Alemanha. Essa institucionalização produziu, ao mesmo tempo, ortodoxia e dissidência. Eduard Bernstein, em artigos de 1896–1898 reunidos em *As premissas do socialismo* (1899), sustentou que o capitalismo não caminhava para o colapso previsto, que as crises se atenuavam, que as classes médias não desapareciam e que a democracia parlamentar e os sindicatos permitiam uma transição gradual: o movimento seria tudo, o objetivo final, nada. Karl Kautsky, guardião da ortodoxia do Partido Social-Democrata Alemão, respondeu defendendo o programa revolucionário, mas sua prática política era parlamentar e cautelosa — tensão que Eric Hobsbawm (1995) e Perry Anderson, já citado nas referências desta aba, analisaram como característica da época (BERNSTEIN, 1899; KAUTSKY, 1899).

Rosa Luxemburgo interveio nos dois flancos. Em *Reforma ou revolução?*, argumentou que reformas dentro do capitalismo não conduzem, por acumulação, ao socialismo, porque não alteram a relação de propriedade que define o sistema; sem negar o valor das lutas cotidianas, ela as subordinava a um horizonte de ruptura. Em *A acumulação do capital* (1913), tentou demonstrar que a reprodução ampliada capitalista depende de mercados e territórios não capitalistas, o que ligaria acumulação, colonialismo e militarismo numa mesma lógica (LUXEMBURGO, 1985). A demonstração econômica foi contestada já por contemporâneos — Otto Bauer e Nikolai Bukharin entre eles — e a maioria dos economistas marxistas posteriores não aceitou sua tese da impossibilidade interna de realização do mais-valor; mas sua intuição política, a de que o imperialismo não é desvio e sim forma de existência do capital, permaneceu influente, inclusive sobre leituras contemporâneas da expansão por espoliação.

Vladimir Lênin deslocou o eixo para a organização e para o imperialismo. Em *Que fazer?* (1902), defendeu um partido de revolucionários profissionais capaz de introduzir consciência política “de fora” da luta econômica espontânea — tese que Luxemburgo criticou por seu centralismo. Em *Imperialismo, estágio superior do capitalismo* (1916), descreveu monopólios, capital financeiro, exportação de capitais e partilha do mundo entre potências como fase nova, da qual a guerra seria consequência (LÊNIN, 2012). A historiografia debate quanto Lênin devia a Rudolf Hilferding e a John Hobson, e quanto sua teoria explica guerras posteriores; o fato político incontornável é que, em 1914, os partidos da Segunda Internacional votaram créditos de guerra e a Internacional ruiu, abrindo caminho para a cisão entre social-democracia e comunismo que marcaria o século.

Para a virada epistemológica, a lição é que o “economicismo” não foi um erro de leitura individual: foi também produto de organizações que precisavam de certezas mobilizadoras — colapso inevitável, história garantida. Bernstein, Luxemburgo e Lênin, cada um a seu modo, perceberam que a realidade não obedecia ao esquema; divergiram sobre o que fazer com essa percepção.

A Internacional também foi um laboratório de temas que esta aba já encontrou por outras vias. Rudolf Hilferding, em *O capital financeiro* (1910), descreveu a fusão entre bancos e indústria que Lênin retomaria; os austromarxistas Otto Bauer e Max Adler tentaram pensar nação e cultura dentro do marxismo, antecipando problemas gramscianos; e o debate sobre a greve geral de massas — defendida por Luxemburgo a partir da experiência russa de 1905, temida pelas direções sindicais alemãs — colocou em pauta se a consciência política nasce da ação coletiva ou deve ser trazida por uma vanguarda. Nenhuma dessas disputas era apenas acadêmica: cada posição teórica correspondia a uma aposta sobre onde estava, afinal, o sujeito da transformação.`
      }
      ,{
        number: '16',
        title: "Althusser, marxismo analítico, sistema-mundo e o retorno pós-2008",
        content: `Depois da Segunda Guerra, o marxismo ocidental — na expressão de Anderson já referida — deslocou-se dos partidos para as universidades, e cada deslocamento produziu uma epistemologia. Louis Althusser propôs reler *O capital* contra o humanismo e o historicismo: a história seria um processo sem sujeito, as formações sociais uma totalidade estruturada com dominância, e a ideologia não um véu de ideias falsas, mas uma prática material incorporada em “aparelhos ideológicos de Estado” — escola, família, igreja, mídia — que interpelam os indivíduos como sujeitos (ALTHUSSER, 1979; 1985). A influência sobre teoria literária, educação e estudos culturais foi enorme; as críticas também: estruturalismo rígido, subestimação da agência e da luta de classes como motor, e uma autocrítica tardia do próprio autor. Étienne Balibar (1995) oferece uma porta de entrada sóbria a esse Marx francês e a seus impasses.

Nos países de língua inglesa, o marxismo analítico dos anos 1970 e 1980 fez o movimento inverso: submeteu as teses marxistas aos critérios da filosofia analítica e da teoria da escolha racional. G. A. Cohen (1978) reconstruiu o materialismo histórico como explicação funcional das relações de produção pelo nível das forças produtivas; John Roemer (1982) modelou exploração sem recorrer necessariamente à teoria do valor-trabalho; Jon Elster (1985) examinou Marx com instrumentos de microfundamentos e criticou explicações teleológicas. O ganho foi clareza conceitual; o custo, segundo críticos, foi perder história, totalidade e dialética — justamente o que os *Grundrisse* recolocavam. O debate Cohen–Elster sobre se o marxismo precisa de uma filosofia da história continua sendo uma boa régua para medir o que cada leitura preserva e o que sacrifica.

Immanuel Wallerstein (1974) e Giovanni Arrighi (1996) mudaram a escala: em vez de sociedades nacionais que atravessariam etapas, um sistema-mundo capitalista, nascido no século XVI, organizado em centro, semiperiferia e periferia, com ciclos de hegemonia — Holanda, Inglaterra, Estados Unidos — e crises recorrentes. A teoria incorporou colonialismo e escravidão ao núcleo do capitalismo, dialogando com a seção 12 desta ampliação, mas foi criticada por funcionalismo e por subestimar lutas internas às formações nacionais. Ernesto Laclau e Chantal Mouffe (2015), por outra via, radicalizaram Gramsci: hegemonia como articulação discursiva de demandas, sem sujeito privilegiado garantido — posição que outros marxistas consideram abandono da primazia da classe. Registrar o dissenso é mais útil do que decretar um vencedor.

A crise financeira de 2008 produziu um retorno público a Marx: vendas de *O capital*, cursos, edições e uma literatura que vai da economia da crise — Robert Brenner (2006), Gérard Duménil e Dominique Lévy (2011), David Harvey (2011) — ao debate sobre desigualdade reaberto por Thomas Piketty (2014), que não é marxista, mas recolocou capital e herança no centro da conversa. Também cresceu o interesse editorial pelos cadernos e pela edição histórico-crítica das obras de Marx e Engels, que vem publicando manuscritos antes inacessíveis e obrigando a revisar citações herdadas. Esse retorno não significa consenso nem restauração de uma ortodoxia: significa que perguntas sobre crise, dívida, moradia, clima e cuidado voltaram a encontrar em Marx um interlocutor — e que suas respostas continuam disputadas, inclusive por quem o lê com simpatia.`
      }
      ,{
        number: '17',
        title: "Como ler esta aba sem triplicação: funções distintas e uma nota sobre citações",
        content: `Quem percorre o capítulo 5 encontra três abas que tratam, em parte, do mesmo arco — Gramsci, Escola de Frankfurt e Kołakowski. Sem um mapa, o leitor pode supor repetição; com o mapa, percebe funções distintas, e nenhuma delas precisa ser excluída para que as outras existam.

A aba **Ensaio Acadêmico**, atualmente oculta mas preservada, é o lugar do texto longo e argumentativo: ela sustenta uma tese, desenvolve-a com aparato e assume um ponto de vista de autor. Estar oculta é uma decisão de apresentação, não de eliminação: o material continua existindo para poder voltar, e seu conteúdo não deve ser resumido nas outras abas como se as substituísse. A aba **Investigação** cumpre função de exame: levanta hipóteses, confronta versões, testa afirmações correntes — por exemplo, sobre linguagem, enquadramento e guerra cultural — contra estudos e fontes, e registra o que se sustenta, o que é exagero e o que não foi verificado. Esta aba, **A Virada Epistemológica**, cumpre função de reconstrução histórica e conceitual: mostra como o objeto do marxismo se ampliou — da produção material ao consentimento, à cultura, à linguagem — e, com as seções 11 a 16, também ao método, ao colonialismo, à reprodução social, à ecologia e às reformulações posteriores.

Lidas assim, as três abas não triplicam: o Ensaio argumenta, a Investigação verifica, a Virada contextualiza. Quando um mesmo autor aparece nas três, a pergunta muda: no Ensaio, o que ele sustenta para a tese; na Investigação, se as afirmações feitas sobre ele resistem ao exame; aqui, que deslocamento de objeto ele representa na história da tradição. Se o leitor tiver pouco tempo, o percurso mínimo é esta aba; se quiser julgar afirmações polêmicas, some a Investigação; se quiser o argumento por extenso, o Ensaio, quando voltar a ser exibido.

Resta uma nota de honestidade bibliográfica, válida para todo o capítulo. Circulam nas abas duas referências de página que não puderam ser conferidas na edição indicada: uma remissão a Gramsci, volume 3, página 1311, associada à edição brasileira dos *Cadernos do cárcere* publicada pela Civilização Brasileira entre 1999 e 2002, e uma remissão a Adorno e Horkheimer, página 113, sem edição identificada. Como a paginação muda entre edições, traduções e reimpressões, e como nenhuma das duas foi localizada e conferida no exemplar correspondente, ambas devem ser tratadas, até conferência direta, como **síntese atribuída** — isto é, como resumo fiel ou não do pensamento dos autores, a ser verificado — e não como citação literal com página garantida. Nenhuma página nova deve ser inventada para “corrigir” o problema: o procedimento correto é localizar a passagem na edição efetivamente consultada, registrar edição, ano e página dessa edição e só então converter a síntese em citação. Enquanto isso não ocorre, as citações indiretas desta ampliação seguem a forma (AUTOR, ano), sem página, que é a forma adequada para paráfrase verificável na obra como um todo.

Essa cautela não é formalismo. Um dossiê que critica a transformação de teoria em doutrina — como faz Kołakowski, na seção 5 — precisa aplicar a si mesmo o critério que aplica aos outros: distinguir o que foi lido, o que foi resumido por terceiros e o que ainda falta conferir. É com esse critério que as seções 11 a 16 foram escritas e que as referências e links abaixo devem ser usados: como ponto de partida verificável, não como selo de autoridade.`
      }
      ,{
        number: '18',
        title: "Links verificados de acesso às fontes desta ampliação",
        content: `*Cada endereço abaixo foi aberto e conferido em 29 de dezembro de 2026; só foram incluídos os que abriram e cujo conteúdo corresponde à descrição.*

- MARX, Karl. **Grundrisse** (manuscritos de 1857–1861; tradução inglesa de Martin Nicolaus, Marxists Internet Archive). Disponível em: https://www.marxists.org/archive/marx/works/1857/grundrisse/index.htm
- MARX, Karl. **Carta a Vera Zasulich, 8 de março de 1881** (Marxists Internet Archive). Disponível em: https://www.marxists.org/archive/marx/works/1881/letters/81_03_08.htm
- MARX, Karl. **O capital, Livro I, capítulo 26 — O segredo da acumulação primitiva** (resumo/*abstract* do capítulo, Marxists Internet Archive; não é o texto integral). Disponível em: https://www.marxists.org/archive/marx/works/subject/hist-mat/capital/vol1-ch26.htm
- KOLLONTAI, Alexandra. **Communism and the family** (1920; Marxists Internet Archive). Disponível em: https://www.marxists.org/archive/kollonta/1920/communism-family.htm
- LUXEMBURGO, Rosa. **The accumulation of capital** (1913; índice da tradução inglesa, Marxists Internet Archive). Disponível em: https://www.marxists.org/archive/luxemburg/1913/accumulation-capital/index.htm
- MARTIN, James. **Antonio Gramsci**. In: ZALTA, Edward N.; NODELMAN, Uri (ed.). *The Stanford Encyclopedia of Philosophy*, Spring 2023 Edition. Disponível em: https://plato.stanford.edu/archives/spr2023/entries/gramsci/
- WOLFF, Jonathan; LEOPOLD, David. **Karl Marx**. In: ZALTA, Edward N.; NODELMAN, Uri (ed.). *The Stanford Encyclopedia of Philosophy*, Fall 2025 Edition. Disponível em: https://plato.stanford.edu/archives/fall2025/entries/marx/
- FONDAZIONE GRAMSCI. **Antonio Gramsci: i Quaderni, i libri, le riviste** (página institucional sobre os 33 cadernos do cárcere, 1929–1935, e suas edições). Disponível em: https://fondazionegramsci.org/mostre-e-spettacoli/antonio-gramsci-2/`
      }
    ],
    conclusion: `A história do marxismo demonstra que uma teoria inicialmente concentrada na crítica da economia política acabou influenciando investigações muito mais amplas. A conclusão mais consistente é que o poder social não se manifesta apenas no controle dos recursos econômicos ou das instituições políticas: também envolve a capacidade de influenciar as categorias, os valores e as interpretações por meio das quais os indivíduos compreendem a realidade.`,
    bibliographicReferences: [
      'AMSALEM, Eran; ZOIZNER, Alon. Real, but Limited: A Meta-Analytic Assessment of Framing Effects in the Political Domain. British Journal of Political Science, 2022.',
      'ANDERSON, Perry. Considerations on Western Marxism. Londres: New Left Books, 1976.',
      'CALIL, Gilberto. Olavo de Carvalho e a hegemonia da reação no Brasil. Revista Argumentum, v. 13, n. 2, 2021.',
      'CHONG, Dennis; DRUCKMAN, James N. Framing Theory. Annual Review of Political Science, 2007.',
      'GRAMSCI, Antonio. Cadernos do Cárcere. 6 v. Rio de Janeiro: Civilização Brasileira, 1999-2002.',
      'HORKHEIMER, Max; ADORNO, Theodor W. Dialética do Esclarecimento. Rio de Janeiro: Zahar, 1985 [1947].',
      'KOŁAKOWSKI, Leszek. Main Currents of Marxism. 3 v. Oxford: Clarendon Press, 1978.',
      'LUCY, John A. Recent Advances in the Study of Linguistic Relativity in Historical Context. Language Learning, 2016.',
      'MARCUSE, Herbert. One-Dimensional Man. Boston: Beacon Press, 1964.',
      'WOLFF, Phillip; HOLMES, Kevin J. Linguistic Relativity. WIREs Cognitive Science, 2011.',
      "ALTHUSSER, Louis. **A favor de Marx**. Rio de Janeiro: Zahar, 1979.",
      "ALTHUSSER, Louis. **Aparelhos ideológicos de Estado**: nota sobre os aparelhos ideológicos de Estado. Rio de Janeiro: Graal, 1985.",
      "ANDERSON, Kevin B. **Marx at the margins**: on nationalism, ethnicity, and non-Western societies. Chicago: University of Chicago Press, 2010.",
      "ARRIGHI, Giovanni. **O longo século XX**: dinheiro, poder e as origens de nosso tempo. Rio de Janeiro: Contraponto; São Paulo: Editora UNESP, 1996.",
      "ARRUZZA, Cinzia; BHATTACHARYA, Tithi; FRASER, Nancy. **Feminism for the 99%**: a manifesto. London: Verso, 2019.",
      "BALIBAR, Étienne. **A filosofia de Marx**. Rio de Janeiro: Jorge Zahar, 1995.",
      "BEBEL, August. **Die Frau in der Vergangenheit, Gegenwart und Zukunft**. Zürich: Volksbuchhandlung, 1879.",
      "BERNSTEIN, Eduard. **Die Voraussetzungen des Sozialismus und die Aufgaben der Sozialdemokratie**. Stuttgart: Dietz, 1899.",
      "BHATTACHARYA, Tithi (org.). **Social reproduction theory**: remapping class, recentering oppression. London: Pluto Press, 2017.",
      "BRENNER, Robert. **The economics of global turbulence**: the advanced capitalist economies from long boom to long downturn, 1945–2005. London: Verso, 2006.",
      "BURKETT, Paul. **Marx and nature**: a red and green perspective. New York: St. Martin's Press, 1999.",
      "COHEN, Gerald A. **Karl Marx's theory of history**: a defence. Oxford: Clarendon Press, 1978.",
      "COLLINS, Patricia Hill. **Pensamento feminista negro**: conhecimento, consciência e a política do empoderamento. São Paulo: Boitempo, 2019.",
      "CRENSHAW, Kimberlé. Demarginalizing the intersection of race and sex: a Black feminist critique of antidiscrimination doctrine, feminist theory and antiracist politics. **University of Chicago Legal Forum**, Chicago, v. 1989, n. 1, p. 139–167, 1989.",
      "DAVIS, Angela. **Mulheres, raça e classe**. São Paulo: Boitempo, 2016.",
      "DUMÉNIL, Gérard; LÉVY, Dominique. **The crisis of neoliberalism**. Cambridge, MA: Harvard University Press, 2011.",
      "ELSTER, Jon. **Making sense of Marx**. Cambridge: Cambridge University Press, 1985.",
      "ENGELS, Friedrich. **Der Ursprung der Familie, des Privateigenthums und des Staats**. Hottingen-Zürich: Schweizerische Genossenschaftsbuchdruckerei, 1884.",
      "FEDERICI, Silvia. **Calibã e a bruxa**: mulheres, corpo e acumulação primitiva. São Paulo: Elefante, 2017.",
      "FOSTER, John Bellamy. **A ecologia de Marx**: materialismo e natureza. Rio de Janeiro: Civilização Brasileira, 2005.",
      "FRASER, Nancy. **Fortunes of feminism**: from state-managed capitalism to neoliberal crisis. London: Verso, 2013.",
      "FRASER, Nancy; JAEGGI, Rahel. **Capitalism**: a conversation in critical theory. Cambridge: Polity Press, 2018.",
      "GABRIEL, Mary. **Love and capital**: Karl and Jenny Marx and the birth of a revolution. New York: Little, Brown and Company, 2011.",
      "HARVEY, David. **O novo imperialismo**. São Paulo: Loyola, 2004.",
      "HARVEY, David. **O enigma do capital e as crises do capitalismo**. São Paulo: Boitempo, 2011.",
      "HILFERDING, Rudolf. **Das Finanzkapital**: eine Studie über die jüngste Entwicklung des Kapitalismus. Wien: Wiener Volksbuchhandlung, 1910.",
      "HOBSBAWM, Eric J. **Era dos extremos**: o breve século XX, 1914–1991. São Paulo: Companhia das Letras, 1995.",
      "HOLMES, Rachel. **Eleanor Marx**: a life. London: Bloomsbury, 2014.",
      "KAUTSKY, Karl. **Bernstein und das sozialdemokratische Programm**: eine Antikritik. Stuttgart: Dietz, 1899.",
      "KOLLONTAI, Alexandra. **Selected writings of Alexandra Kollontai**. London: Allison & Busby, 1977.",
      "LACLAU, Ernesto; MOUFFE, Chantal. **Hegemonia e estratégia socialista**: por uma política democrática radical. São Paulo: Intermeios, 2015.",
      "LÊNIN, Vladimir Ilitch. **Imperialismo, estágio superior do capitalismo**. São Paulo: Expressão Popular, 2012.",
      "LUXEMBURGO, Rosa. **A acumulação do capital**: contribuição ao estudo econômico do imperialismo. São Paulo: Nova Cultural, 1985.",
      "LUXEMBURGO, Rosa. **Sozialreform oder Revolution?**. Leipzig: Leipziger Buchdruckerei, 1899.",
      "MALM, Andreas. **Fossil capital**: the rise of steam power and the roots of global warming. London: Verso, 2016.",
      "MARX, Karl. Letter to Vera Zasulich, 8 March 1881. In: MARX, Karl; ENGELS, Friedrich. **Selected correspondence**. Moscow: Progress Publishers, 1975.",
      "MARX, Karl. **Grundrisse**: manuscritos econômicos de 1857–1858: esboços da crítica da economia política. São Paulo: Boitempo, 2011.",
      "MARX, Karl. **O capital**: crítica da economia política. Livro I: o processo de produção do capital. São Paulo: Boitempo, 2013.",
      "MARX, Eleanor; AVELING, Edward. **The woman question**. London: Swan Sonnenschein, 1886.",
      "MOORE, Jason W. **Capitalism in the web of life**: ecology and the accumulation of capital. London: Verso, 2015.",
      "MUSTO, Marcello (org.). **Karl Marx's Grundrisse**: foundations of the critique of political economy 150 years later. London: Routledge, 2008.",
      "PIKETTY, Thomas. **O capital no século XXI**. Rio de Janeiro: Intrínseca, 2014.",
      "PRADELLA, Lucia. **Globalisation and the critique of political economy**: new insights from Marx's writings. London: Routledge, 2015.",
      "ROEMER, John E. **A general theory of exploitation and class**. Cambridge, MA: Harvard University Press, 1982.",
      "ROSDOLSKY, Roman. **Gênese e estrutura de O capital de Karl Marx**. Rio de Janeiro: Contraponto; Rio de Janeiro: EdUERJ, 2001.",
      "SAID, Edward W. **Orientalismo**: o Oriente como invenção do Ocidente. São Paulo: Companhia das Letras, 2007.",
      "SAITO, Kohei. **Karl Marx's ecosocialism**: capital, nature, and the unfinished critique of political economy. New York: Monthly Review Press, 2017.",
      "VOGEL, Lise. **Marxism and the oppression of women**: toward a unitary theory. New Brunswick: Rutgers University Press, 1983.",
      "WALLERSTEIN, Immanuel. **The modern world-system I**: capitalist agriculture and the origins of the European world-economy in the sixteenth century. New York: Academic Press, 1974.",
      "WOOD, Ellen Meiksins. **A origem do capitalismo**. Rio de Janeiro: Jorge Zahar, 2001.",
      "ZETKIN, Clara. **Selected writings**. New York: International Publishers, 1984."
    ]
  }
};
