export interface AdvancedInvestigationQuestion {
  number: number;
  question: string;
  body: string[];
  historiographicalInterpretation?: string;
  conclusion: string;
  subsections?: {
    number: string;
    title: string;
    content: string;
  }[];
  comparativeTable?: {
    headers: string[];
    rows: {
      aspect: string;
      col1: string;
      col2: string;
    }[];
  };
}

export interface AdvancedInvestigationData {
  topicId: number;
  title: string;
  subtitle: string;
  questionsSummary: string[];
  rawText: string;
  fundamentalReferences: {
    authorAndWork: string;
    relatedQuestions: string;
  }[];
}

export const ADVANCED_INVESTIGATIONS_DATABASE: Record<number, AdvancedInvestigationData> = {
  112: {
    topicId: 112,
    title: 'INVESTIGAÇÃO AVANÇADA Nº 02',
    subtitle: 'FRANÇA: ILUMINISMO, REVOLUÇÕES, GUERRAS E ESTADO SOCIAL (1715–1975)',
    questionsSummary: [
      '1. Problemas de Investigação sobre o Iluminismo',
      '2. Problemas sobre as Causas da Revolução Francesa',
      '3. Problemas sobre os Limites da Revolução',
      '4. Problemas sobre Napoleão',
      '5. Problemas sobre as Revoluções de 1830 e 1848',
      '6. Problemas sobre a Comuna de Paris',
      '7. Problemas sobre as Guerras Mundiais',
      '8. Problemas sobre a Construção do Estado Social',
      '9. Problemas sobre as Trinta Gloriosas',
      '10. Investigações Documentais (Dossiês A ao E)',
      '11. Questões Metodológicas',
      '12. Propostas de Pesquisa Avançada',
      '13. Critérios para uma Conclusão Histórica'
    ],
    fundamentalReferences: [
      { authorAndWork: 'Robert Darnton, Roger Chartier & Jonathan Israel', relatedQuestions: 'Eixo 1 — Iluminismo' },
      { authorAndWork: 'Georges Lefebvre, Albert Soboul & François Furet', relatedQuestions: 'Eixo 2 — Causas da Revolução' },
      { authorAndWork: 'Lynn Hunt, Timothy Tackett & David Andress', relatedQuestions: 'Eixo 3 — Limites da Revolução' },
      { authorAndWork: 'Isser Woloch & Jean-Louis Halpérin', relatedQuestions: 'Eixo 4 — Napoleão' },
      { authorAndWork: 'Roger Price & Edward Berenson', relatedQuestions: 'Eixo 5 — Revoluções de 1830 e 1848' },
      { authorAndWork: 'Jacques Rougerie, Robert Tombs & Kristin Ross', relatedQuestions: 'Eixo 6 — Comuna de Paris' },
      { authorAndWork: 'Julian Jackson, Robert Paxton & Olivier Wieviorka', relatedQuestions: 'Eixo 7 — Guerras Mundiais & Vichy' },
      { authorAndWork: 'Philip Nord, Adam Steinhouse & Richard Kuisel', relatedQuestions: 'Eixo 8 — Estado Social' },
      { authorAndWork: 'Jean Fourastié, Tony Judt & Michelle Zancarini-Fournel', relatedQuestions: 'Eixo 9 — Trinta Gloriosas' },
      { authorAndWork: 'Alexis de Tocqueville, Benjamin Constant, Lucien Jaume & Aurelian Craiutu', relatedQuestions: 'Ampliação 1 — Liberalismo francês' },
      { authorAndWork: 'Olympe de Gouges, Dominique Godineau, Karen Offen & Joan Wallach Scott', relatedQuestions: 'Ampliação 2 — Mulheres' },
      { authorAndWork: 'Laurent Dubois, Alice Conklin, Frederick Cooper & Emmanuelle Saada', relatedQuestions: 'Ampliação 3 — Império e escravidão' },
      { authorAndWork: 'Raphaëlle Branche, Sylvie Thénault & Benjamin Stora', relatedQuestions: 'Ampliação 4 — Descolonização' },
      { authorAndWork: 'Jean Baubérot & Philippe Portier', relatedQuestions: 'Ampliação 5 — Laicidade' },
      { authorAndWork: 'Donald Greer, Robert Tombs, Serge Klarsfeld & Jean Fourastié', relatedQuestions: 'Ampliação 6 — Números em debate' }
    ],
    rawText: `# COLEÇÃO II — HISTÓRIA DAS IDEOLOGIAS POLÍTICAS

# INVESTIGAÇÃO AVANÇADA Nº 02

## FRANÇA: ILUMINISMO, REVOLUÇÕES, GUERRAS E ESTADO SOCIAL (1715–1975)

### 1. PROBLEMAS DE INVESTIGAÇÃO SOBRE O ILUMINISMO

1. O Iluminismo foi uma causa direta da Revolução Francesa ou forneceu uma linguagem intelectual posteriormente apropriada pelos revolucionários?
2. Voltaire, Montesquieu e Rousseau defendiam concepções políticas convergentes?
3. Até que ponto a circulação de livros e panfletos contribuiu para a formação de uma opinião pública crítica?
4. A crítica iluminista ao absolutismo era necessariamente democrática?
5. Qual foi o papel da censura na formação dos circuitos clandestinos de publicação?
6. Como as ideias iluministas foram apropriadas por diferentes grupos sociais?
7. Qual a relação entre o pensamento fisiocrático e as tentativas de reforma econômica?

**Autores para investigação:** Robert Darnton, Roger Chartier, Jonathan Israel, Keith Michael Baker, Dena Goodman e William Doyle.

### 2. PROBLEMAS SOBRE AS CAUSAS DA REVOLUÇÃO FRANCESA

1. A crise fiscal foi a causa imediata da Revolução?
2. Por que a monarquia não conseguiu reformar o sistema tributário?
3. Qual foi a responsabilidade da aristocracia na crise institucional de 1787–1788?
4. O Terceiro Estado constituía um grupo social homogêneo?
5. Qual foi a importância da crise dos preços dos alimentos?
6. A Revolução foi essencialmente burguesa?
7. Como os camponeses participaram da destruição das estruturas senhoriais?
8. Qual foi a importância dos Estados Gerais e dos *Cahiers de doléances*?

**Autores para investigação:** Georges Lefebvre, Albert Soboul, François Furet, William Doyle, Timothy Tackett e Gail Bossenga.

### 3. PROBLEMAS SOBRE OS LIMITES DA REVOLUÇÃO

1. A Declaração de 1789 established direitos universais na prática?
2. Por que as mulheres foram excluídas da cidadania política plena?
3. Qual foi o significado da Declaração de Olympe de Gouges?
4. Como a escravidão colonial entrou em conflito com os princípios revolucionários?
5. A política do Terror foi uma consequência inevitável da guerra?
6. Como diferenciar defesa da República e repressão política?
7. Quais foram as causas da queda de Robespierre?
8. A Revolução conseguiu estabilizar uma ordem democrática?

**Autores para investigação:** Lynn Hunt, Timothy Tackett, David Andress, Suzanne Desan e Laurent Dubois.

### 4. PROBLEMAS SOBRE NAPOLEÃO

1. Napoleão preservou as conquistas da Revolução?
2. O Código Civil representou igualdade jurídica efetiva?
3. Como o Código Civil organizou as relações familiares e a autoridade masculina?
4. A centralização administrativa napoleônica rompeu com o Antigo Regime ou aprofundou tendências anteriores?
5. A expansão militar difundiu princípios revolucionários ou consolidou um projeto imperial?
6. Qual foi o impacto das ocupações napoleônicas sobre as identidades nacionais europeias?
7. Por que a campanha da Rússia representou um ponto de inflexão?

**Autores para investigação:** Isser Woloch, Martyn Lyons, Jean-Louis Halpérin e Sudhir Hazareesingh.

### 5. PROBLEMAS SOBRE AS REVOLUÇÕES DE 1830 E 1848

1. Por que a Restauração Bourbon não conseguiu estabilizar a monarquia?
2. A Revolução de 1830 foi uma revolução popular ou predominantemente liberal?
3. Quais foram as diferenças entre 1830 e 1848?
4. Por que a Segunda República adotou o sufrágio masculino universal?
5. Como se relacionaram a questão social e a questão política em 1848?
6. Por que ocorreu a repressão das Jornadas de Junho?
7. Qual foi a importância da abolição da escravidão em 1848?
8. Como o golpe de Luís Napoleão encerrou a Segunda República?

**Autores para investigação:** Roger Price, Edward Berenson, David Pinkney e Jonathan M. House.

### 6. PROBLEMAS SOBRE A COMUNA DE PARIS

1. A Comuna deve ser interpretada como um governo operário?
2. Quais correntes políticas participaram da experiência?
3. Qual foi a influência do socialismo, do anarquismo e do republicanismo radical?
4. A Comuna possuía um projeto institucional coerente?
5. Quais medidas sociais foram efetivamente implementadas?
6. Como Marx interpretou a experiência?
7. Como os anarquistas interpretaram o autogoverno comunal?
8. Quais foram as causas da derrota militar?
9. Qual foi a dimensão da repressão durante a Semana Sangrenta?
10. Como a memória da Comuna foi utilizada pelos movimentos socialistas posteriores?

**Autores para investigação:** Jacques Rougerie, Robert Tombs, Kristin Ross, John Merriman e Carolyn J. Eichner.

### 7. PROBLEMAS SOBRE AS GUERRAS MUNDIAIS

1. Como a Primeira Guerra Mundial modificou a estrutura social francesa?
2. Qual foi o impacto da guerra sobre os trabalhadores e as mulheres?
3. Como a experiência dos veteranos influenciou a cultura política do período entre guerras?
4. Quais fatores contribuíram para a derrota francesa de 1940?
5. O regime de Vichy foi apenas consequência da ocupação alemã?
6. Qual foi a participação das autoridades francesas na perseguição aos judeus?
7. Como se organizou a Resistência interna?
8. Qual foi o papel de Jean Moulin?
9. Como de Gaulle construiu a legitimidade da França Livre?
10. Como a sociedade francesa enfrentou o passado da colaboração depois de 1944?

**Autores para investigação:** Julian Jackson, Robert Paxton, Olivier Wieviorka, Henry Rousso e Robert Gildea.

### 8. PROBLEMAS SOBRE A CONSTRUÇÃO DO ESTADO SOCIAL

1. O programa do CNR foi uma ruptura ou uma continuidade das reformas anteriores?
2. Quais foram as influências da experiência do Front Populaire de 1936?
3. Qual foi o papel dos sindicatos na reconstrução?
4. Por que a Seguridade Social foi organizada em 1945?
5. Qual foi a contribuição de Pierre Laroque e Ambroise Croizat?
6. Por que a cobertura social não se tornou universal imediatamente?
7. Como as nacionalizações modificaram a economia francesa?
8. Qual foi o papel do planejamento econômico?
9. Qual a diferença entre SMIG e SMIC?
10. Até que ponto o Estado social reduziu as desigualdades?

**Autores para investigação:** Philip Nord, Adam Steinhouse, Richard Kuisel, Herrick Chapman e Jean-Pierre Rioux.

### 9. PROBLEMAS SOBRE AS TRINTA GLORIOSAS

1. Por que a França experimentou crescimento econômico acelerado entre 1945 e 1975?
2. Qual foi a importância da reconstrução industrial?
3. Como a urbanização transformou as relações sociais?
4. O crescimento beneficiou igualmente homens, mulheres e imigrantes?
5. Como a descolonização afetou a política francesa?
6. Qual foi o significado de Maio de 1968?
7. A crise de 1973 encerrou imediatamente o modelo econômico do pós-guerra?
8. Quais elementos do Estado social sobreviveram à crise econômica?

**Autores para investigação:** Jean Fourastié, Tony Judt, Philip Nord, Michelle Zancarini-Fournel e Kristin Ross.

---

## 10. INVESTIGAÇÕES DOCUMENTAIS

Para cada problema, o pesquisador deverá selecionar documentos que permitam confrontar as interpretações historiográficas.

### Dossiê A — Revolução e soberania
- Declaração dos Direitos do Homem e do Cidadão.
- Constituição de 1791.
- Constituição de 1793.
- Textos de Sieyès.
- *Cahiers de doléances*.

### Dossiê B — Napoleão e direito
- Constituição do Ano VIII.
- Código Civil de 1804.
- Decretos administrativos.
- Tratados internacionais.

### Dossiê C — Comuna de Paris
- Proclamações da Comuna.
- *Journal officiel*.
- Decretos municipais.
- *A Guerra Civil na França*, de Marx.
- Memórias de participantes.

### Dossiê D — Vichy e Resistência
- Atos constitucionais de 1940.
- Estatutos discriminatórios.
- Documentos da França Livre.
- Programa do CNR.
- Registros de deportação e libertação.

### Dossiê E — Estado social
- Programa do CNR.
- Ordenança de 4 de outubro de 1945.
- Preâmbulo constitucional de 1946.
- Legislação do SMIG.
- Constituição de 1958.
- Acordos de Grenelle.

---

## 11. QUESTÕES METODOLÓGICAS

Em todas as investigações, o pesquisador deverá:

1. Identificar a autoria e a data da fonte.
2. Distinguir documentos contemporâneos de interpretações posteriores.
3. Investigar o contexto de produção.
4. Identificar os interesses dos grupos envolvidos.
5. Confrontar fontes primárias e historiografia.
6. Distinguir fatos documentados de hipóteses interpretativas.
7. Considerar os limites de preservação e acesso aos arquivos.
8. Evitar explicações monocausais.
9. Comparar interpretações historiográficas divergentes.
10. Registrar as referências completas.

---

## 12. PROPOSTAS DE PESQUISA AVANÇADA

**Pesquisa 1:** O Iluminismo e a construção da linguagem política revolucionária.
**Pesquisa 2:** A participação camponesa na Revolução Francesa.
**Pesquisa 3:** A cidadania feminina e os limites da igualdade revolucionária.
**Pesquisa 4:** O Código Civil napoleônico e a formação do direito moderno.
**Pesquisa 5:** Socialismo, anarquismo e republicanismo na Comuna de Paris.
**Pesquisa 6:** Vichy, colaboração e responsabilidade do Estado francês.
**Pesquisa 7:** O Programa do CNR e a formação do Estado social.
**Pesquisa 8:** As Trinta Gloriosas e as contradições do crescimento econômico.

---

## 13. CRITÉRIOS PARA UMA CONCLUSÃO HISTÓRICA

Uma investigação será considerada academicamente consistente quando:

- Apresentar uma questão delimitada.
- Utilizar fontes identificáveis.
- Reconhecer interpretações historiográficas divergentes.
- Demonstrar como as evidências sustentam a conclusão.
- Distinguir causalidade, correlação e sucessão cronológica.
- Reconhecer incertezas documentais.
- Apresentar bibliografia especializada.

**Objetivo final:** desenvolver uma interpretação crítica da transformação histórica francesa, sem reduzir dois séculos e meio de história a uma única ideologia ou explicação causal.

---

## AMPLIAÇÃO — DESENVOLVIMENTO ANALÍTICO (29/12/2026)

# Investigação Avançada da França (tópico 112) — ampliação

> Texto de **ampliação** da aba extra Investigação Avançada do capítulo da França (1715–1975), coleção História das Ideologias Políticas. Ele não repete nem exclui os nove eixos de perguntas já existentes — do Iluminismo às Trinta Gloriosas — nem os dossiês documentais que os acompanham. Acrescenta o que faltava: desenvolvimento analítico das perguntas, em diálogo com as seções novas do capítulo expandido, citações indiretas em padrão ABNT encaixadas no corpo do texto, fontes primárias nomeadas, referências completas e links verificados. Nenhuma página é indicada sem conferência; por isso as citações indiretas trazem autor e ano, sem número de página inventado. Os números controversos são apresentados com faixa, método de contagem e limites da fonte, nunca como cifra única e fechada.

## Como ler esta ampliação

Os nove eixos originais perguntam, em sequência: o que o Iluminismo francês teve de específico; quais foram as causas da Revolução; quais foram os seus limites; o que Napoleão consolidou e o que ele fechou; por que 1830 e 1848 recolocaram a questão social; o que a Comuna de Paris tentou e como foi reprimida; como as duas guerras mundiais transformaram o Estado e a sociedade; como se construiu o Estado social; e o que as Trinta Gloriosas mudaram de fato. As seções novas do capítulo expandido — Tocqueville e o liberalismo francês, as mulheres, o império e a escravidão, a descolonização, a laicidade e os números em debate — não são apêndices a esses eixos: são as chaves que permitem respondê-los sem reduzir a França a 1789. Esta ampliação organiza as respostas em torno de uma tese simples e verificável: entre 1715 e 1975, a França formulou princípios universais — direitos do homem, igualdade perante a lei, soberania nacional, laicidade, proteção social — e, ao mesmo tempo, delimitou de forma duradoura quem contava como titular pleno desses princípios. Mulheres, pessoas escravizadas, colonizados e, em certos momentos, judeus e opositores políticos ficaram fora, ou entraram tardiamente e por pressão própria. Investigar a França é investigar essa tensão, período a período, sem transformar nem o universalismo em pura fachada nem as exclusões em acidente menor.

## 1. Tocqueville e o liberalismo francês: a liberdade depois da Revolução

A primeira pergunta que o liberalismo francês precisou responder não foi abstrata: como conservar os ganhos de 1789 — igualdade civil, fim dos privilégios, propriedade livre — sem repetir nem o Terror nem o cesarismo napoleônico? Benjamin Constant, no discurso *Da liberdade dos antigos comparada à dos modernos*, pronunciado em 1819, propôs a distinção que estruturou o debate: a liberdade dos antigos consistia na participação direta e coletiva na soberania, compatível com a submissão completa do indivíduo ao corpo social; a liberdade dos modernos consiste na independência privada garantida por instituições — não ser preso arbitrariamente, opinar, trabalhar, dispor da propriedade, professar um culto (CONSTANT, 1819). A confusão entre os dois modelos, argumentava Constant, explicava parte dos desvios revolucionários: tentar impor a virtude cívica antiga a uma sociedade comercial e extensa produzia coerção em nome da liberdade. A leitura de Lucien Jaume sobre o liberalismo francês sublinha que Constant não defendia um Estado mínimo por princípio, mas garantias jurídicas contra qualquer poder, inclusive o poder que se dizia popular (JAUME, 1997). Aurelian Craiutu, por sua vez, mostra que o liberalismo francês do século XIX foi plural e frequentemente moderado por desconfiança tanto do absolutismo quanto da democracia ilimitada (CRAIUTU, 2003).

Os doutrinários, com François Guizot à frente, traduziram essa prudência em governo representativo censitário: votar era função ligada à capacidade e à propriedade, não direito universal. A Monarquia de Julho (1830–1848) foi a forma institucional dessa solução — e também a sua crise, pois a exclusão política de trabalhadores e da pequena burguesia alimentou a Revolução de 1848. Alexis de Tocqueville deslocou o problema. Em *A democracia na América* (1835–1840), ele tratou a igualdade de condições como fato social de longo prazo, anterior e mais profundo que qualquer constituição: onde as condições se igualam, o risco não é apenas a tirania de um, mas a concentração administrativa e a apatia dos cidadãos (TOCQUEVILLE, 1835). Em *O Antigo Regime e a Revolução* (1856), Tocqueville sustentou, a partir dos arquivos da administração real, que a centralização não nasceu em 1789 nem com Napoleão: a monarquia já governava por intendentes, já esvaziava corpos intermediários e já habituava os franceses a esperar tudo do poder central; a Revolução aboliu privilégios, mas conservou e aperfeiçoou esse instrumento (TOCQUEVILLE, 1856). François Furet retomou essa linha ao interpretar a Revolução menos como ruptura total e mais como aceleração de tendências anteriores, com a política ocupando o vazio deixado por uma sociedade de ordens desfeita (FURET, 1978). O debate permanece aberto: historiadores sociais contestam o peso excessivo dado às ideias e à cultura política, lembrando a crise fiscal, os preços do pão e a violência camponesa; mas a pergunta tocquevilliana — por que um país que derrubou o absolutismo reconstrói repetidamente poderes concentrados? — continua a organizar a investigação dos eixos 2, 4 e 5 da aba. Ela também ilumina a Quinta República: a Constituição de 1958, fonte primária nomeada no capítulo, combinou sufrágio universal com executivo forte, solução que os liberais do século XIX teriam reconhecido como resposta, discutível, ao mesmo problema de estabilidade sem liberdade sufocada.

Há ainda uma dimensão frequentemente esquecida: o liberalismo francês foi, em parte, obra de mulheres e de salões. Germaine de Staël, exilada por Napoleão, formulou em *Considerações sobre os principais acontecimentos da Revolução Francesa*, obra póstuma de 1818, uma defesa do governo representativo e da liberdade de imprensa que influenciou Constant, seu interlocutor próximo. Recuperar Staël não é gesto decorativo: mostra que a esfera pública liberal se fez também fora das assembleias das quais as mulheres estavam excluídas, em redes de correspondência, publicação e sociabilidade que a historiografia tradicional tratou como bastidor.

## 2. Mulheres: cidadania prometida, cidadania adiada

Nenhum eixo da aba se sustenta sem as mulheres, porque a exclusão feminina é o teste mais longo do universalismo francês: proclamado em 1789, o voto feminino só chegou em 1944. A *Declaração dos direitos do homem e do cidadão* (1789), fonte primária central, falou em nome do “homem” e do “cidadão” sem esclarecer se as mulheres estavam incluídas; na prática, a Constituição de 1791 distinguiu cidadãos ativos e passivos e reservou os direitos políticos aos homens com renda. Olympe de Gouges respondeu em setembro de 1791 com a *Declaração dos direitos da mulher e da cidadã*, pastiche deliberado em dezessete artigos: se a mulher podia subir ao cadafalso, devia poder subir à tribuna; a nação, escreveu, é a reunião da mulher e do homem, e nenhuma autoridade pode emanar de apenas metade dela (GOUGES, 1791). Dominique Godineau demonstrou que as mulheres parisienses não foram espectadoras: marcharam sobre Versalhes em outubro de 1789, atuaram em clubes e sociedades populares e pressionaram por subsistência e direitos, até a Convenção dissolver os clubes femininos em 1793 e mandar Gouges à guilhotina em novembro do mesmo ano (GODINEAU, 1988). Lynn Hunt, ao estudar a cultura política revolucionária, mostrou como a linguagem dos direitos criou expectativas que os próprios revolucionários tentaram conter quando elas vinham de mulheres ou de pessoas escravizadas (HUNT, 2007).

O Código Civil de 1804, outra fonte primária nomeada, consolidou a igualdade entre homens proprietários e, simultaneamente, a incapacidade jurídica da mulher casada, submetida à autoridade do marido quanto a bens, domicílio e filhos. Michelle Perrot e Georges Duby organizaram a síntese de referência sobre essa longa duração: o século XIX francês combinou escolarização crescente das meninas, trabalho feminino indispensável nas fábricas e no comércio, e negação persistente de direitos políticos (DUBY; PERROT, 1991). As vozes dissidentes existiram e têm nome: Flora Tristan ligou, em *União operária* (1843), a emancipação das mulheres à dos trabalhadores; Jeanne Deroin candidatou-se simbolicamente em 1849 e foi presa; Hubertine Auclert fundou imprensa e associações sufragistas a partir da década de 1870; Madeleine Pelletier defendeu, já no século XX, uma igualdade radical que incluía o corpo. Karen Offen reconstruiu esse feminismo francês como tradição contínua, e não como importação tardia, insistindo que o atraso do voto não significa ausência de movimento (OFFEN, 2000). Joan Wallach Scott analisou o paradoxo: o universalismo republicano, ao definir o cidadão como indivíduo abstrato, tratou a diferença sexual como natural e, com isso, justificou a exclusão em nome da própria universalidade (SCOTT, 1996).

Na Comuna de Paris (1871), mulheres como Louise Michel, Nathalie Lemel e Élisabeth Dmitrieff organizaram cantinas, ambulâncias, oficinas e a União das Mulheres para a Defesa de Paris; a repressão da Semana Sangrenta atingiu também elas, com prisões e deportações para a Nova Caledônia, destino de Michel. Na Terceira República, a Câmara dos Deputados votou favoravelmente ao voto feminino em várias ocasiões a partir de 1919, mas o Senado bloqueou todas as propostas, temendo, entre outros argumentos, a influência clerical sobre as eleitoras — argumento que ligava o eixo das mulheres ao da laicidade. A Primeira Guerra Mundial mobilizou enfermeiras, operárias de munições e funcionárias, sem recompensa política imediata. Só a Segunda Guerra e a Resistência — na qual atuaram, entre muitas, Lucie Aubrac, Geneviève de Gaulle-Anthonioz e Marie-Claude Vaillant-Couturier — criaram a conjuntura da ordenança de 21 de abril de 1944, cujo artigo 17 estabeleceu que “as mulheres são eleitoras e elegíveis nas mesmas condições que os homens” (FRANÇA, 1944). As francesas votaram pela primeira vez nas municipais de 1945 e elegeram 33 deputadas à Assembleia Constituinte naquele ano. A cidadania, porém, permaneceu incompleta: a autoridade marital só foi abolida em 1965, a contracepção foi legalizada pela lei Neuwirth em 1967 e a interrupção voluntária da gravidez, pela lei Veil — defendida por Simone Veil na Assembleia — em 1975, ano que fecha o arco do capítulo. Investigar esse eixo exige, portanto, três perguntas encadeadas: quem formulou a demanda, quem a bloqueou e com que argumentos, e o que mudou quando o direito finalmente veio.

## 3. Império, escravidão e colonialismo: o universalismo à prova do Atlântico

A França de 1715 já era um império atlântico. O *Code Noir*, édito de Luís XIV de março de 1685 para as ilhas francesas da América, é a fonte primária que melhor expõe a lógica do sistema: impunha o catolicismo, proibia o exercício público de outra religião, definia a pessoa escravizada como bem móvel do senhor, regulava castigos, fugas e alforrias e fazia os filhos seguirem a condição da mãe (FRANÇA, 1685). Saint-Domingue, a parte ocidental de Hispaniola, tornou-se a colônia mais lucrativa do mundo atlântico, produzindo açúcar e café com trabalho escravizado em escala massiva. Quando a Revolução proclamou direitos universais em Paris, colonos brancos, livres de cor e escravizados em Saint-Domingue leram o texto cada um a seu modo. A insurreição de agosto de 1791, organizada por pessoas escravizadas — entre as quais a tradição nomeia Dutty Boukman e a sacerdotisa Cécile Fatiman —, forçou o comissário Sonthonax a abolir a escravidão no norte da colônia em 1793, e a Convenção Nacional, em 4 de fevereiro de 1794, aboliu a escravidão em todas as colônias francesas, declarando cidadãos os homens sem distinção de cor nelas domiciliados. Laurent Dubois demonstrou que essa primeira abolição não foi dádiva metropolitana, mas resultado da ação dos insurgentes combinada com a guerra contra Espanha e Inglaterra (DUBOIS, 2004). David Geggus, ao estudar a revolução de Saint-Domingue, sublinha tanto a violência do sistema escravista quanto a complexidade das alianças entre escravizados, livres de cor e autoridades republicanas (GEGGUS, 2002).

A sequência é instrutiva para os eixos 3 e 4: em 1802, Napoleão restabeleceu a escravidão onde ela fora abolida, enviou a expedição Leclerc para subjugar Saint-Domingue e mandou prender Toussaint Louverture, morto em cativeiro na França em 1803. A resistência comandada por Jean-Jacques Dessalines venceu em Vertières, em novembro de 1803, e proclamou a independência do Haiti em 1º de janeiro de 1804 — o primeiro Estado moderno nascido de uma revolta escravizada vitoriosa. Em 1825, a França de Carlos X reconheceu a independência haitiana em troca de uma indenização de 150 milhões de francos aos antigos colonos, dívida que pesou sobre o Haiti por gerações. A abolição definitiva nas colônias francesas restantes só veio com o decreto de 27 de abril de 1848, preparado por Victor Schoelcher no governo provisório da Segunda República, após nova pressão de escravizados, como na Martinica em maio daquele ano. Mulheres escravizadas e livres estiveram em todas essas etapas — na resistência cotidiana, nas fugas, nas insurreições e na reconstrução familiar pós-abolição —, embora os arquivos coloniais registrem seus nomes com muito menos frequência, limite de fonte que a investigação deve declarar em vez de preencher com imaginação.

No século XIX, a conquista da Argélia a partir de 1830 e, depois, a expansão da Terceira República na África e na Ásia recolocaram a contradição em outra forma: a República que escolarizava e laicizava a metrópole governava colonizados pelo regime do indigenato, com trabalho forçado, impostos específicos e cidadania negada ou condicionada. Alice Conklin estudou como a “missão civilizadora” foi ao mesmo tempo ideologia sincera de funcionários e instrumento de dominação, e como africanos a invocaram contra os próprios abusos coloniais (CONKLIN, 1997). Frederick Cooper e Gary Wilder mostraram que colonizados não pediram apenas independência: muitos reivindicaram, por décadas, os direitos prometidos pela cidadania francesa, obrigando Paris a escolher entre universalizar de fato ou admitir a exceção colonial (COOPER, 2014; WILDER, 2005). Emmanuelle Saada analisou como o direito colonial produziu categorias de pessoas — cidadão, súdito, mestiço reconhecido ou não — que tornavam a igualdade juridicamente impossível (SAADA, 2007). Pascal Blanchard e seus colaboradores documentaram a cultura visual e as exposições coloniais, como a de 1931 em Paris, que apresentavam o império como espetáculo para o público metropolitano (BLANCHARD et al., 2008). Para a investigação, o ponto decisivo é metodológico: império não é capítulo externo da história francesa; ele financiou portos e indústrias, forneceu soldados nas duas guerras mundiais e moldou o direito, a polícia e as categorias de cidadania dentro da própria França.

## 4. Descolonização: Indochina, Argélia e a crise da República

A descolonização testou, depois de 1945, se a República conseguiria reformar o império ou se só sairia dele pela guerra. A União Francesa de 1946 prometeu associação, mas manteve a soberania em Paris; na Indochina, a guerra contra o Viet Minh terminou com a derrota de Dien Bien Phu em 1954 e os acordos de Genebra. Na Argélia, juridicamente parte da França e com cerca de um milhão de europeus residentes, a Frente de Libertação Nacional (FLN) iniciou a insurreição em novembro de 1954. A guerra que se seguiu combinou operações militares, deslocamento forçado de populações, tortura sistemática denunciada já na época — Henri Alleg, em *A questão* (1958), e a historiadora Raphaëlle Branche, que documentou a tortura como prática tolerada pela hierarquia (BRANCHE, 2001) — e violência da FLN e, no fim, da Organização do Exército Secreto (OAS). Mulheres argelinas participaram como combatentes, mensageiras e enfermeiras — Djamila Bouhired tornou-se símbolo internacional após sua condenação —, e mulheres francesas atuaram tanto na denúncia da guerra quanto no apoio aos soldados e às famílias. Sylvie Thénault mostrou como o direito de exceção, votado por assembleias republicanas, legalizou internamentos e poderes especiais, corroendo por dentro as garantias que a República dizia defender (THÉNAULT, 2001). Benjamin Stora reconstruiu as memórias concorrentes — argelina, dos *pieds-noirs* repatriados, dos *harkis* abandonados e dos soldados do contingente — que fizeram da guerra um passado que não passava (STORA, 1991).

Os acordos de Évian, assinados em 18 de março de 1962 entre o governo francês e o Governo Provisório da República Argelina, estabeleceram o cessar-fogo de 19 de março, a autodeterminação e garantias para as minorias, além de cooperação econômica e militar (FRANÇA; ARGÉLIA, 1962). O referendo de 1º de julho de 1962 aprovou a independência quase por unanimidade, e a França a reconheceu em 3 de julho. A aplicação das garantias fracassou em larga medida: a maioria dos europeus partiu em poucos meses, e muitos *harkis* foram mortos ou internados em campos na França. Na África subsaariana, as independências de 1960 foram negociadas, mas acompanhadas de acordos de cooperação, bases militares e moeda comum que sustentaram a chamada Françafrique. Para os eixos 7 e 8 da aba, a descolonização não é epílogo: ela derrubou a Quarta República em 1958, deu origem à Quinta, trouxe para a metrópole trabalhadores e famílias cuja presença redefiniria, nas décadas seguintes, debates sobre laicidade, escola e cidadania.

## 5. Laicidade: do conflito com a Igreja ao pacto de 1905

A laicidade francesa não nasceu como doutrina abstrata, mas de um conflito de dois séculos sobre quem forma os cidadãos. A Revolução nacionalizou bens do clero, tentou reorganizar a Igreja pela Constituição Civil do Clero (1790) e, em sua fase mais radical, perseguiu cultos; Napoleão restabeleceu a paz religiosa com a Concordata de 1801, que reconhecia cultos e pagava seus ministros. A Terceira República, a partir da década de 1880, laicizou a escola pública com as leis Ferry — gratuitidade, obrigatoriedade e ensino sem religião —, formando professores e professoras como agentes da República; as mulheres, maioria no magistério primário, foram centrais nessa transmissão, ainda sem votar. O caso Dreyfus (1894–1906) opôs uma França católica e nacionalista a uma França republicana e dreyfusarda, e a vitória desta última abriu caminho para a separação. A lei de 9 de dezembro de 1905, relatada por Aristide Briand, dispôs em seus dois primeiros artigos que a República assegura a liberdade de consciência e garante o livre exercício dos cultos, mas não reconhece, não assalaria e não subvenciona nenhum deles (FRANÇA, 1905). O termo “laicidade” não aparece na lei; ele se tornaria princípio constitucional em 1946 e 1958.

Jean Baubérot interpreta 1905 não como vitória de um anticlericalismo de Estado, mas como pacto negociado: o Estado renunciava a controlar as igrejas, e as igrejas renunciavam a controlar o Estado, com exceções duradouras como a Alsácia-Mosela, então alemã, onde o regime concordatário permaneceu (BAUBÉROT, 2004). Philippe Portier sublinha, por outro lado, que a República nunca foi neutra de forma simples: ela promoveu valores próprios — escola, direitos, igualdade entre os sexos — e cobrou dos cultos compatibilidade com eles (PORTIER, 2016). Essa tensão explica por que a laicidade volta a cada geração com objetos novos: escolas católicas no pós-guerra, véu islâmico a partir de 1989, sinais religiosos ostensivos na escola pública em 2004. Para a investigação, convém distinguir três planos que o debate público mistura: a separação institucional de 1905, a neutralidade dos agentes públicos e a liberdade de consciência dos cidadãos, que a lei protege inclusive contra o Estado.

## 6. Números em debate: faixa, método e limite

Quatro conjuntos de números concentram as disputas dos eixos da aba e exigem apresentação com método.

**Terror (1793–1794).** Donald Greer contou, a partir dos registros dos tribunais e comissões revolucionárias, 16.594 sentenças de morte entre março de 1793 e julho de 1794, das quais 2.639 em Paris; somando mortes em prisão e execuções sem julgamento, estimou o total entre 35.000 e 40.000 (GREER, 1935). O número preciso mede apenas o Terror judicial registrado; ele exclui massacres e mortes da guerra civil da Vendeia, cujas estimativas demográficas variam amplamente e devem ser tratadas em separado, como faz Jean-Clément Martin ao distinguir violência revolucionária, contrarrevolucionária e guerra civil (MARTIN, 2006). Citar “17.000” sem dizer o que foi contado, ou “40.000” sem dizer o que foi estimado, é erro de método, não divergência de opinião.

**Comuna e Semana Sangrenta (maio de 1871).** As estimativas contemporâneas já divergiam por posição política: Prosper-Olivier Lissagaray falou em cerca de 20.000 mortos federados; Maxime Du Camp, a partir de registros de sepultamento, contou cerca de 6.500 corpos. Robert Tombs, recontando inumações e registros, revisou o total para uma faixa de aproximadamente 6.000 a 7.500 mortos, muitos executados após a captura, enquanto Jacques Rougerie e Quentin Deluermoz preferem faixas mais largas, da ordem de 6.500 a 20.000, diante das lacunas dos registros e dos sepultamentos fora de Paris (TOMBS, 1999; ROUGERIE, 2004; DELUERMOZ, 2020). O consenso atual não é um número, mas um acordo sobre o fato: houve execuções sistemáticas de prisioneiros pela tropa de Versalhes, cerca de uma centena de reféns foram mortos pelos federados, e 43.522 pessoas foram presas, entre elas 1.054 mulheres. A faixa larga é a resposta honesta; estreitá-la sem nova fonte é falsa precisão.

**Vichy e deportações (1940–1944).** Robert Paxton demonstrou, a partir de arquivos alemães e franceses, que o regime de Vichy não foi apenas escudo passivo, mas buscou colaboração e adotou por iniciativa própria os estatutos dos judeus de 1940 e 1941 (PAXTON, 1972). Michael Marrus e Paxton quantificaram a perseguição e mostraram a engrenagem administrativa francesa — recenseamento, espoliação, polícia — que tornou as deportações possíveis (MARRUS; PAXTON, 1981). Serge Klarsfeld, reconstruindo nome a nome as listas dos comboios, estabeleceu a ordem de grandeza hoje aceita: cerca de 76.000 judeus deportados da França, dos quais apenas cerca de 2.500 sobreviveram; a batida do Vélodrome d'Hiver, em 16 e 17 de julho de 1942, executada pela polícia francesa, prendeu 13.152 pessoas, entre elas mais de 4.000 crianças, segundo o balanço oficial consolidado até 20 de julho (KLARSFELD, 1978). Laurent Joly detalhou o papel dos altos funcionários — Bousquet, Darquier de Pellepoix, Laval — e as variações dos balanços conforme a data de corte, exemplo de como mesmo números bem documentados dependem de definição e prazo (JOLY, 2006). Aqui, ao contrário da Comuna, a documentação permite precisão elevada; a disputa historiográfica concentra-se em responsabilidade e intenção, não na ordem de grandeza.

**Trinta Gloriosas (1945–1975).** Jean Fourastié batizou o período em 1979, por analogia com as Três Gloriosas de 1830, e o caracterizou por crescimento rápido, pleno emprego e transformação dos modos de vida (FOURASTIÉ, 1979). As séries de contas nacionais indicam crescimento médio do produto interno bruto em volume da ordem de 5% ao ano entre o fim da década de 1940 e 1973 — valores entre aproximadamente 5,0% e 5,4% conforme os anos extremos e a base de cálculo adotados —, com desemprego baixo e elevação forte do nível de vida. A média, porém, esconde o que a investigação deve abrir: a reconstrução partiu de um nível muito baixo em 1945; os ganhos foram desiguais entre regiões, entre homens e mulheres — cuja entrada no trabalho assalariado cresceu sem igualdade salarial — e entre franceses e trabalhadores imigrados, alojados em condições precárias; e o modelo consumiu energia barata e adiou custos ambientais. Perguntar “crescimento para quem, medido como, a que custo?” é o que separa o eixo 9 de uma celebração.

## 7. Síntese investigativa: o que responder em cada eixo

Reunindo as seções: ao eixo do Iluminismo, responde-se que a especificidade francesa esteve menos em ideias isoladas e mais na sua ligação com uma monarquia centralizada em crise fiscal e com uma esfera pública de salões, academias e imprensa na qual mulheres como Émilie du Châtelet e Germaine de Staël atuaram sem reconhecimento institucional. Ao das causas da Revolução, que crise financeira, privilégio e linguagem dos direitos se combinaram, e que Tocqueville e Furet obrigam a contar continuidades administrativas ao lado das rupturas. Ao dos limites, que mulheres, escravizados e colonizados marcam exatamente onde o universal parou — e que Gouges, os insurgentes de Saint-Domingue e, depois, as sufragistas e os anticolonialistas empurraram essa fronteira a partir de fora das instituições. Ao de Napoleão, que o Código Civil e a centralização consolidaram igualdade entre proprietários ao preço de autoridade marital, escravidão restabelecida e liberdades políticas suspensas. Ao de 1830 e 1848, que a questão social — trabalho, subsistência, voto — recolocou a promessa de 1789 contra os liberais censitários, com Flora Tristan e Jeanne Deroin ligando classe e sexo. Ao da Comuna, que a experiência municipal e social de 1871, com participação feminina organizada, foi reprimida com violência cuja escala se mede em faixa, não em cifra única. Ao das guerras mundiais, que o Estado mobilizou e protegeu, mas também, em Vichy, perseguiu com burocracia própria — e que a Resistência, com mulheres em funções centrais, refundou a legitimidade republicana. Ao do Estado social, que o programa do Conselho Nacional da Resistência (1944), fonte primária nomeada, e a Seguridade Social de 1945 traduziram direitos em instituições, ainda com desigualdades de gênero e de origem. Ao das Trinta Gloriosas, enfim, que crescimento médio de cerca de 5% ao ano transformou a França, mas cuja distribuição e cujos custos definem o juízo histórico. Investigação avançada, aqui, não é acumular perguntas: é saber, para cada uma, qual fonte primária a decide, qual especialista a disputou e qual número a sustenta — com faixa e método declarados.

## Fontes primárias nomeadas

Declaração dos direitos do homem e do cidadão (1789); Olympe de Gouges, *Declaração dos direitos da mulher e da cidadã* (1791); *Code Noir*, édito de março de 1685; decreto da Convenção Nacional de 4 de fevereiro de 1794 abolindo a escravidão; Código Civil (1804); Benjamin Constant, *Da liberdade dos antigos comparada à dos modernos* (1819); Alexis de Tocqueville, *A democracia na América* (1835–1840) e *O Antigo Regime e a Revolução* (1856); decreto de 27 de abril de 1848 abolindo a escravidão; lei de 9 de dezembro de 1905 de separação das Igrejas e do Estado; programa do Conselho Nacional da Resistência (15 de março de 1944); ordenança de 21 de abril de 1944, artigo 17; Constituição da Quinta República (1958); acordos de Évian (18 de março de 1962).

## Links verificados

Todos os endereços abaixo foram retornados por busca e abertos com sucesso na verificação desta ampliação; nenhum foi construído ou abreviado.

- Olympe de Gouges, *Declaração dos direitos da mulher e da cidadã* (1791), texto integral — Assembleia Nacional: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/revolution-francaise/declaration-des-droits-de-la-femme-et-de-la-citoyenne-olympe-de-gouges
- Abolições da escravidão de 1794 e 1848 — Assembleia Nacional: https://www2.assemblee-nationale.fr/14/evenements/2016/abolition-de-l-esclavage-1794-et-1848
- *Code Noir* (1685), texto integral: https://fr.wikisource.org/wiki/Code_noir/1685
- Benjamin Constant, *Da liberdade dos antigos comparada à dos modernos* (1819), texto integral: https://www.panarchy.org/constant/liberte.1819.html
- Alexis de Tocqueville, *O Antigo Regime e a Revolução*, texto integral: https://fr.wikisource.org/wiki/L%E2%80%99Ancien_R%C3%A9gime_et_la_R%C3%A9volution/Texte_entier
- Lei de separação das Igrejas e do Estado (9 de dezembro de 1905) — Assembleia Nacional: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/troisieme-republique/la-loi-de-separation-des-eglises-et-de-l-etat
- Acesso das mulheres ao direito de voto (ordenança de 21 de abril de 1944) — Assembleia Nacional: https://www.assemblee-nationale.fr/dyn/histoire-et-patrimoine/deuxieme-guerre-mondiale/l-accession-des-femmes-au-droit-de-vote
- Acordos de Évian (1962), texto oficial registrado na Organização das Nações Unidas: https://treaties.un.org/doc/Publication/UNTS/Volume%20507/volume-507-I-7395-French.pdf

## Referências

BAUBÉROT, Jean. **Laïcité 1905-2005, entre passion et raison**. Paris: Seuil, 2004.

BLANCHARD, Pascal et al. **Culture coloniale en France: de la Révolution française à nos jours**. Paris: CNRS Éditions; Autrement, 2008.

BRANCHE, Raphaëlle. **La torture et l'armée pendant la guerre d'Algérie, 1954-1962**. Paris: Gallimard, 2001.

CONKLIN, Alice L. **A mission to civilize: the republican idea of empire in France and West Africa, 1895-1930**. Stanford: Stanford University Press, 1997.

CONSTANT, Benjamin. **De la liberté des anciens comparée à celle des modernes**. Paris: Athénée royal, 1819. Discurso.

COOPER, Frederick. **Citizenship between empire and nation: remaking France and French Africa, 1945-1960**. Princeton: Princeton University Press, 2014.

CRAIUTU, Aurelian. **Liberalism under siege: the political thought of the French doctrinaries**. Lanham: Lexington Books, 2003.

DELUERMOZ, Quentin. **Commune(s), 1870-1871: une traversée des mondes au XIXe siècle**. Paris: Seuil, 2020.

DUBOIS, Laurent. **Avengers of the New World: the story of the Haitian Revolution**. Cambridge: Belknap Press of Harvard University Press, 2004.

DUBY, Georges; PERROT, Michelle (org.). **Histoire des femmes en Occident**. Paris: Plon, 1991. 5 v.

FOURASTIÉ, Jean. **Les Trente Glorieuses, ou la révolution invisible de 1946 à 1975**. Paris: Fayard, 1979.

FRANÇA. **Code Noir**: édit du roi touchant la discipline des esclaves nègres des îles de l'Amérique française. Versalhes, março de 1685.

FRANÇA. **Loi du 9 décembre 1905 concernant la séparation des Églises et de l'État**. Paris, 1905.

FRANÇA. **Ordonnance du 21 avril 1944 portant organisation des pouvoirs publics en France après la Libération**, artigo 17. Argel, 1944.

FRANÇA; ARGÉLIA. **Accords d'Évian**: déclarations adoptées le 19 mars 1962 à l'issue des pourparlers d'Évian. Évian-les-Bains, 18 mar. 1962.

FURET, François. **Penser la Révolution française**. Paris: Gallimard, 1978.

GEGGUS, David Patrick. **Haitian revolutionary studies**. Bloomington: Indiana University Press, 2002.

GODINEAU, Dominique. **Citoyennes tricoteuses: les femmes du peuple à Paris pendant la Révolution française**. Aix-en-Provence: Alinéa, 1988.

GOUGES, Olympe de. **Déclaration des droits de la femme et de la citoyenne**. Paris, 1791.

GREER, Donald. **The incidence of the Terror during the French Revolution: a statistical interpretation**. Cambridge: Harvard University Press, 1935.

HUNT, Lynn. **Inventing human rights: a history**. New York: W. W. Norton, 2007.

JAUME, Lucien. **L'individu effacé, ou le paradoxe du libéralisme français**. Paris: Fayard, 1997.

JOLY, Laurent. **Vichy dans la « solution finale »: histoire du Commissariat général aux questions juives, 1941-1944**. Paris: Grasset, 2006.

KLARSFELD, Serge. **Le Mémorial de la déportation des Juifs de France**. Paris: Beate et Serge Klarsfeld, 1978.

MARRUS, Michael R.; PAXTON, Robert O. **Vichy France and the Jews**. New York: Basic Books, 1981.

MARTIN, Jean-Clément. **Violence et Révolution: essai sur la naissance d'un mythe national**. Paris: Seuil, 2006.

OFFEN, Karen. **European feminisms, 1700-1950: a political history**. Stanford: Stanford University Press, 2000.

PAXTON, Robert O. **Vichy France: old guard and new order, 1940-1944**. New York: Alfred A. Knopf, 1972.

PORTIER, Philippe. **L'État et les religions en France: une sociologie historique de la laïcité**. Rennes: Presses universitaires de Rennes, 2016.

ROUGERIE, Jacques. **Paris insurgé: la Commune de 1871**. Paris: Gallimard, 2004.

SAADA, Emmanuelle. **Les enfants de la colonie: les métis de l'Empire français entre sujétion et citoyenneté**. Paris: La Découverte, 2007.

SCOTT, Joan Wallach. **Only paradoxes to offer: French feminists and the rights of man**. Cambridge: Harvard University Press, 1996.

STORA, Benjamin. **La gangrène et l'oubli: la mémoire de la guerre d'Algérie**. Paris: La Découverte, 1991.

THÉNAULT, Sylvie. **Une drôle de justice: les magistrats dans la guerre d'Algérie**. Paris: La Découverte, 2001.

TOCQUEVILLE, Alexis de. **De la démocratie en Amérique**. Paris: Charles Gosselin, 1835. 2 v.

TOCQUEVILLE, Alexis de. **L'Ancien Régime et la Révolution**. Paris: Michel Lévy frères, 1856.

TOMBS, Robert. **The Paris Commune, 1871**. London: Longman, 1999.

WILDER, Gary. **The French imperial nation-state: negritude and colonial humanism between the two World Wars**. Chicago: University of Chicago Press, 2005.
`
  },
  105: {
    topicId: 105,
    title: 'INVESTIGAÇÃO AVANÇADA',
    subtitle: 'Questões para pesquisa e aprofundamento: Materialismo Histórico, Crítica Cultural e Epistemologia',
    questionsSummary: [
      'O materialismo histórico pressupõe que a economia determina integralmente a sociedade?',
      'A infraestrutura econômica é suficiente para explicar a permanência das sociedades capitalistas?',
      'A hegemonia cultural é uma ampliação legítima do materialismo histórico?',
      'A Escola de Frankfurt abandonou a crítica da economia política?',
      'A linguagem pode controlar o pensamento?',
      'O controle dos meios de produção intelectual pode ser tão importante quanto o controle dos meios de produção material?',
      'O marxismo do século XX preservou a teoria econômica de Marx?',
      'Kołakowski demonstrou que o marxismo se tornou apenas uma crítica cultural?',
      'A queda da União Soviética representou o fim do marxismo?',
      'O conceito de ideologia pode ser utilizado para analisar qualquer divergência política?',
      "O que os Grundrisse revelam sobre o método de Marx que O Capital não mostra sozinho?",
      "Fetichismo da mercadoria é ilusão subjetiva ou forma social objetiva?",
      "Acumulação primitiva foi apenas a pré-história do capitalismo ou processo permanente ligado ao colonialismo?",
      "Marx foi um pensador eurocêntrico e unilinear? O que muda com o “Marx global” e a carta a Zasulich?",
      "Onde estão as mulheres em Marx — e o que a teoria da reprodução social acrescenta sem apagar autoras anteriores?",
      "Marx era “produtivista” antiecológico ou pensou o metabolismo entre sociedade e natureza?",
      "Crises capitalistas e tendência de queda da taxa de lucro: lei demonstrada, tendência contestada ou metáfora?",
      "O que a Comuna de Paris ensinou a Marx sobre a forma política da emancipação?",
      "Segunda Internacional e revisionismo: Bernstein refutou Marx ou o atualizou?",
      "Depois de Althusser, do marxismo analítico e de 2008, o que resta de Marx como programa de pesquisa?"
    ],
    fundamentalReferences: [
      { authorAndWork: 'Karl Marx & Friedrich Engels — A Ideologia Alemã e Prefácio de 1859', relatedQuestions: '1, 6 e 10' },
      { authorAndWork: 'Antonio Gramsci — Cadernos do Cárcere (Hegemonia e Sociedade Civil)', relatedQuestions: '1, 2 e 3' },
      { authorAndWork: 'Max Horkheimer & Theodor W. Adorno — Dialética do Esclarecimento', relatedQuestions: '2 e 4' },
      { authorAndWork: 'Leszek Kołakowski — Main Currents of Marxism', relatedQuestions: '7, 8 e 9' },
      { authorAndWork: 'John A. Lucy / Chong & Druckman / Amsalem & Zoizner — Pesquisas sobre Linguagem e Framing', relatedQuestions: '5 e 6' },
      { authorAndWork: "Karl Marx — Grundrisse (1857-1858) e O Capital, Livros I e III", relatedQuestions: '11, 12, 13 e 17' },
      { authorAndWork: "Karl Marx — Carta a Vera Zasulich (1881) e escritos sobre Índia e Irlanda", relatedQuestions: '13 e 14' },
      { authorAndWork: "Clara Zetkin, Alexandra Kollontai, Lise Vogel, Silvia Federici, Nancy Fraser e Tithi Bhattacharya — Reprodução social", relatedQuestions: '15' },
      { authorAndWork: "John Bellamy Foster e Kohei Saito — Ecologia e metabolismo", relatedQuestions: '16' },
      { authorAndWork: "Karl Marx — A Guerra Civil na França (1871)", relatedQuestions: '18' },
      { authorAndWork: "Eduard Bernstein, Karl Kautsky e Rosa Luxemburgo — Segunda Internacional e revisionismo", relatedQuestions: '19' },
      { authorAndWork: "Louis Althusser, marxismo analítico e recepções pós-2008", relatedQuestions: '20' }
    ],
    rawText: `# INVESTIGAÇÃO AVANÇADA
## Questões para pesquisa e aprofundamento

### 1. O materialismo histórico pressupõe que a economia determina integralmente a sociedade?

A formulação clássica de Marx estabelece a centralidade das condições materiais de existência.

Entretanto, a história apresenta situações nas quais religião, política, nacionalismo e instituições culturais parecem exercer influência independente sobre o desenvolvimento econômico.

A questão consiste em investigar se a relação entre infraestrutura e superestrutura deve ser entendida como determinação unilateral ou como condicionamento recíproco.

**Autores para investigação:** Marx, Engels, Gramsci, Raymond Williams e Perry Anderson.

### 2. A infraestrutura econômica é suficiente para explicar a permanência das sociedades capitalistas?

A existência de crises econômicas não produz necessariamente revoluções.

Sociedades podem atravessar desemprego, desigualdade e conflitos sem experimentar uma transformação revolucionária.

É necessário investigar os mecanismos institucionais e culturais que contribuem para a estabilidade social.

**Autores:** Gramsci, Adorno, Horkheimer e Marcuse.

### 3. A hegemonia cultural é uma ampliação legítima do materialismo histórico?

Gramsci procurou compreender como grupos sociais exercem direção política e moral, construindo consentimento.

A pergunta consiste em saber se esse conceito desenvolve elementos já presentes em Marx ou se representa uma transformação epistemológica significativa.

**Autores:** Marx, Gramsci, Perry Anderson e Stuart Hall.

### 4. A Escola de Frankfurt abandonou a crítica da economia política?

Horkheimer e Adorno investigaram a cultura de massas, a racionalidade instrumental e as formas de dominação.

A ampliação dos objetos de estudo pode ser interpretada como abandono da economia ou como uma tentativa de explicar fenômenos que a economia, isoladamente, não conseguia esclarecer.

**Autores:** Horkheimer, Adorno, Marcuse, Martin Jay e autores contemporâneos de teoria crítica.

### 5. A linguagem pode controlar o pensamento?

A linguagem influencia a maneira como os indivíduos organizam experiências, classificam objetos e interpretam acontecimentos.

Entretanto, influência não significa determinação absoluta.

É necessário investigar empiricamente os efeitos do vocabulário, das metáforas, dos enquadramentos e da repetição de mensagens.

**Autores e pesquisas:** John Lucy; Phillip Wolff; Kevin Holmes; Dennis Chong; James Druckman; Eran Amsalem; Alon Zoizner.

### 6. O controle dos meios de produção intelectual pode ser tão importante quanto o controle dos meios de produção material?

Marx e Engels relacionaram os meios de produção material à capacidade de influência sobre a produção intelectual.

O desenvolvimento posterior dos meios de comunicação, da publicidade, da televisão e das plataformas digitais ampliou esse problema.

A investigação deve considerar propriedade dos meios de comunicação, financiamento, concentração empresarial, acesso à informação e liberdade de expressão.

### 7. O marxismo do século XX preservou a teoria econômica de Marx?

É necessário diferenciar:
- crítica marxista da economia política;
- experiências de planejamento central;
- partidos comunistas;
- marxismo universitário;
- correntes culturais e filosóficas.

Não se deve presumir que todas essas tradições tenham desenvolvido a mesma teoria econômica.

### 8. Kołakowski demonstrou que o marxismo se tornou apenas uma crítica cultural?

A obra de Kołakowski apresenta uma reconstrução histórica das correntes marxistas e uma crítica ao desenvolvimento do comunismo.

Entretanto, sua posição não deve ser reduzida à tese de que o marxismo simplesmente abandonou a economia e migrou para a cultura.

É necessário investigar seus argumentos sobre filosofia, religião, liberdade, totalitarismo e responsabilidade moral.

### 9. A queda da União Soviética representou o fim do marxismo?

A dissolução da União Soviética demonstrou a crise histórica de um modelo específico de organização política e econômica.

Entretanto, o marxismo continuou existindo em diferentes tradições intelectuais, políticas e acadêmicas.

A questão consiste em distinguir a crise do socialismo soviético da continuidade de correntes marxistas não vinculadas àquele modelo estatal.

### 10. O conceito de ideologia pode ser utilizado para analisar qualquer divergência política?

Se toda discordância for classificada como expressão de uma ideologia, o conceito corre o risco de perder precisão.

É necessário estabelecer critérios para distinguir influência social, erro factual, interesse econômico, interpretação legítima e manipulação deliberada.

Essa questão é fundamental para impedir que a crítica ideológica se transforme em instrumento de desqualificação de qualquer posição contrária.

---

# INVESTIGAÇÃO AVANÇADA — Ampliação
## Capítulo 5: Marx (tópico 105) — respostas desenvolvidas às questões 1 a 20

> **Nota editorial sobre a triplicação Gramsci/Frankfurt/Kołakowski.** O arco Gramsci–Escola de Frankfurt–Kołakowski aparece hoje em três lugares do capítulo: no Ensaio Acadêmico (oculto, sem exclusão de dados ou código, para poder voltar), nesta aba Investigação Avançada e na aba vizinha Virada. Nada deve ser excluído por causa dessa repetição. A função de cada ocorrência é distinta e deve ser explicitada ao leitor: no Ensaio, o arco sustenta uma tese argumentativa contínua; na Virada, ele marca uma inflexão histórica da recepção de Marx no século XX; aqui, na Investigação, ele vira problema de pesquisa, com pergunta, resposta analítica, consenso, debate e fontes para conferir. Lida assim, a triplicação não é redundância a apagar, mas três usos do mesmo material — argumento, narrativa de virada e investigação — que se reforçam quando a diferença de função fica nomeada. As questões 11 a 20, novas, corrigem o desequilíbrio anterior: a aba deixava de cobrir o capítulo expandido inteiro e duplicava sobretudo a aba vizinha; agora passa a investigar também método, forma-mercadoria, acumulação primitiva, Marx global, mulheres, ecologia, crises, Comuna, Segunda Internacional e recepções contemporâneas.

> **Nota sobre citações com página divergente.** Quando uma citação atribuída a Marx ou a um intérprete circula com página que varia conforme a edição, a tradução ou a coletânea — situação frequente em *O Capital*, nos *Cadernos do Cárcere* e em antologias —, ela não deve ser reproduzida como citação direta com página precisa. O procedimento adotado nesta ampliação é convertê-la em **síntese atribuída**: paráfrase fiel, com citação indireta no padrão ABNT (AUTOR, ano), sem página inventada e sem aspas que simulem literalidade não conferida na edição citada. Citação direta só cabe quando a edição, o tradutor e a página foram efetivamente verificados. Essa regra protege o leitor contra precisão falsa e mantém rastreável a responsabilidade intelectual de cada tese.

## Parte A — Respostas desenvolvidas às dez questões existentes

### 1. O materialismo histórico pressupõe que a economia determina integralmente a sociedade?

Não, se “determina integralmente” significar causalidade unilateral e imediata. No Prefácio de 1859, fonte primária central, Marx sustenta que as relações de produção constituem a estrutura econômica sobre a qual se eleva uma superestrutura jurídica e política, e que o modo de produção da vida material condiciona o processo social, político e intelectual (MARX, 1859). Condicionar não é ditar cada conteúdo: religião, direito e nacionalismo têm história própria, eficácia própria e podem retardar, acelerar ou deformar processos econômicos. Engels, em cartas tardias muito citadas pela literatura, corrigiu leituras mecanicistas feitas em nome de Marx, insistindo na ação recíproca entre os fatores, ainda que mantendo a primazia explicativa, em última instância, da produção e reprodução da vida real. O consenso atual entre historiadores do pensamento é recusar tanto o economicismo vulgar quanto o idealismo invertido: a economia delimita o campo de possibilidades, distribui recursos e interesses, mas não escreve sozinha a forma política ou cultural concreta. O debate permanece sobre o peso dessa primazia — forte em leituras estruturais, mais mediado em Gramsci e Raymond Williams —, não sobre a existência de mediações (ANDERSON, 1976; WILLIAMS, 1977).

### 2. A infraestrutura econômica é suficiente para explicar a permanência das sociedades capitalistas?

Não. Crises, desemprego e desigualdade não geram automaticamente ruptura, porque a reprodução capitalista é também institucional e cultural: Estado, direito, escola, família, mídia, sindicatos integrados, crédito ao consumo e promessas de mobilidade amortecem o conflito e fragmentam os sujeitos que poderiam contestá-lo. Gramsci formulou esse problema ao distinguir dominação coercitiva e direção hegemônica na sociedade civil (GRAMSCI, 1971); Horkheimer e Adorno, por outra via, analisaram a indústria cultural como integração administrada do dissenso (HORKHEIMER; ADORNO, 1947); Marcuse descreveu a dessublimação repressiva e a unidimensionalidade das sociedades industriais avançadas (MARCUSE, 1964). Isso não torna a economia irrelevante: sem acumulação, lucro e reprodução da força de trabalho não há ordem capitalista a estabilizar. A explicação suficiente é, portanto, de dois níveis — contradições econômicas que produzem instabilidade recorrente e mecanismos políticos e culturais que a administram sem resolvê-la. O debate é sobre o equilíbrio entre coerção, consentimento e integração material pelo consumo e pelo bem-estar, variável por país e período, e não redutível a uma fórmula única (ANDERSON, 1976).

### 3. A hegemonia cultural é uma ampliação legítima do materialismo histórico?

É uma ampliação legítima e, para muitos intérpretes, necessária, desde que não se desligue da estrutura de classes. Gramsci, nos *Cadernos do Cárcere*, fonte primária escrita na prisão fascista, entende hegemonia como direção intelectual e moral exercida por um grupo sobre aliados e subordinados, combinando consentimento na sociedade civil e coerção estatal em reserva (GRAMSCI, 1971). Há antecedentes em Marx: a crítica da ideologia em *A Ideologia Alemã*, o fetichismo da mercadoria e a análise das formas de consciência correspondentes a relações sociais determinadas já indicavam que a dominação precisa aparecer como natural ou universal. Perry Anderson mostrou, porém, que Gramsci desloca o centro de gravidade para a política e a cultura de modo original, em resposta ao fracasso revolucionário no Ocidente (ANDERSON, 1976); Stuart Hall depois estendeu o conceito à raça, ao gênero e aos meios de comunicação, com risco de diluição denunciado por críticos. O consenso é tratar hegemonia como desenvolvimento criativo, não como simples exegese de Marx; o debate é até onde ela pode viajar sem perder o ancoradouro na produção e no Estado.

### 4. A Escola de Frankfurt abandonou a crítica da economia política?

Não abandonou; deslocou seu centro e, nas gerações seguintes, parte dela o fez. O Instituto de Pesquisa Social nasceu com programa interdisciplinar de materialismo histórico, e Horkheimer definiu a teoria crítica contra a teoria tradicional justamente por vincular conhecimento e emancipação social (HORKHEIMER, 1937). *Dialética do Esclarecimento*, de Horkheimer e Adorno, já concentra-se na razão instrumental, no mito e na indústria cultural, com a economia política presente mais como pressuposto da dominação do que como análise do valor e da acumulação (HORKHEIMER; ADORNO, 1947). Martin Jay reconstrói essa trajetória como resposta ao fascismo, ao stalinismo e à integração da classe trabalhadora ocidental (JAY, 1973). Críticos marxistas veem aí recuo da crítica da economia política para a filosofia da cultura; defensores respondem que, sem teoria da subjetividade e da cultura de massas, o marxismo não explicava a obediência em sociedades prósperas. A formulação mais precisa é: Frankfurt ampliou o objeto e afrouxou o vínculo com *O Capital*; Habermas e Honneth, depois, reformularam a teoria crítica em chave comunicativa e do reconhecimento, afastando-se ainda mais da teoria do valor.

### 5. A linguagem pode controlar o pensamento?

Pode influenciar fortemente; controlar integralmente, a evidência não sustenta. A hipótese forte de determinação linguística do pensamento, associada a leituras populares de Sapir e Whorf, foi amplamente revista: John Lucy e pesquisas posteriores em psicologia cognitiva mostram efeitos reais, porém específicos e moderados, do vocabulário e das categorias gramaticais sobre atenção, memória e classificação, sem aprisionar conceitos que a língua não nomeia (LUCY, 1992). Na ciência política, a literatura sobre *framing* — Chong e Druckman são referências centrais — demonstra que enquadramentos alteram preferências e saliência de atributos, mas seu efeito depende de competição entre enquadramentos, conhecimento prévio e credibilidade da fonte (CHONG; DRUCKMAN, 2007). Amsalem e Zoizner acrescentam que repetições e correções têm limites e nem sempre revertem crenças. Para o capítulo, a conclusão analítica é dupla: contra o determinismo linguístico ingênuo, palavras não são jaulas; contra o liberalismo ingênuo, quem nomeia o problema — “flexibilização”, “austeridade”, “invasão” — disputa o terreno em que ele será pensado. Linguagem é campo de hegemonia, não mecanismo de controle total.

### 6. O controle dos meios de produção intelectual pode ser tão importante quanto o controle dos meios de produção material?

Pode ser decisivo para a forma da dominação, sem substituir a base material que o financia. Em *A Ideologia Alemã*, fonte primária, Marx e Engels ligam as ideias dominantes de uma época à classe que dispõe dos meios de produção material e, com eles, dos meios de produção intelectual (MARX; ENGELS, 1846). Imprensa concentrada, rádio, televisão e, hoje, plataformas digitais com algoritmos opacos ampliam essa assimetria: definem visibilidade, agenda e reputação em escala antes impossível. Contudo, propriedade de mídia é ela mesma propriedade capitalista, dependente de publicidade, crédito, infraestrutura e regulação estatal; e audiências não são tábulas rasas, como mostram estudos de recepção desde Stuart Hall. A resposta equilibrada é de complementaridade assimétrica: sem meios materiais não há império de comunicação duradouro, mas, em sociedades midiatizadas, perder a disputa simbólica pode inviabilizar qualquer projeto de transformação material. Investigar o tema exige dados com método e fonte — concentração de propriedade, financiamento, alcance medido —, e não apenas denúncia genérica de “manipulação”.

### 7. O marxismo do século XX preservou a teoria econômica de Marx?

Preservou de modo desigual, e em alguns ramos a substituiu. É indispensável separar tradições: a crítica da economia política continuou em autores como Rosa Luxemburgo, Rudolf Hilferding, Henryk Grossmann, Paul Sweezy e, depois, Ernest Mandel e a escola da regulação; os partidos comunistas e os Estados de planejamento central converteram Marx, muitas vezes, em doutrina oficial de industrialização, com a teoria do valor marginalizada ou ritualizada; o marxismo universitário ocidental privilegiou filosofia, cultura e política, como diagnosticou Perry Anderson ao mapear o “marxismo ocidental” (ANDERSON, 1976). Kołakowski, em *Main Currents of Marxism*, reconstrói essa dispersão como história de correntes que selecionam partes distintas do legado (KOŁAKOWSKI, 1978). Portanto, nem preservação integral nem abandono simples: houve continuidade forte onde a pergunta era acumulação, crise e imperialismo, e enfraquecimento onde a pergunta virou legitimação de Estado ou crítica cultural sem economia. A investigação correta compara problema, método e uso de *O Capital* em cada tradição, em vez de julgar “o marxismo” como bloco único.

### 8. Kołakowski demonstrou que o marxismo se tornou apenas uma crítica cultural?

Não demonstrou isso, porque essa não é, em rigor, a tese dele. Leszek Kołakowski, filósofo polonês dissidente, escreveu *Main Currents of Marxism* como história crítica das correntes marxistas, dos fundadores ao século XX, argumentando que o marxismo contém tensões internas — entre determinismo histórico e práxis, entre ciência e utopia — que, combinadas ao poder estatal, favoreceram o totalitarismo (KOŁAKOWSKI, 1978). Sua crítica é filosófica, moral e política, não a constatação sociológica de que restou só cultura. Reduzi-lo a essa fórmula apaga o que ele efetivamente discute: religião, liberdade, responsabilidade e a pretensão de conhecimento total da história. Também é preciso registrar o debate: historiadores contestam sua leitura de Marx como fonte direta do stalinismo e sua seleção de correntes, enquanto outros valorizam sua erudição e sua defesa da sociedade aberta. Para a aba, Kołakowski deve entrar como intérprete poderoso e contestado, não como veredito final; e a migração parcial de parte do marxismo ocidental para a cultura é tese melhor atribuída a Anderson do que a ele.

### 9. A queda da União Soviética representou o fim do marxismo?

Representou o fim de um modelo histórico específico — o socialismo de Estado soviético e seu campo —, não o fim de todas as tradições que se reivindicam marxistas. A dissolução da URSS em 1991 refutou, na prática, a pretensão de que o planejamento central burocrático, o partido único e a supressão do dissenso realizassem a emancipação prometida; qualquer marxismo posterior precisa responder por esse fracasso, sem evasivas. Ao mesmo tempo, correntes que já criticavam a URSS em nome de Marx — conselhistas, trotskistas dissidentes, marxismo ocidental, feminismo marxista, ecologia marxista — continuaram, e a crise financeira de 2008 reacendeu o interesse acadêmico e editorial por *O Capital*, fato amplamente registrado pela literatura sobre a recepção contemporânea. Eric Hobsbawm, historiador marxista, tratou o século XX como era de extremos encerrada com a Guerra Fria, sem decretar o esgotamento analítico de Marx (HOBSBAWM, 1994). O consenso é distinguir três planos: colapso de um regime, crise de um projeto político e permanência, transformada, de uma tradição intelectual. Confundir os três é erro simétrico ao de negar o colapso.

### 10. O conceito de ideologia pode ser utilizado para analisar qualquer divergência política?

Não sem perder precisão e virar instrumento de desqualificação. Em Marx e Engels, ideologia não é sinônimo de opinião errada: é forma de consciência socialmente produzida que apresenta interesses particulares como universais e inverte a relação entre vida material e ideias (MARX; ENGELS, 1846). Para aplicar o conceito com rigor é preciso demonstrar, caso a caso, a ligação entre uma representação, uma posição social e um efeito de ocultação ou legitimação — e admitir explicações rivais: erro factual, informação incompleta, divergência legítima de valores, interesse declarado sem disfarce. Terry Eagleton mapeou a polissemia do termo e alertou contra seu uso como insulto universal (EAGLETON, 1991); a Stanford Encyclopedia of Philosophy sublinha que o próprio corpus de Marx não oferece uma teoria sistemática e fechada da ideologia, o que exige cautela adicional. Critério prático para a investigação: quem chama tudo de ideologia deve dizer o que contaria como não ideológico; sem esse contraste, o conceito explica tudo e, portanto, não explica nada. Crítica ideológica forte é a que pode falhar diante da evidência.

## Parte B — Novas questões 11 a 20: o capítulo expandido inteiro

### 11. O que os *Grundrisse* revelam sobre o método de Marx que *O Capital* não mostra sozinho?

Revelam o laboratório. Os *Grundrisse*, manuscritos de 1857-1858 publicados postumamente, contêm a “Introdução” em que Marx formula seu método: partir de abstrações simples e determinadas — valor, dinheiro, capital — e ascender ao concreto como unidade de múltiplas determinações, em vez de começar por um todo caótico como “população” (MARX, 1857). Ali também aparecem o fragmento sobre as máquinas, a discussão do tempo disponível e as formas pré-capitalistas, temas que *O Capital* desenvolve de modo mais enxuto ou desloca. Marcello Musto e outros editores e historiadores dos manuscritos mostram que ler os *Grundrisse* corrige duas imagens opostas: a do Marx apenas economista do livro I e a do Marx filósofo hegeliano sem economia. O consenso é tratá-los como fonte primária indispensável, mas não como obra acabada que revoga *O Capital*: são rascunhos de pesquisa, com hipóteses abandonadas e formulações provisórias. O debate metodológico — dialética da forma-valor, abstração real, relação com Hegel — continua aberto entre escolas como a *Neue Marx-Lektüre* e leituras historicistas.

### 12. Fetichismo da mercadoria é ilusão subjetiva ou forma social objetiva?

É forma social objetiva que produz aparência necessária. Na seção sobre o fetichismo, capítulo I de *O Capital*, fonte primária, Marx argumenta que, na produção de mercadorias, relações sociais entre pessoas assumem a forma fantástica de relações entre coisas: o valor parece propriedade natural do produto, e não expressão de trabalho social (MARX, 1867). Não se trata de engano que uma boa explicação dissolva, porque os agentes precisam agir segundo preços, salários e lucros que efetivamente os comandam; saber a teoria não suspende a coerção do mercado. Isaac Rubin e, depois, Moishe Postone desenvolveram essa leitura ao ligar fetichismo, abstração real e dominação impessoal do capital (POSTONE, 1993). Leituras mais fracas reduzem fetichismo a consumismo ou a adoração de marcas — fenômeno real, mas derivado. O ponto analítico forte é outro: a sociedade capitalista é governada por formas que os próprios homens produzem e que se voltam contra eles como poder estranho. O debate atual é se essa dominação abstrata basta para explicar também dominações concretas de raça, gênero e nação, ou se precisa ser articulada a elas.

### 13. Acumulação primitiva foi apenas a pré-história do capitalismo ou processo permanente ligado ao colonialismo?

Em Marx, é sobretudo a gênese histórica violenta do capitalismo — expropriação dos camponeses, cercamentos, legislação sanguinária, tráfico de escravizados, saque colonial — narrada na parte final do livro I de *O Capital* contra a fábula liberal da poupança originária (MARX, 1867). Rosa Luxemburgo, em *A Acumulação do Capital*, argumentou que o capitalismo precisa continuamente de meios não capitalistas para realizar mais-valia, deslocando a violência para a periferia colonial (LUXEMBURGO, 1913). David Harvey reformulou o tema como “acumulação por espoliação”, processo permanente de privatizações e expropriações também no centro (HARVEY, 2003); Silvia Federici ligou acumulação primitiva à caça às bruxas e ao controle do corpo das mulheres (FEDERICI, 2004). O consenso historiográfico reconhece o papel constitutivo, e não externo, da escravidão atlântica e do colonialismo na formação do capitalismo moderno, embora debata pesos relativos e cronologias por região. Números sobre tráfico e mortalidade só devem entrar com faixa, método e fonte demográfica explicitados, nunca como cifra solta de efeito retórico.

### 14. Marx foi um pensador eurocêntrico e unilinear? O que muda com o “Marx global” e a carta a Zasulich?

A imagem do Marx unilinear — todas as sociedades obrigadas a repetir as etapas europeias — não resiste aos textos tardios. Na carta a Vera Zasulich, de 8 de março de 1881, fonte primária, Marx restringe expressamente a “inevitabilidade histórica” da expropriação camponesa aos países da Europa ocidental e admite que a comuna rural russa, removidas as influências destrutivas, poderia ser ponto de apoio de regeneração social sem passar pelo capitalismo (MARX, 1881). Os rascunhos dessa carta, os cadernos etnológicos e os estudos sobre Índia, Argélia, Irlanda e escravidão nas Américas sustentam a pesquisa sobre o “Marx global” de autores como Kevin Anderson e Marcello Musto, que mostram um pensamento em revisão permanente diante de sociedades não europeias. Isso não absolve tudo: textos jornalísticos dos anos 1850 sobre a Índia contêm formulações hoje criticadas como eurocêntricas, e o debate é justamente sobre evolução, tensão e limites. A conclusão rigorosa é de movimento: do esquema mais geral do Prefácio de 1859 à multilinearidade tardia, Marx corrigiu a si mesmo — e intérpretes que o congelam numa etapa só, apologistas ou detratores, perdem o objeto.

### 15. Onde estão as mulheres em Marx — e o que a teoria da reprodução social acrescenta sem apagar autoras anteriores?

Estão presentes de modo desigual: Marx analisa trabalho fabril feminino e infantil, salário e família operária, mas não desenvolve teoria sistemática da opressão das mulheres nem do trabalho doméstico não pago. Quem primeiro formula o problema dentro do marxismo são autoras e militantes: Clara Zetkin organiza o movimento de mulheres socialistas e defende sua autonomia relativa; Alexandra Kollontai, em textos sobre a nova moral e a família, liga emancipação feminina à socialização do trabalho doméstico; Rosa Luxemburgo articula acumulação, militarismo e reprodução da vida social. Lise Vogel, em *Marxism and the Oppression of Women*, propõe teoria unitária centrada na reprodução da força de trabalho (VOGEL, 1983); Silvia Federici reconstrói a transição capitalista pelo corpo e pelo trabalho reprodutivo (FEDERICI, 2004); Nancy Fraser analisa a crise do cuidado como contradição do capitalismo financeirizado (FRASER, 2016); Tithi Bhattacharya organiza a teoria da reprodução social como mapa da totalidade que produz trabalhadores e vida, não só mercadorias (BHATTACHARYA, 2017). O consenso feminista-marxista é que sem reprodução social não há força de trabalho nem acumulação; o debate é sobre autonomia do patriarcado frente ao capital e sobre raça e migração no cuidado global.

### 16. Marx era “produtivista” antiecológico ou pensou o metabolismo entre sociedade e natureza?

A acusação de produtivismo simples não se sustenta, embora Marx não seja um ecologista contemporâneo. Em *O Capital*, o trabalho é descrito como metabolismo (*Stoffwechsel*) entre homem e natureza, e a agricultura capitalista é criticada por esgotar o solo e romper o ciclo de nutrientes entre cidade e campo, sob influência do químico Justus von Liebig (MARX, 1867). John Bellamy Foster reconstruiu essa “fenda metabólica” como núcleo de uma ecologia marxista (FOSTER, 2000); Kohei Saito, a partir dos cadernos de ciências naturais do Marx tardio, reforçou a centralidade do metabolismo e da sustentabilidade no projeto inacabado (SAITO, 2017). Críticos observam limites reais: confiança no desenvolvimento das forças produtivas, pouca teoria da energia e dos limites planetários nos termos atuais. A posição analítica equilibrada distingue três coisas: crítica marxiana da devastação capitalista do solo e do trabalhador; ausência de um programa ecológico acabado; e fecundidade posterior do conceito de metabolismo para pensar crise climática como crise da reprodução social e natural. Anacronismo apologético e anacronismo condenatório erram pelo mesmo motivo.

### 17. Crises capitalistas e tendência de queda da taxa de lucro: lei demonstrada, tendência contestada ou metáfora?

É tendência formulada com contratendências, não profecia de calendário. No livro III de *O Capital*, editado por Engels a partir de manuscritos, Marx sustenta que o aumento da composição orgânica do capital — mais máquinas e matérias-primas por trabalhador — pressiona a taxa de lucro, ao mesmo tempo em que eleva a exploração, barateia elementos do capital constante e abre mercados, contrariando a queda (MARX, 1894). Daí nasceram debates clássicos: a polêmica da transformação de valores em preços, a crítica de Ladislaus von Bortkiewicz, as teorias do subconsumo e da desproporção, e a leitura de Henryk Grossmann sobre o colapso. Medir taxa de lucro exige definir numerador, denominador, tratamento de setores improdutivos, preços históricos ou de reposição — escolhas de método que produzem séries divergentes, razão pela qual nenhum número deve ser citado sem faixa, método e fonte. O consenso entre economistas marxistas contemporâneos é mais modesto que o de 1900: crises são recorrentes e endógenas ao capitalismo, mas sua causa principal — lucratividade, demanda efetiva, financeirização, esgotamento de regime de acumulação — permanece em disputa aberta, inclusive após 2008.

### 18. O que a Comuna de Paris ensinou a Marx sobre a forma política da emancipação?

Ensinou que não basta tomar o Estado existente; é preciso transformá-lo. Em *A Guerra Civil na França*, endereço à Internacional de 1871, fonte primária, Marx lê a Comuna como forma política enfim descoberta para a emancipação do trabalho: conselheiros eleitos e revogáveis, salário de operário para funcionários, milícia popular em lugar de exército permanente, separação entre Igreja e Estado e federação de comunas (MARX, 1871). A experiência durou cerca de dois meses, de março a maio de 1871, e foi esmagada pela repressão de Versalhes, com mortalidade cuja estimativa varia conforme método e fonte — por isso deve ser apresentada em faixa atribuída, não como número único. Engels, na introdução de 1891, chamou a Comuna de ditadura do proletariado, fórmula que gerou leituras muito distintas, do conselhismo ao leninismo de *O Estado e a Revolução*. Historiadores como Kristin Ross recuperaram a Comuna como laboratório de práticas igualitárias e internacionalistas, além do mito partidário (ROSS, 2015). O debate permanente é institucional: como combinar democracia direta, coordenação em escala e defesa contra a contrarrevolução sem reproduzir o aparelho que se queria abolir.

### 19. Segunda Internacional e revisionismo: Bernstein refutou Marx ou o atualizou?

Eduard Bernstein, em *Os Pressupostos do Socialismo*, sustentou que o capitalismo não caminhava para o colapso iminente, que as classes médias persistiam e que a democracia parlamentar abria via gradual ao socialismo — daí a fórmula de que o movimento é tudo, o objetivo final, nada (BERNSTEIN, 1899). Rosa Luxemburgo respondeu em *Reforma Social ou Revolução* que reformas sem horizonte de ruptura viram administração do capitalismo e que as contradições se aprofundavam sob a superfície da prosperidade (LUXEMBURGO, 1899). Karl Kautsky, guardião da ortodoxia, defendeu Marx com um evolucionismo que depois seria criticado por passividade. O desfecho histórico é conhecido: partidos da Segunda Internacional cresceram eleitoralmente, aprovaram créditos de guerra em 1914 e se dividiram entre reformismo e comunismo. Avaliar Bernstein exige separar prognóstico e estratégia: ele acertou ao notar adaptação capitalista e erro de prazos do colapso; seus críticos acertaram ao alertar que integração parlamentar sem poder social transforma o partido. O consenso historiográfico trata o revisionismo como primeira grande crise de identidade do marxismo, não como simples traição nem como refutação científica definitiva.

### 20. Depois de Althusser, do marxismo analítico e de 2008, o que resta de Marx como programa de pesquisa?

Resta um programa plural, sem ortodoxia única. Louis Althusser propôs leitura sintomal, sobredeterminação e autonomia relativa das instâncias, contra humanismo e historicismo, recolocando a estrutura no centro (ALTHUSSER, 1965); suas teses sobre ideologia e aparelhos de Estado influenciaram gerações, ao custo de funcionalismo denunciado por críticos. O marxismo analítico anglófono — Gerald Cohen, John Roemer, Jon Elster — tentou reconstruir materialismo histórico e teoria da exploração com ferramentas da filosofia analítica, da teoria dos jogos e da economia neoclássica, ganhando precisão e perdendo, segundo adversários, dialética e história (COHEN, 1978). Depois de 2008, a crise financeira, a desigualdade e a emergência climática reabriram *O Capital* para economistas, sociólogos e movimentos, com novas leituras da forma-valor, do comum, da reprodução social e do metabolismo. O que resta, portanto, não é um sistema fechado a aplicar, mas um conjunto de perguntas fortes — quem produz, quem apropria, que formas de dominação aparecem como naturais, como se reproduz a vida sob o capital — cuja fecundidade se mede problema a problema, com evidência e debate, e não por fidelidade declarada.

## Referências (obras novas citadas nesta ampliação)

ALTHUSSER, Louis. **Pour Marx**. Paris: François Maspero, 1965.

ANDERSON, Perry. **Considerations on Western Marxism**. London: New Left Books, 1976.

BERNSTEIN, Eduard. **Die Voraussetzungen des Sozialismus und die Aufgaben der Sozialdemokratie**. Stuttgart: J. H. W. Dietz, 1899.

BHATTACHARYA, Tithi (org.). **Social Reproduction Theory: Remapping Class, Recentering Oppression**. London: Pluto Press, 2017.

CHONG, Dennis; DRUCKMAN, James N. Framing theory. **Annual Review of Political Science**, Palo Alto, v. 10, p. 103-126, 2007.

COHEN, Gerald A. **Karl Marx's Theory of History: A Defence**. Oxford: Clarendon Press, 1978.

EAGLETON, Terry. **Ideology: An Introduction**. London: Verso, 1991.

FEDERICI, Silvia. **Caliban and the Witch: Women, the Body and Primitive Accumulation**. New York: Autonomedia, 2004.

FOSTER, John Bellamy. **Marx's Ecology: Materialism and Nature**. New York: Monthly Review Press, 2000.

FRASER, Nancy. Contradictions of capital and care. **New Left Review**, London, n. 100, p. 99-117, 2016.

GRAMSCI, Antonio. **Selections from the Prison Notebooks**. Edited and translated by Quintin Hoare and Geoffrey Nowell Smith. London: Lawrence & Wishart, 1971.

HARVEY, David. **The New Imperialism**. Oxford: Oxford University Press, 2003.

HOBSBAWM, Eric J. **Age of Extremes: The Short Twentieth Century, 1914-1991**. London: Michael Joseph, 1994.

HORKHEIMER, Max. Traditionelle und kritische Theorie. **Zeitschrift für Sozialforschung**, Paris, v. 6, n. 2, p. 245-294, 1937.

HORKHEIMER, Max; ADORNO, Theodor W. **Dialektik der Aufklärung: Philosophische Fragmente**. Amsterdam: Querido, 1947.

JAY, Martin. **The Dialectical Imagination: A History of the Frankfurt School and the Institute of Social Research, 1923-1950**. Boston: Little, Brown and Company, 1973.

KOŁAKOWSKI, Leszek. **Main Currents of Marxism: Its Rise, Growth and Dissolution**. Oxford: Clarendon Press, 1978. 3 v.

LUCY, John A. **Language Diversity and Thought: A Reformulation of the Linguistic Relativity Hypothesis**. Cambridge: Cambridge University Press, 1992.

LUXEMBURGO, Rosa. **Sozialreform oder Revolution?** Leipzig: Leipziger Volkszeitung, 1899.

LUXEMBURGO, Rosa. **Die Akkumulation des Kapitals: Ein Beitrag zur ökonomischen Erklärung des Imperialismus**. Berlin: Vorwärts, 1913.

MARCUSE, Herbert. **One-Dimensional Man: Studies in the Ideology of Advanced Industrial Society**. Boston: Beacon Press, 1964.

MARX, Karl. **Grundrisse der Kritik der politischen Ökonomie** (manuscritos de 1857-1858). Berlin: Dietz Verlag, 1953.

MARX, Karl. **Zur Kritik der politischen Ökonomie**. Berlin: Franz Duncker, 1859. Prefácio.

MARX, Karl. **Das Kapital: Kritik der politischen Ökonomie**. Hamburg: Otto Meissner, 1867. Livro I.

MARX, Karl. **Der Bürgerkrieg in Frankreich**. Leipzig: Genossenschaftsbuchdruckerei, 1871.

MARX, Karl. Carta a Vera Zasulich, 8 mar. 1881. In: MARX, Karl; ENGELS, Friedrich. **Selected Correspondence**. Moscow: Progress Publishers, 1975.

MARX, Karl. **Das Kapital: Kritik der politischen Ökonomie**. Hamburg: Otto Meissner, 1894. Livro III, editado por Friedrich Engels.

MARX, Karl; ENGELS, Friedrich. **Die deutsche Ideologie** (manuscritos de 1845-1846). Berlin: Dietz Verlag, 1932.

POSTONE, Moishe. **Time, Labor, and Social Domination: A Reinterpretation of Marx's Critical Theory**. Cambridge: Cambridge University Press, 1993.

ROSS, Kristin. **Communal Luxury: The Political Imaginary of the Paris Commune**. London: Verso, 2015.

SAITO, Kohei. **Karl Marx's Ecosocialism: Capital, Nature, and the Unfinished Critique of Political Economy**. New York: Monthly Review Press, 2017.

VOGEL, Lise. **Marxism and the Oppression of Women: Toward a Unitary Theory**. New Brunswick: Rutgers University Press, 1983.

WILLIAMS, Raymond. **Marxism and Literature**. Oxford: Oxford University Press, 1977.

WOLFF, Jonathan; LEOPOLD, David. Karl Marx. In: ZALTA, Edward N.; NODELMAN, Uri (org.). **The Stanford Encyclopedia of Philosophy**. Stanford: Metaphysics Research Lab, Stanford University, 2025.

## Links verificados (abertos e conferidos nesta sessão; só os que abriram e corresponderam)

- MARX, Karl. *Grundrisse*: Introduction (1857) — método da economia política. Disponível em: https://www.marxists.org/archive/marx/works/1857/grundrisse/ch01.htm
- MARX, Karl. *Capital*, Chapter One, Section Four: The Fetishism of Commodities. Disponível em: https://history.hanover.edu/texts/marx/KAPI1-4.html
- MARX, Karl. Carta a Vera Zasulich, 8 de março de 1881. Disponível em: https://www.marxists.org/archive/marx/works/1881/letters/81_03_08.htm
- MARX, Karl. *The Civil War in France* (1871), com introdução de Engels de 1891. Disponível em: https://www.marxists.org/archive/marx/works/1871/civil-war-france/intro.htm
- MARX, Karl. Preface to *A Contribution to the Critique of Political Economy* (1859). Disponível em: https://darkwing.uoregon.edu/%7Ekimball/mrx.zur.kritik.htm
- WOLFF, Jonathan; LEOPOLD, David. Karl Marx. *The Stanford Encyclopedia of Philosophy*. Disponível em: https://plato.stanford.edu/eNtRIeS/marx/
- Antonio Gramsci. *The Stanford Encyclopedia of Philosophy* (espelho). Disponível em: https://seop.illc.uva.nl/entries/gramsci/
- BHATTACHARYA, Tithi. Mapping Social Reproduction Theory. Disponível em: https://www.europe-solidaire.org/spip.php?article54176
`
  }
};

